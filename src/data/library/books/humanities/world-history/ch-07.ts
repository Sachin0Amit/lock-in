import type { Chapter, Lesson, Block } from '../../../types'

/**
 * World History — chapter 7 "Industry and Capital" — COMPLETE (4 of 4).
 *
 * OPENED AND CLOSED by HSS RUN 12 (2026-12-10, the 22:35 IST fire /
 * 01:05 +08 of 2026-12-11), whole chapter in one run: the verify-first
 * ground banked first (SOURCE_LOG hss-wh-web-ground-ch07 — NCERT Theme 9
 * + class X ch.4 live-confirmed, the Landes Unbound Prometheus register,
 * the AP Unit 5 topics 5.3-5.10 + Unit 6 register, and the live-web census
 * from the 1833 Factory Act to Maxim 1884), pin_check_wh7.py 127/127 ALL
 * GREEN before any prose; the four seats banked as milestones — wh701
 * 'Why Britain First: the Engines' (7,084w, v-wh701 58/58, quiz [3,1,2,0,2],
 * the solo-relaunch pattern first-try landing after the wave died empty),
 * wh702 'The Factory World and Its Cities' (7,164w, v-wh702 62/62, quiz
 * [0,2,1,0,3]) and wh704 'The Industrial-Military Engine' (6,051w, v-wh704
 * 67/67, quiz [2,0,3,1,2], orchestrator-written after the solo + fast-tier
 * deaths) pushed at landing; wh703 'Capitalism, Socialism and the
 * Century's Debate' (6,666w, v-wh703 67/67, quiz [1,3,0,2,1],
 * orchestrator-written after the solo + fast-tier deaths) the same; the
 * NINTH RECYCLE ridden mid-seat (the sandbox rolled back twice to
 * 05c6e1d0; state rebuilt from the pushed line each time, zero content
 * loss); the RUN 11 debt riders captured (wh602 14 crops + wh603 16 crops
 * light+dark via the isolate-first fallback). All four parts authored
 * DIRECTLY on the DLD slate census (the 2284c81f library-wide directive) —
 * the assembly's migration pass rode defensive at 0 remaps.
 *
 * PROVENANCE: ground = the RUN 12 reference-scan-first pass (v9.2 amendment
 * 9): the real books (NCERT Themes in World History Theme 9; NCERT India
 * and the Contemporary World II ch.4; David S. Landes, The Unbound
 * Prometheus; Strayer & Nelson Ways of the World via the survey record),
 * the AP World Unit 5 + Unit 6 registers (the chapter title's engine) and
 * the live-web census — every URL in docs/project/SOURCE_LOG.md under the
 * hss-wh-web-ground-ch07 block. Every ARITHMETIC fact is brute-force pinned
 * in scripts/pin_check_wh7.py (127/127 ALL GREEN before prose) and re-pinned
 * by scripts/verify-wh-ch07.ts against THIS file. STUDY-NEVER-REPRODUCE
 * absolute: every roster, figure, quiz item and exercise below is OUR OWN.
 */
/* ================================================================== */
/* lesson 7.1 — from docs/research/wh-ch07-wip/part-wh701.ts            */
/* ================================================================== /* part-wh701 — seat 7.1 'Why Britain First: the Engines' (HSS RUN 12, task 12-1,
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
  b.push(wh7ATxt(px(1764), 252, 'jenny 1764', 11.5, c71.ink, 'end'))
  b.push(wh7ATxt(px(1771), 252, 'Cromford 1771', 11.5, c71.ink))
  b.push(wh7ATxt(px(1785), 252, 'power loom 1785', 11.5, c71.ink, 'start'))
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
  b.push(wh7ATxt(280, 94, '1837 to 1838', 11.5, c71.amber, 'middle', '700'))
  b.push(wh7ATxt(460, 94, '1845 to 1847', 11.5, c71.amber, 'middle', '700'))
  b.push(wh7ALine(280, 100, 280, 118, c71.amber, 1.4))
  b.push(wh7ALine(460, 100, 460, 118, c71.amber, 1.4))
  b.push(wh7ARect(100, 120, 504, 46, c71.panel, c71.tealInk, 2))
  b.push(wh7ARect(268, 120, 24, 46, c71.amber, c71.amber, 1.6))
  b.push(wh7ARect(436, 120, 48, 46, c71.amber, c71.amber, 1.6))
  b.push(wh7ATxt(352, 78, '6,336 miles open by the 1851 census', 12.5, c71.ink, 'middle', '700'))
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

/* ================================================================== */
/* lesson 7.2 — from docs/research/wh-ch07-wip/part-wh702.ts            */
/* ================================================================== /* part-wh702 — seat 7.2 'The Factory World and Its Cities' (HSS RUN 12, task 12-2,
 * SOLO relaunch after an empty wave — the RUN 9/10 precedent). Staged saves:
 * helpers + figures first, then the body sections, then quiz + exercises +
 * the lesson export. The palette is the 2284c81f DLD slate: 11 hexes, no warm
 * palette anywhere, authored DIRECTLY on slate. */

const c72 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const f72 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const wh7BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const wh7BTxt = (x: number, y: number, s: string, size = 13, color = c72.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f72}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const wh7BLine = (x1: number, y1: number, x2: number, y2: number, color = c72.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const wh7BBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const wh7BRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.6): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const wh7BDot = (x: number, y: number, color = c72.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const wh7BPoly = (pts: string, fill: string, stroke: string, sw = 1.6, dash = ''): string =>
  `<polygon points="${pts}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const wh7BArrow = (x1: number, y1: number, x2: number, y2: number, color = c72.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
/* amendment 16 badge: light disc, colour on the RING, dark ink number, radius >= 10.5 */
const wh7BBadge = (x: number, y: number, n: number | string, ring: string, r = 13): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c72.white}" stroke="${ring}" stroke-width="2.5"/>` +
  wh7BTxt(x, y + 4.5, String(n), 12.5, c72.ink, 'middle', '700')

/* wh7B figure functions                                               */

/* F1 — the factory clock: the season and the task yield to the shift  */
const wh7BF1 = (): string => {
  const b: string[] = []
  b.push(wh7BBox(140, 14, 460, 44, c72.panel, c72.ink))
  b.push(wh7BTxt(370, 42, 'The factory clock: the season yields to the shift', 13, c72.ink))
  b.push(wh7BBox(60, 84, 280, 150, c72.paper, c72.sep))
  b.push(wh7BTxt(210, 110, 'before: the season and the task', 12.5, c72.tealInk, 'middle', '700'))
  b.push(wh7BTxt(200, 148, 'work starts with the light', 11.5, c72.ink))
  b.push(wh7BTxt(200, 172, 'it ends when the task ends', 11.5, c72.ink))
  b.push(wh7BTxt(200, 196, 'no gate, no bell, no fine book', 11.5, c72.ink))
  b.push(wh7BBox(400, 84, 280, 150, c72.paper, c72.sep))
  b.push(wh7BTxt(550, 110, 'after: the clock and the shift', 12.5, c72.teal, 'middle', '700'))
  const cx = 540, cy = 168, r = 38
  b.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c72.white}" stroke="${c72.tealInk}" stroke-width="2.5"/>`)
  for (let i = 0; i < 12; i++) {
    const ang = (i * Math.PI) / 6
    const x1 = cx + 31 * Math.sin(ang), y1 = cy - 31 * Math.cos(ang)
    const x2 = cx + 37 * Math.sin(ang), y2 = cy - 37 * Math.cos(ang)
    b.push(wh7BLine(x1, y1, x2, y2, c72.tealInk, 1.4))
  }
  b.push(wh7BLine(cx, cy, cx, cy - 22, c72.ink, 2.2))
  b.push(wh7BLine(cx, cy, cx + 16, cy - 8, c72.amber, 2.2))
  b.push(wh7BDot(cx, cy, c72.ink, 3))
  b.push(wh7BTxt(550, 222, 'the gate, the bell, the fine book', 11.5, c72.ink))
  b.push(wh7BArrow(346, 160, 394, 160, c72.amber, 2.5))
  b.push(wh7BBox(110, 262, 520, 64, c72.panel2, c72.sep))
  b.push(wh7BTxt(370, 286, 'the factory is a machine of hours, walls and workers — the engine only powers it', 12, c72.ink, 'middle', '700'))
  b.push(wh7BTxt(370, 308, 'the shift replaces the season; the clock replaces the task', 11.5, c72.tealInk))
  return wh7BSvg(740, 340, 'The factory clock: before the factory, work started with the light and ended when the task ended, with no gate, no bell and no fine book; after Cromford, the clock and the shift rule the day through the gate, the bell and the fine book, because the factory is a machine of hours, walls and workers that the engine only powers', b)
}

/* F2 — the three age bands of the 1833 Factory Act, bars to scale     */
const wh7BF2 = (): string => {
  const b: string[] = []
  b.push(wh7BBox(140, 14, 460, 44, c72.panel, c72.ink))
  b.push(wh7BTxt(370, 42, 'The 1833 Factory Act: the three age bands', 13, c72.ink))
  b.push(`<rect x="120" y="80" width="480" height="40" rx="4" fill="${c72.white}" stroke="${c72.red}" stroke-width="2" stroke-dasharray="7 5"/>`)
  b.push(wh7BLine(126, 86, 148, 114, c72.red, 2))
  b.push(wh7BLine(148, 86, 126, 114, c72.red, 2))
  b.push(wh7BTxt(380, 105, 'under 9: barred from the textile mills', 12.5, c72.red, 'middle', '700'))
  b.push(wh7BBadge(100, 100, 1, c72.red))
  b.push(wh7BRect(120, 152, 320, 40, c72.teal, c72.teal, 1.6))
  b.push(wh7BTxt(280, 177, 'ages 9 to 13: 8 hours a day', 12.5, c72.white, 'middle', '700'))
  b.push(wh7BTxt(452, 177, '48 h a week', 12, c72.teal, 'start', '700'))
  b.push(wh7BBadge(100, 172, 2, c72.teal))
  b.push(wh7BRect(120, 224, 480, 40, c72.green, c72.green, 1.6))
  b.push(wh7BTxt(360, 249, 'ages 13 to 18: 12 hours a day', 12.5, c72.white, 'middle', '700'))
  b.push(wh7BBadge(100, 244, 3, c72.green))
  b.push(wh7BTxt(370, 292, 'bars to scale in daily hours: 8 h against 12 h, the barred band an empty outline', 11.5, c72.mid))
  b.push(wh7BBox(150, 312, 440, 56, c72.panel2, c72.amber))
  b.push(wh7BTxt(370, 334, 'the 9 to 13 week: 48 h ÷ 8 h = 6 days, two hours of schooling on top', 12, c72.ink, 'middle', '700'))
  b.push(wh7BTxt(370, 354, 'the first factory inspectorate: four inspectors, law with teeth', 11.5, c72.tealInk))
  return wh7BSvg(740, 384, 'The three age bands of the 1833 Factory Act as bars to scale in daily hours: under nines barred from the textile mills shown as an empty dashed outline, ages 9 to 13 at 8 hours a day totalling 48 hours a week over six days with two hours of schooling, and ages 13 to 18 at 12 hours a day, enforced by the first factory inspectorate of four inspectors', b)
}

/* F3 — the Chadwick table, July 1842: three cities by three ranks     */
const wh7BF3 = (): string => {
  const b: string[] = []
  b.push(wh7BBox(140, 14, 460, 44, c72.panel, c72.ink))
  b.push(wh7BTxt(370, 42, 'Chadwick\u2019s table, July 1842: average age at death', 13, c72.ink))
  const cols: Array<[number, string]> = [
    [220, 'professional'],
    [340, 'tradesmen'],
    [460, 'labourers'],
  ]
  for (const [x, name] of cols) {
    b.push(wh7BRect(x, 80, 120, 32, c72.panel, c72.sep, 1.4))
    b.push(wh7BTxt(x + 60, 100, name, 11.5, c72.tealInk, 'middle', '700'))
  }
  const rows: Array<[string, number, number, number]> = [
    ['Manchester', 38, 20, 17],
    ['Liverpool', 35, 22, 15],
    ['Rutland', 52, 41, 38],
  ]
  let y = 112
  for (const [city, p, t, l] of rows) {
    b.push(wh7BRect(100, y, 120, 56, c72.panel, c72.sep, 1.4))
    b.push(wh7BTxt(160, y + 33, city, 12.5, c72.ink, 'middle', '700'))
    b.push(wh7BRect(220, y, 120, 56, c72.paper, c72.sep, 1.4))
    b.push(wh7BTxt(280, y + 34, String(p), 14, c72.tealInk, 'middle', '700'))
    b.push(wh7BRect(340, y, 120, 56, c72.paper, c72.sep, 1.4))
    b.push(wh7BTxt(400, y + 34, String(t), 14, c72.ink, 'middle', '700'))
    b.push(wh7BRect(460, y, 120, 56, c72.paper, c72.sep, 1.4))
    b.push(wh7BTxt(520, y + 34, String(l), 14, c72.red, 'middle', '700'))
    y += 56
  }
  b.push(wh7BTxt(648, 148, '52 \u2212 38 = 14', 12, c72.amber, 'middle', '700'))
  b.push(wh7BTxt(648, 166, 'Rutland over Manchester', 11, c72.ink))
  b.push(wh7BTxt(648, 204, '38 \u2212 17 = 21', 12, c72.amber, 'middle', '700'))
  b.push(wh7BTxt(648, 222, 'Manchester, rank to rank', 11, c72.ink))
  b.push(wh7BTxt(648, 260, '35 \u2212 15 = 20', 12, c72.amber, 'middle', '700'))
  b.push(wh7BTxt(648, 278, 'Liverpool, rank to rank', 11, c72.ink))
  b.push(wh7BBox(110, 296, 520, 60, c72.panel2, c72.sep))
  b.push(wh7BTxt(370, 318, 'the average age at death, priced by rank: the towns killed the poor fastest', 12, c72.ink, 'middle', '700'))
  b.push(wh7BTxt(370, 340, 'the rural control: Rutland\u2019s labourers at 38 matched Manchester\u2019s professionals', 11.5, c72.tealInk))
  return wh7BSvg(740, 372, 'Chadwick table of July 1842, average age at death by rank: Manchester 38 professional, 20 tradesmen, 17 labourers; Liverpool 35, 22, 15; Rutland 52, 41, 38. The gaps read 52 minus 38 is 14 Rutland over Manchester, 38 minus 17 is 21 Manchester rank to rank, 35 minus 15 is 20 Liverpool rank to rank; Rutland rural labourers at 38 matched Manchester professionals', b)
}

/* F4 — the cholera years: autumn 1831 to September 1854               */
const wh7BF4 = (): string => {
  const b: string[] = []
  b.push(wh7BBox(140, 14, 460, 44, c72.panel, c72.ink))
  b.push(wh7BTxt(370, 42, 'The cholera years: 1831 to 1854', 13, c72.ink))
  b.push(wh7BLine(80, 200, 660, 200, c72.ink, 2.5))
  for (const yr of [1831, 1836, 1841, 1846, 1851]) {
    const px = 80 + (yr - 1831) * 24
    b.push(wh7BLine(px, 196, px, 204, c72.mid, 1.4))
    b.push(wh7BTxt(px, 222, String(yr), 11, c72.mid))
  }
  b.push(wh7BDot(80, 200, c72.tealInk, 6))
  b.push(wh7BLine(80, 194, 80, 148, c72.tealInk, 1.4, '4 4'))
  b.push(wh7BTxt(140, 122, 'autumn 1831: the first cases', 12, c72.tealInk, 'middle', '700'))
  b.push(wh7BTxt(140, 140, 'the disease lands on the port towns', 11, c72.ink))
  b.push(wh7BDot(104, 200, c72.amber, 6))
  b.push(wh7BLine(104, 206, 104, 240, c72.amber, 1.4, '4 4'))
  b.push(wh7BTxt(160, 258, 'summer 1832: the epidemic', 12, c72.amber, 'middle', '700'))
  b.push(wh7BTxt(160, 278, 'Britain 32,000 dead; London 6,536', 11, c72.ink))
  b.push(wh7BTxt(160, 296, '\u201cKing Cholera\u201d crosses the map', 11, c72.ink))
  b.push(wh7BDot(488, 200, c72.green, 6))
  b.push(wh7BLine(488, 194, 488, 148, c72.green, 1.4, '4 4'))
  b.push(wh7BTxt(468, 122, '1848 to 1849: the second epidemic', 12, c72.green, 'middle', '700'))
  b.push(wh7BTxt(468, 140, 'the Public Health Act, 1848', 11, c72.ink))
  b.push(wh7BTxt(478, 158, '1848 \u2212 1842 = 6 years after Chadwick\u2019s table', 11, c72.amber, 'end'))
  b.push(wh7BDot(632, 200, c72.red, 6))
  b.push(wh7BLine(632, 206, 632, 240, c72.red, 1.4, '4 4'))
  b.push(wh7BTxt(596, 258, 'September 1854: Snow at the pump', 12, c72.red, 'middle', '700'))
  b.push(wh7BTxt(596, 278, 'more than 500 deaths around Broad Street', 11, c72.ink))
  b.push(wh7BTxt(596, 296, 'the handle removed 8 September', 11, c72.ink))
  b.push(wh7BBox(110, 318, 520, 44, c72.panel2, c72.sep))
  b.push(wh7BTxt(370, 336, 'the authorities blamed the smell; the water carried the truth', 11.5, c72.ink))
  b.push(wh7BTxt(370, 352, 'the pump\u2019s handle was the first clue the towns could act on', 11.5, c72.tealInk))
  return wh7BSvg(740, 378, 'The cholera years on one time axis: autumn 1831 the first cases land on the port towns; the summer 1832 epidemic kills 32,000 across Britain with 6,536 in London under the name King Cholera; the second epidemic of 1848 to 1849 arrives as the Public Health Act of 1848 passes, six years after Chadwick; September 1854 more than 500 deaths around the Broad Street pump, the handle removed 8 September', b)
}

/* F5 — Manchester's doubling stair, 1801 to 1901                      */
const wh7BF5 = (): string => {
  const b: string[] = []
  b.push(wh7BBox(140, 14, 460, 44, c72.panel, c72.ink))
  b.push(wh7BTxt(370, 42, 'Manchester\u2019s doubling stair, 1801 to 1901', 13, c72.ink))
  b.push(wh7BLine(120, 330, 640, 330, c72.ink, 2.5))
  b.push(wh7BRect(170, 298.5, 120, 31.5, c72.teal, c72.teal, 1.6))
  b.push(wh7BTxt(230, 286, 'under 75,000', 12, c72.ink, 'middle', '700'))
  b.push(wh7BTxt(230, 352, '1801', 12, c72.ink))
  b.push(wh7BRect(330, 204, 120, 126, c72.green, c72.green, 1.6))
  b.push(wh7BTxt(390, 192, 'more than 300,000', 12, c72.ink, 'middle', '700'))
  b.push(wh7BTxt(390, 352, '1851', 12, c72.ink))
  b.push(wh7BRect(490, 78, 120, 252, c72.amber, c72.amber, 1.6))
  b.push(wh7BTxt(550, 72, '600,000 and more', 12, c72.ink, 'middle', '700'))
  b.push(wh7BTxt(550, 352, '1901', 12, c72.ink))
  b.push(wh7BArrow(300, 296, 326, 212, c72.amber, 2))
  b.push(wh7BTxt(312, 262, '\u00d74', 12.5, c72.amber, 'middle', '700'))
  b.push(wh7BArrow(458, 200, 484, 88, c72.amber, 2))
  b.push(wh7BTxt(466, 148, '\u00d72 on', 12.5, c72.amber, 'middle', '700'))
  b.push(wh7BTxt(370, 378, 'bars to scale: 75 thousand, 300 thousand, 600 thousand \u2014 the stair of one mill town', 11.5, c72.mid))
  b.push(wh7BBox(110, 392, 520, 48, c72.panel2, c72.sep))
  b.push(wh7BTxt(370, 412, '4\u00d7 in the 50 years to 1851, another doubling on to 1901', 12, c72.ink, 'middle', '700'))
  b.push(wh7BTxt(370, 430, 'the mills peaked at 108 in 1853; the municipal borough came 37 years after the first census', 11.5, c72.tealInk))
  return wh7BSvg(740, 456, 'Manchester doubling stair drawn to scale: under 75,000 people in 1801, more than 300,000 by 1851, a fourfold in 50 years, and 600,000 and more by 1901, another doubling on; the mill count peaked at 108 in 1853 and the municipal borough arrived 37 years after the first census', b)
}

