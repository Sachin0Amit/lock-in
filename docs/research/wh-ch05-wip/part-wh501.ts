import type { Lesson, Block } from '../../../src/data/library/types'

/* part-wh501 — seat 5.1 'The Voyages and Their Instruments' (HSS RUN 8, task 8-1R2)
 * Solo relaunch after two empty waves. Staged saves: helpers + figure functions
 * first, then the body sections, then quiz + exercises + the lesson export. */

const c51 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f51 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const wh5ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const wh5ATxt = (x: number, y: number, s: string, size = 13, color = c51.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f51}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const wh5ALine = (x1: number, y1: number, x2: number, y2: number, color = c51.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const wh5ABox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const wh5ARect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.6): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const wh5ADot = (x: number, y: number, color = c51.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const wh5APoly = (pts: string, fill: string, stroke: string, sw = 1.6, dash = ''): string =>
  `<polygon points="${pts}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const wh5AArrow = (x1: number, y1: number, x2: number, y2: number, color = c51.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}

/* wh5A figure functions                                               */

/* F1 — the voyage ladder: 1488 to 1522                                */
const wh5AF1 = (): string => {
  const b: string[] = []
  const x0 = 90, span = 560, y1 = 1488, y2 = 1522
  const px = (yr: number): number => x0 + ((yr - y1) * span) / (y2 - y1)
  b.push(wh5ABox(190, 14, 360, 44, c51.panel, c51.ink))
  b.push(wh5ATxt(370, 42, 'The voyage ladder, 1488 to 1522', 13.5, c51.ink))
  b.push(wh5ALine(80, 170, 660, 170, c51.ink, 2.5))
  b.push(wh5ADot(px(1488), 170, c51.tealInk, 6))
  b.push(wh5ADot(px(1492), 170, c51.amber, 6))
  b.push(wh5ADot(px(1494), 170, c51.amber, 6))
  b.push(wh5ADot(px(1498), 170, c51.orange, 6))
  b.push(wh5ADot(px(1519), 170, c51.orange, 6))
  b.push(wh5ADot(px(1522), 170, c51.orange, 6))
  b.push(wh5ATxt(px(1488), 150, 'Dias: the Cape', 11.5, c51.tealInk))
  b.push(wh5ATxt(px(1492), 128, 'Columbus west', 11.5, c51.amber))
  b.push(wh5ATxt(px(1494), 150, 'Tordesillas', 11.5, c51.amber))
  b.push(wh5ATxt(px(1498), 128, 'da Gama at Calicut', 11.5, c51.orange))
  b.push(wh5ATxt(px(1519), 150, 'Magellan departs', 11.5, c51.orange))
  b.push(wh5ATxt(px(1522), 128, 'the Victoria home', 11.5, c51.orange))
  b.push(wh5ATxt(px(1488), 194, '1488', 12, c51.ink))
  b.push(wh5ATxt(px(1492), 194, '1492', 12, c51.ink))
  b.push(wh5ATxt(px(1494), 194, '1494', 12, c51.ink))
  b.push(wh5ATxt(px(1498), 194, '1498', 12, c51.ink))
  b.push(wh5ATxt(px(1519), 194, '1519', 12, c51.ink))
  b.push(wh5ATxt(px(1522), 214, '1522', 12, c51.ink))
  b.push(wh5ALine(px(1488), 236, px(1498), 236, c51.tealInk, 1.6))
  b.push(wh5ALine(px(1488), 230, px(1488), 242, c51.tealInk, 1.6))
  b.push(wh5ALine(px(1498), 230, px(1498), 242, c51.tealInk, 1.6))
  b.push(wh5ATxt((px(1488) + px(1498)) / 2, 258, 'one decade down the African coast', 11.5, c51.tealInk))
  b.push(wh5ABox(140, 274, 460, 40, c51.panel2, c51.orange))
  b.push(wh5ATxt(370, 300, 'ten years open the sea lanes, three more close the globe', 12, c51.orange))
  return wh5ASvg(740, 330, 'The voyage ladder timeline from 1488 Dias at the Cape, 1492 Columbus west, 1494 Tordesillas, 1498 da Gama at Calicut, to 1519 to 1522 the circumnavigation', b)
}

/* F2 — the Portuguese lane map: the staircase and the volta           */
const wh5AF2 = (): string => {
  const b: string[] = []
  b.push(wh5ABox(150, 14, 440, 44, c51.panel, c51.ink))
  b.push(wh5ATxt(370, 42, 'The Portuguese lane: the staircase and the volta', 13.5, c51.ink))
  b.push(wh5ALine(80, 90, 170, 120, c51.tealInk, 2, '6 5'))
  b.push(wh5ALine(170, 120, 230, 170, c51.tealInk, 2, '6 5'))
  b.push(wh5ALine(230, 170, 280, 215, c51.tealInk, 2, '6 5'))
  b.push(wh5ALine(280, 215, 330, 255, c51.tealInk, 2, '6 5'))
  b.push(wh5ALine(330, 255, 430, 330, c51.tealInk, 2, '6 5'))
  b.push(wh5ADot(80, 90, c51.tealInk, 6))
  b.push(wh5ADot(170, 120, c51.tealInk, 6))
  b.push(wh5ADot(230, 170, c51.tealInk, 4.5))
  b.push(wh5ADot(280, 215, c51.tealInk, 4.5))
  b.push(wh5ADot(330, 255, c51.tealInk, 4.5))
  b.push(wh5ADot(430, 330, c51.amber, 7))
  b.push(wh5ATxt(80, 74, 'Lisbon 1497', 11.5, c51.ink))
  b.push(wh5ATxt(170, 146, 'Ceuta 1415', 11.5, c51.ink))
  b.push(wh5ATxt(438, 354, 'the Cape of Good Hope 1488', 11.5, c51.amber, 'start'))
  b.push(wh5AArrow(330, 255, 200, 298, c51.amber, 2))
  b.push(wh5ALine(200, 298, 216, 372, c51.amber, 2, '8 6'))
  b.push(wh5AArrow(216, 372, 424, 338, c51.amber, 2))
  b.push(wh5ATxt(30, 320, 'the South Atlantic volta', 11.5, c51.amber, 'start'))
  b.push(wh5ATxt(110, 408, 'out west for the westerlies, back east around the Cape', 11.5, c51.ink, 'start'))
  b.push(wh5AArrow(430, 330, 535, 225, c51.orange, 2.5))
  b.push(wh5ADot(535, 225, c51.orange, 6))
  b.push(wh5ATxt(541, 248, 'Malindi', 11.5, c51.ink, 'start'))
  b.push(wh5AArrow(535, 225, 636, 124, c51.orange, 2.5))
  b.push(wh5ADot(636, 124, c51.orange, 7))
  b.push(wh5ATxt(636, 106, 'Calicut 1498', 11.5, c51.orange))
  b.push(wh5ABox(470, 380, 250, 40, c51.panel2, c51.orange))
  b.push(wh5ATxt(595, 398, 'the staircase gained the charts', 11.5, c51.orange))
  b.push(wh5ATxt(595, 414, 'the volta gained the winds', 11.5, c51.orange))
  return wh5ASvg(740, 440, 'The Portuguese lane map: Lisbon 1497 to Ceuta 1415 down the African coast staircase to the Cape of Good Hope 1488, the South Atlantic volta west for the westerlies, then on to Malindi and Calicut 1498', b)
}

/* F3 — the instrument panel: hulls and tools                          */
const wh5AF3 = (): string => {
  const b: string[] = []
  b.push(wh5ABox(170, 14, 400, 44, c51.panel, c51.ink))
  b.push(wh5ATxt(370, 42, 'The instrument panel: hulls and tools', 13.5, c51.ink))
  b.push(wh5ABox(50, 80, 305, 220, c51.paper, c51.tealInk))
  b.push(wh5ATxt(202, 108, 'the caravel', 13, c51.tealInk, 'middle', '700'))
  b.push(wh5ATxt(202, 134, 'shallow draft for coasting and beaches', 11.5, c51.ink))
  b.push(wh5ATxt(202, 158, 'lateen sails that hold a wind course', 11.5, c51.ink))
  b.push(wh5ATxt(202, 182, 'small hull, small crew, agile', 11.5, c51.ink))
  b.push(wh5APoly('85,255 320,255 300,280 105,280', c51.faint, c51.tealInk))
  b.push(wh5ALine(150, 255, 150, 205, c51.tealInk, 2))
  b.push(wh5ALine(240, 255, 240, 205, c51.tealInk, 2))
  b.push(wh5APoly('150,205 185,250 115,250', c51.panel, c51.tealInk))
  b.push(wh5APoly('240,205 275,250 205,250', c51.panel, c51.tealInk))
  b.push(wh5ABox(385, 80, 305, 220, c51.paper, c51.orange))
  b.push(wh5ATxt(537, 108, 'the nau (carrack)', 13, c51.orange, 'middle', '700'))
  b.push(wh5ATxt(537, 134, 'the high-capacity hold', 11.5, c51.ink))
  b.push(wh5ATxt(537, 158, 'square rig for running downwind', 11.5, c51.ink))
  b.push(wh5ATxt(537, 182, 'the Santa Maria: about 26 m', 11.5, c51.ink))
  b.push(wh5APoly('420,255 655,255 630,282 445,282', c51.faint, c51.orange))
  b.push(wh5ALine(480, 255, 480, 200, c51.orange, 2))
  b.push(wh5ALine(580, 255, 580, 200, c51.orange, 2))
  b.push(wh5ARect(455, 205, 50, 38, c51.panel, c51.orange))
  b.push(wh5ARect(555, 205, 50, 38, c51.panel, c51.orange))
  b.push(wh5ABox(50, 320, 160, 105, c51.paper, c51.tealInk))
  b.push(wh5ATxt(130, 348, 'the compass', 12, c51.tealInk, 'middle', '700'))
  b.push(wh5ATxt(130, 374, 'direction at any hour', 11.5, c51.ink))
  b.push(wh5ATxt(130, 396, 'borrowed east to west', 11.5, c51.ink))
  b.push(wh5ABox(222, 320, 160, 105, c51.paper, c51.amber))
  b.push(wh5ATxt(302, 348, 'the astrolabe', 12, c51.amber, 'middle', '700'))
  b.push(wh5ATxt(302, 374, 'latitude from the sun', 11.5, c51.ink))
  b.push(wh5ATxt(302, 396, 'or from the pole star', 11.5, c51.ink))
  b.push(wh5ABox(394, 320, 160, 105, c51.paper, c51.orange))
  b.push(wh5ATxt(474, 348, 'dead reckoning', 12, c51.orange, 'middle', '700'))
  b.push(wh5ATxt(474, 374, 'position estimated from', 11.5, c51.ink))
  b.push(wh5ATxt(474, 396, 'course, speed and time', 11.5, c51.ink))
  b.push(wh5ABox(566, 320, 160, 105, c51.paper, c51.teal))
  b.push(wh5ATxt(646, 348, 'chart and rutter', 12, c51.tealInk, 'middle', '700'))
  b.push(wh5ATxt(646, 374, 'the coastline in ink', 11.5, c51.ink))
  b.push(wh5ATxt(646, 396, 'plus written directions', 11.5, c51.ink))
  b.push(wh5ABox(140, 445, 460, 26, c51.panel2, c51.orange))
  b.push(wh5ATxt(370, 463, 'hulls that could cross, tools that could navigate', 12, c51.orange))
  return wh5ASvg(740, 480, 'The instrument panel: the caravel with lateen sails and shallow draft beside the nau with square rig and the 26 m Santa Maria anchor, over four tool cards: compass, astrolabe, dead reckoning, chart and rutter', b)
}

/* F4 — the circumnavigation timeline: 1519 to 1522                    */
const wh5AF4 = (): string => {
  const b: string[] = []
  const x0 = 90, span = 560, y1 = 1519, y2 = 1522
  const px = (yr: number): number => x0 + ((yr - y1) * span) / (y2 - y1)
  b.push(wh5ABox(180, 14, 380, 44, c51.panel, c51.ink))
  b.push(wh5ATxt(370, 42, 'The circumnavigation timeline, 1519 to 1522', 13.5, c51.ink))
  b.push(wh5ALine(80, 170, 660, 170, c51.ink, 2.5))
  b.push(wh5ADot(px(1519), 170, c51.tealInk, 6))
  b.push(wh5ADot(px(1520), 170, c51.amber, 6))
  b.push(wh5ADot(px(1521), 170, c51.red, 6))
  b.push(wh5ADot(px(1522), 170, c51.orange, 6))
  b.push(wh5ATxt(px(1519), 148, 'five ships depart Sanlúcar', 11.5, c51.tealInk))
  b.push(wh5ATxt(px(1520), 148, 'the strait found', 11.5, c51.amber))
  b.push(wh5ATxt(px(1521), 148, 'Mactan: the captain falls', 11.5, c51.red))
  b.push(wh5ATxt(px(1522), 148, 'the Victoria home with 18', 11.5, c51.orange))
  b.push(wh5ATxt(px(1519), 196, '1519', 12, c51.ink))
  b.push(wh5ATxt(px(1520), 196, '1520', 12, c51.ink))
  b.push(wh5ATxt(px(1521), 196, '1521', 12, c51.ink))
  b.push(wh5ATxt(px(1522), 196, '1522', 12, c51.ink))
  b.push(wh5ABox(120, 240, 500, 68, c51.panel2, c51.orange))
  b.push(wh5ATxt(370, 268, 'three years end to end: 1522 − 1519 = 3', 12.5, c51.orange))
  b.push(wh5ATxt(370, 292, 'five ships out, one home: 5 − 1 = 4 lost; 18 survivors close the circuit', 11.5, c51.ink))
  return wh5ASvg(740, 330, 'The circumnavigation timeline: 1519 five ships depart Sanlúcar, 1520 the strait found, 1521 Mactan the captain falls, 1522 the Victoria home with 18 survivors, a three-year span', b)
}

/* F5 — the 70-day crossing bar (solution figure)                      */
const wh5AF5 = (): string => {
  const b: string[] = []
  const x0 = 70, w = 560, days = 70
  const seg = (d: number): number => (d * w) / days
  b.push(wh5ABox(190, 14, 360, 44, c51.panel, c51.ink))
  b.push(wh5ATxt(370, 42, 'The first crossing: Palos to landfall', 13.5, c51.ink))
  b.push(wh5ARect(x0, 120, seg(28), 34, c51.faint, c51.tealInk))
  b.push(wh5ARect(x0 + seg(28), 120, seg(30), 34, c51.sep, c51.amber))
  b.push(wh5ARect(x0 + seg(58), 120, seg(12), 34, c51.panel2, c51.orange))
  b.push(wh5ATxt(x0 + seg(14), 110, 'August', 11.5, c51.tealInk))
  b.push(wh5ATxt(x0 + seg(43), 110, 'September', 11.5, c51.amber))
  b.push(wh5ATxt(x0 + seg(64), 110, 'October', 11.5, c51.orange))
  b.push(wh5ATxt(x0 + seg(14), 142, '28', 12, c51.ink))
  b.push(wh5ATxt(x0 + seg(43), 142, '30', 12, c51.ink))
  b.push(wh5ATxt(x0 + seg(64), 142, '12', 12, c51.ink))
  b.push(wh5ALine(x0, 108, x0, 162, c51.tealInk, 1.6))
  b.push(wh5ALine(x0 + w, 108, x0 + w, 162, c51.orange, 1.6))
  b.push(wh5ATxt(x0, 184, 'Aug 3', 11.5, c51.tealInk, 'start'))
  b.push(wh5ATxt(x0 + w, 184, 'Oct 12', 11.5, c51.orange, 'end'))
  b.push(wh5AArrow(x0, 166, x0 + w, 166, c51.amber, 1.6))
  b.push(wh5ATxt(370, 214, 'the Palos to landfall span: 28 + 30 + 12 = 70 days', 12.5, c51.ink))
  b.push(wh5ABox(140, 232, 460, 26, c51.panel2, c51.orange))
  b.push(wh5ATxt(370, 250, 'out on the trade winds for seventy days', 11.5, c51.orange))
  return wh5ASvg(740, 268, 'The 70-day crossing bar: August 28 days, September 30 days, October 12 days, from Palos on August 3 to landfall on October 12 in 1492', b)
}

/* F6 — the ship-count bar: five out, one home (solution figure)       */
const wh5AF6 = (): string => {
  const b: string[] = []
  b.push(wh5ABox(200, 14, 340, 44, c51.panel, c51.ink))
  b.push(wh5ATxt(370, 42, 'The ship ledger: five out, one home', 13.5, c51.ink))
  const ship = (x: number, y: number, fill: string, stroke: string): void => {
    b.push(wh5APoly(`${x},${y} ${x + 44},${y} ${x + 36},${y + 16} ${x + 8},${y + 16}`, fill, stroke, 1.6))
    b.push(wh5ALine(x + 22, y, x + 22, y - 22, stroke, 2))
    b.push(wh5APoly(`${x + 22},${y - 22} ${x + 40},${y - 4} ${x + 22},${y - 4}`, c51.panel, stroke, 1.2))
  }
  b.push(wh5ATxt(90, 78, 'depart, 1519: five ships', 11.5, c51.tealInk, 'start'))
  ship(90, 128, c51.faint, c51.tealInk)
  ship(160, 128, c51.faint, c51.tealInk)
  ship(230, 128, c51.faint, c51.tealInk)
  ship(300, 128, c51.faint, c51.tealInk)
  ship(370, 128, c51.faint, c51.tealInk)
  b.push(wh5AArrow(430, 120, 520, 120, c51.amber, 2))
  b.push(wh5ATxt(600, 78, 'home, 1522: one ship', 11.5, c51.orange, 'middle'))
  ship(580, 128, c51.sep, c51.orange)
  b.push(wh5ATxt(600, 162, 'the Victoria', 12, c51.orange))
  b.push(wh5ATxt(370, 196, 'the Trinidad, the San Antonio, the Concepción, the Santiago, the Victoria', 11.5, c51.ink))
  b.push(wh5ABox(120, 216, 500, 52, c51.panel2, c51.orange))
  b.push(wh5ATxt(370, 240, 'ships lost on the way: 5 − 1 = 4', 12.5, c51.orange))
  b.push(wh5ATxt(370, 260, '18 survivors bring the Victoria into Sanlúcar in 1522', 11.5, c51.ink))
  return wh5ASvg(740, 280, 'The ship-count bar: five ships depart in 1519, one ship the Victoria returns in 1522, four lost, 18 survivors', b)
}

/* F7 — the voyage-gap bar: 6 and 65 to a common scale (solution figure) */
const wh5AF7 = (): string => {
  const b: string[] = []
  const x0 = 90, w = 560, years = 65
  const g = (d: number): number => (d * w) / years
  b.push(wh5ABox(210, 14, 320, 44, c51.panel, c51.ink))
  b.push(wh5ATxt(370, 42, 'The voyage gaps: 6 and 65', 13.5, c51.ink))
  b.push(wh5ATxt(x0, 96, '1492', 11.5, c51.amber))
  b.push(wh5ATxt(x0 + g(6), 96, '1498', 11.5, c51.amber))
  b.push(wh5ARect(x0, 104, g(6), 26, c51.sep, c51.amber))
  b.push(wh5ATxt(x0 + g(6) + 12, 122, 'Columbus west to da Gama east: 6 years', 11.5, c51.ink, 'start'))
  b.push(wh5ATxt(x0, 186, '1433', 11.5, c51.tealInk))
  b.push(wh5ATxt(x0 + w, 186, '1498', 11.5, c51.orange))
  b.push(wh5ARect(x0, 194, w, 26, c51.faint, c51.tealInk))
  b.push(wh5ATxt(x0 + w / 2, 212, 'Zheng He’s last voyage home to da Gama at Calicut: 65 years', 11.5, c51.ink))
  b.push(wh5ATxt(x0 + g(6) / 2, 158, '6', 12.5, c51.amber))
  b.push(wh5ABox(140, 242, 460, 34, c51.panel2, c51.orange))
  b.push(wh5ATxt(370, 264, 'one year, 1498, measured from two anchors: 6 and 65', 12, c51.orange))
  return wh5ASvg(740, 290, 'The voyage-gap bar to a common scale: 1492 to 1498 is 6 years, 1433 to 1498 is 65 years, both ending at da Gama in 1498', b)
}

/* ==== SECTIONS ==== */

/* --- 1. opening --- */
const openingBlocks: Block[] = [
  { kind: 'heading', text: 'The leap to the open ocean' },
  { kind: 'para', text: 'Chapter 4 handed this lesson its opening dates and now the hand-off is cashed in: da Gama reaching Calicut in 1498 was 6 years after Columbus sailed west in 1492, and 65 years after Zheng He’s last treasure fleet came home in 1433. The comparison is over; the voyages themselves are the story. In the thirty-four years this lesson covers, from Dias rounding the Cape in 1488 to the Victoria limping into Sanlúcar in 1522, every major ocean gained a sailing lane, one meridian was drawn through the world to divide it between two crowns, and one small fleet proved the globe was a single connected sheet of water. None of it was improvisation at sea: each of those feats was prepared by a kit of hulls, instruments and sailing doctrines that had been assembled over decades.' },
  { kind: 'para', text: 'The lesson runs in three lanes. First the Portuguese lane: the staircase down the African coast from Ceuta in 1415 to the Cape of Good Hope in 1488, then da Gama’s all-sea run to Calicut in 1498 on the South Atlantic volta. Second the Spanish lane: Columbus’s westward crossing of 1492, three ships out on the trade winds and home on the westerlies. Third the instruments that made both lanes executable: the caravel and the nau, the compass and the astrolabe, dead reckoning and the chart-and-rutter pair — and the hard gap in the kit, longitude, that no instrument of the era could close. The section ends with the two facts that fixed the new world order on paper and in fact: the Treaty of Tordesillas in 1494 and the circumnavigation of 1519 to 1522.' },
  { kind: 'para', text: 'The stakes are the exam’s stakes as much as history’s. AP World’s Unit 4, titled Transoceanic Interconnections like this chapter, opens on exactly this material and asks you to explain how cross-ocean travel worked technically, not just that it happened; the NCERT Themes register treats the voyages as the hinge between the medieval regional world and the modern global one; and the UPSC GS-I essay register wants the voyages linked to the instruments — which hull, which tool, which wind system made the difference. Every one of those prompts rewards the same habit: carrying numbers, dates and named devices instead of adjectives, which is why this lesson pins every figure it uses.' },
  { kind: 'para', text: 'Read the four figures as arguments. The voyage ladder lays the dates out to scale so the decade from 1488 to 1498 and the three years from 1519 to 1522 can be seen against each other; the Portuguese lane map draws the staircase and the volta as one motion; the instrument panel sets the two hull types beside the four tools that navigated them; the circumnavigation timeline prices the globe-closing voyage in ships and survivors. The numbers are recomputable everywhere: 10 years down the African coast, 70 days on the first Atlantic crossing, 2 years between the landfall and Tordesillas, 3 years and 5 ships for the circumnavigation, 18 men home. Hold the ladder and you hold the lesson.' },
  { kind: 'figure', caption: 'The voyage ladder: Dias at the Cape in 1488, Columbus west in 1492, Tordesillas in 1494, da Gama at Calicut in 1498 — one decade down the African coast — then Magellan’s fleet from 1519 to the Victoria home in 1522.', svg: wh5AF1() },
]

/* --- 2. the Portuguese lane --- */
const portugueseBlocks: Block[] = [
  { kind: 'heading', text: 'The Portuguese lane: down the African coast' },
  { kind: 'para', text: 'The Portuguese project began with a fortress, not a ship. In 1415 Portugal captured Ceuta, the fortified Muslim port guarding the strait between Africa and Europe, and that capture put the kingdom on the Atlantic shore of the Muslim trade world with a decision to make: raid across the water, or find another way into the riches that flowed through the strait. The crown chose the other way, and the choice committed Portugal to something no state had run before — a sponsored, generational programme of Atlantic exploration, pushed year by year down the African coast under royal patronage rather than a single royal adventure. Count the patience: from Ceuta in 1415 to Calicut in 1498 is 1498 − 1415 = 83 years. The lane was not a voyage; it was a lifetime-long state project that outlived its first sponsors and kept its ledgers moving.' },
  { kind: 'para', text: 'The staircase down the coast worked the way the ch.3 caravan chain worked — leg by leg, each stage banked for the next. Every headland passed added a charted coastline, a written rutter of courses and distances, and usually a trading factor ashore; the coast’s gold and other trade paid the costs as the ships went, so exploration and commerce ran in the same hulls. The staircase’s great step came in 1488, when Bartolomeu Dias felt his way around the southern tip of Africa — the promontory he named the Cape of Storms, which the crown promptly renamed the Cape of Good Hope, a rebranding that said exactly what the state intended. Then the pace paused: da Gama’s departure followed Dias’s return a full ten years later, 1498 − 1488 = 10, the Dias decade in which the lane’s charts, hulls and crews were consolidated for a run nobody could yet guarantee.' },
  { kind: 'callout', tone: 'definition', title: 'The volta do mar', text: 'The volta do mar (the turn of the sea) is the doctrine that turns the ocean’s wind circuits into a sailing plan: instead of hugging a coast and fighting the winds that run along it, a captain deliberately sails far out to sea to catch the winds and currents that will carry him around or back. In the South Atlantic the Portuguese volta meant running west from the African coast into open water to pick up the westerlies that would sweep a ship east and south around the Cape. In the North Atlantic the same doctrine meant riding the trade winds southwest on the way out and the westerlies northeast on the way home. The coast is the short line on the chart; the volta is the fast line on the wind.' },
  { kind: 'para', text: 'Da Gama’s run of 1497 to 1498 put the whole doctrine into one voyage. He left Lisbon in 1497 with four ships, and instead of following the coast into the teeth of the southern winds he swung wide west into the empty South Atlantic — weeks of open-ocean sailing out of sight of any landmark — to find the westerlies that would carry the fleet around the Cape and into the Indian Ocean. From the Cape the fleet worked up the African coast to Malindi, where a local pilot’s knowledge of the monsoon carried it straight across to Calicut on India’s west coast, reached in 1498: one year of passage from the departure port, 1498 − 1497 = 1, after eighty-three years of preparation. The Portuguese lane map draws the motion honestly — the dashed staircase of coasting legs, the amber volta bulging west off the map’s edge, the final orange run from the Cape through Malindi to Calicut.' },
  { kind: 'para', text: 'What the lane means is bigger than the feat. The staircase plus the volta linked Europe to Asia by an all-sea route that no land power could close — no strait toll, no city garrison, no caravan master stood between Lisbon and the Malabar coast once the ships cleared the Cape. That is the difference between the Portuguese lane and every network chapter 4 threaded: the ocean route’s choke points were headlands and monsoons, not oases, and the tolls were paid to the winds instead of to landlords. The sea-empire consequences — forts at the straits, the trading-post pattern ch.4 foreshadowed — belong to lesson 5.3; here hold the navigational fact that the route existed, and that the two instruments that opened it were a hull that could survive the ocean and a doctrine that used its winds.' },
  { kind: 'figure', caption: 'The Portuguese lane map: the coasting staircase from Lisbon and Ceuta 1415 down to the Cape of Good Hope 1488, the South Atlantic volta running west for the westerlies, and the final run through Malindi to Calicut 1498.', svg: wh5AF2() },
]

/* --- 3. Columbus and the Atlantic crossing --- */
const columbusBlocks: Block[] = [
  { kind: 'heading', text: 'Columbus and the Atlantic crossing' },
  { kind: 'para', text: 'The Spanish lane began as a proposal and a bet. Columbus, a Genoese master navigator with Atlantic experience out of the Portuguese and Spanish ports, argued that Asia could be reached faster by sailing west than by rounding Africa east — and his arithmetic for the ocean’s width ran short by a wide margin, which is why the pitch seemed feasible and why the plan’s premise was wrong. The Portuguese establishment, whose staircase was already winning the east, passed on it; the Spanish crown, newly finished with its own long campaign, took the bet. The lesson of the pitch is institutional, and the exam loves it: the same proposal was priced differently by two states because their existing lanes and information gave them different costs to compare it against.' },
  { kind: 'para', text: 'The fleet was small and its hulls were ordinary: three ships — the Santa Maria, a nau of about 26 m that the capacity comparison in ch.4 reused as the standard small ocean hull, and the two caravels the Pinta and the Niña — crewed and provisioned for a run the captain believed would reach Japan. They departed Palos on August 3, 1492, stopped in the Canaries to re-rig, and then rode the northeast trade winds west across the open ocean, a steady push that needed no coasting skill at all. Landfall came on October 12, 1492, in the Bahamas, on an island whose native name was Guanahani and which the expedition renamed San Salvador. From Palos to landfall was 70 days — the clean arithmetic runs 28 + 30 + 12 = 70 across August, September and October.' },
  { kind: 'callout', tone: 'historical', title: 'The return leg was the master stroke', text: 'The outbound crossing rode the trade winds, which meant the same steady winds would block a ship trying to sail home the way it came. Columbus answered with the North Atlantic volta: he carried the fleet north to the latitude of the westerlies, then let the prevailing winds push him east back to Europe. The round trip therefore used the Atlantic as a wind circuit — trades west, westerlies east — the same doctrine the Portuguese were executing in the South Atlantic. Every later Atlantic crossing, Spanish, Portuguese or otherwise, ran the same circuit; the volta was not one captain’s trick but the ocean’s operating manual, learned once and used by everyone.' },
  { kind: 'para', text: 'The landfall settled the voyage but opened the argument the rest of this chapter runs. Columbus insisted to his death that he had reached Asia; the islands and the mainland he touched were something else, and the scale of the miss became the century’s defining fact — the Spanish lane pointed at a world no European ledger had a column for. The 70-day crossing bar in the exercises draws the arithmetic of the first passage; here hold two numbers and one principle: 1492 as the westward mark, 70 days as its cost, and the wind circuit as the machine that made round trips routine. What the landfall connected — the biological and epidemiological story — is lesson 5.2’s whole subject; what the crowns did about the collision of their two lanes is this lesson’s final section.' },
]

/* --- 4. the instruments --- */
const instrumentsBlocks: Block[] = [
  { kind: 'heading', text: 'The instruments of the leap' },
  { kind: 'para', text: 'Open-ocean navigation was a kit, not a gadget, and the kit began with hulls. The caravel was the explorer’s ship: small, shallow in draft, rigged with lateen sails that could hold a course close to the wind, cheap enough to risk and agile enough to work unknown coasts and river mouths. The nau (the carrack of northern usage) was the hauler: a bigger, deeper hull carrying a hold worth the voyage, square-rigged to run before the steady winds of the open ocean — the Santa Maria was one, and the type carried the bulk freight that made routes profitable. The instrument panel draws the pair as a working division of labour: the caravel found the lane, the nau filled it, and the same division repeats across the century that follows.' },
  { kind: 'para', text: 'The tools answered the question every ocean crossing raises: where are we? The magnetic compass — reached from China through the Islamic world and hardened into a European navigation standard — gave direction at any hour, in any weather, in place of the coasting world’s landmarks. The mariner’s astrolabe and its cheaper cousin the quadrant gave latitude: hold the instrument to the noon sun or the pole star, read the angle, and the ship knows how far north or south of the equator it stands, which is exactly what the volta doctrine needs to find the wind belts. The portolan chart stored the coastlines already measured, with compass roses and rhumb lines laid over them, and the rutter — the pilot’s written book of courses, distances, soundings and hazards — carried the same knowledge in words that a master could read aloud at night. Direction, latitude, and memory: three of the four corners of the kit.' },
  { kind: 'callout', tone: 'warn', title: 'Dead reckoning drifts — and longitude waited centuries', text: 'Dead reckoning is the honest name for the era’s biggest gap: a pilot who cannot fix his position estimates it, advancing the last known point by the course he steers, the speed the log reports and the time the sandglass marks. The estimate accumulates error at every step — currents, leeway, the log’s imprecision — so it is a running guess, not a position, and every ocean captain sailed with one eye on it and one eye on the sky. The deeper hole was longitude: latitude was measurable, but longitude — east and west position — needs accurate timekeeping or a lunar method, and neither existed at sea in this era; the marine instruments that solved it arrived only with the eighteenth-century chronometers, far outside this chapter’s frame. Two captains could share one latitude and be half an ocean apart; the era accepted the risk because the wind circuits reduced the navigation problem to latitude plus patience.' },
  { kind: 'para', text: 'Put the kit together and the leap stops being mysterious. The compass fixed direction so the fleet could hold a chosen course for weeks; the astrolabe fixed latitude so the fleet could find and hold the trade winds or the westerlies; dead reckoning bridged the fixes and its drift was checked by landfalls, soundings and bird behaviour near coasts; the chart and rutter kept each voyage’s knowledge banked for the next — the same leg-by-leg banking logic as the African staircase. The instrument panel’s bottom line is the lesson’s thesis in miniature: hulls that could cross plus tools that could navigate equals the leap executed. When an exam question asks how the voyages were possible, answer with the panel, not with courage — the wind circuit, the caravel, the compass, the astrolabe and the rutter are the five named causes, and each one is checkable.' },
  { kind: 'figure', caption: 'The instrument panel: the caravel (shallow draft, lateen sails, agile) against the nau (high-capacity hold, square rig, the Santa Maria at about 26 m), above the four tools — compass, astrolabe, dead reckoning, chart and rutter.', svg: wh5AF3() },
]

/* --- 5. the line and the globe --- */
const globeBlocks: Block[] = [
  { kind: 'heading', text: 'The line and the globe: Tordesillas and the circumnavigation' },
  { kind: 'para', text: 'Two lanes pointing in two directions, both from Iberia, meant the new routes needed rules — and the rules arrived as line on a map. In 1494, two years after the landfall (1494 − 1492 = 2), Portugal and Spain signed the Treaty of Tordesillas, which moved a papal demarcation line west to 370 leagues west of the Cape Verde islands and assigned the non-Christian world on one side to Portugal and on the other to Spain. The deal split the oceans by meridian: Portugal held the eastern lane it had spent eighty-three years building — the African coast, the Cape, the Indian Ocean — and Spain held the western lane Columbus had just opened. The meridian is the first global partition drawn to separate two sea empires rather than two land frontiers, and its one famous surprise was that the line’s eastern edge, run later across the unknown hemisphere, put a slice of the South American coast on Portugal’s side — the coast Cabral would reach in 1500, on a voyage that itself was riding the volta out toward the Cape.' },
  { kind: 'para', text: 'Spain, meanwhile, spent the 1490s pushing its western lane past the islands, still insisting the whole thing was Asia. The question the lane could not answer — whether the ocean west of the Americas had an eastern edge anywhere — was finally asked by a Portuguese-born captain sailing for Spain. Magellan’s fleet departed Sanlúcar in 1519 with five ships — the Trinidad, the San Antonio, the Concepción, the Santiago and the Victoria — aiming not around Africa but through the far south of the other continent. In 1520 the fleet found and threaded the strait at the continent’s tip; the ocean beyond, crossed over more than three months of empty water before the first inhabited landfall, was calm enough to earn the name it keeps — the Pacific.' },
  { kind: 'para', text: 'The price of the proof is the voyage’s third act. In 1521 — two years in, 1521 − 1519 = 2 — Magellan was killed at Mactan in the Philippines, intervening in a local conflict the fleet had sailed into; the captain-major who had organised the expedition never saw the circuit closed. It was closed anyway: under Elcano, the Victoria — one ship of the five, 5 − 1 = 4 lost along the way — carried a surviving crew of 18 westward and home, reaching Sanlúcar in 1522. The full span runs 1522 − 1519 = 3, and those three years bought the era its biggest single fact: the world is one connected ocean system, and a ship that can hold a wind belt can sail it in either direction. The circumnavigation timeline draws the ledger — five ships out, the strait, Mactan, one ship and 18 survivors home.' },
  { kind: 'figure', caption: 'The circumnavigation timeline: five ships depart Sanlúcar in 1519, the strait is found in 1520, the captain falls at Mactan in 1521, and the Victoria comes home in 1522 with 18 survivors — a three-year span, 5 out and 1 back.', svg: wh5AF4() },
  { kind: 'example', title: 'Planning da Gama’s run by the wind circuit', steps: [
    'Sol. Take the 1497 to 1498 Lisbon to Calicut run and rebuild it decision by decision, using only the instruments and doctrines this lesson pins.',
    'Now, the lane choice: the African staircase had banked the charts and rutters down to the Cape in Dias’s 1488 run, so the route’s geography was already in ink; what was not banked was the southern weather, which fights a coasting ship all the way to the Cape.',
    'Then, the volta decision: instead of coasting, the fleet stood west into the open South Atlantic for weeks — dead reckoning and the astrolabe’s latitude the only witnesses — to find the westerlies that would carry it east and south around the Cape, trading chart distance for wind advantage.',
    'So, the monsoon hand-off: from Malindi a pilot read the Indian Ocean’s wind calendar — the same roughly 365-day monsoon round ch.4 pinned as the sea clock — and the fleet crossed to Calicut on the wind that makes that crossing possible, arriving in 1498, one year after departure: 1498 − 1497 = 1.',
    'Hence the plan’s shape: charts down the staircase, a volta across the empty South Atlantic, a monsoon run across the Indian Ocean — the hull and the kit executing a wind circuit, which is what every voyage in this lesson is at bottom.',
  ] },
  { kind: 'callout', tone: 'insight', title: 'Latitude found, longitude lost — the kit was enough anyway', text: 'It is worth standing still on how partial the kit was. The era’s navigators could not fix longitude, could not keep accurate time, could not measure depth reliably over deep water, and sailed enormous distances on dead reckoning that any modern sailor would call reckless — and the lanes still opened, because the wind circuits converted a hopeless two-dimensional fix into a solvable one-dimensional one: find your latitude, hold it, and the belt’s winds do the rest. The lesson is not that instruments were adequate; it is that a system of hulls, tools, doctrine and banked charts can succeed with known, survivable gaps. That is why the rutter matters as much as the astrolabe: the kit improved by banking each voyage’s errors, which is exactly how the staircase from 1415 to 1498 was climbed.' },
  { kind: 'callout', tone: 'exam', title: 'Where this is examined — and the hand-off forward', text: 'AP World Unit 4 opens with the causes and technologies of transoceanic travel and pairs evidence across the Portuguese and Spanish lanes: expect Dias 1488, Columbus 1492 with the trade-wind-plus-westerlies circuit, Tordesillas 1494 with the 370-league meridian, da Gama 1498, and the Magellan expedition of 1519 to 1522 as the standard set — with the caravel, the astrolabe and the compass as the named instruments. The NCERT Themes register ties the voyages to the shift from regional to global exchange; UPSC GS-I frames them as technology plus state sponsorship plus wind geography. Everything this lesson opened gets priced in the rest of the chapter — the exchange of crops and diseases in 5.2, the Atlantic system in 5.3, the silver economy in 5.4 — and the chapter’s 300-year frame (1500 − 1200 = 300) against the 250-year AP window (1450 − 1200 = 250) still holds: the voyages are the frame’s last act, not its epilogue.' },
]

/* --- 6. terms --- */
const termsBlocks: Block[] = [
  { kind: 'terms', items: [
    { term: 'volta do mar', def: 'The doctrine of sailing the ocean’s wind circuits instead of its coasts: out wide to catch the winds that carry a ship around or back — da Gama’s South Atlantic volta for the westerlies, Columbus’s North Atlantic circuit of trades out and westerlies home.' },
    { term: 'caravel', def: 'The small, shallow-draft Portuguese explorer’s hull with lateen sails that could hold a wind course — agile enough to work unknown coasts and cheap enough to risk.' },
    { term: 'nau (carrack)', def: 'The larger square-rigged hauler whose hold made lanes profitable — the type of the Santa Maria, about 26 m, the standard small ocean hull of the 1492 fleet.' },
    { term: 'astrolabe', def: 'The mariner’s instrument for latitude: measure the altitude of the noon sun or the pole star, read the angle, know how far north or south the ship stands — the tool that finds the wind belts.' },
    { term: 'dead reckoning', def: 'Position estimated from the last fix by advancing it along the steered course at the logged speed for the elapsed time — a running guess that drifts, and the era’s honest answer to the longitude gap.' },
    { term: 'portolan chart', def: 'The coastline-accurate chart with compass roses and rhumb lines that stored the Mediterranean’s and then the Atlantic’s measured coasts — the map half of the navigation kit.' },
    { term: 'rutter', def: 'The pilot’s written book of courses, distances, soundings and hazards; each voyage banked its knowledge in words, which is how the African staircase from 1415 to 1498 was climbed.' },
    { term: 'the trade winds', def: 'The steady easterly belts of the tropics that pushed the outbound Atlantic crossings west — the outgoing half of the North Atlantic wind circuit.' },
    { term: 'the westerlies', def: 'The prevailing mid-latitude winds from the west that carried the returns home and da Gama around the Cape — the incoming half of the circuit.' },
    { term: 'the Tordesillas meridian', def: 'The line agreed in 1494 at 370 leagues west of the Cape Verde islands, splitting the non-Christian world between Portugal east and Spain west — the first partition drawn on sea lanes.' },
    { term: 'circumnavigation', def: 'The voyage of 1519 to 1522: five ships out under Magellan, the strait in 1520, the captain killed at Mactan in 1521, and the Victoria home in 1522 with 18 survivors — the proof of one connected ocean world.' },
  ] },
]

/* --- 7. formula cards --- */
const formulaBlocks: Block[] = [
  { kind: 'formula', name: 'The Dias decade', latex: '1498 - 1488 = 10', note: 'da Gama’s departure came ten years after Dias rounded the Cape in 1488 — the consolidation gap between the staircase’s great step and the run to Calicut' },
  { kind: 'formula', name: 'The hand-off gaps', latex: '1498 - 1492 = 6,  1498 - 1433 = 65', note: 'da Gama at Calicut measured from two anchors: six years after Columbus sailed west, sixty-five after Zheng He’s last voyage — the ch.4 hand-off cashed in' },
  { kind: 'formula', name: 'The first crossing', latex: '28 + 30 + 12 = 70', note: 'Palos on August 3 to landfall on October 12, 1492 — the Atlantic crossing cost 70 days out on the trade winds' },
  { kind: 'formula', name: 'The Tordesillas move', latex: '1494 - 1492 = 2, the line 370 leagues west of Cape Verde', note: 'two years after the landfall the crowns split the oceans on a meridian; Portugal took the eastern lane, Spain the western' },
  { kind: 'formula', name: 'The circumnavigation span', latex: '1522 - 1519 = 3', note: 'three years from Sanlúcar to Sanlúcar: the strait in 1520, the captain lost at Mactan in 1521 (1521 − 1519 = 2), the circuit closed without him' },
  { kind: 'formula', name: 'The ship ledger', latex: '5 - 1 = 4 lost, 18 survivors return', note: 'five ships departed in 1519, the Victoria came home in 1522 with 18 men — the circumnavigation’s price in hulls and hands' },
  { kind: 'formula', name: 'The Portuguese project', latex: '1498 - 1415 = 83', note: 'Ceuta to Calicut — the sponsored lane was a lifetime-long state project, not a voyage' },
]

/* --- 8. quiz --- */
const quizBlocks: Block[] = [
  { kind: 'quiz', title: 'Self-check quiz', items: [
    { q: 'Sail out wide from the coast to catch the winds that carry a ship around the Cape, or ride the trades west and come home on the westerlies — the doctrine both Iberian lanes ran on is the …', options: [
      'dead reckoning patch — advancing the last fix by course, speed and time',
      'portolan survey — coastlines copied from chart to deck as the fleet went',
      'volta do mar — the deliberate ocean detour that turns the wind circuit into a sailing plan',
      'astrolabe fix — the noon latitude that places a ship north or south',
    ], answer: 2, explain: 'The volta do mar is the shared doctrine: da Gama swung west into the South Atlantic for the westerlies around the Cape, and Columbus rode the trades out and the westerlies home. Dead reckoning is the position patch between fixes, not a wind plan. The portolan survey banks coastlines, which the open-ocean volta deliberately leaves behind. The astrolabe fix supplies latitude — necessary, but it is a measurement, not the doctrine of detour.' },
    { q: 'Three ships — the Santa Maria of about 26 m, the Pinta and the Niña — departed Palos on August 3, 1492, rode the trade winds west and made landfall on October 12. The crossing belonged to …', options: [
      'da Gama, on the four-ship lane around Africa to Calicut',
      'Columbus, on the westward Atlantic run that landed in the Bahamas',
      'Dias, on the staircase run that rounded the Cape in 1488',
      'Magellan, on the five-ship fleet that found the strait in 1520',
    ], answer: 1, explain: 'Columbus commanded the three-ship 1492 fleet — the Santa Maria, the Pinta and the Niña — with landfall at Guanahani, renamed San Salvador, on October 12. Da Gama sailed four ships from Lisbon in 1497 to Calicut in 1498, a different lane and a different crown. Dias’s 1488 run was the Cape step of the Portuguese staircase, pre-Columbus. Magellan’s five ships departed Sanlúcar in 1519, twenty-seven years after this crossing.' },
    { q: 'Four ships, a westward swing into the empty South Atlantic for the westerlies, then the Cape, Malindi and Calicut in 1498 — the all-sea route from Europe to Asia was opened by …', options: [
      'da Gama, sailing from Lisbon in 1497 and reaching Calicut in 1498',
      'Columbus, holding west past the islands he insisted were Asia',
      'Elcano, who brought the Victoria home in 1522',
      'Dias, whose 1488 run had already turned the Cape',
    ], answer: 0, explain: 'Da Gama’s 1497 to 1498 run — four ships, the South Atlantic volta, the Cape, Malindi and Calicut — opened the all-sea route to Asia, the lane Portugal had banked since Ceuta in 1415. Columbus’s westward run reached a different world, not Asia as he believed. Elcano completed Magellan’s circumnavigation, a Spanish-lane voyage of 1519 to 1522. Dias had rounded the Cape in 1488 but stopped short of the Indian Ocean — ten years before Calicut.' },
    { q: 'Five ships sailed from Sanlúcar in 1519; the strait was found in 1520; the captain fell at Mactan in 1521; one ship came home with 18 survivors in 1522. The first circumnavigation was launched under …', options: [
      'Columbus, whose 1492 fleet was three ships for a westward run',
      'da Gama, whose 1497 run was four ships for the eastward lane',
      'Dias, whose 1488 Cape run predates the departure by three decades',
      'Magellan, who died in 1521 before the Victoria closed the circuit',
    ], answer: 3, explain: 'The five-ship expedition of 1519 — the Trinidad, the San Antonio, the Concepción, the Santiago and the Victoria — was organised and first commanded by Magellan, killed at Mactan in 1521, two years into the three-year voyage. Columbus’s 1492 fleet was three ships on the Atlantic run. Da Gama’s 1497 fleet was four ships for Calicut, no strait and no Pacific. Dias’s 1488 run was a staircase step, not a circumnavigation — it ended at the Cape, back toward Portugal.' },
    { q: 'Two years after the 1492 landfall, a meridian set at 370 leagues west of the Cape Verde islands split the new sea lanes between two crowns — Portugal east, Spain west. That partition was the …', options: [
      'quarter-year law that converts between the caravan and monsoon clocks',
      'Treaty of Tordesillas of 1494 — the first partition drawn on sea lanes',
      'monsoon timetable that scheduled the Indian Ocean’s sailing year',
      'Cape of Good Hope rebranding of Dias’s 1488 Cape of Storms',
    ], answer: 1, explain: 'Tordesillas, signed in 1494 — 1494 − 1492 = 2 — moved the demarcation line to 370 leagues west of Cape Verde and assigned the eastern lane to Portugal and the western to Spain. The quarter-year law and the monsoon timetable are ch.4’s exchange instruments, not partitions. The Cape rebranding happened in 1488 and named a promontory, not a boundary between two empires.' },
  ] },
]

/* --- 9. exercises (LAST block) --- */
const exerciseBlocks: Block[] = [
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Price the first Atlantic crossing in days: Columbus’s fleet departed Palos on August 3, 1492 and made landfall on October 12, 1492. Give the span and its month-by-month arithmetic.', solution: [
        'Sol. Count the calendar from departure to landfall, month by month.',
        'Now, August’s remainder: from August 3 to August 31 is 28 days of sailing after the first day at Palos.',
        'Then, September’s full run: 30 days more on the trade winds, with the Canaries stop behind them.',
        'So, October’s count to the landfall: 12 days, and 28 + 30 + 12 = 70 days from Palos to the Bahamas.',
        'Hence the span: 70 days out on the trades, Palos on August 3 to Guanahani on October 12, 1492 — the cost of the first crossing.',
      ], answer: '28 + 30 + 12 = 70 days from Palos (August 3) to landfall (October 12), 1492', figures: [
        { caption: 'The 70-day crossing bar: August 28, September 30, October 12 — Palos on August 3 to landfall on October 12, 1492.', svg: wh5AF5() },
      ] },
      { q: 'Work the ship ledger of the circumnavigation: how many ships departed Sanlúcar in 1519, how many came home in 1522, and with how many survivors?', solution: [
        'Sol. Two counts and one subtraction close the ledger.',
        'Now, the departure count: five ships — the Trinidad, the San Antonio, the Concepción, the Santiago and the Victoria.',
        'Then, the return count: one ship, the Victoria, reached Sanlúcar in 1522 carrying 18 survivors.',
        'So, the loss column: 5 − 1 = 4 ships lost along the way — the strait, the Pacific and the Philippines each took their hulls.',
        'Hence the ledger: 5 out, 1 home, 4 lost, 18 men closing the circuit — the price of proving the globe.',
      ], answer: '5 ships departed 1519; 1 ship (the Victoria) returned 1522 with 18 survivors; 5 − 1 = 4 lost' },
      { q: 'State the Dias decade: in what year did Dias round the Cape, in what year did da Gama depart on the Calicut run, and how many years separate them?', solution: [
        'Sol. Two dates from the Portuguese staircase, one subtraction.',
        'Now, the first date: Dias rounded the southern tip of Africa in 1488 — the Cape of Storms renamed the Cape of Good Hope.',
        'Then, the second date: da Gama departed Lisbon in 1497 for the run that reached Calicut in 1498.',
        'So, the gap: 1498 − 1488 = 10 — ten consolidation years between the Cape step and the Calicut run, spent on charts, hulls and crews.',
        'Hence the Dias decade: 1488 to 1498, the pause that consolidated the staircase before the ocean was crossed for commerce.',
      ], answer: 'Dias rounded the Cape in 1488; da Gama departed in 1497; 1498 − 1488 = 10 years apart' },
    ] },
    { level: 'L2', questions: [
      { q: 'Recompute the hand-off gaps from ch.4: da Gama reached Calicut in 1498 — how many years after Columbus’s 1492 westward voyage, and how many after Zheng He’s last voyage of 1433? Draw the comparison to a common scale.', solution: [
        'Sol. Two subtractions from one year, then a scale check.',
        'Now, against Columbus: 1498 − 1492 = 6 — the Calicut run followed the Atlantic landfall by six years.',
        'Then, against Zheng He: 1498 − 1433 = 65 — the sea lane the treasure fleets had proved stood unused for sixty-five years before da Gama reopened it.',
        'So, the scale test: drawn to a common scale the 6-year bar is less than a tenth of the 65-year bar — the voyage-gap bar shows both honestly.',
        'Hence the gaps: 6 years from 1492, 65 years from 1433 — one year, 1498, measured from two anchors.',
      ], answer: '1498 − 1492 = 6 years after Columbus; 1498 − 1433 = 65 years after Zheng He’s last voyage', figures: [
        { caption: 'The voyage-gap bar to a common scale: 1492 to 1498 is 6 years, 1433 to 1498 is 65 years — both ending at da Gama in 1498.', svg: wh5AF7() },
      ] },
      { q: 'Assemble the Tordesillas arithmetic: how many years after the 1492 landfall was the treaty signed, where was the meridian set, and which lane did each crown take?', solution: [
        'Sol. One gap, one meridian, two assignments.',
        'Now, the gap: the Treaty of Tordesillas was signed in 1494, and 1494 − 1492 = 2 — two years after the landfall.',
        'Then, the meridian: the line ran 370 leagues west of the Cape Verde islands, drawn through the Atlantic and eventually through the unknown hemisphere.',
        'So, the assignments: Portugal held the eastern side — the African staircase, the Cape, the Indian Ocean lane — and Spain held the western side Columbus had opened.',
        'Hence the partition: 1494, two years after 1492, at 370 leagues west of Cape Verde — the first split of the world’s sea lanes between two crowns.',
      ], answer: '1494 (1494 − 1492 = 2); 370 leagues west of Cape Verde; Portugal east, Spain west' },
      { q: 'Price the circumnavigation in time: the fleet departed in 1519, the captain fell in 1521, the Victoria came home in 1522. Give the full span, the captain’s share, and the year Elcano’s crew closed the circuit without him.', solution: [
        'Sol. Three dates, two subtractions, one meaning each.',
        'Now, the full span: 1522 − 1519 = 3 — three years from Sanlúcar to Sanlúcar.',
        'Then, the captain’s share: Magellan fell at Mactan in 1521, and 1521 − 1519 = 2 — two years of the three, gone without seeing the circuit close.',
        'So, the remainder: 1522 − 1521 = 1 — the last year sailed by Elcano’s crew of 18 on the Victoria alone.',
        'Hence the pricing: a 3-year voyage with 2 years under the lost captain and 1 year of completion — the circuit closed anyway, with 18 survivors.',
      ], answer: '1522 − 1519 = 3 full years; 1521 − 1519 = 2 under Magellan; the Victoria closed the circuit in 1522 with 18 survivors', figures: [
        { caption: 'The ship-count bar: five ships depart in 1519, the Victoria returns in 1522 — 4 lost, 18 survivors close the circuit.', svg: wh5AF6() },
      ] },
    ] },
    { level: 'L3', questions: [
      { q: 'Explain the volta do mar as a machine: what winds run where in the Atlantic, and how did the two lanes use the same doctrine differently?', solution: [
        'Sol. Split the doctrine into its two hemispheric circuits, then apply each.',
        'Now, the North Atlantic circuit: the northeast trade winds push a ship southwest and west in the tropics, and the mid-latitude westerlies push a ship east — Columbus rode the trades out and the westerlies home.',
        'Then, the South Atlantic circuit: the winds along the African coast fight a southbound ship, but running far west into open water picks up the westerlies that sweep a ship east and south around the Cape — da Gama’s volta.',
        'So, the shared principle: never fight the coastal winds; detour into the belt that blows the way you want to go — the coast is the short line on the chart, the volta the fast line on the wind.',
        'Hence the doctrine’s reach: one idea, two lanes — trades west and westerlies east across the north, the westward bulge and the Cape in the south.',
      ], answer: 'trades west and westerlies east in the north (Columbus); the westward detour for the westerlies around the Cape in the south (da Gama) — one doctrine, two lanes' },
      { q: 'Compare the caravel and the nau as an instrument system: what was each designed to do, and why did the lanes need both?', solution: [
        'Sol. Assign each hull its job from the instrument panel, then argue the pairing.',
        'Now, the caravel: small, shallow in draft, lateen-rigged — built to hold a wind course, work unknown coasts and river mouths, and be cheap enough to risk on first passages.',
        'Then, the nau: bigger and deeper, square-rigged to run before steady ocean winds — built to carry the high-capacity hold that makes a lane profitable, the Santa Maria’s type at about 26 m.',
        'So, the pairing: the caravel found the lane (Dias’s staircase, the volta probes) and the nau filled it — discovery and freight as a division of labour.',
        'Hence the system: neither hull suffices alone — the caravel without the nau finds routes it cannot stock, and the nau without the caravel sails coasts nobody has banked.',
      ], answer: 'caravel: shallow draft, lateen rig, agile explorer; nau: square rig, high-capacity hold, freight hauler (the Santa Maria, about 26 m) — discovery and freight split between them' },
      { q: 'Sort the navigation kit by what it fixes: direction, latitude, running position, and banked coastline. Which tool owns which corner, and what corner stayed empty?', solution: [
        'Sol. Four corners of the kit, one tool each, one gap.',
        'Now, direction: the magnetic compass fixes heading at any hour in any weather — the corner the coasting world filled with landmarks.',
        'Then, latitude: the astrolabe and quadrant read the noon sun or the pole star, placing the ship north or south — the corner the volta needs to find the wind belts.',
        'So, running position and memory: dead reckoning advances the last fix by course, speed and time — a drifting estimate, not a fix — while the portolan chart and rutter bank the coastlines already measured.',
        'Hence the empty corner: longitude — east and west position — stayed unmeasurable until eighteenth-century timekeeping; the wind circuits reduced navigation to latitude plus patience instead.',
      ], answer: 'compass = direction; astrolabe = latitude; dead reckoning = running position (drifts); chart and rutter = banked coastline; longitude = the empty corner' },
    ] },
    { level: 'L4', questions: [
      { q: 'Compute the length of the Portuguese project: Ceuta fell in 1415 and Calicut was reached in 1498. How many years did the sponsored staircase run, and what does that span say about the lane’s financing?', solution: [
        'Sol. One subtraction from two pinned dates, then read it institutionally.',
        'Now, the span: 1498 − 1415 = 83 — the Portuguese project ran eighty-three years from fortress to sea route.',
        'Then, the reading: no single voyage, patron or generation spans the interval — the staircase was banked leg by leg, each headland’s charts and rutters paying into the next.',
        'So, the financing follows: the coast’s trade paid costs as the ships went, and royal sponsorship kept the programme alive across decades that outlasted its first sponsors.',
        'Hence the verdict: the all-sea route to Asia was a state project of 83 years, not an adventure — patience plus ledgers, not one heroic gamble.',
      ], answer: '1498 − 1415 = 83 years — a sponsored, generational staircase financed leg by leg by coast trade and crown' },
      { q: 'Route two cargoes with the era’s kit: a consignment of coaster-grade goods for an uncharted river trade, and a bulk cargo for the established Calicut run. Which hull takes each, and why?', solution: [
        'Sol. Match each cargo to the hull whose strengths it needs.',
        'Now, the river trade: the consignment goes in a caravel — shallow draft for beaches and river mouths, lateen sails for holding a wind course, agility and low stakes on an uncharted coast.',
        'Then, the Calicut run: the bulk cargo goes in a nau — the square rig runs before the steady monsoon winds and the high-capacity hold makes the long lane pay.',
        'So, the logic: the caravel is priced for discovery, the nau for freight — the same division the instrument panel draws, and the reason fleets mixed the two types.',
        'Hence the routing: caravel to the unknown coast, nau to the banked lane — the kit worked because each hull stayed in its strength.',
      ], answer: 'river trade: caravel (shallow draft, lateen rig); Calicut bulk run: nau (square rig, high-capacity hold)' },
      { q: 'The Tordesillas ledger: which crown took which lane after 1494, and what did the 370-league meridian accidentally hand to Portugal in the western hemisphere?', solution: [
        'Sol. Two assignments from the treaty, then the accident.',
        'Now, the main split: Portugal held the eastern lane — the African staircase, the Cape and the Indian Ocean it had banked since 1415 — and Spain held the western lane Columbus opened.',
        'Then, the accident: when the meridian was projected around the globe, its eastern edge put a slice of the South American coast on Portugal’s side.',
        'So, the consequence: Cabral’s 1500 voyage — itself riding the volta toward the Cape — reached that coast, giving Portugal a western-hemisphere foothold the treaty had never planned.',
        'Hence the ledger: east to Portugal, west to Spain by the 1494 line at 370 leagues — and, by the line’s geometry, an unplanned piece of Brazil for Portugal.',
      ], answer: 'Portugal east, Spain west (Tordesillas 1494, 370 leagues west of Cape Verde); the line’s projection handed Portugal a slice of the South American coast, reached by Cabral in 1500' },
    ] },
    { level: 'L5', questions: [
      { q: 'Plan a Lisbon to Calicut round trip using only this lesson’s kit: state each decision in order, from hull choice through the volta to the monsoon hand-off, and price the plan with the pinned numbers.', solution: [
        'Sol. Build the plan leg by leg, then price it.',
        'Now, the hulls and tools: a nau for the freight with caravel escorts, compass and astrolabe aboard, charts and rutters down to the Cape banked by Dias’s 1488 staircase — the whole route’s geography already in ink.',
        'Then, the Atlantic leg: depart Lisbon in 1497, stand west into the open South Atlantic on dead reckoning and latitude to find the westerlies — the volta that trades chart distance for wind advantage around the Cape.',
        'So, the monsoon leg: from Malindi ride the Indian Ocean wind calendar — the roughly 365-day sea clock ch.4 pinned — across to Calicut, arriving in 1498: 1498 − 1497 = 1 year of passage after 83 years of preparation (1498 − 1415 = 83).',
        'Hence the plan: staircase charts, South Atlantic volta, monsoon crossing — a wind circuit executed by hull and kit, opening the lane ch.5’s remaining lessons will price.',
      ], answer: 'nau plus caravels; Dias’s banked charts to the Cape; the South Atlantic volta for the westerlies; the monsoon crossing from Malindi; 1497 to 1498 (1 year) after an 83-year project' },
      { q: 'Argue the leap’s necessity claim: could the voyages have opened the oceans with the instruments alone but the old coasting doctrine, or with the wind doctrine but the coasting hulls? Defend with the pinned evidence.', solution: [
        'Sol. Test each partial kit against the lane the lesson pins.',
        'Now, instruments plus coasting: the caravel and astrolabe existed before the leap, and coasting ships had worked the Mediterranean and the Atlantic shelves for centuries — but the coast-hugging doctrine dies at the southern Cape, where the winds fight a southbound ship for the whole run.',
        'Then, doctrine plus coasting hulls: the volta was known to Mediterranean pilots as a return strategy, but a deep-draft Atlantic-only hauler without the caravel’s windward agility could not work the staircase that banked the charts.',
        'So, the conjunction: Dias’s 1488 Cape step needed the caravel and the staircase together, da Gama’s 1498 run needed the volta and the banked rutters together, and Columbus’s 70-day crossing needed trades, westerlies and the 26 m nau together.',
        'Hence the claim: neither half suffices — the leap was hull plus tool plus doctrine plus banked knowledge, priced as one system across 83 years (1498 − 1415 = 83).',
      ], answer: 'neither half works: instruments without the wind doctrine die at the Cape, the doctrine without the hulls cannot bank the staircase — the leap was one system, 83 years long' },
    ] },
    { level: 'L6', questions: [
      { q: 'Write the chapter-opening thesis in one paragraph using every pinned number: 1415, 83, 1488, 10, 1492, 70, 1494, 2, 370, 1497, 1498, 6, 65, 1519, 1521, 1522, 3, 5, 1, 4, 18, 26, 300 and 250.', solution: [
        'Sol. Assemble the thesis in the lesson’s order: the project, the two lanes, the partition, the proof, the frame.',
        'Now, the project and the eastern lane: Ceuta in 1415 opened a sponsored staircase that ran 83 years (1498 − 1415 = 83) to da Gama’s departure in 1497 and Calicut in 1498 — ten years (1498 − 1488 = 10) after Dias turned the Cape, and 1 year (1498 − 1497 = 1) of passage by the South Atlantic volta.',
        'Then, the western lane and the partition: Columbus sailed west in 1492 for a 70-day crossing (28 + 30 + 12 = 70) in ships led by the 26 m Santa Maria; Tordesillas followed in 1494 (1494 − 1492 = 2) at 370 leagues west of Cape Verde, Portugal east and Spain west.',
        'So, the proof: Magellan’s five ships departed in 1519, the captain fell at Mactan in 1521 (1521 − 1519 = 2), and the Victoria closed the circuit in 1522 with 18 survivors — 3 years (1522 − 1519 = 3), 5 out, 1 home, 4 lost.',
        'Hence the frame thesis: the voyages — 6 years apart (1498 − 1492 = 6) and 65 years after Zheng He’s last run (1498 − 1433 = 65) — are the 300-year frame’s last act (1500 − 1200 = 300) against the 250-year AP window (1450 − 1200 = 250), and every connection the rest of ch.5 prices rides the lanes this lesson opened.',
      ], answer: '1415 + 83 to 1498; 1488 + 10; 1492 + 70; 1494 + 2 at 370 leagues; 1497, 1498, 6 and 65; 1519 to 1522 with 3 years, 5 ships, 1 home, 4 lost, 18 survivors, the 26 m Santa Maria — inside the 300-year frame and the 250-year window' },
    ] },
  ] },
]

/* ==== END SECTIONS ==== */

export const lessonWh501: Lesson = {
  id: 'wh-voyages-and-their-instruments',
  number: '5.1',
  title: 'The Voyages and Their Instruments',
  concepts: [
    'the volta do mar',
    'the Portuguese lane',
    'the Atlantic crossing',
    'the navigation kit',
    'the Tordesillas meridian',
    'the circumnavigation',
    'latitude found, longitude lost',
    'the lanes ch.5 prices',
  ],
  objectives: [
    'Recompute the Portuguese lane: Ceuta 1415 to Calicut 1498 = 83 years, Dias’s Cape in 1488, the Dias decade 1498 − 1488 = 10, da Gama’s South Atlantic volta and the 1-year passage',
    'Recompute the Spanish lane: Columbus’s 1492 fleet of three ships led by the 26 m Santa Maria, the 70-day crossing (28 + 30 + 12), and the trades-out-westerlies-home wind circuit',
    'Assemble the navigation kit: caravel against nau, compass and astrolabe, dead reckoning and its drift, chart and rutter — and the empty corner, longitude',
    'Price the partition: Tordesillas 1494 (1494 − 1492 = 2) at 370 leagues west of Cape Verde, Portugal east and Spain west, with Cabral’s 1500 accident on the line’s far edge',
    'Price the proof: the circumnavigation 1519 to 1522 — 3 years, 5 ships out, 1 home, 4 lost, the captain killed at Mactan in 1521, 18 survivors closing the circuit',
    'Carry the hand-off forward: 1498 as 6 years after 1492 and 65 years after 1433, inside the 300-year chapter frame against the 250-year AP window',
  ],
  prerequisites: ['wh-land-and-sea-route-comparison'],
  sources: ['wh-web-voyages', 'wh-ncert-canon', 'wh-survey-ground'],
  blocks: [
    ...openingBlocks,
    ...portugueseBlocks,
    ...columbusBlocks,
    ...instrumentsBlocks,
    ...globeBlocks,
    ...termsBlocks,
    ...formulaBlocks,
    ...quizBlocks,
    ...exerciseBlocks,
  ],
}
