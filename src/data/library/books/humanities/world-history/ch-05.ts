import type { Chapter, Lesson, Block } from '../../../types'

/**
 * World History — chapter 5 "Transoceanic Interconnections" — COMPLETE (4 of 4).
 *
 * OPENED by HSS RUN 8 (2026-12-04, the 22:35 IST fire, resumed after the
 * 16:35 fire's gateway died mid-swarm and a sandbox recycle rolled the tree
 * back mid-run): wh501 'The Voyages and Their Instruments' (57/57, 7,677w),
 * wh502 'The Columbian Exchange' (57/57, 7,919w) and wh503 'The Atlantic
 * System Begins' (55/55, 6,615w) authored solo from the banked staged specs.
 * CLOSED by HSS RUN 9 (2026-12-05, the 22:35 IST fire): the debt-first
 * riders ran FIRST (the e2e battery x3 viewports on the shipped lessons, the
 * live KaTeX + raw-$ probes and the chapter-wide VLM light+dark sweep — the
 * sweep caught the wh501 voyage-ladder 'Columbus west'/'da Gama at Calicut'
 * label collision, fixed at the part level and re-assembled OPEN before this
 * close), then wh504 'The First Global Silver Economy' landed solo from the
 * banked spec-wh504.md resume contract and the chapter flipped COMPLETE.
 *
 * PROVENANCE: ground = the RUN 8 reference-scan-first pass (v9.2 amendment 9):
 * three real books (Alfred W. Crosby, The Columbian Exchange, 1972 — the
 * wh502 anchor; NCERT Themes in World History's encounter register; Strayer
 * & Nelson Vol 2 chs 14-15), the AP World Unit 4 'Transoceanic
 * Interconnections' register (the chapter title's source) and 5 live-web
 * records (Wikipedia Treaty_of_Tordesillas / Potosí / Columbian_exchange /
 * Manila_galleon / Atlantic_slave_trade, fetched that run) — every URL in
 * docs/project/SOURCE_LOG.md under the hss-wh-web-ground-ch05 block. Every
 * ARITHMETIC fact is brute-force pinned in scripts/pin_check_wh5.py (73/73
 * ALL GREEN before prose) and re-pinned by scripts/verify-wh-ch05.ts against
 * THIS file. STUDY-NEVER-REPRODUCE absolute: every roster, figure,
 * Illustration, quiz item and exercise below is OUR OWN.
 */
/* ================================================================== */
/* lesson 5.1 — from docs/research/wh-ch05-wip/part-wh501.ts            */
/* ================================================================== */
/* part-wh501 — seat 5.1 'The Voyages and Their Instruments' (HSS RUN 8, task 8-1R2)
 * Solo relaunch after two empty waves. Staged saves: helpers + figure functions
 * first, then the body sections, then quiz + exercises + the lesson export. */

const c51 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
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
  b.push(wh5ATxt(px(1498), 106, 'da Gama at Calicut', 11.5, c51.orange))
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

/* ================================================================== */
/* lesson 5.2 — from docs/research/wh-ch05-wip/part-wh502.ts            */
/* ================================================================== */
/* part-wh502 — seat 5.2 'The Columbian Exchange' (HSS RUN 8, task 8-2)
 * Staged saves: helpers + figures first, then body sections, quiz, exercises. */

