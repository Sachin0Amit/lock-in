import type { Lesson, Block } from '../../../src/data/library/types'

/* part-wh504 — seat 5.4 'The First Global Silver Economy' (HSS RUN 9, task 9-4)
 * Orchestrator-solo from the banked spec-wh504.md resume contract after the
 * solo agent relaunch died empty (the degraded-gateway law). Staged saves:
 * helpers + figure functions first, then the body sections, then terms +
 * formula + quiz + exercises + the lesson export. */

const c54 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f54 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const wh5DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const wh5DTxt = (x: number, y: number, s: string, size = 13, color = c54.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f54}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const wh5DLine = (x1: number, y1: number, x2: number, y2: number, color = c54.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const wh5DBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const wh5DRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.6): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const wh5DDot = (x: number, y: number, color = c54.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const wh5DPoly = (pts: string, fill: string, stroke: string, sw = 1.6, dash = ''): string =>
  `<polygon points="${pts}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const wh5DArrow = (x1: number, y1: number, x2: number, y2: number, color = c54.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}

/* wh5D figure functions                                               */

/* F1 — the patio cycle */
const wh5DF1 = (): string => {
  const b: string[] = []
  b.push(wh5DTxt(370, 26, 'The patio cycle: mercury amalgamation turns low-grade ore into silver', 13.5, c54.ink))
  b.push(wh5DBox(40, 80, 240, 80, c54.panel, c54.tealInk))
  b.push(wh5DTxt(160, 108, 'Huancavelica', 12.5, c54.tealInk))
  b.push(wh5DTxt(160, 128, 'the Andean mercury mine', 11.5, c54.ink))
  b.push(wh5DTxt(160, 146, 'feeds every amalgamation yard', 11.5, c54.ink))
  b.push(wh5DBox(460, 80, 240, 80, c54.panel2, c54.amber))
  b.push(wh5DTxt(580, 108, 'The patio yards, Potosí', 12.5, c54.amber))
  b.push(wh5DTxt(580, 128, 'ore crushed, mixed with', 11.5, c54.ink))
  b.push(wh5DTxt(580, 146, 'mercury, salt and water', 11.5, c54.ink))
  b.push(wh5DBox(460, 210, 240, 80, c54.panel, c54.green))
  b.push(wh5DTxt(580, 238, 'Amalgam to silver', 12.5, c54.green))
  b.push(wh5DTxt(580, 258, 'the patio process of 1554', 11.5, c54.ink))
  b.push(wh5DTxt(580, 276, 'mercury driven off, silver left', 11.5, c54.ink))
  b.push(wh5DBox(40, 210, 240, 80, c54.panel2, c54.orange))
  b.push(wh5DTxt(160, 238, 'Silver to the world', 12.5, c54.orange))
  b.push(wh5DTxt(160, 258, 'registered bars to Seville', 11.5, c54.ink))
  b.push(wh5DTxt(160, 276, 'and east via Acapulco', 11.5, c54.ink))
  b.push(wh5DArrow(284, 120, 456, 120, c54.teal, 2.2))
  b.push(wh5DTxt(370, 108, 'mercury travels to the mills', 11, c54.tealInk))
  b.push(wh5DArrow(580, 164, 580, 206, c54.amber, 2.2))
  b.push(wh5DTxt(592, 190, 'amalgam forms', 11, c54.amber, 'start'))
  b.push(wh5DArrow(456, 250, 284, 250, c54.green, 2.2))
  b.push(wh5DTxt(370, 266, 'refined bars registered', 11, c54.green))
  b.push(wh5DLine(455, 235, 289, 137, c54.tealInk, 1.6, '6 4'))
  b.push(wh5DTxt(350, 205, 'uncombined mercury recovered', 11, c54.tealInk, 'end'))
  return wh5DSvg(740, 330, 'The patio cycle diagram: Huancavelica mercury to the Potosí patio yards, amalgam to silver, silver to the world, with uncombined mercury recovered and reused', b)
}

/* F2 — the 1603 census bar */
const wh5DF2 = (): string => {
  const b: string[] = []
  b.push(wh5DTxt(370, 26, 'The 1603 census of Potosí: 131,000 residents, 58 years after the founding', 13.5, c54.ink))
  b.push(wh5DRect(110, 120, 476, 60, c54.teal))
  b.push(wh5DRect(586, 120, 24, 60, c54.amber))
  b.push(wh5DRect(610, 120, 20, 60, c54.orange))
  b.push(wh5DTxt(348, 155, 'Native Andeans: 120,000', 12.5, c54.white))
  b.push(wh5DLine(598, 118, 598, 86, c54.amber, 1.2))
  b.push(wh5DTxt(598, 78, 'Europeans: 6,000', 11.5, c54.amber))
  b.push(wh5DLine(620, 118, 620, 86, c54.orange, 1.2))
  b.push(wh5DTxt(620, 58, 'Africans: 5,000', 11.5, c54.orange))
  b.push(wh5DTxt(110, 200, '0', 11.5, c54.ink))
  b.push(wh5DTxt(630, 200, '131,000', 11.5, c54.ink))
  b.push(wh5DTxt(370, 232, '6,000 + 5,000 + 120,000 = 131,000 — the census sum', 12.5, c54.ink))
  b.push(wh5DTxt(370, 262, 'founded 1545, counted 1603: 1603 − 1545 = 58 years from camp to cosmopolis', 12, c54.tealInk))
  b.push(wh5DBox(140, 285, 460, 38, c54.panel, c54.ink))
  b.push(wh5DTxt(370, 309, 'the second-largest city in the world, after London alone', 12, c54.ink))
  return wh5DSvg(740, 340, 'The 1603 census stacked bar of Potosí: 120,000 native Andeans, 6,000 Europeans and 5,000 Africans sum to 131,000 residents, 58 years after the 1545 founding and second only to London', b)
}

/* F3 — the world-silver share */
const wh5DF3 = (): string => {
  const b: string[] = []
  b.push(wh5DTxt(370, 26, 'One mountain against the field: Cerro Rico and the world’s silver', 13.5, c54.ink))
  b.push(wh5DLine(170, 84, 170, 210, c54.faint, 1.2))
  b.push(wh5DLine(420, 84, 420, 210, c54.faint, 1.2))
  b.push(wh5DLine(670, 84, 670, 210, c54.faint, 1.2))
  b.push(wh5DRect(170, 90, 300, 44, c54.amber))
  b.push(wh5DTxt(320, 118, 'Cerro Rico: 60 percent', 12.5, c54.white))
  b.push(wh5DRect(170, 160, 200, 44, c54.teal))
  b.push(wh5DTxt(270, 188, 'every other mine: 40 percent', 12.5, c54.white))
  b.push(wh5DTxt(170, 228, '0', 11.5, c54.ink))
  b.push(wh5DTxt(420, 228, '50', 11.5, c54.ink))
  b.push(wh5DTxt(670, 228, '100', 11.5, c54.ink))
  b.push(wh5DTxt(370, 252, 'the second half of the sixteenth century, by the best modern estimate', 12, c54.ink))
  return wh5DSvg(740, 270, 'The world-silver share bars: Cerro Rico produced an estimated 60 percent of all silver mined globally in the second half of the sixteenth century, against 40 percent from every other mine combined', b)
}

/* F4 — two viceroyalties, one metal */
const wh5DF4 = (): string => {
  const b: string[] = []
  b.push(wh5DTxt(370, 26, 'Two viceroyalties, one metal: the mining economies and their inputs', 13.5, c54.ink))
  b.push(wh5DBox(30, 70, 310, 210, c54.panel, c54.tealInk))
  b.push(wh5DTxt(185, 96, 'The Viceroyalty of Peru', 13, c54.tealInk))
  b.push(wh5DTxt(185, 124, 'Potosí, founded 1545', 11.5, c54.ink))
  b.push(wh5DTxt(185, 146, 'Huancavelica kept it in mercury', 11.5, c54.ink))
  b.push(wh5DTxt(185, 168, 'the mita turned the villages out', 11.5, c54.ink))
  b.push(wh5DTxt(185, 190, 'maize and chile fed the camps', 11.5, c54.ink))
  b.push(wh5DTxt(185, 212, 'mule trains knitted the Andes together', 11.5, c54.ink))
  b.push(wh5DBox(370, 70, 320, 210, c54.panel2, c54.amber))
  b.push(wh5DTxt(530, 96, 'The Viceroyalty of New Spain', 13, c54.amber))
  b.push(wh5DTxt(530, 124, 'Zacatecas, founded 1546', 11.5, c54.ink))
  b.push(wh5DTxt(530, 146, 'one year behind Potosí', 11.5, c54.ink))
  b.push(wh5DTxt(530, 168, 'the same mercury and mule economics', 11.5, c54.ink))
  b.push(wh5DTxt(530, 190, 'maize and mules fed the mines', 11.5, c54.ink))
  b.push(wh5DTxt(530, 212, 'silver registered at Mexico City', 11.5, c54.ink))
  b.push(wh5DLine(355, 70, 355, 280, c54.faint, 1.2, '8 6'))
  b.push(wh5DBox(120, 298, 500, 30, c54.panel, c54.orange))
  b.push(wh5DTxt(370, 318, 'one metal, registered in two viceroyalties, spent everywhere', 12, c54.orange))
  return wh5DSvg(740, 340, 'The two-viceroyalty panel: the Viceroyalty of Peru with Potosí, Huancavelica, the mita, maize and chile and mule trains, beside the Viceroyalty of New Spain with Zacatecas and the same mercury and mule economics', b)
}

/* F5 — the galleon run bar */
const wh5DF5 = (): string => {
  const b: string[] = []
  b.push(wh5DTxt(370, 26, 'The Manila galleon line, 1565 to 1815: 250 years of one sailing route', 13.5, c54.ink))
  b.push(wh5DRect(110, 120, 500, 40, c54.teal))
  b.push(wh5DDot(110, 140, c54.tealInk, 6))
  b.push(wh5DTxt(110, 100, 'Urdaneta’s return route, 1565', 11.5, c54.tealInk, 'start'))
  b.push(wh5DRect(132, 170, 444, 12, c54.amber))
  b.push(wh5DTxt(110, 196, '1565', 11.5, c54.ink, 'start'))
  b.push(wh5DTxt(610, 196, '1815', 11.5, c54.ink, 'end'))
  b.push(wh5DTxt(354, 207, 'the wreck window: 20 losses in Philippine waters, 1576 to 1798', 11.5, c54.amber))
  b.push(wh5DBox(430, 55, 280, 46, c54.panel, c54.amber))
  b.push(wh5DTxt(570, 74, 'Manila to Acapulco: about 129 days east', 11.5, c54.amber))
  b.push(wh5DTxt(570, 92, 'the return ran 60 to 90 days', 11.5, c54.ink))
  b.push(wh5DBox(100, 232, 540, 30, c54.panel2, c54.ink))
  b.push(wh5DTxt(370, 252, '108 galleons served the line; 108 − 26 = 82 finished it', 12, c54.ink))
  b.push(wh5DTxt(370, 290, 'Mexico’s independence war closed the line in 1815', 12, c54.orange))
  return wh5DSvg(740, 320, 'The Manila galleon run bar: Urdaneta’s 1565 return route opening a 250-year line to 1815, the 129-day eastward crossing, the 1576 to 1798 wreck window with 20 Philippine losses, and the 108 minus 26 hull ledger', b)
}

/* F6 — the first global loop map */
const wh5DF6 = (): string => {
  const b: string[] = []
  b.push(wh5DTxt(370, 26, 'The first global loop: one metal links four continents', 13.5, c54.ink))
  b.push(wh5DBox(60, 150, 150, 60, c54.panel, c54.amber))
  b.push(wh5DTxt(135, 175, 'Potosí', 12.5, c54.amber))
  b.push(wh5DTxt(135, 194, 'the silver mountain', 11, c54.ink))
  b.push(wh5DBox(60, 60, 150, 60, c54.panel2, c54.tealInk))
  b.push(wh5DTxt(135, 85, 'Seville', 12.5, c54.tealInk))
  b.push(wh5DTxt(135, 104, 'the Atlantic registry', 11, c54.ink))
  b.push(wh5DBox(250, 260, 150, 60, c54.panel2, c54.orange))
  b.push(wh5DTxt(325, 285, 'Acapulco', 12.5, c54.orange))
  b.push(wh5DTxt(325, 304, 'the Pacific port', 11, c54.ink))
  b.push(wh5DBox(470, 260, 150, 60, c54.panel, c54.green))
  b.push(wh5DTxt(545, 285, 'Manila', 12.5, c54.green))
  b.push(wh5DTxt(545, 304, 'the galleon terminus', 11, c54.ink))
  b.push(wh5DBox(560, 70, 150, 60, c54.panel, c54.red))
  b.push(wh5DTxt(635, 95, 'Ming China', 12.5, c54.red))
  b.push(wh5DTxt(635, 114, 'the silver sink', 11, c54.ink))
  b.push(wh5DArrow(135, 148, 135, 124, c54.amber, 2.2))
  b.push(wh5DTxt(147, 140, 'registered silver', 11, c54.amber, 'start'))
  b.push(wh5DArrow(214, 90, 556, 90, c54.amber, 2.2))
  b.push(wh5DTxt(385, 76, 'the long way: Europe and the Indian Ocean', 11, c54.amber))
  b.push(wh5DArrow(214, 196, 258, 256, c54.amber, 2.2))
  b.push(wh5DTxt(255, 238, 'by mule train', 11, c54.amber, 'start'))
  b.push(wh5DArrow(404, 290, 466, 290, c54.amber, 2.2))
  b.push(wh5DTxt(435, 345, 'the galleon: about 129 days east', 11, c54.amber))
  b.push(wh5DArrow(545, 258, 585, 134, c54.teal, 2.2))
  b.push(wh5DTxt(575, 205, 'silk and porcelain ride home', 11, c54.tealInk, 'start'))
  b.push(wh5DTxt(370, 368, 'every leg priced in silver: the first global economy', 11.5, c54.ink))
  return wh5DSvg(740, 380, 'The first global loop map: Potosí sends registered silver to Seville and by mule train to Acapulco, the galleon carries it 129 days east to Manila, Ming China absorbs it and sends silk and porcelain home', b)
}

/* F7 — the 131,000 census bar (solution figure) */
const wh5DF7 = (): string => {
  const b: string[] = []
  b.push(wh5DTxt(320, 24, 'The 131,000 census bar: the three counted communities', 13, c54.ink))
  b.push(wh5DRect(90, 100, 421, 54, c54.teal))
  b.push(wh5DRect(511, 100, 21, 54, c54.amber))
  b.push(wh5DRect(532, 100, 18, 54, c54.orange))
  b.push(wh5DTxt(300, 132, 'Native Andeans: 120,000', 12, c54.white))
  b.push(wh5DLine(521, 96, 521, 74, c54.amber, 1.2))
  b.push(wh5DTxt(505, 66, 'Europeans: 6,000', 11.5, c54.amber))
  b.push(wh5DLine(541, 96, 620, 54, c54.orange, 1.2))
  b.push(wh5DTxt(620, 46, 'Africans: 5,000', 11.5, c54.orange))
  b.push(wh5DTxt(320, 190, '6,000 + 5,000 + 120,000 = 131,000', 12.5, c54.ink))
  b.push(wh5DTxt(320, 224, 'the 1603 census, 58 years after the 1545 founding', 11.5, c54.tealInk))
  b.push(wh5DLine(90, 252, 550, 252, c54.sep, 1.6))
  b.push(wh5DTxt(90, 274, '1545 founding', 11, c54.ink, 'start'))
  b.push(wh5DTxt(550, 274, '1603 census', 11, c54.ink, 'end'))
  return wh5DSvg(640, 300, 'The 131,000 census bar solution figure: the 1603 communities of Potosí stacked to scale, 120,000 plus 6,000 plus 5,000 summing to 131,000, between the 1545 founding and the 1603 census', b)
}

/* F8 — the 108-minus-26 galleon ledger (solution figure) */
const wh5DF8 = (): string => {
  const b: string[] = []
  b.push(wh5DTxt(320, 24, 'The 108 minus 26 galleon ledger: hulls that finished the route', 13, c54.ink))
  b.push(wh5DRect(80, 80, 357, 40, c54.teal))
  b.push(wh5DRect(437, 80, 113, 40, c54.red))
  b.push(wh5DTxt(258, 105, 'served the line: 82', 12, c54.white))
  b.push(wh5DLine(493, 122, 493, 150, c54.red, 1.2))
  b.push(wh5DTxt(493, 166, 'captured or sunk: 26', 11.5, c54.red))
  b.push(wh5DTxt(320, 205, '108 − 26 = 82', 12.5, c54.ink))
  b.push(wh5DTxt(320, 240, 'the galleon ledger across 250 years of service', 11.5, c54.tealInk))
  return wh5DSvg(640, 280, 'The 108-minus-26 galleon ledger solution figure: of 108 galleons on the Manila line, 82 finished the route and 26 were captured or sunk', b)
}

/* F9 — the 1565-to-1815 span chart (solution figure) */
const wh5DF9 = (): string => {
  const b: string[] = []
  b.push(wh5DTxt(320, 24, 'The 1565 to 1815 span chart: one route, 250 years', 13, c54.ink))
  b.push(wh5DRect(70, 100, 500, 36, c54.teal))
  b.push(wh5DTxt(320, 60, 'Potosí was 20 years old when the line opened', 11.5, c54.ink))
  const ticks: Array<[number, string]> = [[70, '1565'], [170, '1615'], [270, '1665'], [370, '1715'], [470, '1765'], [570, '1815']]
  for (const t of ticks) {
    b.push(wh5DLine(t[0], 136, t[0], 146, c54.tealInk, 1.4))
    b.push(wh5DTxt(t[0], 172, String(t[1]), 11, c54.ink))
  }
  b.push(wh5DRect(102, 140, 444, 10, c54.amber))
  b.push(wh5DTxt(324, 200, 'the 1576 to 1798 wreck window: 20 losses in Philippine waters', 11.5, c54.amber))
  b.push(wh5DTxt(320, 240, '1565 to 1815: 250 years, ended by Mexico’s independence war', 12, c54.ink))
  b.push(wh5DTxt(320, 270, '1815 − 1565 = 250', 12.5, c54.tealInk))
  return wh5DSvg(640, 300, 'The 1565-to-1815 span chart solution figure: the 250-year galleon run on one axis with its 50-year ticks, the 20-year offset after Potosí and the 1576 to 1798 wreck window marked', b)
}

/* ==== SECTIONS ==== */

/* --- 1. the mountain of silver --- */
const openingBlocks: Block[] = [
  { kind: 'heading', text: 'The mountain of silver' },
  { kind: 'para', text: 'Chapter 4 handed this chapter its lanes, and 5.1 and 5.2 delivered the ships and the cargo; this lesson follows the cargo that mattered most to the world’s money. In the Andes of Upper Peru, in April 1545 — 1545 − 1492 = 53 years after Columbus’s landfall — a discovery legend attaches to Diego Huallpa, a native prospector whose camp-fire story of silver-bearing rock brought prospectors scrambling up a desolate red-brown cone the Spanish named Cerro Rico, the rich mountain. The claim was not exaggeration: the cone above what became the imperial mining city of Potosí held what historians still describe as the largest silver deposit ever found, and within months the site had the register, the officials and the refinery yards of a working mining town. What 5.1 called the voyages’ purpose — routes that made ocean cargo cheap — now had its premium freight: a mountain that could be minted.' },
  { kind: 'para', text: 'The first years ran on luck. The mountain’s surface ores were so fantastically rich that early miners could pull out chunks of nearly pure silver with pick and crowbar, and the production curve of the 1550s climbed on that bonanza. It could not last, and it did not: by 1565 the richest surface veins were worked out, and Potosí faced the crisis that every mining camp eventually meets — the good rock was gone and what remained was a mountain of low-grade ore that simple smelting could not profitably reduce. A city built above the world’s biggest deposit stood on the edge of economic death, because nobody knew how to buy silver out of rock at that scale.' },
  { kind: 'callout', tone: 'definition', title: 'The patio process — the chemistry that saved the mountain', text: 'The patio process, invented in 1554 — 1554 − 1545 = 9 years after the founding — is silver mining’s industrial revolution: crush the low-grade ore to powder, spread it in a stone courtyard (the patio), mix it with mercury, salt and water, and let mules or men tread the mixture for weeks. The mercury dissolves the fine silver into an amalgam; wash out the waste, heat the amalgam, and the mercury drives off as vapour while the silver stays behind as a button of metal. The chemistry is simple; the industrial scale was not. It turned a mountain of worthless-looking ore into the world’s bank, at the price of a constant supply of mercury and a constant human exposure to it.' },
  { kind: 'para', text: 'Mercury was the process’s lifeblood, and the system found it: Huancavelica, an Andean mercury mine that fed Potosí’s yards, made the mountain an industrial unit with two mines and one product. From the 1570s the patio process unlocked the low-grade ore in earnest, and Potosí’s production ran on the amalgamation economy — crushing mills along the rivers, dozens of refining yards, mule caravans hauling mercury up from the coast and maize up from the valleys — for generations after the surface bonanza was spent. The founding year and the invention year bracket the transition: 1554 − 1545 = 9, nine years from lucky camp to industrial chemistry, and the difference is the difference between a rush and an economy.' },
  { kind: 'figure', caption: 'The patio cycle: Huancavelica’s mercury travels to the Potosí patio yards, amalgam forms in the courtyards, refined silver is registered for Seville and Acapulco, and the uncombined mercury is recovered and reused.', svg: wh5DF1() },
  { kind: 'para', text: 'Read the cycle figure as the lesson’s engine diagram. Every arrow is a cost line in the world’s first industrial mining economy: mercury over the Andes, ore crushed by water-powered mills, treading yards worked by drafted and hired labour, amalgam fired in furnaces, bars stamped and registered for the crown’s fifth, and the recovered mercury sent back to work again. The cycle’s outputs are two — registered silver bars for the Atlantic fleet, and unregistered silver for the Pacific — and both outputs end this lesson’s story in the same place, which is why the loop figure in the final section matters. For now hold the sequence: discovery 1545, chemistry 1554, industrial scale from the 1570s, and a mountain that paid for it all.' },
]

/* --- 2. a city above every city but one --- */
const cityBlocks: Block[] = [
  { kind: 'heading', text: 'A city above every city but one' },
  { kind: 'para', text: 'Silver does not just enrich a site; it populates one, and Potosí’s growth was the fastest urban explosion of the sixteenth century. In 1545 the site was a camp of prospectors; by 1603 the Spanish crown’s own census counted at least 131,000 residents — the arithmetic is the lesson’s first formula: 6,000 Europeans + 5,000 Africans + 120,000 native Andeans = 131,000. The census sum puts a city of metropolitan scale at nearly 4,000 metres of Andean altitude, and the comparison the era drew was blunt: Potosí in 1603 was the second-largest city in the world after London alone. The founding-to-census span is the lesson’s second number: 1603 − 1545 = 58, fifty-eight years from camp to cosmopolis — faster growth than London, Paris or any European capital managed in the same half-century.' },
  { kind: 'figure', caption: 'The 1603 census bar: 120,000 native Andeans, 6,000 Europeans and 5,000 Africans stack to 131,000 residents, counted 58 years after the founding — the second-largest city in the world, after London alone.', svg: wh5DF2() },
  { kind: 'para', text: 'The census bar carries the demographic argument: the city’s native Andean majority was not a footnote but the working base of the whole economy — the miners, the ore carriers, the mill workers and the yard treading crews — with European administrators, merchants and priests and an African population of enslaved and free workers layered above and around them. The proportions matter as much as the total: a European administrative class of 6,000 governed an economy built on 120,000 drafted and contracted Andean labourers, and that ratio — one registrar for every twenty workers — is the empire’s system in miniature. Exams ask for the census sum because it makes the system countable: three communities, one mountain, 131,000 people.' },
  { kind: 'para', text: 'The mountain’s output matched the city’s scale. The best modern estimate assigns Cerro Rico on the order of 60 percent of ALL silver mined in the world during the second half of the sixteenth century — one Andean cone against every mine in Europe, Asia and the rest of the Americas combined. The share bar makes the claim visual: a single mountain out-produces the entire rest of the planet, four tonnes of earth’s silver in every ten, in the decades when Europe’s price revolution ran and when China’s demand for the metal was climbing toward its peak. No commodity of the early modern world — not spice, not silk, not sugar — ever again concentrated so much of the world’s money in one place.' },
  { kind: 'figure', caption: 'The world-silver share: Cerro Rico at an estimated 60 percent of global production in the second half of the sixteenth century, against 40 percent from every other mine on earth combined.', svg: wh5DF3() },
  { kind: 'callout', tone: 'historical', title: 'The mita — the mountain’s human price', text: 'The labour that made 131,000 residents possible ran on the mita, the rotating labour draft that Spanish authorities adapted from the Inca system the chapter met in ch.3: Andean villages were required to send a fixed quota of men each year to work the mines and mills, for low wages and under conditions that killed. Ch.3 traced the mita’s Andean roots; at Potosí it became the engine of an industrial economy — the drafted crews who worked the crushing mills and the treading yards were the reason the patio process could run at scale. Treat the number honestly: the census’s 120,000 Andeans are survivors and residents, and the mountain’s ledger of lives was far heavier than the census line. The mita is the connection chapter’s darkest thread, and the exam expects you to name it, not bury it.' },
  { kind: 'para', text: 'Around the mine and the yards, Potosí became a working metropolis with the infrastructure of one: water systems that powered the crushing mills, a municipal and church hierarchy to match a European capital, merchant houses that insured caravans, and the supply economy that the next section traces. The honest summary of the city is the one the census gives: a boomtown that institutionalised itself in one human generation, at 4,000 metres, on the labour of the mita and the chemistry of mercury — and its products, the registered bars, are what the rest of this lesson follows around the world.' },
]

/* --- 3. Mexico joins the ledger --- */
const mexicoBlocks: Block[] = [
  { kind: 'heading', text: 'Mexico joins the ledger' },
  { kind: 'para', text: 'Potosí was not alone for long. In 1546 — one year after the Andean discovery — silver strikes in the north of New Spain opened the Zacatecas mining district, and the Mexican mining economy grew on the same industrial logic: rich strikes, then amalgamation, then a supply network. The coincidence of dates is the point worth pinning: 1545 and 1546 mean the Spanish empire opened its two great silver zones within a single year of each other, and the silver that would flow through Acapulco and Veracruz for the next two centuries began at sites first worked while Potosí’s bonanza was still fresh. The two zones shared geology, chemistry and crown: both ran on the patio process, both drew mercury from crown-controlled sources, and both registered their bars for the crown’s share.' },
  { kind: 'para', text: 'The inputs made the two zones one system. Mercury — the patio process’s lifeblood — reached both mining economies under royal control, and its delivery schedules were a matter of imperial logistics; mule trains carried the quicksilver, the tools, the salt and the food up to the camps; and the camps themselves ate what lesson 5.2’s exchange made possible: maize and chile from American fields fed the mining populations, and the Old World animals — mules above all — moved everything. This is the Columbian exchange at work as an economy rather than a biology: the crops and the horses and the mules of the exchange’s cargo lists are the inputs that let two mountain zones refine a continent’s money.' },
  { kind: 'figure', caption: 'Two viceroyalties, one metal: Peru’s economy of Potosí, Huancavelica, the mita, maize, chile and mule trains beside New Spain’s economy of Zacatecas, mercury, mules and the registry at Mexico City — the same system run twice.', svg: wh5DF4() },
  { kind: 'para', text: 'The panel figure makes the comparison structural rather than rhetorical. Peru’s column and New Spain’s column differ in scale — Potosí’s mountain had no Mexican rival at the sixtieth-percent share — but they rhyme in every line: a strike year, a mercury supply, a labour system, a food economy, a registry. Administratively the crown sorted them under two viceroyalties, Peru for the Andes and New Spain for Mexico, each with its own silver registry and its own export gate — the Atlantic fleets for the north, and for Peru both the Atlantic registry and the Pacific route that the next section opens. Hold the pairing: two viceroyalties, one metal, and the beginnings of a global flow that no single port could contain.' },
  { kind: 'callout', tone: 'insight', title: 'Why the crown loved mercury more than silver', text: 'It is worth standing on the system’s strangest control point: the crown did not own the mountain outright, but it controlled the mercury. By keeping amalgamation’s indispensable input under royal monopoly and rationed delivery, the Spanish state held a lever on how much silver left both zones and how much reached the registry — mercury deliveries were, in effect, a throttle on the world’s money supply. The lesson is a systems one: in the first global economy, the power position was not always where the precious commodity came out, but where its indispensable input came in. That is why the patio cycle figure puts mercury first, and why any exam answer that treats Potosí as ‘a big mine’ misses the machine.' },
]

/* --- 4. the Manila galleon --- */
const galleonBlocks: Block[] = [
  { kind: 'heading', text: 'The Manila galleon' },
  { kind: 'para', text: 'While the Andes and Mexico were learning to run on amalgamation, the empire’s navigators were solving a different problem: how to sail the Pacific at all. In 1565 — 1565 − 1545 = 20 years after Potosí’s founding — Andrés de Urdaneta worked out the return leg that made the ocean crossable in both directions: from the islands he sailed north into the westerlies, which carried a ship east across thousands of kilometres of open water to the American coast, in the same doctrine 5.1 pinned as the North Atlantic volta. The discovery opened the Pacific line: Manila, the Spanish entrepôt in the islands, became one terminus, and Acapulco on Mexico’s Pacific shore became the other. The route lasted 250 years — 1815 − 1565 = 250 — making it the longest-lived single sailing route of the early modern world, and it ended only when Mexico’s independence war closed it in 1815.' },
  { kind: 'para', text: 'The line’s economics were the era’s most dramatic. The eastbound run from Manila to Acapulco took about 129 days against the winds — the price of Urdaneta’s northern detour — while the westbound return, riding the trade winds, took 2 to 3 months, a comfortable 60 to 90 days. The ships themselves grew into the largest hulls of their age: vessels on the order of 1,700 to 2,000 tons, floating warehouses built to carry nothing but precious cargo, a scale that puts Columbus’s 26-metre Santa Maria of 1492 in perspective — the galleon line moved in one hold what the first Atlantic fleet could barely survey. Everything about the line was extreme: its duration, its distances, its tonnage, and its cargo, which was almost entirely silver going west and Asia’s finest manufactures coming east.' },
  { kind: 'figure', caption: 'The Manila galleon run: Urdaneta’s 1565 return route opens a 250-year line to 1815; the eastward crossing cost about 129 days and the return 60 to 90; the 1576 to 1798 wreck window lost 20 ships in Philippine waters; 108 galleons served the line and 108 − 26 = 82 finished it.', svg: wh5DF5() },
  { kind: 'callout', tone: 'historical', title: 'The ledger the wrecks wrote', text: 'The route’s 250 years carried a running cost in hulls and lives. Of the 108 galleons that served the line over its history, 26 were captured or sunk — 108 − 26 = 82 finished the route — and 20 of the losses were wrecks in Philippine waters alone across the 1576 to 1798 window, 1798 − 1576 = 222 years of reef, typhoon and rocky approach that made the islands’ coasts a graveyard of the line. The eastbound passage was the dangerous one: overloaded, monsoon-timed and months long, it killed crews and drowned cargoes with a regularity that merchants priced in. The wreck window is this chapter’s honest arithmetic of risk — the connections that made the first global economy were paid for in ships and sailors, and the bar chart in the exercises keeps that cost visible rather than rounded off.' },
  { kind: 'para', text: 'What the line carried in its silver-bound decades turned Manila into Asia’s great exchange entrepôt. Chinese, and later other Asian, merchants brought silk — raw and woven — and porcelain and spices to Manila, where Mexican silver bought them; the galleon then ran the goods east to Acapulco, where mule trains carried them across Mexico to Veracruz and the Atlantic world, while the silver stayed in Asia. The route is the chapter’s final connection made physical: an American mountain, a Mexican port, an island entrepôt and the world’s largest market, tied by one 129-day sailing leg repeated for two and a half centuries. When the exercises ask you to clock the crossing, the arithmetic is the point: 129 days east, 60 to 90 west, 1,700 to 2,000 tons of capacity, and 250 years of repetition.' },
  { kind: 'example', title: 'Clocking the crossing — why the eastbound leg cost its 129 days', steps: [
    'Sol. Rebuild the galleon’s year as the era’s pilots did, using only the wind system and the numbers this lesson pins.',
    'Now, the westbound leg first: from Acapulco the galleon rides the North Pacific trade winds west to Manila in 60 to 90 days — the steady easterlies do the work, exactly as they did on the Atlantic’s outbound crossings.',
    'Then, the eastbound problem: the same trades that helped westbound block the return, so the captain must leave them — Urdaneta’s answer was to run north to the latitude of the westerlies, the Pacific twin of the North Atlantic volta, and let the prevailing west winds push the ship across to the American coast.',
    'So, the cost arithmetic: the detour buys the only reliable east wind but pays in distance and weather — about 129 days Manila to Acapulco, roughly twice the westbound crossing, in hulls of 1,700 to 2,000 tons overloaded for the run.',
    'Hence the pattern: every 129-day arrival at Acapulco reprices the route’s risk — 26 of 108 galleons lost, 20 of them in Philippine waters between 1576 and 1798 — and the line still ran 250 years because the cargo’s margin (silver for silk) paid for the detour.',
  ] },
]

/* --- 5. China's hunger and the first global loop --- */
const loopBlocks: Block[] = [
  { kind: 'heading', text: 'China’s hunger and the first global loop' },
  { kind: 'para', text: 'The reason all this silver had somewhere to go was China. The Ming empire ran its money system on silver: taxes, salaries and large transactions were settled in the white metal, and in the 1570s the famous single-whip reforms consolidated China’s taxes and ordered them paid in silver. From that reform onward, the world’s largest economy had a built-in, state-enforced appetite for exactly the commodity the Americas produced — a demand so durable that no European market could match it, and a price premium to match: silver commanded more goods in Asian markets than it did in American or European ones, so the metal flowed east along any route that could carry it. Economists would call the mechanism arbitrage; the era experienced it as a tide.' },
  { kind: 'para', text: 'Two routes carried the tide. The Atlantic route ran registered Potosí bars to Seville, through Europe’s finances, and east along the old ocean lane 5.1 opened, with European traders buying Asian goods for silver along the Indian Ocean network ch.4 mapped. The Pacific route was faster and more direct: American silver to Acapulco, the galleon to Manila, and at Manila the swap — silver for silk and porcelain — that made the entrepôt rich. Both routes emptied into the same sink, and the loop figure draws them honestly: one metal, minted from one mountain, pricing trade on four continents, with China at the centre of demand and silk-and-porcelain riding home on every leg.' },
  { kind: 'figure', caption: 'The first global loop: registered silver runs from Potosí to Seville and the long way east through Europe and the Indian Ocean, while mule trains carry it to Acapulco and the galleon runs it 129 days east to Manila — and Ming China, the silver sink, sends silk and porcelain riding home.', svg: wh5DF6() },
  { kind: 'callout', tone: 'insight', title: 'The quip that survives — and why it is true', text: 'Historians’ quip about the era is that the world’s silver ended up in China, and like most good quips it compresses a system into a sentence. The single-whip reforms made silver the tax the Ming state collected; the price differential made China the place silver bought most; and the two routes — Atlantic and Pacific — made China the terminal of both. No planner designed the loop: a mountain found in 1545, a chemistry invented in 1554, a return route solved in 1565 and a tax reform of the 1570s combined into a system in which every continent’s trade was priced in one metal. That is what this chapter means by connections — not a route or two, but a loop that closes on the other side of the planet, run by price signals nobody commanded.' },
  { kind: 'para', text: 'The loop had a shadow side, and the exam register expects it named. China’s monetised dependence on imported silver meant that swings in the silver supply — wars, wrecks, piracy, the crown’s own fiscal crises — shook the Ming economy; historians connect the mid-seventeenth-century disruptions of the silver flow to the strains that contributed to the Ming’s fall, a reminder that the first global economy transmitted shocks as efficiently as it transmitted coins. The same honesty applies to the production side: the mita’s human price and the mercury that poisoned the yards and the wreck ledger of the galleon line are all part of one system, and an answer that prices the silver without its costs is only half an answer.' },
  { kind: 'para', text: 'Close the chapter on its payoff. Chapter 5 opened with hulls that could cross an ocean and instruments that could navigate it; it continued with the biological exchange that crossing triggered, the Atlantic system the crossing built, and now the silver economy that connected all four continents into one priced loop — Potosí to Seville, Acapulco to Manila, Ming China at the sink of both. Every number in this lesson has been recomputable: 1545, 9 years to the patio chemistry, 131,000 in the 1603 census, 58 years from camp to cosmopolis, 60 percent of the world’s silver from one mountain, 20 years to Urdaneta’s route, 129 days east, 82 of 108 hulls finished, 250 years of the line. The connections chapter closes where it began, on connection itself: the world of ch.6 — revolutions American, French and Haitian — will be a world whose empires, wars and markets all run on the loops this chapter opened.' },
  { kind: 'callout', tone: 'exam', title: 'Where this is examined — and the hand-off to ch.6', text: 'AP World’s Unit 4 register pairs the silver economy with the exchange and the Atlantic system: expect Potosí 1545 and the patio process with Huancavelica’s mercury, the 1603 census of 131,000, the Manila galleon line of 1565 to 1815 with its 129-day eastbound run, and the single-whip reforms pulling American silver into Ming China. The NCERT Themes register treats Potosí as the hinge of early global trade; UPSC GS-I frames it as the first commodity-driven globalisation. Ch.6 takes the hand-off: the Atlantic revolutions grow inside the empires and economies this loop funded, and their fiscal crises — like the Ming’s — are the loop’s shocks wearing a political mask.' },
]

/* --- 6. terms --- */
const termsBlocks: Block[] = [
  { kind: 'terms', items: [
    { term: 'Cerro Rico', def: 'The red-brown mountain above Potosí, the rich mountain — the largest silver deposit ever found and, in the second half of the sixteenth century, roughly 60 percent of world production on its own.' },
    { term: 'Potosí', def: 'The Andean mining city founded in 1545 on Cerro Rico’s flank; by the 1603 census it held 131,000 residents, second in the world after London alone, at nearly 4,000 metres of altitude.' },
    { term: 'the patio process', def: 'The amalgamation method invented in 1554: crushed ore mixed with mercury, salt and water in treading courtyards, the mercury dissolving the silver into an amalgam that is fired to separate the two — the chemistry that unlocked low-grade ore.' },
    { term: 'amalgamation', def: 'The chemical heart of the patio process — silver dissolving into mercury to form an amalgam, then heat driving the mercury off and leaving the silver behind; it made the mountain’s poor rock payable from the 1570s.' },
    { term: 'Huancavelica', def: 'The Andean mercury mine that fed Potosí’s yards; crown-controlled mercury was the system’s throttle, and its delivery was the difference between silver and worthless tailings.' },
    { term: 'the mita', def: 'The rotating labour draft, adapted from the Inca system, that Spanish authorities imposed on Andean villages to supply Potosí’s mines and mills with crews — the engine and the human price of the census mountain.' },
    { term: 'Zacatecas', def: 'The Mexican mining district opened in 1546, one year after Potosí, running the same patio-and-mule economy under the Viceroyalty of New Spain.' },
    { term: 'the Manila galleon', def: 'The 250-year sailing line from 1565 to 1815 between Manila and Acapulco: about 129 days east against the westerlies and 60 to 90 west on the trades, in hulls of 1,700 to 2,000 tons, carrying silver west and Asia’s manufactures east.' },
    { term: 'Acapulco', def: 'The Pacific port of New Spain and the galleon’s eastern terminus — the American end of the 129-day run and the funnel through which Mexican silver reached Asia.' },
    { term: 'the single-whip reform', def: 'The Ming tax consolidation of the 1570s that ordered China’s taxes settled in silver — the state-enforced demand that turned the world’s largest economy into the loop’s silver sink.' },
    { term: 'bullionism', def: 'The era’s doctrine that a state’s strength is measured in its stock of precious metal — the idea the crown’s registry, its fifth of every bar and its mercury throttle all served.' },
    { term: 'the trade loop', def: 'The first global economy: Potosí’s silver priced trade on four continents, running to Seville and the long way east, and by mule and galleon to Manila — with Ming China at the sink and silk and porcelain riding home.' },
  ] },
]

/* --- 7. formula cards --- */
const formulaBlocks: Block[] = [
  { kind: 'formula', name: 'The census sum', latex: '6,000 + 5,000 + 120,000 = 131,000', note: 'the 1603 census of Potosí: Europeans, Africans and native Andeans in one count — the exam’s favourite arithmetic of the mountain city' },
  { kind: 'formula', name: 'The camp-to-cosmopolis span', latex: '1603 - 1545 = 58', note: 'fifty-eight years from prospector camp to the world’s second-largest city after London — the fastest urban explosion of the century' },
  { kind: 'formula', name: 'The patio gap', latex: '1554 - 1545 = 9', note: 'nine years between the founding and the invention of amalgamation — the gap between a lucky rush and an industrial economy' },
  { kind: 'formula', name: 'The galleon span', latex: '1815 - 1565 = 250', note: 'the Manila line ran 250 years, from Urdaneta’s 1565 return route to Mexico’s independence war — the longest-lived sailing route of the era' },
  { kind: 'formula', name: 'The crossing clock', latex: '129 days east,  60 to 90 days west', note: 'Manila to Acapulco against the westerlies cost about 129 days; the trade winds carried the return in 2 to 3 months' },
  { kind: 'formula', name: 'The galleon ledger', latex: '108 - 26 = 82', note: '108 galleons served the line, 26 were captured or sunk, 82 finished the route — and 20 of the losses were Philippine wrecks across 222 years, 1798 - 1576 = 222' },
]

/* --- 8. quiz --- */
const quizBlocks: Block[] = [
  { kind: 'quiz', title: 'Self-check quiz', items: [
    { q: 'A red-brown cone in the Andes produced roughly 60 percent of the world’s silver in the second half of the sixteenth century, and a city of 131,000 grew at its foot. The mountain was …', options: [
      'Huancavelica — the mercury mine that fed the refining yards',
      'Zacatecas — the Mexican district opened in 1546',
      'the Cerro of Mexico City — the registry hill of New Spain',
      'Cerro Rico above Potosí — the rich mountain founded in 1545',
    ], answer: 3, explain: 'Cerro Rico, the rich mountain above Potosí founded in 1545, carried the world’s largest silver deposit and an estimated 60 percent of global production in the late sixteenth century. Huancavelica was the mercury mine — the input, not the silver source. Zacatecas opened in 1546 and anchored the Mexican zone, but its share never matched Potosí’s. Mexico City was a registry and capital, not a mining mountain.' },
    { q: 'Crushed low-grade ore, spread in a courtyard with mercury, salt and water, trodden by mules for weeks until the silver dissolves into an amalgam that fire then separates — this is the …', options: [
      'blast-smelting method of the early surface bonanza years',
      'panning method of the first prospectors on the mountain',
      'patio process of 1554 — the amalgamation chemistry that unlocked the low-grade ore',
      'minting process that struck the registered bars at Potosí',
    ], answer: 2, explain: 'The patio process, invented in 1554 — nine years after the founding — is mercury amalgamation: the courtyard treading dissolves fine silver into amalgam, and firing drives the mercury off and leaves the silver. It was precisely NOT the surface bonanza, which ran on nearly pure ore, and it replaced simple smelting when the surface veins exhausted by 1565 made low-grade rock the only feedstock. Minting came after refining, never instead of it.' },
    { q: 'For 250 years one sailing route linked American silver to Asia’s goods: about 129 days east against the westerlies, 60 to 90 west on the trades, 1,700 to 2,000 tons a hull. The route was the …', options: [
      'Atlantic treasure-fleet shuttle between Veracruz and Seville',
      'Manila galleon line between Manila and Acapulco, 1565 to 1815',
      'Portuguese Carreira da Índia between Lisbon and Goa',
      'Atlantic triangular run between Europe, Africa and the Caribbean',
    ], answer: 1, explain: 'The Manila galleon line — Manila to Acapulco — ran from Urdaneta’s 1565 return route until Mexico’s independence war closed it in 1815: 250 years, about 129 days eastbound, 60 to 90 westbound, in hulls of 1,700 to 2,000 tons. The treasure fleets ran the Atlantic to Seville and carried silver to Europe, not Asia. The Carreira da Índia was Portugal’s Cape route, no Acapulco. The triangle of 5.3 moved captives and sugar, not the silver-to-silk swap.' },
    { q: 'Urdaneta’s 1565 return route made the Pacific crossable both ways, and every eastbound galleon paid for it in days. The eastern terminus where the silver landed and the mule trains began was …', options: [
      'Acapulco, after the 129-day eastward crossing from Manila',
      'Veracruz, on the Atlantic shore of New Spain',
      'Seville, where the registered bars were minted into coin',
      'Manila, where the silk and porcelain were loaded',
    ], answer: 0, explain: 'Acapulco was the Pacific terminus: the galleon arrived there after roughly 129 days east from Manila, and Mexican silver boarded there for the westbound run. Veracruz was the Atlantic gate — a different ocean. Seville received Atlantic-registered silver, not the Manila cargo. Manila was the western terminus where the silver left and Asia’s goods boarded, the opposite end of the leg.' },
    { q: 'The single-whip reforms of the 1570s ordered the taxes of the world’s largest economy settled in one commodity, and two ocean routes delivered it. The commodity the Ming demanded was …', options: [
      'silk, paid to the crown from the galleon cargoes',
      'spices, carried east from the Moluccas to Canton',
      'porcelain, exported through Manila for Mexican silver',
      'silver — the American metal that flowed east to Ming China',
    ], answer: 3, explain: 'The single-whip reforms consolidated Ming taxes in silver, making the state itself the loop’s demand engine: American silver flowed east by the Atlantic route and the Manila galleon because it bought more in Asia than at home. Silk and porcelain were what China SENT in exchange — the cargo riding home — not what it demanded. Spices ran on older routes and never anchored a tax system. The silver sink is the point of the loop.' },
  ] },
]

/* --- 9. exercises (LAST block) --- */
const exerciseBlocks: Block[] = [
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Recompute the census mountain: state the three communities the 1603 census of Potosí counted and show that they sum to 131,000.', solution: [
        'Sol. Take the census’s three lines and add them in order.',
        'Now, the communities: 6,000 Europeans, 5,000 Africans and 120,000 native Andeans.',
        'Then, the sum: 6,000 + 5,000 = 11,000, and 11,000 + 120,000 = 131,000 residents.',
        'So, the context: the count stood at 131,000 in 1603, fifty-eight years after the 1545 founding, second in the world after London alone.',
        'Hence the census mountain: 131,000 people at nearly 4,000 metres, three communities on one mountain’s silver.',
      ], answer: '6,000 + 5,000 + 120,000 = 131,000 residents in the 1603 census', figures: [
        { caption: 'The 131,000 census bar: the three communities of the 1603 census stacked to scale, between the 1545 founding and the 1603 count.', svg: wh5DF7() },
      ] },
      { q: 'How many years separate the founding of Potosí from the invention of the patio process, and why does the gap matter?', solution: [
        'Sol. Two years, one subtraction, one consequence.',
        'Now, the dates: Potosí was founded in 1545 and the patio process was invented in 1554.',
        'Then, the gap: 1554 − 1545 = 9 years from lucky camp to industrial chemistry.',
        'So, the consequence: the surface bonanza ran out by 1565, and amalgamation was what made the low-grade ore beneath it payable from the 1570s onward.',
        'Hence the gap matters: nine years bought the mountain its second life — without the patio chemistry the world’s largest deposit would have died with its surface veins.',
      ], answer: '1554 − 1545 = 9 years from founding to the patio process, the chemistry that unlocked the low-grade ore' },
      { q: 'Place the founding of Potosí on the chapter’s timeline: how many years after Columbus’s landfall was the mountain claimed?', solution: [
        'Sol. One subtraction from two chapter anchors.',
        'Now, the anchors: Columbus made landfall in 1492, and Potosí was founded in April 1545.',
        'Then, the subtraction: 1545 − 1492 = 53 years after the landfall.',
        'So, the meaning: the lanes 5.1 opened and the exchange 5.2 triggered had half a century’s head start before the mountain that would fund the loop was claimed.',
        'Hence the placement: 53 years after 1492, inside the same century as the voyages — the silver economy grew directly on the voyages’ routes.',
      ], answer: '1545 − 1492 = 53 years after Columbus’s landfall' },
    ] },
    { level: 'L2', questions: [
      { q: 'Work the camp-to-cosmopolis span: from the 1545 founding to the 1603 census, how many years did Potosí take to become the world’s second-largest city, and what does the speed say about the boom?', solution: [
        'Sol. Subtract the founding from the census and weigh the result.',
        'Now, the subtraction: 1603 − 1545 = 58 years from camp to cosmopolis.',
        'Then, the scale: 131,000 residents by 1603 — 6,000 Europeans, 5,000 Africans, 120,000 native Andeans — a metropolitan total second only to London.',
        'So, the judgment: no European capital grew at that rate in the same half-century; the boom was urban as well as industrial, and it happened at nearly 4,000 metres.',
        'Hence the verdict: 58 years is one long human generation — the mountain built a world city inside the lifetime of its first prospectors.',
      ], answer: '1603 − 1545 = 58 years from camp to the world’s second-largest city' },
      { q: 'Compare the two founding years of the Spanish silver zones: when did Potosí begin, when did Zacatecas begin, and what does the one-year gap tell you?', solution: [
        'Sol. Two dates, one year, one system.',
        'Now, the dates: Potosí was founded in 1545 and the Zacatecas district opened in 1546.',
        'Then, the gap: 1546 − 1545 = 1 year — the empire opened both great silver zones within a single year.',
        'So, the meaning: the same patio chemistry, the same crown-controlled mercury and the same mule-train logistics ran in two viceroyalties, Peru and New Spain, from the start.',
        'Hence the reading: the one-year gap is the signature of a system, not a coincidence — two mountains, one metal, one method.',
      ], answer: 'Potosí 1545 and Zacatecas 1546: 1546 − 1545 = 1 year apart, the same system in two viceroyalties' },
      { q: 'Clock the crossing both ways: how long did the eastbound Manila to Acapulco run take, how long the westbound return, and which direction paid the wind premium?', solution: [
        'Sol. Set the two legs side by side and price the difference.',
        'Now, the eastbound leg: Manila to Acapulco took about 129 days against the winds, by Urdaneta’s northern detour into the westerlies.',
        'Then, the westbound leg: the return rode the trade winds in 2 to 3 months, a comfortable 60 to 90 days.',
        'So, the premium: the eastbound leg cost roughly twice the westbound — the detour north bought the only reliable east wind and paid in distance.',
        'Hence the clock: 129 days east, 60 to 90 west — the wind premium is the eastbound leg, repeated for 250 years.',
      ], answer: 'about 129 days east from Manila to Acapulco; 60 to 90 days west on the return — the eastbound leg paid the premium' },
    ] },
    { level: 'L3', questions: [
      { q: 'Price the Pacific opening: how many years after Potosí’s founding did Urdaneta solve the return route, and what did the route make possible?', solution: [
        'Sol. Subtract the founding from the route and read the consequence.',
        'Now, the subtraction: the route was solved in 1565, and 1565 − 1545 = 20 years after the founding.',
        'Then, the possibility: a Pacific crossed in BOTH directions — Manila to Acapulco eastbound and Acapulco to Manila westbound — the ocean’s first scheduled long route.',
        'So, the connection: American silver could now reach Asia directly, without the Atlantic and Indian Ocean legs, and Asia’s silk and porcelain could ride home the same way.',
        'Hence the pricing: 20 years after the mountain was claimed, the second ocean route of the first global economy opened on schedule.',
      ], answer: '1565 − 1545 = 20 years after the founding; the route opened a two-way Pacific and the direct silver-for-silk connection' },
      { q: 'Recompute the galleon ledger: of the 108 galleons that served the Manila line, how many were captured or sunk, and how many finished the route?', solution: [
        'Sol. One total, one loss column, one subtraction.',
        'Now, the totals: 108 galleons served the line across its 250-year history, and 26 of them were captured or sunk.',
        'Then, the subtraction: 108 − 26 = 82 galleons finished the route.',
        'So, the reading: better than three quarters of the hulls completed their service — a survivable line, but a costly one, and the losses clustered where the reefs and typhoons were.',
        'Hence the ledger: 108 out, 26 lost, 82 home — the first global economy’s shipping cost in hulls.',
      ], answer: '108 − 26 = 82 galleons finished the route; 26 were captured or sunk', figures: [
        { caption: 'The 108-minus-26 galleon ledger: 82 hulls served the full line and 26 were captured or sunk across the 250 years.', svg: wh5DF8() },
      ] },
      { q: 'Span the wreck window: the Manila line lost 20 ships in Philippine waters between 1576 and 1798. How many years does that window cover, and what does the concentration say?', solution: [
        'Sol. Subtract the window’s ends and read the geography.',
        'Now, the subtraction: 1798 − 1576 = 222 years of losses in the islands’ waters alone.',
        'Then, the concentration: 20 of the line’s 26 losses were Philippine wrecks — the approach to Manila, with its reefs, typhoons and rocky channels, took the hulls.',
        'So, the geography lesson: the danger was not the open Pacific but the terminal approaches, exactly as the era’s pilots feared.',
        'Hence the span: 222 years of a 250-year route losing ships at one end — the wreck window is where the ocean collected its toll.',
      ], answer: '1798 − 1576 = 222 years; 20 of the 26 losses were Philippine wrecks, the terminal approach was the killing ground' },
    ] },
    { level: 'L4', questions: [
      { q: 'Span the line: the Manila galleon route ran from 1565 to 1815. Compute its duration, name the event that ended it, and place the wreck window inside the span.', solution: [
        'Sol. Subtract the span, name the cause, nest the window.',
        'Now, the span: 1815 − 1565 = 250 years of one sailing route — the longest-lived of the early modern world.',
        'Then, the cause: Mexico’s independence war closed the line in 1815; the route died political, not navigational.',
        'So, the nesting: the wreck window of 1576 to 1798 — 222 years — sits almost entirely inside the span, 20 Philippine wrecks among the 26 total losses.',
        'Hence the picture: 250 years of service, opened by Urdaneta and closed by revolution, with the ocean taking its 20 ships along the way.',
      ], answer: '1815 − 1565 = 250 years, ended by Mexico’s independence war; the 222-year wreck window of 1576 to 1798 sits inside the span', figures: [
        { caption: 'The 1565-to-1815 span chart: the 250-year route on one axis, its 50-year ticks, the 20-year offset after Potosí and the 1576-to-1798 wreck window marked.', svg: wh5DF9() },
      ] },
      { q: 'Argue the scale: the galleons ran at 1,700 to 2,000 tons while Columbus’s Santa Maria was a hull of about 26 m. What does the comparison prove about the century between them?', solution: [
        'Sol. Set the two hulls against each other and read the 150-year learning curve.',
        'Now, the small hull: the Santa Maria of 1492 was about 26 m — the standard small ocean hull of the first crossing, 5.1’s capacity anchor.',
        'Then, the giant: the galleon line moved silver in hulls of 1,700 to 2,000 tons, floating warehouses built for one precious cargo.',
        'So, the inference: between 1492 and the line’s maturity the ocean economy scaled by orders of magnitude — hulls, cargoes, registers and insurance all grew with the loop’s margins.',
        'Hence the proof: the tonnage band is the century’s report card — routes that paid for themselves grew ships, and nothing paid like the silver-for-silk loop.',
      ], answer: 'from the 26 m Santa Maria to 1,700 to 2,000-ton galleons: the 150 years between scaled the ocean economy to the loop’s margins' },
    ] },
    { level: 'L5', questions: [
      { q: 'Explain the sink: why did the Ming single-whip reforms of the 1570s guarantee that American silver would flow east, and trace the two routes it took.', solution: [
        'Sol. Start from demand, add the price differential, then trace the routes.',
        'Now, the demand: the single-whip reforms consolidated China’s taxes and ordered them paid in silver — the world’s largest economy now collected its revenue in the one commodity the Americas produced in superabundance.',
        'Then, the differential: silver commanded more goods in Asian markets than in American or European ones, so every merchant who could move it east earned the spread — arbitrage on a planetary scale.',
        'So, the two routes: the Atlantic path ran registered Potosí bars to Seville and east through Europe and the Indian Ocean; the Pacific path ran mule trains to Acapulco and the galleon to Manila, where the silver swapped for silk and porcelain.',
        'Hence the sink: both routes emptied into Ming China — the quip is right that the world’s silver ended up there — and China’s silk rode home on every leg of the loop.',
      ], answer: 'the single-whip reforms made silver the Ming tax; the price differential pulled it east on the Atlantic route through Seville and the Pacific route through Acapulco and Manila — the world’s silver ended up in China' },
      { q: 'Argue the control point: the crown never owned Cerro Rico outright, yet it throttled the world’s silver supply. Identify the lever and defend the claim.', solution: [
        'Sol. Find the input every ounce of silver needed, then locate who controlled it.',
        'Now, the input: the patio process was the only industrial way to refine the mountain’s low-grade ore, and it consumed mercury — an input with no substitute at scale.',
        'Then, the control: the crown ran the mercury supply, from Huancavelica for Peru and its other sources for Mexico, rationing deliveries to both zones.',
        'So, the lever: whoever rations the indispensable input sets the output — mercury deliveries throttled how much silver both zones produced and how much reached the registry.',
        'Hence the defense: the claim is a systems claim, not a legal one — power sat at the input, not the output, which is why the patio cycle figure begins with mercury rather than silver.',
      ], answer: 'the lever was crown-controlled mercury — the patio process’s indispensable input — and rationing it throttled both mining zones’ silver output' },
    ] },
    { level: 'L6', questions: [
      { q: 'Write the chapter’s closing thesis in one paragraph using every pinned number: 1545, 53, 1554, 9, 1565, 20, 1570s, 1603, 58, 131,000, 60 percent, 129, 60 to 90, 1,700 to 2,000, 108, 26, 82, 222, 250 and 1815.', solution: [
        'Sol. Assemble the thesis in the lesson’s order: the mountain, the city, the line and the sink.',
        'Now, the mountain: Potosí founded in 1545 — 53 years after the landfall — found its second life when the patio process of 1554, nine years later, unlocked the low-grade ore with Huancavelica’s mercury, and the mountain produced some 60 percent of the world’s silver in the century’s second half.',
        'Then, the city: by the 1603 census — 58 years after the founding — 131,000 residents made Potosí the world’s second city, while Zacatecas of 1546 ran the same system in New Spain.',
        'So, the line: Urdaneta’s route of 1565, 20 years after the mountain, ran the galleons for 250 years to 1815 — about 129 days east and 60 to 90 west in hulls of 1,700 to 2,000 tons, 108 serving and 82 finishing after 26 losses, 20 of them in the 222-year Philippine wreck window of 1576 to 1798.',
        'Hence the thesis: from the single-whip reforms of the 1570s Ming China pulled the metal east along both routes, and the loop — Potosí to Seville and Acapulco, Manila to China — priced four continents in one metal: the first global economy, with all its costs on the same ledger as its coins.',
      ], answer: '1545 and 53; 1554 and 9; 1565 and 20; the 1570s reforms; 1603 and 58 and 131,000; 60 percent; 129 and 60 to 90 and 1,700 to 2,000; 108 minus 26 is 82; 222; 250 to 1815 — one loop, four continents' },
      { q: 'Evaluate the claim: the first global economy transmitted shocks as efficiently as it transmitted coins. Defend it with the Ming case and price the loop’s human costs honestly.', solution: [
        'Sol. Take the claim in two halves — transmission downward, costs in the ledger — and test each against the evidence.',
        'Now, the transmission half: Ming China monetised its taxes in imported silver through the single-whip reforms, so its fiscal health now depended on flows it did not control — wars, wrecks, piracy and Spain’s own crises moved across the loop at cargo speed, and historians connect the mid-seventeenth-century silver disruptions to the strains that contributed to the Ming’s fall.',
        'Then, the cost half: the mita drafted Andean villages to feed the census mountain’s yards and mills; the mercury that amalgamated the silver poisoned the workers and the yards; and the galleon ledger buried 26 of 108 hulls, 20 of them on the 222-year Philippine wreck window.',
        'So, the evaluation: the loop priced everything — mountain, city, line and sink — on one metal, and moved risk with the same efficiency as value; no participant could opt out of the others’ shocks.',
        'Hence the verdict: the claim stands, and it is the chapter’s honest close — the first global economy connected four continents for profit AND for shock, and ch.6’s revolutions will inherit exactly that connected, shock-prone world.',
      ], answer: 'the claim stands: monetised silver dependence made the Ming ride American shocks, and the mita, the mercury and the 26-of-108 wrecks price the loop’s human costs on the same ledger' },
    ] },
  ] },
]

/* ==== END SECTIONS ==== */

export const lessonWh504: Lesson = {
  id: 'wh-first-global-silver-economy',
  number: '5.4',
  title: 'The First Global Silver Economy',
  concepts: [
    'Potosí and Cerro Rico',
    'the patio process',
    'the census mountain',
    'Zacatecas and Mexico’s mines',
    'the Manila galleon',
    'Acapulco and the 129-day run',
    'China’s silver hunger',
    'the first global trade loop',
  ],
  objectives: [
    'Recompute the mountain: Potosí founded in 1545 (1545 − 1492 = 53), the surface veins exhausted by 1565, the patio process of 1554 (1554 − 1545 = 9) with Huancavelica’s mercury unlocking the low-grade ore from the 1570s',
    'Price the city: the 1603 census sum 6,000 + 5,000 + 120,000 = 131,000 (1603 − 1545 = 58), second in the world after London alone, and Cerro Rico’s estimated 60 percent of world silver',
    'Wire the pair: Zacatecas 1546 one year after Potosí, the shared mercury-mule-maize inputs of the exchange’s crops at work, two viceroyalties running one metal',
    'Clock the line: Urdaneta’s 1565 return route (1565 − 1545 = 20), about 129 days east against 60 to 90 west, hulls of 1,700 to 2,000 tons, the ledger 108 − 26 = 82, the 222-year wreck window of 1576 to 1798, and the 250-year span to 1815',
    'Explain the sink: Ming silver money, the single-whip reforms of the 1570s, the price differential that pulled the metal east, and the loop Potosí → Seville/Acapulco → Manila → China with silk and porcelain riding home',
    'Carry the honesty: the mita’s human price, the mercury exposure and the wreck ledger as costs on the loop’s own books, and the Ming’s silver-shock fragility that the same loop transmitted',
  ],
  prerequisites: ['wh-columbian-exchange', 'wh-atlantic-system-begins'],
  sources: ['wh-web-silver', 'wh-ncert-canon', 'wh-survey-ground'],
  blocks: [
    ...openingBlocks,
    ...cityBlocks,
    ...mexicoBlocks,
    ...galleonBlocks,
    ...loopBlocks,
    ...termsBlocks,
    ...formulaBlocks,
    ...quizBlocks,
    ...exerciseBlocks,
  ],
}