/* F6 — the census of 30 March 1851: the urban-majority panel          */
const wh7BF6 = (): string => {
  const b: string[] = []
  b.push(wh7BBox(140, 14, 460, 44, c72.panel, c72.ink))
  b.push(wh7BTxt(370, 42, 'The census of 30 March 1851: the urban majority', 13, c72.ink))
  b.push(wh7BTxt(370, 110, '17,922,768', 14.5, c72.ink, 'middle', '700'))
  b.push(wh7BTxt(370, 132, 'counted in Great Britain on 30 March 1851', 12, c72.ink))
  b.push(wh7BTxt(370, 158, 'about twice the 9,000,000 of 1801: 17,922,768 ÷ 9,000,000 \u2248 2.0', 12, c72.teal, 'middle', '700'))
  b.push(wh7BRect(110, 200, 520, 44, c72.white, c72.sep, 2))
  b.push(wh7BRect(110, 200, 281, 44, c72.teal, c72.teal, 1.6))
  b.push(wh7BTxt(250, 227, 'in towns: about 54 percent', 12, c72.white, 'middle', '700'))
  b.push(wh7BTxt(510, 227, 'still rural', 12, c72.ink, 'middle', '700'))
  b.push(wh7BTxt(370, 272, 'the first urban-majority census: over half lived in towns', 12.5, c72.ink, 'middle', '700'))
  b.push(wh7BBox(110, 296, 520, 56, c72.panel2, c72.sep))
  b.push(wh7BTxt(370, 318, '50 years, and the count doubled \u2014 the towns took the doubling', 11.5, c72.tealInk))
  b.push(wh7BTxt(370, 338, 'the census mirror: the factory world now held the majority of the people', 11.5, c72.ink))
  return wh7BSvg(740, 370, 'The census of 30 March 1851 panel: 17,922,768 people counted in Great Britain, about twice the 9,000,000 of 1801 since 17,922,768 divided by 9,000,000 is about 2.0, and the urban bar shows about 54 percent living in towns, the first urban-majority census, over half the population in towns for the first time', b)
}

/* F7 — the Great Exhibition ledger, 1851                              */
const wh7BF7 = (): string => {
  const b: string[] = []
  b.push(wh7BBox(140, 14, 460, 44, c72.panel, c72.ink))
  b.push(wh7BTxt(370, 42, 'The Great Exhibition ledger, 1851', 13, c72.ink))
  const cells: Array<{ x: number; y: number; num: string; col: string; l1: string; l2: string }> = [
    { x: 100, y: 84, num: '167', col: c72.teal, l1: 'days: 1 May to 15 October', l2: '30+30+31+31+30+15' },
    { x: 300, y: 84, num: '13,000', col: c72.green, l1: 'exhibits under the glass', l2: 'machines, goods, colonies' },
    { x: 500, y: 84, num: '6,039,722', col: c72.amber, l1: 'visitors: about one third', l2: 'of the census (33.7 percent)' },
    { x: 100, y: 200, num: '42,831', col: c72.tealInk, l1: 'the reported average day', l2: '109,915 at the 7 October peak' },
    { x: 300, y: 200, num: '4.5 million', col: c72.green, l1: 'shilling admissions', l2: '74.5 percent of attendance' },
    { x: 500, y: 200, num: '23 acres', col: c72.red, l1: 'of glass: about 92,000 m\u00b2', l2: '5,000 labourers, five months' },
  ]
  for (const c of cells) {
    b.push(wh7BBox(c.x, c.y, 190, 92, c72.paper, c72.sep))
    b.push(wh7BTxt(c.x + 95, c.y + 34, c.num, 14, c.col, 'middle', '700'))
    b.push(wh7BTxt(c.x + 95, c.y + 58, c.l1, 11.5, c72.ink))
    b.push(wh7BTxt(c.x + 95, c.y + 76, c.l2, 11, c72.mid))
  }
  b.push(wh7BBox(110, 320, 520, 64, c72.panel2, c72.sep))
  b.push(wh7BTxt(370, 342, 'the century\u2019s self-portrait: machines and colonies under one glass roof', 12, c72.ink, 'middle', '700'))
  b.push(wh7BTxt(370, 364, 'the new rich and the new poor, both counted \u2014 the debate is 7.3\u2019s', 11.5, c72.tealInk))
  return wh7BSvg(740, 404, 'The Great Exhibition ledger of 1851 in six counts: 167 days from 1 May to 15 October, 13,000 exhibits under the glass, 6,039,722 visitors about one third of the census at 33.7 percent, the reported average day 42,831 with the 7 October peak at 109,915, 4.5 million shilling admissions making 74.5 percent of attendance, and 23 acres of glass about 92,000 square metres raised by 5,000 labourers in about five months', b)
}

/* ---- 1. the opening ---- */
const openingBlocksB: Block[] = [
  { kind: 'heading', text: 'Sixty-two years from the mill to the law' },
  { kind: 'para', text: 'Lesson 7.1 ended with the engines \u2014 coal islands, colonies, capital, the patent culture and the fields \u2014 firing together on one small island. This lesson walks into what those engines actually built: a new world of work. The frame is one lifetime wide: from Cromford mill, opened in 1771 as the first factory village, to the Factory Act of 1833, the first with teeth, is 1833 \u2212 1771 = 62 years. In those 62 years the machine shaped its workforce, the clock replaced the season, children kept the ledger of hours, and the towns grew faster than anyone could govern them. The engines made the world; the factory world is where its bills came in.' },
  { kind: 'para', text: 'The route runs in five stops, each with its own pinned numbers. First the factory as machine: why the building, the clock and the shift beat the cottage and the task, and why the factory won. Second the children\u2019s ledger: the Act of 1833\u2019s three age bands \u2014 under-9s barred, ages 9 to 13 at 48 hours a week limited to 8 hours a day, ages 13 to 18 at 12 hours a day \u2014 and the four inspectors who made the law enforceable. Third the sanitary awakening: Chadwick\u2019s July 1842 table of average ages at death, the cholera years, the Public Health Act of 1848, and Snow at the Broad Street pump in September 1854. Fourth the new cities: Manchester\u2019s stair from under 75,000 to more than 300,000 to 600,000 and more, and the census of 30 March 1851, the first in which over half the counted population lived in towns. Fifth the Great Exhibition: 167 days under glass, 6,039,722 visitors, one third of the census, and the century\u2019s self-portrait.' },
  { kind: 'para', text: 'The stakes are the exam\u2019s stakes. AP World History: Modern treats this material as topic 5.9, \u201cSociety and the Industrial Age\u201d \u2014 class structures, urbanisation, factory discipline and the sanitary response as the social effects of industrialisation. NCERT\u2019s class X India and the Contemporary World II opens chapter 4, \u201cThe Age of Industrialisation\u201d, with the coming of the factory system and reads it from the other side of the empire; UPSC GS-I wants the Industrial Revolution\u2019s effects on society \u2014 the line its syllabus draws straight through this lesson. Every one of those registers rewards dates, counts and named documents: the Act\u2019s bands, the table\u2019s gaps, the census\u2019s total, the Exhibition\u2019s ledger.' },
  { kind: 'para', text: 'Read the figures the way the lesson writes them: as arguments you can recompute. $1833 - 1771 = 62$ frames the whole lesson; the Act\u2019s bands are drawn to scale in hours; Chadwick\u2019s table is a grid whose gaps subtract; Manchester\u2019s stair is three bars whose ratios double; the Exhibition\u2019s ledger is six counts that divide against the census. Hold the numbers and you hold the lesson \u2014 every figure below is pinned to the same arithmetic the exam will ask you to perform.' },
  { kind: 'figure', caption: 'The factory clock: before the factory, work started with the light and ended when the task was done \u2014 no gate, no bell, no fine book; after Cromford, the clock and the shift rule the day, because the factory is a machine of hours, walls and workers that the engine only powers.', svg: wh7BF1() },
]

/* ---- 2. the factory as machine ---- */
const machineBlocks: Block[] = [
  { kind: 'heading', text: 'The factory as machine: the building that shaped its workforce' },
  { kind: 'para', text: 'The water frame demanded water power, and water power demanded a building. When Arkwright set his frame to work at Cromford on the River Derwent in 1771 \u2014 seven years after the jenny of about 1764, as lesson 7.1 pinned \u2014 he was not just installing a machine; he was assembling a village. Workers came to the machine in shifts, because the river turned the wheel whether or not anyone felt like working; the building collected them, arranged them by task, and set their hours by the wheel\u2019s turn. That is the factory\u2019s first lesson: the machine is not the frame alone but the frame plus the building plus the workforce arranged inside it.' },
  { kind: 'para', text: 'Inside that building, the clock replaced the season. Cottage work had run on task time: spin the wool, weave the cloth, stop when the work was done or the light failed. Factory work ran on clock time: the bell opened the gate, the shift ran its fixed hours, and arriving late or leaving early cost a fine entered in a book. Historians call it time-discipline, and the phrase is exact \u2014 what the factory sold was not just thread but hours of supervised work, measured and priced. A worker\u2019s day became an amount of time someone else owned, and the gate, the bell and the fine book were how that ownership was enforced.' },
  { kind: 'para', text: 'The factory won on three fronts at once. Power: water wheels first, then Watt\u2019s rotative engine after 1781, drove rows of machines no cottage could house. Supervision: one overlooker could watch a whole room of spinners, enforcing pace and quality in person \u2014 something the putting-out system never managed. And the division of labour: Adam Smith had argued in the Wealth of Nations of 1776 that splitting a manufacture into small repeated operations multiplies output, and the factory was that argument built in brick \u2014 each worker set to one step, each step set beside the next. None of the three worked alone: power needed the building, supervision needed the concentration, and the division of labour needed both.' },
  { kind: 'para', text: 'The honest note is what the factory did not conquer quickly: the handloom weavers\u2019 long twilight. Cartwright\u2019s power loom of 1785 mechanised weaving, yet for decades after, handloom weavers kept working in their cottages \u2014 the trade did not end, it declined slowly, wages falling as machine-spun thread flooded the market and the weavers\u2019 skill lost its scarcity. There is no honest single number for that decline and this lesson will not invent one; the point is the shape. The factory\u2019s victory was not a switch thrown in 1785 but a generation-long squeeze in which the cottage trades starved slowly beside the mill.' },
  { kind: 'callout', tone: 'insight', title: 'The machine is the institution', text: 'When this lesson says \u201cthe factory as machine\u201d, the machine is not the water frame or the steam engine \u2014 those are 7.1\u2019s machines. The machine is the institution: the building that gathers workers, the clock that measures them, the gate, the bell and the fine book that discipline them, the division of labour that slots them into steps. The engines provided the power; the factory provided the form. That is why the factory could be copied to Lowell and to Osaka without anyone copying the River Derwent.' },
]

/* ---- 3. the children's ledger ---- */
const childrenBlocks: Block[] = [
  { kind: 'heading', text: 'The children\u2019s ledger: the Factory Act of 1833' },
  { kind: 'para', text: 'Children were in the mills from the beginning, and the reasons were the machine\u2019s own. The early frames and mules wanted small, quick, obedient hands \u2014 a child could crawl under a working machine to clear a jam, and could be paid a fraction of a man\u2019s wage. Parish apprentices, poor children bound out by their parishes, were marched north in batches to feed the early mills, sleeping in mill-owned barracks under years of unfree indentures. The factory world\u2019s first workforce was substantially a children\u2019s workforce, and Parliament had known it for years: earlier acts had gestured at limits, but none carried means of enforcement, so none carried weight.' },
  { kind: 'para', text: 'The Factory Act of 1833 changed the ledger\u2019s arithmetic. Under-9s were barred from the textile mills altogether. Ages 9 to 13 were capped at 48 hours a week, limited to 8 hours a day \u2014 $48 \\div 8 = 6$, so the week was six working days \u2014 and required to take two hours of schooling each day. Ages 13 to 18 were capped at 12 hours a day, and the young bands were barred from night work. Three bands, three ceilings: the Act did not free the children, it priced their hours, and the figure\u2019s bars make the pricing visible \u2014 8 hours against 12 hours against an empty outline for the smallest.' },
  { kind: 'para', text: 'What made 1833 different was not the ceilings but the teeth. The Act created the first factory inspectorate \u2014 four inspectors, salaried and sworn, with power to enter mills, examine workers and prosecute \u2014 arriving 1833 \u2212 1771 = 62 years after Cromford opened: a full working lifetime between the first factory village and the first law that could reach inside one. Four men for an entire industry was thin enforcement, and the inspectors\u2019 own reports say so \u2014 convictions few, evasion routine, ages misdeclared. But the principle had landed: the state now claimed the right to inspect a private workplace, and every later act inherited that claim from the four.' },
  { kind: 'para', text: 'The honest ledger also writes what the Act did not touch. It was a textile act: mines waited until 1842 for their first real act, home workshops and the non-textile trades waited longer, and the chimneys kept their climbing boys. Its ceilings priced children\u2019s hours in cotton, wool and flax mills and nowhere else \u2014 a mining village\u2019s or a nail workshop\u2019s family income was outside the Act\u2019s reach. Exam answers that call 1833 \u201cthe end of child labour\u201d are marked wrong for exactly this reason: it was the end of unlimited child labour in one industry, and the beginning of the state\u2019s paper trail on all of them.' },
  { kind: 'figure', caption: 'The 1833 Factory Act\u2019s three age bands as bars to scale in daily hours: under-9s barred from the textile mills \u2014 an empty outline; ages 9 to 13 at 8 hours a day, 48 hours a week over six days with two hours of schooling; ages 13 to 18 at 12 hours a day \u2014 enforced by the first factory inspectorate of four inspectors.', svg: wh7BF2() },
  { kind: 'callout', tone: 'warn', title: 'The exam\u2019s two traps on the 1833 Act', text: 'Trap one: the Act is textile-only \u2014 mines, homes and the non-textile trades sit outside it, so \u201cthe 1833 Act ended child labour\u201d is false. Trap two: the bands are three, not one \u2014 under-9s barred; ages 9 to 13 at 48 hours a week and 8 hours a day (48 \u00f7 8 = 6 days, plus two hours of school); ages 13 to 18 at 12 hours a day. An answer that says \u201cchildren were limited to 12 hours\u201d has collapsed two bands into one and lost the marks the bands carry.' },
]

/* ---- 4. the sanitary awakening ---- */
const sanitaryBlocks: Block[] = [
  { kind: 'heading', text: 'The sanitary awakening: the table, the epidemic and the pump' },
  { kind: 'para', text: 'In July 1842, Edwin Chadwick \u2014 secretary to the Poor Law Commission, working with the physician Southwood Smith \u2014 published the Report on the Sanitary Condition of the Labouring Population of Great Britain. Its sharpest weapon was a table: the average age at death, tabulated by rank, town against countryside. For Manchester the table read 38 years for professionals, 20 for tradesmen, 17 for labourers; for Liverpool 35, 22 and 15; for Rutland, a rural county with no factory towns, 52, 41 and 38. One number set \u2014 three cities, three ranks, one control county \u2014 and the table argued without adjectives.' },
  { kind: 'para', text: 'Read the gaps and the argument becomes arithmetic. Rutland\u2019s professionals outlived Manchester\u2019s by 52 \u2212 38 = 14 years \u2014 $52 - 38 = 14$, place against place. Manchester\u2019s professionals outlived Manchester\u2019s own labourers by 38 \u2212 17 = 21 years \u2014 rank against rank inside one town. Liverpool ran the same ladder: 35 \u2212 15 = 20. The table\u2019s claim was that the towns themselves were killing their poorest \u2014 same island, same decades, but the rank you held in a factory town priced the years you got \u2014 and Chadwick drew the sanitary conclusion, drains and sewers and clean water, that made the report the sanitary movement\u2019s founding document.' },
  { kind: 'para', text: 'Cholera gave the argument its emergency. The first cases landed in the autumn of 1831, at Sunderland, and by the summer of 1832 the epidemic had crossed Britain: about 32,000 dead, 6,536 of them in London, where the papers christened the disease \u201cKing Cholera\u201d. The medicine of the day blamed miasma \u2014 bad air rising from the town\u2019s filth \u2014 which happened to point at the same slums the table had priced, even while pointing at the wrong mechanism. The second epidemic came in 1848 to 1849, and in the same year Parliament passed the Public Health Act \u2014 1848 \u2212 1842 = 6 years after Chadwick\u2019s table \u2014 creating the first General Board of Health with Chadwick himself on it.' },
  { kind: 'para', text: 'September 1854 brought the case that turned the argument. More than 500 people died of cholera around the Broad Street pump in Soho within days, and the physician John Snow \u2014 who had already argued that cholera travelled in water \u2014 mapped the deaths and fixed the case on that pump\u2019s water. The pump\u2019s handle was removed on 8 September. And here is the honest clause the exam rewards: the outbreak was already falling before the handle came off, so the removal alone does not prove the case \u2014 Snow\u2019s mapping, the pattern of deaths among those who drank that water, did the proving. The handle became the story\u2019s symbol; the map was its science.' },
  { kind: 'para', text: 'The awakening\u2019s results were slow, expensive and real. The Public Health Act of 1848 made sanitation a statutory, public business \u2014 a General Board, local boards, the beginnings of the pipe-and-sewer city \u2014 though the great sewer works came only later in the century. The sequence is the point: the factory world filled the towns faster than it drained them; the table of 1842 priced the gap; the epidemics of 1832 and 1848 supplied the emergency; Snow\u2019s pump of 1854 supplied the mechanism; and the state, step by step, took over the water and the waste. It is the first time the industrial city was audited and made answerable \u2014 the rehearsal for every public-health act that followed, anywhere in the world.' },
  { kind: 'figure', caption: 'Chadwick\u2019s table of July 1842, average age at death by rank: Manchester 38 professional, 20 tradesmen, 17 labourers; Liverpool 35, 22, 15; Rutland 52, 41, 38 \u2014 with the gaps read out: 52 \u2212 38 = 14 Rutland over Manchester, 38 \u2212 17 = 21 Manchester rank to rank, 35 \u2212 15 = 20 Liverpool rank to rank.', svg: wh7BF3() },
  { kind: 'figure', caption: 'The cholera years on one time axis: autumn 1831 the first cases; the summer 1832 epidemic with Britain 32,000 dead and London 6,536 \u2014 \u201cKing Cholera\u201d; the second epidemic of 1848 to 1849 arriving with the Public Health Act of 1848, six years after Chadwick\u2019s table; and September 1854 \u2014 more than 500 deaths around the Broad Street pump, the handle removed 8 September.', svg: wh7BF4() },
  { kind: 'callout', tone: 'exam', title: 'Where this section is examined', text: 'AP topic 5.9 asks for the social effects of industrialisation: answer with the table (38 against 20 against 17; the gaps 14, 21 and 20), the epidemics (1831 to 1832 and 1848 to 1849) and the acts (1833, 1848) as one causal chain. NCERT class X chapter 4 wants the factory system\u2019s human cost named plainly; UPSC GS-I wants the Industrial Revolution\u2019s effect on society with the sanitary response as the state\u2019s answer. Snow\u2019s pump is the standard evidence question: keep the honest clause \u2014 the handle came off 8 September 1854 and the cases were already falling; the map, not the handle, carried the proof.' },
]