const c52 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const f52 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const wh5BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const wh5BTxt = (x: number, y: number, s: string, size = 13, color = c52.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f52}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const wh5BLine = (x1: number, y1: number, x2: number, y2: number, color = c52.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const wh5BBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const wh5BRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.6, r = 5): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
const wh5BDot = (x: number, y: number, color = c52.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const wh5BArrow = (x1: number, y1: number, x2: number, y2: number, color = c52.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}

/* wh5B figure functions                                               */

/* F1 — the Crosby timeline figure                                     */
const wh5BF1 = (): string => {
  const b: string[] = []
  b.push(wh5BBox(170, 14, 400, 44, c52.panel, c52.ink))
  b.push(wh5BTxt(370, 42, 'The term gap: naming the exchange', 13.5, c52.ink))
  b.push(wh5BLine(90, 170, 650, 170, c52.ink, 2.5))
  b.push(wh5BDot(90, 170, c52.tealInk, 6))
  b.push(wh5BDot(123, 170, c52.red, 6))
  b.push(wh5BDot(650, 170, c52.amber, 6))
  b.push(wh5BTxt(90, 196, '1492', 12, c52.tealInk))
  b.push(wh5BTxt(650, 196, '1972', 12, c52.amber))
  b.push(wh5BTxt(123, 148, '1520 smallpox', 11.5, c52.red))
  b.push(wh5BTxt(370, 196, '480 years', 12, c52.amber))
  b.push(wh5BBox(140, 232, 460, 52, c52.panel2, c52.orange))
  b.push(wh5BTxt(370, 254, '1972 \u2212 1492 = 480: the name arrives 480 years after the landfall', 12, c52.orange))
  b.push(wh5BTxt(370, 274, 'Crosby names a system the traffic had been running for five centuries', 11.5, c52.ink))
  return wh5BSvg(740, 300, 'The Crosby timeline figure: a true-scale line from 1492 to 1972 with 1520 marked, 480 years from landfall to the name of the exchange', b)
}

/* F2 — the two-way exchange diagram                                   */
const wh5BF2 = (): string => {
  const b: string[] = []
  b.push(wh5BBox(170, 14, 400, 44, c52.panel, c52.ink))
  b.push(wh5BTxt(370, 42, 'The two cargo lists', 13.5, c52.ink))
  b.push(wh5BBox(50, 84, 310, 290, c52.paper, c52.tealInk))
  b.push(wh5BTxt(205, 112, 'west \u2192 east: the American list', 13, c52.tealInk, 'middle', '700'))
  b.push(wh5BTxt(205, 144, 'maize, potato, cassava', 11.5, c52.ink))
  b.push(wh5BTxt(205, 168, 'tomato, cacao, peanut', 11.5, c52.ink))
  b.push(wh5BTxt(205, 192, 'tobacco, turkey', 11.5, c52.ink))
  b.push(wh5BLine(80, 214, 330, 214, c52.tealInk, 1.2))
  b.push(wh5BTxt(205, 240, 'the calorie cargo of the exchange', 11.5, c52.ink))
  b.push(wh5BTxt(205, 264, 'maize and the potato lead it', 11.5, c52.ink))
  b.push(wh5BTxt(205, 292, 'self-replicating wealth \u2014', 11.5, c52.ink))
  b.push(wh5BTxt(205, 314, 'every meal an advertisement', 11.5, c52.ink))
  b.push(wh5BTxt(205, 344, 'the foods that rewrote diets', 11.5, c52.ink))
  b.push(wh5BBox(390, 84, 300, 290, c52.paper, c52.orange))
  b.push(wh5BTxt(540, 112, 'east \u2192 west: the Old World list', 13, c52.orange, 'middle', '700'))
  b.push(wh5BTxt(540, 144, 'wheat, sugarcane, rice, coffee', 11.5, c52.ink))
  b.push(wh5BTxt(540, 168, 'cattle, pigs, sheep, goats', 11.5, c52.ink))
  b.push(wh5BTxt(540, 192, 'horse, donkey, chicken', 11.5, c52.ink))
  b.push(wh5BLine(420, 214, 660, 214, c52.orange, 1.2))
  b.push(wh5BTxt(540, 240, 'the grain and animal cargo', 11.5, c52.ink))
  b.push(wh5BTxt(540, 264, 'walking wealth: meat, milk,', 11.5, c52.ink))
  b.push(wh5BTxt(540, 286, 'muscle, wool, draft and eggs', 11.5, c52.ink))
  b.push(wh5BTxt(540, 314, 'the companion species package', 11.5, c52.ink))
  b.push(wh5BTxt(540, 344, 'that re-landscaped the Americas', 11.5, c52.ink))
  b.push(wh5BArrow(364, 205, 386, 205, c52.amber))
  b.push(wh5BArrow(386, 245, 364, 245, c52.tealInk))
  b.push(wh5BBox(120, 400, 500, 86, c52.panel2, c52.orange))
  b.push(wh5BTxt(370, 428, 'why calories traveled better than conquerors', 13, c52.orange))
  b.push(wh5BTxt(370, 452, 'seeds and animals are self-replicating wealth, adopted', 11.5, c52.ink))
  b.push(wh5BTxt(370, 472, 'because adoption pays the adopter \u2014 no garrison required', 11.5, c52.ink))
  return wh5BSvg(740, 510, 'The two-way exchange diagram: the west to east American list of maize, potato, cassava, tomato, cacao, peanut, tobacco and turkey against the east to west Old World list of wheat, sugarcane, rice, coffee, cattle, pigs, sheep, goats, horse, donkey and chicken', b)
}

/* F3 — the smallpox panel                                             */
const wh5BF3 = (): string => {
  const b: string[] = []
  b.push(wh5BBox(170, 14, 400, 44, c52.panel, c52.ink))
  b.push(wh5BTxt(370, 42, 'Tenochtitlan, 1520: the toll before the fall', 13.5, c52.ink))
  b.push(wh5BBox(50, 84, 310, 190, c52.paper, c52.red))
  b.push(wh5BTxt(205, 112, 'the city, 1520', 13, c52.red, 'middle', '700'))
  b.push(wh5BTxt(205, 140, '200,000 people inside Tenochtitlan,', 11.5, c52.ink))
  b.push(wh5BTxt(205, 164, 'the island city of the Mexica', 11.5, c52.ink))
  b.push(wh5BTxt(205, 188, 'the year before the city fell', 11.5, c52.ink))
  b.push(wh5BLine(80, 210, 330, 210, c52.red, 1.2))
  b.push(wh5BTxt(205, 236, '1521 \u2212 1492 = 29', 12.5, c52.red))
  b.push(wh5BTxt(205, 260, 'the fall: 29 years after the landfall', 11.5, c52.ink))
  b.push(wh5BBox(390, 84, 300, 190, c52.paper, c52.red))
  b.push(wh5BTxt(540, 112, 'the epidemic, 1520', 13, c52.red, 'middle', '700'))
  b.push(wh5BTxt(540, 140, 'smallpox killed an estimated', 11.5, c52.ink))
  b.push(wh5BTxt(540, 164, '40 percent of the 200,000', 11.5, c52.ink))
  b.push(wh5BLine(420, 186, 660, 186, c52.red, 1.2))
  b.push(wh5BTxt(540, 212, '0.40 \u00d7 200,000 = 80,000', 12.5, c52.red))
  b.push(wh5BTxt(540, 236, 'dead in 1520, the year', 11.5, c52.ink))
  b.push(wh5BTxt(540, 258, 'before the city fell', 11.5, c52.ink))
  b.push(wh5BArrow(386, 180, 364, 180, c52.red))
  b.push(wh5BBox(120, 300, 500, 96, c52.panel2, c52.red))
  b.push(wh5BTxt(370, 328, 'the deadliest single agent of the catastrophe', 13, c52.red))
  b.push(wh5BTxt(370, 354, 'an 80 to 95 percent Indigenous reduction follows,', 11.5, c52.ink))
  b.push(wh5BTxt(370, 374, 'from the fifteenth century onward, across the hemisphere', 11.5, c52.ink))
  return wh5BSvg(740, 430, 'The smallpox panel: the city of 200,000 in 1520 beside the epidemic of 40 percent, 0.40 times 200,000 equals 80,000 dead, and the fall of 1521 twenty nine years after the landfall', b)
}

/* F4 — the 90-percent band chart (true to scale)                      */
const wh5BF4 = (): string => {
  const b: string[] = []
  b.push(wh5BBox(170, 14, 400, 44, c52.panel, c52.ink))
  b.push(wh5BTxt(370, 42, 'The band: an 80 to 95 percent reduction', 13.5, c52.ink))
  b.push(wh5BLine(120, 90, 120, 350, c52.ink, 1.6))
  b.push(wh5BLine(120, 350, 660, 350, c52.ink, 1.6))
  b.push(wh5BLine(114, 90, 126, 90, c52.ink, 1.2))
  b.push(wh5BLine(114, 220, 126, 220, c52.ink, 1.2))
  b.push(wh5BLine(114, 350, 126, 350, c52.ink, 1.2))
  b.push(wh5BTxt(108, 94, '100', 11.5, c52.ink, 'end'))
  b.push(wh5BTxt(108, 224, '50', 11.5, c52.ink, 'end'))
  b.push(wh5BTxt(108, 354, '0', 11.5, c52.ink, 'end'))
  b.push(wh5BRect(120, 103, 540, 39, c52.sep, c52.amber, 1.2))
  b.push(wh5BLine(120, 116, 660, 116, c52.tealInk, 1.6, '6 5'))
  b.push(wh5BTxt(150, 132, 'about 90 percent within 150 years of 1492', 12, c52.tealInk, 'start'))
  b.push(wh5BTxt(656, 99, '95 percent', 11.5, c52.amber, 'end'))
  b.push(wh5BTxt(656, 158, '80 percent', 11.5, c52.amber, 'end'))
  b.push(wh5BTxt(370, 300, 'the band holds the hemisphere\u2019s Indigenous reduction', 11.5, c52.ink))
  b.push(wh5BTxt(370, 322, 'from the fifteenth century onward', 11.5, c52.ink))
  b.push(wh5BTxt(126, 372, '1492', 11.5, c52.ink, 'start'))
  b.push(wh5BTxt(654, 372, '1642', 11.5, c52.ink, 'end'))
  b.push(wh5BTxt(370, 396, 'the 150-year window: 1492 + 150 = 1642', 12, c52.ink))
  return wh5BSvg(740, 430, 'The 90-percent band chart: a percent scale from 0 to 100 with the 80 to 95 percent Indigenous reduction band shaded and the about 90 percent line inside, running from 1492 to 1642', b)
}

/* F5 — the 80,000 bar (solution figure, true to scale)                */
const wh5BF5 = (): string => {
  const b: string[] = []
  b.push(wh5BBox(150, 14, 440, 44, c52.panel, c52.ink))
  b.push(wh5BTxt(370, 42, 'The 80,000 bar: 40 percent of 200,000', 13.5, c52.ink))
  b.push(wh5BTxt(100, 96, 'the city: 200,000 people inside Tenochtitlan, 1520', 11.5, c52.ink, 'start'))
  b.push(wh5BRect(100, 104, 560, 36, c52.panel, c52.tealInk, 1.6))
  b.push(wh5BTxt(115, 127, '200,000', 12, c52.tealInk, 'start'))
  b.push(wh5BTxt(100, 176, 'smallpox: 40 percent', 11.5, c52.red, 'start'))
  b.push(wh5BRect(100, 184, 224, 36, c52.red, c52.red, 1.6))
  b.push(wh5BTxt(115, 207, '80,000', 12, c52.white, 'start'))
  b.push(wh5BLine(324, 104, 324, 236, c52.amber, 1.6, '5 4'))
  b.push(wh5BTxt(336, 230, '40 percent of the city', 11.5, c52.amber, 'start'))
  b.push(wh5BTxt(370, 282, '0.40 \u00d7 200,000 = 80,000 dead the year before the city fell', 12.5, c52.ink))
  return wh5BSvg(740, 320, 'The 80,000 bar drawn to scale: the full pale bar is the 200,000 people inside Tenochtitlan in 1520 and the red bar is 40 percent of it, 80,000 killed by smallpox', b)
}

/* F6 — the 90-percent band chart, compact (solution figure)           */
const wh5BF6 = (): string => {
  const b: string[] = []
  b.push(wh5BBox(170, 14, 400, 44, c52.panel, c52.ink))
  b.push(wh5BTxt(370, 42, 'The reduction band, recomputed', 13.5, c52.ink))
  b.push(wh5BLine(100, 150, 640, 150, c52.ink, 1.6))
  b.push(wh5BLine(100, 142, 100, 158, c52.ink, 1.2))
  b.push(wh5BLine(370, 144, 370, 156, c52.ink, 1.2))
  b.push(wh5BLine(640, 142, 640, 158, c52.ink, 1.2))
  b.push(wh5BTxt(100, 178, '0', 11.5, c52.ink))
  b.push(wh5BTxt(370, 178, '50', 11.5, c52.ink))
  b.push(wh5BTxt(640, 178, '100', 11.5, c52.ink))
  b.push(wh5BRect(532, 120, 81, 44, c52.sep, c52.amber, 1.2))
  b.push(wh5BTxt(532, 112, '80', 11.5, c52.amber))
  b.push(wh5BTxt(613, 112, '95', 11.5, c52.amber))
  b.push(wh5BLine(586, 108, 586, 176, c52.tealInk, 1.6, '5 4'))
  b.push(wh5BTxt(586, 196, 'about 90 percent inside', 11.5, c52.tealInk))
  b.push(wh5BTxt(370, 226, 'the band: an 80 to 95 percent Indigenous reduction', 12, c52.ink))
  b.push(wh5BTxt(370, 252, 'about 90 percent within 150 years of 1492 \u2014 1492 + 150 = 1642', 12, c52.tealInk))
  return wh5BSvg(740, 280, 'The 90-percent band chart recomputed: a percent line from 0 to 100 with the 80 to 95 percent band shaded and the about 90 percent mark inside, dated 150 years after 1492', b)
}

/* F7 — the 12-25% potato share chart (solution figure, true to scale) */
const wh5BF7 = (): string => {
  const b: string[] = []
  b.push(wh5BBox(150, 14, 440, 44, c52.panel, c52.ink))
  b.push(wh5BTxt(370, 42, 'The potato dividend, drawn to scale', 13.5, c52.ink))
  b.push(wh5BTxt(100, 96, 'low estimate: 12 percent of the growth', 11.5, c52.tealInk, 'start'))
  b.push(wh5BRect(100, 104, 67, 36, c52.teal, c52.tealInk, 1.6))
  b.push(wh5BTxt(176, 127, '12 percent', 12, c52.tealInk, 'start'))
  b.push(wh5BTxt(100, 176, 'high estimate: 25 percent', 11.5, c52.orange, 'start'))
  b.push(wh5BRect(100, 184, 140, 36, c52.orange, c52.orange, 1.6))
  b.push(wh5BTxt(112, 207, '25 percent', 12, c52.white, 'start'))
  b.push(wh5BTxt(100, 262, 'the urbanization dividend: 47 percent of the increase', 11.5, c52.amber, 'start'))
  b.push(wh5BRect(100, 270, 263, 18, c52.amber, c52.amber, 1.2))
  b.push(wh5BTxt(372, 285, '47 percent', 12, c52.amber, 'start'))
  b.push(wh5BTxt(370, 322, 'the potato share of population growth, 1700\u20131900: 12 to 25 percent', 12, c52.ink))
  return wh5BSvg(740, 340, 'The 12 to 25 percent potato share chart drawn to scale: bars at 12 and 25 percent of Afro-Eurasian population growth from 1700 to 1900, and a 47 percent bar for the urbanization increase', b)
}

/* ==== SECTIONS ==== */

/* --- 1. the name --- */
const nameBlocks: Block[] = [
  { kind: 'heading', text: 'A name for the biggest biological event' },
  { kind: 'para', text: 'In 1972 the American historian Alfred Crosby gave this story its name: the Columbian exchange. Price the date first, because the date is an argument: 1972 − 1492 = 480, so the term arrived 480 years after the landfall it describes — a name for a process nearly five centuries old. Ships had been crossing in both directions the whole time, carrying seeds, animals, people and pathogens, and the traffic had rebuilt diets, fields, cities and populations on every shore long before anyone thought to gather it under one heading. Crosby\u2019s insight was not that things moved between the Americas and Afro-Eurasia — everyone knew that — but that the moving things belonged to a single story: goods, germs and people as one biological system, launched by 1492 and still running when he wrote. This lesson adopts his term and his method, and it reads the exchange the way he taught readers to: as one system, priced with the numbers the evidence supports.' },
  { kind: 'para', text: 'What does the name buy? Before Crosby, the crops were agronomy, the epidemics were medical history, and the migrations were colonization; each field told its own tale with its own cast. The term joins them. The maize and the potato sit on one list with smallpox and syphilis, with the horse and sugarcane, and with the settlers and the enslaved Africans carried across the same ocean, because all of it moved on the same ships, under the same wind circuits, along the lanes lesson 5.1 opened. A reader who holds the system sees the connections the separate fields hide: the epidemic that decided a siege is the same biological event as the tuber that fed Irish and Chinese tables, and the labor demand that repopulated the Americas is the hinge into the Atlantic system of 5.3. Goods, germs and people: one ocean, one traffic, one name.' },
  { kind: 'para', text: 'The chapter bridge runs through the hull. Lesson 5.1 priced the instruments — caravel and nau, compass and astrolabe, the volta that made the ocean a circuit — and ended where every sea lane ends: with cargo. This lesson is about the cargo. The holds that beat the hump in chapter 4 now carry biology instead of silk: seeds that replicate themselves in foreign soil, animals that multiply without a manifest, microbes that travel free inside every sailor and passenger. That is the quiet inversion this lesson tracks: the most consequential cargo of the transoceanic age was never ordered by any merchant. It paid for itself wherever it landed — calories, meat, muscle, and, unplanned and unstoppable, death.' },
  { kind: 'para', text: 'The Crosby timeline figure draws the term gap to scale: a line from 1492 to 1972 with 1520 marked along it — the year smallpox reached Tenochtitlan — and the whole span priced as 480 years from landfall to name. Read the figure honestly: the traffic did not wait for its name, and the name does not close the story; the exchange still runs, in both directions, in everything from wheat fields to influenza strains. But 480 years of two-way biological traffic before anyone named it tells you how unobvious the unity was, and how much Crosby\u2019s single term clarifies. Hold that figure; the sections that follow walk the system\u2019s lists in order — the two cargo lists, then the germ list, then the people.' },
  { kind: 'para', text: 'The stakes are judgment stakes. The exam asks about the Columbian exchange as a comparative and causal frame — what moved, in which direction, with what consequence — and the honest answer requires holding two truths at once, which is why this lesson keeps a ledger rather than a verdict. The exchange enriched the Old World and devastated the New; both clauses are examinable, and neither cancels the other. By the end you will be able to state the term\u2019s origin and date, recite both cargo lists from memory, compute the Tenochtitlan toll, quote the reduction band with the 90 percent mark inside it, price the potato\u2019s dividend, and name the return leg — the full anatomy of the biggest biological event in the historical record.' },
  { kind: 'callout', tone: 'definition', title: 'The Columbian exchange', text: 'The Columbian exchange is the two-way transfer of plants, animals, people and pathogens between the Americas (the New World) and Afro-Eurasia (the Old World) that the 1492 landfall began. Its cargo ran in both directions: American staples went east; Old World grains, livestock and germs went west. Alfred Crosby named the system in 1972 — 480 years after the landfall — and the name\u2019s claim is unity: goods, germs and people as one biological process, not separate histories.' },
  { kind: 'figure', caption: 'The Crosby timeline figure: a true-scale line from 1492 to 1972 with 1520 marked — 1972 − 1492 = 480 years from landfall to the name of the exchange.', svg: wh5BF1() },
]

/* --- 2. the two cargo lists --- */
const listsBlocks: Block[] = [
  { kind: 'heading', text: 'The two cargo lists' },
  { kind: 'para', text: 'Start with the list that went west to east — the American cargo, the exchange\u2019s greatest gift to the rest of the world\u2019s dinner. Maize led it: the American grain that grows from sea level to highland, yields heavily, and travels as seed corn in a sack. The potato followed, the high-altitude tuber that feeds people where wheat and rice fail, and cassava, the root that turns poor tropical soils into calories. The tomato went east and rewrote Mediterranean cooking; cacao became the drink and then the confection of two continents; the peanut crossed into African and Asian fields; tobacco became the Old World\u2019s habit and its cash crop; and the turkey completed the list as the Americas\u2019 one domesticated bird. Every item on this list is now so ordinary in Afro-Eurasian life that its American birthplace surprises people — which is precisely the measure of how completely the exchange rewrote the world\u2019s diet.' },
  { kind: 'para', text: 'Now the east-to-west list — the Old World cargo. The grains came first: wheat, the settlers\u2019 staple, planted in American soils from Mexico to the pampas; sugarcane, the crop that would organize the Atlantic\u2019s plantation economy; rice, carried to the wet lowlands; and coffee, the Old World shrub that found a second home in American highlands. Then the animals, the cargo with no seed stage at all: cattle, pigs, sheep and goats arrived as walking wealth — meat, milk, wool, hides, draft power and manure; the horse remade life on the American plains for hunter and herder alike; the donkey carried what roads could not; and the chicken became the world\u2019s cheapest protein. Wheat and cattle, horse and sugarcane: the Old World re-landscaped the New with its own companion species, the biological package Europeans had assembled over millennia and unloaded, whole, on American shores.' },
  { kind: 'para', text: 'Why did the lists travel so fast and so deep? Because calories traveled better than conquerors. A crop is self-replicating wealth: a farmer who adopts maize or the potato feeds his family better this year and plants more of it next year, and no decree, garrison or tax collector is required — the adoption pays the adopter. Animals compound the same way: every cow is a factory for the next cow, and pigs convert whatever they find into pork. Conquest, by contrast, must pay for itself forever — every captured valley needs a garrison, and every garrison needs a payroll. The exchange\u2019s cargo lists spread farmer by farmer and meal by meal, faster than any army marched and deeper than any flag planted, because each meal was its own advertisement. That is the sentence to carry into any exam answer about the exchange\u2019s speed: the calories recruited their own carriers.' },
  { kind: 'para', text: 'The two-way exchange diagram sets both lists side by side — the American card against the Old World card — with the arrows running in both directions between them, because the traffic was never one-way delivery. The same hulls carried maize east and wheat west; the same voyage could unload cattle in Veracruz and load cacao for Seville. Read the diagram\u2019s bottom line as the section\u2019s thesis: the lists moved on the same ships, under the same wind circuits, as one loop. And notice what the cargo cards do not show: the third list, the germs, moved on those same decks without any farmer\u2019s choice — and the germ traffic, mostly one-way, outweighed both cargo lists combined. That third list is the next section\u2019s subject.' },
  { kind: 'para', text: 'One more asymmetry belongs on the record before the catastrophe: the lists are unequal in consequence. The east-to-west list carried the animals and grains that remade American labor and diet; the west-to-east list carried the calories that would feed Afro-Eurasia\u2019s centuries of growth — the potato\u2019s 12 to 25 percent dividend and maize\u2019s everywhere-spread are this list\u2019s yield, priced in section 4. But both cargo lists together are dwarfed by what else crossed: the diseases. Sugarcane would organize the plantation system of 5.3, and the horse would carry the plains cultures; still, no seed or animal on either list changed human numbers the way the unchosen cargo did. Keep the lists in proportion: the exchange\u2019s food made more lives possible; its germs ended more lives than any conqueror. Both facts, one system.' },
  { kind: 'figure', caption: 'The two-way exchange diagram: the west-to-east list (maize, potato, cassava, tomato, cacao, peanut, tobacco, turkey) against the east-to-west list (wheat, sugarcane, rice, coffee, cattle, pigs, sheep, goats, horse, donkey, chicken) — both moving on the same ships.', svg: wh5BF2() },
]

/* --- 3. the disease catastrophe --- */
const diseaseBlocks: Block[] = [
  { kind: 'heading', text: 'The disease catastrophe' },
  { kind: 'para', text: 'Now the third list, and the section that must be handled with gravity. The Old World\u2019s darkest cargo was communicable disease — smallpox first among it, with measles, typhus and the rest — and it met populations with no inherited exposure to any of them. From the fifteenth century onward the result was an 80 to 95 percent reduction in the Indigenous population of the Americas: a band, held honestly, because the catastrophe\u2019s exact total cannot be known, but its order of magnitude is beyond serious dispute. A reduction of that size is not a war statistic; it is the largest demographic event in the historical record — communities, languages, knowledge systems and family lines ended across two continents within a few generations. Every other topic in this chapter runs downstream of this fact, and this lesson refuses to hurry past it.' },
  { kind: 'para', text: 'The toll has a face and a date. In 1520 — the year before Tenochtitlan fell — smallpox swept the island city, killing an estimated 40 percent of the roughly 200,000 people inside it. Do the arithmetic the way the evidence allows: 0.40 × 200,000 = 80,000. Eighty thousand dead in one city in one epidemic year, before the siege that the conquistadors\u2019 memoirs present as a conquest had even concluded; the epidemic, not the assault, broke the city\u2019s capacity to resist. Set the date against the landfall and the speed of the catastrophe appears: 1521 − 1492 = 29 — the greatest city of the Americas fell twenty-nine years after Columbus first made landfall, one year after smallpox had gutted it. The city\u2019s fall is usually narrated as a military event. The numbers say otherwise, and the exam should hear the correction.' },
  { kind: 'para', text: 'The pattern repeated wherever the ships went, and worse than once: epidemics ran ahead of the Europeans themselves, carried along trade paths into interiors no Spaniard had yet reached, so that communities were devastated by diseases whose source they had never seen. Susceptibility was the deep cargo: generations of contact with Old World diseases had pruned Afro-Eurasian populations, while the Americas\u2019 disease environment had never included smallpox or measles at all. When the two disease worlds finally touched, the traffic was catastrophically one-way — Old World communicable disease moved west with terrible efficiency, while the Americas gave back, as far as the evidence shows, one devastating disease in return. That single return, syphilis, belongs to section 4. Here the direction matters: the catastrophe\u2019s germs rode the east-to-west list without appearing on any manifest.' },
  { kind: 'para', text: 'The smallpox panel fixes the toll of 1520 in one view: the city\u2019s 200,000 on the left card, the epidemic\u2019s 40 percent and its product — 0.40 × 200,000 = 80,000 — on the right, with the fall of 1521 and its 29-year gap from the landfall beneath. Then look up from the city to the hemisphere: the panel\u2019s bottom line carries the band, 80 to 95 percent, because Tenochtitlan is one documented instance of a process that ran everywhere the ships touched. The city gives the catastrophe its arithmetic; the band gives it its scale. Neither the arithmetic nor the scale is negotiable in an honest account, and neither should be quoted without the other.' },
  { kind: 'para', text: 'The band itself deserves a figure and a discipline. The 90-percent band chart draws the 80 to 95 percent reduction as the shaded region it is — a range, not a line — and marks inside it the finding that about 90 percent of the Indigenous population was lost within 150 years of 1492. Date the mark: 1492 + 150 = 1642. Within roughly one and a half centuries of the first landfall, the hemisphere\u2019s Indigenous population had fallen to something near a tenth of what it had been — and the mark sits inside the band, nearer its top, which is exactly where the best estimates place it. Why a band at all? Because pre-contact population counts are built from archaeology, testimony and back-projection, not from censuses; honest demography quotes the range and refuses decimal-point certainty. The band is not vagueness. It is the correct shape of the evidence, and quoting it that way is the exam skill.' },
  { kind: 'para', text: 'One more consequence belongs here, because every later chapter of the story depends on it: the demographic earthquake emptied the Americas\u2019 labor market. A population reduced by 80 to 95 percent could not field the workers that mines, fields and ports would soon demand, and the labor that filled the gap came across the Atlantic — which is the hinge into 5.3\u2019s Atlantic system. The catastrophe is therefore not only an ending; it is the cause of the system that follows. Keep the causal chain intact: the germs ran west, the population fell, the demand for labor rose, and the ships returned with captives. The cargo lists and the germ list are one system, and 5.3 will price the human cargo.' },
  { kind: 'callout', tone: 'warn', title: 'Quote the band, not a false total', text: 'The most common exam error in this material is precision theft: quoting a single hemisphere total — some specific millions figure — as if a census had been taken. No census was. The evidence supports the band, 80 to 95 percent; the Tenochtitlan arithmetic, 0.40 × 200,000 = 80,000; and the 90 percent mark within 150 years of 1492 — and nothing decimal-precise beyond them. The second error is tonal: treating these numbers as a ledger of abstractions. They describe the largest demographic catastrophe in the record; write about it with the precision it deserves and the gravity it demands.' },
  { kind: 'figure', caption: 'The smallpox panel: the city of 200,000 in 1520 beside the epidemic of 40 percent — 0.40 × 200,000 = 80,000 dead — and the fall of 1521, 29 years after the landfall.', svg: wh5BF3() },
  { kind: 'figure', caption: 'The 90-percent band chart: the 80 to 95 percent Indigenous reduction shaded as the range it is, with the about 90 percent mark inside — 1492 + 150 = 1642, within 150 years of the landfall.', svg: wh5BF4() },
]

/* --- 4. the return leg and the dividends --- */
const dividendsBlocks: Block[] = [
  { kind: 'heading', text: 'The return leg and the dividends' },
  { kind: 'para', text: 'The germ traffic was not entirely one-way. Syphilis — the return leg — likely traveled west to east, possibly with Columbus\u2019s crew, in the exchange\u2019s first years: the one devastating disease the Americas apparently gave back to Afro-Eurasia. The evidence is forensic and the language must stay honest — likely, possibly — but the shape of the event is clear enough: a new epidemic disease appears in Europe in the exchange\u2019s opening years, behaves like nothing in the Old World\u2019s medical memory, and is traced by centuries of scholarship back across the Atlantic. Whatever its precise route, its meaning is fixed: the exchange\u2019s biology ran in both directions. The ocean connected two disease worlds, and susceptibility ran both ways.' },
  { kind: 'para', text: 'Call syphilis the dark mirror, and mean the mirror exactly. Smallpox went east to west and met a population with no inherited exposure; syphilis went west to east and met populations with no inherited exposure either. Each shore suffered the other\u2019s germ — but not equally: the Old World\u2019s portfolio of communicable diseases, arriving in the Americas together, produced a demographic catastrophe; the Americas\u2019 single return, meeting Afro-Eurasia\u2019s crowded and connected disease environment, produced a serious epidemic disease that became endemic rather than annihilating. The asymmetry of the two outcomes is the exchange\u2019s hardest fact, and both halves of it are examinable: the mirror is exact in direction, not in toll.' },
  { kind: 'para', text: 'Now the dividends — the west-to-east list\u2019s yield, priced. The potato carries the headline: scholars credit it with 12 to 25 percent of Afro-Eurasian population growth across the 200 years from 1700 to 1900. Check the window first: 1900 − 1700 = 200 — two full centuries of growth on two continents, and a single American tuber is credited with an eighth to a quarter of it. The mechanism is agronomy, not magic: the potato grows calories where Old World grains failed — in wet cold, at altitude, in thin soils — and it fed the northern and highland populations that wheat and rice could not. A crop that turns unfarmable land into farmland does not merely feed more people; it makes more people possible, and across 200 years the compounding is exactly what the 12 to 25 percent share measures.' },
  { kind: 'para', text: 'The potato\u2019s second dividend is urban. The same scholarship credits it with 47 percent of the urbanization increase over the same window — because cities eat what fields ship, and a staple that bursts the calorie ceiling of northern and highland agriculture frees hands from the land. The 47 percent figure is the potato dividend\u2019s city face: more food per hectare meant more people who did not have to farm, and the cities of Afro-Eurasia grew on American calories. And maize ran beside it the whole way — the other staple that crossed everywhere, from Mediterranean fields to Chinese farms to African plots, feeding people, poultry and livestock alike. The potato got the headline shares; maize got the geography. Together they are the Americas\u2019 caloric bequest to the Old World, and they belong in every exam answer about why the exchange enriched it.' },
  { kind: 'example', title: 'Pricing the potato dividend', steps: [
    'Sol. Fix the window, then read the shares against it.',
    'Now, the window: 1900 − 1700 = 200 — the dividend is measured over 200 years of Afro-Eurasian growth, from 1700 to 1900.',
    'Then, the growth share: 12 to 25 percent — the potato is credited with an eighth to a quarter of two continents\u2019 population growth across those two centuries.',
    'So, the city share: 47 percent of the urbanization increase over the same window — the same tuber, priced in cities instead of cradles.',
    'Hence the dividend: one American crop, one 200-year window, two shares — 12 to 25 percent of the growth and 47 percent of the urbanization increase.',
  ] },
  { kind: 'para', text: 'Hold the section\u2019s two halves together, because they are one story. The return leg and the dividend are the west-to-east traffic\u2019s two faces: the Americas gave Afro-Eurasia one disease and the two staples that fed its centuries of growth. The exam will sometimes ask which single item on the west-to-east list mattered most, and the honest answer is that the question has two correct answers at different scales — syphilis as the demographic event of the exchange\u2019s first decades, the potato as the demographic engine of its last two centuries, with maize underneath both. The exchange enriched no shore more than it enriched Afro-Eurasia, and the enrichment is countable: 12 to 25, 47, and 200.' },
  { kind: 'callout', tone: 'insight', title: 'Two staples, one continent\u2019s bequest', text: 'It is worth standing still on what the west-to-east list achieved. The potato\u2019s 12 to 25 percent of population growth and 47 percent of urbanization increase across the 200-year window from 1700 to 1900 are shares of the modern world\u2019s demographic take-off, traced by economic historians to a tuber the Old World had never seen before 1492; maize did the same work across more ground, feeding kitchens, farms and livestock on three continents. The Americas\u2019 bequest to Afro-Eurasia was caloric, permanent and still compounding — which is exactly why the same exchange\u2019s dark mirror, syphilis running the other way, does not balance the books. The lists were never equal; the exchange was never fair; it was enormous.' },
]

/* --- 5. why it rewrote the world --- */
const rewriteBlocks: Block[] = [
  { kind: 'heading', text: 'Why the exchange rewrote the world' },
  { kind: 'para', text: 'Add the lists up and the world they made comes into view. The demographic earthquake had emptied the Americas: a population reduced by 80 to 95 percent could not supply the labor that American mines, fields and ports would soon demand, and the gap filled across the ocean — the Americas were repopulated from Africa and Europe. That repopulation is the bridge to 5.3\u2019s Atlantic system, where the ships begin carrying captives in chains and the plantation economy organizes the ocean around sugar and slavery. The exchange, in other words, did not just move biology; it moved the people-history of two hemispheres. The Afro-Eurasian crops and animals went west to sustain colonies, the American calories went east to sustain growth, and the human traffic ran on the demand the catastrophe created. One system, one ocean, every list coupled to the others.' },
  { kind: 'para', text: 'The cuisines tell the rewrite most vividly, because cuisines keep receipts. The Italian kitchen without the tomato is unthinkable, and the tomato is American. Indian cooking\u2019s heat is chili, and the chili is American. The Irish table\u2019s staple was the potato, and Chinese fields took the sweet potato so thoroughly that it reads as native. Maize crossed everywhere — Italian polenta, African porridge, Chinese farms — and the turkey, cacao, peanut and cassava settled into diets that had never known them. Every item on the west-to-east list stopped being foreign within a few generations of arrival; that is what adoption without decree achieves. The exchange\u2019s deepest cultural footprint is this: foods so thoroughly adopted that their origins are forgotten, on every shore at once.' },
  { kind: 'para', text: 'Now the honest accounting, which is the exam\u2019s favorite judgment about this material. The exchange enriched the Old World: the potato\u2019s 12 to 25 percent of population growth and 47 percent of urbanization increase across the 200 years from 1700 to 1900, maize everywhere, the animals\u2019 draft and diet, the crops that diversified every kitchen. And the exchange devastated the New: the 80 to 95 percent Indigenous reduction, the 80,000 dead in Tenochtitlan in 1520, about 90 percent lost within 150 years of 1492, the cultures and polities that never recovered. Both clauses are true, both are countable, and neither cancels the other — the same ships delivered the enrichment and the devastation, often in the same hull. An answer that nets these against each other has failed the question; the assignment is to hold both books open at once.' },
  { kind: 'para', text: 'Why call it the biggest biological event? Because no other event moved so much life across so much water so fast, in both directions, permanently. Invasive species usually travel one way and usually fail; the exchange ran a two-way traffic for centuries with near-total establishment, because each transfer arrived with its niche prepared — Old World companion species onto American soils, American staples into Afro-Eurasian diets and fields. The exchange rebuilt the human diet of both hemispheres, repopulated one of them, reordered the labor of the other, and set the demographic path of the modern world. Crosby\u2019s word \u2018exchange\u2019 is precise: not conquest, not colonization — an exchange, mutual, biological, and irreversible.' },
  { kind: 'para', text: 'The hand-off forward is already written in the lists. Sugarcane went west in the east-to-west cargo and became the plantation system\u2019s engine — 5.3\u2019s Atlantic system, organized around sugar and the enslaved labor the demographic earthquake made demandable. And the silver that flows through 5.4 was mined by the labor the repopulated Americas supplied, priced by the Old World\u2019s hunger for the New. Keep the chain: the catastrophe created the labor demand, the Atlantic system filled it, and the silver economy monetized it. The exchange is the biological foundation under the rest of this chapter — which is why this lesson stops at the system, complete, and lets 5.3 price the human traffic.' },
  { kind: 'callout', tone: 'insight', title: 'Two truths, one system', text: 'The exam\u2019s strongest answers on the exchange refuse to pick a side. The exchange was the Old World\u2019s greatest subsidy — 12 to 25 percent of its 1700 to 1900 growth from one tuber, 47 percent of its urbanization increase, maize everywhere — and the New World\u2019s greatest catastrophe — 80,000 dead in one city in one year, 80 to 95 percent lost hemisphere-wide, about 90 percent within 150 years. Netting the two against each other is the error; the system carried both ledgers on the same decks. Write the exchange in two clauses and one connective: it enriched the Old World, it devastated the New — and the ships were the same ships.' },
  { kind: 'callout', tone: 'exam', title: 'Where this is examined — and the hand-off forward', text: 'AP World treats the Columbian exchange as a core causal frame for 1450 to 1750: expect prompts asking what moved in each direction and with what demographic and dietary consequences, with the crop lists, the disease catastrophe and the potato\u2019s shares as the standard evidence set. The NCERT register reads it as the biological dimension of global exchange — new crops, new foods, new diseases; quote the band and the dividend shares, never invented totals. UPSC GS-I sets it in one essay line: assess the exchange\u2019s role in reshaping demography and diet across both hemispheres. This lesson hands off COMPLETE to 5.3, where the Atlantic system organizes the labor demand the earthquake created, and to 5.4, where silver prices it.' },
]

/* --- 6. terms --- */
const termsBlocksB: Block[] = [
  { kind: 'terms', items: [
    { term: 'Columbian exchange', def: 'Crosby\u2019s 1972 name for the two-way transfer of plants, animals, people and pathogens between the Americas and Afro-Eurasia that 1492 began — goods, germs and people as one system, named 480 years after the landfall.' },
    { term: 'smallpox', def: 'The deadliest of the Old World diseases in the Americas: in 1520 it killed an estimated 40 percent of the 200,000 inside Tenochtitlan — 80,000 — the year before the city fell.' },
    { term: 'the demographic earthquake', def: 'The 80 to 95 percent Indigenous reduction from the fifteenth century onward, with about 90 percent reached within 150 years of 1492 — the largest demographic event in the record.' },
    { term: 'potato dividend', def: 'The potato\u2019s credited share: 12 to 25 percent of Afro-Eurasian population growth from 1700 to 1900, and 47 percent of the urbanization increase over the same window.' },
    { term: 'maize', def: 'The American grain that crossed everywhere on the west-to-east list — the other staple dividend beside the potato, feeding diets, farms and livestock across Afro-Eurasia.' },
    { term: 'syphilis', def: 'The return leg: the disease that likely traveled west to east, possibly with Columbus\u2019s crew — the exchange\u2019s dark mirror of smallpox, exact in direction, not in toll.' },
    { term: 'Old World', def: 'Afro-Eurasia as one biological shore of the exchange: the source of wheat, sugarcane, rice, coffee, the livestock and the horse — and of smallpox.' },
    { term: 'New World', def: 'The Americas as the other shore: the source of maize, potato, cassava, tomato, cacao, peanut, tobacco and turkey — and, likely, of syphilis.' },
    { term: 'Tenochtitlan', def: 'The island city of the Mexica with about 200,000 people inside in 1520, when smallpox killed an estimated 80,000 — the year before the city fell, 29 years after the landfall.' },
    { term: 'the two cargo lists', def: 'The exchange\u2019s goods ledger: west to east, maize, potato, cassava, tomato, cacao, peanut, tobacco, turkey; east to west, wheat, sugarcane, rice, coffee, cattle, pigs, sheep, goats, horse, donkey, chicken.' },
  ] },
]

/* --- 7. formula cards --- */
const formulaBlocksB: Block[] = [
  { kind: 'formula', name: 'The disease toll', latex: '0.40 \\times 200000 = 80000', note: 'smallpox in 1520 killed an estimated 40 percent of the 200,000 inside Tenochtitlan — 80,000 dead the year before the city fell' },
  { kind: 'formula', name: 'The growth share', latex: '12\\% \\le s \\le 25\\%', note: 'the potato credited with 12 to 25 percent of Afro-Eurasian population growth across the 200-year window from 1700 to 1900 — and 47 percent of the urbanization increase' },
  { kind: 'formula', name: 'The term gap', latex: '1972 - 1492 = 480', note: 'Crosby named the Columbian exchange 480 years after the 1492 landfall' },
  { kind: 'formula', name: 'The fall gap', latex: '1521 - 1492 = 29', note: 'Tenochtitlan fell 29 years after the landfall, one year after the smallpox toll of 1520' },
  { kind: 'formula', name: 'The band law', latex: '80 \\le d \\le 95', note: 'the honest band for the Indigenous reduction, with about 90 percent reached within 150 years of 1492 (1492 + 150 = 1642)' },
]

/* --- 8. quiz --- */
const quizBlocksB: Block[] = [
  { kind: 'quiz', title: 'Self-check quiz', items: [
    { q: 'The name for the whole two-way traffic — goods, germs and people between the Americas and Afro-Eurasia — was coined in 1972, 480 years after the landfall, by \u2026', options: ['Alfred Crosby, whose 1972 book named the Columbian exchange as one biological system', 'Vasco da Gama, who named it on his return from Calicut in 1498', 'Adam Smith, who described the exchange in his 1776 analysis of commerce', 'Christopher Columbus, who coined the term in the log of his first voyage'], answer: 0, explain: 'Crosby coined the Columbian exchange in 1972 — 1972 − 1492 = 480 years after the landfall — and the name\u2019s power is the unity it claims: goods, germs and people as one system. Da Gama\u2019s 1498 voyage belongs to the Indian Ocean lane, not the naming. Smith\u2019s commerce is economic, not biological, and Columbus recorded landfalls, not the two-way system that centuries of traffic would reveal.' },
    { q: 'In 1520, the year before Tenochtitlan fell, a single disease killed an estimated 40 percent of the 200,000 people inside the city — 80,000 dead. Which disease?', options: ['influenza, carried by the voyage\u2019s livestock', 'malaria, released from the valley wetlands', 'measles, arriving with the besieging army\u2019s tents', 'smallpox — the deadliest of the Old World diseases, 0.40 × 200,000 = 80,000'], answer: 3, explain: 'Smallpox led the catastrophe: in 1520 it killed an estimated 40 percent of the 200,000 inside Tenochtitlan — 0.40 × 200,000 = 80,000 — the year before the city fell. The other options name real Old World diseases, but none carries the pinned toll; the exam expects smallpox named first among the agents of the 80 to 95 percent Indigenous reduction.' },
    { q: 'Which crop heads the west-to-east list — the American grain that crossed everywhere as a staple of Afro-Eurasian diets?', options: ['wheat, the Old World\u2019s own staple grain', 'maize, the American grain that crossed everywhere', 'coffee, the Ethiopian shrub that went west', 'sugarcane, the plantation crop of the Atlantic system'], answer: 1, explain: 'Maize headlines the west-to-east list — the American grain adopted across Afro-Eurasia as a staple wherever it landed, the other staple dividend beside the potato. Wheat, coffee and sugarcane all ran the opposite direction, east to west: wheat as the settlers\u2019 grain, coffee from the Old World, and sugarcane as the plantation crop the Atlantic system would organize.' },
    { q: 'Scholars credit one American crop with 12 to 25 percent of Afro-Eurasian population growth from 1700 to 1900, and 47 percent of its urbanization increase. Which?', options: ['cacao, the drink crop of the elite', 'tobacco, the cash crop of the colonies', 'the potato — 12 to 25 percent of the growth, 47 percent of the urbanization increase', 'the turkey, the American bird of the eastward list'], answer: 2, explain: 'The potato dividend: across the 200-year window from 1700 to 1900, scholars credit the potato with 12 to 25 percent of Afro-Eurasian population growth and 47 percent of the urbanization increase — calories grown where Old World grains failed. Cacao and tobacco were valuable but minor feeders of population, and the turkey never fed two continents\u2019 growth.' },
    { q: 'The exchange\u2019s dark mirror ran the other way: which disease likely traveled west to east, possibly with Columbus\u2019s crew, as the return leg of the germ traffic?', options: ['syphilis, the return leg that struck Afro-Eurasia', 'smallpox, already the catastrophe of the Americas', 'malaria, riding the ships\u2019 water casks west', 'typhus, bred in the besieged cities of Mexico'], answer: 0, explain: 'Syphilis is the return leg: it likely traveled west to east, possibly with Columbus\u2019s crew — the one devastating disease the Americas apparently gave back, the exact mirror of smallpox\u2019s east-to-west catastrophe in direction though not in toll. Smallpox ran the opposite direction, and malaria and typhus are Old World diseases of the east-to-west traffic, not the return leg.' },
  ] },
]

/* --- 9. exercises (LAST block) --- */
const exerciseBlocksB: Block[] = [
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'State the term gap: Crosby named the exchange in 1972. How many years after the 1492 landfall was that, and why does the gap matter?', solution: [
        'Sol. One subtraction, then read the meaning.',
        'Now, the arithmetic: 1972 − 1492 = 480 — the name arrived 480 years after the landfall it names.',
        'Then, the meaning: the exchange had been running for nearly five centuries — goods, germs and people moving in both directions — before anyone gathered it all under one name.',
        'So, the gap is not a delay in the process but in the seeing: Crosby\u2019s contribution was to treat the traffic as one biological system rather than scattered stories.',
        'Hence the term gap: 1972 − 1492 = 480 years, the span between the landfall and the name of the exchange.',
      ], answer: '1972 − 1492 = 480 years from landfall to name' },
      { q: 'Compute the disease toll at Tenochtitlan: 40 percent of the 200,000 people inside the city in 1520. How many died, and in what year relative to the fall of the city?', solution: [
        'Sol. Convert the percent to a decimal and multiply.',
        'Now, the multiplication: 0.40 × 200,000 = 80,000 — an estimated 80,000 dead.',
        'Then, the timing: the epidemic struck in 1520, the year before the city fell in 1521 — and 1521 − 1492 = 29 years after the landfall.',
        'So, the scale: 80,000 dead in one city in one epidemic year, before the siege that the memoirs call the conquest had even concluded.',
        'Hence the toll: 0.40 × 200,000 = 80,000 dead in 1520, the year before the fall.',
      ], answer: '0.40 × 200,000 = 80,000 dead in 1520, the year before the fall' },
      { q: 'Read the reduction band: state the 80 to 95 percent Indigenous reduction and locate the roughly 90 percent decline inside it. What year is 150 years after 1492?', solution: [
        'Sol. State the band, place the mark inside it, then add the years.',
        'Now, the band: from the fifteenth century onward the Indigenous reduction ran from 80 to 95 percent — the honest range, not a single figure.',
        'Then, the mark: about 90 percent within 150 years of 1492, and 90 sits between 80 and 95, inside the band near its top.',
        'So, the date arithmetic: 1492 + 150 = 1642 — the 90 percent mark is reached roughly 150 years after the landfall.',
        'Hence the band with its mark: 80 to 95 percent, about 90 percent inside it, and 1492 + 150 = 1642.',
      ], answer: '80 to 95 percent band; about 90 percent inside; 1492 + 150 = 1642' },
    ] },
    { level: 'L2', questions: [
      { q: 'Draw the 80,000 bar to scale: if the full bar is the 200,000 people inside Tenochtitlan in 1520, how long is the bar of smallpox deaths at 40 percent? Verify the toll.', solution: [
        'Sol. Set the full bar, then take 40 percent of it, and check the scale.',
        'Now, the full bar: 200,000 people — the whole city\u2019s population in 1520, the year before the fall.',
        'Then, the red bar: 0.40 × 200,000 = 80,000, so the smallpox bar is 40 percent of the full bar\u2019s length — 40 units for every 100 of the city.',
        'So, the scale check: the two bars are drawn to this exact ratio in the 80,000 bar below — the red bar ends two fifths of the way along the pale one.',
        'Hence the bar and the toll agree: 40 percent of 200,000 is 80,000 dead, drawn to scale below.',
      ], answer: 'the smallpox bar is 40 percent of the 200,000 bar — 0.40 × 200,000 = 80,000 dead in 1520', figures: [
        { caption: 'The 80,000 bar: 40 percent of the 200,000 inside Tenochtitlan in 1520, drawn to scale.', svg: wh5BF5() },
      ] },
      { q: 'Verify the 90 percent mark against the band: is a 90 percent decline within 150 years of 1492 inside the 80 to 95 percent reduction band? Date the mark.', solution: [
        'Sol. Test the mark against both edges of the band, then date it.',
        'Now, the lower edge: 80 ≤ 90 — the mark clears the floor of the band.',
        'Then, the upper edge: 90 ≤ 95 — the mark stays under the ceiling, so about 90 percent sits inside the band, nearer its top.',
        'So, the dating: 1492 + 150 = 1642 — within 150 years of the landfall, roughly the year 1642.',
        'Hence the check: the 90 percent mark is inside the 80 to 95 band, reached about 150 years in — the 90-percent band chart below draws both facts at once.',
      ], answer: '90 sits inside the 80 to 95 band; 1492 + 150 = 1642', figures: [
        { caption: 'The 90-percent band chart, recomputed: the 80 to 95 percent band with the about 90 percent mark inside, 150 years after 1492.', svg: wh5BF6() },
      ] },
      { q: 'Recite the two cargo lists from memory: name at least four items moving west to east and four moving east to west, and name the cargo the lists leave out.', solution: [
        'Sol. Recall the two cards of the two-way exchange diagram, then judge what is missing.',
        'Now, west to east: maize, potato, cassava, tomato — and with them cacao, peanut, tobacco and the turkey.',
        'Then, east to west: wheat, sugarcane, rice, coffee — and with them cattle, pigs, sheep, goats, the horse, the donkey and the chicken.',
        'So, the missing cargo: the germs — smallpox above all — moved east to west without any farmer ever choosing to ship them, and their demographic effect outran every seed and animal on either list.',
        'Hence the lists: the American staples went east, the Old World\u2019s grains and animals went west, and the germ list — uninvited — decided the demographic fate.',
      ], answer: 'west to east: maize, potato, cassava, tomato, cacao, peanut, tobacco, turkey; east to west: wheat, sugarcane, rice, coffee, cattle, pigs, sheep, goats, horse, donkey, chicken' },
    ] },
    { level: 'L3', questions: [
      { q: 'Explain why calories traveled better than conquerors: why did seeds and animals spread faster and deeper than any army\u2019s orders?', solution: [
        'Sol. Compare how a crop and a conquest each propagate.',
        'Now, the crop\u2019s logic: a seed that yields more food per field is adopted because it pays the planter — maize and the potato spread farmer by farmer, field by field, with no decree required.',
        'Then, the animal\u2019s logic: cattle, pigs, sheep, goats and chickens are self-replicating wealth — meat, milk, muscle and manure that multiply wherever they are landed.',
        'So, the contrast: conquerors must garrison what they take, but calories recruit their own carriers — every meal is an advertisement, and adoption outruns any army.',
        'Hence the lesson\u2019s line: calories traveled better than conquerors because adoption pays the adopter, while conquest must pay the garrison.',
      ], answer: 'seeds and animals are self-replicating wealth, adopted because adoption pays the adopter — no decree or garrison required' },
      { q: 'The lesson insists the reduction is quoted as a band: explain why honest demography gives 80 to 95 percent rather than one number, and where the about 90 percent mark sits.', solution: [
        'Sol. Separate what the sources fix from what they cannot.',
        'Now, what is fixed: the catastrophe\u2019s order of magnitude — from the fifteenth century onward the Indigenous population fell by at least four fifths and by as much as nineteen twentieths.',
        'Then, what is not: pre-contact counts are estimates built from archaeology, testimony and back-projection, so the honest statement is the band — 80 to 95 percent — not a spurious precise total.',
        'So, the mark: about 90 percent within 150 years of 1492 sits inside the band, near its top — 1492 + 150 = 1642.',
        'Hence the discipline: quote the band, place the 90 percent mark inside it, and refuse decimal-point certainty the evidence cannot support.',
      ], answer: '80 to 95 percent, because pre-contact counts are estimates; the about 90 percent mark sits inside the band, 150 years after 1492' },
      { q: 'Syphilis is called the return leg and the exchange\u2019s dark mirror: state which direction it likely traveled, with whom it may have arrived, and why the mirror image is exact.', solution: [
        'Sol. Fix the direction, the carrier, and the symmetry.',
        'Now, the direction: syphilis likely traveled west to east — the one devastating disease the Americas apparently gave back to Afro-Eurasia.',
        'Then, the carrier: it may have ridden home with Columbus\u2019s crew, sailors who had crossed on the very lanes the exchange runs on.',
        'So, the mirror: smallpox went east to west and met a population with no inherited exposure; syphilis went west to east and met populations with none either — each shore suffered the other\u2019s germ.',
        'Hence the dark mirror: the exchange\u2019s germ traffic ran both ways — wildly unequal in toll, but exact in symmetry of susceptibility.',
      ], answer: 'syphilis likely went west to east, possibly with Columbus\u2019s crew — the mirror of smallpox\u2019s east-to-west catastrophe' },
    ] },
    { level: 'L4', questions: [
      { q: 'Price the potato dividend: scholars credit the potato with 12 to 25 percent of Afro-Eurasian population growth from 1700 to 1900. State the window\u2019s length and read the two bars on the 12-25% potato share chart.', solution: [
        'Sol. Fix the window, then read the share band against it.',
        'Now, the window: 1900 − 1700 = 200 — the dividend is measured over 200 years of growth, two full centuries.',
        'Then, the low bar: 12 percent — even the conservative estimate makes the potato an eighth of all Afro-Eurasian population growth across those two centuries.',
        'So, the high bar: 25 percent — at the top of the range, a quarter of two continents\u2019 growth traces to one American tuber; and the same scholarship credits it with 47 percent of the urbanization increase.',
        'Hence the dividend: 12 to 25 percent of 1700 to 1900\u2019s growth — a 200-year window — drawn to scale on the 12-25% potato share chart below.',
      ], answer: '1900 − 1700 = 200-year window; potato credited with 12 to 25 percent of growth and 47 percent of the urbanization increase', figures: [
        { caption: 'The 12-25% potato share chart: the potato credited with 12 to 25 percent of Afro-Eurasian population growth from 1700 to 1900, and 47 percent of the urbanization increase.', svg: wh5BF7() },
      ] },
      { q: 'Order the catastrophe\u2019s timeline: 1520 smallpox, 1521 the fall of Tenochtitlan, the about 90 percent mark. Place each against the landfall of 1492 with the gaps computed.', solution: [
        'Sol. Three events, two gaps, one landfall anchor.',
        'Now, the first gap: the smallpox epidemic takes Tenochtitlan\u2019s 200,000 in 1520 — and 1521 − 1492 = 29, so the fall that follows comes 29 years after the landfall, one year after the epidemic.',
        'Then, the toll inside that first gap: 0.40 × 200,000 = 80,000 dead in 1520, the year before the city fell.',
        'So, the long gap: about 90 percent of the Indigenous reduction is reached within 150 years of 1492 — 1492 + 150 = 1642 — inside the 80 to 95 percent band.',
        'Hence the ordered timeline: 1492 the landfall; 1520 the epidemic, 80,000 dead; 1521 the fall, 29 years in; about 1642 the 90 percent mark, 150 years in.',
      ], answer: '1492 landfall; 1520 smallpox, 80,000 dead; 1521 the fall, 29 years after 1492; about 90 percent within 150 years, by 1642' },
    ] },
    { level: 'L5', questions: [
      { q: 'Evaluate the honest accounting: the exchange enriched the Old World and devastated the New. Defend both halves with the lesson\u2019s numbers.', solution: [
        'Sol. Run the two ledgers side by side and refuse to net them.',
        'Now, the enrichment ledger: the potato carries 12 to 25 percent of Afro-Eurasian growth across the 200 years from 1700 to 1900 and 47 percent of the urbanization increase; maize and the animals compound it.',
        'Then, the devastation ledger: an 80 to 95 percent Indigenous reduction, with smallpox alone killing 0.40 × 200,000 = 80,000 in Tenochtitlan in 1520 — and about 90 percent reached within 150 years of 1492.',
        'So, the asymmetry: the calories and the animals flowed for centuries, compounding; the germs struck first and hardest — and the same ships delivered both.',
        'Hence the accounting: both clauses are true at once — the exchange was the Old World\u2019s greatest subsidy and the New World\u2019s greatest catastrophe, and the exam asks you to hold both.',
      ], answer: 'enriched: 12 to 25 percent of 1700 to 1900 growth and 47 percent of urbanization; devastated: 80 to 95 percent reduction, 80,000 dead in 1520, about 90 percent within 150 years' },
      { q: 'Why does the potato share come as a range — 12 to 25 percent — while the Tenochtitlan toll comes as a single product, 0.40 × 200,000 = 80,000? Compare the two evidence situations.', solution: [
        'Sol. Match each figure to the kind of evidence behind it.',
        'Now, the toll: one city, one epidemic year — 40 percent of a counted 200,000 — a single multiplication: 0.40 × 200,000 = 80,000.',
        'Then, the share: two centuries of growth across two continents, attributed by economic historians through models of yield, trade and diet — hence the range, 12 to 25 percent, an honest interval over a 200-year window.',
        'So, the rule: city-scale, single-source events can carry point estimates; hemisphere-scale, multi-century attributions must carry bands.',
        'Hence the comparison: 80,000 is one city\u2019s epidemic arithmetic; 12 to 25 percent is the honest shape of a 200-year attribution — and the 47 percent urbanization share keeps the same honesty.',
      ], answer: 'the toll is a single-city multiplication, 0.40 × 200,000 = 80,000; the share is a 200-year, two-continent attribution, hence the 12 to 25 percent band' },
    ] },
    { level: 'L6', questions: [
      { q: 'Write the thesis in one paragraph using every pinned number: 480, 200,000, 40 percent, 80,000, 29, 80 to 95, about 90 in 150 years, 12 to 25, 200, and 47.', solution: [
        'Sol. Assemble the thesis in the lesson\u2019s order: name, lists, catastrophe, dividend, verdict.',
        'Now, the name and the lists: 1972 − 1492 = 480 years after the landfall, Crosby named the exchange — two cargo lists moving both ways, and a germ list nobody chose.',
        'Then, the catastrophe: in 1520 smallpox killed an estimated 40 percent of the 200,000 inside Tenochtitlan — 80,000 dead; the city fell in 1521, 29 years after 1492; and the reduction ran to 80 to 95 percent, about 90 percent within 150 years.',
        'So, the dividend: the potato carries 12 to 25 percent of Afro-Eurasian growth across the 200 years from 1700 to 1900 and 47 percent of its urbanization increase, with maize the staple that crossed everywhere.',
        'Hence the verdict: the exchange rewrote the world\u2019s biology in both directions — it enriched the Old World, devastated the New, and repopulated the Americas from Africa and Europe, the Atlantic system\u2019s opening.',
      ], answer: '480; 40 percent of 200,000 = 80,000 in 1520; the fall 29 years after 1492; 80 to 95 percent with about 90 within 150 years; 12 to 25 percent and 47 percent across a 200-year window — enriched Old World, devastated New' },
      { q: 'Argue the exchange as one biological system: use the two cargo lists and the germ list to show why goods, germs and people must be studied together, not separately.', solution: [
        'Sol. Show that the three lists share one carrier and one clock.',
        'Now, the carrier: the same hulls that beat the hump carried all three lists at once — maize and smallpox shared decks with wheat and cattle, and the wind circuits that scheduled the goods scheduled the germs.',
        'Then, the clock: the exchange\u2019s effects compound on one calendar — 80,000 dead in 1520 within the first 29 years, about 90 percent within 150 years, the potato\u2019s dividend spread over the 200 years from 1700 to 1900.',
        'So, the coupling: the demographic earthquake created the labor demand that the Atlantic system filled, and the calorie surplus fed the cities that the 47 percent urbanization share measures — pull one list out and the other two stop making sense.',
        'Hence the system: goods, germs and people moved as one biology across one ocean — Crosby\u2019s term, 480 years late, names exactly that unity.',
      ], answer: 'one carrier — the same ships; one clock — 29 years, 150 years, 200 years; three lists: goods, germs and people as one biological system' },
    ] },
  ] },
]

