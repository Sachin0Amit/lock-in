import type { Lesson } from '../../../src/data/library/types'

const c43 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f43 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const wh4CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const wh4CTxt = (x: number, y: number, s: string, size = 13, color = c43.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f43}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const wh4CLine = (x1: number, y1: number, x2: number, y2: number, color = c43.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const wh4CBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const wh4CRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.6, r = 5): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
const wh4CDot = (x: number, y: number, color = c43.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const wh4CArrow = (x1: number, y1: number, x2: number, y2: number, color = c43.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}

/* wh4C figure functions */

/* F1 — the route-chain diagram under the Pax Mongolica */
const wh4CF1 = (): string => {
  const b: string[] = []
  b.push(wh4CBox(150, 12, 440, 44, c43.panel, c43.ink))
  b.push(wh4CTxt(370, 30, 'The route chain under the Pax Mongolica', 13, c43.ink, 'middle', '700'))
  b.push(wh4CTxt(370, 48, 'one corridor from Italy to China — the 1200–1500 peak', 11.5, c43.tealInk))
  const bx = [15, 155, 295, 435, 575]
  const names = ['Venice–Genoa', 'Constantinople', 'Caffa', 'the steppe', 'China']
  const subs = ['Mediterranean', 'the strait leg', 'founded 1266', 'oasis relays', 'the khan’s roads']
  const fills = [c43.panel2, c43.white, c43.panel2, c43.white, c43.panel2]
  const strokes = [c43.orange, c43.tealInk, c43.orange, c43.tealInk, c43.orange]
  bx.forEach((x, i) => {
    b.push(wh4CBox(x, 90, 110, 70, fills[i], strokes[i]))
    b.push(wh4CTxt(x + 55, 118, names[i], 12, c43.ink, 'middle', '700'))
    b.push(wh4CTxt(x + 55, 140, subs[i], 11, c43.tealInk))
  })
  for (let i = 0; i < 4; i++) b.push(wh4CArrow(bx[i] + 112, 125, bx[i + 1] - 2, 125, c43.amber, 2.4))
  b.push(wh4CTxt(370, 190, 'goods pass link to link — through-travel the Mongol peace made possible', 12, c43.ink))
  b.push(wh4CTxt(370, 214, 'Caffa: the western terminus of the Asian roads, founded by Genoa in 1266', 11.5, c43.tealInk))
  return wh4CSvg(740, 232, 'The route chain diagram under the Pax Mongolica: Venice and Genoa, Constantinople, the Genoese Black Sea port of Caffa founded in 1266, the steppe and oasis relays of Central Asia, and China with the khan’s post roads, joined by amber arrows as one corridor', b)
}

/* F2 — the traveler-journeys diagram: the two journeys as spans */
const wh4CF2 = (): string => {
  const b: string[] = []
  b.push(wh4CBox(170, 12, 400, 44, c43.panel, c43.ink))
  b.push(wh4CTxt(370, 30, 'The two journeys as spans', 13, c43.ink, 'middle', '700'))
  b.push(wh4CTxt(370, 48, 'the traveler-witnesses of the route network’s peak', 11.5, c43.tealInk))
  b.push(wh4CRect(97, 96, 160, 34, c43.panel2, c43.orange, 2))
  b.push(wh4CTxt(177, 118, '24 years', 12, c43.orange, 'middle', '700'))
  b.push(wh4CTxt(97, 88, 'Marco Polo: out 1271, home 1295', 11.5, c43.ink, 'start'))
  b.push(wh4CDot(277, 113, c43.red, 6))
  b.push(wh4CLine(277, 113, 277, 76, c43.red, 1.6, '4 4'))
  b.push(wh4CTxt(287, 66, '1298 — the prison book, 3 years after home', 11, c43.red, 'start'))
  b.push(wh4CRect(457, 176, 193, 34, c43.panel, c43.tealInk, 2))
  b.push(wh4CTxt(553, 198, '29 years · 120,000 km', 11.5, c43.tealInk, 'middle', '700'))
  b.push(wh4CTxt(457, 168, 'Ibn Battuta: out 1325, home c. 1354', 11.5, c43.ink, 'start'))
  b.push(wh4CTxt(650, 232, 'the Rihla, dictated in Fez', 11, c43.tealInk, 'end'))
  b.push(wh4CLine(80, 246, 700, 246, c43.ink, 3))
  const ticks: Array<[number, string]> = [[90, '1270'], [223, '1290'], [357, '1310'], [490, '1330'], [623, '1350']]
  ticks.forEach((t) => {
    b.push(wh4CLine(t[0], 240, t[0], 252, c43.ink, 2))
    b.push(wh4CTxt(t[0], 270, t[1], 12, c43.ink))
  })
  b.push(wh4CDot(97, 246, c43.orange, 6))
  b.push(wh4CDot(257, 246, c43.orange, 6))
  b.push(wh4CDot(457, 246, c43.tealInk, 6))
  b.push(wh4CDot(650, 246, c43.tealInk, 6))
  b.push(wh4CTxt(370, 298, '24 years and 29 years — the network’s peak priced by two witnesses', 12, c43.ink))
  return wh4CSvg(740, 316, 'The traveler journeys diagram on one timeline: Marco Polo out 1271 and home 1295, a 24 year span, with the prison book of 1298 marked three years after his return; Ibn Battuta out 1325 and home about 1354, a 29 year span of about 120,000 km, the Rihla dictated in Fez', b)
}

/* F3 — the technology-transfer fan: one pivot, many ribs */
const wh4CF3 = (): string => {
  const b: string[] = []
  b.push(wh4CBox(170, 12, 400, 44, c43.panel, c43.ink))
  b.push(wh4CTxt(370, 30, 'The technology-transfer fan', 13, c43.ink, 'middle', '700'))
  b.push(wh4CTxt(370, 48, 'one pivot, many ribs — each rib its own speed', 11.5, c43.tealInk))
  b.push(wh4CBox(40, 190, 150, 70, c43.panel2, c43.orange))
  b.push(wh4CTxt(115, 218, 'China', 13, c43.orange, 'middle', '700'))
  b.push(wh4CTxt(115, 240, 'the fan’s pivot', 11.5, c43.ink))
  const tips = [
    ['paper', '751 → 1250: 499 years', 70, c43.tealInk],
    ['gunpowder', 'Europe: 13th century', 150, c43.amber],
    ['the compass', 'ocean sailing possible', 230, c43.orange],
    ['printing', 'rides the paper road', 310, c43.red],
  ] as Array<[string, string, number, string]>
  tips.forEach((t) => {
    b.push(wh4CArrow(195, 225, 552, t[2] + 28, t[3], 2.2))
    b.push(wh4CBox(560, t[2], 170, 56, c43.white, t[3]))
    b.push(wh4CTxt(645, t[2] + 24, t[0], 12.5, t[3], 'middle', '700'))
    b.push(wh4CTxt(645, t[2] + 44, t[1], 11, c43.ink))
  })
  b.push(wh4CTxt(370, 396, 'paper: 499 years from Talas (751) to Europe’s 13th-century midline (1250)', 12, c43.ink))
  return wh4CSvg(740, 414, 'The technology transfer fan: China as the pivot with four ribs fanning west — paper after Talas 751 reaching Europe by 1250, gunpowder in Europe by the 13th century, the magnetic compass making ocean sailing possible, and printing riding the paper road', b)
}

/* F4 — the plague cascade timeline */
const wh4CF4 = (): string => {
  const b: string[] = []
  b.push(wh4CBox(170, 12, 400, 44, c43.panel, c43.ink))
  b.push(wh4CTxt(370, 30, 'The plague cascade, 1266 to 1353', 13, c43.ink, 'middle', '700'))
  b.push(wh4CTxt(370, 48, 'the network carried its own price', 11.5, c43.tealInk))
  b.push(wh4CLine(50, 160, 730, 160, c43.ink, 3))
  const st = [
    [70, '1266', 'founded by Genoa', true, c43.orange],
    [150, '1343', 'first siege', false, c43.ink],
    [230, 'Feb 1344', 'first siege lifted', true, c43.ink],
    [310, '1345', 'siege renewed', false, c43.ink],
    [390, '1346', 'plague in the army', true, c43.red],
    [470, 'summer 1347', 'Europe’s first plague year', false, c43.red],
    [550, 'Messina Oct 1347', 'the galleys land', true, c43.red],
    [630, '1351', 'Europe spread ends', false, c43.red],
    [710, '1353', 'window closes', true, c43.red],
  ] as Array<[number, string, string, boolean, string]>
  st.forEach((s) => {
    b.push(wh4CDot(s[0], 160, s[4], 6))
    const edge = s[1] === '1353'
    if (s[3]) {
      b.push(wh4CTxt(s[0], 135, s[1], 12, s[4], 'middle', '700'))
      b.push(wh4CTxt(s[0] + (edge ? 23 : 0), 115, s[2], 11, c43.ink, edge ? 'end' : 'middle'))
    } else {
      b.push(wh4CTxt(s[0], 186, s[1], 12, s[4], 'middle', '700'))
      b.push(wh4CTxt(s[0], 206, s[2], 11, c43.ink))
    }
  })
  b.push(wh4CRect(390, 248, 320, 26, c43.panel, c43.red, 2, 4))
  b.push(wh4CTxt(550, 265, '1346–1353 — the pandemic window, 7 years', 11.5, c43.red, 'middle', '700'))
  b.push(wh4CRect(470, 284, 160, 26, c43.red, c43.red, 2, 4))
  b.push(wh4CTxt(550, 301, '1347–1351: 4 years', 11.5, c43.white, 'middle', '700'))
  b.push(wh4CTxt(370, 341, 'a quarter to a third of Europe died — 25–33%', 12, c43.ink))
  b.push(wh4CTxt(370, 363, 'the same chain, the same relay — silk out, plague back', 11.5, c43.tealInk))
  return wh4CSvg(740, 380, 'The plague cascade timeline: Caffa founded 1266, the sieges of 1343, February 1344 and 1345, plague in the besieging army by 1346, Europe’s first plague year in summer 1347, Messina in October 1347, the European spread ending 1351, the pandemic window closing 1353, with 25 to 33 percent of Europe dying', b)
}
/* F5 — the Marco Polo journey ladder (solution figure) */
const wh4CF5 = (): string => {
  const b: string[] = []
  b.push(wh4CTxt(380, 30, 'The Marco Polo journey ladder', 13, c43.ink, 'middle', '700'))
  b.push(wh4CLine(100, 90, 500, 90, c43.orange, 2.2))
  b.push(wh4CLine(100, 84, 100, 96, c43.orange, 2.2))
  b.push(wh4CLine(500, 84, 500, 96, c43.orange, 2.2))
  b.push(wh4CTxt(300, 78, '24 years — the journey', 12.5, c43.orange, 'middle', '700'))
  b.push(wh4CLine(500, 118, 620, 118, c43.red, 2.2))
  b.push(wh4CLine(500, 112, 500, 124, c43.red, 2.2))
  b.push(wh4CLine(620, 112, 620, 124, c43.red, 2.2))
  b.push(wh4CTxt(560, 108, '3 years', 11.5, c43.red, 'middle', '700'))
  b.push(wh4CLine(80, 180, 680, 180, c43.ink, 3))
  b.push(wh4CDot(100, 180, c43.orange, 6))
  b.push(wh4CDot(500, 180, c43.green, 6))
  b.push(wh4CDot(620, 180, c43.red, 6))
  b.push(wh4CTxt(100, 160, '1271', 12.5, c43.orange, 'middle', '700'))
  b.push(wh4CTxt(500, 160, '1295', 12.5, c43.green, 'middle', '700'))
  b.push(wh4CTxt(620, 160, '1298', 12.5, c43.red, 'middle', '700'))
  b.push(wh4CTxt(100, 205, 'out from Venice', 11.5, c43.ink))
  b.push(wh4CTxt(500, 205, 'home — the span ends', 11.5, c43.ink))
  b.push(wh4CTxt(620, 205, 'the prison book', 11.5, c43.ink))
  b.push(wh4CTxt(380, 248, '1295 − 1271 = 24 years of travel; 1298 − 1295 = 3 years to the book', 12, c43.ink))
  b.push(wh4CTxt(380, 270, 'Curzola 1298: capture, a Genoese prison, dictation to Rustichello da Pisa', 11.5, c43.tealInk))
  return wh4CSvg(760, 292, 'The Marco Polo journey ladder: out from Venice 1271, home 1295, a 24 year journey band, then a 3 year band to the prison book of 1298 after Curzola, dictated to Rustichello da Pisa in a Genoese prison', b)
}

/* F6 — the Ibn Battuta pace chart (solution figure) */
const wh4CF6 = (): string => {
  const b: string[] = []
  b.push(wh4CTxt(380, 28, 'The Ibn Battuta pace chart', 13, c43.ink, 'middle', '700'))
  b.push(wh4CBox(20, 80, 130, 60, c43.panel2, c43.orange))
  b.push(wh4CTxt(85, 106, '120,000 km', 12.5, c43.orange, 'middle', '700'))
  b.push(wh4CTxt(85, 126, 'the journey', 11, c43.ink))
  b.push(wh4CTxt(170, 115, '÷', 14, c43.ink, 'middle', '700'))
  b.push(wh4CBox(190, 80, 100, 60, c43.white, c43.tealInk))
  b.push(wh4CTxt(240, 106, '29 years', 12.5, c43.tealInk, 'middle', '700'))
  b.push(wh4CTxt(240, 126, '1325 to c. 1354', 11, c43.ink))
  b.push(wh4CTxt(310, 115, '=', 14, c43.ink, 'middle', '700'))
  b.push(wh4CBox(330, 80, 130, 60, c43.white, c43.amber))
  b.push(wh4CTxt(395, 106, '4,138 km/yr', 12.5, c43.amber, 'middle', '700'))
  b.push(wh4CTxt(395, 126, 'the year pace', 11, c43.ink))
  b.push(wh4CTxt(480, 115, '÷', 14, c43.ink, 'middle', '700'))
  b.push(wh4CBox(500, 80, 100, 60, c43.white, c43.tealInk))
  b.push(wh4CTxt(550, 106, '365 days', 12.5, c43.tealInk, 'middle', '700'))
  b.push(wh4CTxt(550, 126, 'a year of motion', 11, c43.ink))
  b.push(wh4CTxt(620, 115, '=', 14, c43.ink, 'middle', '700'))
  b.push(wh4CBox(640, 80, 110, 60, c43.panel, c43.red))
  b.push(wh4CTxt(695, 106, '11.34 km/day', 12.5, c43.red, 'middle', '700'))
  b.push(wh4CTxt(695, 126, 'about 11 a day', 11, c43.ink))
  b.push(wh4CTxt(380, 196, 'about 11 km a day — every day — for 29 years', 12.5, c43.ink, 'middle', '700'))
  b.push(wh4CTxt(380, 224, 'Tangier out 1325, home c. 1354; the Rihla dictated in Fez to Ibn Juzayy', 11.5, c43.tealInk))
  return wh4CSvg(760, 246, 'The Ibn Battuta pace chart as a division chain: 120,000 km divided by 29 years equals 4,138 km per year, divided by 365 days equals 11.34 km per day, reported honestly as about 11 km a day for 29 years', b)
}

export const lessonWh403: Lesson = {
  id: 'wh-goods-technologies-religions-in-motion',
  number: '4.3',
  title: 'Goods, Technologies, Religions in Motion',
  concepts: [
    'the Pax Mongolica',
    'Marco Polo',
    'Ibn Battuta',
    'the Rihla',
    'paper money',
    'the technology-transfer fan',
    'the Black Death',
    'Caffa',
    'Messina 1347',
    'Sufi missionaries',
    'the traveler-witnesses',
  ],
  objectives: [
    'Read the 1200–1500 peak of the land routes under the Pax Mongolica — one rule from Crimea to China, and the route chain from Italy to China that the peace made walkable',
    'Price the traveler-witnesses: Marco Polo out 1271 and home 1295 (24 years, the prison book of 1298 dictated to Rustichello da Pisa); Ibn Battuta 1325 to c. 1354 (29 years, about 120,000 km, the Rihla in Fez)',
    'Trace the technology-transfer fan — paper westward after Talas 751 (a 499-year walk to Europe’s 13th-century midline), gunpowder in Europe by the 13th century, the magnetic compass that made ocean sailing possible, printing on the paper road',
    'Narrate the plague cascade from Caffa 1346 to Messina in October 1347 and Europe 1347–1351 — four years of spread inside the 1346–1353 pandemic window, with a quarter to a third of Europe dead',
    'Explain religions riding the diasporas: Islam spreading along both networks — Berber caravan traders in the west, ship and Sufi missionaries in the east, into Southeast Asia through the Malacca strait',
    'Do the arithmetic that prices the network: 120,000 km ÷ 29 years = 4,138 km/yr = 11.34 km/day, and the spans 24, 29, 499, 4 and 7',
  ],
  prerequisites: ['wh-indian-ocean-world', 'wh-trans-saharan-caravans'],
  sources: ['wh-web-goods', 'wh-ncert-canon', 'wh-survey-ground'],
  blocks: [
    { kind: 'heading', text: 'What else the routes carried' },
    { kind: 'para', text: 'Chapter 2 opened the routes; the Indian Ocean lesson and the caravan lesson priced the sea and the desert. This lesson follows the land roads to their peak — and asks what moved along them besides silk. The answer is: everything. Objects moved — silk, porcelain, spices, the khan’s paper money. Techniques moved — paper-making, gunpowder, the magnetic compass, printing. Beliefs moved — Islam riding caravans and ships, Sufi lodges seeding new coastlines. And germs moved — the darkest cargo the network ever shipped, the plague that left Caffa in 1346 and killed a quarter to a third of Europe within four years. A route network, this lesson argues, is never only a trade system: it is a mover of everything that can travel, including things no merchant ever chose to ship.' },
    { kind: 'para', text: 'The peak came under a name historians give the Mongol century of route security: the Pax Mongolica. Within the 1200–1500 window of the land routes’ greatest traffic, there were decades when the Mongol empire held one line of authority from Crimea to China, and a merchant could plan a journey from Italy to the khan’s China with a reasonable hope of finishing it. The route-chain diagram below names the chain — Venice or Genoa to Constantinople, the Black Sea port of Caffa, the steppe and oasis relays, the khan’s post roads — the through-route that peace made possible. Chapter 2 taught how the routes opened; this is their peak, and their price.' },
    { kind: 'para', text: 'To price what that peace was worth, the lesson uses two witnesses who left books. Marco Polo travelled out in 1271 and came home in 1295: 1295 − 1271 = 24 years on the road, most of them in the great khan’s service. In 1298 — three years after his return (1298 − 1295 = 3) — he commanded a Venetian galley against the Genoese at Curzola, was captured, and in a Genoese prison dictated his book to the writer Rustichello da Pisa. His amazement at paper money carried China’s invention to European readers. A generation later, Ibn Battuta left Tangier in 1325 and returned about 1354: 29 years, about 120,000 km, about 11 km a day, the Rihla dictated in Fez to the scribe Ibn Juzayy. Goods can be counted by customs officers; only witnesses tell us what the network meant.' },
    { kind: 'para', text: 'And the network’s price is written in the same witnesses’ century. The Black Death moved along the route chain in reverse: plague devastating the besiegers at Caffa by 1346, Genoese galleys running stepwise across the Black Sea and the Mediterranean, Europe’s first plague year in summer 1347, Messina in October 1347, Europe 1347–1351 — a quarter to a third of the continent dead. The sections that follow take the peak, the witnesses, the technology fan, the plague cascade and the religions in turn, then put the ledger together: every network moves both goods and germs.' },
    { kind: 'heading', text: 'The peak under the Pax Mongolica' },
    { kind: 'callout', tone: 'definition', title: 'Pax Mongolica', text: 'The “Mongol peace” — the historians’ name for the period of route security at the centre of the land routes’ 1200–1500 peak, when Mongol rule from Eastern Europe to China spanned what had been many rival jurisdictions. Under the Pax, one legal order, one relay system and one set of caravan passports covered the corridor; the route chain from Italy to China ran as a single operating system. The frame matters for arithmetic too: the full peak spans 1500 − 1200 = 300 years, and the AP comparison window inside it (1200–1450) spans 250 years — the wide window for the historian, the narrower one for the examination hall.' },
    { kind: 'para', text: 'The Mongol conquests of the 13th century did something no earlier steppe power had managed: they stitched the whole Eurasian corridor under one aristocracy of khans. The consequence for commerce was a collapse of transaction costs at every border. Where a 12th-century caravan had negotiated jurisdiction by jurisdiction — paying tolls, changing escorts, repricing risk at every frontier — a 13th-century caravan under the Pax crossed territories that answered, ultimately, to one line of descent. Routes were policed; relays were stocked; passports and safe-conducts were honoured from Crimea to Cathay. The steppe that had always been a barrier became, for the first time, a highway with a single operator.' },
    { kind: 'para', text: 'The through-route ran as a chain, and the route-chain diagram above names its links. Italian merchants — Genoese above all — worked the Mediterranean and Black Sea legs; Caffa, founded by Genoa in 1266, anchored the Black Sea end; from the Crimean ports the road ran through the steppe and the oasis towns of Central Asia; and the eastern legs ran under the great khan’s own post system into China. No single merchant walked all of it. Goods and drivers passed link to link, the way a relay passes a baton — silk priced in Italy might have crossed the hands of a dozen intermediaries between China and the Adriatic — but under the Pax the links held together, and that was new in the world.' },
    { kind: 'para', text: 'What made through-travel possible, then, was political: not a technology but a peace. The land routes’ 1200–1500 peak is dated as it is because the Mongol century sits at its centre — and because the peak’s most consequential cargo, the next sections show, was never silk at all. It was techniques, books, beliefs and — at the peak’s edge, when the peace frayed — a bacillus that used the same relay discipline as the merchandise.' },
    { kind: 'figure', caption: 'The route-chain diagram. The through-route under the Pax Mongolica: Venice and Genoa to Constantinople, the Genoese Black Sea port of Caffa (founded 1266), the steppe and oasis relays of Central Asia, and China at the khan’s post roads — one corridor held by one peace.', svg: wh4CF1() },

    { kind: 'heading', text: 'The traveler-witnesses' },
    { kind: 'para', text: 'In 1271 a Venetian merchant’s son, Marco Polo, left for the East with his father and uncle; he came home in 1295. The span is the lesson’s first pinned number: 1295 − 1271 = 24 years, most of them spent in the service of Kublai Khan, far from Venice. What turned a merchant’s journey into world history was an accident of war. In 1298, three years after his return, Marco commanded a Venetian galley at Curzola against the Genoese, was taken prisoner, and in a Genoese prison dictated his travels to a fellow captive — the writer Rustichello da Pisa. The book that would be copied, translated and argued over for centuries was written by a prisoner of war, in jail, dictating to a romancer. The journey needed 24 years; the book needed a defeat.' },
    { kind: 'para', text: 'The Travels’ most consequential passage is a piece of financial reporting: Marco’s amazement at paper money. The khan’s government paid, collected and issued in notes of mulberry-bark paper — money with no metal in it at all, accepted across the Mongol world because the state made it acceptable. To a Venetian raised on minted coin, the sight was astonishing, and his astonishment carried China’s invention to European readers centuries before Europe printed banknotes of its own. This is the point the lesson wants fixed: witnessing is itself a technology transfer. The bale of silk stayed in the bazaar; the idea of paper money, once written into a book, travelled for free — and kept travelling.' },
    { kind: 'para', text: 'Sixty years on, a Moroccan scholar of Tangier set out on the journey that outdid Marco’s in sheer mileage. Ibn Battuta left in 1325, nominally bound for the hajj, and did not settle home until about 1354: 1354 − 1325 = 29 years, and in that span he covered on the order of 120,000 km — across North Africa and Egypt, the hajj roads to Mecca, Persia and India, down the East African coast, through Anatolia and the steppe of the Golden Horde, as far as China, and later out again to al-Andalus and the Mali empire. Price the pace now and the number becomes human: 120,000 km ÷ 29 years = 4,138 km a year = 11.34 km a day — about 11 km a day, every day, for nearly three decades, by camel and horse, by boat and on foot.' },
    { kind: 'para', text: 'His book, the Rihla, was dictated in Fez to the scribe Ibn Juzayy at the sultan’s command — a journey of 29 years compressed into a written account that remains one of the medieval world’s richest eyewitness records. Between them the two witnesses bracket the network’s peak: Marco the merchant who went East and compared money; Ibn Battuta the scholar who went everywhere and compared people, courts, food and law. The traveler-journeys diagram below sets the two spans on one timeline — 24 years and 29 years — and marks the accident that turned one of them into literature. Why witnesses matter more than goods is the section’s argument: goods are consumed, but books are read, and each reader carries the witness further than any caravan could.' },
    { kind: 'figure', caption: 'The traveler-journeys diagram. The two journeys as spans on one timeline: Marco Polo out 1271, home 1295 — 24 years — with the prison book of 1298 marked three years after his return; Ibn Battuta out 1325, home c. 1354 — 29 years and about 120,000 km — the Rihla dictated in Fez to Ibn Juzayy.', svg: wh4CF2() },
    { kind: 'heading', text: 'The technology-transfer fan' },
    { kind: 'para', text: 'The routes’ most durable cargo was not goods but know-how, and the fan’s first rib is paper. China had made paper for centuries before the West knew it existed; the technique crossed into the Islamic lands after the battle of Talas in 751 — the customary account has Chinese papermakers taken captive after the battle setting up their trade in Samarkand — and Baghdad’s paper mills were soon supplying an administrative empire that ran on documents. From the Islamic lands the technique walked on into Europe, arriving by the 13th century. Measure the walk: 1250 − 751 = 499 years from Talas to the midline of Europe’s 13th-century adoption — roughly five centuries for one technique to cross one continent. The technology-transfer fan below draws the geometry: one pivot, many ribs, each rib spreading at its own speed.' },
    { kind: 'para', text: 'The second and third ribs moved faster. Gunpowder reached Europe by the 13th century — the mixture that China had known for centuries was, within a hundred-odd years of the Mongol conquests, changing the arithmetic of European siegecraft. The magnetic compass, another Chinese invention, reached the Mediterranean in the same window and made ocean sailing possible: it is the instrument on which the Indian Ocean lesson’s monsoon traffic ran, and on which a later chapter’s ocean-crossers would run too. A technique that turns a sea from a barrier into a road is, by any historian’s ledger, worth more than any single cargo it ever carried.' },
    { kind: 'para', text: 'Printing is the fourth rib, and it rode the paper road: block-printed books and printed banknotes were old news in China and Korea by the time Europe’s first pressrooms opened in the 15th century, and Europe’s press revolution depended on the earlier rib — without cheap paper there is no cheap book. That dependence is the fan’s quiet lesson: the ribs are not independent. Paper carried printing; the compass carried gunpowder’s consequences into new waters; each transfer lowered the cost of the next.' },
    { kind: 'para', text: 'The metaphor in the section title is exact. A fan has one pivot and many ribs, and the ribs open at different angles: China is the pivot, and paper, gunpowder, the compass and printing are the ribs — the same source, spreading along different routes, at different speeds, into different receiving worlds. The fan explains why the transfer dates cluster but never coincide: each rib met its own demand, its own bottleneck and its own decade of arrival. And it frames the chapter’s largest claim about connectivity: the land routes were the Old World’s experimental network, along which techniques diffused the way heat diffuses along a rod — slowly, unevenly, and always from the hotter end.' },
    { kind: 'figure', caption: 'The technology-transfer fan. One pivot (China), four ribs: paper after Talas 751 through the Islamic lands into Europe by the 13th century — a 499-year walk to the midline 1250; gunpowder in Europe by the 13th century; the magnetic compass making ocean sailing possible; printing riding the paper road.', svg: wh4CF3() },

    { kind: 'heading', text: 'The dark cargo: the plague cascade' },
    { kind: 'para', text: 'Now the price. Caffa — the Genoese Black Sea port of the route chain — was founded by Genoa in 1266 and grew into a walled entrepôt at the western terminus of the Asian roads. By the 1340s the city kept two concentric walls, and the counts kept of its housing ran to 6,000 houses inside the inner ring and 11,000 inside the outer: 6,000 + 11,000 = 17,000 houses of traders, artisans, brokers and boatmen — a genuine city, built by commerce, on the seam between two worlds.' },
    { kind: 'para', text: 'In 1343 the khan Janibeg besieged the city; the siege was lifted in February 1344 after an Italian relief force killed about 15,000 of his troops. He renewed it in 1345 — and then the network did what networks do: it moved something nobody had chosen to ship. Plague devastated the besieging army within about a year. The notary de’ Mussi’s account — vivid, and debated in its mechanics — has the dying Tartars catapulting their plague dead over the walls into the city, infecting what they could no longer take. Whatever the exact channel — cadaver catapult, rats and fleas in the siege traffic, or the port’s own crowded life — the disease reached the city and its ships.' },
    { kind: 'para', text: 'The galleys carried it out. Genoese vessels lifted from the Black Sea ports and worked the stepwise run toward home: port to port, hold to hold, rat to rat — Constantinople, the strait, Sicily. The route chain that had carried silk and paper money under the Pax carried Yersinia pestis in the same holds, with the same relay efficiency and none of the same paperwork. Europe’s first plague year was summer 1347 — one year after the plague year at Caffa. In October 1347 the galleys reached Messina in Sicily, and the port city died. From Messina the epidemic ran the web of Mediterranean commerce: 1347–1351, four years (1351 − 1347 = 4) of successive waves across Italy, France, Iberia, England, the Low Countries, Scandinavia and into the Russian lands.' },
    { kind: 'para', text: 'The pandemic window, first onset to last outbreak, runs 1346–1353: seven years (1353 − 1346 = 7). The death toll is the lesson’s darkest number: a quarter to a third of Europe — 25% to 33% — died. The plague cascade timeline below sets the whole cascade on one axis, from the founding of 1266 through the sieges of 1343–1345 to the galleys, Messina and the four-year European spread. Its arithmetic is checkable at sight, and its lesson is structural rather than morbid: the network carried its own price. The Pax Mongolica that made 24-year and 29-year journeys possible made the plague’s journey possible too; the same relay that passed silk passed the bacillus. Figure in hand, the student can hold both halves of the ledger in one glance — the peak and the pandemic on one chain.' },
    { kind: 'figure', caption: 'The plague cascade timeline. Caffa founded 1266; Janibeg’s sieges 1343 (lifted February 1344) and 1345; plague in the besieging army by 1346; the galleys stepwise; Europe’s first plague year in summer 1347; Messina October 1347; Europe 1347–1351 (four years) inside the 1346–1353 pandemic window (seven years); 25–33% of Europe dead.', svg: wh4CF4() },

    { kind: 'heading', text: 'Religions and diasporas in motion' },
    { kind: 'para', text: 'Beliefs travelled the same schedules as goods, and they travelled the same way: inside people. The largest single movement was the spread of Islam along BOTH networks this chapter has priced. In the west, Berber caravan traders carried the faith down the desert roads, and the Sahel’s courts took the religion of their trading partners — the caravan lesson’s faith-ledger continues here. In the east, Islam went by ship: Muslim merchants settled India’s coasts, the Swahili ports and the islands of Southeast Asia, and their resident communities made the faith local, port by port, family by family.' },
    { kind: 'para', text: 'And in the east the carriers of the faith were not merchants only. Sufi missionaries — the mystics whose lodges, preaching and devotional practice translated Islam into local idiom — moved along the monsoon lanes, and it is Sufi work, riding the merchant diasporas through the Malacca strait, that carried Islam into Southeast Asia. The diaspora communities were the carriers: a family of traders from Gujarat or Arabia settled in a port, married in, built a mosque, and the port’s commerce made the new faith useful; a Sufi teacher made it beloved. Conversion, on this account, is not an edict but an ecosystem — commerce supplies the resident community, and the missionary supplies the meaning.' },
    { kind: 'para', text: 'The pattern generalises beyond Islam: belief rode commerce because commerce builds the infrastructure that faith needs — resident communities, safe corridors, marriage networks, patron money — and faith repaid commerce with trust networks spanning the whole route system. A merchant who could find co-religionists in every port could insure, lodge and bank across ten thousand kilometres of ocean. Religion was not decoration on the trade; it was part of the trade’s operating system — and that is why the same diasporas that moved Islam also carried Buddhism’s sea-lanes, Christian communities along the overland roads, and the pilgrim traffic that put Ibn Battuta on the hajj roads in the first place.' },
    { kind: 'example', title: 'Reading the plague’s timetable', steps: [
      'Sol. One chain, four stations — read the timetable as a relay.',
      'Now, station one: plague devastates the besieging army at Caffa by 1346, inside the siege Janibeg renewed in 1345.',
      'Then, station two: Genoese galleys lift from the Black Sea ports and run the stepwise Mediterranean route west.',
      'Then, station three: Europe’s first plague year is summer 1347, and the galleys reach Messina in October 1347 — the port dies.',
      'So, station four: from Messina the epidemic runs the commercial web — Europe 1347–1351, four years, inside the 1346–1353 pandemic window of seven years, a quarter to a third of Europe dead.',
      'Hence the timetable is the network’s own: the same chain that priced silk from 1266 onward carried its darkest cargo in a matter of months.',
    ], answer: 'Caffa 1346 → stepwise galleys → Europe’s first plague year summer 1347 → Messina October 1347 → Europe 1347–1351 (4 years) inside 1346–1353 (7 years), 25–33% dead' },
    { kind: 'callout', tone: 'insight', title: 'Every network moves both goods and germs', text: 'This is the lesson’s transferable idea, and it applies far past 1353. A network is a set of channels plus traffic, and the traffic is whatever fits the channels: silk and silver when merchants choose, techniques when demand pulls them, faith when the carriers settle, and pathogens whenever the biology allows. Nobody built the land routes in order to move plague, and nobody built them in order to move Islam — but both moved, because both could. Price any network by asking what else it is structurally able to carry, and you hold the historian’s question and the epidemiologist’s in the same hand.' },
    { kind: 'callout', tone: 'warn', title: 'Five mistakes this lesson is built to kill', text: 'First: do not date the Pax Mongolica as if it were a signed treaty or an unbroken calm — it is the historians’ frame for the peak (1200–1500; AP window 1200–1450), a security regime, not a document. Second: do not merge the two witnesses. Marco Polo was the merchant from Venice (out 1271, home 1295 — 24 years; the prison book of 1298, dictated to Rustichello da Pisa after Curzola); Ibn Battuta was the scholar from Tangier (1325 to c. 1354 — 29 years, about 120,000 km; the Rihla dictated to Ibn Juzayy in Fez). Third: do not reverse or bundle the fan — paper went China → the Islamic lands after Talas 751 → Europe by the 13th century, a 499-year walk; gunpowder and the compass are separate ribs with their own arrivals. Fourth: do not read the catapult account as settled mechanism — de’ Mussi’s corpses over the walls at Caffa are a source’s claim, not a proven channel; rats, fleas and the galleys are the load-bearing parts of the story. Fifth: do not fumble the cascade numbers: plague at Caffa 1346; Europe’s first plague year summer 1347; Messina October 1347; Europe 1347–1351 = 4 years; pandemic window 1346–1353 = 7 years; a quarter to a third of Europe — 25–33% — dead. Six numbers, six claims; mix any two and the essay’s spine collapses.' },
    { kind: 'callout', tone: 'exam', title: 'Where this is examined', text: 'AP World Unit 2 carries this lesson across topics 2.1 (the Silk Roads), 2.2 (the Mongol Empire — the Pax Mongolica and its route security) and 2.5 (cultural consequences of connectivity — the technology-transfer fan and the missionary diasporas). Expect document prompts built on Marco Polo and Ibn Battuta as eyewitness sources, and comparison prompts that price the land routes’ goods, techniques, beliefs and germs in a single ledger — quote the 24 years, the 29 years, the Rihla and the prison book as evidence, not adjectives. The NCERT Themes register carries the travelers in its itinerant-accounts chapter: read their books as data about courts, money and belief, and quote the pace arithmetic. UPSC GS-I sets the movement register: the Pax Mongolica, the westward walk of paper and gunpowder, the Sufi-and-diaspora spread of Islam and the Black Death’s 1346–1353 window are the standard datable spine for any answer on medieval trans-Eurasian exchange.' },
    { kind: 'terms', items: [
      { term: 'Pax Mongolica', def: 'The Mongol peace: the historians’ name for the route security at the centre of the 1200–1500 peak, when one line of Mongol authority from Crimea to China made Italy-to-China through-travel possible — a regime, not a treaty.' },
      { term: 'Marco Polo', def: 'The Venetian merchant (out 1271, home 1295 — 24 years) who served Kublai Khan, was captured after Curzola in 1298, and dictated his Travels in a Genoese prison to Rustichello da Pisa; his paper-money amazement carried China’s invention to European readers.' },
      { term: 'Ibn Battuta', def: 'The Moroccan scholar of Tangier (1325 to c. 1354 — 29 years, about 120,000 km, about 11 km a day) whose journey outdid every contemporary’s in mileage and whose account prices the network’s reach.' },
      { term: 'the Rihla', def: 'Ibn Battuta’s book, dictated in Fez to the scribe Ibn Juzayy at the sultan’s command — the written form of the 29-year journey and one of the medieval world’s richest eyewitness accounts.' },
      { term: 'paper money', def: 'The khan’s mulberry-bark notes — money without metal, accepted across the Mongol world because the state made it acceptable; the invention Marco Polo reported to Europe, centuries before Europe printed its own.' },
      { term: 'Caffa', def: 'The Genoese Black Sea port founded in 1266 — two concentric walls holding 6,000 + 11,000 = 17,000 houses by the 1340s; the western terminus of the route chain and the place the plague boarded for Europe.' },
      { term: 'the Black Death', def: 'The plague pandemic of the 1346–1353 window (seven years) that reached Europe in summer 1347 and ran 1347–1351 (four years), killing a quarter to a third of Europe — 25% to 33%.' },
      { term: 'Messina', def: 'The Sicilian port where the galleys landed in October 1347 — Europe’s doorway into the catastrophe; from Messina the epidemic ran the Mediterranean’s commercial web.' },
      { term: 'Sufi missionary', def: 'A Muslim mystic-preacher whose lodges, preaching and devotional practice carried Islam along the eastern network — into Southeast Asia through the Malacca strait, riding the merchant diasporas.' },
      { term: 'diaspora', def: 'A settled community of traders living among a host population — the institutional carrier of religions in motion: resident, marrying in, building mosques and lodges, making the faith portable across the whole route system.' },
      { term: 'the technology-transfer fan', def: 'This lesson’s image for technique diffusion: one pivot (China), many ribs (paper, gunpowder, the compass, printing), each spreading at its own speed — paper’s walk from Talas 751 to Europe by the 13th century measures 499 years.' },
      { term: 'the traveler-witnesses', def: 'Marco Polo and Ibn Battuta together: the two book-writing journey-makers whose spans — 24 years and 29 years — price the network’s peak, and whose books are the lesson’s primary evidence.' },
    ] },

    { kind: 'formula', name: 'The Polo span', latex: '1295 - 1271 = 24 \\text{ years}', note: 'Marco Polo out 1271, home 1295 — 24 years on the routes; the book followed in 1298, three years after home (1298 - 1295 = 3)' },
    { kind: 'formula', name: 'The Battuta pace', latex: '120{,}000 \\text{ km} \\div 29 \\text{ years} = 4{,}138 \\text{ km/yr} = 11.34 \\text{ km/day}', note: 'about 11 km a day for 29 years — Ibn Battuta’s 120,000 km priced honestly, at 2 decimal places' },
    { kind: 'formula', name: 'The plague years', latex: '1351 - 1347 = 4 \\text{ years}; \\; 1353 - 1346 = 7 \\text{ years}', note: 'Europe 1347–1351 inside the 1346–1353 pandemic window — the European spread ran 4 years, the pandemic 7' },
    { kind: 'formula', name: 'The paper walk', latex: '1250 - 751 = 499 \\text{ years}', note: 'Talas 751 to Europe’s 13th-century midline 1250 — five centuries for a technique to cross one continent' },
    { kind: 'formula', name: 'The Caffa census', latex: '6{,}000 + 11{,}000 = 17{,}000 \\text{ houses}', note: 'the two concentric walls of the 1340s — inner ring plus outer ring at the Genoese port founded in 1266' },
    { kind: 'formula', name: 'The Pax windows', latex: '1500 - 1200 = 300 \\text{ years}; \\; 1450 - 1200 = 250 \\text{ years}', note: 'the land-routes peak (300 years) and the AP comparison window (250 years) framed by the Pax Mongolica' },

    { kind: 'quiz', title: 'Self-check quiz', items: [
      { q: 'The historians’ name for the route security that framed the 1200–1500 peak of the land routes is …', options: ['the Golden Horde truce — a regional armistice confined to the western steppe', 'the caravan charter — a merchant guild’s toll agreement across Persia', 'the steppe passport system — relay licenses alone, with no political frame', 'the Pax Mongolica — the Mongol peace holding one corridor from Crimea to China'], answer: 3, explain: 'The Pax Mongolica is the pinned term: the historians’ frame for the 1200–1500 peak (AP window 1200–1450), when one line of Mongol authority made Italy-to-China through-travel possible. The compact, truce and charter options invent instruments no source pins — no route-city treaty, no steppe-only armistice, no guild toll charter; and the passport option mistakes one administrative tool (relay safe-conducts) for the political peace that made those tools work across the whole chain.' },
      { q: 'The traveler who left Venice in 1271, came home in 1295 after 24 years, and dictated his book in a Genoese prison after Curzola is …', options: ['Ibn Battuta, the Moroccan scholar of the 29-year journey', 'Rustichello da Pisa, the romance writer who took dictation', 'Marco Polo — out 1271, home 1295, the prison book of 1298', 'Ibn Juzayy, the Fez scribe of the Rihla'], answer: 2, explain: 'Marco Polo is the pinned answer: 1295 − 1271 = 24 years on the routes; captured after the battle of Curzola in 1298 — three years after his return — and dictating to Rustichello da Pisa in a Genoese prison. Ibn Battuta is the other witness but Moroccan, later and land-scholar rather than Venetian; Rustichello was the amanuensis, not the traveler; Ibn Juzayy took down Battuta’s Rihla, not Polo’s book; Janibeg besieged Caffa and never wrote a travel book at all.' },
      { q: 'The traveler whose 29 years and about 120,000 km were written up as the Rihla in Fez is …', options: ['Marco Polo, the Venetian of the 24-year span', 'Rustichello da Pisa, the prison amanuensis', 'Zheng He, the admiral of the treasure fleets', 'Ibn Battuta — 1325 to c. 1354, about 11 km a day'], answer: 3, explain: 'Ibn Battuta is the pinned answer: 1354 − 1325 = 29 years, about 120,000 km — 4,138 km a year, 11.34 km a day — with the Rihla dictated to Ibn Juzayy in Fez. Marco Polo’s book came from a Genoese prison, not Fez, and covered 24 years; Rustichello wrote up Polo, not Battuta; Zheng He’s treasure fleets belong to the monsoon lesson (1405–1433) and were naval expeditions, not an overland scholar’s journey; Janibeg is the besieger of the plague story, never a traveler.' },
      { q: 'The Black Sea port founded by Genoa in 1266 — two concentric walls, 17,000 houses by the 1340s, and the place the plague boarded for Europe — is …', options: ['Messina, the Sicilian arrival port of October 1347', 'Caffa — founded 1266, 6,000 inner and 11,000 outer houses', 'Venice, the lagoon republic that raced Genoa at sea', 'Tana, the Venetian trading post of the Black Sea'], answer: 1, explain: 'Caffa is the pinned answer: founded by Genoa in 1266, two concentric walls holding 6,000 houses in the inner ring and 11,000 in the outer — 6,000 + 11,000 = 17,000 — and the port where plague devastated Janibeg’s besieging army before the galleys carried it west. Messina was the arrival port in October 1347, not the boarding place; Venice and Tana are real route-chain names but neither is Genoa’s walled 17,000-house port; Karakorum is the inland steppe capital, nowhere near the sea.' },
      { q: 'The carriers whose lodges and preaching took Islam into Southeast Asia through the Malacca strait were …', options: ['Sufi missionaries riding the merchant diasporas', 'Dominican friars dispatched from Europe', 'Buddhist monks of the Ceylon establishments', 'Berber caravan traders of the western desert'], answer: 0, explain: 'Sufi missionaries are the pinned answer: in the east Islam moved by ship and by Sufi work — lodges and preaching translating the faith into local idiom as the diaspora communities settled Malacca and the islands. The Dominican and Jesuit options name Christian orders — the Jesuits of an oceanic age that postdates this lesson entirely; Ceylon’s monks carried Buddhism, not Islam; and the Berber caravans carried Islam by LAND in the west — real, but the other network, not the eastern, sea-borne, Sufi-led story.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Name the two traveler-witnesses with their journey spans and their books, and give the scribe and setting of each dictation.', solution: [
          'Sol. Two journeys, two books, two scribes — the lesson’s evidence base.',
          'Now, the Venetian: Marco Polo, out 1271 and home 1295 — 1295 − 1271 = 24 years — whose Travels were dictated in 1298 in a Genoese prison to the writer Rustichello da Pisa.',
          'Then, the Moroccan: Ibn Battuta, out 1325 and home c. 1354 — 29 years and about 120,000 km — whose Rihla was dictated in Fez to the scribe Ibn Juzayy.',
          'So, the pairing to memorise: Polo with Rustichello and the prison; Battuta with Ibn Juzayy and Fez.',
          'Hence the evidence base in one line: two spans (24 and 29), two books, two scribes — the network’s peak priced and narrated.',
        ], answer: 'Marco Polo 1271–1295 (24 years), the 1298 book to Rustichello da Pisa in a Genoese prison; Ibn Battuta 1325–c. 1354 (29 years, 120,000 km), the Rihla to Ibn Juzayy in Fez' },
        { q: 'Name the four techniques of the technology-transfer fan, and the battle that set paper’s walk westward — with the walk’s length.', solution: [
          'Sol. One pivot, four ribs, one starting battle.',
          'Now, the ribs: paper, gunpowder, the magnetic compass and printing — mature techniques of China fanning west along the routes.',
          'Then, the battle: Talas, 751 — after it, paper-making entered the Islamic lands and began the walk toward Europe.',
          'So, the speed split: paper’s walk measured 499 years (1250 − 751 = 499) to Europe’s 13th-century midline; gunpowder and the compass arrived in Europe by the 13th century.',
          'Hence the fan in one line: China the pivot; paper, gunpowder, compass, printing the ribs; Talas 751 the first station of the 499-year paper walk.',
        ], answer: 'paper, gunpowder, the compass, printing; Talas 751 began the paper walk — 1250 − 751 = 499 years to Europe' },
      ] },
      { level: 'L2', questions: [
        { q: 'Compute Marco Polo’s journey span from the pinned dates (out 1271, home 1295), then give the year of the prison book, the interval between return and dictation, and the battle that put him in the prison.', solution: [
          'Sol. Both dates are CE, so plain subtraction holds.',
          'Now, the span: 1295 − 1271 = 24 years from departure to return.',
          'Then, the book: 1298 — captured after the battle of Curzola against the Genoese — and 1298 − 1295 = 3 years after coming home.',
          'So, the setting: a Genoese prison, where the Travels were dictated to Rustichello da Pisa — the paper-money passage among them.',
          'Hence 24 years of journey, then 3 years of accident, then the book — the network’s peak priced by one captive.',
        ], answer: '1295 − 1271 = 24 years; the book 1298 = 3 years after home, after Curzola, in a Genoese prison' },
        { q: 'Compute the paper walk from Talas (751) to Europe’s 13th-century midline (1250), and name the two relay stages the technique passed through.', solution: [
          'Sol. One subtraction, then the relay geography.',
          'Now, the arithmetic: 1250 − 751 = 499 years — roughly five centuries for one technique to cross one continent.',
          'Then, the stages: China to the Islamic lands after Talas 751 (Samarkand’s papermakers, then Baghdad’s mills), then the Islamic lands to Europe by the 13th century.',
          'So, the pace comparison: gunpowder reached Europe by the 13th century and the compass with it — the later ribs of the fan moved faster than paper’s 499-year walk.',
          'Hence 499 years and two relays: China → the Islamic lands → Europe — the fan’s oldest, slowest rib.',
        ], answer: '1250 − 751 = 499 years; China → the Islamic lands (after Talas 751) → Europe by the 13th century' },
        { q: 'Give the two windows that frame the peak — the 1200–1500 land-routes peak and the AP comparison window 1200–1450 — and compute each length in years.', solution: [
          'Sol. Two frames, two subtractions.',
          'Now, the lesson’s frame: 1500 − 1200 = 300 years — the full peak of the land routes.',
          'Then, the exam frame: 1450 − 1200 = 250 years — the AP Unit 2 comparison window.',
          'So, the reading: the Pax Mongolica sits at the centre of both, and every dated fact in this lesson — 1266, 1343, 1346, 1347, 1351, 1353 — falls inside the wide frame.',
          'Hence 300 and 250: the wide window for the historian, the narrower one for the examination hall.',
        ], answer: '1500 − 1200 = 300 years (the peak); 1450 − 1200 = 250 years (the AP window)' },
      ] },
      { level: 'L3', questions: [
        { q: 'Ibn Battuta covered about 120,000 km in 29 years. Compute the kilometres per year, then the kilometres per day to 2 decimal places, and state the honest rounding the lesson uses.', solution: [
          'Sol. Two divisions: years first, then days.',
          'Now, the year pace: 120,000 km ÷ 29 years = 4,138 km a year (4,137.9 before rounding).',
          'Then, the day pace: 120,000 km ÷ (29 × 365) days = 11.34 km a day to 2 decimal places (11.3377 exact).',
          'So, the honest form: the lesson reports about 11 km a day — nearly three decades of daily motion by camel, boat, horse and foot.',
          'Hence the pace ledger: 120,000 km ÷ 29 years = 4,138 km/yr = 11.34 km/day, stated as about 11 km a day.',
        ], answer: '120,000 ÷ 29 = 4,138 km/yr; 11.34 km/day (2 dp) — about 11 km a day', figures: [
          { caption: 'The Ibn Battuta pace chart for the solution: 120,000 km ÷ 29 years = 4,138 km/yr, ÷ 365 days = 11.34 km/day — about 11 km a day for 29 years.', svg: wh4CF6() },
        ] },
        { q: 'Draw the Marco Polo journey ladder in numbers — out 1271, home 1295, book 1298. Compute both segments and say what the second segment bought.', solution: [
          'Sol. A three-date ladder, two subtractions.',
          'Now, the journey segment: 1295 − 1271 = 24 years on the routes — Venice out, Kublai Khan’s service, Venice home.',
          'Then, the book segment: 1298 − 1295 = 3 years between homecoming and dictation.',
          'So, what the second segment bought: Curzola 1298, capture, and a Genoese prison — where the Travels were dictated to Rustichello da Pisa; the journey’s value to history was minted in the 3-year segment, not only the 24-year one.',
          'Hence the ladder: 24 years of travel plus 3 years of accident — and the book that moved paper money to Europe.',
        ], answer: '1295 − 1271 = 24 years; 1298 − 1295 = 3 years; Curzola 1298 → the prison book dictated to Rustichello da Pisa', figures: [
          { caption: 'The Marco Polo journey ladder for the solution: 1271 out, 1295 home — 24 years — then 1298, three years on, the prison book after Curzola.', svg: wh4CF5() },
        ] },
        { q: 'Reconstruct Caffa’s housing census of the 1340s: give the two wall rings, the two counts, the total, and the founding year of the port.', solution: [
          'Sol. Two rings, two counts, one total.',
          'Now, the rings: by the 1340s Caffa kept two concentric walls — an inner ring and an outer ring, both Genoese work around the port founded in 1266.',
          'Then, the counts: 6,000 houses inside the inner wall, 11,000 inside the outer.',
          'So, the total: 6,000 + 11,000 = 17,000 houses at the western terminus of the route chain.',
          'Hence the census: 6,000 + 11,000 = 17,000 houses, a port founded by Genoa in 1266 — the city whose siege would seed the plague cascade.',
        ], answer: '6,000 inner + 11,000 outer = 17,000 houses; founded by Genoa in 1266', figures: [
          { caption: 'The Caffa house census for the solution: the outer wall’s 11,000 houses around the inner wall’s 6,000 — 6,000 + 11,000 = 17,000 houses at the port founded 1266.', svg: wh4CSvg(760, 250, 'The Caffa house census diagram: an outer wall ring holding 11,000 houses drawn around an inner wall ring holding 6,000 houses, totalling 17,000 houses at the Genoese port founded in 1266', [
            wh4CRect(60, 55, 640, 140, c43.panel2, c43.orange, 2, 10),
            wh4CTxt(80, 82, 'the outer wall: 11,000 houses', 12, c43.orange, 'start', '700'),
            wh4CRect(140, 96, 480, 84, c43.white, c43.ink, 2, 8),
            wh4CTxt(160, 122, 'the inner wall: 6,000 houses', 12, c43.ink, 'start', '700'),
            wh4CTxt(380, 158, '6,000 + 11,000 = 17,000 houses', 12.5, c43.ink, 'middle', '700'),
            wh4CTxt(380, 226, 'Caffa, founded by Genoa in 1266 — the census of the 1340s', 12, c43.tealInk),
          ].join('')) },
        ] },
      ] },
      { level: 'L4', questions: [
        { q: 'Order the plague cascade from the pinned dates — 1266, 1343, February 1344, 1345, 1346, summer 1347, October 1347, 1351, 1353 — and compute the two lengths the lesson pins: the European spread and the pandemic window.', solution: [
          'Sol. Sort first, then subtract.',
          'Now, the order: Caffa founded 1266 → Janibeg’s first siege 1343, lifted February 1344 after an Italian relief force killed about 15,000 Mongol troops → renewed 1345 → plague devastates the besiegers by 1346 → Europe’s first plague year summer 1347 → the galleys reach Messina October 1347 → the European spread ends 1351 → the pandemic window closes 1353.',
          'Then, the European spread: 1351 − 1347 = 4 years.',
          'So, the pandemic window: 1353 − 1346 = 7 years — first onset to last outbreak.',
          'Hence the cascade in one line: 1266, 1343–1345, 1346, 1347, 1351, 1353 — with 4 years of European spread inside a 7-year pandemic.',
        ], answer: '1266 → 1343 → February 1344 → 1345 → 1346 → summer 1347 → Messina October 1347 → 1351 → 1353; 1351 − 1347 = 4; 1353 − 1346 = 7' },
        { q: 'State the de’ Mussi claim about the siege of Caffa, the relief-force arithmetic of the first siege, and the mechanisms historians accept besides the catapult.', solution: [
          'Sol. A source, a number, and the settled mechanics.',
          'Now, the source: the notary de’ Mussi’s account has the dying Tartars catapulting their plague dead over the walls into Caffa — infecting what they could no longer take.',
          'Then, the arithmetic: the first siege of 1343 was lifted in February 1344 after an Italian relief force killed about 15,000 Mongol troops; Janibeg renewed the siege in 1345, and plague devastated his army within about a year.',
          'So, the accepted mechanisms: whether or not the cadaver catapult worked as written, rats and fleas and the port’s own crowded traffic moved the disease — and the Genoese galleys moved it out, stepwise, toward Europe.',
          'Hence the honest line: the catapult is a source’s claim; the galleys are the settled carrier — the network, not the engine of war, did the shipping.',
        ], answer: 'de’ Mussi: plague dead catapulted over the walls; first siege 1343 lifted February 1344 (about 15,000 Mongol dead), renewed 1345, plague within about a year; accepted carriers: rats, fleas, galleys' },
        { q: 'State the European death share of the Black Death as the lesson pins it — as a range in percentages and in fractions — and connect it to the 1347–1351 spread length.', solution: [
          'Sol. One range, two forms, one connection.',
          'Now, the range: a quarter to a third of Europe died — 25% to 33% in percentages, one-quarter to one-third in fractions.',
          'Then, the timing: those deaths fell inside the European spread of 1347–1351 — 1351 − 1347 = 4 years of successive waves from Messina outward.',
          'So, the scale check: 25–33% of a continent in 4 years is why the pandemic window of 1346–1353 (seven years) frames the darkest entry in every route ledger.',
          'Hence the pinned pair: 25–33% dead, and 1347–1351 — four years in which a quarter to a third of Europe died.',
        ], answer: 'a quarter to a third of Europe — 25% to 33% — died inside the 4 years 1347–1351' },
      ] },
      { level: 'L5', questions: [
        { q: 'Argue the claim that the witnesses mattered more than the goods. Use both books — their dates, places and one transfer each made possible.', solution: [
          'Sol. The claim: goods were counted; only witnesses were READ — and books moved ideas further than bales moved cloth.',
          'Now, Polo: home 1295, captured at Curzola 1298, dictating to Rustichello da Pisa in a Genoese prison — and the paper-money amazement carried China’s invention to European readers, an idea transfer no cargo manifest could make.',
          'Then, Battuta: the Rihla dictated in Fez to Ibn Juzayy — 29 years and about 120,000 km turned into the medieval world’s widest eyewitness account, evidence for courts, coasts and customs from India to Mali.',
          'So, the mechanism: goods deplete — silk is consumed and coin spent; a book compounds — each reader carries the witness further than any caravan could.',
          'Hence the verdict stands: 24 years plus a prison, 29 years plus a scribe — the route network’s permanent exports were the two books.',
        ], answer: 'goods were counted, witnesses were read: Polo 24 years → the prison book of 1298 (paper money to Europe); Battuta 29 years → the Rihla in Fez' },
        { q: 'The lesson calls the network “a mover of everything”. Test the claim for each of its four cargoes — objects, techniques, beliefs, germs — with one pinned example each.', solution: [
          'Sol. Four cargoes, four pinned exhibits.',
          'Now, objects: silk and the khan’s paper money — the mulberry-bark notes Marco Polo marvelled at ran the whole Mongol economy.',
          'Then, techniques: the technology-transfer fan — paper after Talas 751 (a 499-year walk), gunpowder and the compass in Europe by the 13th century.',
          'Then, beliefs: Islam riding both networks — Berber caravans in the west, ship and Sufi missionaries in the east, into Southeast Asia through the Malacca strait.',
          'So, germs: the plague cascade — Caffa 1346, the stepwise galleys, Messina October 1347, Europe 1347–1351, a quarter to a third of Europe dead.',
          'Hence the claim tested and true: one corridor, four cargoes — and the fourth needed no merchant at all.',
        ], answer: 'objects: silk and paper money; techniques: paper (499-year walk), gunpowder, the compass; beliefs: Islam by caravan and ship with Sufi diasporas; germs: Caffa 1346 → Messina October 1347 → 1347–1351, 25–33%' },
      ] },
      { level: 'L6', questions: [
        { q: 'Assessment essay: “The Pax Mongolica made both the peak and the plague possible.” Argue for and against, using the route chain, the two journeys and the cascade.', solution: [
          'Sol. Frame the thesis: ONE unification, TWO consequences.',
          'Now, for the thesis: the same corridor that let a Venetian plan a 24-year round trip and a Moroccan a 29-year, 120,000 km circuit gave a pathogen a stepwise ferry — Caffa 1346, the galleys, Messina October 1347, Europe 1347–1351; the Pax’s relay discipline served the bacillus exactly as it served the silk.',
          'Then, against, honestly: plague predated the Pax’s end and the Mediterranean shipping that did the final European leg was older than the Mongol peace — unification accelerated the cargo but did not create the germ.',
          'So, the weighing: acceleration versus creation — the network determined the speed and shape of the cascade (stepwise ports, 4 years of spread, 25–33% dead), not the existence of the disease.',
          'Hence the verdict: the thesis holds in its careful form — the Pax priced the peak and discounted the plague’s transit time; a quarter to a third of Europe paid the fare.',
        ], answer: 'one corridor, two prices: the Pax made the 24- and 29-year journeys AND sped the plague (Caffa 1346 → Messina October 1347 → 4 years, 25–33%); it accelerated, it did not create' },
        { q: 'The lesson’s five-number ledger: 24, 29, 499, 4, 7. For each number, give the subtraction that produces it and the claim it underwrites; then rank the three the ledger can never drop.', solution: [
          'Sol. Five integers, five subtractions, one argument.',
          'Now: 24 = 1295 − 1271 — the Polo span, proof a merchant could plan a quarter-century round trip; 29 = 1354 − 1325 — the Battuta span, 120,000 km at about 11 km a day.',
          'Then: 499 = 1250 − 751 — the paper walk, proof techniques diffused on the slow clock; 4 = 1351 − 1347 — the European spread; 7 = 1353 − 1346 — the pandemic window.',
          'So, the ranking: 24 first — it prices the peak’s promise; 7 second — it prices the peak’s price; 29 third — it prices the network’s reach; 499 and 4 refine the story the first three tell.',
          'Hence the ledger defended: five subtractions, all checkable at sight — the peak, the witnesses, the fan and the plague in one row of integers.',
        ], answer: '24 = 1295 − 1271; 29 = 1354 − 1325; 499 = 1250 − 751; 4 = 1351 − 1347; 7 = 1353 − 1346 — rank 24, 7, 29' },
      ] },
    ] },
  ],
}