/* ---- 5. the new cities ---- */
const citiesBlocks: Block[] = [
  { kind: 'heading', text: 'The new cities: Manchester\u2019s stair and the census mirror' },
  { kind: 'para', text: 'Manchester is the factory world\u2019s capital, and its growth is a stair. The census of 1801 counted under 75,000 people; by 1851 the count had passed 300,000 \u2014 300000 \u00f7 75000 = 4, a fourfold inside 50 years \u2014 and by 1901 the city held 600,000 and more, another doubling on. Contemporaries called it Cottonopolis, and the name was the economy: the mills peaked at 108 in 1853, spinning and weaving the cotton that the ports and railways of 7.1 fed in. No British town had ever climbed a stair this steep, and Manchester\u2019s was built of brick and fog.' },
  { kind: 'para', text: 'The government of the town lagged the town itself by a generation. Manchester\u2019s municipal borough \u2014 its incorporated corporation, with council, mayor and the powers to pave, light, police and drain \u2014 arrived only in 1838: 1838 \u2212 1801 = 37 years after the first census. For those 37 years the largest new town in Britain was governed by parochial fragments and ad-hoc commissions \u2014 exactly the gap in which sewers went unbuilt and the table of 1842 priced the consequences. The lesson generalises: the industrial city outgrew its institutions, and the century\u2019s municipal politics is the story of catching up, borough by borough and act by act.' },
  { kind: 'para', text: 'The census of 30 March 1851 drew the line under the change. It counted 17,922,768 people in Great Britain \u2014 $17922768 \\div 9000000 \\approx 2.0$, about double the roughly 9,000,000 of 1801 \u2014 and, for the first time, over half of them lived in towns: about 54 percent, the first urban-majority census. Every previous census had found a rural Britain with towns inside it; 1851 found a towned Britain with countryside around it. The line every survey quotes since is simply that 1851 is the year the majority became townspeople.' },
  { kind: 'para', text: 'What the census majority walked into was a built machine of its own. Back-to-back courts and cellar dwellings packed the new arrivals; gas-light and the railway timetables organised the day; the mill bell and the public clock shared the streets. The city is where this lesson\u2019s earlier numbers lived: the Act\u2019s 48-hour week was a mill town\u2019s week, Chadwick\u2019s 17 was a Manchester cellar\u2019s average, the epidemic\u2019s 6,536 was a capital\u2019s count. And the city generated its own government agenda \u2014 water companies, sewer boards, parks, libraries \u2014 because a majority-urban society cannot govern itself as a village. The doubling stair was social before it was architectural.' },
  { kind: 'figure', caption: 'Manchester\u2019s doubling stair drawn to scale: under 75,000 people at the census of 1801, more than 300,000 by 1851 \u2014 300000 \u00f7 75000 = 4, a fourfold in 50 years \u2014 and 600,000 and more by 1901, another doubling on; the mills peaked at 108 in 1853 and the municipal borough came in 1838, 37 years after the first census.', svg: wh7BF5() },
  { kind: 'figure', caption: 'The census of 30 March 1851 as a panel: 17,922,768 counted in Great Britain, about twice the 9,000,000 of 1801 (17922768 \u00f7 9000000 \u2248 2.0), and the urban bar drawn at about 54 percent \u2014 the first census in which over half the population lived in towns.', svg: wh7BF6() },
]

/* ---- 6. the Great Exhibition ---- */
const exhibitionBlocks: Block[] = [
  { kind: 'heading', text: 'The Great Exhibition: the century under one roof' },
  { kind: 'para', text: 'The Great Exhibition opened in Hyde Park on 1 May 1851 and closed on 15 October \u2014 30 + 30 + 31 + 31 + 30 + 15 = 167 days. Its building was the exhibition\u2019s first exhibit: the Crystal Palace, Joseph Paxton\u2019s glass-and-iron prefabrication, about 92,000 m\u00b2 of glass \u2014 about 23 acres at 4,000 m\u00b2 to the acre \u2014 raised by about 5,000 labourers in roughly five months. Nothing that size had ever been built so fast from so few kinds of parts, and the building said what the exhibits would repeat: standard parts, iron frames, glass skins \u2014 the factory\u2019s own methods applied to architecture.' },
  { kind: 'para', text: 'The ledger of the season is the lesson\u2019s last set of pinned numbers. Thirteen thousand exhibits filled the aisles \u2014 machines, raw materials, manufactures, the colonies\u2019 goods among them, the raj\u2019s contributions given their own court. The doors drew 6,039,722 visitors \u2014 $6039722 \\div 17922768 \\approx 0.337$, about one third of the census population of 17,922,768 \u2014 with the reported average day at 42,831 and the peak at 109,915 on 7 October. The average\u2019s honest clause: it implies about 141 counted days, fewer than the 167 the doors stood open, because the counts did not run every day. And the crowd was a shilling crowd \u2014 4.5 million of the admissions were one-shilling days, 4500000 \u00f7 6039722 \u2248 74.5 percent of attendance \u2014 as the works committees and railway excursion trains brought the mill towns\u2019 workers in on the cheap days.' },
  { kind: 'para', text: 'The shilling days are the Exhibition\u2019s most examined fact because they changed what the event was. A season ticketed for princes and manufacturers became, on the cheap days, a pilgrimage of the people who actually made the things on show \u2014 three quarters of all attendance, by the arithmetic above. What the workers saw is the essay question: the products of their own hands displayed as wonders, the machines that had priced their skills, the colonies\u2019 raw materials their own mills consumed. What is not in dispute is the reach \u2014 one third of the counted population through one set of doors in one season, an impossible number by any earlier standard, made possible by the railways of 7.1 and the urban majority of this lesson.' },
  { kind: 'para', text: 'Read the Exhibition honestly and it is the century\u2019s self-portrait, painted by itself. The machinery courts showed the engines of 7.1; the colonies\u2019 courts showed the raw materials and captive markets of 7.1\u2019s second engine; the raj\u2019s contributions showed the empire as display as well as supply. Nothing in the building showed the 17-year average death of a Manchester labourer, or the six-day week of the 9-to-13 band, or the cellar dwellings behind the census\u2019s 54 percent \u2014 the self-portrait left out its own shadows, which is what self-portraits do. An exam answer that treats 1851 as pure triumph is half an answer: the Exhibition is triumph and omission at once, and the omitted half is this lesson\u2019s ledger.' },
  { kind: 'figure', caption: 'The Great Exhibition ledger, 1851, in six counts: 167 days (1 May to 15 October); 13,000 exhibits; 6,039,722 visitors, about one third of the census (33.7 percent); the reported average day 42,831 with the 7 October peak at 109,915; 4.5 million shilling admissions, 74.5 percent of attendance; and 23 acres of glass \u2014 about 92,000 m\u00b2 \u2014 raised by 5,000 labourers in about five months.', svg: wh7BF7() },
  { kind: 'callout', tone: 'exam', title: 'Where this is examined \u2014 and the hand-off forward', text: 'AP 5.9 and 6.4: the Exhibition as the industrial age\u2019s showcase and the empire\u2019s display case \u2014 quote the ledger (167 days, 13,000 exhibits, 6,039,722 about one third of the census, 74.5 percent on the shilling days). NCERT class X chapter 4 pairs the factory system with the empire\u2019s trade; UPSC GS-I asks the social-effects line this whole lesson answers. The hand-off: 7.3 takes the new rich and the new poor this lesson counted \u2014 Smith\u2019s markets against the Chartists\u2019 petitions, Owen\u2019s New Lanark against Ricardo\u2019s iron law \u2014 and stages their debate with its own pinned numbers.' },
]

/* ---- 7. terms + formulas ---- */
const termsBlocksB: Block[] = [
  { kind: 'terms', items: [
    { term: 'the shift', def: 'The factory\u2019s unit of supervised, clock-measured work \u2014 the bell opens the gate, the hours are fixed, and time itself is what the employer owns and the fine book polices.' },
    { term: 'the 1833 Factory Act', def: 'The first Factory Act with teeth: under-9s barred from the textile mills, ages 9 to 13 capped at 48 hours a week and 8 hours a day (48 \u00f7 8 = 6 days) with two hours of school, ages 13 to 18 at 12 hours a day \u2014 textile-only.' },
    { term: 'the factory inspectorate', def: 'The 1833 Act\u2019s enforcement arm \u2014 four salaried inspectors with power to enter mills, examine workers and prosecute: thin on the ground, but the state\u2019s first claim to inspect a private workplace.' },
    { term: 'age at death', def: 'The statistic Chadwick\u2019s July 1842 report tabulated by rank \u2014 Manchester 38 professional, 20 tradesmen, 17 labourers; Liverpool 35, 22, 15; Rutland 52, 41, 38 \u2014 the table that priced the towns by class.' },
    { term: '\u201cKing Cholera\u201d', def: 'The press\u2019s name for the first epidemic: autumn 1831\u2019s first cases became the summer 1832 epidemic \u2014 about 32,000 dead in Britain, 6,536 in London \u2014 with a second epidemic in 1848 to 1849.' },
    { term: 'the Broad Street pump', def: 'The Soho water pump around which more than 500 died in September 1854; John Snow mapped the deaths and fixed the case on its water, and the handle was removed on 8 September \u2014 with cases already falling, the honest clause.' },
    { term: 'the Public Health Act (1848)', def: 'The Act that made sanitation statutory \u2014 1848 \u2212 1842 = 6 years after Chadwick\u2019s table \u2014 creating the first General Board of Health and the beginnings of the pipe-and-sewer city.' },
    { term: 'the municipal borough', def: 'Manchester\u2019s incorporated corporation of 1838 \u2014 council, mayor, and the powers to pave, light, police and drain \u2014 arriving 1838 \u2212 1801 = 37 years after the first census counted the town.' },
    { term: 'the urban majority', def: 'The census of 30 March 1851\u2019s headline: 17,922,768 people in Great Britain, about double 1801\u2019s 9,000,000, and for the first time over half \u2014 about 54 percent \u2014 living in towns.' },
    { term: 'the Crystal Palace', def: 'Paxton\u2019s glass-and-iron prefabrication in Hyde Park \u2014 about 92,000 m\u00b2, about 23 acres \u2014 raised by about 5,000 labourers in about five months for the Exhibition of 1851.' },
    { term: 'the shilling days', def: 'The Exhibition\u2019s cheap admission days \u2014 4.5 million of the 6,039,722 admissions, about 74.5 percent \u2014 that turned a princes\u2019 season into the working crowd\u2019s pilgrimage.' },
  ] },
]
const formulaBlocksB: Block[] = [
  { kind: 'formula', name: 'the act\u2019s three bands', latex: '\\text{under 9 barred}, \\; 48 = 8 \\times 6 \\; \\text{(ages 9 to 13, plus 2 h school)}, \\; 12 \\; \\text{h/day (ages 13 to 18)}', note: 'the 1833 Factory Act\u2019s ledger: three bands, three ceilings, four inspectors \u2014 textile mills only, a full 62 years after Cromford' },
  { kind: 'formula', name: 'the age-at-death gaps', latex: '52 - 38 = 14, \\; 38 - 17 = 21, \\; 35 - 15 = 20', note: 'Chadwick\u2019s July 1842 table read in its gaps: Rutland over Manchester, Manchester rank to rank, Liverpool rank to rank \u2014 the towns priced by class' },
  { kind: 'formula', name: 'the doubling stair', latex: '300000 \\div 75000 = 4, \\; 17922768 \\div 9000000 \\approx 2.0', note: 'Manchester\u2019s fourfold in the 50 years to 1851 with another doubling on to 1901, and the census count of 30 March 1851 about double 1801' },
  { kind: 'formula', name: 'the one-third census', latex: '6039722 \\div 17922768 \\approx 33.7\\% \\approx \\tfrac{1}{3}', note: 'the Exhibition\u2019s 6,039,722 visitors against the 17,922,768 counted on 30 March 1851 \u2014 one season, one third of the counted island' },
  { kind: 'formula', name: 'the exhibition clock', latex: '167 = 30 + 30 + 31 + 31 + 30 + 15, \\; 6039722 \\div 42831 \\approx 141', note: '1 May to 15 October 1851 is 167 days open, while the reported average day of 42,831 implies about 141 counted days \u2014 the honest clause of the ledger' },
]

/* ---- 8. quiz ---- */
const quizBlocksB: Block[] = [
  { kind: 'quiz', title: 'Self-check quiz', items: [
    { q: 'Published in July 1842, the report that tabulated the average age at death by rank \u2014 Manchester 38 for professionals against 17 for labourers \u2014 was the work of \u2026', options: [
      'Edwin Chadwick, whose Report on the Sanitary Condition of the Labouring Population carried the table',
      'John Snow, the physician who later mapped the Broad Street deaths of 1854',
      'Lord Ashley, the parliamentary driver of the Factory Act a decade earlier',
      'Friedrich Engels, whose 1845 account of Manchester shocked its readers',
    ], answer: 0, explain: 'Chadwick\u2019s Report of July 1842 carried the age-at-death table: Manchester 38 professional against 20 tradesmen and 17 labourers, Liverpool 35, 22 and 15, Rutland 52, 41 and 38 \u2014 the gaps 14, 21 and 20. Snow came in September 1854, Ashley drove factory law, and Engels wrote the 1845 book the table\u2019s numbers echo.' },
    { q: 'Under the Factory Act of 1833, a child aged nine to thirteen could be worked at most \u2026', options: [
      '16 hours a day, the old apprentice regime the Act preserved',
      '2 hours a day, the schooling the Act required on top of work',
      '48 hours a week \u2014 8 hours a day for six days, since 48 \u00f7 8 = 6',
      '12 hours a day, the ceiling the Act set for the teenagers\u2019 band',
    ], answer: 2, explain: 'The 9-to-13 band\u2019s maximum was 48 hours a week, limited to 8 hours a day \u2014 48 \u00f7 8 = 6 days \u2014 plus two hours of schooling. The 13-to-18 band got 12 hours a day, under-9s were barred from the mills entirely, and the first factory inspectorate of four inspectors was to enforce all of it.' },
    { q: 'More than 500 deaths clustered around one Soho street pump in September 1854, and the pump\u2019s handle was removed on 8 September. The investigator was \u2026', options: [
      'Edwin Chadwick, still chasing the miasma his Report had blamed',
      'John Snow, who mapped the deaths and fixed the case on the pump\u2019s water',
      'William Farr, the General Register Office\u2019s statistician of deaths',
      'Joseph Bazalgette, the sewers engineer of the following decades',
    ], answer: 1, explain: 'John Snow charted more than 500 Broad Street deaths and traced them to the pump\u2019s water; the handle came off on 8 September 1854 \u2014 with the honest clause that cases were already falling, so the mapping, not the handle, carried the proof. Chadwick blamed smell, Farr counted deaths, Bazalgette built sewers later.' },
    { q: 'Counted on 30 March, the census that found 17,922,768 people in Great Britain and, for the first time, over half of them in towns, is the census of \u2026', options: [
      '1851 \u2014 the first urban-majority count, about double 1801\u2019s 9,000,000',
      '1801 \u2014 the first census, the roughly 9,000,000 baseline',
      '1831 \u2014 the count taken before the Reform Act',
      '1861 \u2014 the census taken after the Exhibition closed',
    ], answer: 0, explain: 'The census of 30 March 1851 counted 17,922,768 people in Great Britain \u2014 17922768 \u00f7 9000000 \u2248 2.0, about double 1801 \u2014 and found over half in towns, about 54 percent: the first urban-majority census. 1801 is the baseline, 1831 precedes the Reform Act, and 1861 merely confirms what 1851 began.' },
    { q: 'Open in Hyde Park from 1 May to 15 October 1851 \u2014 167 days \u2014 under about 92,000 m\u00b2 of glass, drawing 6,039,722 visitors: the event is the \u2026', options: [
      'the Rainhill trials of 1829, the locomotive contest on the new line',
      'the Chartist year of 1848, the petition\u2019s last great meeting',
      'the General Board of Health, the office the 1848 Act created',
      'the Great Exhibition \u2014 13,000 exhibits, six million visitors, one third of the census',
    ], answer: 3, explain: 'The Great Exhibition ran 1 May to 15 October 1851 \u2014 30+30+31+31+30+15 = 167 days \u2014 showed 13,000 exhibits and drew 6,039,722 visitors: 6039722 \u00f7 17922768 \u2248 33.7 percent, about one third of the census population. Rainhill was 1829, Chartism\u2019s last surge was 1848, and the Board of Health was an office, not a show.' },
  ] },
]

/* ---- 9. exercises ---- */
/* solution figures                                                    */

/* S1 — the 48 ÷ 8 = 6 days bar                                        */
const wh7BS1 = (): string => {
  const b: string[] = []
  b.push(wh7BBox(140, 14, 460, 44, c72.panel, c72.ink))
  b.push(wh7BTxt(370, 42, 'The 48 \u00f7 8 = 6 days bar: the week of the 9 to 13 band', 13, c72.ink))
  b.push(wh7BTxt(342, 88, 'six days of eight hours', 12, c72.teal, 'middle', '700'))
  let x = 120
  for (let i = 0; i < 6; i++) {
    b.push(wh7BRect(x, 100, 74, 44, c72.teal, c72.sep, 1.4))
    b.push(wh7BTxt(x + 37, 127, '8 h', 12, c72.white, 'middle', '700'))
    b.push(wh7BTxt(x + 37, 166, String(i + 1), 11.5, c72.ink))
    x += 74
  }
  b.push(wh7BTxt(114, 127, '48 h', 12.5, c72.ink, 'end', '700'))
  b.push(wh7BBox(150, 192, 440, 44, c72.panel2, c72.amber))
  b.push(wh7BTxt(370, 210, '48 \u00f7 8 = 6: the week is six eight-hour days', 12.5, c72.ink, 'middle', '700'))
  b.push(wh7BTxt(370, 228, 'the 13 to 18 band worked 12 hours a day; under 9: barred', 11, c72.tealInk))
  b.push(wh7BTxt(370, 258, 'the bar to scale: each block 8 hours, six blocks make 48', 11.5, c72.mid))
  return wh7BSvg(740, 280, 'The 48 divided by 8 equals 6 days bar: the 1833 Act week for ages 9 to 13 drawn as six blocks of 8 hours making the 48 hour week, with the 13 to 18 band at 12 hours a day and under nines barred entirely', b)
}