/* ==== END SECTIONS ==== */

export const lessonWh502: Lesson = {
  id: 'wh-columbian-exchange',
  number: '5.2',
  title: 'The Columbian Exchange',
  concepts: [
    'Crosby\u2019s term',
    'the two cargo lists',
    'the smallpox catastrophe',
    'the demographic earthquake',
    'syphilis the return leg',
    'the potato dividend',
    'the maize dividend',
    'the exchange as the world\u2019s biggest biological event',
  ],
  objectives: [
    'State the term gap: Crosby coined the Columbian exchange in 1972, 480 years after the 1492 landfall',
    'Recite the two cargo lists: west to east, maize, potato, cassava, tomato, cacao, peanut, tobacco, turkey; east to west, wheat, sugarcane, rice, coffee, cattle, pigs, sheep, goats, horse, donkey, chicken',
    'Compute the disease toll: 0.40 × 200,000 = 80,000 dead in Tenochtitlan in 1520, the year before the city fell, 29 years after the landfall',
    'Quote the demographic earthquake honestly: an 80 to 95 percent Indigenous reduction, with about 90 percent reached within 150 years of 1492',
    'Price the dividends: the potato credited with 12 to 25 percent of Afro-Eurasian growth from 1700 to 1900 and 47 percent of the urbanization increase',
    'Judge the exchange whole: it enriched the Old World, devastated the New, and repopulated the Americas — the bridge to the Atlantic system',
  ],
  prerequisites: ['wh-voyages-and-their-instruments'],
  sources: ['wh-web-exchange', 'wh-ncert-canon', 'wh-survey-ground'],
  blocks: [
    ...nameBlocks,
    ...listsBlocks,
    ...diseaseBlocks,
    ...dividendsBlocks,
    ...rewriteBlocks,
    ...termsBlocksB,
    ...formulaBlocksB,
    ...quizBlocksB,
    ...exerciseBlocksB,
  ],
}

