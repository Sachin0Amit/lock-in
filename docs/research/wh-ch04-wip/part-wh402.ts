import type { Lesson } from '../../../src/data/library/types'

const c42 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f42 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const wh4BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const wh4BTxt = (x: number, y: number, s: string, size = 13, color = c42.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f42}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const wh4BLine = (x1: number, y1: number, x2: number, y2: number, color = c42.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const wh4BBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const wh4BRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
const wh4BDot = (x: number, y: number, color = c42.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const wh4BArrow = (x1: number, y1: number, x2: number, y2: number, color = c42.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}

/* wh4B figure functions — body figures F1..F4, solution figures F5..F7 */

const wh4BF1 = (): string => {
  const k = 380 / 544
  const b: string[] = []
  b.push(wh4BTxt(320, 34, 'One camel, two loads', 13.5, c42.ink))
  b.push(wh4BTxt(320, 56, 'the load sets the price of every cargo on the sand roads', 11.5, c42.tealInk))
  b.push(wh4BBox(80, 106, Math.round(181 * k), 40, c42.teal, c42.tealInk, 6))
  b.push(wh4BTxt(145, 130, '181 kg', 12, c42.white))
  b.push(wh4BTxt(214, 130, 'deep desert: 400 lb = 181 kg', 12, c42.ink, 'start'))
  b.push(wh4BBox(80, 166, 380, 40, c42.amber, c42.orange, 6))
  b.push(wh4BTxt(270, 190, 'short haul: 1,200 lb = 544 kg', 12.5, c42.white))
  b.push(wh4BLine(206, 148, 206, 166, c42.sep, 1.4, '5 5'))
  b.push(wh4BLine(460, 206, 460, 224, c42.sep, 1.4, '5 5'))
  b.push(wh4BLine(80, 224, 460, 224, c42.ink, 2.4))
  b.push(wh4BLine(80, 224, 80, 230, c42.ink, 1.4))
  b.push(wh4BLine(206, 224, 206, 230, c42.ink, 1.4))
  b.push(wh4BLine(460, 224, 460, 230, c42.ink, 1.4))
  b.push(wh4BTxt(80, 246, '0', 11, c42.ink))
  b.push(wh4BTxt(206, 246, '181 kg', 11, c42.ink))
  b.push(wh4BTxt(460, 246, '544 kg', 11, c42.ink))
  b.push(wh4BTxt(536, 148, '544 ÷ 181 ≈ 3', 12.5, c42.orange, 'start'))
  b.push(wh4BTxt(536, 168, 'the 3x ratio', 12, c42.orange, 'start'))
  b.push(wh4BTxt(320, 274, 'the camel closes the water budget; the load prices the cargo', 12, c42.amber))
  return wh4BSvg(640, 288, 'camel-load diagram drawn true to scale: the deep desert load of 400 lb equal to 181 kg beside the short haul load of 1,200 lb equal to 544 kg, a 3x ratio', b)
}

const wh4BF2 = (): string => {
  const b: string[] = []
  b.push(`<polyline points="60,52 120,40 180,54 240,38 300,52 360,40 420,54 480,38 540,52 590,42" fill="none" stroke="${c42.tealInk}" stroke-width="2.4" stroke-linecap="round"/>`)
  b.push(wh4BTxt(110, 30, 'the Atlas mountains', 11.5, c42.tealInk, 'start'))
  b.push(wh4BRect(20, 60, 600, 190, c42.panel, c42.sep, 2))
  b.push(wh4BTxt(160, 220, 'the deep Sahara', 12, c42.amber))
  b.push(wh4BTxt(160, 238, 'no wells, no wind, no exit', 12, c42.amber))
  b.push(wh4BRect(20, 250, 600, 66, c42.faint, c42.tealInk, 2))
  b.push(wh4BTxt(250, 286, 'the Sahel — the green southern shore', 12, c42.tealInk))
  b.push(`<polyline points="60,300 200,292 320,300 440,294 560,302" fill="none" stroke="${c42.teal}" stroke-width="3" stroke-linecap="round"/>`)
  b.push(wh4BTxt(560, 322, 'the Niger', 11, c42.teal, 'end'))
  b.push(wh4BDot(280, 94, c42.ink, 5))
  b.push(wh4BTxt(280, 84, 'Sijilmasa — the northern gate', 12, c42.ink))
  b.push(wh4BDot(400, 180, c42.amber, 5))
  b.push(wh4BTxt(410, 166, 'Taghaza — the salt town', 12, c42.amber, 'start'))
  b.push(wh4BDot(200, 300, c42.amber, 5))
  b.push(wh4BTxt(200, 324, 'Walata', 11.5, c42.ink))
  b.push(wh4BDot(420, 292, c42.amber, 5))
  b.push(wh4BTxt(420, 316, 'Timbuktu', 12.5, c42.ink))
  b.push(wh4BArrow(284, 100, 396, 172, c42.amber, 2.4))
  b.push(wh4BTxt(300, 140, 'leg 1', 11.5, c42.orange, 'start'))
  b.push(wh4BArrow(392, 186, 188, 294, c42.amber, 2.4))
  b.push(wh4BTxt(300, 264, 'leg 2', 11.5, c42.orange, 'middle'))
  b.push(wh4BArrow(406, 186, 420, 286, c42.orange, 2.4))
  b.push(wh4BTxt(446, 240, 'leg 3', 11.5, c42.orange, 'middle'))
  b.push(wh4BBox(452, 70, 168, 58, c42.paper, c42.ink))
  b.push(wh4BArrow(460, 84, 460, 104, c42.tealInk, 2.2))
  b.push(wh4BTxt(468, 98, 'salt south', 11.5, c42.tealInk, 'start'))
  b.push(wh4BArrow(460, 122, 460, 102, c42.amber, 2.2))
  b.push(wh4BTxt(468, 118, 'gold north', 11.5, c42.amber, 'start'))
  b.push(wh4BTxt(536, 148, 'Islam rides along', 11, c42.tealInk, 'middle'))
  b.push(wh4BLine(280, 350, 420, 350, c42.ink, 2))
  b.push(wh4BDot(280, 350, c42.ink, 3))
  b.push(wh4BDot(420, 350, c42.ink, 3))
  b.push(wh4BTxt(350, 340, 'about 2,400 km', 12, c42.ink))
  b.push(wh4BTxt(320, 372, '70–90 days = 26.7–34.3 km per day', 11.5, c42.tealInk))
  return wh4BSvg(640, 386, 'western-route caravan map: from Sijilmasa south of the Atlas mountains through the salt mines of Taghaza to Walata and Timbuktu in the Sahel, about 2,400 km in 70 to 90 days, salt south and gold north', b)
}

const wh4BF3 = (): string => {
  const b: string[] = []
  b.push(wh4BBox(50, 26, 250, 56, c42.paper, c42.tealInk))
  b.push(wh4BTxt(175, 48, 'The north: Sijilmasa and the Maghrib', 12, c42.tealInk))
  b.push(wh4BTxt(175, 66, 'sends salt — and northern goods — south', 11.5, c42.ink))
  b.push(wh4BBox(340, 26, 250, 56, c42.paper, c42.amber))
  b.push(wh4BTxt(465, 48, 'The south: the Sahel and Mali', 12, c42.amber))
  b.push(wh4BTxt(465, 66, 'sends gold and ivory north', 11.5, c42.ink))
  b.push(wh4BArrow(220, 86, 258, 134, c42.tealInk, 2.4))
  b.push(wh4BTxt(212, 112, 'salt south', 11.5, c42.tealInk, 'end'))
  b.push(wh4BArrow(420, 134, 458, 86, c42.amber, 2.4))
  b.push(wh4BTxt(428, 112, 'gold north', 11.5, c42.amber, 'start'))
  b.push(`<circle cx="320" cy="196" r="66" fill="${c42.panel}" stroke="${c42.ink}" stroke-width="2.5"/>`)
  b.push(wh4BTxt(320, 190, 'the exchange', 12.5, c42.ink))
  b.push(wh4BTxt(320, 208, 'fairs of the Sahel', 11.5, c42.tealInk))
  b.push(wh4BBox(40, 176, 152, 40, c42.panel, c42.ink))
  b.push(wh4BTxt(116, 192, 'Sijilmasa', 12, c42.ink))
  b.push(wh4BTxt(116, 208, 'the northern gate', 11, c42.tealInk))
  b.push(wh4BBox(448, 176, 152, 40, c42.panel, c42.ink))
  b.push(wh4BTxt(524, 192, 'Timbuktu', 12, c42.ink))
  b.push(wh4BTxt(524, 208, 'the southern gate', 11, c42.tealInk))
  b.push(wh4BArrow(196, 196, 250, 196, c42.ink, 2))
  b.push(wh4BArrow(390, 196, 444, 196, c42.ink, 2))
  b.push(wh4BTxt(320, 292, 'Islam arrives with the caravans — faith travels the same sand roads', 12.5, c42.amber))
  b.push(wh4BTxt(320, 312, 'two gates, one duality: the fairs settle what salt is worth in gold', 11.5, c42.tealInk))
  return wh4BSvg(640, 330, 'salt-gold duality crossing: salt moves south from the Maghrib, gold and ivory move north from the Sahel, the exchange fairs settle the balance, Sijilmasa and Timbuktu stand as the two gates, and Islam rides along', b)
}

const wh4BF4 = (): string => {
  const fx = (yr: number): number => 80 + (yr - 1324) * 9.4
  const b: string[] = []
  b.push(wh4BTxt(320, 20, 'The broadcast ladder: hajj to atlas', 13, c42.ink))
  b.push(wh4BBox(40, 58, 190, 78, c42.panel, c42.amber))
  b.push(wh4BTxt(135, 78, '1324 — the hajj', 12.5, c42.amber))
  b.push(wh4BTxt(135, 96, 'reported 60,000 subjects', 11, c42.ink))
  b.push(wh4BTxt(135, 112, '80–100 gold camels', 11, c42.ink))
  b.push(wh4BTxt(135, 128, 'reported, not census', 11, c42.tealInk))
  b.push(wh4BLine(135, 136, fx(1324), 206, c42.tealInk, 1.4))
  b.push(wh4BBox(240, 96, 200, 62, c42.paper, c42.red))
  b.push(wh4BTxt(340, 116, 'Cairo, on the way', 12, c42.red))
  b.push(wh4BTxt(340, 132, 'gold depressed', 11, c42.ink))
  b.push(wh4BTxt(340, 148, 'about a decade (10–12)', 11, c42.ink))
  b.push(wh4BLine(340, 158, 320, 206, c42.tealInk, 1.4))
  b.push(wh4BBox(400, 38, 220, 78, c42.panel, c42.ink))
  b.push(wh4BTxt(510, 58, '1375 — the Catalan Atlas', 12.5, c42.ink))
  b.push(wh4BTxt(510, 76, 'six leaves, ~10 feet wide', 11, c42.ink))
  b.push(wh4BTxt(510, 92, 'Musa enthroned, gold nugget', 11, c42.ink))
  b.push(wh4BTxt(510, 108, '51 years after the hajj', 11, c42.tealInk))
  b.push(wh4BLine(510, 116, fx(1375), 206, c42.tealInk, 1.4))
  b.push(wh4BLine(60, 210, 590, 210, c42.ink, 2.4))
  b.push(wh4BLine(fx(1324), 210, fx(1324), 216, c42.ink, 1.6))
  b.push(wh4BLine(fx(1375), 210, fx(1375), 216, c42.ink, 1.6))
  b.push(wh4BTxt(fx(1324), 232, '1324', 12.5, c42.ink))
  b.push(wh4BTxt(fx(1375), 232, '1375', 12.5, c42.ink))
  b.push(wh4BLine(fx(1324), 252, fx(1375), 252, c42.amber, 1.8))
  b.push(wh4BDot(fx(1324), 252, c42.amber, 3))
  b.push(wh4BDot(fx(1375), 252, c42.amber, 3))
  b.push(wh4BTxt(320, 276, '1375 − 1324 = 51 years from hajj to map', 12.5, c42.amber))
  return wh4BSvg(640, 290, 'hajj-to-Catalan ladder: the 1324 hajj with a reported 60,000 subjects and 80 to 100 gold camels, the Cairo gold depression of about a decade, and the Catalan Atlas of 1375, 51 years later', b)
}

const wh4BF5 = (): string => {
  const k = 400 / 34.29
  const b: string[] = []
  b.push(wh4BTxt(320, 28, 'The pace bracket: 2,400 km in 70–90 days', 13, c42.ink))
  b.push(wh4BTxt(150, 85, '90 days', 12, c42.ink, 'end'))
  b.push(wh4BBox(160, 66, Math.round(26.67 * k), 30, c42.teal, c42.tealInk, 6))
  b.push(wh4BTxt(315, 85, '26.67 km/day', 12, c42.white))
  b.push(wh4BTxt(150, 139, '80 days', 12, c42.ink, 'end'))
  b.push(wh4BBox(160, 120, Math.round(30.0 * k), 30, c42.amber, c42.orange, 6))
  b.push(wh4BTxt(335, 139, '30.0 km/day', 12, c42.white))
  b.push(wh4BTxt(150, 193, '70 days', 12, c42.ink, 'end'))
  b.push(wh4BBox(160, 174, Math.round(34.29 * k), 30, c42.mid, c42.ink, 6))
  b.push(wh4BTxt(360, 193, '34.29 km/day', 12, c42.white))
  b.push(wh4BTxt(320, 236, 'the pace bracket 26.7–34.3 km/day', 12.5, c42.amber))
  b.push(wh4BTxt(320, 256, '2,400 ÷ 90, 80 and 70 — computed three ways, drawn to scale', 11.5, c42.tealInk))
  return wh4BSvg(640, 270, 'pace bracket chart: 2,400 km over 90, 80 and 70 days gives 26.67, 30.0 and 34.29 km per day, drawn to scale as three bars', b)
}

const wh4BF6 = (): string => {
  const x = (yr: number): number => 70 + yr * 35.7
  const b: string[] = []
  b.push(wh4BTxt(320, 28, 'The gold-depression band in Cairo', 13, c42.ink))
  b.push(wh4BBox(x(10), 110, x(12) - x(10), 40, c42.sep, c42.orange, 4))
  b.push(wh4BTxt(x(11), 96, 'reported band 10–12 years', 12, c42.orange))
  b.push(wh4BDot(x(0), 150, c42.red, 5))
  b.push(wh4BTxt(150, 132, 'Musa’s gifts, 1324', 11.5, c42.red, 'start'))
  b.push(wh4BLine(150, 136, x(0) + 6, 148, c42.red, 1.2))
  b.push(wh4BLine(70, 150, 570, 150, c42.ink, 2.4))
  for (const t of [0, 5, 10, 12, 14]) {
    b.push(wh4BLine(x(t), 150, x(t), 156, c42.ink, 1.4))
    b.push(wh4BTxt(x(t), 172, String(t), 11.5, c42.ink))
  }
  b.push(wh4BTxt(320, 196, 'width 12 − 10 = 2 years · midpoint (10 + 12) ÷ 2 = 11', 12, c42.ink))
  b.push(wh4BTxt(320, 220, 'honestly stated: about a decade', 12.5, c42.amber))
  return wh4BSvg(640, 236, 'gold-depression band chart: Cairo gold value depressed after the 1324 gifts, the reported band 10 to 12 years shaded, width 2, midpoint 11, about a decade', b)
}

const wh4BF7 = (): string => {
  const k = 420 / 544
  const b: string[] = []
  b.push(wh4BTxt(320, 28, 'The camel-load budget: pounds to kilograms', 13, c42.ink))
  b.push(wh4BTxt(80, 84, '400 lb', 12, c42.ink, 'end'))
  b.push(wh4BBox(90, 60, Math.round(181 * k), 40, c42.teal, c42.tealInk, 6))
  b.push(wh4BTxt(160, 84, '181 kg', 12, c42.white))
  b.push(wh4BTxt(160, 112, '400 × 0.4536 ≈ 181 kg', 11, c42.tealInk))
  b.push(wh4BTxt(80, 154, '1,200 lb', 12, c42.ink, 'end'))
  b.push(wh4BBox(90, 130, 420, 40, c42.amber, c42.orange, 6))
  b.push(wh4BTxt(300, 154, '544 kg', 12.5, c42.white))
  b.push(wh4BTxt(300, 190, '1,200 × 0.4536 ≈ 544 kg', 11, c42.orange))
  b.push(wh4BLine(230, 104, 230, 126, c42.sep, 1.4, '5 5'))
  b.push(wh4BLine(510, 162, 510, 208, c42.sep, 1.4, '5 5'))
  b.push(wh4BLine(230, 208, 510, 208, c42.amber, 2))
  b.push(wh4BDot(230, 208, c42.amber, 3))
  b.push(wh4BDot(510, 208, c42.amber, 3))
  b.push(wh4BTxt(370, 228, '544 ÷ 181 ≈ 3 — the 3x ratio', 12.5, c42.amber))
  b.push(wh4BTxt(370, 248, 'dense value only: salt, gold, ivory — the loads that price the trade', 11.5, c42.tealInk))
  return wh4BSvg(640, 262, 'camel-load budget chart drawn to scale: 400 lb converts to about 181 kg and 1,200 lb to about 544 kg, a 3x ratio, salt gold and ivory the cargo that paid', b)
}

export const lessonWh402: Lesson = {
  id: 'wh-trans-saharan-caravans',
  number: '4.2',
  title: 'The Trans-Saharan Caravans',
  concepts: [
    'the sand roads',
    'the camel saddle',
    'Taghaza salt',
    'Sijilmasa',
    'Timbuktu',
    'the Sahel',
    'gold-salt duality',
    'Mansa Musa',
    'the 1324 hajj',
    'the Catalan Atlas',
    'Mali',
  ],
  objectives: [
    'Explain why the camel — its water economy and its 181 kg deep-desert load — made the Sahara crossable when nothing else was',
    'Read the western route’s legs: Sijilmasa south of the Atlas, the salt stop at Taghaza, arrival in the Sahel at Walata or Timbuktu, 2,400 km in 70–90 days',
    'Price a camel load: 400 lb = 181 kg in the deep desert against 1,200 lb = 544 kg on short hauls, and what the 3x ratio did to cargo choice',
    'Narrate Mansa Musa’s 1324 hajj — the reported 60,000 subjects and 80–100 gold camels — and the Cairo gold depression of about a decade',
    'Place the Catalan Atlas of 1375 in the evidence chain: a royal commission, six leaves about 10 feet wide, and Mansa Musa enthroned with a gold nugget 51 years after the hajj',
    'Do the pace arithmetic of the sand roads: 2,400 km ÷ 90, 80 and 70 days = 26.67, 30.0 and 34.29 km/day',
  ],
  prerequisites: ['wh-indian-ocean-world'],
  sources: ['wh-web-sahara', 'wh-ncert-canon', 'wh-survey-ground'],
  blocks: [
    { kind: 'heading', text: 'The ocean that has no wind' },
    { kind: 'para', text: 'Every other network in this chapter keeps a calendar. The Indian Ocean routes ride the monsoon, which reverses twice a year with the regularity of a clock: sail in the right season and the wind carries you to India, miss the season and you sit in port for months. The Mediterranean has its sailing season; the Southeast Asian seas have theirs; even the caravan routes of Central Asia thread oases a merchant can plan around. The Sahara has none of this. It is an ocean of sand nearly the width of a continent, and its weather is not wind you can harness but heat that can kill in a day. There is no timetable because there is no current: nothing moves across the deep desert unless the traveller brings the motive power, the food and — above all — the water along. That single fact, not gold and not even salt, is the starting point of this lesson. The Sahara was crossable only for the animal and the system that could close a water budget across the most hostile latitudes on earth, and everything else in the story — the salt, the gold, the famous king — flows from that constraint.' },
    { kind: 'para', text: 'Crossing that ocean was the work of one animal. The camel is built for the desert’s single non-negotiable: a water budget that has to balance. Its hump stores energy as fat rather than as heat-trapping insulation; its nostrils recycle the moisture of every exhale; its body temperature is allowed to swing across a wide range before the animal begins to sweat, so it spends water slowly and deliberately. A camel can drink enormously when water appears and then go for days without. Pack that physiology onto legs and you get the era’s only long-haul vehicle for the deep desert: a single animal that could carry a heavy load of dense cargo, day after day, on a road with no wells, no wind and no exit. Nothing else on two legs or four could do it — which is why the sand roads follow the camel’s limits and not the merchant’s wishes, and why the camel saddle, the rig that turned the beast into a freight platform, is among the most consequential pieces of equipment in pre-modern history.' },
    { kind: 'para', text: 'Those limits, drawn across the map, became the era’s third great network. The sea roads of the Indian Ocean and the caravan roads of Central Asia each got their own lesson; this one belongs to the sand roads — the trans-Saharan caravan routes that tied the Mediterranean world and the Maghrib to the green southern shore of the desert, the belt called the Sahel. The traffic had a famous duality: salt moved south, gold moved north, and with the caravans travelled ideas, above all Islam, carried by Berber traders whose faith crossed the desert along with the cargo. The network’s wealth was real: the Sahel’s goldfields fed the mints of the Mediterranean, and the desert’s salt fed the diets of the savannah. What made the whole thing work was dense value. Water is expensive on the sand roads, so only goods worth more than the cost of carrying them crossed at all — and that pricing rule decides everything you are about to read.' },
    { kind: 'para', text: 'The lesson’s arithmetic spine is small enough to memorise. The western route ran about 2,400 km from Sijilmasa, south of the Atlas mountains, to Timbuktu on the Sahel, taking 70 to 90 days — so a caravan moved at 26.67 km per day on the slowest schedule, 30.0 at 80 days, and 34.29 at the fastest. The camel that made it possible carried around 400 lb (181 kg) across the deep desert and up to 1,200 lb (544 kg) on shorter hauls — a 3x ratio. The network’s most famous traveller was Mansa Musa of Mali, whose 1324 hajj passed through Cairo and was followed by a depression in gold’s value there lasting about a decade — the widely-cited accounts give a reported band of 10 to 12 years, and this lesson will use that band honestly rather than pretending to a precision the sources do not have. The broadcast that hajj started reached European paper in 1375: 1375 − 1324 = 51 years, measured all the way to the map that proves the fame.' },
    { kind: 'heading', text: 'The camel and the timetable' },
    { kind: 'callout', tone: 'definition', title: 'The sand roads', text: 'The sand roads are the caravan routes that crossed the Sahara, tying the Mediterranean and the Maghrib to the Sahel. They are best understood as a priced system, not a set of paths: every kilometre of sand charges the traveller in water, in fodder and in days, so only cargo dense enough in value to pay those charges crossed at all. The routes had gates and stops — Sijilmasa at the northern entry, the salt mines of Taghaza near the middle, Walata or Timbuktu where the desert meets the Sahel — and a signature traffic: salt moving south, gold moving north, and Islam travelling both ways with the traders. The sand roads were the era’s third great network, as consequential for Africa’s interior as the monsoon seas were for the Indian Ocean rim.' },
    { kind: 'para', text: 'Start with the animal, because the animal is the network’s engine. The camel’s water economy is a suite of engineered-looking tolerances: fat stored in the hump instead of spread as insulating blanket fat, so the body can shed heat instead of sweating it away; nasal passages that reclaim the moisture of each breath; a body temperature allowed to drift with the day’s heat before cooling by sweat even begins; and the famous capacity to rehydrate massively at a well and then work for days without drinking. Add the long legs, the padded feet that spread the animal’s weight on soft sand, and the load-carrying frame, and the result is a freight platform for a road with no infrastructure at all. The camel saddle completed the design: a rigid riding and lashing rig that let one animal carry both a driver and a substantial cargo securely over distance. Without that saddle, the camel is a beast of burden; with it, the camel is the sand roads.' },
    { kind: 'para', text: 'The loads, because the loads price everything. Across the deep desert a single camel carried around 400 lb — 181 kg — because in that country the animal is working at the edge of its water budget and every kilogram above the safe load shortens the road the caravan can cross. On shorter hauls, near water and fodder, the same animal could carry up to 1,200 lb — 544 kg — roughly three times as much. Hold the ratio, 3x, because it is the whole economics of the trade in one number: the deep desert charges a price of two-thirds of your capacity. Figure 1 draws the two loads to scale, and the way to read it is as a cost curve — the desert’s centre is the expensive part, so cargo that crosses it must be worth its own carrying. Figure 1 also fixes the conversions you will use in the exercises: 400 lb is 181 kg, 1,200 lb is 544 kg, and 544 ÷ 181 ≈ 3.' },
    { kind: 'figure', caption: 'The camel-load diagram, true to scale: the deep-desert load of 400 lb = 181 kg beside the short-haul load of 1,200 lb = 544 kg, with 544 ÷ 181 ≈ 3 — the 3x ratio that set the price of every cargo the sand roads carried.', svg: wh4BF1() },
    { kind: 'para', text: 'Now apply the load arithmetic to the cargo list, and the pricing rule does the selecting. Salt, gold and ivory are the trade’s stars precisely because they are dense in value per kilogram: salt is food without which herders and farmers in the interior cannot balance their diets, so its worth per slab is enormous precisely where it is absent; gold is wealth in the most compact form the period knew; ivory is luxury dense and durable. Bulky low-value goods — hay, timber, coarse pottery — cannot pay the deep desert’s freight and never crossed. This is the point at which to be honest about what a caravan was: not a shopping trip but a tightly rationed expedition, in which every animal’s 181 kg was budgeted like water. The loads explain the goods; the goods explain the wealth; and the wealth explains the states — Mali above all — that grew rich taxing the crossing points rather than the crossing itself.' },
    { kind: 'heading', text: 'The western route’s legs' },
    { kind: 'para', text: 'The western route had a gate, a middle stop and a shore. The gate was Sijilmasa, a market city in the oasis country south of the Atlas mountains — the last place a northbound caravan could sell and a southbound one could provision before the sand began. Caravans formed there: animals bought or hired, drivers contracted, water counted, fodder loaded, salt already acquired or contracted for the southern end of the run. Sijilmasa was a mint city as well as a market, coining gold that had crossed the desert, which tells you the direction of value: the north’s money was made from the south’s metal. From Sijilmasa the road turned south into the deep desert, and the next fixed point was several hundred kilometres away — a distance chosen, in effect, by the camel’s water economy, because the leg had to be one the animal could safely walk.' },
    { kind: 'para', text: 'That fixed point was Taghaza, the salt mines in the middle of nowhere — a town whose very buildings were cut from salt, because salt was the only thing the site offered and the only reason anyone stopped there. Miners quarried slabs from the deposits; caravans arrived, traded goods and provisions for salt, loaded the slabs as cargo, and moved on. The place was so grim and so valuable at once that it reads like a paradox: a settlement made of the commodity it produced, inhabited only because the commodity commanded a price in the south. Taghaza is the purest illustration of the lesson’s pricing rule you will find anywhere on the map — a town with no water, no fields and no prospects except that the product outweighed, in value, the cost of working there. Figure 2 places it where it belongs, near the midpoint of the western route’s run.' },
    { kind: 'para', text: 'The shore was the Sahel, and the western route reached it at Walata or Timbuktu — the two reception cities where the desert ends and the grass begins, and where the southbound salt met the northbound gold. Timbuktu, on the Niger, became the network’s most famous address: a river port and caravan terminus in one, with markets, courts and scholars, the place where the desert’s freight was transhipped into river craft and the savannah’s gold was transhipped onto camels. The full span of the western route, Sijilmasa to Timbuktu, is about 2,400 km, and the run took 70 to 90 days. Figure 2 draws the legs with the Sahel and the Atlas ranges in their proper places, and the legend carries the duality — salt south, gold north — that named the trade.' },
    { kind: 'figure', caption: 'The western-route caravan map. From Sijilmasa south of the Atlas mountains the caravans stopped at the salt mines of Taghaza, then reached the Sahel at Walata or Timbuktu: about 2,400 km in 70–90 days, with salt moving south and gold north on the same legs.', svg: wh4BF2() },
    { kind: 'para', text: 'Do the pace arithmetic now, because the exercises will make you do it again. Divide the span by the schedule: 2,400 ÷ 90 = 26.67 km per day; 2,400 ÷ 80 = 30.0; 2,400 ÷ 70 = 34.29. So the western route ran at a bracket of roughly 26.7 to 34.3 km per day — a steady, disciplined march of three to four hours at walking pace, every day, for ten to thirteen weeks, with no margin for the kind of error that costs water. Read the bracket as the network’s speed limit: it is set by the camel’s stride and the water budget, and it explains why caravans were organised like expeditions rather than like traffic. At those paces, information as well as goods crossed the desert at a walk — which is why the broadcast you will meet later in this lesson took years, not weeks, to reach the far shore of the Mediterranean world.' },
    { kind: 'heading', text: 'Salt south, gold north' },
    { kind: 'para', text: 'The duality that named the trade is a pair of arrows pointing opposite ways on the same road. Southbound went salt — the Sahel and the savannah lacked deposits and needed the mineral, so Taghaza’s slabs were worth more than their weight in the economies of the interior. Northbound went gold — the goldfields of the Sahel produced the metal that the Mediterranean world’s mints and markets wanted, and that the Sahel’s rulers wanted to convert into horses, cloth, books and power. Ivory and other southern luxury goods rode north with the gold; northern goods rode south with the salt. Neither arrow could exist without the other: a caravan that went south with salt planned to come back north with gold, and the round trip, not the leg, is the economic unit of the sand roads.' },
    { kind: 'para', text: 'The exchange itself happened in the Sahel, at fairs and markets where the desert’s freight was traded into the savannah’s economy — and where the two worlds’ prices met. The southern end of the route was organised by states, above all Mali, the empire of the fourteenth century that controlled the goldfields and the crossings and grew rich on the taxes it charged for them. Mali’s rulers managed the southern shore of the desert the way a port authority manages a harbour: not by mining the cargo, but by owning the interface. The northern end was organised the same way by the Maghrib’s cities, above all Sijilmasa, the gate that minted what came through. And with the caravans came Islam: Berber traders carried the faith south with the salt, so that by the fourteenth century the Sahel’s courts were Muslim courts, its scholars wrote Arabic, and the hajj was a thing a West African king planned for. Religion, like everything else on the sand roads, travelled because it fit the cargo space — an idea is the densest value of all, and it costs nothing to carry.' },
    { kind: 'para', text: 'Figure 3 draws the duality as a crossing, and its most important feature is the pair of gates: Sijilmasa on the northern side, Timbuktu on the southern. A gate, in this trade, is a choke point with a tax office: whoever controls it converts traffic into revenue without moving a single slab of salt. That is why the richest actors in the story are the gate-keepers — Mali in the south, the Maghrib’s cities in the north — and why the caravan men themselves, for all their skill, were the system’s employees rather than its beneficiaries. Keep the crossing diagram in mind through the rest of the lesson: the famous hajj you are about to read about begins on the southern side of exactly this crossing, and the famous map that ends the lesson is the northern world’s receipt for what the crossing carried.' },
    { kind: 'figure', caption: 'The salt-gold duality crossing. Salt moves south from the Maghrib; gold and ivory move north from the Sahel; the exchange fairs settle the balance; Sijilmasa and Timbuktu stand as the two gates; and Islam rides along with the caravans.', svg: wh4BF3() },
    { kind: 'heading', text: 'Mansa Musa’s hajj, 1324' },
    { kind: 'para', text: 'In 1324 the mansa of Mali — the king titled Mansa Musa — left his capital for the hajj, the pilgrimage to Mecca that every Muslim who can make the journey owes. The route ran east across the Sahel and into Egypt, and Cairo is where the story becomes famous. The accounts that made the journey legendary give its scale in REPORTED numbers: an entourage of some 60,000 subjects and 80 to 100 camels bearing gold. Say it plainly: these are reported figures, the numbers the story was told with, not a census return — no official counted the column from a tower. What the reports agree on is the shape of the fact, which is that Mali’s king crossed Cairo with enough gold, given away as gifts, to leave a mark on the city’s most important market. For a lesson that trades in checkable numbers, this is the place to model honesty about sources: trust the direction and the scale of the story, quote the numbers as reported, and refuse the census reading.' },
    { kind: 'para', text: 'The mark was a depression. Musa’s gifts of gold in Cairo were large enough, according to the widely-cited accounts, to depress the value of gold in Egypt — and the accounts give the episode a reported band of 10 to 12 years, which is why the honest summary is about a decade, not a decimal. The economic logic is simple: a sudden, visible increase in gold supply in one city’s market moves the price, and a supply that big, dropped by one traveller’s generosity, moved it visibly. But notice what the episode really is. A market in one of the world’s great commercial cities registered the wealth of an empire most Europeans had never heard of, through the spending habits of one pilgrim. The depression is the receipt: it is Cairo’s own commerce confirming, in price movements, that the sand roads’ southern end produced wealth on a state scale. Figure 4 will track what happened next — because stories like this one travel, and travel is what the network was for.' },
    { kind: 'para', text: 'Call the hajj what it was: the biggest single broadcast the network ever made. A king crossed the desert, spent gold into one of the Islamic world’s central markets, and generated stories that merchants, scholars and officials carried north and west for years afterwards — the depression itself was a story that took about a decade to be felt and outlived the pilgrim’s visit. At 26.7 to 34.3 km per day, the pace you have already computed, nothing crosses the Sahara quickly; but the hajj converted one slow crossing into a permanent upgrade of Mali’s fame across the Muslim world. And fame, as the next section shows, eventually got drawn. Figure 4 lays the ladder out: 1324 the hajj, Cairo and the depression in the middle, and at the far end a date that needs explaining — 1375.' },
    { kind: 'figure', caption: 'The hajj-to-Catalan ladder. The 1324 hajj — reported at some 60,000 subjects and 80–100 gold camels, reported not census — passed through Cairo, where gold’s value sagged for about a decade; 51 years later (1375 − 1324 = 51) the Catalan Atlas put Mansa Musa enthroned with a gold nugget onto European parchment.', svg: wh4BF4() },
    { kind: 'heading', text: 'The proof on paper: the Catalan Atlas, 1375' },
    { kind: 'para', text: 'The endpoint of the ladder is a map. The Catalan Atlas of 1375 was drawn by Elisha ben Abraham Cresques, a Jewish mapmaker of Majorca, on six parchment leaves spanning roughly 10 feet across when mounted — a wall-sized image of the world as Majorca’s best information had it. It was a royal commission: Peter IV of Aragon ordered it, most likely as a gift to Charles V of France, which tells you the object’s register immediately. This was not a sailor’s working chart; it was state art, diplomatic currency, a declaration of what a sophisticated court knew about the world. And on the map, in West Africa, Cresques drew something no mapmaker needed to invent: Mansa Musa, enthroned, holding a gold nugget in one hand and a scepter in the other — the king of the gold, drawn 51 years after his hajj, from stories that had been travelling north through the sand roads’ cities ever since.' },
    { kind: 'para', text: 'Read the atlas as evidence, and read it in both directions. Backward, it is the endpoint of a chain whose every link you can name: the 1324 hajj; Cairo’s gifts and the gold depression of about a decade; the stories that travelled with the merchants and scholars of the Muslim world; the transmission of those stories to Majorca, a Mediterranean island whose trade knew exactly what gold was worth; and the commission that turned the stories into state art. Forward, it is proof of fame: a ruler in the Sahel was famous enough, half a continent and a desert away from the nearest European shore, to be drawn onto a royal gift between two European kings. A mapmaker’s commission is a document about demand — someone powerful wanted the world drawn with West Africa on it, prominently, and was willing to pay for six leaves and ten feet of parchment to make the point. That demand is the sand roads’ reputational yield, collected 51 years after the broadcast that produced it.' },
    { kind: 'example', title: 'Pricing a caravan’s round trip', steps: [
      'Sol. Take one camel on the western route, Sijilmasa to Timbuktu and back, and price the round trip in the four currencies the desert charges: days, pace, water and fodder. The span is 2,400 km.',
      'Now, the legs and days: the run south takes 70 to 90 days, so use the middle of the band — 80 days south and, for a round trip, 80 days north, giving 160 days of desert work in the year.',
      'Then, the pace: 2,400 ÷ 80 = 30.0 km per day, right in the pace bracket 26.67 to 34.29 km/day — the caravan walks three to four hours daily, and the schedule has no slack because lost days are lost water.',
      'So, the water and grain budget: at the deep-desert load the camel hauls 181 kg of cargo — salt southbound, gold northbound — and the rest of the animal’s capacity is spent on the expedition itself, water skins and fodder for the road; that is the deep desert charging its two-thirds.',
      'Hence the round trip prices out as 160 days at 30.0 km per day, moving up to 362 kg of cargo per animal (181 south plus 181 north) — and the cargo has to be worth more than 160 days of the most expensive freight in the world, which is why only salt, gold and ivory paid, and why the round trip, not the leg, is the unit of the trade.',
    ], },
    { kind: 'para', text: 'The example earns its numbers. Note the honest asymmetry the round trip exposes: the 181 kg deep-desert load against the 544 kg short-haul load is a 3x ratio, and the ratio is the desert’s freight tariff. Every efficiency the network found — the camel saddle, the staging at Taghaza, the gate cities, the fairs — was an attempt to recover capacity the deep desert taxed away. And note what the pricing rule does to culture: Islam rode the sand roads because a religion is cargo with infinite value density, the one freight the desert never taxed. The insight below is the lesson’s compressed thesis; the exam card is its assessment register.' },
    { kind: 'callout', tone: 'insight', title: 'Dense value only — and religion rode along', text: 'The sand roads carried dense value only: salt worth its weight in the diet-starved interior, gold worth more than any weight, ivory worth a luxury’s premium — and nothing else, because the deep desert charged 181 kg a camel for the privilege of crossing. But look at what the same pricing rule did to ideas. A faith, a script, a legal tradition, a story about a generous king: these have no weight at all, so their freight rate is zero — and they crossed in the same saddle bags as the salt. That is the duality’s deepest lesson: the desert’s economics selected for value density, and the highest value density in the network was not a commodity at all. The caravans priced the goods and carried the faith; the states at the gates taxed both; and the map that proves the trade’s fame — six leaves, ten feet, a king with a gold nugget — is a picture of an idea, drawn 51 years after the idea walked across the sand.' },
    { kind: 'callout', tone: 'exam', title: 'Where this is examined', text: 'AP Unit 2 registers the trans-Saharan trade networks as topic 2.4: expect comparison items against the Silk Roads and the Indian Ocean basin, short-answer work on the camel’s role and the salt-gold duality, and stimulus items using the Catalan Atlas or the Cairo gold-depression accounts. NCERT Themes carries the trans-Saharan caravans in the trade-and-contact register — the route, the commodity pair and the cultural transfer of Islam are the anchor content, and the pace arithmetic (2,400 km ÷ 70 to 90 days) makes a tidy numerical. UPSC GS-I asks the trade network as a link between economy and culture: anchor the answer with the western route’s legs (Sijilmasa–Taghaza–Walata/Timbuktu), the load arithmetic (400 lb = 181 kg deep desert against 1,200 lb = 544 kg short haul), the reported figures of the 1324 hajj quoted honestly as reported, and the Catalan Atlas as the evidence that the network’s fame reached Europe within 51 years.' },
    { kind: 'terms', items: [
      { term: 'The sand roads', def: 'The trans-Saharan caravan routes tying the Mediterranean and Maghrib to the Sahel — a priced network whose freight charge, paid in water and days, admitted only dense value: salt, gold, ivory, and ideas.' },
      { term: 'The camel saddle', def: 'The rig that turned the camel into a freight platform — rider and cargo carried securely over distance; the equipment upgrade that made the sand roads possible.' },
      { term: 'Taghaza', def: 'The Saharan salt-mining town whose very buildings were cut from salt — the western route’s middle stop, inhabited only because salt commanded a price in the south.' },
      { term: 'Sijilmasa', def: 'The market and mint city south of the Atlas mountains — the western route’s northern gate, where caravans formed and where gold that had crossed the desert was coined.' },
      { term: 'Timbuktu', def: 'The Niger river port and caravan terminus in the Sahel — the western route’s southern gate, where salt transhipped to river craft and gold transhipped to camels.' },
      { term: 'The Sahel', def: 'The green belt at the desert’s southern shore — the reception zone where southbound salt met northbound gold, and the ecological base of the goldfields and of Mali.' },
      { term: 'The gold-salt duality', def: 'The signature traffic of the sand roads: salt south, gold north — a pair of opposite arrows on the same road, settled at the Sahel’s exchange fairs.' },
      { term: 'Mansa Musa', def: 'The mansa of Mali whose 1324 hajj — reported with an entourage of some 60,000 and 80–100 gold camels — depressed gold’s value in Cairo for about a decade; drawn enthroned on the Catalan Atlas.' },
      { term: 'Mali', def: 'The West African empire of the fourteenth century that controlled the Sahel’s goldfields and the desert crossings, taxing the interface between savannah and sand.' },
      { term: 'The Catalan Atlas', def: 'The 1375 world map by Elisha ben Abraham Cresques of Majorca — six leaves about 10 feet wide, a royal commission likely gifted to Charles V of France, drawing Mansa Musa with a gold nugget 51 years after the hajj.' },
    ] },
    { kind: 'formula', name: 'The pace law', latex: '2400 / 90 = 26.67', note: 'the western route’s span divided by its schedule: 26.67 km/day at 90 days, 30.0 at 80, 34.29 at 70 — the bracket 26.7 to 34.3 km/day is the network’s speed limit' },
    { kind: 'formula', name: 'The load law', latex: '400 lb = 181 kg', note: 'deep-desert load per camel; short hauls ran up to 1,200 lb = 544 kg — a 3x ratio, which is the desert’s freight tariff' },
    { kind: 'formula', name: 'The broadcast gap', latex: '1375 - 1324 = 51', note: 'years from Mansa Musa’s hajj to the Catalan Atlas — the time a story takes to walk across the sand roads and become state art in Majorca' },
    { kind: 'formula', name: 'The depression band', latex: '12 - 10 = 2', note: 'the reported gold-depression band in Cairo runs 10–12 years, width 2 and midpoint 11 — honestly summarised as about a decade, because the accounts give a band, not a decimal' },
    { kind: 'quiz', title: 'Self-check quiz', items: [
      { q: 'Caravans crossing the western Sahara stopped at a town whose very buildings were cut from salt — quarried slabs that were themselves the cargo. That town was …', options: [
        'Walata, a reception city on the Sahel shore',
        'Sijilmasa, the mint city at the northern gate',
        'Taghaza, the salt-mining town built of salt',
        'Timbuktu, the river port of the Niger',
      ], answer: 2, explain: 'Taghaza was the salt mines: a town whose walls and buildings were cut from quarried salt, because salt was the only thing the site offered and the only reason to stop in the dead centre of the desert. Walata and Timbuktu are Sahel reception cities at the desert’s southern shore, and Sijilmasa is the northern gate south of the Atlas — none of them mines salt.' },
      { q: 'The Sahara has no current and no timetable; cargo crosses only on the animal that can close a water budget across the deep desert. That animal is the …', options: [
        'camel, whose water economy and load set the pace of the sand roads',
        'ox, whose carts hauled water wagons across the sand',
        'horse, prized in war and in heavy desert haulage alike',
        'donkey, the deep desert’s standard long-haul carrier',
      ], answer: 0, explain: 'The camel — with its fat-storing hump, moisture-recycling nostrils, wide temperature tolerance and 181 kg deep-desert load — is the only animal whose water budget balances across the Sahara; the sand roads follow the camel’s limits. Oxen cannot close the water budget and haul carts the sand defeats, horses need water far too often, and donkeys serve short local paths, not deep-desert freight.' },
      { q: 'The western route’s northern gate — the market and mint city south of the Atlas mountains where caravans formed, provisioned and turned south — was …', options: [
        'Taghaza, the salt-mining settlement',
        'Sijilmasa, the market city of the northern oasis country',
        'Timbuktu, where the desert meets the Niger',
        'Cairo, the market that registered Mali’s gold',
      ], answer: 1, explain: 'Sijilmasa, south of the Atlas mountains, was the western route’s northern gate: the last provisioning and market city before the sand, and a mint that coined the gold that had crossed the desert. Taghaza sits mid-route as the salt stop, Timbuktu is the southern gate on the Niger, and Cairo is not on this route at all — it is where the hajj’s broadcast landed.' },
      { q: 'The ruler whose 1324 hajj — reported at some 60,000 subjects and 80–100 camels bearing gold — was followed by a depression in gold’s value in Cairo lasting about a decade was …', options: [
        'Sunni Ali, the conquering king of Songhai',
        'Askia the Great, Songhai’s reforming ruler',
        'Sundiata, the founder of Mali',
        'Mansa Musa, the fourteenth-century mansa of Mali',
      ], answer: 3, explain: 'Mansa Musa of Mali went on hajj in 1324; the widely-cited accounts report some 60,000 subjects and 80–100 gold-bearing camels, and his gifts in Cairo depressed gold’s value for a reported band of 10–12 years — about a decade. Sunni Ali and Askia the Great are Songhai rulers of a later century, and Sundiata founded Mali generations before the hajj.' },
      { q: 'Fifty-one years after the hajj, a Majorcan mapmaker drew Mansa Musa enthroned with a gold nugget and a scepter on a world map about 10 feet wide across six parchment leaves. That map is …', options: [
        'the Tabula Rogeriana, drawn for a Norman court',
        'the Peutinger Table, the Roman road map',
        'the Catalan Atlas of 1375, a royal commission',
        'the Piri Reis map, an Ottoman Atlantic chart',
      ], answer: 2, explain: 'The Catalan Atlas of 1375, drawn by Elisha ben Abraham Cresques of Majorca on six leaves roughly 10 feet across, was commissioned by Peter IV of Aragon — likely a gift to Charles V of France — and it drew Mansa Musa enthroned with a gold nugget, 51 years after the 1324 hajj. The Tabula Rogeriana is twelfth-century Sicily, the Peutinger Table is Roman roads, and Piri Reis is an Ottoman map of 1513 — none of them shows Mali’s king on commission.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Arrange the four places of the western route from north to south — the Atlas mountains, Sijilmasa, Taghaza, Timbuktu — and give the route’s span in kilometres.', solution: [
          'Sol. Put the four places on one axis, north at the top.',
          'Now, the order: the Atlas mountains first, then Sijilmasa just south of them, then the mid-desert salt stop Taghaza, then the Sahel shore at Timbuktu.',
          'Then, recall the pinned span: the run from Sijilmasa to Timbuktu, the gate-to-shore distance, is about 2,400 km.',
          'So, the legs stack as gate, middle stop, shore — exactly the three legs of Figure 2.',
          'Hence the order is Atlas → Sijilmasa → Taghaza → Timbuktu, with a span of about 2,400 km.',
        ], answer: 'order Atlas → Sijilmasa → Taghaza → Timbuktu; span about 2,400 km' },
        { q: 'Convert the deep-desert camel load of 400 lb into kilograms, using 0.4536 kg per lb, and round to the nearest kilogram.', solution: [
          'Sol. One multiplication with the conversion factor.',
          'Now, 400 × 0.4536 = 181.44.',
          'Then, round to the nearest kilogram: 181.',
          'So, the deep-desert load is 181 kg — the number the load law and the exercises reuse everywhere.',
          'Hence 400 lb ≈ 181 kg, rounded from 181.44.',
        ], answer: '400 lb × 0.4536 = 181.44 ≈ 181 kg' },
        { q: 'Compute the broadcast gap between the 1324 hajj and the Catalan Atlas of 1375, and state what the atlas drew.', solution: [
          'Sol. Span law: end year minus start year.',
          'Now, 1375 − 1324 = 51.',
          'Then, check the sense: stories crossing at 26.7 to 34.3 km per day, then passing city to city — 51 years is exactly the speed the sand roads allow.',
          'So, the gap is 51 years from the hajj’s broadcast to the map that records it.',
          'Hence 1375 − 1324 = 51 years, and the atlas drew Mansa Musa enthroned with a gold nugget and a scepter.',
        ], answer: '1375 − 1324 = 51 years; Musa enthroned with a gold nugget and scepter' },
      ] },
      { level: 'L2', questions: [
        { q: 'A caravan covers the 2,400 km Sijilmasa-to-Timbuktu span in 90 days. Compute its average pace to two decimal places.', solution: [
          'Sol. Pace is span divided by schedule.',
          'Now, 2,400 ÷ 90 = 26.666… km per day.',
          'Then, round to two decimal places: 26.67.',
          'So, the slowest end of the pace bracket is 26.67 km/day — roughly three hours of walking a day, every day, for thirteen weeks.',
          'Hence the 90-day pace is 2,400 ÷ 90 = 26.67 km/day.',
        ], answer: '2,400 ÷ 90 = 26.67 km/day (2 dp)' },
        { q: 'Convert the short-haul load of 1,200 lb to kilograms, then compute the ratio of the short-haul load to the deep-desert load of 181 kg.', solution: [
          'Sol. Two steps: convert, then divide.',
          'Now, the conversion: 1,200 × 0.4536 = 544.32 ≈ 544 kg.',
          'Then, the ratio: 544 ÷ 181 = 3.005… ≈ 3.',
          'So, the short-haul load is three times the deep-desert load — the 3x ratio that measures what the deep desert charges in capacity.',
          'Hence 1,200 lb ≈ 544 kg, and 544 ÷ 181 ≈ 3, the 3x ratio; the chart below draws both loads to scale.',
        ], answer: '1,200 lb ≈ 544 kg; 544 ÷ 181 ≈ 3 — the 3x ratio', figures: [
          { caption: 'The camel-load budget for this solution: 400 lb × 0.4536 ≈ 181 kg and 1,200 lb × 0.4536 ≈ 544 kg, drawn true to scale with the 3x ratio marked.', svg: wh4BF7() },
        ] },
        { q: 'The reported gold-depression band in Cairo runs 10–12 years. Compute the width and the midpoint of the band, and give the honest summary phrase.', solution: [
          'Sol. Two small pieces of band arithmetic, then the phrasing.',
          'Now, the width: 12 − 10 = 2 years.',
          'Then, the midpoint: (10 + 12) ÷ 2 = 11 years.',
          'So, the band is 2 years wide centred on 11 — and the sources give a reported band, not a decimal, so the honest summary is about a decade.',
          'Hence width 2, midpoint 11 years, honestly stated as about a decade; the chart below shades the band.',
        ], answer: 'width 12 − 10 = 2 years; midpoint (10 + 12) ÷ 2 = 11 years; about a decade', figures: [
          { caption: 'The gold-depression band for this solution: the reported band of 10–12 years shaded on an axis, width 2, midpoint 11 — about a decade, honestly stated.', svg: wh4BF6() },
        ] },
      ] },
      { level: 'L3', questions: [
        { q: 'Compute the caravan’s pace over 2,400 km at 90, 80 and 70 days, and give the pace bracket to one decimal place.', solution: [
          'Sol. Three divisions of the same span.',
          'Now, 2,400 ÷ 90 = 26.67 km/day; 2,400 ÷ 80 = 30.0 km/day; 2,400 ÷ 70 = 34.29 km/day.',
          'Then, round each to one decimal place: 26.7, 30.0 and 34.3.',
          'So, the pace bracket is 26.7 to 34.3 km/day — the network’s speed limit, set by the camel’s stride and the water budget.',
          'Hence the bracket 26.7–34.3 km/day, from 26.67 to 34.29; the chart below draws the three bars to scale.',
        ], answer: '26.67, 30.0, 34.29 km/day; bracket 26.7–34.3 km/day', figures: [
          { caption: 'The pace bracket for this solution: 2,400 km over 90, 80 and 70 days gives 26.67, 30.0 and 34.29 km/day — the bracket 26.7–34.3, drawn to scale.', svg: wh4BF5() },
        ] },
        { q: 'A caravan of 1,000 camels each carries the deep-desert load of 181 kg. Compute the caravan’s total cargo in kilograms, and convert it into tonnes (1 tonne = 1,000 kg).', solution: [
          'Sol. Multiply the load by the count, then rescale.',
          'Now, 1,000 × 181 = 181,000 kg.',
          'Then, convert: 181,000 ÷ 1,000 = 181 tonnes.',
          'So, one caravan moves about 181 tonnes of dense value — salt southbound, gold northbound — and nothing on that manifest can afford to be bulky.',
          'Hence 181,000 kg = 181 tonnes of cargo per caravan, all of it dense value only.',
        ], answer: '1,000 × 181 = 181,000 kg = 181 tonnes' },
        { q: 'At the fast pace of 34.29 km/day, compute how many days a 2,400 km run takes, and how many days the fast schedule saves against the 90-day pace of 26.67 km/day.', solution: [
          'Sol. Two computations: the fast run’s length, then the saving.',
          'Now, the fast run: 2,400 ÷ 34.29 = 70.0…, so 70 days.',
          'Then, the saving: 90 − 70 = 20 days.',
          'So, pushing from the slow end of the bracket to the fast end buys 20 days — 20 days of water, fodder and risk, which is why pace discipline was the caravan master’s first job.',
          'Hence the fast run takes 70 days (2,400 ÷ 34.29 ≈ 70.0) and saves 90 − 70 = 20 days against the 90-day schedule.',
        ], answer: '2,400 ÷ 34.29 ≈ 70.0, so 70 days; saving 90 − 70 = 20 days' },
      ] },
      { level: 'L4', questions: [
        { q: 'Express the deep-desert load of 181 kg as a percentage of the short-haul load of 544 kg, and the 20-day saving of the fast schedule as a percentage of the 90-day schedule.', solution: [
          'Sol. Two percentage computations from pinned numbers.',
          'Now, the load share: 181 ÷ 544 = 0.3327…, so about 33.3 percent.',
          'Then, the schedule share: 20 ÷ 90 = 0.2222…, so about 22.2 percent.',
          'So, the deep desert cuts the camel’s capacity to about a third of its short-haul best, and the fast schedule cuts the crossing time by about a fifth — the two big percentages of the sand roads.',
          'Hence 181 ÷ 544 ≈ 33.3 percent and 20 ÷ 90 ≈ 22.2 percent.',
        ], answer: '181 ÷ 544 ≈ 33.3 percent; 20 ÷ 90 ≈ 22.2 percent' },
        { q: 'The hajj broadcast of 1324 reached Majorca’s paper 51 years later. Compute the arrival year by addition, verify by subtraction, and express the 51-year gap as a multiple of the depression band midpoint of 11 years.', solution: [
          'Sol. Addition forward, subtraction back, one ratio on top.',
          'Now, forward: 1324 + 51 = 1375.',
          'Then, verify: 1375 − 1324 = 51 — the two routes agree.',
          'So, the multiple: 51 ÷ 11 = 4.636… ≈ 4.6 times the depression band midpoint.',
          'Hence the broadcast landed in 1375 (1324 + 51 = 1375, checked by 1375 − 1324 = 51), a gap of 51 ÷ 11 ≈ 4.6 band-midpoints — fame travels slowly at 26.7–34.3 km/day.',
        ], answer: '1324 + 51 = 1375, verified by 1375 − 1324 = 51; 51 ÷ 11 ≈ 4.6' },
      ] },
      { level: 'L5', questions: [
        { q: 'Sort the six items by direction on the sand roads — southbound, northbound, or neither (an idea, not a cargo): (i) salt slabs from Taghaza; (ii) gold from the Sahel goldfields; (iii) ivory from the south; (iv) northern goods riding south with the salt; (v) Islam travelling with Berber caravans; (vi) the hajj-bound pilgrims heading for Mecca.', solution: [
          'Sol. Two cargo arrows and one category for what is not freight.',
          'Now, southbound: (i) salt slabs and (iv) northern goods — both move from the Mediterranean side toward the Sahel.',
          'Then, northbound: (ii) gold and (iii) ivory — both move from the Sahel and the south toward the Mediterranean mints and markets.',
          'So, neither: (v) Islam and (vi) the hajj — ideas and obligations, not commodities; the faith crosses in the same saddle bags at zero freight cost.',
          'Hence southbound (i), (iv); northbound (ii), (iii); neither (v), (vi) — the duality carries goods both ways and culture with them.',
        ], answer: 'southbound: (i), (iv); northbound: (ii), (iii); neither: (v), (vi)' },
        { q: 'Assemble the evidence chain that ends in the Catalan Atlas: name each link from the 1324 hajj to the 1375 commission (Peter IV of Aragon, likely a gift to Charles V of France), and classify the atlas as evidence of the routes, of their fame, or of both.', solution: [
          'Sol. Build the chain link by link, then classify the endpoint.',
          'Now, the links: 1324, Mansa Musa’s hajj with its reported 60,000 subjects and 80–100 gold camels; then Cairo, where the gifts depressed gold’s value for a reported 10–12 years; then the stories travelling north with merchants and scholars; then Majorca, whose trade knew what gold was worth.',
          'Then, the endpoint: in 1375 — 1375 − 1324 = 51 years after the hajj — Elisha ben Abraham Cresques drew the atlas on six leaves about 10 feet wide, a royal commission most likely gifted to Charles V of France.',
          'So, the classification: the atlas is evidence of the routes — it draws the West African coast of the network with Musa enthroned holding a gold nugget — and of their fame, because only a famous story gets commissioned onto state art.',
          'Hence the chain hajj → Cairo → stories → Majorca → commission, and the verdict is both: the Catalan Atlas proves the routes ran and proves they were famous.',
        ], answer: 'chain: 1324 hajj → Cairo depression → stories north → Majorca → 1375 commission (51 years); verdict: evidence of both routes and fame' },
      ] },
      { level: 'L6', questions: [
        { q: 'Evaluate the claim: “The camel, not the market, made the sand roads.” Assemble the load arithmetic (181 kg deep desert against 544 kg short haul, the 3x ratio), the pace bracket (26.7–34.3 km/day) and the water budget; give a verdict and one limitation of the claim.', solution: [
          'Sol. A two-factor claim: test the camel against the market, factor by factor.',
          'Now, the camel’s case: without the water economy there is no crossing at any price; the deep-desert load of 181 kg, the 544 kg short-haul ceiling and the 3x ratio are all camel facts, and the 26.7–34.3 km/day bracket is set by the camel’s stride.',
          'Then, the market’s case: demand priced salt into the interior and gold into the Mediterranean — demand explains why anyone paid the desert’s freight, but demand alone put no kilogram across the sand.',
          'So, the verdict: the claim stands — the market set the motive and the camel set the means; the routes’ geometry (the legs, the Taghaza stop, the 2,400 km span) follows the animal’s water budget, not the merchant’s wishes.',
          'Hence the camel made the sand roads and the market made them busy; the limitation is that the claim understates organisation — the saddle, the staging cities and the gate taxes were institutional inventions, not animal ones.',
        ], answer: 'verdict: the camel made the roads (181 vs 544 kg, 3x, 26.7–34.3 km/day); the market made them pay; limitation: organisation was institutional, not animal' },
        { q: 'Evaluate the honesty of the hajj numbers: an entourage reported at some 60,000 subjects and 80–100 gold camels, a depression band reported at 10–12 years and summarised as about a decade. Classify each element as reported (not census), arithmetic, or corroborated by art, and state the rule the lesson follows.', solution: [
          'Sol. Sort the four elements into three evidence classes, then extract the rule.',
          'Now, reported (not census): the 60,000 subjects and the 80–100 gold camels — the accounts give story-numbers, and no official counted the column; quote them as reported, never as totals.',
          'Then, arithmetic: the band work — width 12 − 10 = 2, midpoint 11 — and the broadcast gap 1375 − 1324 = 51; these we compute, so we may state them exactly.',
          'So, corroborated by art: the Catalan Atlas of 1375, which draws Musa enthroned with a gold nugget 51 years after the hajj — independent evidence that the broadcast happened, though not a census of it.',
          'Hence the rule: trust direction and scale, compute what is computable, quote the rest as reported — and report the depression honestly as about a decade, the honest summary of a 10–12-year band.',
        ], answer: 'reported: 60,000 and 80–100 camels (not census); arithmetic: band width 2, midpoint 11, gap 1375 − 1324 = 51; corroborated by art: the Catalan Atlas; rule: direction and scale, computed where computable, reported where not' },
      ] },
    ] },
  ],
}