/* S2 — the 14-and-21 gap ladder                                       */
const wh7BS2 = (): string => {
  const b: string[] = []
  b.push(wh7BBox(140, 14, 460, 44, c72.panel, c72.ink))
  b.push(wh7BTxt(370, 42, 'The 14 and 21 gap ladder: average age at death, 1842', 13, c72.ink))
  b.push(wh7BRect(100, 84, 312, 36, c72.teal, c72.teal, 1.6))
  b.push(wh7BTxt(424, 106, 'Rutland, professional: 52', 12, c72.teal, 'start', '700'))
  b.push(wh7BRect(100, 150, 228, 36, c72.green, c72.green, 1.6))
  b.push(wh7BTxt(340, 172, 'Manchester, professional: 38', 12, c72.green, 'start', '700'))
  b.push(wh7BRect(100, 216, 102, 36, c72.red, c72.red, 1.6))
  b.push(wh7BTxt(214, 238, 'Manchester, labourer: 17', 12, c72.red, 'start', '700'))
  b.push(wh7BLine(412, 120, 412, 150, c72.amber, 1.4, '4 4'))
  b.push(wh7BLine(328, 120, 328, 150, c72.amber, 1.4, '4 4'))
  b.push(wh7BTxt(430, 140, '52 \u2212 38 = 14', 12, c72.amber, 'start', '700'))
  b.push(wh7BLine(328, 186, 328, 216, c72.amber, 1.4, '4 4'))
  b.push(wh7BLine(202, 186, 202, 216, c72.amber, 1.4, '4 4'))
  b.push(wh7BTxt(346, 206, '38 \u2212 17 = 21', 12, c72.amber, 'start', '700'))
  b.push(wh7BTxt(370, 268, 'bars to scale at 6 px to the year: 52, 38 and 17 laid against each other', 11.5, c72.mid))
  b.push(wh7BBox(110, 286, 520, 56, c72.panel2, c72.sep))
  b.push(wh7BTxt(370, 308, 'Liverpool runs the same ladder: 35 against 15, so 35 \u2212 15 = 20', 12, c72.ink, 'middle', '700'))
  b.push(wh7BTxt(370, 328, 'two cities, one direction: the rank you held priced the years you got', 11.5, c72.tealInk))
  return wh7BSvg(740, 360, 'The 14-and-21 gap ladder as three bars to scale: Rutland professional at 52, Manchester professional at 38 and Manchester labourer at 17 average ages at death, giving 52 minus 38 is 14 and 38 minus 17 is 21, with Liverpool 35 against 15 giving 20 named beneath', b)
}

/* S3 — the one-third bar: visitors against the census                 */
const wh7BS3 = (): string => {
  const b: string[] = []
  b.push(wh7BBox(130, 14, 480, 44, c72.panel, c72.ink))
  b.push(wh7BTxt(370, 42, 'The one-third bar: 6,039,722 against 17,922,768', 13, c72.ink))
  b.push(wh7BRect(100, 100, 560, 48, c72.white, c72.sep, 2))
  b.push(wh7BRect(100, 100, 188.7, 48, c72.amber, c72.amber, 1.6))
  b.push(wh7BTxt(194, 128, 'visitors: 6,039,722', 12, c72.ink, 'middle', '700'))
  b.push(wh7BTxt(300, 128, 'outside the gates: 17,922,768 \u2212 6,039,722 = 11,883,046', 11.5, c72.ink, 'start'))
  b.push(wh7BLine(100, 158, 288.7, 158, c72.amber, 1.6))
  b.push(wh7BLine(100, 158, 100, 164, c72.amber, 1.4))
  b.push(wh7BLine(288.7, 158, 288.7, 164, c72.amber, 1.4))
  b.push(wh7BTxt(194, 180, 'about one third', 11.5, c72.amber, 'middle', '700'))
  b.push(wh7BTxt(370, 212, '6039722 \u00f7 17922768 \u2248 33.7 percent', 12.5, c72.ink, 'middle', '700'))
  b.push(wh7BTxt(370, 234, 'against the 17,922,768 counted on 30 March 1851', 12, c72.ink))
  b.push(wh7BBox(150, 256, 440, 48, c72.panel2, c72.sep))
  b.push(wh7BTxt(370, 274, 'one season, one glass roof, one third of the counted island', 11.5, c72.tealInk))
  b.push(wh7BTxt(370, 292, '6,039,722 visitors, 17,922,768 counted \u2014 the bar to scale', 11.5, c72.ink))
  return wh7BSvg(740, 326, 'The one-third bar drawn to scale: the Exhibition of 1851 drew 6,039,722 visitors against the census population of 17,922,768 counted on 30 March 1851, about 33.7 percent, roughly one third, leaving 11,883,046 of the census outside the gates', b)
}

const exerciseBlocksB: Block[] = [
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Price the gap between machine and law: Cromford mill opened in 1771 and the first Factory Act with teeth came in 1833. Show the subtraction and say what the span covers.', solution: [
        'Sol. One subtraction spans the lesson\u2019s whole frame.',
        'Now, the gap: 1833 \u2212 1771 = 62 \u2014 from the first factory village to the first Factory Act with teeth is 62 years.',
        'Then, read the span: a full working lifetime in which the mills multiplied, the clock ruled the day and the children kept the ledger.',
        'So, the 62-year gap is the lesson\u2019s argument \u2014 the engines of 7.1 built the world, and the law answered a lifetime later.',
        'Hence: 62 years (1833 \u2212 1771), Cromford to the Act.',
      ], answer: '1833 \u2212 1771 = 62 years (Cromford 1771 to the first Factory Act with teeth)', figures: [] },
      { q: 'Work the 9 to 13 band\u2019s week: the Act of 1833 capped it at 48 hours, limited to 8 hours a day. How many working days does that imply, and what else did the band owe?', solution: [
        'Sol. One division turns the weekly cap into days.',
        'Now, the cap: 48 hours in the week for ages 9 to 13.',
        'Then, the daily limit: 8 hours a day, so 48 \u00f7 8 = 6 \u2014 the week is six working days, as the 48 \u00f7 8 = 6 days bar in the figure shows.',
        'So, six days of eight hours, with two hours of schooling owed on top under the same Act.',
        'Hence: 48 \u00f7 8 = 6 days \u2014 with 12 hours a day for the 13 to 18 band above it and the under-9s barred outright.',
      ], answer: '48 \u00f7 8 = 6 days (ages 9 to 13: 48 hours a week at 8 hours a day, plus two hours of schooling)', figures: [
        { caption: 'The 48 \u00f7 8 = 6 days bar: the 1833 Act\u2019s week for the 9 to 13 band drawn as six blocks of 8 hours making the 48-hour week, with the 12-hour band and the barred band named beneath.', svg: wh7BS1() },
      ] },
      { q: 'Work Manchester\u2019s first doubling: under 75,000 people in 1801, more than 300,000 by 1851. What multiple is that, over how many years, and what came next?', solution: [
        'Sol. One division and one subtraction price the stair\u2019s first step.',
        'Now, the multiple: 300000 \u00f7 75000 = 4 \u2014 the town grew four times over.',
        'Then, the years: 1851 \u2212 1801 = 50, so the fourfold came inside half a century.',
        'So, the first step of the doubling stair is 4\u00d7 in 50 years, and 600,000 and more by 1901 sets another doubling on top.',
        'Hence: 300000 \u00f7 75000 = 4 over 1851 \u2212 1801 = 50 years \u2014 with the mills peaking at 108 in 1853 along the way.',
      ], answer: '300000 \u00f7 75000 = 4 (under 75,000 to more than 300,000) over 1851 \u2212 1801 = 50 years, another doubling to 600,000 and more by 1901', figures: [] },
    ] },
    { level: 'L2', questions: [
      { q: 'Read Chadwick\u2019s gaps: Rutland\u2019s professionals averaged 52 and Manchester\u2019s 38; Manchester\u2019s labourers averaged 17. Compute both gaps and name what each one measures.', solution: [
        'Sol. Two subtractions read the table\u2019s two gaps.',
        'Now, the gentry gap: 52 \u2212 38 = 14 \u2014 Rutland\u2019s professional men outlived Manchester\u2019s by 14 years, place against place.',
        'Then, the labourer gap: 38 \u2212 17 = 21 \u2014 Manchester\u2019s professionals outlived its own labourers by 21 years, rank against rank in one town.',
        'So, the 14-and-21 gap ladder in the figure reads the table\u2019s whole argument: the same island, ranks 14 and 21 years apart.',
        'Hence: 52 \u2212 38 = 14 and 38 \u2212 17 = 21 \u2014 Chadwick\u2019s July 1842 table in two numbers.',
      ], answer: '52 \u2212 38 = 14 (Rutland 52 against Manchester 38); 38 \u2212 17 = 21 (Manchester 38 against its labourers\u2019 17)', figures: [
        { caption: 'The 14-and-21 gap ladder: Rutland\u2019s 52, Manchester\u2019s 38 and Manchester labourers\u2019 17 as bars to scale \u2014 52 \u2212 38 = 14 across the cities, 38 \u2212 17 = 21 across the ranks.', svg: wh7BS2() },
      ] },
      { q: 'Add Liverpool to the ladder: professionals 35, labourers 15. Compute the Liverpool gap and set it against Manchester\u2019s 21.', solution: [
        'Sol. One subtraction and one comparison close the second city.',
        'Now, the Liverpool gap: 35 \u2212 15 = 20 \u2014 the port\u2019s professionals outlived its labourers by 20 years.',
        'Then, the comparison: Manchester\u2019s gap ran 38 \u2212 17 = 21, so Liverpool\u2019s 20 is one year tighter but reads the same way.',
        'So, two cities, two ladders, one direction: the rank you held priced the years you got.',
        'Hence: 35 \u2212 15 = 20 in Liverpool against 21 in Manchester \u2014 Chadwick\u2019s table doubles the witness.',
      ], answer: '35 \u2212 15 = 20 (Liverpool); against Manchester\u2019s 38 \u2212 17 = 21 \u2014 the port\u2019s gap one year tighter', figures: [] },
      { q: 'Price the sanitary calendar: Chadwick\u2019s Report came in July 1842, the Public Health Act in 1848, and the second cholera epidemic ran 1848 to 1849. Show the gaps.', solution: [
        'Sol. Two subtractions line the calendar up.',
        'Now, Report to Act: 1848 \u2212 1842 = 6 \u2014 the law followed the table by six years.',
        'Then, the epidemic: the second cholera ran 1848 to 1849 (1849 \u2212 1848 = 1), arriving in the very year the Act passed.',
        'So, the crisis and the answer landed together \u2014 the epidemic inside the Act\u2019s first year.',
        'Hence: 1848 \u2212 1842 = 6 from Report to Act, with the second epidemic of 1848 to 1849 sharing the Act\u2019s year.',
      ], answer: '1848 \u2212 1842 = 6 years (Chadwick\u2019s Report to the Public Health Act); the second epidemic ran 1848 to 1849', figures: [] },
    ] },
    { level: 'L3', questions: [
      { q: 'Audit the borough clock: Manchester\u2019s municipal borough came in 1838 and the census baseline is 1801. Show the gap, then name the mills\u2019 peak count and year.', solution: [
        'Sol. One subtraction and one pinned count close the audit.',
        'Now, the gap: 1838 \u2212 1801 = 37 \u2014 the town ran 37 years past the first census before it got a corporation.',
        'Then, the mills: the count peaked at 108 cotton mills in 1853, fifteen years after incorporation.',
        'So, government caught up with growth late: 37 years from the 1801 baseline to the 1838 borough, with the mill census still climbing to its 1853 peak of 108.',
        'Hence: 1838 \u2212 1801 = 37, and the mills peaked at 108 in 1853.',
      ], answer: '1838 \u2212 1801 = 37 years (census baseline to municipal borough); the mills peaked at 108 in 1853', figures: [] },
      { q: 'Work the census doubling: Great Britain counted 17,922,768 on 30 March 1851 against about 9,000,000 in 1801. Show the multiple, and give the date\u2019s other first.', solution: [
        'Sol. One division and one reading carry the census.',
        'Now, the multiple: 17922768 \u00f7 9000000 \u2248 2.0 \u2014 the population had about doubled in the 50 years since 1801.',
        'Then, the other first: this is the first census in which over half lived in towns \u2014 about 54 percent, the first urban-majority count.',
        'So, the doubling and the urban majority arrive together: more people, and most of them now townspeople.',
        'Hence: 17922768 \u00f7 9000000 \u2248 2.0, and 30 March 1851 is the first urban-majority census.',
      ], answer: '17922768 \u00f7 9000000 \u2248 2.0 (about double 1801); the census of 30 March 1851 is the first with over half in towns, about 54 percent', figures: [] },
    ] },
    { level: 'L4', questions: [
      { q: 'Build the one-third bar: the Exhibition drew 6,039,722 visitors and the census counted 17,922,768. What share of the counted population passed through the doors?', solution: [
        'Sol. One division draws the one-third bar.',
        'Now, the share: 6039722 \u00f7 17922768 \u2248 0.337 \u2014 about 33.7 percent.',
        'Then, the reading: roughly one person in three of the census population visited \u2014 the one-third bar in the figure sets 6,039,722 against 17,922,768, leaving 11,883,046 outside the gates.',
        'So, a single season\u2019s exhibition pulled a third of the counted island through one glass door.',
        'Hence: 6039722 \u00f7 17922768 \u2248 33.7 percent \u2014 about one third.',
      ], answer: '6039722 \u00f7 17922768 \u2248 33.7 percent, about one third of the 17,922,768 counted', figures: [
        { caption: 'The one-third bar: the Exhibition\u2019s 6,039,722 visitors drawn against the census population of 17,922,768 counted on 30 March 1851 \u2014 33.7 percent, about one third.', svg: wh7BS3() },
      ] },
      { q: 'Span the Exhibition: it opened 1 May 1851 and closed 15 October. Show the 167-day count, then use the reported average day of 42,831 to say how many days were counted.', solution: [
        'Sol. One month sum and one division carry the two clocks.',
        'Now, the span: 30 + 30 + 31 + 31 + 30 + 15 = 167 days from 1 May to 15 October 1851.',
        'Then, the average: 6039722 \u00f7 42831 \u2248 141 \u2014 the reported average day of 42,831 implies about 141 counted days.',
        'So, the doors stood open 167 calendar days, but the counts behind the average ran over about 141 \u2014 the ledger\u2019s honest clause.',
        'Hence: 167 days open, 42,831 the reported average day, about 141 counted.',
      ], answer: '30 + 30 + 31 + 31 + 30 + 15 = 167 days (1 May to 15 October 1851); 6039722 \u00f7 42831 \u2248 141 counted days at the reported average of 42,831', figures: [] },
    ] },
    { level: 'L5', questions: [
      { q: 'Weigh the shilling days: 4.5 million of the Exhibition\u2019s admissions cost one shilling, against 6,039,722 in all. What share is that, and how many admissions paid more?', solution: [
        'Sol. One division and one subtraction weigh the cheap days.',
        'Now, the share: 4500000 \u00f7 6039722 \u2248 0.745 \u2014 about 74.5 percent of all admissions were shilling days.',
        'Then, the rest: 6039722 \u2212 4500000 = 1539722 tickets above a shilling \u2014 the season tickets and the dear days.',
        'So, the crowd was a shilling crowd: about 74.5 percent came on the cheap days, carried in by the works committees and the railway excursions.',
        'Hence: 4500000 \u00f7 6039722 \u2248 74.5 percent, with 1539722 admissions paying more.',
      ], answer: '4500000 \u00f7 6039722 \u2248 74.5 percent shilling admissions; 6039722 \u2212 4500000 = 1539722 paid above a shilling', figures: [] },
      { q: 'Size the Crystal Palace: about 92,000 m\u00b2 of glass, about 23 acres. Show the conversion, then price the build in labourers and months.', solution: [
        'Sol. One division and one workforce count size the building.',
        'Now, the conversion: 92000 \u00f7 4000 = 23 \u2014 at 4,000 m\u00b2 to the acre, the glass area is about 23 acres.',
        'Then, the build: about 5,000 labourers raised the prefabricated frame and glass in roughly five months.',
        'So, the largest building on earth was an assembly job \u2014 92,000 m\u00b2 of standard parts over Hyde Park inside one season\u2019s run-up.',
        'Hence: 92000 \u00f7 4000 = 23 acres; about 5,000 labourers, about five months.',
      ], answer: '92000 \u00f7 4000 = 23 acres (about 92,000 m\u00b2 of glass); built by about 5,000 labourers in about five months', figures: [] },
      { q: 'Read the peak against the average: the biggest day drew 109,915 visitors on 7 October, and the reported average day was 42,831. What multiple is the peak of the average?', solution: [
        'Sol. One division reads the peak against the average.',
        'Now, the multiple: 109915 \u00f7 42831 \u2248 2.6 \u2014 the peak day ran about 2.6 times the reported average.',
        'Then, the date: 7 October sat inside the closing fortnight \u2014 the season finished with its biggest crowd.',
        'So, the average hides the surge: a season that ended at 2.6 times its daily norm.',
        'Hence: 109915 \u00f7 42831 \u2248 2.6 \u2014 the 7 October peak of 109,915 against the average day of 42,831.',
      ], answer: '109915 \u00f7 42831 \u2248 2.6 (the 7 October peak of 109,915 against the reported average day of 42,831)', figures: [] },
    ] },
    { level: 'L6', questions: [
      { q: 'Argue the factory-world thesis with pinned numbers: 62 years from Cromford to the Act, 48 \u00f7 8 = 6 for the children, 14 and 21 in Chadwick\u2019s table, 4\u00d7 for Manchester, one third of the census at the Exhibition. State the thesis in one sentence.', solution: [
        'Sol. Five pins, one sentence \u2014 assemble first, argue second.',
        'Now, law and children: 1833 \u2212 1771 = 62 years from the first factory village to the first Act with teeth, whose 9-to-13 band ran 48 \u00f7 8 = 6 days a week.',
        'Then, health: Chadwick\u2019s 1842 table gapped 52 \u2212 38 = 14 and 38 \u2212 17 = 21 \u2014 the towns killed by rank.',
        'Then, cities and the show: Manchester grew 300000 \u00f7 75000 = 4 in 50 years, and the Exhibition pulled 6039722 \u00f7 17922768 \u2248 33.7 percent of the census through one door.',
        'So, machine, children, disease, city and spectacle moved on one clock \u2014 a new world of work, counted.',
        'Hence: between 1771 and 1851 Britain built a factory world faster than it learned to govern it \u2014 and the gaps (62 years, 6 days, 14 and 21, 4\u00d7, one third) are the evidence.',
      ], answer: 'Between 1771 and 1851 Britain built a factory world faster than it learned to govern it: 1833 \u2212 1771 = 62, 48 \u00f7 8 = 6 days, 52 \u2212 38 = 14 and 38 \u2212 17 = 21, 300000 \u00f7 75000 = 4, 6039722 \u00f7 17922768 \u2248 33.7 percent', figures: [] },
      { q: 'Build the bridge to 7.3: the census found 17,922,768 with over half in towns, and Chadwick\u2019s table priced a Manchester labourer\u2019s average death at 17. Compute half the census, then argue in one sentence what the new rich and the new poor will debate.', solution: [
        'Sol. One division and one reading build the bridge.',
        'Now, the split: 17922768 \u00f7 2 = 8961384 \u2014 half the counted population, and since the towns held over half, the urban half ran past 8961384.',
        'Then, the stakes: the same census society priced a Manchester labourer\u2019s average death at 17 \u2014 the 38 \u2212 17 = 21 gap below its own professionals.',
        'So, the new rich owned the mills, the new poor worked them, and both sides now hold numbers the other must answer.',
        'Hence: half the census is 17922768 \u00f7 2 = 8961384 and the poor\u2019s ledger reads 17 \u2014 lesson 7.3 is the debate those two numbers set up.',
      ], answer: '17922768 \u00f7 2 = 8961384 (half the census, the towns over half); the debate of 7.3: the new rich against the new poor, with 17 as the labourers\u2019 pinned age at death', figures: [] },
    ] },
  ] },
]

