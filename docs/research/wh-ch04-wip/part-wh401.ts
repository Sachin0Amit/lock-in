import type { Lesson } from '../../../src/data/library/types'

const c41 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f41 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const wh4ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const wh4ATxt = (x: number, y: number, s: string, size = 13, color = c41.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f41}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const wh4ALine = (x1: number, y1: number, x2: number, y2: number, color = c41.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const wh4ABox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const wh4ARect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.2): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const wh4ADot = (x: number, y: number, color = c41.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const wh4AArrow = (x1: number, y1: number, x2: number, y2: number, color = c41.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}

/* wh4A figure functions */

const wh4AF1 = (): string => {
  const b: string[] = []
  b.push(wh4ARect(0, 0, 640, 420, c41.paper))
  b.push(wh4ATxt(320, 24, 'The monsoon-calendar wheel', 14.5, c41.ink))
  const cx = 220, cy = 210, r = 112
  for (let i = 0; i < 72; i++) {
    const a1 = (i * 5 * Math.PI) / 180, a2 = ((i + 1) * 5 * Math.PI) / 180
    b.push(wh4ALine(cx + r * Math.sin(a1), cy - r * Math.cos(a1), cx + r * Math.sin(a2), cy - r * Math.cos(a2), c41.sep, 2))
  }
  const months = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  for (let m = 1; m <= 12; m++) {
    const a = ((m - 1) * 30 * Math.PI) / 180
    b.push(wh4ADot(cx + r * Math.sin(a), cy - r * Math.cos(a), c41.ink, 2.5))
    const xl = cx + (r + 24) * Math.sin(a), yl = cy - (r + 24) * Math.cos(a)
    b.push(wh4ATxt(xl, yl + 4, months[m], 11, c41.tealInk))
  }
  const arcSeg = (aFrom: number, aTo: number, color: string, rad: number): void => {
    const steps = Math.max(2, Math.round(Math.abs(aTo - aFrom) / 4))
    for (let i = 0; i < steps; i++) {
      const a1 = ((aFrom + ((aTo - aFrom) * i) / steps) * Math.PI) / 180
      const a2 = ((aFrom + ((aTo - aFrom) * (i + 1)) / steps) * Math.PI) / 180
      b.push(wh4ALine(cx + rad * Math.sin(a1), cy - rad * Math.cos(a1), cx + rad * Math.sin(a2), cy - rad * Math.cos(a2), color, 7))
    }
  }
  arcSeg(150, 238, c41.teal, r)
  arcSeg(330, 418, c41.amber, r)
  const tang = (deg1: number, deg2: number, color: string): void => {
    const a1 = (deg1 * Math.PI) / 180, a2 = (deg2 * Math.PI) / 180
    b.push(wh4AArrow(cx + r * Math.sin(a1), cy - r * Math.cos(a1), cx + r * Math.sin(a2), cy - r * Math.cos(a2), color, 3))
  }
  tang(238, 246, c41.teal)
  tang(418, 426, c41.amber)
  for (const m of [6, 7, 8, 9]) b.push(wh4ADot(cx + r * Math.sin(((m - 1) * 30 * Math.PI) / 180), cy - r * Math.cos(((m - 1) * 30 * Math.PI) / 180), c41.teal, 3.5))
  for (const m of [12, 1, 2, 3]) b.push(wh4ADot(cx + r * Math.sin(((m - 1) * 30 * Math.PI) / 180), cy - r * Math.cos(((m - 1) * 30 * Math.PI) / 180), c41.amber, 3.5))
  b.push(wh4ATxt(cx, 196, 'the reversal', 13, c41.ink))
  b.push(wh4ATxt(cx, 214, 'every 6 months', 12.5, c41.tealInk))
  b.push(wh4ATxt(cx, 234, '12 // 2 = 6', 13.5, c41.amber))
  b.push(wh4ATxt(496, 70, 'a timetable no empire controls', 11.5, c41.tealInk))
  b.push(wh4ABox(376, 92, 240, 80, c41.panel, c41.teal))
  b.push(wh4ATxt(496, 116, 'Southwest monsoon', 13, c41.ink))
  b.push(wh4ATxt(496, 136, 'June to September = 4 months', 12, c41.tealInk))
  b.push(wh4ATxt(496, 156, 'sails toward India', 12, c41.teal))
  b.push(wh4ABox(376, 186, 240, 80, c41.panel2, c41.amber))
  b.push(wh4ATxt(496, 210, 'Northeast monsoon', 13, c41.ink))
  b.push(wh4ATxt(496, 230, 'December to March = 4 months', 12, c41.amber))
  b.push(wh4ATxt(496, 250, 'sails home toward Africa', 12, c41.orange))
  b.push(wh4ALine(24, 372, 616, 372, c41.sep, 1.6))
  b.push(wh4ATxt(320, 392, 'One round voyage = about one year: SW out, winter, NE home', 12.5, c41.amber))
  return wh4ASvg(640, 420, 'Monsoon-calendar wheel: the southwest monsoon peak of June to September sails toward India, the northeast peak of December to March sails home, reversing every six months', b)
}

const wh4AF2 = (): string => {
  const b: string[] = []
  b.push(wh4ATxt(320, 26, 'The Swahili coast and its city-states', 14.5, c41.ink))
  b.push(wh4ARect(24, 44, 320, 300, c41.panel2))
  b.push(wh4ARect(344, 44, 272, 300, c41.faint))
  b.push(wh4ALine(344, 44, 344, 344, c41.ink, 3))
  b.push(wh4ATxt(516, 336, 'Indian Ocean', 12.5, c41.tealInk))
  b.push(wh4ALine(420, 226, 560, 226, c41.teal, 1.6, '6 6'))
  b.push(wh4ALine(430, 240, 550, 240, c41.teal, 1.6, '6 6'))
  const ports: Array<[number, string, string, string]> = [
    [84, 'Mogadishu', 'northern end of the chain', c41.ink],
    [140, 'Malindi', 'twin harbors of the shore', c41.ink],
    [184, 'Mombasa', 'the deep southern harbor', c41.ink],
    [252, 'Kilwa', 'the most prosperous port', c41.teal],
    [312, 'Sofala', 'Kilwa\u2019s gold outpost', c41.orange],
  ]
  for (const [y, name, note, col] of ports) {
    b.push(wh4ADot(344, y, col, col === c41.teal ? 6.5 : 4))
    b.push(wh4ATxt(336, y + 4, name, name === 'Kilwa' ? 13 : 12, name === 'Kilwa' ? c41.tealInk : c41.ink, 'end', name === 'Kilwa' ? '700' : '600'))
    b.push(wh4ATxt(354, y + 4, note, 11, col === c41.ink ? c41.amber : col === c41.teal ? c41.ink : col, 'start'))
  }
  b.push(wh4ABox(60, 268, 224, 56, c41.panel, c41.amber))
  b.push(wh4ATxt(172, 290, 'Great Zimbabwe', 13, c41.ink))
  b.push(wh4ATxt(172, 312, 'gold, c. 1100 to 1450', 12, c41.amber))
  b.push(wh4AArrow(284, 300, 334, 300, c41.amber, 2.4))
  b.push(wh4ATxt(304, 284, 'gold road', 11, c41.amber))
  b.push(wh4ALine(24, 368, 616, 368, c41.sep, 1.6))
  b.push(wh4ATxt(320, 390, 'Swahili: a trading language of the shore; Islam arrived by sea', 12.5, c41.amber))
  return wh4ASvg(640, 410, 'Swahili-coast schematic: Mogadishu, Malindi, Mombasa, Kilwa and Sofala on the African shore, with Great Zimbabwe gold flowing through Sofala to Kilwa', b)
}

const wh4AF3 = (): string => {
  const b: string[] = []
  b.push(wh4ATxt(320, 26, 'The port chain from Africa to China', 14.5, c41.ink))
  b.push(wh4AArrow(40, 200, 600, 200, c41.teal, 3))
  b.push(wh4AArrow(600, 222, 40, 222, c41.amber, 3))
  b.push(wh4ATxt(320, 156, 'SW monsoon: sail east', 11.5, c41.teal))
  b.push(wh4ATxt(240, 300, 'NE monsoon: sail home', 11.5, c41.amber))
  b.push(wh4ABox(40, 170, 128, 84, c41.panel, c41.mid))
  b.push(wh4ATxt(104, 202, 'Gujarat', 13, c41.ink))
  b.push(wh4ATxt(104, 222, 'fine textiles', 11.5, c41.mid))
  b.push(wh4ABox(190, 170, 128, 84, c41.panel, c41.green))
  b.push(wh4ATxt(254, 202, 'Calicut', 13, c41.ink))
  b.push(wh4ATxt(254, 222, 'pepper', 11.5, c41.green))
  b.push(wh4ABox(340, 170, 128, 84, c41.amber, c41.ink))
  b.push(wh4ATxt(404, 202, 'Malacca', 13, c41.white))
  b.push(wh4ATxt(404, 222, 'founded c. 1400', 11.5, c41.white))
  b.push(wh4ALine(404, 256, 404, 274, c41.ink, 1.6))
  b.push(wh4ATxt(404, 290, 'the strait choke point', 11, c41.amber))
  b.push(wh4ABox(490, 170, 128, 84, c41.panel, c41.tealInk))
  b.push(wh4ATxt(554, 202, 'Hormuz', 13, c41.ink))
  b.push(wh4ATxt(554, 222, 'Persian Gulf', 11.5, c41.tealInk))
  b.push(wh4ATxt(554, 238, 'mouth', 11.5, c41.tealInk))
  b.push(wh4ADot(179, 211, c41.ink, 3))
  b.push(wh4ADot(329, 211, c41.ink, 3))
  b.push(wh4ADot(479, 211, c41.ink, 3))
  b.push(wh4ALine(24, 336, 616, 336, c41.sep, 1.6))
  b.push(wh4ATxt(320, 358, 'Diaspora merchant communities lived every port \u2014 the network\u2019s software', 12, c41.amber))
  b.push(wh4ATxt(320, 380, 'Merchants settled abroad and ran the trust that long trade runs on', 12, c41.ink))
  return wh4ASvg(640, 404, 'Port-chain map: Gujarat textiles, Calicut pepper, Malacca at the strait choke point, Hormuz at the Persian Gulf mouth, linked by the two monsoon legs', b)
}

const wh4AF4 = (): string => {
  const b: string[] = []
  b.push(wh4ATxt(320, 26, 'The fleet-scale diagram: 120 m against 26 m', 14.5, c41.ink))
  b.push(wh4ALine(56, 76, 584, 76, c41.ink, 1.6))
  b.push(wh4ALine(56, 70, 56, 82, c41.ink, 1.6))
  b.push(wh4ALine(584, 70, 584, 82, c41.ink, 1.6))
  b.push(wh4ATxt(320, 66, '120 m', 12.5, c41.ink))
  b.push(wh4ARect(56, 90, 528, 44, c41.teal))
  b.push(`<polygon points="584,90 606,112 584,134" fill="${c41.teal}" stroke="${c41.tealInk}" stroke-width="1.6"/>`)
  b.push(wh4ATxt(320, 116, 'the Ming treasure ship: about 120 m (400 ft)', 13, c41.white))
  b.push(wh4ALine(56, 188, 170, 188, c41.ink, 1.6))
  b.push(wh4ALine(170, 182, 170, 194, c41.ink, 1.6))
  b.push(wh4ATxt(113, 180, '26 m', 12.5, c41.ink))
  b.push(wh4ARect(56, 200, 114, 34, c41.green))
  b.push(`<polygon points="170,200 186,217 170,234" fill="${c41.green}" stroke="${c41.ink}" stroke-width="1.6"/>`)
  b.push(wh4ATxt(196, 221, 'Columbus\u2019s Santa Maria: about 26 m (85 ft)', 12, c41.ink, 'start'))
  b.push(wh4AArrow(320, 140, 320, 158, c41.amber, 2))
  b.push(wh4ATxt(320, 176, '120 \u00f7 26 \u2248 4.6 times the length', 12.5, c41.amber))
  b.push(wh4ALine(24, 252, 616, 252, c41.sep, 1.6))
  b.push(wh4ATxt(320, 274, 'Fleets of 200 to 300 ships; crews of 27,000 to 28,000', 12.5, c41.amber))
  b.push(wh4ATxt(320, 296, 'Seven voyages, 1405 to 1433 = 28 years \u2014 one every 4 years on average', 12.5, c41.ink))
  b.push(wh4ATxt(320, 318, 'Its normal weapon was size: the fleet did not conquer ports', 12.5, c41.tealInk))
  b.push(wh4ATxt(320, 344, 'Chapter 5\u2019s turn: the trading-post empire, few ships, forced ports', 12, c41.amber))
  return wh4ASvg(640, 380, 'Fleet-scale diagram: the 120 m Ming treasure ship beside the 26 m Santa Maria, a 4.6 times length ratio, fleets of 200 to 300 ships with crews of 27,000 to 28,000', b)
}

const wh4AF5 = (): string => {
  const b: string[] = []
  b.push(wh4ATxt(310, 24, 'The monsoon round-trip timeline', 13.5, c41.ink))
  b.push(wh4ALine(40, 130, 580, 130, c41.sep, 2))
  b.push(wh4AArrow(40, 130, 220, 130, c41.teal, 3))
  b.push(wh4ABox(40, 92, 180, 36, c41.panel, c41.teal, 4))
  b.push(wh4ATxt(130, 106, 'sail east: SW monsoon', 11.5, c41.ink))
  b.push(wh4ATxt(130, 122, 'Jun to Sep = 4 months', 11.5, c41.teal))
  b.push(wh4ALine(220, 130, 400, 130, c41.ink, 2.5, '5 5'))
  b.push(wh4ABox(220, 92, 180, 36, c41.panel2, c41.orange, 4))
  b.push(wh4ATxt(310, 106, 'winter at the destination', 11.5, c41.ink))
  b.push(wh4ATxt(310, 122, 'wait for the reversal', 11.5, c41.orange))
  b.push(wh4AArrow(400, 130, 580, 130, c41.amber, 3))
  b.push(wh4ABox(400, 92, 180, 36, c41.panel, c41.amber, 4))
  b.push(wh4ATxt(490, 106, 'sail home: NE monsoon', 11.5, c41.ink))
  b.push(wh4ATxt(490, 122, 'Dec to Mar = 4 months', 11.5, c41.amber))
  b.push(wh4ATxt(310, 176, 'SW out + winter + NE home = about one year', 13, c41.amber))
  b.push(wh4ATxt(310, 204, 'the reversal, 12 // 2 = 6 months, sets both legs', 12, c41.tealInk))
  return wh4ASvg(620, 232, 'Monsoon round-trip timeline: sail east on the southwest monsoon of June to September, winter at the destination, sail home on the northeast monsoon of December to March', b)
}

const wh4AF6 = (): string => {
  const b: string[] = []
  b.push(wh4ATxt(330, 24, 'The Zheng He window bar', 13.5, c41.ink))
  b.push(wh4ALine(90, 84, 570, 84, c41.amber, 2))
  b.push(wh4ALine(90, 84, 90, 92, c41.amber, 2))
  b.push(wh4ALine(570, 84, 570, 92, c41.amber, 2))
  b.push(wh4ATxt(330, 76, '28 years', 12.5, c41.amber))
  b.push(wh4ARect(90, 110, 480, 44, c41.teal))
  const yr = (y: number): number => 90 + (y - 1405) * (480 / 28)
  for (let k = 0; k <= 6; k++) b.push(wh4ALine(yr(1405 + 4 * k), 110, yr(1405 + 4 * k), 154, c41.white, 2))
  b.push(wh4ALine(570, 110, 570, 154, c41.ink, 2))
  for (let k = 0; k <= 6; k++) b.push(wh4ADot(yr(1405 + 4 * k), 110, c41.amber, 4))
  b.push(wh4ATxt(330, 136, 'seven voyages, 1405 to 1433', 12.5, c41.white))
  b.push(wh4ATxt(90, 176, '1405', 12, c41.ink))
  b.push(wh4ATxt(570, 176, '1433', 12, c41.ink))
  b.push(wh4ATxt(330, 200, '1433 \u2212 1405 = 28 years; 28 // 7 = 4 years between voyages', 13, c41.amber))
  b.push(wh4ATxt(330, 228, 'fleets of 200 to 300 ships; crews of 27,000 to 28,000', 12, c41.tealInk))
  return wh4ASvg(660, 252, 'Zheng He window bar: 1405 to 1433 is 28 years, seven voyages with 4 years of average spacing, fleets of 200 to 300 ships, crews of 27,000 to 28,000', b)
}

const wh4AF7 = (): string => {
  const b: string[] = []
  b.push(wh4ATxt(310, 24, 'The strait choke-point schematic', 13.5, c41.ink))
  b.push(`<polygon points="30,64 240,64 240,110 160,140 30,180" fill="${c41.panel2}" stroke="${c41.orange}" stroke-width="1.6"/>`)
  b.push(`<polygon points="590,64 380,64 380,110 460,140 590,180" fill="${c41.panel2}" stroke="${c41.orange}" stroke-width="1.6"/>`)
  b.push(wh4ATxt(310, 92, 'to China', 11, c41.teal))
  b.push(wh4AArrow(216, 120, 400, 120, c41.teal, 2.6))
  b.push(wh4AArrow(404, 132, 216, 132, c41.amber, 2.6))
  b.push(wh4ATxt(310, 164, 'the strait \u2014 the throat of the chain', 11.5, c41.tealInk))
  b.push(wh4ALine(310, 148, 310, 190, c41.ink, 1.6))
  b.push(wh4ABox(230, 190, 160, 56, c41.amber, c41.ink))
  b.push(wh4ATxt(310, 214, 'Malacca', 13.5, c41.white))
  b.push(wh4ATxt(310, 232, 'founded c. 1400', 11.5, c41.white))
  b.push(wh4ATxt(310, 268, '1405 \u2212 1400 = 5: five years old when the first voyage sailed', 12.5, c41.amber))
  return wh4ASvg(620, 292, 'Strait choke-point schematic: the funnel narrows at Malacca, founded c. 1400, five years before the first treasure voyage of 1405', b)
}

export const lessonWh401: Lesson = {
  id: 'wh-indian-ocean-world',
  number: '4.1',
  title: 'The Indian Ocean World',
  concepts: [
    'the monsoon calendar',
    'the dhow',
    'the Swahili coast',
    'Kilwa',
    'Sofala',
    'Great Zimbabwe gold',
    'Gujarat',
    'Calicut',
    'Malacca',
    'Hormuz',
    'the diaspora ports',
    'Zheng He',
  ],
  objectives: [
    'Read the monsoon system as the ocean\u2019s timetable: a reversal every 6 months (12 // 2 = 6), the southwest peak of June to September sailing toward India, the northeast peak of December to March sailing home',
    'Name the port chain from East Africa to the South China Sea: the Swahili coast, Gujarat, Calicut, Malacca and Hormuz, each with its cargo and its speciality',
    'Explain diaspora merchant communities as the network\u2019s software: the resident strangers who turned a chain of ports into one working system',
    'Price the fleet-scale gap: the 120 m treasure ship against Columbus\u2019s 26 m Santa Maria, a ratio of 120 \u00f7 26 \u2248 4.6',
    'Do the monsoon round-trip arithmetic: two 4-month sailing legs around a waiting winter, so one round voyage costs about one year',
    'Track the Zheng He window: 1433 \u2212 1405 = 28 years, seven voyages, 28 // 7 = 4 years of average spacing, fleets of 200 to 300 ships and crews of 27,000 to 28,000',
  ],
  prerequisites: ['wh-silk-roads-and-the-medieval-world'],
  sources: ['wh-web-monsoon', 'wh-ncert-canon', 'wh-survey-ground'],
  blocks: [
    { kind: 'heading', text: 'The sea\u2019s big network' },
    { kind: 'para', text: 'Chapter 2 opened on roads: strings of caravanserais, camels and oasis towns carrying silk and paper across Eurasia. This chapter opens on water, and the contrast is the point. The Indian Ocean is the largest network the premodern world ever ran \u2014 a single connected sea-space reaching from East Africa to the South China Sea \u2014 and it needed no camel, no oasis and no wagon road. Its highway was the surface of the ocean itself, its vehicle was the dhow, and its timetable was written into the sky. A merchant could board at a Somali port, change ships twice and discharge cargo at a Chinese one; the route was as regular as any caravan route and many times cheaper per ton, because the sea charges nothing for a right of way.' },
    { kind: 'para', text: 'The timetable is the first thing to understand, because everything else in the lesson hangs off it. Winds over the Indian Ocean reverse direction on a fixed seasonal schedule: they blow one way for roughly half the year and the opposite way for the other half. That reversal, called the monsoon, turns the ocean into a scheduled system \u2014 sail east on one set of winds, wait, sail home on the other. A round voyage therefore costs about one year, and no captain, king or caliph could shorten it by force of will. Empires could tax the trade and fleets could escort it, but the calendar itself belonged to the atmosphere. This is the chapter\u2019s quiet thesis: the biggest network on earth ran on a timetable no empire controlled.' },
    { kind: 'para', text: 'Along that timetable grew a chain of ports, each with a speciality the next one wanted. The Swahili city-states of the African shore exported gold and ivory; Gujarat wove the textiles everyone sailed for; Calicut loaded the pepper that made food worth eating from Lisbon to Jakarta; Malacca guarded the strait where the ocean narrows toward China; Hormuz stood at the mouth of the Persian Gulf where the sea lanes meet the Silk Road\u2019s western ends. No single state owned the chain. Instead, at every port, lived communities of resident foreign merchants \u2014 the diaspora \u2014 who spoke the languages, knew the laws and vouched for one another across the whole ocean. Ports were the hardware; the diaspora communities were the network\u2019s software.' },
    { kind: 'para', text: 'Then there is the scale of the machine that patrolled it. Between 1405 and 1433 the Ming empire sent seven fleets into this ocean under the commander Zheng He \u2014 two hundred to three hundred ships, crews of twenty-seven to twenty-eight thousand, flagships around 120 m long. Set that against Columbus\u2019s Santa Maria at about 26 m: the treasure ship was 4.6 times its length, and Columbus sailed the ocean eighty years later. And the largest fleet in the world did not conquer a single port \u2014 its normal weapon was size. This lesson builds that machine piece by piece: first the winds, then the coasts, then the ports, then the fleet. Figure 1 previews the wheel that turns it all: the monsoon year.' },
    { kind: 'para', text: 'Preview the machinery before building it, so the sections have names to attach to. The winds and the dhow come first, because they are the ocean\u2019s engine and its vehicle. Then the Swahili coast and Kilwa, because the African shore is where the chain touches the continent with the richest export waiting inland. Then the port chain proper \u2014 Gujarat, Calicut, Malacca, Hormuz \u2014 and the diaspora communities that made it one machine instead of four harbors. Then the fleet: the largest thing any state ever floated through the system, and the clearest proof that the system was bigger than any state. Keep the distinction in view throughout: the network is the ocean\u2019s; the visitors are the empires\u2019.' },
    { kind: 'heading', text: 'The monsoon\u2019s timetable' },
    { kind: 'callout', tone: 'definition', title: 'Monsoon', text: 'A seasonal wind system that reverses direction about every six months. In the Indian Ocean the southwest monsoon blows from Africa toward India (its peak runs June to September), and the northeast monsoon blows from India back toward Africa (its peak runs December to March). The reversal is why a round voyage \u2014 out and home \u2014 takes about one year.' },
    { kind: 'para', text: 'Start with the arithmetic, because it is short. The year has 12 months; the monsoon splits that year into two opposite sailing seasons, so the reversal comes every 12 // 2 = 6 months. One season\u2019s peak belongs to the southwest monsoon: June to September, a 4-month window of steady winds blowing from the African and Arabian coasts toward India. Sailors call it fair for the eastward run because it pushes a lateen-sailed dhow precisely the way the trade wants to go \u2014 toward the pepper ports of India and beyond. Ride those winds and the ocean behaves like a conveyor belt with India as the destination.' },
    { kind: 'para', text: 'The opposite peak belongs to the northeast monsoon: December to March, the months 12, 1, 2 and 3 \u2014 again a 4-month window \u2014 with winds that blow back toward Africa and Arabia. The design of the whole ocean falls out of those two windows. A captain leaving the Swahili coast in June rode the southwest monsoon east, arrived in India or beyond before the winds failed, then waited out the reversal \u2014 the wintering that every account of Indian Ocean trade mentions \u2014 and caught the northeast monsoon home in the new year. Two 4-month legs plus a waiting season: the round voyage comes to about one year, and the numbers make the calendar inescapable.' },
    { kind: 'para', text: 'This is why the trade feels so regular. Caravan traffic on the silk roads moved when politics allowed and starved when it did not; the ocean moved on a clock. Ports could predict the sailing season the way modern airports predict a flight schedule, and whole economies \u2014 shipwrights, rope-makers, money-changers, innkeepers \u2014 organized their year around the two windows. The monsoon also set the limits of state power. A ruler could command a harbor, but he could not command the wind to blow west in July, so the network\u2019s rhythm was never any empire\u2019s creation. Figure 1 lays the wheel out: read it as the ocean\u2019s calendar with two colored arcs.' },
    { kind: 'figure', caption: 'The monsoon-calendar wheel: the southwest monsoon\u2019s June-to-September peak (4 months) sails toward India, the northeast monsoon\u2019s December-to-March peak (months 12, 1, 2 and 3 = 4 months) sails home, and the reversal comes every 6 months \u2014 12 // 2 = 6 \u2014 so one round voyage costs about one year.', svg: wh4AF1() },
    { kind: 'para', text: 'The calendar even priced information. Because every sailor on the ocean read the same wheel, the sailing season doubled as the news season: fleets, letters and market rumors moved on the same wind schedule as the pepper and the cloth, arriving in seasonal pulses rather than as a trickle. A port\u2019s busiest weeks sat where the monsoon pivots, and its quiet weeks sat in the waiting between windows \u2014 so the ocean\u2019s commerce breathed on a six-month rhythm, 12 // 2 = 6, inhaling eastbound cargo and exhaling westbound. No ruler set that rhythm, every port shared it, and any merchant who learned to read it could trade across the whole ocean with the confidence the old caravans never enjoyed on land.' },
    { kind: 'para', text: 'One more instrument belongs in this section: the dhow, the workhorse hull of the whole system. A dhow carried lateen (triangular) sails set on a sloping yard, a rig that could squeeze closer to the wind than a square rig and handle the monsoon\u2019s steady seasonal breezes without rowing crews. Hulls were sewn \u2014 planks stitched with cord rather than fastened with iron nails \u2014 which made them light, flexible and repairable at any port that had coconut fiber. The dhow mattered because the network\u2019s scale came from many medium hulls, not a few giants: hundreds of dhows rode each monsoon season, linking the same ports the great state fleets would later visit.' },
    { kind: 'para', text: 'The two windows also structured power at the ports. Whoever controlled a harbor controlled the only fixed thing in the whole system \u2014 everything else, ships and cargo and sailors, was always about to leave on the next wind. So port rulers taxed at the dock, not on the ocean: duties, anchorage fees, storage rents and the brokerages of the resident merchants were collected where the ships stood still. That is why the lesson\u2019s ports are political units at all \u2014 the monsoon decides when trade happens, so sovereignty lives in the place where trade pauses. Watch this logic recur at Malacca, the port that monetized a choke point rather than a coast.' },
    { kind: 'heading', text: 'The Swahili coast and Kilwa' },
    { kind: 'para', text: 'Run the monsoon wheel eastward from Africa and the first link in the port chain is the Swahili coast: a string of Muslim trading city-states along the shore of what is now Kenya and Tanzania \u2014 the lesson names Mogadishu, Malindi, Mombasa and Kilwa. Each was a port with its own ruler, its own stone buildings and its own treasury, independent in politics and unified in business. They shared the same wind schedule, the same customers and the same language of trade, which is why historians treat the coast as one system rather than one kingdom. The city-states lived on the seam between two economies: the African interior that produced gold and ivory, and the Indian Ocean that paid for both.' },
    { kind: 'para', text: 'Kilwa, on the southern stretch of the coast, is the system\u2019s clearest success story. Its fortune was gold \u2014 specifically the gold of Great Zimbabwe, the stone-walled inland power that flourished from about 1100 to 1450. Great Zimbabwe\u2019s gold flowed down to the coast through Kilwa\u2019s outpost at Sofala, and from there into the ocean market as an export the whole chain wanted. That gold trade helped make Kilwa the most prosperous of the Swahili cities, overtaking its northern rival Mogadishu \u2014 a ranking reversal driven purely by access to one commodity from one interior. Figure 2 sketches the coast and the gold road: the inland walls, the outpost, the ports.' },
    { kind: 'figure', caption: 'The Swahili-coast schematic: the city-states Mogadishu, Malindi, Mombasa, Kilwa and Sofala strung along the African shore, with Great Zimbabwe (c. 1100 to 1450) sending its gold down through Sofala \u2014 the flow that made Kilwa the most prosperous port, overtaking Mogadishu.', svg: wh4AF2() },
    { kind: 'para', text: 'The coast also built its own culture out of the trade it carried. The Swahili language \u2014 a Bantu grammar carrying a large Arabic vocabulary \u2014 grew up as precisely the instrument a network of resident strangers needs: a trading language no one\u2019s mother tongue owned. Islam arrived the same way the goods did, by sea, carried by the merchant diaspora that settled in every port; the coast\u2019s mosques, tombs and coral-stone houses belong to the Indian Ocean world as much as to Africa. Note what this section\u2019s evidence adds up to: the Swahili cities were not a periphery waiting for visitors. They ran the African shore\u2019s end of the network \u2014 and the gold that made Kilwa rich made the ocean\u2019s whole southern circuit richer.' },
    { kind: 'para', text: 'Keep the geography honest as well: the coast is long, and the ports play different roles in it. Mogadishu, Malindi and Mombasa anchored the northern shore; Kilwa and its Sofala outlet commanded the southern gold route. A captain working the monsoon calendar could call at several in one season because the leg between them is short compared with the oceanic crossing to India. That short-hop structure mattered later, when the Ming fleet arrived needing wood, water and pilots: the Swahili coast was where the state-sized fleet could resupply while its cargo moved through the same city-states that had run the shore for centuries.' },
    { kind: 'para', text: 'Why city-states, and not a coastal empire? The monsoon supplies the answer. A state that lives on the wind\u2019s schedule gains little by conquering its neighbors along the shore \u2014 the same winds serve every port \u2014 but it gains a great deal by perfecting one harbor\u2019s services, storage and connections into the interior. So the coast specialized instead of unifying: each city ruled its own stretch, competed on pilotage and warehousing and trust, and the ocean linked them into one system from above. Political fragmentation sat on top of commercial unity, which is exactly the pattern the diaspora software elsewhere in this lesson explains: what held the network together was never a flag but a timetable and a class of resident strangers.' },
    { kind: 'para', text: 'Gold is also this section\u2019s proof about direction of flow, and the direction is the evidence. The stone walls of Great Zimbabwe rose inland; the gold moved seaward; the wealth that made Kilwa the coast\u2019s richest city accumulated at the outlet. That one-way traffic \u2014 inland power to coastal funnel to ocean market \u2014 is the shape every interior-plus-shore pair in this chapter takes, and it explains why the coastal cities cared so much about controlling the last miles of the route rather than the whole river of trade. Kilwa\u2019s story in one line: it did not dig the gold, it owned the door the gold had to leave through \u2014 Sofala \u2014 and doors, not mines, tax best.' },
    { kind: 'heading', text: 'The port chain from Africa to China' },
    { kind: 'para', text: 'Now ride the wheel east and name the stops, because the exam wants this chain as a list you can reconstruct from memory. Gujarat, on India\u2019s northwest coast, was the textile workshop of the ocean: its cotton cloth sold from East Africa to Indonesia, and it functions in the chain as the western anchor where African raw materials met Indian manufacture. Calicut, down the Malabar coast, was the pepper port \u2014 the spice market whose name became a European byword for a rich trading city. Each port had a specialty, and the specialties were complementary: that complementarity, not any empire\u2019s plan, is what made the chain a chain.' },
    { kind: 'para', text: 'Farther east the chain narrows to a single throat. Malacca, on the strait between the Malay Peninsula and Sumatra, was founded about 1400 by Parameswara, a Sumatran prince who fled Singapura after a Majapahit attack, and it grew in barely a generation into the choke point of the whole ocean: every ship bound between India and the Spice Islands or China passed its strait. West of India the chain\u2019s fourth landmark is Hormuz, at the mouth of the Persian Gulf \u2014 the hinge where the sea network meets the old land routes, and a byword in its own day for wealth gathered from many shores. Figure 3 lays the four out on one axis with the two monsoon legs as arrows: Gujarat, Calicut, Malacca, Hormuz.' },
    { kind: 'para', text: 'What turned a list of ports into one working network was the people who lived in them. At every link of the chain \u2014 Gujaratis in Malacca, Arabs in Calicut, Chinese in Calicut and Hormuz, Persians and Indians everywhere \u2014 resident communities of foreign merchants ran the day-to-day business: warehousing, credit, dispute settlement, marriage alliances with local elites. Historians of the ocean call these the diaspora merchant communities, and the metaphor in this lesson is exact: they were the network\u2019s software, the layer that let a stranger\u2019s cargo be trusted, insured and sold in a port whose language and law he did not share. Hardware without software is a pile of parts; ports without diasporas are just harbors.' },
    { kind: 'para', text: 'The diaspora also explains the network\u2019s resilience. No single state owned the chain, so no single collapse could break it: when a sultan raised duties at one port, trade bent toward a neighbor; when a dynasty fell, the resident merchants stayed and did business with the successor. Malacca is the case that proves the rule \u2014 founded c. 1400, it was younger than Zheng He\u2019s first voyage, yet the fleet treated it as a regular stop because the diaspora there made the port work regardless of politics. Hold that thought for the next section, where a fleet of 200 to 300 ships arrives at these ports and changes none of their constitutions.' },
    { kind: 'figure', caption: 'The port-chain map: the four landmarks on one axis \u2014 Gujarat (fine textiles), Calicut (pepper), Malacca (the strait choke point, founded c. 1400) and Hormuz (the Persian Gulf mouth) \u2014 joined by the two monsoon legs, with the diaspora communities as the software running every port.', svg: wh4AF3() },
    { kind: 'para', text: 'A captain working the chain rarely sailed it end to end; the smarter trade completed cargo at every stop. Cloth out of Gujarat sold for pepper at Calicut; pepper carried east sold for the goods the strait ports gathered; and the return legs loaded what each stop wanted from the next one west. Every leg paid, because every port was both a market and a warehouse \u2014 and the monsoon\u2019s fixed calendar let a captain plan the whole sequence a year ahead. This is what the diaspora made possible: a stranger with letters of introduction could assemble a full-ocean cargo one port at a time, never sailing blind. Figure 3 is the route map for that sequence.' },
    { kind: 'heading', text: 'The fleet that did not conquer' },
    { kind: 'para', text: 'In 1405 the Ming empire launched the largest fleet the Indian Ocean had ever seen, commanded by Zheng He, and kept sending it for 28 years \u2014 1433 \u2212 1405 = 28 \u2014 across seven voyages. Do the spacing arithmetic: 28 // 7 = 4, so on average a fleet sailed every 4 years, each one a state-sized expedition with crews of 27,000 to 28,000 men. The fleet visited the chain this lesson has been building \u2014 Calicut, Hormuz, Malacca, and on the longest voyages the Swahili coast itself \u2014 carrying porcelain, silk and the emperor\u2019s letters, and bringing home envoys, exotic animals and tribute.' },
    { kind: 'para', text: 'Scale it against what most readers half-remember, and the numbers get louder. The largest treasure ships ran about 120 m (400 ft) in length; Columbus\u2019s flagship, the Santa Maria, ran about 26 m (85 ft). The ratio is 120 // 26 \u2248 4.6 \u2014 the Ming flagship was roughly 4.6 times the length of the ship that \u201cdiscovered\u201d the Americas eighty-seven years later (Columbus sailed in 1492; da Gama reached Calicut in 1498, which is 1498 \u2212 1405 = 93 years after Zheng He\u2019s first voyage). Figure 4 draws the two hulls to scale; the picture is the argument. A 120 m wooden ship was less a transport than a floating palace, and it announced the state that built it.' },
    { kind: 'figure', caption: 'The fleet-scale diagram: the Ming treasure ship of about 120 m (400 ft) against Columbus\u2019s Santa Maria of about 26 m (85 ft), a ratio of 120 \u00f7 26 \u2248 4.6 \u2014 with the fleet census of 200 to 300 ships, crews of 27,000 to 28,000, and seven voyages across 28 years (1405 to 1433, one every 4 years on average).', svg: wh4AF4() },
    { kind: 'para', text: 'Now the puzzle in the section\u2019s title: this enormous fleet did not conquer ports. Its normal weapon was size \u2014 the arrival of 200 to 300 ships and 27,000 men negotiated without a fight, because the fleet\u2019s purpose was recognition and trade, not occupation. Zheng He\u2019s expeditions fought (a pirate fleet off Sumatra was destroyed) and occasionally coerced, but they left no governors, no garrisons and no tax administration along the chain; ports that received the fleet kept their own rulers. Compare that with what follows in chapter 5: the Portuguese, arriving with a fraction of the tonnage, built a trading-post empire of forced ports and sea control. The Ming fleet is the great exception in the age of sail \u2014 the biggest machine on the ocean, run as diplomacy.' },
    { kind: 'para', text: 'And then the fleet stopped. After 1433 the Ming court turned its money inward and the ships rotted; the network kept running without them, because the network had never depended on the fleet \u2014 it ran on the monsoon calendar and the diaspora, both of which stayed. That is the right way to read the episode: the treasure voyages were the largest possible decoration on a system whose real machinery was commercial and self-moving. The wheel in Figure 1, the coast in Figure 2 and the chain in Figure 3 carry the trade; the fleet in Figure 4 shows what one empire looked like when it arrived inside a network it could schedule but never own.' },
    { kind: 'para', text: 'The fleet, in other words, is evidence about the network more than about the fleet itself. Seven voyages across 28 years, each sailing a fixed circuit of ports on a fixed wind calendar, could only run because the infrastructure already existed: pilots who knew the coasts, harbors that could water and repair two hundred to three hundred ships, merchants in every roadstead who spoke the fleet\u2019s interpreters\u2019 languages. Read the 27,000-man crew lists as a census of the network\u2019s capacity rather than of Ming ambition \u2014 no state can improvise that kind of reception at four or five stops per voyage. The empire built the ships; the monsoon and the diaspora built everything the ships sailed into.' },
    { kind: 'callout', tone: 'insight', title: 'A timetable no empire controls', text: 'The through-line of this lesson is a network that outpowers every state that touches it. The monsoon reversal \u2014 12 // 2 = 6 months, two 4-month peak windows \u2014 sets the schedule; the Swahili city-states, Kilwa\u2019s Sofala gold route, Gujarat, Calicut, Malacca and Hormuz set the stations; the diaspora communities set the software. Even Zheng He\u2019s fleet of 200 to 300 ships, 4.6 times longer than Columbus\u2019s flagship, moves inside that schedule instead of rewriting it: it sails when the winds allow, winters when they do not, and departs no garrisons behind. That is why this chapter\u2019s ocean feels modern: the biggest network on earth already ran on shared infrastructure no single owner controlled.' },
    { kind: 'example', title: 'How a monsoon round voyage ran', steps: [
      'Step 1 \u2014 Pick the port and the season: a merchant on the Swahili coast loads for India and waits for the southwest monsoon\u2019s peak, June to September (a 4-month window), because those winds blow toward India.',
      'Step 2 \u2014 Ride the SW monsoon east: sail with the reversal at your back, arriving at Calicut or beyond while the seasonal winds still hold \u2014 the leg the ocean\u2019s conveyor belt does for free.',
      'Step 3 \u2014 Winter at the destination: the winds reverse about every 6 months (12 // 2 = 6), so the cargo sells while the ship waits out the change; the wintering is not delay, it is the timetable.',
      'Step 4 \u2014 Ride the NE monsoon home: from December to March (months 12, 1, 2, 3 = 4 months), the northeast winds blow back toward Africa and Arabia, and the dhow rides them west.',
      'Step 5 \u2014 Total the calendar: SW out (4 months) + wintering + NE home (4 months) \u2248 one round voyage = about one year; Figure 5 sketches the three legs on one line.',
    ], answer: 'One monsoon round voyage \u2014 out on the southwest monsoon, wintering, home on the northeast \u2014 costs about one year.' },
    { kind: 'callout', tone: 'exam', title: 'Where this is examined', text: 'The AP World History Unit 2 frame \u2014 networks of exchange \u2014 carries this material as topic 2.3, \u201cExchange in the Indian Ocean\u201d: expect prompts on the monsoon system as the ocean\u2019s engine, the growth of port cities (Malacca, Calicut, Kilwa) and the role of diaspora merchant communities. The NCERT class-11 Themes register treats the Indian Ocean as the classic case of sea-borne trade shaping towns and languages \u2014 name the Swahili coast and its city-states. The UPSC GS-I medieval register asks for the chain with its cargoes \u2014 Gujarat textiles, Calicut pepper, Malacca\u2019s strait, Hormuz\u2019s gulf mouth \u2014 and for Zheng He\u2019s voyages with the arithmetic done cold: 1433 \u2212 1405 = 28 years, seven voyages, 28 // 7 = 4.' },
    { kind: 'callout', tone: 'warn', title: 'Three misconceptions to drop', text: 'First, monsoon does not mean rain here \u2014 it means the wind reversal itself (12 // 2 = 6); the rains are its land-side shadow, and the trade sails on the winds. Second, the treasure fleet did not conquer the Indian Ocean: 200 to 300 ships and crews of 27,000 to 28,000 negotiated with size, left no garrisons, and the ports kept their rulers \u2014 conquest arrives in chapter 5 with far smaller ships. Third, Malacca was not an ancient port when the fleet met it: founded c. 1400 by Parameswara, it was about five years old (1405 \u2212 1400 = 5) at the first voyage, and it fell to the Portuguese in 1511, 111 years after its founding.' },
    { kind: 'para', text: 'One comparison belongs in this section because examiners love it: continuity. The Portuguese who arrived at the end of the century did not introduce long-distance ocean trade to Africa or Asia \u2014 they entered a network that had been scheduling itself for centuries, and da Gama\u2019s landing at Calicut in 1498 came 93 years after Zheng He\u2019s first voyage had opened the same window. What the newcomers changed was the method of control, not the existence of the trade: where the Ming used size inside the system, the Portuguese would use fortification against it. Keep that contrast ready \u2014 it is the hinge this chapter leaves for chapter 5.' },
    { kind: 'terms', items: [
      { term: 'Monsoon', def: 'The seasonal wind system of the Indian Ocean that reverses about every 6 months (12 // 2 = 6): southwest winds peak June to September and sail toward India; northeast winds peak December to March and sail home. It is the ocean\u2019s timetable.' },
      { term: 'Dhow', def: 'The lateen-sailed, often sewn-plank ship of the Indian Ocean trade; the medium hull whose numbers \u2014 not size \u2014 gave the network its scale, riding each monsoon window between ports.' },
      { term: 'Swahili coast', def: 'The string of Muslim trading city-states on Africa\u2019s Indian Ocean shore \u2014 Mogadishu, Malindi, Mombasa, Kilwa \u2014 independent in politics, unified by wind, business and a common trading language.' },
      { term: 'Kilwa', def: 'The Swahili city-state whose gold trade with Great Zimbabwe \u2014 through its outpost at Sofala \u2014 made it the coast\u2019s most prosperous port, overtaking Mogadishu.' },
      { term: 'Sofala', def: 'Kilwa\u2019s gold outpost on the southeastern shore: the coastal funnel through which Great Zimbabwe\u2019s gold entered the Indian Ocean market.' },
      { term: 'Great Zimbabwe', def: 'The stone-walled inland power that flourished c. 1100\u20131450 and supplied the gold whose flow through Sofala enriched Kilwa and the southern ocean circuit.' },
      { term: 'Gujarat', def: 'India\u2019s northwest textile workshop and the western anchor of the port chain; its cotton cloth was the ocean\u2019s everyday money-good, sold from Africa to Indonesia.' },
      { term: 'Calicut', def: 'The pepper port of India\u2019s Malabar coast \u2014 the spice market of the chain, and the port da Gama reached in 1498, 93 years after Zheng He\u2019s first voyage.' },
      { term: 'Malacca', def: 'The strait choke point founded c. 1400 by Parameswara, a Sumatran prince who fled Singapura after a Majapahit attack; five years later the first treasure voyage sailed past it.' },
      { term: 'Hormuz', def: 'The port at the mouth of the Persian Gulf, where the ocean network met the old land routes \u2014 the chain\u2019s western hinge and a byword for gathered wealth.' },
      { term: 'Diaspora', def: 'The resident communities of foreign merchants at every port \u2014 the network\u2019s software \u2014 who provided trust, credit and local knowledge across a chain no state owned.' },
      { term: 'Zheng He', def: 'The Ming commander of the treasure fleets: seven voyages in 28 years (1405\u20131433), fleets of 200 to 300 ships, crews of 27,000 to 28,000, flagships about 120 m \u2014 and not one port conquered.' },
    ] },
    { kind: 'formula', name: 'The reversal law', latex: '12 // 2 = 6', note: 'the monsoon reverses every 6 months: the year splits into two opposite sailing seasons' },
    { kind: 'formula', name: 'The round-voyage law', latex: 'SW out + NE back = 1 year', note: 'June to September toward India, December to March home \u2014 two 4-month peak legs around a waiting winter' },
    { kind: 'formula', name: 'The fleet window', latex: '1433 - 1405 = 28', note: 'seven voyages across 28 years, so 28 // 7 = 4 years of average spacing' },
    { kind: 'formula', name: 'The scale ratio', latex: '120 / 26 \u2248 4.6', note: 'the treasure ship\u2019s length against Columbus\u2019s Santa Maria, rounded to one decimal place' },
    { kind: 'formula', name: 'The founding gap', latex: '1405 - 1400 = 5', note: 'Malacca was founded c. 1400, five years before Zheng He\u2019s first voyage' },
    { kind: 'quiz', title: 'Self-check quiz', items: [
      { q: 'The Indian Ocean\u2019s sailing schedule is set by a wind system that reverses direction on a fixed seasonal cycle. Which system is it?', options: ['the Atlantic\u2019s northeast trade winds', 'the monsoon, reversing about every six months between a southwest and a northeast peak', 'the year-round westerlies of the roaring forties', 'the daily land-and-sea breezes of the Red Sea'], answer: 1, explain: 'The monsoon is the pinned system: 12 // 2 = 6, with the southwest peak of June to September sailing toward India and the northeast peak of December to March sailing home. Option (a) names Atlantic trade winds that never reverse; option (c) names a latitudinal wind belt with no six-month reversal; option (d) names a daily coastal cycle, not a seasonal timetable. Only the monsoon makes a round voyage cost about one year.' },
      { q: 'Which Swahili city-state grew so rich on Great Zimbabwe\u2019s gold that it overtook Mogadishu as the most prosperous port of the coast?', options: ['Mogadishu, the northern port', 'Malindi, the northern harbor', 'Mombasa, the deep harbor', 'Kilwa, the gold gateway'], answer: 3, explain: 'Kilwa is the pinned answer: gold from Great Zimbabwe, shipped through its outpost at Sofala, helped make it the most prosperous Swahili city, overtaking Mogadishu. Option (a) is the city that was overtaken; option (b) and option (c) are pinned as coast ports but carry no gold-route story. The ranking reversal follows the gold, and the gold route ran through Kilwa.' },
      { q: 'Through which coastal outpost did Great Zimbabwe\u2019s gold reach Kilwa and the Indian Ocean market?', options: ['Mogadishu', 'Malindi', 'Sofala', 'Mombasa'], answer: 2, explain: 'Sofala is pinned as Kilwa\u2019s gold outpost on the southeastern shore \u2014 the funnel through which the inland walls\u2019 gold (Great Zimbabwe flourished c. 1100 to 1450) entered ocean trade. Mogadishu and Malindi anchor the northern coast with no gold-route role; Mombasa is a harbor on the same shore but not the gold outlet. The city\u2019s rise tracks Sofala\u2019s cargo.' },
      { q: 'Which port, founded around 1400 by Parameswara after he fled Singapura, grew at the strait choke point that every India-to-China trader had to pass?', options: ['Malacca', 'Calicut', 'Hormuz', 'Gujarat'], answer: 0, explain: 'Malacca is the pinned founding: c. 1400, by Parameswara, a Sumatran prince driven from Singapura by a Majapahit attack, at the strait that funnels the whole chain \u2014 five years before Zheng He\u2019s first voyage. Calicut is the pepper port, Hormuz the Persian Gulf mouth, Gujarat the textile anchor; none sits at the strait. The choke-point geography is Malacca\u2019s alone.' },
      { q: 'Who commanded the Ming treasure fleets \u2014 seven voyages between 1405 and 1433, with crews of 27,000 to 28,000 \u2014 without conquering a single port?', options: ['Vasco da Gama', 'Zheng He', 'Parameswara', 'Christopher Columbus'], answer: 1, explain: 'Zheng He is the pinned commander: 1433 \u2212 1405 = 28 years, seven voyages, 28 // 7 = 4 years of average spacing, fleets of 200 to 300 ships and flagships about 120 m long \u2014 with size, not conquest, as the normal weapon. Da Gama reached Calicut only in 1498, 93 years after the first voyage; Parameswara founded Malacca; Columbus commanded the 26 m Santa Maria. The fleet that did not conquer was Zheng He\u2019s.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Name the four landmark ports of the ocean chain and the speciality each one sold to the network.', solution: [
          'Sol. Work along the chain from the west, port by port.',
          'Now the western anchor: Gujarat, the textile workshop whose cloth sold from Africa to Indonesia.',
          'Then the pepper port: Calicut on India\u2019s Malabar coast, the chain\u2019s spice market.',
          'So the eastern pair: Malacca at the strait choke point (founded c. 1400), and Hormuz at the mouth of the Persian Gulf.',
          'Hence the chain reads Gujarat = textiles, Calicut = pepper, Malacca = the strait, Hormuz = the gulf mouth.',
        ], answer: 'Gujarat textiles; Calicut pepper; Malacca the strait choke point; Hormuz the Persian Gulf mouth' },
        { q: 'List the four Swahili city-states this lesson names, and say which two are linked by the gold route.', solution: [
          'Sol. Recall the African shore\u2019s string of trading city-states.',
          'Now the northern pair and the harbor: Mogadishu, Malindi and Mombasa.',
          'Then the southern lord: Kilwa, the most prosperous of the coast after the gold arrived.',
          'So the gold route links Kilwa to Great Zimbabwe through its outpost at Sofala.',
          'Hence the four are Mogadishu, Malindi, Mombasa and Kilwa \u2014 with Kilwa and Sofala carrying Great Zimbabwe\u2019s gold.',
        ], answer: 'Mogadishu, Malindi, Mombasa, Kilwa; the gold route runs Kilwa \u2013 Sofala \u2013 Great Zimbabwe' },
        { q: 'Which monsoon carries a dhow from Africa toward India, and in which months does that leg\u2019s peak run?', solution: [
          'Sol. Match direction to wind: toward India means the winds blow from the southwest.',
          'Now the season: the southwest monsoon\u2019s peak runs June to September.',
          'Then count the months: June, July, August, September = 4 months.',
          'So the eastward leg rides the SW monsoon of June to September \u2014 a 4-month window.',
          'Hence the answer: the southwest monsoon, peaking June to September, carries the dhow toward India.',
        ], answer: 'the southwest monsoon, June to September = 4 months' },
      ] },
      { level: 'L2', questions: [
        { q: 'Show the monsoon\u2019s reversal arithmetic: in how many months does the wind system reverse, and what division gives it?', solution: [
          'Sol. The year has 12 months and the monsoon splits it into two opposite sailing seasons.',
          'Now divide: 12 // 2 = 6.',
          'Then read the quotient: a reversal about every 6 months.',
          'So each half-year holds one season\u2019s peak \u2014 the southwest window and the northeast window.',
          'Hence the reversal law: 12 // 2 = 6 months between direction changes.',
        ], answer: '12 // 2 = 6 months' },
        { q: 'A dhow sails east on the SW monsoon, winters at its destination, and rides the NE monsoon home. Show that the round voyage costs about one year.', solution: [
          'Sol. Split the voyage into its two sailing legs and the waiting between them.',
          'Now the out leg: the SW monsoon\u2019s peak, June to September, is a 4-month window.',
          'Then the home leg: the NE monsoon\u2019s peak, December to March (months 12, 1, 2, 3), is again 4 months.',
          'So the two 4-month legs plus the wintering between them fill the calendar \u2014 the waiting is the reversal, 12 // 2 = 6 months at work.',
          'Hence one round voyage = about one year, as the timeline figure shows: SW out, winter, NE home.',
        ], answer: 'SW out (4 months) + winter + NE home (4 months) = about one year', figures: [
          { caption: 'The monsoon round-trip timeline for the solution: sail east on the SW monsoon (Jun to Sep = 4 months), winter at the destination, sail home on the NE monsoon (Dec to Mar = 4 months) \u2014 about one year end to end.', svg: wh4AF5() },
        ] },
        { q: 'Count the northeast monsoon\u2019s peak months, and check that they mirror the southwest peak\u2019s length.', solution: [
          'Sol. List the NE peak months: December, January, February, March.',
          'Now count them: months 12, 1, 2 and 3 \u2014 four months in all.',
          'Then list the SW peak for comparison: June to September, months 6 to 9.',
          'So both peaks are 4-month windows, one per half of the 12-month year.',
          'Hence the NE peak = 4 months (Dec, Jan, Feb, Mar), mirroring the SW\u2019s 4 \u2014 two equal windows around a 6-month reversal.',
        ], answer: 'December, January, February, March = 4 months, mirroring June to September = 4' },
      ] },
      { level: 'L3', questions: [
        { q: 'Compute the length of the Zheng He window and the average spacing between his seven voyages.', solution: [
          'Sol. The window runs from the first voyage in 1405 to the last in 1433.',
          'Now the span: 1433 \u2212 1405 = 28 years.',
          'Then the spacing: seven voyages across those 28 years, so 28 // 7 = 4.',
          'So on average one fleet sailed every 4 years, each with crews of 27,000 to 28,000.',
          'Hence the window is 28 years and the average spacing is 4 years \u2014 as the window-bar figure shows.',
        ], answer: '1433 \u2212 1405 = 28 years; 28 // 7 = 4 years of average spacing', figures: [
          { caption: 'The Zheng He window bar for the solution: 1405 to 1433 = 28 years, seven voyage ticks about 4 years apart, fleets of 200 to 300 ships and crews of 27,000 to 28,000.', svg: wh4AF6() },
        ] },
        { q: 'Malacca was founded c. 1400 and Zheng He\u2019s first voyage sailed in 1405. Compute the gap, and state what it says about the port\u2019s age when the fleet first passed.', solution: [
          'Sol. Two pinned dates, one subtraction: 1405 \u2212 1400.',
          'Now the arithmetic: 1405 \u2212 1400 = 5 years.',
          'Then read it: Malacca was about five years old when the first treasure voyage sailed past its strait.',
          'So the chain\u2019s choke point was younger than the fleet that called there \u2014 and the diaspora made it work anyway.',
          'Hence the founding gap is 5 years: a port founded c. 1400 hosting the greatest fleet on the ocean from 1405.',
        ], answer: '1405 \u2212 1400 = 5 years' },
        { q: 'Da Gama reached Calicut in 1498. How many years after Zheng He\u2019s first voyage was that?', solution: [
          'Sol. Both events anchor on the first treasure voyage of 1405.',
          'Now subtract: 1498 \u2212 1405.',
          'Then the arithmetic: 1498 \u2212 1405 = 93 years.',
          'So the Portuguese arrived at the pepper port 93 years after the Ming fleet first sailed the same ocean.',
          'Hence da Gama\u2019s Calicut landing came 93 years after 1405 \u2014 Europeans met a network the monsoon had already built.',
        ], answer: '1498 \u2212 1405 = 93 years' },
      ] },
      { level: 'L4', questions: [
        { q: 'Classify the treasure fleet\u2019s method: what was its normal weapon, and why did ports negotiate rather than resist?', solution: [
          'Sol. Apply the classification test: what did the fleet bring, and what did it leave?',
          'Now the scale: 200 to 300 ships and crews of 27,000 to 28,000 \u2014 the arrival alone was the argument.',
          'Then the method: size, not conquest \u2014 the fleet fought little and left no governors or garrisons.',
          'So ports kept their rulers and traded; the fleet\u2019s purpose was recognition and commerce.',
          'Hence the classification: the normal weapon was size \u2014 a 120 m flagship and 27,000 men negotiate better than an army.',
        ], answer: 'the normal weapon was size: 200 to 300 ships and 27,000 to 28,000 men, no conquest, no garrisons' },
        { q: 'Kilwa overtook Mogadishu as the coast\u2019s most prosperous port. Which commodity explains the reversal, and through which outpost did it flow?', solution: [
          'Sol. Trace the money: prosperity on the Swahili coast followed the commodity the interior supplied.',
          'Now the source: gold from Great Zimbabwe, the inland power of c. 1100 to 1450.',
          'Then the route: the gold reached the coast through Kilwa\u2019s outpost at Sofala.',
          'So Kilwa taxed and shipped the gold, and the trade made it the most prosperous Swahili city \u2014 ahead of Mogadishu.',
          'Hence the explanation: Great Zimbabwe\u2019s gold, flowing through Sofala, drove Kilwa\u2019s overtake of Mogadishu.',
        ], answer: 'Great Zimbabwe\u2019s gold, flowing through Sofala, made Kilwa overtake Mogadishu' },
        { q: 'Why does the strait make Malacca a choke point? Use the funnel logic of the schematic, and place the founding date in the fleet\u2019s timeline.', solution: [
          'Sol. Look at the geometry: between the Malay Peninsula and Sumatra the ocean narrows to one passage.',
          'Now the funnel: every ship between India and the Spice Islands or China must pass that throat.',
          'Then the city: Malacca, founded c. 1400 by Parameswara, sat exactly at the narrowing.',
          'So the fleet of 1405 passed a port about five years old \u2014 1405 \u2212 1400 = 5 \u2014 and later, in 1511, the Portuguese seized it, 1511 \u2212 1400 = 111 years after the founding.',
          'Hence the choke point\u2019s logic: geography fixes the route, Malacca fixes the port \u2014 as the schematic shows.',
        ], answer: 'the ocean narrows to one passage and Malacca (founded c. 1400) sits on it; 1405 \u2212 1400 = 5, and 1511 \u2212 1400 = 111 to the Portuguese seizure', figures: [
          { caption: 'The strait choke-point schematic for the solution: the funnel narrows to one throat, Malacca (founded c. 1400 by Parameswara) sits at the narrowing, and 1405 \u2212 1400 = 5 years before the first voyage.', svg: wh4AF7() },
        ] },
      ] },
      { level: 'L5', questions: [
        { q: 'Compare the two sailing cultures of the age: the treasure ship of about 120 m and the Santa Maria of about 26 m. Compute the ratio and state what it implies about purpose.', solution: [
          'Sol. Set the two lengths side by side: 120 m against 26 m.',
          'Now divide: 120 / 26 \u2248 4.6.',
          'Then the reading: the Ming flagship was about 4.6 times the length of Columbus\u2019s ship.',
          'So scale maps to purpose \u2014 the treasure ship was a floating palace of state diplomacy; the Santa Maria was a scouting hull.',
          'Hence the ratio 120 / 26 \u2248 4.6: the largest fleet afloat ran as diplomacy, decades before the small ships of conquest.',
        ], answer: '120 / 26 \u2248 4.6 times the length \u2014 state diplomacy against a scouting hull' },
        { q: 'Compare the two monsoon legs as one system: months, direction and what the waiting between them does for the trade.', solution: [
          'Sol. Lay the two windows side by side on the 12-month wheel.',
          'Now the SW leg: June to September, 4 months, winds toward India \u2014 the eastbound conveyor.',
          'Then the NE leg: December to March (months 12, 1, 2, 3), 4 months, winds toward Africa \u2014 the westbound conveyor.',
          'So the wintering between them is the system\u2019s pause: cargo sells while the reversal (12 // 2 = 6 months) resets the machine.',
          'Hence the two legs mirror each other \u2014 4 months out, 4 months home \u2014 and the wait between legs is what makes one round voyage = about one year.',
        ], answer: 'SW Jun to Sep (4 months) east; NE Dec to Mar (4 months) west; the wintering makes a round voyage about one year' },
      ] },
      { level: 'L6', questions: [
        { q: 'Synthesize the whole lesson in one computation chain: the reversal law, the round voyage, the fleet window with its spacing, and the founding gap of Malacca. What single sentence ties the numbers together?', solution: [
          'Sol. Run the numbers in the order the lesson built them.',
          'Now the calendar: 12 // 2 = 6 months between reversals; SW out (Jun to Sep, 4 months) and NE home (Dec to Mar, 4 months) make one round voyage = about one year.',
          'Then the fleet inside that calendar: 1433 \u2212 1405 = 28 years, seven voyages, 28 // 7 = 4 years of average spacing, 200 to 300 ships, 27,000 to 28,000 crew, 120 m flagships against 26 m (a 4.6 ratio).',
          'So the fleet\u2019s first voyage in 1405 passed a Malacca founded c. 1400 \u2014 1405 \u2212 1400 = 5 years old \u2014 and da Gama followed only in 1498, 93 years later.',
          'Hence the tying sentence: a network running on a timetable no empire controls carried even its largest visitor \u2014 a fleet that sailed the monsoon\u2019s schedule and changed none of the ports it called.',
        ], answer: '12 // 2 = 6; SW 4 + NE 4 = one year; 1433 \u2212 1405 = 28 with 28 // 7 = 4; 1405 \u2212 1400 = 5 \u2014 the monsoon\u2019s timetable carried the fleet, and the fleet changed no port' },
      ] },
    ] },
  ],
}
