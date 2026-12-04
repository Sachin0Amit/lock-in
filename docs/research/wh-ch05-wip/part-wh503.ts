import type { Lesson, Block } from '../../../src/data/library/types'

/* part-wh503 — seat 5.3 'The Atlantic System Begins' (HSS RUN 8, task 8-3)
 * Staged saves: helpers + figures first, then body sections, quiz, exercises. */

const c53 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f53 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const wh5CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const wh5CTxt = (x: number, y: number, s: string, size = 13, color = c53.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f53}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const wh5CLine = (x1: number, y1: number, x2: number, y2: number, color = c53.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const wh5CBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const wh5CRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.6, r = 5): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
const wh5CDot = (x: number, y: number, color = c53.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const wh5CArrow = (x1: number, y1: number, x2: number, y2: number, color = c53.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}

/* wh5C figure functions                                               */

/* F1 — the triangle route map                                         */
const wh5CF1 = (): string => {
  const b: string[] = []
  b.push(wh5CBox(170, 14, 400, 44, c53.panel, c53.ink))
  b.push(wh5CTxt(370, 42, 'The triangle route: three legs, one circuit', 13.5, c53.ink))
  b.push(wh5CBox(270, 84, 200, 60, c53.paper, c53.tealInk))
  b.push(wh5CTxt(370, 106, 'Europe', 13, c53.tealInk, 'middle', '700'))
  b.push(wh5CTxt(370, 128, 'manufactured goods and guns', 11.5, c53.ink))
  b.push(wh5CBox(500, 200, 200, 72, c53.paper, c53.orange))
  b.push(wh5CTxt(600, 222, 'West Africa', 13, c53.orange, 'middle', '700'))
  b.push(wh5CTxt(600, 244, 'factory posts on the coast', 11.5, c53.ink))
  b.push(wh5CTxt(600, 262, 'captives forced aboard', 11.5, c53.ink))
  b.push(wh5CBox(40, 200, 220, 72, c53.paper, c53.green))
  b.push(wh5CTxt(150, 222, 'The Americas', 13, c53.green, 'middle', '700'))
  b.push(wh5CTxt(150, 244, 'plantations', 11.5, c53.ink))
  b.push(wh5CTxt(150, 262, 'sugar and tobacco', 11.5, c53.ink))
  b.push(wh5CArrow(475, 148, 545, 198, c53.amber))
  b.push(wh5CTxt(610, 168, 'leg 1: goods and guns south', 11.5, c53.amber))
  b.push(wh5CArrow(495, 236, 265, 236, c53.red))
  b.push(wh5CTxt(380, 224, 'leg 2: the Middle Passage', 12, c53.red))
  b.push(wh5CTxt(380, 254, 'captives, not cargo', 11.5, c53.ink))
  b.push(wh5CArrow(120, 196, 295, 148, c53.green))
  b.push(wh5CTxt(150, 150, 'leg 3: sugar and tobacco home', 11.5, c53.green))
  b.push(wh5CBox(120, 300, 500, 120, c53.panel2, c53.orange))
  b.push(wh5CTxt(370, 328, 'the circuit the system ran', 13, c53.orange))
  b.push(wh5CTxt(370, 352, 'leg 1 south: cloth, guns and goods bought captives at the factory posts', 11.5, c53.ink))
  b.push(wh5CTxt(370, 374, 'leg 2 west: the Middle Passage carried captives to the Americas', 11.5, c53.ink))
  b.push(wh5CTxt(370, 396, 'leg 3 east: sugar and tobacco sailed home to Europe', 11.5, c53.ink))
  return wh5CSvg(740, 470, 'The triangle route map: Europe sends goods and guns to West Africa, the Middle Passage carries captives to the Americas, sugar and tobacco sail home to Europe', b)
}

/* F2 — the Middle Passage funnel: 12.75 → 10.75 with the 2.0 loss band */
const wh5CF2 = (): string => {
  const b: string[] = []
  b.push(wh5CBox(170, 14, 400, 44, c53.panel, c53.ink))
  b.push(wh5CTxt(370, 42, 'The Middle Passage funnel, drawn to scale', 13.5, c53.ink))
  b.push(wh5CTxt(370, 86, 'embarked on the African coast: 12.75 million', 12.5, c53.tealInk))
  b.push(wh5CRect(120, 96, 500, 40, c53.teal, c53.tealInk))
  b.push(wh5CTxt(370, 120, '12.75 million people embarked', 12, c53.white))
  b.push(wh5CTxt(370, 160, 'disembarked alive in the Americas: 10.75 million', 12.5, c53.green))
  b.push(wh5CRect(120, 170, 421.6, 40, c53.green, c53.ink))
  b.push(wh5CTxt(300, 194, '10.75 million disembarked', 12, c53.white))
  b.push(wh5CRect(541.6, 170, 78.4, 40, c53.red, c53.red))
  b.push(wh5CTxt(580.8, 228, 'the loss band', 11.5, c53.red))
  b.push(wh5CTxt(370, 250, 'up to 2.0 million people died at sea between the two bars', 12, c53.red))
  b.push(wh5CBox(120, 280, 500, 140, c53.panel2, c53.tealInk))
  b.push(wh5CTxt(370, 308, 'the funnel arithmetic', 13, c53.tealInk))
  b.push(wh5CTxt(370, 332, '12.75 \u2212 10.75 = 2.0 million lost between deck and land', 12, c53.ink))
  b.push(wh5CTxt(370, 356, '10.75 \u00f7 12.75 \u2248 0.843: about 84.3 per cent survived the crossing', 11.5, c53.ink))
  b.push(wh5CTxt(370, 380, 'the loss share: 2.0 \u00f7 12.75 \u2248 15.7 per cent died', 11.5, c53.ink))
  b.push(wh5CTxt(370, 404, 'the funnel counted people, and the sea kept its share', 11.5, c53.red))
  return wh5CSvg(740, 460, 'The Middle Passage funnel drawn to scale: 12.75 million embarked, the bar narrows to 10.75 million disembarked, with the 2.0 million loss band between the two', b)
}

/* F3 — the sugar diffusion chain map                                  */
const wh5CF3 = (): string => {
  const b: string[] = []
  b.push(wh5CBox(170, 14, 400, 44, c53.panel, c53.ink))
  b.push(wh5CTxt(370, 42, 'The sugar diffusion chain map', 13.5, c53.ink))
  b.push(wh5CBox(40, 120, 150, 90, c53.paper, c53.tealInk))
  b.push(wh5CTxt(115, 148, 'Madeira', 13, c53.tealInk, 'middle', '700'))
  b.push(wh5CTxt(115, 172, 'the rehearsal', 11.5, c53.ink))
  b.push(wh5CTxt(115, 192, 'the factory model', 11.5, c53.ink))
  b.push(wh5CBox(215, 120, 150, 90, c53.paper, c53.amber))
  b.push(wh5CTxt(290, 148, 'S\u00e3o Tom\u00e9', 13, c53.amber, 'middle', '700'))
  b.push(wh5CTxt(290, 172, 'the model island', 11.5, c53.ink))
  b.push(wh5CTxt(290, 192, 'the plantation complex', 11.5, c53.ink))
  b.push(wh5CBox(390, 120, 150, 90, c53.paper, c53.orange))
  b.push(wh5CTxt(465, 148, 'Brazil', 13, c53.orange, 'middle', '700'))
  b.push(wh5CTxt(465, 172, 'from the 1530s', 11.5, c53.ink))
  b.push(wh5CTxt(465, 192, 'the biggest customer', 11.5, c53.ink))
  b.push(wh5CBox(565, 120, 135, 90, c53.paper, c53.green))
  b.push(wh5CTxt(632, 148, 'the Caribbean', 13, c53.green, 'middle', '700'))
  b.push(wh5CTxt(632, 172, 'the great expansion', 11.5, c53.ink))
  b.push(wh5CTxt(632, 192, 'the second pole', 11.5, c53.ink))
  b.push(wh5CArrow(190, 165, 215, 165, c53.amber))
  b.push(wh5CArrow(365, 165, 390, 165, c53.amber))
  b.push(wh5CArrow(540, 165, 565, 165, c53.amber))
  b.push(wh5CBox(120, 240, 500, 110, c53.panel2, c53.amber))
  b.push(wh5CTxt(370, 268, 'sugar the engine', 13, c53.amber))
  b.push(wh5CTxt(370, 292, 'high value per tonne paid for the mill\u2019s capital', 11.5, c53.ink))
  b.push(wh5CTxt(370, 316, 'the mill demanded capital; the fields demanded gangs', 11.5, c53.ink))
  b.push(wh5CTxt(370, 340, 'each island copied the last, one step along the chain', 11.5, c53.ink))
  b.push(wh5CBox(120, 370, 500, 70, c53.paper, c53.tealInk))
  b.push(wh5CTxt(370, 396, 'the Mediterranean inheritance', 12.5, c53.tealInk))
  b.push(wh5CTxt(370, 420, 'the sugar-factory model moved from the Mediterranean to the Atlantic islands', 11.5, c53.ink))
  return wh5CSvg(740, 470, 'The sugar diffusion chain map: Madeira the rehearsal, S\u00e3o Tom\u00e9 the model island, Brazil from the 1530s as the biggest customer, the Caribbean the great expansion', b)
}

/* F4 — the 1441 timeline                                              */
const wh5CF4 = (): string => {
  const b: string[] = []
  b.push(wh5CBox(230, 14, 280, 44, c53.panel, c53.ink))
  b.push(wh5CTxt(370, 42, 'The 1441 timeline', 13.5, c53.ink))
  b.push(wh5CTxt(370, 100, 'the volume curve climbs for three centuries', 12.5, c53.ink))
  b.push(wh5CLine(90, 150, 650, 150, c53.ink, 2.5))
  b.push(wh5CDot(90, 150, c53.amber, 5.5))
  b.push(wh5CDot(185, 150, c53.teal, 5.5))
  b.push(wh5CDot(256, 150, c53.orange, 5.5))
  b.push(wh5CDot(650, 150, c53.red, 5.5))
  b.push(wh5CTxt(90, 178, '1441', 12, c53.ink))
  b.push(wh5CTxt(90, 196, 'first recorded cargo', 11.5, c53.ink))
  b.push(wh5CTxt(185, 178, '1492', 12, c53.ink))
  b.push(wh5CTxt(185, 196, '51 years on', 11.5, c53.ink))
  b.push(wh5CTxt(256, 178, '1530s', 12, c53.ink))
  b.push(wh5CTxt(256, 196, 'Brazil\u2019s sugar', 11.5, c53.ink))
  b.push(wh5CTxt(650, 178, 'the peak era', 12, c53.ink))
  b.push(wh5CTxt(650, 196, '1441 + 300 = 1741', 11.5, c53.ink))
  b.push(wh5CBox(120, 240, 500, 56, c53.panel2, c53.amber))
  b.push(wh5CTxt(370, 262, '1441 + 51 = 1492: the slaving trade was already 51 years old', 12, c53.ink))
  b.push(wh5CTxt(370, 282, 'when Columbus sailed west', 11.5, c53.ink))
  return wh5CSvg(740, 310, 'The 1441 timeline: the first recorded slaving cargo in 1441, 51 years before 1492, Brazil\u2019s sugar from the 1530s, and the volume curve climbing for three centuries toward the peak era', b)
}

/* F5 — the 2.0 million loss bar (solution figure)                     */
const wh5CF5 = (): string => {
  const b: string[] = []
  b.push(wh5CBox(230, 14, 280, 44, c53.panel, c53.ink))
  b.push(wh5CTxt(370, 42, 'The 2.0 million loss bar', 13.5, c53.ink))
  b.push(wh5CTxt(370, 86, 'embarked: 12.75 million', 12, c53.tealInk))
  b.push(wh5CRect(120, 96, 500, 40, c53.teal, c53.tealInk))
  b.push(wh5CTxt(370, 120, '12.75 million people embarked', 12, c53.white))
  b.push(wh5CRect(120, 148, 421.6, 40, c53.green, c53.ink))
  b.push(wh5CTxt(300, 172, '10.75 million disembarked', 12, c53.white))
  b.push(wh5CRect(541.6, 148, 78.4, 40, c53.red, c53.red))
  b.push(wh5CTxt(580.8, 208, 'the loss: up to 2.0 million', 11.5, c53.red))
  b.push(wh5CTxt(370, 236, '12.75 \u2212 10.75 = 2.0 \u2014 the sea leg\u2019s arithmetic', 12, c53.ink))
  return wh5CSvg(740, 270, 'The 2.0 million loss bar: 12.75 million embarked against 10.75 million disembarked, the 78.4 pixel red band carrying the up to 2.0 million who died at sea', b)
}

/* F6 — the Brazil share bar (solution figure)                         */
const wh5CF6 = (): string => {
  const b: string[] = []
  b.push(wh5CBox(230, 14, 280, 44, c53.panel, c53.ink))
  b.push(wh5CTxt(370, 42, 'The Brazil share bar', 13.5, c53.ink))
  b.push(wh5CTxt(370, 86, 'the 10.75 million who disembarked, split by destination', 12, c53.ink))
  b.push(wh5CRect(120, 100, 250, 44, c53.green, c53.ink))
  b.push(wh5CTxt(245, 126, 'Brazil: close to half', 12, c53.white))
  b.push(wh5CRect(370, 100, 250, 44, c53.amber, c53.ink))
  b.push(wh5CTxt(495, 126, 'the Caribbean and Spanish America', 11.5, c53.white))
  b.push(wh5CTxt(370, 180, 'disembarked total: 10.75 million; the half anchor is 5.375', 11.5, c53.ink))
  b.push(wh5CTxt(370, 206, 'Brazil sits close to half \u2014 the archive speaks in halves, not decimals', 11.5, c53.ink))
  b.push(wh5CTxt(370, 230, 'the Caribbean: the second pole; Spanish America: the smallest of the three', 11.5, c53.ink))
  b.push(wh5CTxt(370, 254, 'qualitative by design: close to half, not a decimal claim', 11.5, c53.tealInk))
  return wh5CSvg(740, 280, 'The Brazil share bar: the 10.75 million disembarked split with Brazil close to half, the Caribbean the second pole and Spanish America the smallest of the three', b)
}

/* F7 — the sugar chain map (solution figure)                          */
const wh5CF7 = (): string => {
  const b: string[] = []
  b.push(wh5CBox(230, 14, 280, 44, c53.panel, c53.ink))
  b.push(wh5CTxt(370, 42, 'The sugar chain map', 13.5, c53.ink))
  b.push(wh5CBox(50, 110, 140, 60, c53.paper, c53.tealInk))
  b.push(wh5CTxt(120, 135, 'Madeira', 12.5, c53.tealInk, 'middle', '700'))
  b.push(wh5CTxt(120, 155, 'the rehearsal', 11.5, c53.ink))
  b.push(wh5CBox(230, 110, 140, 60, c53.paper, c53.amber))
  b.push(wh5CTxt(300, 135, 'S\u00e3o Tom\u00e9', 12.5, c53.amber, 'middle', '700'))
  b.push(wh5CTxt(300, 155, 'the model', 11.5, c53.ink))
  b.push(wh5CBox(410, 110, 140, 60, c53.paper, c53.orange))
  b.push(wh5CTxt(480, 135, 'Brazil, the 1530s', 12.5, c53.orange, 'middle', '700'))
  b.push(wh5CTxt(480, 155, 'the largest customer', 11.5, c53.ink))
  b.push(wh5CBox(590, 110, 110, 60, c53.paper, c53.green))
  b.push(wh5CTxt(645, 135, 'Caribbean', 12.5, c53.green, 'middle', '700'))
  b.push(wh5CTxt(645, 155, 'second pole', 11.5, c53.ink))
  b.push(wh5CArrow(190, 140, 230, 140, c53.amber))
  b.push(wh5CArrow(370, 140, 410, 140, c53.amber))
  b.push(wh5CArrow(550, 140, 590, 140, c53.amber))
  b.push(wh5CBox(120, 200, 500, 70, c53.panel2, c53.amber))
  b.push(wh5CTxt(370, 226, 'each leg copied the mill, the fields and the credit', 11.5, c53.ink))
  b.push(wh5CTxt(370, 250, 'the chain carried the system; the system carried the trade', 11.5, c53.ink))
  return wh5CSvg(740, 300, 'The sugar chain map: Madeira to S\u00e3o Tom\u00e9 to Brazil in the 1530s to the Caribbean, each leg copying the mill, the fields and the credit', b)
}

/* ==== SECTIONS ==== */

/* --- 1. Before 1492: the Atlantic's African edge --- */
const edgeBlocks: Block[] = [
  { kind: 'heading', text: 'Before 1492: the Atlantic\u2019s African edge' },
  { kind: 'para', text: 'Every textbook date has a rival hiding just behind it, and the one behind 1492 is the date that names this lesson. The first recorded slaving cargo was taken from the West African coast and carried to Portugal in 1441 — and 1492 − 1441 = 51, so the Atlantic slave trade was already 51 years old when Columbus sailed west. Those five decades matter because they break the comfortable habit of treating 1492 as the system\u2019s opening chord. When the famous crossing happened, Portuguese captains had already run half a century of voyages down the African coast, built the first factory posts, sold the first captives in the first Atlantic market, and proved that a route existed. The system this lesson follows did not begin with a discovery; it began with a cargo, and the cargo came first.' },
  { kind: 'para', text: 'The 1441 voyage sits exactly where it should: 1440 \u2264 1441 \u2264 1449, the opening stretch of the 1440s, the decade in which Portuguese seamen felt their way down the African shore year by year. The voyages of that decade were exploratory in their sailing and commercial in their purpose from early on — gold, and then people. A captive taken on the coast could be sold in Portugal for the price of a good horse, and the arithmetic of that sale did more than any map to fix the course of the next four centuries. Once the first cargo had been recorded, recorded cargoes followed; the 1440s window (1440 \u2264 1441 \u2264 1449) is the pinned frame for that opening decade, and everything the larger system became was rehearsed inside it.' },
  { kind: 'para', text: 'While the African trade opened, a second experiment was running on the Atlantic islands. The sugar-factory model — press, furnace, boiling house, and the gang labour to feed both — had been developed in the Mediterranean, and it moved west onto Madeira, then down the island chain to S\u00e3o Tom\u00e9, as Europeans learned to grow cane where no cane had grown before. These islands were small enough to control completely and empty or emptied enough to reorganize entirely, so they became the rehearsal stage: the first places where land, mill and unfree labour were combined into a single profit machine. What the Atlantic islands learned, the continental plantations would later repeat at scale.' },
  { kind: 'para', text: 'Hold the two openings together, because they are one story with two edges. The African edge supplied the labour; the island edge supplied the method; and both were running before 1492, which is why the plantation system that later swept the Americas arrived as a working technology rather than an improvisation. A planter in Brazil in the 1530s was not inventing anything — he was copying a model already proven on Madeira and S\u00e3o Tom\u00e9, staffed by a trade already half a century old. The Atlantic system begins, properly dated, in the 1440s: a cargo on one edge, a mill on the other, and 51 years of quiet scaling before the world was watching.' },
  { kind: 'callout', tone: 'historical', title: '1441: the cargo that dated the system', text: 'The first recorded slaving cargo left the West African coast for Portugal in 1441, inside the 1440s window. The date earns its pin by subtraction: 1492 − 1441 = 51, so Columbus\u2019s landfall fell fifty-one years into the slave trade\u2019s history, not at its beginning. Historians date the system from the cargo and the ledger, not from the landfall — and this lesson\u2019s numbers follow that discipline throughout.' },
]

/* --- 2. Sugar the engine --- */
const sugarBlocks: Block[] = [
  { kind: 'heading', text: 'Sugar the engine' },
  { kind: 'para', text: 'Why sugar? Because no other crop paid a planter the way cane did. Sugar sold in Europe for a price out of all proportion to its cost of production, and it carried that premium in a bulky, shippable form — crates of crystallized weight that a hold could stack. The calorie-to-price ratio is the phrase to keep: cane yields enormous food energy per acre, and that energy, refined into sugar, sold at a price that made the acre worth more under cane than under anything else a colonial farmer could plant. Tobacco paid, indigo paid, coffee would pay later — but sugar paid first, paid most, and set the template the others copied.' },
  { kind: 'para', text: 'The price, however, was never free: the mill set the terms. A sugar engenho demanded capital on a scale no ordinary farmer commanded — the press, the furnace, the boiling house, the carts, the livestock, and the working estate of cane that fed the mill through its season. This is where the planter-credit network enters: merchants and shipowners advanced the capital, took their repayment in sugar, and bound the plantation to the ship long before the first harvest. The mill\u2019s capital demands thus built the system\u2019s second glue — debt — and the plantation complex (land, mill, gang labour, credit, ship) closed into a single machine with every part financing every other.' },
  { kind: 'para', text: 'The diffusion chain tells the engine\u2019s story as geography: Madeira \u2192 S\u00e3o Tom\u00e9 \u2192 Brazil \u2192 the Caribbean. Madeira proved the model in mid-century; S\u00e3o Tom\u00e9 turned it into a plantation complex worked by enslaved African labour; Brazil took it continental from the 1530s, when the first engenhos rose on the northeast coast; and the Caribbean scaled it to hundreds of islands and colonies in the century after. Each step copied the last and enlarged it — the mill design, the gang discipline, the credit arrangements, the ship schedule all travelled together. The chain is the diffusion of an entire industrial method, not of a seed.' },
  { kind: 'para', text: 'One more input made the system run, and it came from lesson 5.2: disease. The Columbian exchange had emptied the labour pool of the Americas — epidemics killed a majority of Indigenous communities in the heavily settled regions — and the plantation\u2019s demand for labour did not shrink to match. The gap was filled from Africa, by force, through the trade whose 1441 opening this lesson pinned. So the engine\u2019s logic completes itself: sugar\u2019s price demanded the mill, the mill demanded labour, disease had removed one labour supply, and the slave trade supplied another. The plantation complex was not a farm with a cruel habit; it was a system in which every part — land, mill, gang labour, credit, ship — was necessary to every other.' },
  { kind: 'callout', tone: 'insight', title: 'Read the chain as a technology transfer', text: 'Madeira \u2192 S\u00e3o Tom\u00e9 \u2192 Brazil (from the 1530s) \u2192 the Caribbean is usually drawn as a list of places. Read it instead as the diffusion of one machine: the sugar-factory model moving from the Mediterranean onto the Atlantic islands, then onto continents. Each hop carried the same five parts — land, mill, gang labour, credit, ship — and each hop enlarged the demand for the labour the African trade supplied. When an exam asks why the plantation spread, answer with the machine, not the map.' },
]

/* --- 3. The triangle and the Middle Passage --- */
const triangleBlocks: Block[] = [
  { kind: 'heading', text: 'The triangle and the Middle Passage' },
  { kind: 'para', text: 'Now put the system on the water. The classic route map runs as a triangle of three legs: manufactured goods and guns sailed from Europe to Africa, where they were traded at the factory posts for captives; captives were carried west across the Atlantic to the Americas; and sugar and tobacco sailed home to Europe, where their sale repaid the credit that financed the next circuit. Profit was booked at every corner, which is what made the loop repeat — the triangle route map below draws the circuit and its three legs. Be honest about the model: not every voyage ran the full loop, and historians count many two-leg variants, but the triangle states the commercial logic that moved the system\u2019s tonnage, and it is the map the exam expects you to read.' },
  { kind: 'para', text: 'One leg of that triangle carries the system\u2019s horror, and it gets its own name because it was its own ordeal: the Middle Passage, the crossing from Africa to the Americas. Its arithmetic, pinned and recomputed in this lesson\u2019s exercises, is three numbers. About 12.75 million Africans were embarked into the trade across its whole era; about 10.75 million disembarked alive in the Americas; and the difference, 12.75 − 10.75 = 2.0, is up to 2.0 million people who died at sea. The Middle Passage funnel below draws those numbers to scale — a bar of 12.75 narrowing to a bar of 10.75, with the loss band between them — because the funnel\u2019s geometry is the honest way to show what the crossing cost.' },
  { kind: 'para', text: 'The crossing itself was weeks of confinement in the hold: chained rows, minimal food and water, disease moving through packed air, abuses that killed, and despair that killed with them. Describe it with numbers, not adjectives — 12.75 embarked, 10.75 landed, 2.0 lost between deck and land, about 84.3 per cent surviving the crossing (10.75 \u00f7 12.75 \u2248 0.843) — and then stand still for a moment beside the arithmetic. The 84.3 per cent who survived were not the trade\u2019s fortunate exceptions; they were the trade\u2019s merchandise, landed to be sold, and the 15.7 per cent who died were a cost of carriage the system simply priced in. No honest account of the Atlantic system can move past that line quickly, and this lesson will not.' },
  { kind: 'para', text: 'Keep the funnel and the triangle in one frame, because the system ran them as one operation. The goods leg loaded the factory posts with trade stock; the Middle Passage converted trade stock into captives landed in the Americas; the produce leg converted plantation labour into sugar, tobacco and profit. Every leg fed the next, and the loss band of 2.0 million belonged to the middle leg as surely as the profit belonged to the third. This is what it means to say the Atlantic system begins: a circuit in which people became the freight, with a precision of bookkeeping that survives in the very totals this lesson uses.' },
  { kind: 'figure', caption: 'The triangle route map: Europe sends manufactured goods and guns to West Africa, the Middle Passage carries captives to the Americas, and sugar and tobacco sail home to Europe — three legs, one circuit, profit booked at every corner.', svg: wh5CF1() },
  { kind: 'figure', caption: 'The Middle Passage funnel, drawn to scale: 12.75 million embarked on the African coast, 10.75 million disembarked in the Americas, and the 2.0 million loss band between the two bars — 12.75 \u2212 10.75 = 2.0.', svg: wh5CF2() },
  { kind: 'example', title: 'Reading the funnel honestly', steps: [
    'Sol. Take the three pinned totals and run the funnel\u2019s arithmetic once, the way the exercises will ask you to run it.',
    'Now, the embarkation: 12.75 million Africans were embarked into the trade across its era — the funnel\u2019s wide mouth, drawn as the top bar.',
    'Then, the landing: 10.75 million disembarked alive in the Americas — the funnel\u2019s narrow end, 84.3 per cent of the mouth (10.75 \u00f7 12.75 \u2248 0.843).',
    'So, the band between: 12.75 \u2212 10.75 = 2.0 million people died on the Middle Passage — the loss share is 2.0 \u00f7 12.75 \u2248 15.7 per cent, and 84.3 + 15.7 = 100.',
    'Hence the honest reading: the funnel narrows by exactly the number of people the crossing killed, and no part of the triangle\u2019s profit existed apart from that narrowing.',
  ] },
  { kind: 'callout', tone: 'warn', title: 'Numbers, not adjectives', text: 'The slave trade invites inflated figures and numb adjectives, and both are failures of precision. Use the pinned totals — 12.75 million embarked, up to 2.0 million died at sea, about 10.75 million disembarked, 12.75 − 10.75 = 2.0, about 84.3 per cent surviving — and let them do the work. Do not round 2.0 up for effect, do not invent decimals the archive does not give (Brazil is close to half, not a percentage you supply), and never let the scale of the numbers become an excuse for vague prose. Exact figures, plain language: that is what gravity looks like on this topic.' },
]

/* --- 4. Where the system's people went --- */
const destinationsBlocks: Block[] = [
  { kind: 'heading', text: 'Where the system\u2019s people went' },
  { kind: 'para', text: 'The funnel\u2019s narrow end opens onto a map of destinations, and that map has one dominant fact. Brazil was the trade\u2019s largest single customer: close to half of the roughly 10.75 million Africans who disembarked in the Americas landed on Brazilian shores, drawn by the sugar engine from the 1530s onward and then by the mining and interior cycles that followed. The Caribbean formed the system\u2019s second pole, a scattered ring of sugar colonies that together absorbed the next great share, and Spanish America — despite the size of its empire — took the smallest of the three, its asiento-contracted quotas being the most bounded of the markets. One plantation complex, three unequal sinks for human cargo, with Brazil first among them by a wide margin.' },
  { kind: 'para', text: 'The sugar chain map below shows why the destinations sorted that way: the diffusion chain ran Madeira \u2192 S\u00e3o Tom\u00e9 \u2192 Brazil \u2192 the Caribbean, and labour followed the mill. Brazil\u2019s early start — its first engenhos from the 1530s, a date that sits inside the 16th century — gave it two generations of head start over the island Caribbean, and its scale in land and credit kept it ahead; the archive speaks of Brazil\u2019s share as close to half, and honest practice keeps that claim qualitative. The Caribbean\u2019s later, steeper expansion made it the second pole, and Spanish America\u2019s contract-bounded trade kept it third. Where the mills rose, the ships went; the destinations map is the diffusion chain read from the funnel\u2019s end.' },
  { kind: 'para', text: 'Add the third edge of the system\u2019s people — Europe — and the demographic remaking of the Atlantic comes into view. The Americas lost most of their Indigenous population to the exchange\u2019s epidemics (lesson 5.2) and were then repopulated from two directions: free and unfree migration from Europe, and the forced migration of Africans through the Middle Passage, 10.75 million disembarked. By the height of the system, the African-descended population carried into the Americas exceeded the European one — a fact that surprises students precisely because the triangle\u2019s produce leg was drawn by empires that called the Americas their own. The exchange that had moved crops and diseases in 5.2 moved peoples here: the trade\u2019s people-leg remade the hemisphere\u2019s population out of Africa and Europe together.' },
  { kind: 'para', text: 'Time the remaking, because its shape carries the lesson\u2019s dates. The 1441 timeline below marks the pinned years: the first recorded cargo in 1441, inside the 1440s window; the Columbian crossing 51 years later (1441 + 51 = 1492); Brazil\u2019s sugar from the 1530s; and then a volume curve that climbs for three centuries — three hundred years of annual fleets, 1441 + 300 = 1741 as the arithmetic of the climb toward the peak era. The system was not an episode; it was a demographic machine that ran for longer than the history of European printing had then run, and its volume kept climbing because the plantation complex\u2019s demand kept climbing. Where the people went and when they went there are one question, and the timeline answers it.' },
  { kind: 'figure', caption: 'The sugar diffusion chain map: Madeira the rehearsal, S\u00e3o Tom\u00e9 the model island, Brazil from the 1530s the biggest customer, and the Caribbean the great expansion — labour followed the mill along the chain.', svg: wh5CF3() },
  { kind: 'figure', caption: 'The 1441 timeline: the first recorded slaving cargo in 1441, 51 years before 1492, Brazil\u2019s sugar from the 1530s, and the volume curve climbing for three centuries toward the peak era (1441 + 300 = 1741).', svg: wh5CF4() },
  { kind: 'callout', tone: 'insight', title: 'Close to half \u2014 and why the qualifier matters', text: 'Brazil\u2019s share is stated as close to half of those who disembarked, and the qualifier is part of the evidence, not a hedge. Half of 10.75 is 5.375, the anchor the exercises compute; the archive\u2019s totals support close to half as the honest form, so the lesson keeps the phrase and refuses a spurious decimal. The Caribbean as second pole and Spanish America as smallest of the three are likewise ordered without invented percentages. Precision includes knowing which numbers the record supports \u2014 and which it does not.' },
]

/* --- 5. Institutions and the honest ledger --- */
const institutionsBlocks: Block[] = [
  { kind: 'heading', text: 'Institutions and the honest ledger' },
  { kind: 'para', text: 'A system this large needed machinery, and the machinery was institutional before it was moral — build the ledger first, then read it honestly. On the African coast, the factory posts did the trade\u2019s first work: fortified stations where European goods and guns were warehoused, captives were held, and the middle leg of the triangle was loaded. In the Spanish colonies, the asiento contracts turned that supply into law: agreements by which one crown chartered another\u2019s merchants to deliver captives into Spanish America — the contract-bounded trade that made Spanish America the smallest of the three destinations. The factory post and the asiento are the system\u2019s bookends: the coast where people were bought, the paperwork that licensed where they were sold.' },
  { kind: 'para', text: 'On the plantation side, the institutions hardened into codes. Plantation codes — the slave codes of the colonies — defined enslaved people as property in law, regulated their movement, forbade assembly and literacy where it suited the colony, and wrote the gang\u2019s discipline into statute; the gang labour system itself divided the estate into work units whose pace the mill set. Around the whole machine ran the insurance and credit chains: marine policies written on the middle leg, mortgages written on estates and on people, commissions and bills of exchange tying London, Lisbon, Amsterdam and the colonies into one paper system. The plantation complex (land, mill, gang labour, credit, ship) was held together by documents as much as by force, and the documents survive.' },
  { kind: 'para', text: 'The ledger must also record the people who refused the system, and it does so honestly. Resistance ran through the whole trade — revolts aboard ship, escape from the estate, day-to-day work slowdowns that every planter complained of — and its most durable form was the maroon communities: settlements of the escaped, from the forest interior of Brazil (Palmares the largest and longest-lived among them) to the mountain colonies of the Caribbean, some of which negotiated treaties with the colonial states that had failed to destroy them. The system\u2019s institutions were built to make resistance impossible; the maroons are the standing evidence that the institutions never fully succeeded. Name the resistance with the machinery — the honest ledger carries both.' },
  { kind: 'para', text: 'And so to the system\u2019s begins-status, which is the bridge this seat hands forward. Everything in this lesson \u2014 the 1441 first cargo, the 51-year head start on 1492, the diffusion chain from Madeira through S\u00e3o Tom\u00e9 to Brazil and the Caribbean, the 12.75 who embarked and the 10.75 who disembarked, the institutions and the resistance \u2014 is the beginning of the Atlantic system, not its end: the volume curve was still climbing three centuries in. What the system\u2019s profits did next belongs to the next seat (5.4): the returns of the triangle flowed into European credit networks that were already reaching for Asia, where the silver seat waits, because Asia\u2019s hunger for silver was the deepest market the era knew. The Atlantic system begins here; its money, in 5.4, is already looking east.' },
  { kind: 'callout', tone: 'exam', title: 'Where this is examined \u2014 and the bridge to 5.4', text: 'Examiners pair this seat\u2019s content with causes and consequences: date the system\u2019s start with 1441 and the 51-year subtraction from 1492; explain the plantation complex through sugar\u2019s economics and the diffusion chain Madeira \u2192 S\u00e3o Tom\u00e9 \u2192 Brazil (from the 1530s) \u2192 the Caribbean; carry the Middle Passage\u2019s pinned funnel (12.75 embarked, up to 2.0 died at sea, about 10.75 disembarked, about 84.3 per cent surviving) as evidence, not adjective; and rank destinations with Brazil close to half, the Caribbean second, Spanish America smallest of the three. Then name the institutions \u2014 factory posts, asiento, plantation codes, insurance and credit chains \u2014 alongside maroon resistance. The bridge to 5.4 runs east: the system\u2019s profits feeding Europe\u2019s hunger for Asia\u2019s silver.' },
]

/* --- 6. terms --- */
const termsBlocks: Block[] = [
  { kind: 'terms', items: [
    { term: 'the first slaving voyages', def: 'The Portuguese voyages of the 1440s that opened the Atlantic slave trade; the first recorded slaving cargo sailed in 1441, 51 years before Columbus \u2014 the system\u2019s true starting date.' },
    { term: 'sugar the engine', def: 'The crop whose price paid for everything else: a calorie-to-price ratio that made cane land more valuable than any rival use, and a mill whose capital demands locked planters into credit.' },
    { term: 'the plantation complex', def: 'The system\u2019s five linked parts \u2014 land, mill, gang labour, credit, ship \u2014 each necessary to the others; the machine that the diffusion chain carried across the Atlantic world.' },
    { term: 'the triangle', def: 'The route model of the system: manufactured goods and guns to Africa, captives to the Americas, sugar and tobacco home to Europe, with profit booked at every corner. A model, not a rule every voyage followed.' },
    { term: 'the Middle Passage', def: 'The sea crossing from Africa to the Americas on which captives were confined in the holds; about 12.75 million embarked across the era, about 10.75 million disembarked, up to 2.0 million died at sea.' },
    { term: 'the diffusion chain', def: 'The sugar system\u2019s route of spread \u2014 Madeira \u2192 S\u00e3o Tom\u00e9 \u2192 Brazil (from the 1530s) \u2192 the Caribbean \u2014 each leg copying the mill, the gang and the credit of the last.' },
    { term: 'asiento', def: 'The contract by which the Spanish crown chartered foreign merchants to supply enslaved Africans to Spanish America \u2014 the licence that bounded Spanish America\u2019s trade, the smallest of the three destinations.' },
    { term: 'factory post', def: 'A fortified trading station on the West African coast where European goods were stored and captives were held for the Middle Passage \u2014 the triangle\u2019s loading point.' },
    { term: 'gang labour', def: 'The plantation\u2019s work discipline: estates divided into work units whose pace the mill\u2019s season set, written into law by the plantation codes.' },
    { term: 'maroon', def: 'A member of a community of the escaped \u2014 from Palmares in Brazil to the Caribbean\u2019s mountain settlements \u2014 the system\u2019s standing evidence that its institutions never fully controlled the people they claimed.' },
  ] },
]

/* --- 7. formula cards --- */
const formulaBlocks: Block[] = [
  { kind: 'formula', name: 'Middle passage loss', latex: '12.75 - 10.75 = 2.0', note: 'about 12.75 million embarked, about 10.75 million disembarked \u2014 up to 2.0 million died at sea between deck and land' },
  { kind: 'formula', name: 'Survival rate', latex: '\\frac{10.75}{12.75} \\approx 0.843', note: 'about 84.3 per cent survived the Middle Passage; the loss share is the complement, about 15.7 per cent' },
  { kind: 'formula', name: 'Trade years', latex: '1492 - 1441 = 51', note: 'the first recorded slaving cargo of 1441 made the trade 51 years old when Columbus sailed \u2014 and the volume curve then climbed for three centuries (1441 + 300 = 1741)' },
  { kind: 'formula', name: 'The half-share anchor', latex: '\\frac{10.75}{2} = 5.375', note: 'Brazil, the trade\u2019s largest single customer, took close to half of those who disembarked \u2014 stated qualitatively, with 5.375 as the arithmetic anchor' },
]

/* --- 8. quiz --- */
const quizBlocks: Block[] = [
  { kind: 'quiz', title: 'Self-check quiz', items: [
    { q: 'The Atlantic slave trade\u2019s first recorded slaving cargo sailed \u2026', options: ['in 1492, alongside Columbus\u2019s first westward voyage', 'in 1441, from the West African coast to Portugal \u2014 51 years before Columbus sailed', 'in the 1530s, when Brazil\u2019s first sugar mills rose', 'only after the Caribbean\u2019s sugar boom was underway'], answer: 1, explain: 'The pinned date is 1441: the first recorded slaving cargo left the West African coast for Portugal in 1441, and 1492 \u2212 1441 = 51, so the trade was 51 years old when Columbus sailed. The 1530s belong to Brazil\u2019s first sugar mills, a later step of the diffusion chain, and the Caribbean boom came later still. 1492 is the landfall the trade had already preceded by half a century.' },
    { q: 'The crop that made the plantation system pay \u2014 and whose mill locked planters into credit \u2014 was \u2026', options: ['sugar \u2014 the engine crop whose price per calorie paid for the mill, the gangs and the credit', 'tobacco, a profitable rival but never the system\u2019s engine', 'cotton, the fibre crop of a later industrial era', 'indigo, the dye crop of some colonies'], answer: 0, explain: 'Sugar the engine: its calorie-to-price ratio made cane land more valuable than any rival use, and the mill\u2019s capital demands bound planters to merchant credit \u2014 the plantation complex of land, mill, gang labour, credit and ship. Tobacco and indigo paid, and cotton belongs to a later industrial era, but none of them built the system\u2019s machine; the diffusion chain of Madeira, S\u00e3o Tom\u00e9, Brazil and the Caribbean carried sugar first.' },
    { q: 'The leg of the triangle on which up to 2.0 million captives died at sea was \u2026', options: ['the goods leg from Europe to Africa', 'the produce leg carrying sugar and tobacco home to Europe', 'the coastal leg between the factory posts', 'the Middle Passage \u2014 the crossing from Africa to the Americas'], answer: 3, explain: 'The Middle Passage is the crossing from Africa to the Americas: about 12.75 million Africans were embarked across the era, about 10.75 million disembarked alive, and the difference, 12.75 \u2212 10.75 = 2.0, is up to 2.0 million who died at sea. The goods leg carried trade stock to the factory posts and the produce leg carried sugar and tobacco home \u2014 the horror was the middle leg, and the funnel\u2019s loss band belongs to it.' },
    { q: 'Across the whole era of the trade, the number of Africans embarked \u2014 the funnel\u2019s wide mouth \u2014 was about \u2026', options: ['10.75 million, the funnel\u2019s narrow end', 'about 12.75 million embarked, of whom about 10.75 million disembarked alive', '2.0 million, the loss band alone', '5.375 million, the half anchor for Brazil\u2019s share'], answer: 1, explain: 'The pinned total is about 12.75 million embarked; about 10.75 million disembarked alive in the Americas, so 12.75 \u2212 10.75 = 2.0 million died at sea and about 84.3 per cent survived the crossing. The 10.75 figure is the funnel\u2019s narrow end, not its mouth; 2.0 is the loss band; and 5.375 is merely the arithmetic half anchor for Brazil\u2019s close-to-half share.' },
    { q: 'The largest single customer among the Americas\u2019 destinations for the captives who disembarked was \u2026', options: ['the Caribbean, the ring of sugar islands', 'Spanish America, under its asiento contracts', 'Brazil \u2014 close to half of all who disembarked', 'the Atlantic islands of Madeira and S\u00e3o Tom\u00e9'], answer: 2, explain: 'Brazil was the trade\u2019s largest single customer: close to half of the roughly 10.75 million who disembarked in the Americas landed there, fed by the sugar engine from the 1530s onward. The Caribbean was the system\u2019s second pole and Spanish America the smallest of the three under its asiento-bounded quotas. Madeira and S\u00e3o Tom\u00e9 were rehearsal islands upstream of the funnel, not destinations of the main landing.' },
  ] },
]

/* --- 9. exercises (LAST block) --- */
const exerciseBlocks: Block[] = [
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Compute the system\u2019s first date: the first recorded slaving cargo sailed in 1441. How many years before Columbus\u2019s 1492 voyage was that?', solution: [
        'Sol. One subtraction from the pinned pair of years.',
        'Now, the subtraction: 1492 \u2212 1441 = 51 \u2014 the slaving cargo sailed 51 years before the Columbian crossing.',
        'Then, the sense of it: the Atlantic slave trade was already 51 years old, half a century of recorded voyages, when 1492 happened.',
        'So, the window check: 1440 \u2264 1441 \u2264 1449 \u2014 1441 sits inside the 1440s, the trade\u2019s opening decade.',
        'Hence 1492 \u2212 1441 = 51: the system begins with a cargo in 1441, not with a landfall in 1492.',
      ], answer: '51 years (1492 \u2212 1441 = 51), with 1441 inside the 1440s window' },
      { q: 'Recompute the Middle Passage funnel: about 12.75 million embarked, about 10.75 million disembarked. How many died at sea, and what share of the embarked is that?', solution: [
        'Sol. Subtract the funnel\u2019s two bars, then take the share.',
        'Now, the subtraction: 12.75 \u2212 10.75 = 2.0 \u2014 up to 2.0 million people died at sea between deck and land.',
        'Then, the share: 2.0 \u00f7 12.75 \u2248 0.157, so the loss share is about 15.7 per cent of those embarked.',
        'So, the complement: 10.75 \u00f7 12.75 \u2248 0.843 \u2014 about 84.3 per cent survived the crossing, and 84.3 + 15.7 = 100.',
        'Hence the funnel: 12.75 \u2212 10.75 = 2.0 million lost, about 15.7 per cent of the 12.75 million embarked.',
      ], answer: '2.0 million died at sea (12.75 \u2212 10.75 = 2.0); about 15.7 per cent lost, 84.3 per cent survived' },
      { q: 'State the survival rate as the pinned formula: 10.75 divided by 12.75. Give the decimal and the per cent, and check that the two shares add to 100.', solution: [
        'Sol. One division, one conversion, one complement check.',
        'Now, the division: $10.75 \\div 12.75 \\approx 0.843$ \u2014 the survival rate to three decimals.',
        'Then, the conversion: 0.843 is about 84.3 per cent \u2014 the share of the 12.75 million embarked who disembarked alive.',
        'So, the complement: 100 \u2212 84.3 = 15.7 \u2014 the loss share, matching 2.0 \u00f7 12.75 \u2248 15.7 per cent from the funnel.',
        'Hence the survival rate: 10.75 \u00f7 12.75 \u2248 0.843, about 84.3 per cent survived, and 84.3 + 15.7 = 100 checks.',
      ], answer: '10.75 \u00f7 12.75 \u2248 0.843, about 84.3 per cent survived; 84.3 + 15.7 = 100' },
    ] },
    { level: 'L2', questions: [
      { q: 'Draw the 2.0 million loss bar to scale: if 500 px represents the 12.75 million embarked, how wide are the 10.75 million disembarked bar and the 2.0 million loss band?', solution: [
        'Sol. Scale one ratio, then apply it twice.',
        'Now, the scale: 500 px for 12.75 million gives 500 \u00f7 12.75 \u2248 39.2 px per million.',
        'Then, the disembarked bar: 10.75 \u00d7 39.2 \u2248 421.6 px \u2014 the green bar in the 2.0 million loss bar below.',
        'So, the loss band: 2.0 \u00d7 39.2 \u2248 78.4 px \u2014 the red band, and 421.6 + 78.4 = 500 checks the arithmetic.',
        'Hence the bar to scale: 421.6 px disembarked plus a 78.4 px loss band fill the 500 px of the 12.75 million embarked.',
      ], answer: '10.75 million = 421.6 px; the 2.0 million loss band = 78.4 px; 421.6 + 78.4 = 500', figures: [
        { caption: 'The 2.0 million loss bar: 12.75 million embarked against 10.75 million disembarked, with the 78.4 px red band carrying the up to 2.0 million who died at sea.', svg: wh5CF5() },
      ] },
      { q: 'Show that 1441 lies inside the 1440s window and that 1492 is 51 years later: write the inequality and the subtraction.', solution: [
        'Sol. One inequality and one subtraction, both pinned.',
        'Now, the window: 1440 \u2264 1441 \u2264 1449 \u2014 1441 is the second year of the 1440s, inside the window.',
        'Then, the gap: 1492 \u2212 1441 = 51 \u2014 the Columbian crossing fell 51 years after the first recorded slaving cargo.',
        'So, the reading: the trade\u2019s opening decade closed by 1449, and 43 more years passed to 1492 \u2014 a lifetime of routine before the landfall.',
        'Hence 1440 \u2264 1441 \u2264 1449 and 1492 \u2212 1441 = 51: the system\u2019s first date and its distance from the famous one.',
      ], answer: '1440 \u2264 1441 \u2264 1449; 1492 \u2212 1441 = 51 years' },
      { q: 'Place Brazil\u2019s sugar start in its century: the diffusion chain reaches Brazil from the 1530s. Show the decade\u2019s bounds and that they sit inside the 16th century.', solution: [
        'Sol. Bound the decade, then bound the century.',
        'Now, the decade: the 1530s run from 1530 to 1539 \u2014 the chain\u2019s Brazil step starts here.',
        'Then, the century: the 16th century runs from 1501 to 1600, and 1501 \u2264 1530 \u2264 1600 puts the 1530s inside it.',
        'So, the sequencing: 1441 opens the trade in the 15th century, 1492 crosses the ocean, and the 1530s bring the mill to Brazil.',
        'Hence the 1530s (1530 to 1539) sit inside the 16th century (1501 to 1600), where Brazil\u2019s sugar engine started.',
      ], answer: 'the 1530s run 1530 to 1539; the 16th century runs 1501 to 1600; 1530 sits inside it' },
    ] },
    { level: 'L3', questions: [
      { q: 'Order the diffusion chain and name each step\u2019s role: Madeira, S\u00e3o Tom\u00e9, Brazil, the Caribbean. Then say why labour followed the mill.', solution: [
        'Sol. Order the chain, name the roles, then join labour to the mill.',
        'Now, the order: Madeira \u2192 S\u00e3o Tom\u00e9 \u2192 Brazil \u2192 the Caribbean \u2014 the sugar chain map below draws it left to right.',
        'Then, the roles: Madeira the rehearsal, S\u00e3o Tom\u00e9 the model island, Brazil the biggest customer from the 1530s, the Caribbean the great expansion.',
        'So, the labour logic: the mill demanded gang labour, disease had emptied the Indigenous pool (lesson 5.2), and the African trade open since 1441 supplied the difference.',
        'Hence the chain: each leg copied the mill, the fields and the credit of the last \u2014 and the captives followed the cane, which is why Brazil, close to half, leads the destinations.',
      ], answer: 'Madeira the rehearsal \u2192 S\u00e3o Tom\u00e9 the model \u2192 Brazil from the 1530s the biggest customer \u2192 the Caribbean the great expansion; labour followed the mill', figures: [
        { caption: 'The sugar chain map: Madeira to S\u00e3o Tom\u00e9 to Brazil in the 1530s to the Caribbean \u2014 each leg copying the mill, the fields and the credit of the last.', svg: wh5CF7() },
      ] },
      { q: 'Name the triangle\u2019s three legs and each leg\u2019s cargo, then state where profit was booked and why the loop repeated.', solution: [
        'Sol. Walk the triangle leg by leg.',
        'Now, leg 1: manufactured goods and guns from Europe to Africa, traded for captives at the factory posts.',
        'Then, leg 2: the Middle Passage \u2014 captives carried west to the Americas, the leg on which up to 2.0 million died at sea.',
        'So, leg 3: sugar and tobacco home to Europe; the sale repaid the credit that financed the next circuit\u2019s goods \u2014 profit booked at every corner.',
        'Hence the triangle: goods out, captives across, produce home \u2014 a circuit, not a line, and a model (not every voyage ran the full loop).',
      ], answer: 'leg 1 goods and guns to Africa; leg 2 captives on the Middle Passage; leg 3 sugar and tobacco home; profit at every corner' },
      { q: 'Compute the funnel\u2019s two shares of the 12.75 million embarked \u2014 survival and loss \u2014 and show that they are complements.', solution: [
        'Sol. Two divisions from the same denominator, then one sum.',
        'Now, the survival share: 10.75 \u00f7 12.75 \u2248 0.843 \u2014 about 84.3 per cent of the embarked disembarked alive.',
        'Then, the loss share: 2.0 \u00f7 12.75 \u2248 0.157 \u2014 about 15.7 per cent died at sea.',
        'So, the complement check: 0.843 + 0.157 = 1.000, and 84.3 + 15.7 = 100 \u2014 the two shares split the whole.',
        'Hence the funnel\u2019s shares: 84.3 per cent survived, 15.7 per cent lost, complements over the 12.75 million embarked.',
      ], answer: '84.3 per cent survived (10.75 \u00f7 12.75 \u2248 0.843); 15.7 per cent lost; 84.3 + 15.7 = 100' },
    ] },
    { level: 'L4', questions: [
      { q: 'Rank the destinations and give the half anchor: Brazil, the Caribbean, Spanish America. Compute half of the 10.75 million disembarked and explain why Brazil\u2019s share stays qualitative.', solution: [
        'Sol. Rank the three, compute the anchor, then respect the archive\u2019s language.',
        'Now, the ranking: Brazil the largest single customer, the Caribbean the second pole, Spanish America the smallest of the three.',
        'Then, the anchor: half of 10.75 is $\\frac{10.75}{2} = 5.375$ \u2014 the arithmetic anchor beneath close to half.',
        'So, the honesty: the archive supports Brazil close to half of those who disembarked; it does not license a decimal share, so the lesson says close to half and stops.',
        'Hence the ranking with its anchor: Brazil close to half of 10.75 (the 5.375 anchor), the Caribbean second, Spanish America third \u2014 drawn in the Brazil share bar below.',
      ], answer: 'Brazil close to half of 10.75 million (half = 5.375); Caribbean second pole; Spanish America smallest', figures: [
        { caption: 'The Brazil share bar: the 10.75 million disembarked split with Brazil close to half, the Caribbean the second pole, Spanish America the smallest of the three.', svg: wh5CF6() },
      ] },
      { q: 'Reconstruct the plantation complex as a machine: list its five parts and what each contributes, then say which part the Middle Passage fed.', solution: [
        'Sol. Five parts, five contributions, one feeder from the sea.',
        'Now, the parts: land, mill, gang labour, credit, ship \u2014 the complex\u2019s complete inventory.',
        'Then, the contributions: the land carries the cane, the mill sets the pace and consumes the capital, the gangs feed the mill, credit finances mill and cargo, the ship sells the sugar and delivers the captives.',
        'So, the feeder: the Middle Passage stocked the complex\u2019s labour part \u2014 12.75 embarked, about 10.75 disembarked \u2014 so the loss band of 2.0 belongs to the machine\u2019s operating cost.',
        'Hence the complex: remove any one part and the machine stops; the slave trade was the ship\u2019s cargo leg, feeding gang labour to the mill.',
      ], answer: 'land, mill, gang labour, credit, ship; the Middle Passage fed the labour part (12.75 embarked, about 10.75 landed)' },
    ] },
    { level: 'L5', questions: [
      { q: 'Join the two seats: explain how the disease leg of lesson 5.2 and the cargo of 1441 connect into one system, with the funnel\u2019s numbers as the hinge.', solution: [
        'Sol. Meet the two seats at their shared edge: the emptied labour pool.',
        'Now, the 5.2 leg: the Columbian exchange\u2019s epidemics killed a majority of Indigenous communities in the heavily settled regions, emptying the plantation\u2019s labour pool.',
        'Then, the 1441 leg: the trade was already 51 years old (1492 \u2212 1441 = 51) when 1492 fell \u2014 the supply routes existed before the demand peaked.',
        'So, the hinge: demand without supply is a vacuum, and the funnel\u2019s numbers \u2014 12.75 embarked, about 10.75 disembarked, up to 2.0 lost at sea \u2014 measure the vacuum\u2019s cost in people.',
        'Hence the system: disease made the demand, the 1440s opened the supply, and the Middle Passage\u2019s totals measure the joining.',
      ], answer: 'epidemics emptied the pool (5.2); the 1441 trade, 51 years old by 1492, filled it; 12.75 embarked, about 10.75 landed, 2.0 lost' },
      { q: 'Critique the triangle as a model: which claims does it support, which does it overstate, and what does the funnel\u2019s arithmetic correct in it?', solution: [
        'Sol. State what the model earns, then what the ledger corrects.',
        'Now, what it supports: the commercial logic \u2014 goods to Africa, captives west, produce east, profit at each corner, credit binding the legs.',
        'Then, what it overstates: the neat loop \u2014 many voyages ran two legs or direct routes, so the triangle is a logic, not a schedule every ship kept.',
        'So, the correction: the funnel\u2019s arithmetic (12.75 \u2212 10.75 = 2.0) puts the human cost inside the model\u2019s middle leg, where the triangle\u2019s clean lines hide it.',
        'Hence the verdict: use the triangle for the system\u2019s commercial circuit, use the funnel for its human arithmetic, and let neither be an excuse for the other.',
      ], answer: 'triangle supports the commercial logic but overstates the neat loop; the funnel\u2019s 12.75 \u2212 10.75 = 2.0 restores the human cost' },
    ] },
    { level: 'L6', questions: [
      { q: 'Write the system\u2019s thesis in one paragraph using every pinned figure: 1441, the 51-year gap, the 1440s window, Madeira \u2192 S\u00e3o Tom\u00e9 \u2192 Brazil from the 1530s \u2192 the Caribbean, 12.75, 2.0, 10.75, 84.3 per cent, close to half.', solution: [
        'Sol. Assemble the thesis in the system\u2019s own order: date, engine, route, funnel, destinations.',
        'Now, the date: the first recorded slaving cargo sailed in 1441, inside the 1440s window (1440 \u2264 1441 \u2264 1449), 51 years before 1492 (1492 \u2212 1441 = 51).',
        'Then, the engine and route: sugar paid for the mill and its credit, and the diffusion chain ran Madeira \u2192 S\u00e3o Tom\u00e9 \u2192 Brazil from the 1530s \u2192 the Caribbean, carrying the plantation complex.',
        'So, the funnel: 12.75 million embarked, up to 2.0 million died at sea, about 10.75 million disembarked \u2014 about 84.3 per cent survived the Middle Passage (12.75 \u2212 10.75 = 2.0).',
        'Hence the destinations: Brazil, the largest single customer, took close to half of the 10.75 million \u2014 the Atlantic system begins with a cargo in 1441 and a mill that made the cargo profitable.',
      ], answer: '1441 (1440s window), 51 years before 1492; Madeira \u2192 S\u00e3o Tom\u00e9 \u2192 Brazil (1530s) \u2192 Caribbean; 12.75 \u2212 10.75 = 2.0, 84.3 per cent survived; Brazil close to half' },
      { q: 'Close the ledger: name the system\u2019s four institutions and the resistance it faced, then state the begins-status and the bridge to 5.4\u2019s silver door.', solution: [
        'Sol. Four institutions, one resistance, one honest bridge.',
        'Now, the institutions: factory posts on the African coast, asiento contracts licensing the Spanish trade, plantation codes writing gang discipline into law, and the insurance and credit chains financing every leg.',
        'Then, the resistance: shipboard revolts, escape, work slowdowns, and above all the maroon communities \u2014 Palmares in Brazil the longest-lived \u2014 that the institutions never destroyed.',
        'So, the begins-status: the volume curve was still climbing three centuries after 1441 \u2014 this lesson carries the system\u2019s beginning, not its end.',
        'Hence the bridge: the triangle\u2019s profits flowed into European credit networks reaching for Asia\u2019s silver \u2014 the Atlantic system begins here, and in 5.4 its money looks east.',
      ], answer: 'factory posts, asiento, plantation codes, insurance and credit chains; maroon resistance (Palmares); the curve climbed three centuries; profits flow toward 5.4\u2019s silver' },
    ] },
  ] },
]