/* ---- 10. the lesson export ---- */
export const lessonWh702: Lesson = {
  id: 'wh-factory-world-and-its-cities',
  number: '7.2',
  title: 'The Factory World and Its Cities',
  concepts: [
    'the factory as machine',
    'the clock and the shift',
    'the children\u2019s ledger',
    'Chadwick\u2019s table',
    'the cholera years',
    'Snow and the pump',
    'Manchester\u2019s doubling stair',
    'the census and the Exhibition',
  ],
  objectives: [
    'Recompute the frame: 1833 \u2212 1771 = 62 years from Cromford, the first factory village, to the first Factory Act with teeth \u2014 and read the factory as machine: power, supervision and the division of labour replacing the season and the task',
    'Recompute the Act of 1833\u2019s three bands: under-9s barred from the textile mills; ages 9 to 13 at 48 hours a week limited to 8 hours a day (48 \u00f7 8 = 6 days) with two hours of schooling; ages 13 to 18 at 12 hours a day; the first factory inspectorate of four inspectors \u2014 and what the textile-only Act did not touch',
    'Recompute Chadwick\u2019s July 1842 table and its gaps: Manchester 38 professional, 20 tradesmen, 17 labourers; Liverpool 35, 22, 15; Rutland 52, 41, 38; the gaps 52 \u2212 38 = 14, 38 \u2212 17 = 21, 35 \u2212 15 = 20',
    'Recompute the cholera ledger: first cases autumn 1831, the summer 1832 epidemic (Britain 32,000 dead, London 6,536, \u201cKing Cholera\u201d), the second epidemic 1848 to 1849, the Public Health Act 1848 (1848 \u2212 1842 = 6), and Snow at the Broad Street pump \u2014 more than 500 deaths, the handle removed 8 September, cases already falling',
    'Recompute the cities: Manchester under 75,000 (1801) to more than 300,000 (1851) to 600,000 and more (1901), 300000 \u00f7 75000 = 4 in 50 years; the mills peaked at 108 in 1853; the municipal borough 1838 (1838 \u2212 1801 = 37); the census of 30 March 1851 counting 17,922,768 in Great Britain (17922768 \u00f7 9000000 \u2248 2.0) \u2014 the first urban-majority census, over half in towns',
    'Recompute the Great Exhibition ledger: 167 days (30 + 30 + 31 + 31 + 30 + 15, 1 May to 15 October 1851); 13,000 exhibits; 6,039,722 visitors (6039722 \u00f7 17922768 \u2248 33.7 percent, one third of the census); the reported average day 42,831 (implying about 141 counted days) and the 7 October peak of 109,915; 4.5 million shilling admissions \u2248 74.5 percent; the Crystal Palace about 92,000 m\u00b2 \u2248 23 acres raised by 5,000 labourers in about five months \u2014 and the honest reading: the century\u2019s self-portrait handing its new rich and new poor to 7.3\u2019s debate',
  ],
  prerequisites: ['wh-why-britain-first'],
  sources: ['wh-web-factories', 'wh-ncert-canon', 'wh-survey-ground'],
  blocks: [
    ...openingBlocksB,
    ...machineBlocks,
    ...childrenBlocks,
    ...sanitaryBlocks,
    ...citiesBlocks,
    ...exhibitionBlocks,
    ...termsBlocksB,
    ...formulaBlocksB,
    ...quizBlocksB,
    ...exerciseBlocksB,
  ],
}

/* ================================================================== */
/* lesson 7.3 — from docs/research/wh-ch07-wip/part-wh703.ts            */
/* ================================================================== /* part-wh703 — seat 7.3 'Capitalism, Socialism and the Century's Debate' (HSS RUN 12, task 12-3, orchestrator-written after the solo + fast-tier deaths landed empty — the sanctioned last resort)
 * Staged saves: helpers + figure functions first, then the body sections,
 * then quiz + exercises + the lesson export. The ch.6 hand-off is cashed in
 * at the open: the revolutions made citizens; the engines made classes. */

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
const openingBlocksC: Block[] = [
  { kind: 'para', text: 'Seat 7.1 built the engines and seat 7.2 walked the streets they filled; this seat is the argument about what both of them made. Between the founding text of the market and the founding text of the socialist critique lie exactly 72 years: Smith’s An Inquiry into the Nature and Causes of the Wealth of Nations appeared in 1776 and the Manifesto of the Communist Party came off a London press in February 1848, and 1848 − 1776 = 72. Every voice you will meet in this lesson stands somewhere on the line between those two books. Some wrote the market’s grammar, some counted its casualties, some marched against it, and two of them tried to explain it as a system whose replacement they considered inevitable. The century’s whole political argument — the one the GS-I register prices as ‘political philosophies like Communism, Capitalism, Socialism — their forms and effect on society’ — is the story of that line.' },
  { kind: 'para', text: 'What was the argument actually about? Three questions, asked again and again as the factory system spread. First, ownership: who commands the engines, the mills and the capital that drive them. Second, distribution: who keeps the product, and on what rule — wages bargained in the market, hours set by law, or the value of the work itself. Third, the state’s duty: whether government should stand aside so the market can work, or step in so the workers can live. The answers define the century’s camps: the classical economists built the case for standing aside, Owen built the case that humane management pays, the Chartists demanded the vote as the instrument to change the rules, and Marx and Engels argued the rules themselves were the problem.' },
  { kind: 'callout', tone: 'historical', title: 'The words were young', text: 'A small honesty about vocabulary: the century’s quarrel outran its dictionary. In 1776 Smith never spoke of ‘capitalism’ — the word hardened decades later, and the thinkers of the 1830s and 1840s usually said ‘the capitalist class’ or ‘the masters’. ‘Socialism’ and ‘communism’ were likewise young words in 1848, brand-new labels for grievances and hopes that were already decades old. When you meet the labels in an exam question, date the ideas, not just the nouns.' },
  { kind: 'para', text: 'The exam stakes are explicit. UPSC GS-I carries the line about industrial revolution and political philosophies — their forms and their effect on society — and expects the arc from Smith through Owen to Marx with dates and consequences. AP World History: Modern prices the same ground as topics 5.7 (Economic Developments and Innovations in the Industrial Age) and 5.8 (Reactions to the Industrial Economy), and NCERT’s class XI Theme 9 and class X chapter 4 teach the factory system and its critics in almost exactly this order. Read the figures the way the prose reads them: F1 sets the books on one timeline, F2 weighs Owen’s hours, F3 climbs the protest ladder rung by rung, F4 puts the three petitions side by side to scale, F5 measures the span between the Manifesto and Kapital, and F6 walks the Reform Acts stair.' },
  { kind: 'para', text: 'Watch one thread through the whole seat: every camp in this argument believed it was describing the SAME factory world, and the disagreement was about what to do with the description. The classical economists saw self-correcting markets; Owen saw books he could rebalance; the Chartists saw a Parliament they could not reach; Marx and Engels saw a system with a replacement already growing inside it. By the end of the lesson you should be able to state each description in one sentence, date its founding document, and name the one reform it actually won — because that is precisely what the exam registers ask: the forms of the philosophies, and their effect on society.' },
  { kind: 'figure', caption: 'The classical timeline, 1776 to 1846 — Smith, Malthus, Ricardo, the League and the repeal on one axis', svg: wh7CF1() },
]

/* ================= SECTION 1 — the classical voice ================= */
const sec1BlocksC: Block[] = [
  { kind: 'heading', text: 'The classical voice' },
  { kind: 'para', text: 'Adam Smith published the Wealth of Nations in 1776, the year of the American Declaration, and its argument was as radical in economics as Jefferson’s was in politics. The division of labour — Smith’s famous pin factory, where ten workers specialising in eighteen operations could make tens of thousands of pins a day — multiplies output; the market, guided by what he called the invisible hand, coordinates the specialisations without any master plan; and free trade lets each nation buy cheap rather than make dear. The book’s political claim followed: where the state cannot know, the market can coordinate. For the next seventy years this was the growing science’s centre of gravity, and its students filled the chairs and the ministries.' },
  { kind: 'para', text: 'Twenty-two years after Smith came the century’s gloomiest arithmetic: Thomas Malthus’s Essay on the Principle of Population, 1798 (1798 − 1776 = 22). Population, Malthus argued, grows geometrically — doubling where food can only grow arithmetically — so misery and vice must check any real advance in wages beyond subsistence. The essay was written against the optimistic rationalists, but it landed on the factory world like a verdict: wages could not be raised by will, only held down by arithmetic. The honest clause belongs here: Malthus’s arithmetic was later shown to fit neither agriculture nor the actual nineteenth century, but in its own decade it was read as a licence for inaction — the poor law reformers of the 1830s leaned on it openly.' },
  { kind: 'para', text: 'David Ricardo completed the kit in 1817 (1817 − 1776 = 41) with the Principles of Political Economy and Taxation. From him the century took comparative advantage — even a nation worse at making everything gains from trading at what it does least badly — along with the theory of rent and the iron-willed model of wages gravitating to subsistence. Ricardo’s method was abstract in a way Smith’s never was: markets became systems of equations long before they were photographed. Together the three books gave the manufacturers a complete grammar: production multiplies, population checks, trade enriches, and the state that interferes only slows the machine.' },
  { kind: 'para', text: 'The kit went into power on one specific question: the Corn Laws, the tariffs that kept grain dear for the landowners’ benefit and bread dear for everyone else. The Anti-Corn Law League was formed in Manchester in 1839 — a city of manufacturers, as its enemies said — and campaigned with the century’s new tools: mass meetings, penny postage, statistics and free-trade pamphlets by the million. Repeal came in June 1846 (1846 − 1839 = 7), carried by a Conservative prime minister, Robert Peel, against his own party’s greater half. Cheap bread was the promise; free trade was the doctrine; and the manufacturers had shown that a doctrine could be made law by organisation. F1 puts the five moments of the classical voice on one axis.' },
]