/* ================================================================== */
/* lesson 5.3 — from docs/research/wh-ch05-wip/part-wh503.ts            */
/* ================================================================== */
/* part-wh503 — seat 5.3 'The Atlantic System Begins' (HSS RUN 8, task 8-3)
 * Staged saves: helpers + figures first, then body sections, quiz, exercises. */

const c53 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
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
const termsBlocksC: Block[] = [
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
const formulaBlocksC: Block[] = [
  { kind: 'formula', name: 'Middle passage loss', latex: '12.75 - 10.75 = 2.0', note: 'about 12.75 million embarked, about 10.75 million disembarked \u2014 up to 2.0 million died at sea between deck and land' },
  { kind: 'formula', name: 'Survival rate', latex: '\\frac{10.75}{12.75} \\approx 0.843', note: 'about 84.3 per cent survived the Middle Passage; the loss share is the complement, about 15.7 per cent' },
  { kind: 'formula', name: 'Trade years', latex: '1492 - 1441 = 51', note: 'the first recorded slaving cargo of 1441 made the trade 51 years old when Columbus sailed \u2014 and the volume curve then climbed for three centuries (1441 + 300 = 1741)' },
  { kind: 'formula', name: 'The half-share anchor', latex: '\\frac{10.75}{2} = 5.375', note: 'Brazil, the trade\u2019s largest single customer, took close to half of those who disembarked \u2014 stated qualitatively, with 5.375 as the arithmetic anchor' },
]

/* --- 8. quiz --- */
const quizBlocksC: Block[] = [
  { kind: 'quiz', title: 'Self-check quiz', items: [
    { q: 'The Atlantic slave trade\u2019s first recorded slaving cargo sailed \u2026', options: ['in 1492, alongside Columbus\u2019s first westward voyage', 'in 1441, from the West African coast to Portugal \u2014 51 years before Columbus sailed', 'in the 1530s, when Brazil\u2019s first sugar mills rose', 'only after the Caribbean\u2019s sugar boom was underway'], answer: 1, explain: 'The pinned date is 1441: the first recorded slaving cargo left the West African coast for Portugal in 1441, and 1492 \u2212 1441 = 51, so the trade was 51 years old when Columbus sailed. The 1530s belong to Brazil\u2019s first sugar mills, a later step of the diffusion chain, and the Caribbean boom came later still. 1492 is the landfall the trade had already preceded by half a century.' },
    { q: 'The crop that made the plantation system pay \u2014 and whose mill locked planters into credit \u2014 was \u2026', options: ['sugar \u2014 the engine crop whose price per calorie paid for the mill, the gangs and the credit', 'tobacco, a profitable rival but never the system\u2019s engine', 'cotton, the fibre crop of a later industrial era', 'indigo, the dye crop of some colonies'], answer: 0, explain: 'Sugar the engine: its calorie-to-price ratio made cane land more valuable than any rival use, and the mill\u2019s capital demands bound planters to merchant credit \u2014 the plantation complex of land, mill, gang labour, credit and ship. Tobacco and indigo paid, and cotton belongs to a later industrial era, but none of them built the system\u2019s machine; the diffusion chain of Madeira, S\u00e3o Tom\u00e9, Brazil and the Caribbean carried sugar first.' },
    { q: 'The leg of the triangle on which up to 2.0 million captives died at sea was \u2026', options: ['the goods leg from Europe to Africa', 'the produce leg carrying sugar and tobacco home to Europe', 'the coastal leg between the factory posts', 'the Middle Passage \u2014 the crossing from Africa to the Americas'], answer: 3, explain: 'The Middle Passage is the crossing from Africa to the Americas: about 12.75 million Africans were embarked across the era, about 10.75 million disembarked alive, and the difference, 12.75 \u2212 10.75 = 2.0, is up to 2.0 million who died at sea. The goods leg carried trade stock to the factory posts and the produce leg carried sugar and tobacco home \u2014 the horror was the middle leg, and the funnel\u2019s loss band belongs to it.' },
    { q: 'Across the whole era of the trade, the number of Africans embarked \u2014 the funnel\u2019s wide mouth \u2014 was about \u2026', options: ['10.75 million, the funnel\u2019s narrow end', 'about 12.75 million embarked, of whom about 10.75 million disembarked alive', '2.0 million, the loss band alone', '5.375 million, the half anchor for Brazil\u2019s share'], answer: 1, explain: 'The pinned total is about 12.75 million embarked; about 10.75 million disembarked alive in the Americas, so 12.75 \u2212 10.75 = 2.0 million died at sea and about 84.3 per cent survived the crossing. The 10.75 figure is the funnel\u2019s narrow end, not its mouth; 2.0 is the loss band; and 5.375 is merely the arithmetic half anchor for Brazil\u2019s close-to-half share.' },
    { q: 'The largest single customer among the Americas\u2019 destinations for the captives who disembarked was \u2026', options: ['the Caribbean, the ring of sugar islands', 'Spanish America, under its asiento contracts', 'Brazil \u2014 close to half of all who disembarked', 'the Atlantic islands of Madeira and S\u00e3o Tom\u00e9'], answer: 2, explain: 'Brazil was the trade\u2019s largest single customer: close to half of the roughly 10.75 million who disembarked in the Americas landed there, fed by the sugar engine from the 1530s onward. The Caribbean was the system\u2019s second pole and Spanish America the smallest of the three under its asiento-bounded quotas. Madeira and S\u00e3o Tom\u00e9 were rehearsal islands upstream of the funnel, not destinations of the main landing.' },
  ] },
]

/* --- 9. exercises (LAST block) --- */
const exerciseBlocksC: Block[] = [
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
    ...termsBlocksC,
    ...formulaBlocksC,
    ...quizBlocksC,
    ...exerciseBlocksC,
  ],
}