/* ==== END SECTIONS ==== */

export const lessonWh503: Lesson = {
  id: 'wh-atlantic-system-begins',
  number: '5.3',
  title: 'The Atlantic System Begins',
  concepts: [
    'the first slaving voyages',
    'sugar the engine',
    'the plantation complex',
    'the triangle route',
    'the Middle Passage',
    'Brazil the biggest customer',
    'the system\u2019s institutions',
    'the demographic remaking of the Atlantic',
  ],
  objectives: [
    'Date the system\u2019s start: the first recorded slaving cargo sailed in 1441, inside the 1440s window (1440 \u2264 1441 \u2264 1449), 51 years before Columbus (1492 \u2212 1441 = 51)',
    'Explain why sugar paid: the calorie-to-price ratio, the mill\u2019s capital demands and the planter-credit network behind the plantation complex',
    'Trace the diffusion chain Madeira \u2192 S\u00e3o Tom\u00e9 \u2192 Brazil (from the 1530s) \u2192 the Caribbean, the rehearsal stage that scaled into the plantation system',
    'Recompute the Middle Passage funnel: 12.75 million embarked, up to 2.0 million died at sea, about 10.75 million disembarked (12.75 \u2212 10.75 = 2.0), about 84.3 per cent surviving',
    'Locate the system\u2019s people: Brazil the largest single customer, close to half of those who disembarked; the Caribbean the second pole; Spanish America the smallest of the three',
    'Assemble the system\u2019s institutions \u2014 factory posts, asiento contracts, plantation codes, insurance and credit chains \u2014 and carry the story to 5.4\u2019s silver door',
  ],
  prerequisites: ['wh-voyages-and-their-instruments', 'wh-columbian-exchange'],
  sources: ['wh-web-atlantic', 'wh-ncert-canon', 'wh-survey-ground'],
  blocks: [
    ...edgeBlocks,
    ...sugarBlocks,
    ...triangleBlocks,
    ...destinationsBlocks,
    ...institutionsBlocks,
    ...termsBlocks,
    ...formulaBlocks,
    ...quizBlocks,
    ...exerciseBlocks,
  ],
}