/* ================= SECTION 2 — the humane count ================= */
const sec2BlocksC: Block[] = [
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
const sec3BlocksC: Block[] = [
  { kind: 'heading', text: 'The protest ladder' },
  { kind: 'para', text: 'The ladder’s first rung was swung, not written. In 1811 the Luddite raids began in the Nottingham stocking and frame trades: workshops entered by night, frames smashed by hammers, the attackers masked and sworn. Parliament answered in 1812 with the Frame Breaking Act making machine-breaking a capital crime — and with 12,000 troops policing the Midlands, more than Wellington was then commanding in the Peninsula. Read the Luddites honestly: they were not anti-technology theorists; they were hand workers whose piece rates collapsed as the frames spread, and the machine was the visible handle of a price they could not otherwise touch. The act hanged a few and stopped none of the frames.' },
  { kind: 'para', text: 'The second rung was political, and it ended in blood. On 16 August 1819 a crowd of around 60,000 filled St Peter’s Fields in Manchester — families in their best clothes, banners reading for universal suffrage — to hear the radical orator Henry Hunt. The local magistrates ordered the yeomanry to arrest Hunt from the platform; the cavalry charged through the packed crowd; the estimates this seat pins run from eleven to eighteen dead and four hundred to seven hundred injured. The crowd’s name for it did the century’s work: Peterloo, coined in contempt of the fields at Waterloo four years on. Within months Parliament passed the Six Acts, tightening meetings and the press — the state’s first answer to the protest was repression, and the memory of Peterloo radicalised a generation.' },
  { kind: 'para', text: 'The third rung was organisational. From 1799 and 1800 the Combination Acts had made collective bargaining itself effectively criminal; the repeal of 1824 (1824 − 1800 = 24 years of illegality) legalised unions — and the strike waves that followed briefly frightened the legislators into partial re-criminalisation in 1825, but the principle had escaped. Ten years on came the movement’s martyrdom: at Tolpuddle in Dorset in 1834, six farm labourers were sentenced to seven years’ transportation to Australia for swearing secret oaths in a friendly society. The campaign that followed — mass meetings, a huge petition, the march on the Home Office — won their pardon by 1836 (1836 − 1834 = 2), and the six came home heroes. The lesson the unions took: legality must be won publicly, and solidarity organised is solidarity defended.' },
  { kind: 'para', text: 'Climb the whole ladder and its shape is the century’s political education: from smashing frames (1811), to demanding the vote in the open (1819), to organising legally (1824), to the martyrdom that proved publicity was protection (1834), to a national charter (1838) — 1811 to 1838 is 27 years from hammers to a written programme. F3 draws it as six rungs. What changed along the way was not grievance but method: each generation learned that the state responds to organised, visible, legal pressure far more reliably than to sabotage or to crowds alone. That lesson, more than any single event, is what made the Chartism of the next section possible.' },
  { kind: 'para', text: 'Read the ladder against the state’s replies and a second pattern appears: every rung produced a law, and every law taught the movement something about the law’s limits. The Frame Breaking Act made a martyr’s death out of a broken machine; the Six Acts after Peterloo made the platform and the press expensive; the Tolpuddle sentence made secrecy look dangerous and publicity look protective. Each reply bought quiet and cost legitimacy, and the movement’s next generation — the Chartists of section 4 — inherited both the quiet and the lesson: organise openly, petition massively, and make the state answer in public.' },
  { kind: 'figure', caption: 'The protest ladder — six rungs from the Luddite frames of 1811 to the People’s Charter of 1838', svg: wh7CF3() },
]

/* ================= SECTION 4 — the Charter and the petitions ================= */
const sec4BlocksC: Block[] = [
  { kind: 'heading', text: 'The Charter and the petitions' },
  { kind: 'para', text: 'The People’s Charter of 1838 was the workers’ answer to the Reform Act of 1832 that had enfranchised the middle class and left them outside. Its six points were simple enough to print on a card: manhood suffrage, the secret ballot, no property qualification for members of Parliament, payment of members, equal constituencies, and annual parliaments. Five of the six aimed at making Parliament describable by the whole working population rather than the propertied tenth; only annual parliaments carried the old radical impatience. The Charter was drawn up by the London Working Men’s Association and carried into the country by orators and newspapers — above all the Northern Star of Feargus O’Connor — and it became the first national, mass, working-class political movement: Chartism.' },
  { kind: 'para', text: 'Chartism petitioned Parliament three times, and the three petitions tell its whole life. In June 1839 the first came down to the House with over 1.25 million signatures and was rejected without a hearing; the agitation that followed produced risings that were easily put down. In 1842 came the giant: 3.3 million signatures — about a third of Britain’s adult population, and well over two and a half times the first — rejected again; the same year’s strike wave spread across the manufacturing districts as far as the government treated it as insurrection. In 1848, the year of revolutions in Europe, the third petition was claimed at five million; the counting that followed exposed the claim as wildly inflated, and the movement’s credibility died on the same day its monster meeting was dissolved in the rain at Kennington Common.' },
  { kind: 'callout', tone: 'warn', title: 'The counting lesson', text: 'The 1848 petition is a standing lesson in verification: a figure announced is not a figure established. When the clerks counted, the claimed five million came to far less, duplicate and comic entries included — and the press made the mockery of the count the obituary of the whole movement. Whenever an exam question offers a signature count, ask whether it was the claim or the certified number.' },
  { kind: 'para', text: 'Why did Chartism fail? Partly the state’s answer — troops at every monster meeting, O’Connor and other leaders jailed, the press taxed and watched — and partly the movement’s own split between ‘moral force’ and ‘physical force’ factions that let opponents paint it as insurrection. Partly, too, the economy: the mid-1840s recovery and cheap bread after 1846 took the edge off the grievance. But the honest clause of this seat belongs in section 6: five of the six points became law within the century — the ballot in 1872, payment of members in 1911, the property qualification and the unequal constituencies dismantled step by step — so the Charter failed as a campaign and succeeded as a programme. F4 puts the three petitions side by side, to scale, with the 1848 bar drawn as an outline because its count did not hold.' },
  { kind: 'para', text: 'Notice too what the petitions built besides signatures: a national organisation that did not exist before them. To gather millions of names the movement needed local societies in every manufacturing town, a newspaper of its own, travelling lecturers, and a central office that could count and collate — the machinery of a mass party, assembled two decades before either major party built anything comparable. The monster meetings were its ceremonies, the Northern Star its common text, and the three petitions its proof of scale. When the 1848 count discredited the claim, that machinery — not the numbers — was what survived, and later movements from the trade unions to the suffrage campaigns would borrow it piece by piece.' },
  { kind: 'figure', caption: 'The petition bars — over 1.25 million signatures in June 1839, 3.3 million in 1842, and the claimed five million of 1848 drawn as an outline, with the honest clause in the caption text', svg: wh7CF4() },
]

/* ================= SECTION 5 — the socialist answer ================= */
const sec5BlocksC: Block[] = [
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
const termsBlocksC: Block[] = [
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
const formulaBlocksC: Block[] = [
  { kind: 'formula', name: 'the book intervals', latex: '1798 - 1776 = 22, \\quad 1817 - 1776 = 41', note: 'Malthus twenty-two years after Smith; Ricardo forty-one — the classical kit assembled inside one lifetime.' },
  { kind: 'formula', name: 'the protest half-century', latex: '1838 - 1811 = 27', note: 'from the Luddite frames to the People’s Charter in 27 years — method changed, grievance did not.' },
  { kind: 'formula', name: 'the petition ladder', latex: '1.25 < 3.3 \\ll 5', note: 'millions of signatures: June 1839, 1842 (about a third of Britain’s adults), and the claimed 1848 five — the count that failed verification is the honest clause.' },
  { kind: 'formula', name: 'the Manifesto-to-Kapital span', latex: '1867 - 1848 = 19', note: 'the pamphlet to the analysis: 19 years, with the First International at 1864 = 1848 + 16 on the span.' },
  { kind: 'formula', name: 'the Reform Acts stair', latex: '1867 - 1832 = 35, \\quad 1884 - 1867 = 17', note: 'the vote widened in three steps across 52 years — the Chartists’ first point at Parliament’s pace.' },
]

/* ================= QUIZ ================= */
const quizBlocksC: Block[] = [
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
const exerciseBlocksC: Block[] = [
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
    ...openingBlocksC,
    ...sec1BlocksC,
    ...sec2BlocksC,
    ...sec3BlocksC,
    ...sec4BlocksC,
    ...sec5BlocksC,
    ...sec6Blocks,
    ...termsBlocksC,
    ...formulaBlocksC,
    ...quizBlocksC,
    ...exerciseBlocksC,
  ],
}

/* ================================================================== */
/* lesson 7.4 — from docs/research/wh-ch07-wip/part-wh704.ts            */
/* ================================================================== /* part-wh704 — seat 7.4 'The Industrial-Military Engine' (HSS RUN 12, task 12-4, orchestrator-written after the solo + fast-tier deaths landed empty — the sanctioned last resort, the seat-7.3 precedent this same run)
 * Staged saves: helpers + figure functions first, then the body sections,
 * then quiz + exercises + the lesson export. The ch.6/ch.7 hand-off is
 * cashed in at the open: the engines that Britain built first left home. */

const c74 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const f74 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const wh7DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const wh7DTxt = (x: number, y: number, s: string, size = 13, color = c74.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f74}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const wh7DLine = (x1: number, y1: number, x2: number, y2: number, color = c74.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const wh7DBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const wh7DRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.6): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const wh7DDot = (x: number, y: number, color = c74.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const wh7DPoly = (pts: string, fill: string, stroke: string, sw = 1.6, dash = ''): string =>
  `<polygon points="${pts}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const wh7DArrow = (x1: number, y1: number, x2: number, y2: number, color = c74.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
/* amendment-16 step badge: light disc, dark ink, the colour on the ring */
const wh7DBadge = (x: number, y: number, n: string, ring: string): string =>
  `<circle cx="${x}" cy="${y}" r="11" fill="${c74.panel}" stroke="${ring}" stroke-width="2"/>` +
  `<text x="${x}" y="${y + 4}" font-family="${f74}" font-size="11.5" fill="${c74.ink}" text-anchor="middle" font-weight="700">${n}</text>`

/* wh7D figure functions                                               */

/* F1 — the spread panel: six stations from Cromford to the Trans-Siberian */
const wh7DF1 = (): string => {
  const b: string[] = []
  b.push(wh7CLineStub())
  const rows = [
    { yr: '1771', l1: 'Britain — Cromford mill', l2: 'the factory village begins', ring: c74.green, y: 46 },
    { yr: '1813', l1: 'the USA — Waltham, the Boston Manufacturing Company', l2: 'the first integrated spinning-and-weaving factory, 400,000 dollars', ring: '#2563eb', y: 92 },
    { yr: '1834', l1: 'Germany — the Zollverein customs union', l2: 'one market before one railway', ring: c74.amber, y: 138 },
    { yr: '1853', l1: 'the Crimea — the first high-technology war', l2: 'railways, telegraph, photography in the field', ring: c74.red, y: 184 },
    { yr: '1872', l1: 'Japan — the Tomioka Silk Mill', l2: 'the Meiji state\u2019s model with French technology; Yawata follows 1901', ring: c74.orange, y: 230 },
    { yr: '1891', l1: 'Russia — the Trans-Siberian begun', l2: 'the state as entrepreneur, eastward', ring: c74.teal, y: 276 },
  ]
  rows.forEach((r, i) => {
    b.push(wh7DBadge(96, r.y, `${i + 1}`, r.ring))
    b.push(wh7CTxtStub(r.y, r.l1, r.l2, r.yr))
  })
  return wh7DSvg(740, 306, 'The spread panel: six industrial stations from Cromford 1771 to the Trans-Siberian begun 1891', b.join(''))
}
/* the F1 stubs keep the rows honest without inline clutter */
const wh7CLineStub = (): string => `<line x1="70" y1="30" x2="70" y2="284" stroke="${c74.sep}" stroke-width="2"/>`
const wh7CTxtStub = (y: number, l1: string, l2: string, yr: string): string =>
  `<text x="118" y="${y - 5}" font-family="${f74}" font-size="12" fill="${c74.ink}" text-anchor="start" font-weight="600">${l1}</text>` +
  `<text x="118" y="${y + 11}" font-family="${f74}" font-size="11.5" fill="${c74.mid}" text-anchor="start">${l2}</text>` +
  `<text x="688" y="${y - 5}" font-family="${f74}" font-size="11.5" fill="${c74.mid}" text-anchor="end">${yr}</text>`
/* F2 — the Adler panel: Nuremberg to Furth, 7 December 1835            */
const wh7DF2 = (): string => {
  const b: string[] = []
  b.push(wh7DLine(70, 130, 640, 130, c74.ink, 2.5))
  b.push(wh7DBadge(120, 130, 'A', c74.green))
  b.push(wh7DBadge(590, 130, 'B', c74.amber))
  b.push(wh7DTxt(120, 104, 'Nuremberg', 12.5, c74.ink, 'middle', '700'))
  b.push(wh7DTxt(590, 104, 'Furth', 12.5, c74.ink, 'middle', '700'))
  b.push(wh7DArrow(140, 130, 570, 130, c74.teal, 3))
  b.push(wh7DTxt(355, 118, 'the Adler — built in Newcastle, driven by an English crew', 12, c74.ink, 'middle', '600'))
  b.push(wh7DTxt(355, 152, 'opened 7 December 1835 — about 1,200 carried at the opening', 11.5, c74.mid, 'middle'))
  b.push(wh7DTxt(355, 170, 'about 500,000 passengers in the first year', 12, c74.ink, 'middle', '700'))
  b.push(wh7DTxt(70, 208, 'the state had made one market (the Zollverein, 1834) one year before it made one railway', 11.5, c74.mid, 'start'))
  return wh7DSvg(740, 226, 'The Adler panel: the first German steam railway from Nuremberg to Furth, opened 7 December 1835', b.join(''))
}

/* F3 — the steel gate: the 1850 iron census and the Bessemer door      */
const wh7DF3 = (): string => {
  const b: string[] = []
  b.push(wh7DTxt(70, 40, 'the 1850 census, recalled', 12, c74.ink, 'start', '700'))
  b.push(wh7DRect(70, 58, 540, 30, c74.panel, '', 0))
  b.push(wh7DTxt(80, 78, 'pig iron: 2,250,000 tons', 12, c74.ink, 'start', '600'))
  b.push(wh7DRect(70, 108, 12, 30, c74.teal, '', 0))
  b.push(wh7DTxt(94, 128, 'steel: about 50,000 tons — 50,000 / 2,250,000 ≈ 2.2 per cent', 12, c74.ink, 'start', '600'))
  b.push(wh7DTxt(70, 172, 'the gate:', 12, c74.ink, 'start', '700'))
  b.push(wh7DArrow(140, 168, 320, 168, c74.amber, 3))
  b.push(wh7DTxt(336, 168, 'Bessemer\u2019s converter, patented 1856', 12, c74.ink, 'start', '600'))
  b.push(wh7DTxt(336, 186, '1856 \u2212 1848 = 8 years after the Manifesto', 12, c74.mid, 'start'))
  b.push(wh7DTxt(70, 206, 'steel\u2019s century follows: rails, ships, guns, girders — the converter blows the door open', 11.5, c74.mid, 'start'))
  return wh7DSvg(740, 224, 'The steel gate: of 2.25 million tons of pig iron in 1850 only about 2.2 per cent was steel, until the Bessemer converter of 1856', b.join(''))
}

/* F4 — the Crimean ledger: the composition of 450,015                  */
const wh7DF4 = (): string => {
  const b: string[] = []
  const total = 560
  const combat = Math.round(total * 73125 / 450015)
  const disease = total - combat
  b.push(wh7DTxt(90, 44, 'the Crimean ledger, 1853 to 1856', 12.5, c74.ink, 'start', '700'))
  b.push(wh7DRect(90, 62, combat, 34, c74.red, '', 0))
  b.push(wh7DRect(90 + combat, 62, disease, 34, c74.amber, '', 0))
  b.push(wh7DTxt(90 + combat / 2, 84, 'combat', 11.5, c74.white, 'middle', '700'))
  b.push(wh7DTxt(90 + combat + disease / 2, 84, 'disease and the rest', 11.5, c74.ink, 'middle', '700'))
  b.push(wh7DTxt(90, 122, '73,125 combat deaths', 12, c74.red, 'start', '700'))
  b.push(wh7DTxt(330, 122, '+ 376,890 non-combat deaths', 12, c74.amber, 'start', '700'))
  b.push(wh7DTxt(90, 144, '= 450,015 dead in all — disease about 5.2 times the battlefield', 12.5, c74.ink, 'start', '700'))
  b.push(wh7DTxt(90, 172, 'at the worst points ten men died of sickness for every one who fell to wounds', 11.5, c74.mid, 'start'))
  b.push(wh7DTxt(90, 196, 'the bar to scale: 560 px = 450,015', 11, c74.mid, 'start'))
  return wh7DSvg(740, 214, 'The Crimean ledger composition bar: 73,125 combat deaths against 376,890 non-combat deaths, 450,015 in all', b.join(''))
}

/* F5 — the Sedan funnel: the 121,000 sum and the German 9,000          */
const wh7DF5 = (): string => {
  const b: string[] = []
  const pxPer1000 = 3.8
  const w1 = Math.round(17 * pxPer1000), w2 = Math.round(21 * pxPer1000), w3 = Math.round(83 * pxPer1000)
  b.push(wh7DTxt(90, 40, 'Sedan, 1 to 2 September 1870 — the French losses, one stacked bar', 12, c74.ink, 'start', '700'))
  let x = 90
  b.push(wh7DRect(x, 56, w1, 30, c74.red, '', 0)); x += w1
  b.push(wh7DRect(x, 56, w2, 30, c74.amber, '', 0)); x += w2
  b.push(wh7DRect(x, 56, w3, 30, c74.orange, '', 0))
  b.push(wh7DTxt(90 + w1 / 2, 76, '17k', 11, c74.white, 'middle', '700'))
  b.push(wh7DTxt(90 + w1 + w2 / 2, 76, '21k', 11, c74.ink, 'middle', '700'))
  b.push(wh7DTxt(90 + w1 + w2 + w3 / 2, 76, '83k', 11, c74.white, 'middle', '700'))
  b.push(wh7DTxt(90, 112, '17,000 casualties + 21,000 captured + 83,000 surrendered = 121,000', 12, c74.ink, 'start', '700'))
  b.push(wh7DTxt(90, 132, 'Napoleon III captured with about 104,000 trapped; the empire fell two days on', 11.5, c74.mid, 'start'))
  b.push(wh7DRect(90, 152, Math.round(9 * pxPer1000), 24, c74.green, '', 0))
  b.push(wh7DTxt(90 + Math.round(9 * pxPer1000) + 12, 168, 'the German side: about 9,000 — the funnel\u2019s narrow end', 11.5, c74.ink, 'start', '600'))
  b.push(wh7DTxt(90, 200, 'bars to scale at 3.8 px per 1,000 men', 11, c74.mid, 'start'))
  return wh7DSvg(740, 216, 'The Sedan funnel: 17,000 plus 21,000 plus 83,000 makes 121,000 French lost against about 9,000 German', b.join(''))
}

/* F6 — the arms timeline: 1856 to 1884, with Berlin drawn hollow       */
const wh7DF6 = (): string => {
  const b: string[] = []
  const X = (year: number): number => 60 + (year - 1856) * 18
  b.push(wh7DLine(60, 140, 700, 140, c74.ink, 2.5))
  b.push(wh7DBadge(X(1856), 126, '1', c74.amber))
  b.push(wh7DBadge(X(1862), 126, '2', c74.teal))
  b.push(wh7DBadge(X(1866), 126, '3', c74.red))
  b.push(wh7DBadge(X(1884), 126, '4', c74.orange))
  b.push(`<circle cx="590" cy="126" r="11" fill="none" stroke="${c74.sep}" stroke-width="2.4" stroke-dasharray="6 4"/>`)
  b.push(wh7DTxt(30, 104, 'Bessemer\u2019s converter, 1856', 11.5, c74.ink, 'start', '600'))
  b.push(wh7DTxt(240, 88, 'K\u00f6niggr\u00e4tz (Sadowa), 3 July 1866', 11.5, c74.ink, 'middle', '600'))
  b.push(wh7DTxt(168, 172, 'the Gatling patent, 4 November 1862', 11.5, c74.ink, 'middle', '600'))
  b.push(wh7DTxt(580, 172, 'the Maxim gun — fully automatic, 1884', 11.5, c74.ink, 'end', '600'))
  b.push(wh7DTxt(735, 88, 'Berlin, 1884 to 1885', 11.5, c74.mid, 'end', '600'))
  b.push(wh7DTxt(735, 112, 'ch.8\u2019s whole subject', 11, c74.mid, 'end'))
  return wh7DSvg(740, 208, 'The arms timeline from Bessemer 1856 to the Maxim gun 1884, with the Berlin Conference of 1884 to 1885 drawn hollow for the next chapter', b.join(''))
}

/* ---- solution figures (inside the exercises) ---- */

/* S1 — the 450,015 composition bar drawn as the sum it is */
const wh7DS1 = (): string => {
  const b: string[] = []
  const px = 600 / 450015
  b.push(wh7DRect(80, 46, Math.round(73125 * px), 26, c74.red, '', 0))
  b.push(wh7DTxt(80 + Math.round(73125 * px) + 12, 64, '73,125 combat deaths', 11.5, c74.ink, 'start', '600'))
  b.push(wh7DRect(80, 86, Math.round(376890 * px), 26, c74.amber, '', 0))
  b.push(wh7DTxt(80, 132, '376,890 non-combat deaths (disease, cold, the camp)', 11.5, c74.ink, 'start', '600'))
  b.push(wh7DTxt(80, 156, 'sum:', 12, c74.mid, 'start', '700'))
  b.push(wh7DRect(80, 164, 600, 28, c74.teal, '', 0))
  b.push(wh7DTxt(80, 210, '450,015 dead in all', 12, c74.ink, 'start', '700'))
  b.push(wh7DTxt(80, 228, 'bars to scale: 600 px = 450,015', 11, c74.mid, 'start'))
  return wh7DSvg(740, 242, 'The 450,015 composition bar drawn as the sum: 73,125 combat plus 376,890 disease equals the total', b.join(''))
}

/* S2 — the 121,000 Sedan sum bar drawn as the addition it is */
const wh7DS2 = (): string => {
  const b: string[] = []
  const px = 600 / 121000
  const rows = [
    { y: 44, n: 17000, color: c74.red, label: '17,000 casualties' },
    { y: 82, n: 21000, color: c74.amber, label: '21,000 captured' },
    { y: 120, n: 83000, color: c74.orange, label: '83,000 surrendered' },
  ]
  rows.forEach((r) => {
    b.push(wh7DRect(80, r.y, Math.round(r.n * px), 24, r.color, '', 0))
    b.push(wh7DTxt(80 + Math.round(r.n * px) + 12, r.y + 17, r.label, 11.5, c74.ink, 'start', '600'))
  })
  b.push(wh7DTxt(80, 166, 'sum:', 12, c74.mid, 'start', '700'))
  b.push(wh7DRect(80, 176, Math.round(121000 * px), 28, c74.teal, '', 0))
  b.push(wh7DTxt(84, 195, '121,000 French lost in all', 12, c74.white, 'start', '700'))
  b.push(wh7DTxt(80, 222, 'bars to scale: 600 px = 121,000', 11, c74.mid, 'start'))
  return wh7DSvg(740, 238, 'The 121,000 Sedan sum bar drawn as the addition: 17,000 plus 21,000 plus 83,000', b.join(''))
}

/* S3 — the arms-gap ladder: 1856 to 1862 and 1862 to 1884 */
const wh7DS3 = (): string => {
  const b: string[] = []
  const px = 18
  b.push(wh7DTxt(70, 34, 'the arms intervals, to scale', 12, c74.ink, 'start', '700'))
  b.push(wh7DRect(70, 48, 6 * px, 24, c74.teal, '', 0))
  b.push(wh7DTxt(70 + 6 * px + 12, 65, '1856 to 1862 = 6 years: converter to Gatling', 11.5, c74.ink, 'start', '600'))
  b.push(wh7DRect(70, 88, 22 * px, 24, c74.orange, '', 0))
  b.push(wh7DTxt(70 + 22 * px + 12, 105, '1862 to 1884 = 22 years: Gatling to Maxim', 11.5, c74.ink, 'start', '600'))
  b.push(wh7DTxt(70, 132, 'bars at 18 px per year', 11, c74.mid, 'start'))
  return wh7DSvg(740, 148, 'The arms gap ladder: six years from Bessemer to Gatling, twenty-two from Gatling to Maxim', b.join(''))
}

/* ================= OPENING ================= */
const openingBlocksD: Block[] = [
  { kind: 'para', text: 'The engines of seat 7.1 did not stay English, and the debates of seat 7.3 did not contain them. While Parliament climbed its stair of reform and the Chartists counted their signatures, the industrial revolution crossed borders, changed owners and changed trades — from cloth to steel, from workshops to war ministries. This seat follows the engine abroad and into the armoury: who built it next (the German union, the American mill, the Japanese state factory), what it made possible (the steel gate of 1856), how its first full-scale rehearsals ran (the Crimea, the American Civil War, the wars of German unification), and what it armed (the conquest engine of the Maxim decade). The ch.7 hand-off from 7.1 still counts here: Cromford 1771 to Yawata 1901 is 130 years from one Derwent valley to a Japanese blast furnace.' },
  { kind: 'para', text: 'The pattern this seat pins is the state\u2019s arrival as an industrial entrepreneur. Britain\u2019s revolution had been private-first — partnerships, mill owners, railway companies. Everywhere else, governments led: the German customs union made the market before the railways built it; the American company at Waltham was private but the later mill city carried state-chartered corporations\u2019 ambition; Japan\u2019s Meiji government literally built model factories to be copied; Russia\u2019s Trans-Siberian was a state project from the first survey. The exam registers price exactly this contrast — AP Unit 5.4 \u2018Industrialization Spreads\u2019 and Unit 6 \u2018Consequences of Industrialization\u2019, with NCERT Theme 9\u2019s closing pages on the case of the colonies.' },
  { kind: 'callout', tone: 'historical', title: 'The word \u2018industrial war\u2019', text: 'The seat\u2019s title — the industrial-military engine — names a fusion the century itself felt arriving. Railways, telegraphs, rifles, iron hulls and shell guns each began as civilian or scientific projects; every army that bought them first bought their side-effects. By the 1860s the wars of Europe and America were being planned, supplied and reported at industrial speed, and the first observers wrote the phrase this seat carries: war itself had become an industry.' },
  { kind: 'para', text: 'How to read the figures: F1 sets the six spread stations in order; F2 zooms on the Adler, Germany\u2019s first steam railway, as the case study of the state-first pattern; F3 shows the 1850 iron census and the Bessemer gate; F4 draws the Crimean ledger\u2019s composition; F5 the Sedan funnel; F6 the arms timeline with Berlin drawn hollow — because the scramble the Maxim decade armed is chapter 8\u2019s whole subject, and this seat\u2019s close is honest about the deferral.' },
  { kind: 'para', text: 'A note on method before the stations: this seat never draws a map, because a map drawn from a schoolroom atlas invites you to colour empires before you have priced them. F1 is a ladder instead — six stations in strict time order — and the prose walks it rung by rung. The dates are pinned in the chapter engine before any prose was written, and every figure carries its scale note where scale is claimed. When you revise, do it the same way: order first, interval second, interpretation last. The interpretation is where exam marks are won, but the ordering is where they are lost.' },
  { kind: 'figure', caption: 'The spread panel — six industrial stations from Cromford 1771 to the Trans-Siberian begun 1891', svg: wh7DF1() },
]

/* ================= SECTION 1 — the spread ================= */
const sec1BlocksD: Block[] = [
  { kind: 'heading', text: 'The spread across continents and oceans' },
  { kind: 'para', text: 'Belgium crossed first on the continent — British machines, British workers, a government that bought railways early — and the German lands answered with an institution rather than a machine. The Zollverein, the customs union of 1834, dissolved the internal tolls of dozens of German states and made one economic market where thirty had argued. One year on, the first German steam railway ran the six kilometres from Nuremberg to F\u00fcrth: it opened on 7 December 1835 (1835 − 1834 = 1), hauled by the Adler — the Eagle — built in Newcastle and driven by an English crew. About 1,200 passengers rode at the opening; about 500,000 rode in the first year. The sequence is the German lesson: institution first, machine second, take-off next.' },
  { kind: 'para', text: 'Across the Atlantic, the American answer was the integrated factory. The Boston Manufacturing Company, organized in 1813 by Francis Cabot Lowell and his associates at Waltham on the Charles River, put spinning and weaving under one roof for the first time anywhere — a factory that took raw cotton in and sold finished cloth out — capitalized at 400,000 dollars, a sum that dwarfed every mill then running. 1813 − 1771 = 42 years after Cromford; the power loom\u2019s plans had been memorised on a tour of British mills, and the Waltham-Lowell system that followed built an entire planned city of mills at Lowell, with boarding houses, churches and the famous \u2018mill girls\u2019 who wrote a literary magazine. America industrialised as Britain had — privately, textiles first — but at a scale the mill villages of the Derwent never attempted.' },
  { kind: 'para', text: 'Japan\u2019s turn came fastest and latest, and it was the state\u2019s from the first spade. The Meiji government commissioned the French engineer Paul Brunat in 1870 and built the Tomioka Silk Mill in 1872 (1872 − 1870 = 2) — a national model factory with French machines and French methods, meant to be copied, not monopolised: Japanese engineers trained there, then carried the technology to private mills across the country. The iron works at Yawata followed, with its first furnace fired in 1901 (1901 − 1872 = 29 years from silk to steel). Russia, meanwhile, chose the grand gesture of infrastructure: the Trans-Siberian railway, begun in 1891, stitching eleven time zones of empire together with state money and state engineers.' },
  { kind: 'para', text: 'Belgium deserves its own sentence before Germany takes the stage, because it crossed first: British machinery, British workmen and a state willing to buy railways while the railways were still strange made the little kingdom the continent\u2019s workshop within a decade of Waterloo. Its coal lay near its ports and its capital markets were old — the same five engines of seat 7.1, run at continental scale and speed. The lesson the Belgian crossing taught its neighbours was that the engines could be imported: machines bought, workers hired, methods copied. What could not be imported was the patience to keep the whole set together — which is why every later crossing, Germany\u2019s above all, leaned on the state to supply the patience the private market might not.' },
  { kind: 'figure', caption: 'The Adler panel — Germany\u2019s first steam railway from Nuremberg to F\u00fcrth, opened 7 December 1835 with the English-built Adler', svg: wh7DF2() },
  { kind: 'para', text: 'The Waltham story carries a human ledger worth pricing with the capital figure. The \u2018mill girls\u2019 who worked the Lowell city\u2019s frames were farm daughters recruited by the boarding-house system — housed, churched, magazine-writing, and strictly surveyed. Their magazines and strike letters are among the century\u2019s first industrial working-class voices in print, and their complaint — wages cut while the frames sped up — reads like the protest ladder of seat 7.3 transported across an ocean. The system\u2019s promise was dignity in industry; its proof and its contradiction lived in the same rows of windows. Price the promise and the contradiction together, and the American crossing stops being a footnote to Britain\u2019s and becomes a chapter of its own.' },
  { kind: 'para', text: 'And Japan\u2019s crossing deserves its arithmetic read aloud: the Meiji government commissioned the model in 1870, opened it in 1872, and used it as a school — French reeling technology under a French engineer, Japanese trainees in every bay, the whole establishment designed to be copied rather than kept. The private mills that outgrew it within a generation were the assignment being completed. When an exam question asks how industrialisation \u2018spread\u2019, this is the deepest answer available: it spread by teaching, not just by selling — and the states that understood that (Germany\u2019s technical schools, Japan\u2019s model factories) industrialised fastest.' },
  { kind: 'para', text: 'Set the stations side by side and the honest pattern is variety, not imitation: Britain\u2019s private-first path, Germany\u2019s union-first path, America\u2019s scale-first path, Japan\u2019s state-model path, Russia\u2019s railway-first path. What they shared was the willingness to force the pace — tariffs, charters, state mills, state rails — and what they differed on was who carried the risk. The exam register wants the pattern named, not just the dates: \u2018industrialization spreads\u2019 is AP 5.4\u2019s title, and its spread has a direction — from Britain outward, along trade lines and railway lines, arriving earliest where governments could organise and latest where they could not.' },
]

/* ================= SECTION 2 — the steel gate ================= */
const sec2BlocksD: Block[] = [
  { kind: 'heading', text: 'The steel gate' },
  { kind: 'para', text: 'Recall the 1850 census from seat 7.1: of Britain\u2019s 2,250,000 tons of pig iron, only about 50,000 tons — 50,000 \u00f7 2,250,000 \u2248 2.2 per cent — became steel, because steel was made by slow, skilful, expensive processes. The metal that could hold an edge, carry a rail and survive a gun\u2019s chamber was priced like a jewel. Everything the second half of the century wanted — rails heavy enough for fast trains, hulls that could not be pierced, guns that would not burst, girders for buildings taller than stone could carry — waited behind that arithmetic.' },
  { kind: 'para', text: 'The gate opened in 1856: Henry Bessemer\u2019s converter blew air through molten pig iron and burned out the carbon in minutes instead of weeks — 1856 − 1848 = 8 years after the Manifesto, a coincidence this seat prices deliberately, because the same decade that produced the socialist analysis produced the steel that would arm the states that feared it. The converter was loud, imperfect and wildly profitable; the open-hearth refinements that followed made steel cheap enough to be ordinary. Within a generation, \u2018steel\u2019 stopped being a trade word and became the century\u2019s material adjective — steel rails, steel ships, steel cities, steel navies.' },
  { kind: 'para', text: 'The honest clause belongs here: the steel gate did not open everywhere at once. Britain\u2019s ironmasters hesitated, buying licences slowly; the American mills leapt; the German works, late to pig iron, leapt further — and by the century\u2019s end the arithmetic of 1850 had inverted, with Germany and America out-building the pioneer. The gate is also the arms story\u2019s hinge: every weapon in F6\u2019s timeline below is either steel-made or steel-improved, which is why this seat treats the converter as the year the industrial-military engine got its frame.' },
  { kind: 'para', text: 'The gate\u2019s second door opened in the same decades with electricity, and the honest note is that this seat only names it: Faraday\u2019s dynamo experiments of the 1830s became, by the century\u2019s end, the lighting of cities and the driving of trams — the so-called second industrial revolution whose full story belongs to later chapters. What matters here is the pattern it confirms: each new material or energy source followed the same ladder — laboratory curiosity, expensive novelty, industrial commodity — and each pass down the ladder shortened. Steel took centuries of chemistry and then one loud converter; electricity took decades of physics and then one generation of workshops. The engine was learning to iterate.' },
  { kind: 'figure', caption: 'The steel gate — the 1850 iron census with steel at about 2.2 per cent, and Bessemer\u2019s converter of 1856 opening the way', svg: wh7DF3() },
]

/* ================= SECTION 3 — the Crimean rehearsal ================= */
const sec3BlocksD: Block[] = [
  { kind: 'heading', text: 'The Crimean rehearsal' },
  { kind: 'para', text: 'The Crimean War of 1853 to 1856 was the industrial engine\u2019s first full-scale rehearsal, and its ledger taught the century what industrial war costs. The Science Museum\u2019s register calls it the first high-technology conflict: railways carried supplies to the front in France and Britain\u2019s service, the electric telegraph brought dispatches from the peninsula to London in hours instead of weeks, and Roger Fenton\u2019s cameras brought the mud home to the public. The machines worked; the armies behind them did not keep pace with their own tools.' },
  { kind: 'para', text: 'The ledger this seat pins is the war\u2019s real verdict: 450,015 dead in all — 73,125 combat deaths against 376,890 non-combat deaths (73,125 + 376,890 = 450,015). Disease, cold and bad logistics killed about 5.2 men for every battlefield death, and at the worst points ten died of sickness for every one who fell to wounds. The arithmetic is the argument: an industrial army is only as strong as its sewers, its kitchens and its hospitals, which is why the war\u2019s most durable inventions were sanitary — Nightingale\u2019s reforms and the professional supply services that followed.' },
  { kind: 'example', title: 'Reading the Crimean composition', steps: [
    'The war\u2019s total: 450,015 dead, 1853 to 1856.',
    'Now, the split: 73,125 combat against 376,890 non-combat.',
    'Then, the multiple: 376,890 \u00f7 73,125 \u2248 5.2 — disease killed five men for every one the enemy did.',
    'So, the industrial rehearsal\u2019s lesson: logistics and hygiene are the war\u2019s first weapons.',
    'Hence, the armies that learned it — and the next war\u2019s states funded sewers before squadrons.',
  ], answer: '450,015 dead; disease about 5.2 times the battlefield — logistics and hygiene are the first weapons of industrial war' },
  { kind: 'para', text: 'The rehearsal\u2019s other lesson was about distance and time. The telegraph made the war the first conflict managed from a capital in near-real time — and made the public an audience of the war\u2019s failures, as W. H. Russell\u2019s dispatches showed. The railways made the theatres of the old grand tour into supply corridors. Neither invention chose sides; both were bought by everyone. That neutrality is the engine\u2019s signature, and it is why the arms timeline in F6 runs through civilian machines — a converter, a cranked gun, a needle rifle — before it reaches the fully automatic weapon that gave the age of empire its firepower.' },
  { kind: 'para', text: 'The ledger\u2019s arithmetic did more than shame the generals; it created a profession. Nightingale\u2019s after-war reports fought with statistics as deliberately as armies had fought with rifles, and the sanitary commissions her campaign produced rebuilt barracks, kitchens and hospitals as engineering problems. The next generation of staff colleges took the point without the shame: logistics became a science with its own tables, and the states that industrialised their supply services first — Prussia\u2019s above all — carried the lesson into 1866 and 1870. When this seat says the Crimea was a rehearsal, this is the syllabus it means: the war taught Europe how to die less of itself, and how to move an army like a shipment.' },
  { kind: 'figure', caption: 'The Crimean ledger — the composition of the war\u2019s 450,015 dead: 73,125 combat against 376,890 non-combat', svg: wh7DF4() },
]

/* ================= SECTION 4 — the industrial wars ================= */
const sec4BlocksD: Block[] = [
  { kind: 'heading', text: 'The American and European industrial wars' },
  { kind: 'para', text: 'The ironclad race opened the era: France launched La Gloire in 1859, Britain answered with the all-iron HMS Warrior in 1860 (1860 − 1859 = 1 year between them), and every navy in Europe began ordering armour. The ships met in earnest at Hampton Roads on 9 March 1862, where the Union\u2019s Monitor fought the Confederacy\u2019s Virginia — rebuilt from a burnt frigate — to a five-hour stalemate that ended the era of wooden walls in a single afternoon. Neither ship sank the other; both had proven that a steam factory afloat could shrug off the guns of the age. The naval budget of every power doubled, and the arms industry had its first customers queueing.' },
  { kind: 'para', text: 'The American Civil War of 1861 to 1865 ran the full industrial checklist: railways moving armies faster than any march, the telegraph moving orders faster than any rider, ironclads closing a coast, and the rifle-musket making frontal assault a calculation of loss. Richard Gatling\u2019s gun — patented 4 November 1862, six barrels in the first model, cranked by hand — offered mechanical rate of fire; it was too new to decide that war, which was precisely the warning. The North\u2019s industrial weight — its mills, foundries and miles of track — was the strategic fact of the conflict, the first war whose outcome tracked the output of factories as closely as the courage of armies.' },
  { kind: 'para', text: 'The naval consequence of that syllabus deserves its own count. After Hampton Roads, every fleet laid down iron; after Sedan, every general staff laid timetables; and the shipyards of the next forty years turned the ironclad race into the dreadnought age — fleets whose cost entered national budgets like railways and whose influence entered foreign policy like armies. The engine had created a competition no single power could now afford to lose and no combination could afford to win: each increment of armour called for a heavier gun, each heavier gun for thicker armour, the spiral named later by the journalists who watched it. Keep that spiral in mind as chapter 8\u2019s powers posture at each other — the timetable and the shipyard are its metronome.' },
  { kind: 'para', text: 'Europe\u2019s turn came at K\u00f6niggr\u00e4tz — the battle the Germans also call Sadowa — on 3 July 1866, where Prussia\u2019s breech-loading Dreyse needle gun out-fought Austria\u2019s muzzle-loaders: the Prussian infantry could load and fire lying down, and the Austrian cavalry\u2019s charges broke against the rate of fire. The victory made the German question a Prussian answer, and it made every staff college in Europe study one number — the rate of fire the industrial army could sustain. Four years on, at Sedan on 1 to 2 September 1870 (1870 − 1866 = 4), the same engine ran at full steam: the Prussian railways moved hundreds of thousands of men to the frontier faster than France could mobilise, the army of about 104,000 under Napoleon III was trapped in the fortress\u2019s pocket, and the losses ran 17,000 casualties + 21,000 captured + 83,000 surrendered = 121,000 French against about 9,000 German. The emperor was captured; the empire fell two days on.' },
  { kind: 'para', text: 'The Ruhr\u2019s cannon foundry deserves naming here, because it is the engine\u2019s most literal face. The Krupp works at Essen grew from a small steel castings business into the armament house of the new Reich — steel guns by the thousand, exhibited at the world’s fairs alongside the looms and locomotives, sold to whichever government paid. The firm’s rise tracks the steel gate\u2019s opening exactly: no cheap steel, no mass artillery; cheap steel, and every power could buy the siege of its neighbour. The industrial-military engine was never only a state activity — private works built it and profited by it, which is why the century\u2019s peace movements aimed their arguments at shareholders as often as at chancellors.' },
  { kind: 'figure', caption: 'The Sedan funnel — the French losses as one stacked bar: 17,000 casualties, 21,000 captured, 83,000 surrendered, 121,000 in all against about 9,000 German', svg: wh7DF5() },
  { kind: 'para', text: 'Read the three wars as one syllabus and the curriculum is exact: the Crimea taught hygiene and logistics, the American war taught what industrial weight does to a strategic balance, K\u00f6niggr\u00e4tz taught rate of fire, and Sedan taught mobilisation timetables. Each lesson cost a hundred thousand men to learn. The general staffs that survived them — Prussia\u2019s above all — went home and industrialised their peacetime: railway timetables drawn for war years, reserves drilled to load in minutes, artillery works (Krupp\u2019s Essen works the biggest) contracted for steel guns by the thousand. The next war\u2019s plans were being written in the 1870s, in the language this seat has been pricing.' },
]

/* ================= SECTION 5 — the conquest engine ================= */
const sec5BlocksD: Block[] = [
  { kind: 'heading', text: 'The conquest engine, and the honest close' },
  { kind: 'para', text: 'The timeline\u2019s last machine arrived in 1884: Hiram Maxim\u2019s gun, the first fully automatic machine gun — recoil loading, recoil firing, as long as the belt held. The historians\u2019 verdict on it is blunt: Martin Gilbert\u2019s phrase, \u2018the weapon most associated with imperial conquest\u2019, has stuck because it fits. A squad behind a Maxim could hold a position against columns of defenders armed with nothing faster than muzzle-loaders; the industrial power\u2019s margin over the non-industrial world had become, for the first time, a matter of machinery rather than mass or manoeuvre. 1884 − 1866 = 18 years from the needle gun\u2019s proof to full automatic fire; 1884 − 1862 = 22 from the Gatling patent.' },
  { kind: 'callout', tone: 'insight', title: 'The engine, named', text: 'By 1884 the parts of one system stand visible: Bessemer\u2019s steel for the guns and rails, the telegraph for the orders, the railways for the mass, the general staff for the timetable, the Maxim for the margin. That system — the industrial-military engine — is what turned the industrial revolution outward into the age of empire. Name its parts in an exam answer and date each one; the registers (AP 6.1 to 6.5, the GS-I imperial-scramble line) price exactly that assembly.' },
  { kind: 'para', text: 'The honest close: the very same year\u2019s conference drew the map the engine would arm. In Berlin, from November 1884 to February 1885, the European powers agreed the rules of the Scramble — effective occupation, free navigation, notification of claims — before most of them had seen the territory. This seat draws Berlin hollow in F6 on purpose: the scramble\u2019s course, the Raj\u2019s consolidation, China\u2019s century of humiliation and Japan\u2019s Meiji exception are chapter 8\u2019s whole subject, \u2018Nationalism and Imperialism\u2019. Deferring them is not a tease; it is the honest boundary between the engine and its consequences.' },
  { kind: 'para', text: 'The colonised world deserves a sentence here that chapter 8 will spend thousands giving: the engine\u2019s spread was never neutral geography. The railways that carried German grain carried Indian cotton; the mills that clothed Lancashire dressed the Raj; the telegraph that ran from London to the Crimea ran on to Calcutta. Industrial power, once built, searched for markets, materials and coaling stations — and the search shaped the map as surely as any army did. That search is why this seat\u2019s close must be honest about deferral: the machinery of expansion is priced here; the expansion itself, with its conquered and its responders, is the next chapter\u2019s census.' },
  { kind: 'para', text: 'And the bridge home: everything this chapter priced began in the five engines of seat 7.1 — coal, colonies, capital, patents, agriculture — and everything the arms timeline carries is those engines\u2019 output redirected. The factory world of seat 7.2 built the workers whose debates filled seat 7.3; the same steel gate that opened the way to cheap rails opened the way to cheap guns; the sanitary lesson of the Crimea reached back into the cities whose sewers were still unfinished. The industrial-military engine is not a separate machine from the industrial revolution — it is the same machine, with the safety off. Chapter 8 follows the safety off into the world.' },
  { kind: 'para', text: 'One more reading of F6 before the close: notice that three of its four dated machines are civilian in origin. The converter was meant for rails and girders; the Gatling\u2019s inventor pitched it as a machine that would make mass armies unnecessary by making battles too costly; the Maxim was a workshop curiosity before it was an argument for empire. The military did not invent the engine\u2019s parts — it bought them, adapted them and set their safety. That is why this seat\u2019s title names a fusion rather than a compartment: the same order form could call for bridge girders or siege guns, and the same works could fill either. The exam registers\u2019 phrase \u2018consequences of industrialization\u2019 prices exactly this ambiguity.' },
  { kind: 'figure', caption: 'The arms timeline — Bessemer 1856, Gatling 1862, K\u00f6niggr\u00e4tz 1866, Maxim 1884, with the Berlin Conference of 1884 to 1885 drawn hollow for chapter 8', svg: wh7DF6() },
  { kind: 'example', title: 'The travel times, assembled', steps: [
    'The industrial idea\u2019s three crossings, priced from the chapter\u2019s own anchors.',
    'Now, Cromford 1771 to Waltham 1813: 1813 - 1771 = 42 years — the factory crossed an ocean.',
    'Then, Cromford to Tomioka: 1872 - 1771 = 101 years — the factory crossed the world.',
    'Then, silk to steel in Japan: 1901 - 1872 = 29 years — the pupil outgrew the timetable.',
    'So, each crossing came faster than the last because each state learned from the last.',
    'Hence, 42, 101 and 29: the spread clock that F1\u2019s ladder prices.',
  ], answer: '42 years across the Atlantic, 101 years around the world, 29 years from silk to steel — the spread clock' },
]

/* ================= TERMS ================= */
const termsBlocksD: Block[] = [
  { kind: 'terms', items: [
    { term: 'the Zollverein', def: 'the German customs union of 1834 — one market before one railway; the institution that preceded the machine.' },
    { term: 'the Adler', def: 'the Eagle — the English-built locomotive that opened Germany\u2019s first steam railway, Nuremberg to F\u00fcrth, on 7 December 1835.' },
    { term: 'the Waltham-Lowell system', def: 'the Boston Manufacturing Company\u2019s integrated factory of 1813 and the mill city it seeded — spinning and weaving under one roof.' },
    { term: 'the Tomioka model', def: 'the Meiji government\u2019s silk mill of 1872, built with French technology to be copied, not monopolised — the state as teacher.' },
    { term: 'the Bessemer converter', def: 'the 1856 process that blew air through molten pig iron to make steel in minutes — the gate from iron\u2019s century to steel\u2019s.' },
    { term: 'the needle gun', def: 'the Dreyse breech-loader whose rate of fire decided K\u00f6niggr\u00e4tz on 3 July 1866 — loading lying down against standing muzzle-loaders.' },
    { term: 'the ironclad', def: 'the armoured steam warship — Gloire 1859, Warrior 1860, and the first clash of Monitor and Virginia at Hampton Roads, 9 March 1862.' },
    { term: 'the Maxim gun', def: 'the first fully automatic machine gun, 1884 — recoil-loaded, belt-fed, the weapon most associated with imperial conquest.' },
    { term: 'the Berlin Conference', def: 'the powers\u2019 meeting of 1884 to 1885 that agreed the Scramble\u2019s rules — the map the industrial-military engine armed, chapter 8\u2019s subject.' },
  ] },
]

/* ================= FORMULA CARDS ================= */
const formulaBlocksD: Block[] = [
  { kind: 'formula', name: 'the Crimean composition', latex: '73,125 + 376,890 = 450,015', note: 'combat plus non-combat deaths in the Crimean War, 1853 to 1856 — disease about 5.2 times the battlefield.' },
  { kind: 'formula', name: 'the Sedan sum', latex: '17,000 + 21,000 + 83,000 = 121,000', note: 'the French losses at Sedan, 1 to 2 September 1870, against about 9,000 German — the industrial army\u2019s arithmetic.' },
  { kind: 'formula', name: 'the arms intervals', latex: '1884 - 1862 = 22, \\quad 1884 - 1866 = 18', note: 'Gatling to Maxim, needle gun to Maxim — the pace of the conquest engine\u2019s firepower.' },
  { kind: 'formula', name: 'the spread clock', latex: '1813 - 1771 = 42, \\quad 1872 - 1771 = 101, \\quad 1901 - 1872 = 29', note: 'Cromford to Waltham, Cromford to Tomioka, silk to steel in Japan — the industrial idea\u2019s travel times.' },
  { kind: 'formula', name: 'the steel gate', latex: '50,000 / 2,250,000 \\approx 0.022', note: 'the 1850 iron census\u2019s steel share — the arithmetic Bessemer\u2019s converter of 1856 blew open.' },
]

/* ================= QUIZ ================= */
const quizBlocksD: Block[] = [
  { kind: 'quiz', title: 'Check the engine\u2019s spread and arms', items: [
    { q: 'What was the Zollverein, and why does this seat treat it as the German lesson?',
      options: [
        'The German confederation\u2019s army reform of 1833, which standardised the states\u2019 rifles',
        'Britain\u2019s free-trade treaty with the German states of 1834',
        'The Zollverein — the German customs union of 1834 that made one economic market a year before Germany\u2019s first steam railway ran',
        'The Prussian school reform of 1835 that trained the engineers of the Ruhr',
      ], answer: 2,
      explain: 'The Zollverein of 1834 dissolved the internal tolls of dozens of German states and made one market where thirty had argued; the first German steam railway (Nuremberg to F\u00fcrth, 7 December 1835, the Adler) followed one year on — 1835 − 1834 = 1. Institution first, machine second: that sequence is the German lesson.' },
    { q: 'Which statement pins the American answer to the industrial revolution?',
      options: [
        'The Boston Manufacturing Company organized 1813 at Waltham — the world\u2019s first integrated spinning-and-weaving factory, capitalized at 400,000 dollars',
        'A Virginia plantation\u2019s slave-powered textile mill of 1813',
        'The London machine shop whose emigrants built Lowell\u2019s first looms in 1823',
        'Japan\u2019s silk model of 1872, copied by Massachusetts investors',
      ], answer: 0,
      explain: 'Francis Cabot Lowell and the Boston Associates organized the Boston Manufacturing Company in 1813 at Waltham on the Charles River, capitalized at 400,000 dollars — the first factory anywhere to take raw cotton in and sell finished cloth out; Lowell\u2019s planned mill city followed. 1813 − 1771 = 42 years after Cromford.' },
    { q: 'Which war\u2019s ledger taught the century that logistics and hygiene are industrial weapons?',
      options: [
        'The Peninsular War of 1808 to 1814',
        'The American Civil War of 1861 to 1865',
        'The Austro-Prussian War of 1866',
        'The Crimean War of 1853 to 1856 — 73,125 combat deaths against 376,890 non-combat, 450,015 in all',
      ], answer: 3,
      explain: 'The Crimea, 1853 to 1856: 73,125 + 376,890 = 450,015 dead, with disease about 5.2 times the battlefield — the first high-technology conflict (railways, telegraph, photography) whose real verdict was sanitary. Nightingale\u2019s reforms and the professional supply services are the war\u2019s durable inventions.' },
    { q: 'Where did the needle gun\u2019s rate of fire decide a war in a single afternoon?',
      options: [
        'At Sedan, where Napoleon III surrendered on 2 September 1870',
        'At K\u00f6niggr\u00e4tz — Sadowa — 3 July 1866, where Prussia\u2019s breech-loading Dreyse rifles broke Austria\u2019s muzzle-loaders',
        'At Hampton Roads, 9 March 1862, between the Monitor and the Virginia',
        'At Peterloo, 16 August 1819',
      ], answer: 1,
      explain: 'K\u00f6niggr\u00e4tz, 3 July 1866: the Prussian infantry loaded and fired lying down while Austria stood to muzzle-load — the rate of fire the industrial army could sustain became the number every staff college studied. Sedan followed four years on (1870 − 1866 = 4) with the railways doing the mobilising.' },
    { q: 'Which machine earned the phrase \u2018the weapon most associated with imperial conquest\u2019, and when?',
      options: [
        'The Gatling gun of 1862, hand-cranked with six barrels',
        'The Dreyse needle gun of the 1840s',
        'The Maxim gun of 1884 — the first fully automatic machine gun, recoil-loaded and belt-fed',
        'The Bessemer converter of 1856',
      ], answer: 2,
      explain: 'Hiram Maxim\u2019s gun of 1884 was the first fully automatic machine gun — recoil loading, recoil firing — and Martin Gilbert\u2019s phrase has stuck because it fits: a squad behind a Maxim held ground against columns armed with muzzle-loaders. The Gatling (patented 4 November 1862) was hand-cranked; the needle gun decided K\u00f6niggr\u00e4tz but not an empire.' },
  ] },
]

/* ================= EXERCISES ================= */
const exerciseBlocksD: Block[] = [
  { kind: 'exercises', title: 'Work the engine\u2019s spread and arms', sets: [
    { level: 'L1', questions: [
      { q: 'Which came first in the German lands — the Zollverein or the first steam railway — and by how much?', solution: [
        'Sol. Two firsts, one year apart.',
        'Now, the Zollverein customs union: 1834.',
        'Then, the first steam railway (Nuremberg to F\u00fcrth, the Adler): 7 December 1835.',
        'So, 1835 − 1834 = 1 — one market was made one year before one railway ran on it.',
        'Hence, the Zollverein first, by one year.',
      ], answer: 'the Zollverein of 1834 came first, one year before the Adler of 1835' },
      { q: 'Where and when did the world\u2019s first integrated spinning-and-weaving factory open, and with what capital?', solution: [
        'Sol. One factory, one date, one sum.',
        'Now, the Boston Manufacturing Company at Waltham, Massachusetts — organized 1813.',
        'Then, its capital: 400,000 dollars, a sum that dwarfed every mill then running.',
        'So, raw cotton went in and finished cloth came out — under one roof, for the first time anywhere.',
        'Hence, Waltham, 1813, capitalized at 400,000 dollars.',
      ], answer: 'Waltham, 1813, capitalized at 400,000 dollars' },
      { q: 'How many years separate Japan\u2019s Tomioka Silk Mill (1872) from the first furnace at Yawata (1901)?', solution: [
        'Sol. Silk to steel, one subtraction.',
        'Now, 1901 − 1872 = 29.',
        'So, the state model factory of 1872 and the steel works of 1901 bracket the Meiji industrialisation\u2019s first generation.',
        'Hence, 29 years from silk to steel.',
      ], answer: '29 years (1901 − 1872 = 29)' },
    ] },
    { level: 'L2', questions: [
      { q: 'Assemble the Crimean ledger: 73,125 combat deaths plus 376,890 non-combat deaths. What is the total, and what share of it is disease?', solution: [
        'Sol. One addition, one share.',
        'Now, the total: 73,125 + 376,890 = 450,015 dead in all.',
        'Then, the disease share: 376,890 \u00f7 450,015 \u2248 0.838 — about 83.8 per cent.',
        'So, the battlefield was the minority of the war\u2019s dying — the sewers and the supply trains were the front line.',
        'Hence, 450,015 in all, about 83.8 per cent non-combat.',
      ], answer: '450,015 in all; 376,890 \u00f7 450,015 \u2248 83.8 per cent non-combat',
        figures: [{ caption: 'the 450,015 composition bar drawn as the sum: 73,125 combat plus 376,890 disease', svg: wh7DS1() }] },
      { q: 'How many years after Bessemer\u2019s converter (1856) did the Gatling patent (1862) and the Maxim gun (1884) arrive?', solution: [
        'Sol. Two arrivals off one spine.',
        'Now, converter to Gatling: 1862 − 1856 = 6 years.',
        'Then, Gatling to Maxim: 1884 − 1862 = 22 years — the ladder drawn in the lesson\u2019s solution figure.',
        'So, the mechanical-rate-of-fire idea took 22 years to become fully automatic.',
        'Hence, 6 years and 22 years.',
      ], answer: '6 years (1862 − 1856) and 22 years (1884 − 1862)',
        figures: [{ caption: 'the arms-gap ladder: 1856 to 1862 = 6 years, 1862 to 1884 = 22 years', svg: wh7DS3() }] },
      { q: 'The Adler carried about 1,200 passengers at its opening and about 500,000 in its first year. Roughly how many opening-day crowds is the year?', solution: [
        'Sol. One division, honestly rounded.',
        'Now, 500,000 \u00f7 1,200 \u2248 417.',
        'So, the first year carried about 417 opening days\u2019 worth of passengers — the appetite for rail was immediate.',
        'Hence, roughly 417 opening-day crowds.',
      ], answer: 'about 417 (500,000 \u00f7 1,200 \u2248 417)' },
    ] },
    { level: 'L3', questions: [
      { q: 'Price the ironclad race: Gloire 1859, Warrior 1860, Hampton Roads 9 March 1862. What intervals separate the three?', solution: [
        'Sol. Two intervals, one arms race.',
        'Now, France to Britain: 1860 − 1859 = 1 year from La Gloire to HMS Warrior.',
        'Then, launch to battle: 1862 − 1860 = 2 years from the Warrior to the Monitor-Virginia stalemate.',
        'So, the ironclad idea ran from drawing board to decisive stalemate in about three years.',
        'Hence, 1 year and then 2 years.',
      ], answer: '1 year (1859 to 1860) and 2 years (1860 to 1862)' },
      { q: 'Assemble the Sedan sum: 17,000 casualties + 21,000 captured + 83,000 surrendered. What did the French lose in all, and how does it compare with the German about 9,000?', solution: [
        'Sol. One stacked addition, one comparison.',
        'Now, the French sum: 17,000 + 21,000 + 83,000 = 121,000.',
        'Then, the comparison: 121,000 \u00f7 9,000 \u2248 13.4 — the German losses were about one thirteenth of the French.',
        'So, the railway-borne mobilisation and the steel artillery made Sedan the industrial army\u2019s demonstration.',
        'Hence, 121,000 French lost against about 9,000 German.',
      ], answer: '121,000 in all (17,000 + 21,000 + 83,000); about 13.4 times the German 9,000',
        figures: [{ caption: 'the 121,000 Sedan sum bar drawn as the addition: 17,000 plus 21,000 plus 83,000', svg: wh7DS2() }] },
      { q: 'How many years after Cromford (1771) did the Waltham system (1813) and the Tomioka model (1872) arrive?', solution: [
        'Sol. The industrial idea\u2019s travel times.',
        'Now, Cromford to Waltham: 1813 − 1771 = 42 years.',
        'Then, Cromford to Tomioka: 1872 − 1771 = 101 years.',
        'So, the factory crossed an ocean in two generations and the whole world in three.',
        'Hence, 42 years and 101 years.',
      ], answer: '42 years (1813 − 1771) and 101 years (1872 − 1771)' },
    ] },
    { level: 'L4', questions: [
      { q: 'The Crimean disease deaths were 376,890 against 73,125 combat deaths. What multiple is the disease toll, and what did that arithmetic teach the armies?', solution: [
        'Sol. One division, one lesson.',
        'Now, the multiple: 376,890 \u00f7 73,125 \u2248 5.2.',
        'Then, the teaching: disease killed about five men for every battlefield death — at the worst points, ten for one.',
        'So, the first industrial war\u2019s real enemy was the camp\u2019s own water, filth and cold; the reforms that followed were sanitary, not tactical.',
        'Hence, about 5.2 times, and the lesson is sewers before squadrons.',
      ], answer: 'about 5.2 times (376,890 \u00f7 73,125); the lesson: sewers, kitchens and hospitals are the first weapons' },
      { q: 'K\u00f6niggr\u00e4tz (1866) to Sedan (1870): what interval separates them, and what had the railways changed about war\u2019s speed?', solution: [
        'Sol. One interval, one transformation.',
        'Now, the interval: 1870 − 1866 = 4 years.',
        'Then, the change: Prussia\u2019s railways moved hundreds of thousands to the frontier on timetables, so mobilisation ran in days where marches had taken weeks.',
        'So, Sedan\u2019s trap — about 104,000 Frenchmen caught in a pocket — was a railway product before it was a battlefield product.',
        'Hence, 4 years apart, with the timetable as the new weapon.',
      ], answer: '4 years (1870 − 1866 = 4); the railways turned weeks of marching into days of mobilisation' },
    ] },
    { level: 'L5', questions: [
      { q: 'Order the spread with its largest gaps: Cromford 1771, Waltham 1813, the Zollverein 1834, the Adler 1835, Tomioka 1872, Yawata 1901. Which three intervals are the largest?', solution: [
        'Sol. Six stations, five gaps, three winners.',
        'Now, the gaps: 1813 − 1771 = 42; 1834 − 1813 = 21; 1835 − 1834 = 1; 1872 − 1835 = 37; 1901 − 1872 = 29.',
        'Then, ranked: 42 (Cromford to Waltham), 37 (Adler to Tomioka), 29 (Tomioka to Yawata).',
        'So, the engine\u2019s long jumps are the American crossing, the German-to-Japanese passage, and Japan\u2019s own silk-to-steel generation.',
        'Hence, 42, 37 and 29 years.',
      ], answer: '42 years (1771 to 1813), 37 years (1835 to 1872), 29 years (1872 to 1901)' },
      { q: 'Verify the Maxim\u2019s two intervals — 22 years after the Gatling patent (1862) and 18 years after K\u00f6niggr\u00e4tz (1866) — and state what full automatic fire changed.', solution: [
        'Sol. Two checks, one change.',
        'Now, the first interval: 1884 − 1862 = 22 \u2713.',
        'Then, the second: 1884 − 1866 = 18 \u2713.',
        'Then, the change: recoil loading and firing meant the gun fed itself as long as the belt held — rate of fire stopped depending on a hand or a stride.',
        'So, the industrial margin over the non-industrial world became a matter of machinery, not mass or manoeuvre.',
        'Hence, 22 and 18 verified; the change is autonomy of fire.',
      ], answer: '22 years and 18 years verified; full automatic fire made the industrial margin a matter of machinery' },
    ] },
    { level: 'L6', questions: [
      { q: 'Assemble the chapter\u2019s whole engine in one ledger: one anchor and its date from each of the four seats, and the chapter\u2019s full span.', solution: [
        'Sol. Four anchors, one span.',
        'Now, the anchors: 7.1 the engines — Cromford, 1771; 7.2 the factory world — the 1833 Factory Act; 7.3 the debate — the Manifesto, February 1848; 7.4 the spread and arms — the Adler 1835 and the Maxim 1884.',
        'Then, the span: from 1771 to the Berlin Conference\u2019s close in 1885 — 1885 − 1771 = 114 years.',
        'So, the chapter\u2019s arc runs from one Derwent valley to a world conference drawing the map the engine armed.',
        'Hence, four anchors as listed, and 114 years from Cromford to Berlin.',
      ], answer: 'Cromford 1771, the 1833 Factory Act, the Manifesto of February 1848, the Adler 1835 and Maxim 1884; the span 1771 to 1885 = 114 years' },
      { q: 'Write the honest close: what did the Berlin Conference of 1884 to 1885 open, and why is it chapter 8\u2019s subject rather than a section of this seat?', solution: [
        'Sol. One conference, one boundary.',
        'Now, the opening: Berlin agreed the Scramble\u2019s rules — effective occupation, notification, free navigation — for a partition the powers had barely begun.',
        'Then, the boundary: the scramble\u2019s course (the Raj\u2019s consolidation, China\u2019s century, Japan\u2019s exception) is the NEXT chapter\u2019s whole subject — \u2018Nationalism and Imperialism\u2019.',
        'Then, the arms timeline\u2019s last arrow points at Berlin drawn hollow: the engine of this chapter is the cause; the mapped world is the effect.',
        'So, deferring is honest bookkeeping — the seat prices the machine, the chapter prices what the machine did.',
        'Hence, Berlin opens the Scramble, and it rides chapter 8 by design, not omission.',
      ], answer: 'Berlin 1884 to 1885 opened the Scramble\u2019s rules; its course is chapter 8\u2019s whole subject by design' },
    ] },
  ] },
]

/* ================= EXPORT ================= */
export const lessonWh704: Lesson = {
  id: 'wh-industrial-military-engine',
  number: '7.4',
  title: 'The Industrial-Military Engine',
  concepts: [
    'the spread across continents',
    'the Zollverein and the Adler',
    'the Waltham system',
    'Japan\u2019s state mills',
    'the Crimean rehearsal',
    'the ironclad race',
    'Sedan\u2019s railway armies',
    'the conquest engine',
  ],
  objectives: [
    'Track the spread: Cromford 1771 to Waltham 1813 (42 years) to the Zollverein 1834 and the Adler 7 December 1835 (1835 − 1834 = 1) to Tomioka 1872 (Brunat commissioned 1870) and Yawata 1901 (1901 − 1872 = 29) to the Trans-Siberian begun 1891',
    'Open the steel gate: the 1850 census\u2019s 50,000 of 2,250,000 tons (about 2.2 per cent) and Bessemer\u2019s converter of 1856 (1856 − 1848 = 8 after the Manifesto)',
    'Price the Crimean rehearsal: 73,125 + 376,890 = 450,015 dead in 1853 to 1856, disease about 5.2 times the battlefield, the first high-technology conflict (railways, telegraph, photography)',
    'Run the industrial wars: Gloire 1859 to Warrior 1860 (1 year) to Hampton Roads 9 March 1862; Gatling patented 4 November 1862; K\u00f6niggr\u00e4tz 3 July 1866 (the needle gun); Sedan 1 to 2 September 1870 (1870 − 1866 = 4), the losses 17,000 + 21,000 + 83,000 = 121,000 against about 9,000 German',
    'Arm the conquest engine: the Maxim gun of 1884, the first fully automatic machine gun (1884 − 1862 = 22, 1884 − 1866 = 18), \u2018the weapon most associated with imperial conquest\u2019',
    'Close honestly: the Berlin Conference of 1884 to 1885 opened the Scramble\u2019s rules — and the scramble itself is chapter 8\u2019s whole subject, drawn hollow in the arms timeline by design',
  ],
  prerequisites: ['wh-why-britain-first', 'wh-factory-world-and-its-cities', 'wh-capitalism-socialism-debate'],
  sources: ['wh-web-spread', 'wh-web-arms', 'wh-ncert-canon', 'wh-survey-ground'],
  blocks: [
    ...openingBlocksD,
    ...sec1BlocksD,
    ...sec2BlocksD,
    ...sec3BlocksD,
    ...sec4BlocksD,
    ...sec5BlocksD,
    ...termsBlocksD,
    ...formulaBlocksD,
    ...quizBlocksD,
    ...exerciseBlocksD,
  ],
}

export const chapter7: Chapter = {
  number: 7,
  slug: 'industry-and-capital',
  title: 'Industry and Capital',
  summary:
    'The industrial revolution: why Britain first (coal, colonies, capital, the patent culture), the factory system, the steam and steel engines, the railway and telegraph shrinking distance; capitalism\u2019s forms and the workers\u2019 world it made (the condition-of-England question, the new cities, the public-health disasters and reforms); socialism as the century\u2019s answer; and the industrial-military engine that armed the coming imperial scramble — the GS1 register\u2019s political-philosophies line begins here.',
  status: 'complete',
  lessons: [lessonWh701, lessonWh702, lessonWh703, lessonWh704],
  plannedLessons: [],
}