/* ================================================================== */
/* lesson 5.4 — from docs/research/wh-ch05-wip/part-wh504.ts            */
/* ================================================================== */
/* part-wh504 — seat 5.4 'The First Global Silver Economy' (HSS RUN 9, task 9-4)
 * Orchestrator-solo from the banked spec-wh504.md resume contract after the
 * solo agent relaunch died empty (the degraded-gateway law). Staged saves:
 * helpers + figure functions first, then the body sections, then terms +
 * formula + quiz + exercises + the lesson export. */

const c54 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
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
const openingBlocksD: Block[] = [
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
const termsBlocksD: Block[] = [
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
const formulaBlocksD: Block[] = [
  { kind: 'formula', name: 'The census sum', latex: '6,000 + 5,000 + 120,000 = 131,000', note: 'the 1603 census of Potosí: Europeans, Africans and native Andeans in one count — the exam’s favourite arithmetic of the mountain city' },
  { kind: 'formula', name: 'The camp-to-cosmopolis span', latex: '1603 - 1545 = 58', note: 'fifty-eight years from prospector camp to the world’s second-largest city after London — the fastest urban explosion of the century' },
  { kind: 'formula', name: 'The patio gap', latex: '1554 - 1545 = 9', note: 'nine years between the founding and the invention of amalgamation — the gap between a lucky rush and an industrial economy' },
  { kind: 'formula', name: 'The galleon span', latex: '1815 - 1565 = 250', note: 'the Manila line ran 250 years, from Urdaneta’s 1565 return route to Mexico’s independence war — the longest-lived sailing route of the era' },
  { kind: 'formula', name: 'The crossing clock', latex: '129 days east,  60 to 90 days west', note: 'Manila to Acapulco against the westerlies cost about 129 days; the trade winds carried the return in 2 to 3 months' },
  { kind: 'formula', name: 'The galleon ledger', latex: '108 - 26 = 82', note: '108 galleons served the line, 26 were captured or sunk, 82 finished the route — and 20 of the losses were Philippine wrecks across 222 years, 1798 - 1576 = 222' },
]

/* --- 8. quiz --- */
const quizBlocksD: Block[] = [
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
const exerciseBlocksD: Block[] = [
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
    ...openingBlocksD,
    ...cityBlocks,
    ...mexicoBlocks,
    ...galleonBlocks,
    ...loopBlocks,
    ...termsBlocksD,
    ...formulaBlocksD,
    ...quizBlocksD,
    ...exerciseBlocksD,
  ],
}

export const chapter5: Chapter = {
  number: 5,
  slug: 'transoceanic-interconnections',
  title: 'Transoceanic Interconnections',
  summary:
    'The European voyages: the Portuguese around Africa, Columbus west, Magellan\u2019s circumnavigation, the trading-post empire that followed; the Columbian exchange as the world\u2019s biggest biological event (crops, animals, diseases and their demographic earthquakes); the Atlantic system\u2019s beginning with the plantation complex and the rise of the slave trade; and the first global silver economy threading Mexico to Ming China.',
  status: 'complete',
  lessons: [lessonWh501, lessonWh502, lessonWh503, lessonWh504],
  plannedLessons: [],
}
