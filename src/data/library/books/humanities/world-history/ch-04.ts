import type { Chapter, Lesson, Block } from '../../../types'

/**
 * World History — chapter 4 "Networks of Exchange" — COMPLETE (4 of 4).
 *
 * OPENED by HSS RUN 6 (2026-11-30, the 04:35 IST fire) with the verify-first
 * bank banked whole and ONE seat shipped (a degraded gateway: the parallel
 * wave landed only wh403, and a mid-run sandbox snapshot rollback destroyed
 * the two banked-then-lost seats wh401/wh402), and CLOSED by HSS RUN 7
 * (2026-12-01, the 22:35 IST fire): wh401 'The Indian Ocean World', wh402
 * 'The Trans-Saharan Caravans' and wh404 'The Land and Sea Route
 * Comparison' re-authored from the banked specs on the fast-tier staged
 * pattern, wh403 'Goods, Technologies, Religions in Motion' carried from
 * the RUN 6 bank.
 *
 * The census reconcile per the pointer's step (a): ch.4's plannedLessons
 * carried SIX lines and the last two — 'ABOUT THE AUTHOR' and 'Part I. The
 * Pre-Socratics' — are Drive-TOC leaks (a philosophy book's front matter).
 * The honest shape is the FOUR route lessons below, NO unit-review seat
 * (the ch.1-3 precedent); the two leak lines are GONE from the repo at
 * this assembly's book.ts swap.
 *
 * PROVENANCE: ground = the RUN 6 reference-scan-first pass (v9.2 amendment
 * 9): three real books (NCERT Themes in World History's Indian-Ocean/
 * Silk-Roads registers; Strayer & Nelson Vol 1 ch. 7 'Commerce and
 * Culture' + ch. 8 — the SILK/SEA/SAND-roads frame; the survey's
 * Arcangelesque trade-route register), the AP World Unit 2 'Networks of
 * Exchange, 1200-1450' register (the chapter title's source: topics
 * 2.1-2.5 map to the four seats) and 14 live-web records (Wikipedia Mansa
 * Musa + Black Death + Ming treasure voyages + Malacca Sultanate +
 * Strait; Gilder Lehrman/Fein on the Catalan Atlas 1375; Mark Wheelis
 * 'Biological Warfare at the 1346 Siege of Caffa' read in full; Britannica
 * Indian-Ocean monsoon record; OpenStax WH V2 3.3; worldhistory.org Kilwa
 * + Ibn Battuta; OER Project camel loads; Varsity Tutors Sijilmasa-
 * Timbuktu; ganzaa.org western route; Northwestern Magazine;
 * encyclopedia.com) — every URL in docs/project/SOURCE_LOG.md under the
 * hss-wh-web-ground-ch04 block. Every ARITHMETIC fact is brute-force
 * pinned in docs/research/wh-ch04-wip/pin_check_wh401.py (83/83 ALL
 * GREEN) and re-pinned by scripts/verify-wh-ch04.ts against THIS file.
 * STUDY-NEVER-REPRODUCE absolute: every roster, figure, Illustration,
 * quiz item and exercise below is OUR OWN.
 */
/* ================================================================== */
/* lesson 4.1 — from docs/research/wh-ch04-wip/part-wh401.ts            */
/* ================================================================== */
const c41 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f41 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const wh4ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const wh4ATxt = (x: number, y: number, s: string, size = 13, color = c41.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${f41}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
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

/* ================================================================== */
/* lesson 4.2 — from docs/research/wh-ch04-wip/part-wh402.ts            */
/* ================================================================== */
const c42 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f42 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const wh4BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const wh4BTxt = (x: number, y: number, s: string, size = 13, color = c42.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${f42}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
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
  b.push(`<polyline points="60,52 120,40 180,54 240,38 300,52 360,40 420,54 480,38 540,52 590,42" fill="none" stroke="${c42.tealInk}" stroke-width="2" stroke-linecap="round"/>`)
  b.push(wh4BTxt(110, 30, 'the Atlas mountains', 11.5, c42.tealInk, 'start'))
  b.push(wh4BRect(20, 60, 600, 190, c42.panel, c42.sep, 2))
  b.push(wh4BTxt(160, 220, 'the deep Sahara', 12, c42.amber))
  b.push(wh4BTxt(160, 238, 'no wells, no wind, no exit', 12, c42.amber))
  b.push(wh4BRect(20, 250, 600, 66, c42.faint, c42.tealInk, 2))
  b.push(`<polyline points="60,300 200,292 320,300 440,294 560,302" fill="none" stroke="${c42.teal}" stroke-width="2.5" stroke-linecap="round"/>`)
  b.push(wh4BTxt(250, 286, 'the Sahel — the green southern shore', 12, c42.tealInk))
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
  b.push(`<circle cx="320" cy="196" r="66" fill="${c42.panel}" stroke="${c42.ink}" stroke-width="2"/>`)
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

/* ================================================================== */
/* lesson 4.3 — from docs/research/wh-ch04-wip/part-wh403.ts (RUN 6 bank) */
/* ================================================================== */
const c43 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f43 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const wh4CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const wh4CTxt = (x: number, y: number, s: string, size = 13, color = c43.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${f43}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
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
  b.push(wh4CLine(277, 113, 277, 76, c43.red, 1.6, '4 4'))
  b.push(wh4CTxt(97, 88, 'Marco Polo: out 1271, home 1295', 11.5, c43.ink, 'start'))
  b.push(wh4CDot(277, 113, c43.red, 6))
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

/* ================================================================== */
/* lesson 4.4 — from docs/research/wh-ch04-wip/part-wh404.ts            */
/* ================================================================== */
/* part-wh404 — seat 4.4 'The Land and Sea Route Comparison' (HSS RUN 7, task 7-d)
 * Staged saves: helpers + figures first, then body sections, quiz, exercises. */

const c44 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f44 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const wh4DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const wh4DTxt = (x: number, y: number, s: string, size = 13, color = c44.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${f44}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const wh4DLine = (x1: number, y1: number, x2: number, y2: number, color = c44.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const wh4DBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const wh4DRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.6, r = 5): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
const wh4DDot = (x: number, y: number, color = c44.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const wh4DArrow = (x1: number, y1: number, x2: number, y2: number, color = c44.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}

/* wh4D figure functions                                               */

/* F1 — the capacity diagram: hump vs hold                             */
const wh4DF1 = (): string => {
  const b: string[] = []
  b.push(wh4DBox(170, 14, 400, 44, c44.panel, c44.ink))
  b.push(wh4DTxt(370, 42, 'Capacity: the hold beats the hump', 13.5, c44.ink))
  b.push(wh4DBox(50, 84, 300, 190, c44.paper, c44.tealInk))
  b.push(wh4DTxt(200, 112, 'the hump: one camel', 13, c44.tealInk, 'middle', '700'))
  b.push(wh4DTxt(200, 140, 'deep desert: 181 kg = 0.181 t', 11.5, c44.ink))
  b.push(wh4DTxt(200, 164, 'short-haul peak: 544 kg = 0.544 t', 11.5, c44.ink))
  b.push(wh4DTxt(200, 188, 'dense value only: silk, gold, salt', 11.5, c44.ink))
  b.push(wh4DTxt(200, 212, 'no bulk cargo: grain defeats the hump', 11.5, c44.ink))
  b.push(wh4DBox(390, 84, 300, 190, c44.paper, c44.orange))
  b.push(wh4DTxt(540, 112, 'the hold: one treasure ship', 13, c44.orange, 'middle', '700'))
  b.push(wh4DTxt(540, 140, 'largest hulls: about 120 m', 11.5, c44.ink))
  b.push(wh4DTxt(540, 164, 'the Santa Maria: about 26 m', 11.5, c44.ink))
  b.push(wh4DTxt(540, 188, 'length ratio: 4.6x', 11.5, c44.ink))
  b.push(wh4DTxt(540, 212, 'hold proxy: 4.6 squared = 21.3', 11.5, c44.ink))
  b.push(wh4DTxt(370, 176, 'the capacity gap', 12.5, c44.amber))
  b.push(wh4DArrow(352, 186, 388, 186, c44.amber))
  b.push(wh4DBox(140, 300, 460, 104, c44.panel2, c44.orange))
  b.push(wh4DTxt(370, 330, 'one hold proxies about 21 hump loads', 13, c44.orange))
  b.push(wh4DTxt(370, 356, 'ships carried orders of magnitude more per voyage;', 11.5, c44.ink))
  b.push(wh4DTxt(370, 378, 'land routes carried dense value only', 11.5, c44.ink))
  return wh4DSvg(740, 440, 'The capacity diagram: one camel load against one treasure ship hold, 0.181 t versus the 21.3 hold proxy', b)
}

/* F2 — the speed bracket diagram: timetable vs season                 */
const wh4DF2 = (): string => {
  const b: string[] = []
  b.push(wh4DBox(170, 14, 400, 44, c44.panel, c44.ink))
  b.push(wh4DTxt(370, 42, 'Reliability: timetable vs season', 13.5, c44.ink))
  b.push(wh4DBox(50, 84, 310, 150, c44.paper, c44.tealInk))
  b.push(wh4DTxt(205, 112, 'the caravan season', 13, c44.tealInk, 'middle', '700'))
  b.push(wh4DTxt(205, 138, 'one leg: 2,400 km', 11.5, c44.ink))
  b.push(wh4DTxt(205, 162, 'running 70–90 days', 11.5, c44.ink))
  b.push(wh4DTxt(205, 186, 'legs chained node to node', 11.5, c44.ink))
  b.push(wh4DLine(90, 256, 320, 256, c44.tealInk, 1.6))
  b.push(wh4DLine(90, 248, 90, 264, c44.tealInk, 1.6))
  b.push(wh4DLine(320, 248, 320, 264, c44.tealInk, 1.6))
  b.push(wh4DTxt(90, 282, '70 days', 11.5, c44.tealInk))
  b.push(wh4DTxt(320, 282, '90 days', 11.5, c44.tealInk))
  b.push(wh4DBox(400, 84, 290, 150, c44.paper, c44.orange))
  b.push(wh4DTxt(545, 112, 'the monsoon timetable', 13, c44.orange, 'middle', '700'))
  b.push(wh4DTxt(545, 138, 'one round voyage: about one year', 11.5, c44.ink))
  b.push(wh4DTxt(545, 162, 'about 365 days out and home', 11.5, c44.ink))
  b.push(wh4DTxt(545, 186, 'the winds set the calendar', 11.5, c44.ink))
  b.push(wh4DLine(430, 256, 660, 256, c44.orange, 1.6))
  b.push(wh4DLine(430, 248, 430, 264, c44.orange, 1.6))
  b.push(wh4DLine(660, 248, 660, 264, c44.orange, 1.6))
  b.push(wh4DTxt(545, 282, 'about 365 days', 11.5, c44.orange))
  b.push(wh4DBox(120, 310, 500, 92, c44.panel2, c44.tealInk))
  b.push(wh4DTxt(370, 338, 'the quarter-year law', 13, c44.tealInk))
  b.push(wh4DTxt(370, 362, '365//4 = 91', 12.5, c44.ink))
  b.push(wh4DTxt(370, 384, 'one caravan leg is roughly a quarter of the monsoon year', 11.5, c44.ink))
  return wh4DSvg(740, 430, 'The speed bracket diagram: a 2,400 km caravan leg runs 70 to 90 days while a monsoon round voyage runs about one year', b)
}

/* F3 — the choke-points vs oasis-nodes map                            */
const wh4DF3 = (): string => {
  const b: string[] = []
  b.push(wh4DBox(170, 14, 400, 44, c44.panel, c44.ink))
  b.push(wh4DTxt(370, 42, 'Geometry: nodes vs choke points', 13.5, c44.ink))
  b.push(wh4DTxt(370, 92, 'the land network: oasis nodes', 13, c44.tealInk, 'middle', '700'))
  b.push(wh4DLine(120, 150, 370, 150, c44.tealInk, 2, '6 5'))
  b.push(wh4DLine(370, 150, 620, 150, c44.tealInk, 2, '6 5'))
  b.push(wh4DDot(120, 150, c44.tealInk, 6))
  b.push(wh4DDot(370, 150, c44.tealInk, 6))
  b.push(wh4DDot(620, 150, c44.tealInk, 6))
  b.push(wh4DTxt(120, 176, 'Sijilmasa', 11.5, c44.ink))
  b.push(wh4DTxt(370, 176, 'Taghaza', 11.5, c44.ink))
  b.push(wh4DTxt(620, 176, 'Timbuktu', 11.5, c44.ink))
  b.push(wh4DTxt(370, 202, 'salt and gold change hands at each node', 11.5, c44.ink))
  b.push(wh4DTxt(370, 252, 'the sea network: choke points', 13, c44.orange, 'middle', '700'))
  const funnel = (x: number): void => {
    b.push(wh4DLine(x - 44, 298, x - 12, 320, c44.teal, 2))
    b.push(wh4DLine(x - 44, 342, x - 12, 320, c44.teal, 2))
    b.push(wh4DLine(x + 44, 298, x + 12, 320, c44.teal, 2))
    b.push(wh4DLine(x + 44, 342, x + 12, 320, c44.teal, 2))
    b.push(wh4DArrow(x - 36, 320, x + 36, 320, c44.amber))
  }
  funnel(120); funnel(370); funnel(620)
  b.push(wh4DTxt(120, 368, 'the Red Sea gate', 11.5, c44.ink))
  b.push(wh4DTxt(370, 368, 'Hormuz', 11.5, c44.ink))
  b.push(wh4DTxt(620, 368, 'the Malacca strait', 11.5, c44.ink))
  b.push(wh4DBox(120, 396, 500, 56, c44.panel2, c44.orange))
  b.push(wh4DTxt(370, 420, 'whoever taxes a choke point taxes everything', 12.5, c44.orange))
  b.push(wh4DTxt(370, 440, 'an oasis node charges one caravan at a time', 11.5, c44.ink))
  return wh4DSvg(740, 470, 'The choke-points vs oasis-nodes map: Sijilmasa, Taghaza and Timbuktu on land; the Red Sea gate, Hormuz and the Malacca strait at sea', b)
}

/* F4 — the sea-empire vs land-empire comparison chart                 */
const wh4DF4 = (): string => {
  const b: string[] = []
  b.push(wh4DBox(190, 14, 360, 44, c44.panel, c44.ink))
  b.push(wh4DTxt(370, 42, 'Two ways to hold a network', 13.5, c44.ink))
  b.push(wh4DBox(50, 84, 310, 200, c44.paper, c44.tealInk))
  b.push(wh4DTxt(205, 112, 'the land empires (ch.3)', 13, c44.tealInk, 'middle', '700'))
  b.push(wh4DTxt(205, 140, 'held territory with garrisons', 11.5, c44.ink))
  b.push(wh4DTxt(205, 164, 'taxed land and subject households', 11.5, c44.ink))
  b.push(wh4DTxt(205, 188, 'presence at every node and road', 11.5, c44.ink))
  b.push(wh4DTxt(205, 212, 'obedience priced in law and grain', 11.5, c44.ink))
  b.push(wh4DBox(390, 84, 300, 200, c44.paper, c44.orange))
  b.push(wh4DTxt(540, 112, 'Zheng He\u2019s window (1405–1433)', 13, c44.orange, 'middle', '700'))
  b.push(wh4DTxt(540, 140, 'held water, not territory', 11.5, c44.ink))
  b.push(wh4DTxt(540, 164, '28 years, seven voyages', 11.5, c44.ink))
  b.push(wh4DTxt(540, 188, '4-year average spacing', 11.5, c44.ink))
  b.push(wh4DTxt(540, 212, 'the fleet did not garrison ports', 11.5, c44.ink))
  b.push(wh4DArrow(360, 184, 390, 184, c44.amber))
  b.push(wh4DBox(120, 314, 500, 110, c44.panel2, c44.orange))
  b.push(wh4DTxt(370, 342, 'the honest contrast', 13, c44.orange))
  b.push(wh4DTxt(370, 368, 'land empires hold territory; sea empires hold water', 11.5, c44.ink))
  b.push(wh4DTxt(370, 392, 'the Portuguese, a century later, would garrison the ports', 11.5, c44.ink))
  b.push(wh4DTxt(370, 412, 'size was the weapon \u2014 presence without conquest', 11.5, c44.amber))
  return wh4DSvg(740, 470, 'The sea-empire vs land-empire comparison chart: Zheng He holds water without garrisons while the land empires hold territory with them', b)
}

/* F5 — the Zheng He window bar (solution figure)                      */
const wh4DF5 = (): string => {
  const b: string[] = []
  b.push(wh4DBox(230, 14, 280, 44, c44.panel, c44.ink))
  b.push(wh4DTxt(370, 42, 'Zheng He\u2019s window', 13.5, c44.ink))
  b.push(wh4DTxt(370, 120, '28 years, seven voyages', 13, c44.tealInk, 'middle', '700'))
  b.push(wh4DLine(90, 150, 650, 150, c44.ink, 2.5))
  for (let i = 0; i < 7; i++) b.push(wh4DDot(90 + (i * 560) / 6, 150, c44.amber, 5.5))
  b.push(wh4DTxt(90, 178, '1405', 12, c44.ink))
  b.push(wh4DTxt(650, 178, '1433', 12, c44.ink))
  b.push(wh4DTxt(370, 204, '4-year average spacing between voyages', 11.5, c44.ink))
  return wh4DSvg(740, 250, 'The Zheng He window bar: seven voyage marks from 1405 to 1433 across 28 years', b)
}

/* F6 — the 300-year frame ladder (solution figure)                    */
const wh4DF6 = (): string => {
  const b: string[] = []
  b.push(wh4DBox(170, 14, 400, 44, c44.panel, c44.ink))
  b.push(wh4DTxt(370, 42, 'The 300-year frame ladder', 13.5, c44.ink))
  b.push(wh4DBox(60, 200, 180, 64, c44.paper, c44.tealInk))
  b.push(wh4DTxt(150, 228, '1200', 13.5, c44.tealInk, 'middle', '700'))
  b.push(wh4DTxt(150, 250, 'the chapter opens', 11.5, c44.ink))
  b.push(wh4DBox(280, 120, 180, 64, c44.paper, c44.amber))
  b.push(wh4DTxt(370, 148, '1450', 13.5, c44.amber, 'middle', '700'))
  b.push(wh4DTxt(370, 170, 'the AP window closes', 11.5, c44.ink))
  b.push(wh4DBox(500, 40, 180, 64, c44.paper, c44.orange))
  b.push(wh4DTxt(590, 68, '1500', 13.5, c44.orange, 'middle', '700'))
  b.push(wh4DTxt(590, 90, 'the chapter frame closes', 11.5, c44.ink))
  b.push(wh4DArrow(240, 196, 280, 170, c44.orange))
  b.push(wh4DArrow(460, 116, 500, 90, c44.orange))
  b.push(wh4DTxt(262, 196, '250 years', 11.5, c44.amber))
  b.push(wh4DTxt(482, 116, '50 years', 11.5, c44.amber))
  b.push(wh4DTxt(370, 288, '1500 \u2212 1200 = 300: the whole frame is three centuries', 12, c44.ink))
  return wh4DSvg(740, 300, 'The 300-year frame ladder from 1200 to 1450 to 1500, with the 250-year AP window inside the chapter frame', b)
}

/* F7 — the length-ratio bar (solution figure)                         */
const wh4DF7 = (): string => {
  const b: string[] = []
  b.push(wh4DBox(150, 14, 440, 44, c44.panel, c44.ink))
  b.push(wh4DTxt(370, 42, 'Length: the ratio that drives the hold proxy', 13.5, c44.ink))
  b.push(wh4DTxt(70, 100, 'the Santa Maria: 26 m', 11.5, c44.tealInk, 'start'))
  b.push(wh4DRect(70, 110, 130, 34, c44.teal, c44.tealInk))
  b.push(wh4DTxt(80, 132, '26 m', 12, c44.white, 'start'))
  b.push(wh4DTxt(70, 170, 'the largest treasure ship: 120 m', 11.5, c44.orange, 'start'))
  b.push(wh4DRect(70, 180, 600, 34, c44.orange, c44.orange))
  b.push(wh4DTxt(80, 202, '120 m', 12, c44.white, 'start'))
  b.push(wh4DLine(684, 110, 684, 214, c44.amber, 1.6))
  b.push(wh4DLine(684, 110, 676, 110, c44.amber, 1.6))
  b.push(wh4DLine(684, 214, 676, 214, c44.amber, 1.6))
  b.push(wh4DTxt(694, 166, '4.6x', 12.5, c44.amber, 'start'))
  b.push(wh4DTxt(370, 262, 'hold proxy: 4.6 squared = 21.3 \u2014 the hold carries about 21 hump loads', 12, c44.ink))
  return wh4DSvg(740, 300, 'The length-ratio bar: the 120 m treasure ship against the 26 m Santa Maria, 4.6x length and the 21.3 hold proxy', b)
}

/* ==== SECTIONS ==== */

/* --- 1. opening --- */
const openingBlocks: Block[] = [
  { kind: 'heading', text: 'Land or sea: the chapter\u2019s last question' },
  { kind: 'para', text: 'Three lessons have threaded this chapter\u2019s webs. Goods and technologies moved along them; faiths travelled beside the freight; the whole apparatus of exchange ran on the two great carriers the era possessed — the caravan and the monsoon ship. Now the chapter earns its closing question, and it is the sharpest question in Unit 2: given both networks, which one wins? The question looks like a matter of taste until you price it, and pricing it is exactly what this lesson does. The answer is not a crown for one carrier and a dismissal of the other. It is a comparison with numbers on every axis — and the numbers say the two networks did different jobs, priced their goods differently, and handed the future to the sea for one specific reason: bulk.' },
  { kind: 'para', text: 'The method is three comparisons run in order. First capacity: what one hump can carry against what one hold can carry — 0.181 t of camel against a hold proxy twenty-one times that, derived from hull lengths of 120 m and 26 m. Second reliability: what each network could promise its merchants — the monsoon\u2019s roughly 365-day round voyage against the caravan leg of 70–90 days per 2,400 km, with 365//4 = 91 as the bridge between the two clocks. Third geometry: where each network is vulnerable and where it is rich — oasis nodes on land, choke points at sea. Then the lesson prices the flagships, reuses Zheng He\u2019s window against the land empires of chapter 3, and states the verdict with the hand-off dates attached.' },
  { kind: 'para', text: 'The stakes are exam stakes and story stakes at once. The land-versus-sea comparison is the exam\u2019s favourite comparative frame in this unit — AP World\u2019s Unit 2 closes on exactly this task, asking you to weigh two networks on evidence rather than adjectives — and it is the door into chapter 5, where the sea routes stop being one option among two and become the stage itself. Every number you meet here reappears there: the hold proxy becomes the economics of the cargo deck, the choke points become the fortress-and-factory map, and the hand-off dates become the opening scene of the transoceanic age.' },
  { kind: 'para', text: 'Read the figures as arguments, not decoration. The capacity diagram shows one hump load against one hold; the speed bracket diagram puts the two timetables side by side; the choke-points vs oasis-nodes map draws the two geometries honestly; the sea-empire vs land-empire comparison chart sets Zheng He\u2019s fleet against the garrison logic of chapter 3. Each figure carries numbers you can recompute: 0.181 t and 0.544 t, 4.6x and 21.3, 91 and 365, 28 and 7 and 4, then 6 and 65 and 300 and 250 at the hand-off. If you can rebuild every one of those figures from memory, you hold the whole comparison — and the chapter is yours to close.' },
]

/* --- 2. capacity --- */
const capacityBlocks: Block[] = [
  { kind: 'heading', text: 'Capacity: the hold beats the hump' },
  { kind: 'callout', tone: 'definition', title: 'The capacity gap', text: 'The capacity gap is the difference in per-voyage load between the two carriers: what one beast\u2019s back can take across a stage of the route versus what one ship\u2019s hold can stow for a full circuit. On the land side the ceiling is anatomical — a camel carries roughly 181 kg (400 lb) across the deep desert, and up to 544 kg (1,200 lb) only on short, well-watered hauls. On the sea side the ceiling is architectural — a hull of 120 m carries by the cubic metre, not by the kilogram. The gap between a back and a hold is not a margin; it is an order of magnitude, and it decides what each network can afford to move.' },
  { kind: 'para', text: 'Start where the caravan starts: the hump. Across the deep desert — the long rainless stages where no watering hole relieves the load — one camel carried about 181 kg, or 400 lb, which is 0.181 t. That is the honest steady-state figure, the load a beast can sustain for weeks. Short of the deep desert, on short hauls between pastures and wells, the same animal could be driven to a peak of 544 kg — 1,200 lb, or 0.544 t — but nobody planned a trans-desert economy around a sprint. The number that prices land freight is the smaller one: roughly a fifth of a tonne per animal, and every animal needs a driver, fodder, water at the stages, and rest. The caravan multiplies the hump, but multiplication is expensive: a tonne of cargo on land means about six camels in train, with their handlers and their feed, for every leg of the journey.' },
  { kind: 'para', text: 'Now the hold. The largest treasure ships of the fifteenth century measured about 120 m from stem to stern; the Santa Maria, the flagship of the 1492 crossing, measured about 26 m. The length ratio is 120/26 = 4.6, rounded to one decimal — 4.6x. Hull capacity does not grow in a straight line with length, because a longer ship is also deeper and beamier; the rough working proxy this lesson uses is the square of the length ratio: 4.6² = 21.3. Call it the hold proxy — one treasure-ship hold as roughly twenty-one camel loads. Treat the proxy honestly: it is a scaling estimate, not a cargo manifest, and no two holds stowed alike. But even taken as a floor it annihilates the hump: ships carried orders of magnitude more per voyage than any pack train could, and that is before you count the crew-to-cargo arithmetic, where one ship\u2019s deck does the work of a caravan line of hundreds.' },
  { kind: 'para', text: 'The capacity diagram draws the confrontation — the hump card with 181 kg and 544 kg on its lines, the hold card with 120 m against 26 m and the 21.3 proxy between them — and its bottom box states the consequence that the rest of the chapter\u2019s history obeys: ships carried orders of magnitude more per voyage; land routes carried dense value only. Dense value is the land network\u2019s whole economy. Silk, gold, salt, gems, spices — goods whose price per kilogram justified the driver, the fodder and the toll. A tonne of pepper was worth moving by camel; a tonne of timber never was. The sea inverted the rule: with a hold priced in cubic metres, the ocean could afford bulk — grain, timber, ceramics, textiles by the tonne — and that inversion, not any single voyage, is what the verdict at the end of this lesson will cash in.' },
  { kind: 'figure', caption: 'The capacity diagram: one hump load against one hold — 0.181 t in the deep desert (0.544 t short-haul peak) on the camel side; 120 m against 26 m at 4.6x length and the 21.3 hold proxy on the ship side.', svg: wh4DF1() },
]

/* --- 3. reliability --- */
const reliabilityBlocks: Block[] = [
  { kind: 'heading', text: 'Reliability: timetable vs season' },
  { kind: 'para', text: 'Capacity says what a network can carry; reliability says what it can promise. The sea network\u2019s clock was the monsoon. A round voyage across the Indian Ocean — out on one wind, home on the other — ran about one year, roughly 365 days from departure to home anchorage, because the winds themselves run on an annual cycle: one half-year blows one way, the other half blows back. That sounds slow until you notice what it buys. The monsoon is a timetable, not a gamble: a captain who knows the wind calendar knows the month he sails, the month he trades, and the month he returns, every year, the same way. Merchants in Calicut, Malacca and Aden could plan around arrivals the way a farmer plans around rain — not because the sea was gentle, but because its violence kept a schedule.' },
  { kind: 'para', text: 'The caravan\u2019s clock was the season, and it ran leg by leg. A single caravan leg of 2,400 km — a substantial stage, say an oasis chain to the next great market — took 70 to 90 days: two to three months of walking pace, gated by water and weather. No single leg was an ocean crossing, but no single leg was the journey either; land routes were chains of legs, each with its tolls, its loaders, its risk of interruption. The speed bracket diagram sets the two clocks side by side: the caravan bracket spanning 70–90 days, the monsoon bracket spanning about 365. Look at the ratio between them and the quarter-year law falls out: 365//4 = 91 — one caravan leg is roughly a quarter of a monsoon year. Four caravan legs, chained end to end, consume the same calendar as one sailing circuit.' },
  { kind: 'para', text: 'So what could each network promise? The sea promised rhythm: an annual round, the same ports on the same winds, cargo that returns within the year. The land promised increments: 70–90 days buys you the next node, and the next, and the next — progress you can audit leg by leg, with the 91-day quarter-year as the exchange rate between the two clocks. Neither was unreliable; they were unreliable about different things. The monsoon could fail a specific port in a specific season, but the calendar itself never renegotiated. The caravan could be taxed, robbed or closed at one node while every other node still ran — leg-level risk rather than system-level rhythm. Merchants chose accordingly: scheduled bulk went to sea when it could, and high-margin, hand-carried value walked the nodes.' },
  { kind: 'figure', caption: 'The speed bracket diagram: the caravan leg of 2,400 km running 70–90 days beside the monsoon round voyage of about 365 days — and the quarter-year law, 365//4 = 91, that converts between the two clocks.', svg: wh4DF2() },
]

/* --- 4. geometry --- */
const geometryBlocks: Block[] = [
  { kind: 'heading', text: 'Geometry: nodes vs choke points' },
  { kind: 'para', text: 'Capacity and reliability are about the vehicle; geometry is about the map. The land network\u2019s fundamental unit is the oasis node. Routes on land thread from watering place to watering place, and the great nodes — Sijilmasa at the desert\u2019s northern edge, Taghaza with its salt mines, Timbuktu where the caravan meets the river — are the places where caravans form, resupply, and hand value onward. A node is valuable because flow concentrates there, but it is not dictatorial: the desert offers multiple threads, and a closed node can often be threaded around. The node taxes one caravan at a time. It is a marketplace with a toll, not a gate with a navy.' },
  { kind: 'para', text: 'The sea network\u2019s fundamental unit is the choke point. Water is wide almost everywhere and narrow at a few hinges, and every ship must pass the hinge or go home. The Indian Ocean world had three that mattered: the Malacca strait, where the trade of the Spice Islands narrows into the trade of the west; Hormuz, the bottle-neck between the Gulf and the ocean; and the Red Sea gate, the last funnel before the routes of Egypt and the Mediterranean. The choke-points vs oasis-nodes map draws the two geometries against each other — a dashed chain of three oasis nodes on the land row, three funnels with one-way arrows on the sea row. Whoever taxes a choke point taxes everything: not one caravan, not one market, but the entire flow of an ocean, because the flow has nowhere else to be.' },
  { kind: 'para', text: 'That asymmetry writes the politics of the next two centuries in advance. On land, control is granular — take a node and you take its market, while the desert quietly reroutes. At sea, control is total but exposed — hold the strait and you hold the ocean\u2019s trade, but you must hold it visibly, with force at the narrow water, forever. The land empires of chapter 3 built their power at nodes: garrisons in cities, tolls on roads, obedience priced at every oasis. The sea power this lesson follows chose the other geometry: rather than garrison the whole ocean, hold the funnels. The comparison chart at the end of this lesson makes that contrast explicit, and chapter 5 will show what it costs to run a choke-point empire for a century — but the geometry itself is already the argument.' },
  { kind: 'figure', caption: 'The choke-points vs oasis-nodes map: Sijilmasa, Taghaza and Timbuktu threading the caravan chain on land; the Red Sea gate, Hormuz and the Malacca strait narrowing the sea lanes — whoever taxes a choke point taxes everything.', svg: wh4DF3() },
]

/* --- 5. Zheng He's window --- */
const zhengheBlocks: Block[] = [
  { kind: 'heading', text: 'Zheng He\u2019s window against the land empires' },
  { kind: 'para', text: 'Now price the flagship: the greatest fleet the Indian Ocean would see before the Europeans, and the proof that the sea network could carry state power. Zheng He\u2019s window ran from 1405 to 1433 — 1433 − 1405 = 28 years — and in that window the treasure fleets sailed seven voyages. The spacing is part of the argument: 28//7 = 4, a 4-year average spacing, one great circuit roughly every fourth year, each one riding the monsoon timetable the previous comparison described. The window is short by the standards of the land empires — chapter 3\u2019s dynasties counted their reigns in half-centuries — but inside those 28 years the fleet did what no caravan ever did: it moved the state itself across an ocean, seven times, on schedule.' },
  { kind: 'para', text: 'Size was the weapon. The 120 m treasure ships that give the capacity comparison its sea-side number were not warships in the ordinary sense and not merchantmen either; they were floating declarations that the empire whose name they carried could be present, at scale, anywhere the winds allowed. And the fleet did not conquer. It did not garrison ports, seize territory or install governors along the way; it displayed, exchanged, taxed lightly where it chose and sailed home. The sea-empire vs land-empire comparison chart sets that conduct beside chapter 3\u2019s land empires, which held territory with garrisons, taxed land and households, and priced obedience in law and grain at every node and road. The chart\u2019s one-line contrast is the whole difference: land empires hold territory; sea empires hold water.' },
  { kind: 'para', text: 'Keep the contrast honest, because the exam will ask you to. Zheng He\u2019s sea empire was presence without conquest — overwhelming, scheduled, but unsubstantial: when the window closed in 1433, the presence withdrew and the ocean filled the space behind it. The land empire\u2019s occupation was the opposite — thin on ceremony, heavy on administration, and built to outlast its makers. Which model wins the future is not settled by the comparison; it is settled by who comes next. The Portuguese, a century later, would garrison the ports — a trading-post empire, choke-point geometry enforced with cannon — and their arrival is precisely where this lesson\u2019s verdict and the hand-off numbers are headed. Zheng He proves the sea can carry an empire; the hand-off shows who inherited the proof.' },
  { kind: 'figure', caption: 'The sea-empire vs land-empire comparison chart: Zheng He\u2019s window — 28 years, seven voyages, 4-year spacing, water held without garrisons — against the land empires\u2019 territory held with them, and the Portuguese foreshadowed in the bottom line.', svg: wh4DF4() },
]

/* --- 6. verdict --- */
const verdictBlocks: Block[] = [
  { kind: 'heading', text: 'The verdict and the hand-off' },
  { kind: 'para', text: 'The verdict, priced: the sea routes win for bulk and cost. Once the hold proxy is on the table the arithmetic is one line — one treasure-ship hold moves roughly 21 hump loads\u2019 worth (4.6 squared = 21.3), so the ship\u2019s crew, tolls and provisions spread across twenty-one times the cargo, and the cost per tonne collapses. That collapse is what land freight could never imitate: the camel\u2019s 0.181 t comes with its own driver, fodder and water bill attached to every single tonne, every single leg. But the land routes persist, and the persistence is rational, not nostalgic. A caravan leg of 70–90 days transfers a small consignment directly from one node\u2019s market to the next — no port waits, no wind calendar applies — and for dense value whose margin pays the driver, that speed of transfer is worth the toll. Sea won the tonne; land kept the kilogram of silk.' },
  { kind: 'para', text: 'Then the hand-off, dated exactly. Vasco da Gama reached Calicut in 1498. Set the gaps out and the century\u2019s shape appears: 1498 − 1492 = 6, six years after Columbus\u2019s 1492 voyage west; 1498 − 1433 = 65, sixty-five years after Zheng He\u2019s last voyage home. The sea lane that the treasure fleets had proved, then abandoned, was reopened by Europeans who would garrison it — the trading-post empire the comparison chart foreshadowed, arriving one lifetime after the window closed. And the frame around all of it: this chapter\u2019s 1200–1500 span is 300 years (1500 − 1200 = 300), while the AP course\u2019s window for the unit runs 1200–1450, 250 years (1450 − 1200 = 250) — fifty years of frame that belong to chapter 5\u2019s story, not this unit\u2019s.' },
  { kind: 'para', text: 'What chapter 5 opens is written in those dates. \u2018Transoceanic Interconnections\u2019 begins with the voyages — Columbus west, da Gama east around Africa — and the three comparisons you have just run become its working instruments: capacity decides what the Atlantic and Indian Ocean systems can move; the monsoon timetable decides when they move it; choke-point geometry decides who taxes it. The 300-year frame closes here with the two networks priced and compared; the 250-year exam window hands the last half-century to the deck, the fortress and the factory. Hold the verdict in its honest form — the sea routes win bulk and cost, the land routes keep speed of transfer and dense value — and the next chapter is a sequel you already own the keys to.' },
  { kind: 'example', title: 'Costing a tonne of pepper by each network', steps: [
    'Sol. Take one tonne of pepper moving node to market on each network, and count what the tonne costs the carrier.',
    'Now, the land costing: a camel takes 0.181 t across the deep desert, so one tonne is 1/0.181 \u2248 5.5, call it 6 camel loads in train; each leg of 2,400 km runs 70\u201390 days, and every leg adds fodder, water, drivers\u2019 wages and a toll at the oasis node.',
    'Then, the sea costing: one hold proxies 4.6 squared = 21.3 hump loads, and 0.181 \u00d7 21.3 \u2248 3.9 t \u2014 the hold\u2019s proxy capacity in tonnes \u2014 so one crew, one set of provisions and one monsoon year of 365 days carries the tonne among several, with tolls only at the choke points.',
    'So, the margin: the land tonne pays six times its transport again in animals and handlers; the sea tonne amortises across the hold \u2014 dense value pays either way, but only the sea can price a whole tonne low enough for bulk.',
    'Hence the verdict the chapter closes on: bulk and cost belong to the sea; speed of transfer and dense value keep the caravan in business \u2014 each network priced its goods, and the goods chose the network.',
  ] },
  { kind: 'callout', tone: 'insight', title: 'Not land bad, sea good \u2014 each priced its goods', text: 'Resist the easy moral. The comparison is not a fable where the sea is modern and the land is backward; it is two pricing systems sharing one era. The camel\u2019s 0.181 t and the hold\u2019s 21.3-load proxy describe different economies, not different grades of civilisation: land freight priced distance in days and value in density, so it carried what paid — silk, salt, gold, pepper — and skipped what did not. Sea freight priced the tonne low enough to move grain, timber and ceramics, goods whose value per kilogram could never have funded a caravan. When the exam asks which network \u2018won\u2019, answer in two clauses: bulk and cost went to the sea, speed of transfer and dense value stayed on land — and the historical hand-off, 65 years after 1433, went to whoever combined the sea\u2019s hold with the will to garrison a strait.' },
  { kind: 'callout', tone: 'exam', title: 'Where this is examined \u2014 and the hand-off forward', text: 'AP World Unit 2 closes on this comparison: expect prompts pairing a land network with a sea network and asking for capacity, reliability and state-control differences, with Zheng He\u2019s 1405\u20131433 window and da Gama\u2019s 1498 arrival at Calicut as the standard evidence pair — 65 years apart, both riding the same monsoon geography. The NCERT Themes register reads the same comparison as maritime connectivity versus overland exchange; quote numbers, not adjectives. UPSC GS-I sets it in one essay line: compare caravan and monsoon economies on capacity, timetable and choke points, then carry the story forward. With the 300-year frame (1200\u20131500) priced and the 250-year AP window (1200\u20131450) at its edge, the lesson hands off COMPLETE to chapter 5, where the voyages open the transoceanic age.' },
]

/* --- 7. terms --- */
const termsBlocks: Block[] = [
  { kind: 'terms', items: [
    { term: 'capacity gap', def: 'The per-voyage load difference between the carriers: 0.181 t (181 kg) on a camel across the deep desert against a ship\u2019s hold — an order of magnitude, not a margin.' },
    { term: 'hold proxy', def: 'The rough scaling estimate of a hold\u2019s advantage: length ratio 120/26 = 4.6, squared to 21.3 — one treasure-ship hold as about twenty-one camel loads.' },
    { term: 'choke point', def: 'A narrow water every ship must pass — the Malacca strait, Hormuz, the Red Sea gate — where whoever taxes the strait taxes everything that moves on it.' },
    { term: 'oasis node', def: 'A land-network hinge where caravans form and hand value onward — Sijilmasa, Taghaza, Timbuktu — taxing one caravan at a time, with desert threads around it.' },
    { term: 'monsoon timetable', def: 'The sea\u2019s annual wind calendar: a round voyage of about one year, roughly 365 days, repeating reliably enough that ports could plan arrivals.' },
    { term: 'caravan season', def: 'The land\u2019s leg-by-leg clock: 70–90 days per 2,400 km stage, chained node to node — increments you can audit, gated by water and weather.' },
    { term: 'trading-post empire (foreshadow)', def: 'Choke-point geometry enforced with garrisons: the model the Portuguese would run a century after 1433, holding ports rather than territory.' },
    { term: 'transoceanic hand-off', def: 'The dated transfer of the sea story: da Gama at Calicut in 1498, 6 years after Columbus\u2019s 1492 voyage and 65 years after Zheng He\u2019s last — chapter 5\u2019s opening.' },
  ] },
]

/* --- 8. formula cards --- */
const formulaBlocks: Block[] = [
  { kind: 'formula', name: 'The capacity proxy', latex: '4.6^2 = 21.3', note: '120/26 = 4.6 (rounded to one decimal), squared — the rough hold proxy: one treasure-ship hold as about 21 hump loads' },
  { kind: 'formula', name: 'The quarter-year law', latex: '365//4 = 91', note: 'one caravan leg of 70–90 days is roughly a quarter of the monsoon year — the exchange rate between the two clocks' },
  { kind: 'formula', name: 'The window reuse', latex: '1433 - 1405 = 28, seven voyages, 28//7 = 4', note: 'Zheng He\u2019s 28-year window, seven voyages, 4-year average spacing — reused against ch.3\u2019s land empires' },
  { kind: 'formula', name: 'The hand-off gaps', latex: '1498 - 1492 = 6,  1498 - 1433 = 65', note: 'da Gama\u2019s 1498 arrival at Calicut: six years after Columbus, sixty-five after Zheng He\u2019s last voyage' },
  { kind: 'formula', name: 'The caravan leg', latex: '2,400 km in 70-90 days', note: 'the land clock\u2019s standard leg — two to three months, gated by water and the season' },
  { kind: 'formula', name: 'The frame law', latex: '1500 - 1200 = 300,  1450 - 1200 = 250', note: 'the chapter\u2019s 300-year frame against the AP window of 250 years — the last fifty belong to ch.5' },
]

/* --- 9. quiz --- */
const quizBlocks: Block[] = [
  { kind: 'quiz', title: 'Self-check quiz', items: [
    { q: 'One treasure ship set against one camel train: the comparison the exam grades is best stated as \u2026', options: ['the capacity gap — one hold proxies about 21 hump loads, so bulk moved by sea and dense value only by land', 'the speed gap — the monsoon covered a round voyage in a quarter of a caravan leg', 'the tax gap — choke points collected more revenue than every oasis node combined', 'the distance gap — the sea routes always ran shorter miles than the land routes'], answer: 0, explain: 'The axis the numbers settle is capacity: 120/26 = 4.6, and 4.6 squared = 21.3 hump loads per hold, which is why bulk moved by sea while land carried dense value only. The speed gap fails — a monsoon round voyage ran about one year, not faster than a caravan leg. The tax gap mislabels a geometry fact as a capacity one. The distance gap is simply false: sea routes often ran longer distances while carrying more.' },
    { q: 'Malacca, Hormuz and the Red Sea gate mattered to sea power because each one is a \u2026', options: ['oasis node where caravans watered, formed and paid the market toll', 'choke point — a narrow water every ship must pass, so whoever taxes it taxes everything', 'free port where tolls were waived to draw shipping', 'summer anchorage usable only while the monsoon blew fair'], answer: 1, explain: 'A choke point is a geographic funnel: at Malacca, Hormuz and the Red Sea gate the ocean\u2019s flow has nowhere else to be, so taxing the strait taxes everything. The oasis node is the land network\u2019s unit — it charges one caravan at a time. Free port is invented, and the summer anchorage confuses the choke point with the monsoon timetable, which governed when ships sailed, not where they could pass.' },
    { q: 'The sea network\u2019s reliability rested on a calendar the winds themselves kept — the \u2026', options: ['caravan season, 70–90 days per 2,400 km leg', 'trading-post calendar of fixed tolls at each port', 'AP window of 250 years set by the exam board', 'monsoon — a round voyage of about one year, roughly 365 days, repeating annually'], answer: 3, explain: 'The monsoon timetable is the sea\u2019s promise: out on one wind, home on the other, a round voyage of roughly 365 days on an annual cycle ports could plan around. The caravan season is the land clock — real, but leg by leg on 70–90-day stages. The trading-post calendar belongs to the Portuguese a century later, and the AP window is a course design fact, not a wind system.' },
    { q: 'A 28-year window containing seven voyages at a 4-year average spacing belongs to \u2026', options: ['Columbus\u2019s Caribbean crossings between 1492 and 1504', 'da Gama\u2019s run from Portugal to Calicut and back', 'Zheng He\u2019s treasure fleet, sailing from 1405 to 1433', 'the Ming\u2019s northern border garrisons and their patrols'], answer: 2, explain: 'Zheng He\u2019s window runs 1433 − 1405 = 28 years, holding seven voyages — 28//7 = 4, the 4-year average spacing — each circuit riding the monsoon round trip. Columbus\u2019s crossings belong to the 1490s and after, outside the window. Da Gama made his Calicut voyage in 1498, a single hand-off date, not a seven-voyage series. The border garrisons are land power — the exact contrast the comparison chart draws.' },
    { q: 'The hand-off voyage — reaching Calicut in 1498, six years after Columbus sailed west and 65 years after Zheng He\u2019s last voyage — was made by \u2026', options: ['da Gama, sailing from Portugal around Africa to Calicut', 'Columbus, who had reached the Caribbean in 1492', 'Zheng He, resuming the treasure circuits after the pause', 'Ibn Battuta, retracing the caravan nodes of his youth'], answer: 0, explain: 'Da Gama reached Calicut in 1498, and the gaps date him precisely: 1498 − 1492 = 6 years after Columbus, 1498 − 1433 = 65 years after Zheng He\u2019s last voyage. Columbus is the 1492 mark itself, not the hand-off. Zheng He\u2019s window had closed in 1433 and no seventh-era circuit resumed it. Ibn Battuta belonged to the overland world of nodes and legs, a century before the window even opened.' },
  ] },
]

/* --- 10. exercises (LAST block) --- */
const exerciseBlocks: Block[] = [
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Convert the camel\u2019s two load figures into tonnes: the deep-desert sustained load of 181 kg and the short-haul peak of 544 kg. Which one prices land freight, and why?', solution: [
        'Sol. Convert kilograms to tonnes by dividing by 1,000, then judge which figure the economy ran on.',
        'Now, the deep-desert figure: 181 kg \u00f7 1,000 = 0.181 t \u2014 the honest sustained load across the rainless stages, the number a caravan master plans around.',
        'Then, the short-haul peak: 544 kg \u00f7 1,000 = 0.544 t \u2014 achievable only on short, well-watered hauls between pasture and well, never across the deep desert.',
        'So, the ratio between them: 0.544 \u00f7 0.181 \u2248 3.0 \u2014 the peak is a sprint, not a schedule; sustained capacity, not sprint capacity, prices a route.',
        'Hence one hump = 0.181 t sustained (181 kg), peaking at 0.544 t (544 kg) short-haul \u2014 and it is the 0.181 t figure that prices land freight in the capacity diagram.',
      ], answer: '181 kg = 0.181 t sustained; 544 kg = 0.544 t short-haul peak \u2014 the 0.181 t figure prices land freight' },
      { q: 'How many Santa Marias of 26 m span the treasure ship\u2019s 120 m? Give the length ratio rounded to one decimal and say what it becomes when squared.', solution: [
        'Sol. The comparison is a division of lengths, then a squaring.',
        'Now, the division: 120 \u00f7 26 = 4.615\u2026, which rounds to 4.6 at one decimal \u2014 the pinned length ratio.',
        'Then, in ship units: 120 m holds four full Santa Marias and roughly six tenths of a fifth \u2014 the flagship of 1492 against the largest hulls of the treasure fleets.',
        'So, capacity outruns length: a longer hull is deeper and beamier too, so the hold proxy squares the ratio \u2014 4.6 squared = 21.3 hump loads per hold.',
        'Hence 120 m is 4.6 times 26 m, and the squared ratio 21.3 is the hold proxy \u2014 the two numbers the length-ratio bar draws to scale.',
      ], answer: '120/26 = 4.6x length; squared, 4.6 squared = 21.3 \u2014 the hold proxy' },
      { q: 'State the quarter-year law: how long did a caravan leg of 2,400 km run, and what fraction of the 365-day monsoon year is one leg?', solution: [
        'Sol. Set the two clocks side by side, then convert.',
        'Now, the land clock: a caravan leg of 2,400 km ran 70\u201390 days \u2014 two to three months at walking pace, gated by water and weather.',
        'Then, the sea clock: the monsoon round voyage ran about one year, roughly 365 days, out on one wind and home on the other.',
        'So, the conversion: 365//4 = 91 \u2014 one caravan leg is roughly a quarter of the monsoon year, and 91 days sits just above the 70\u201390 band.',
        'Hence the quarter-year law: 70\u201390 days per 2,400 km leg, about a quarter of the 365-day monsoon year \u2014 four chained legs consume one sailing circuit.',
      ], answer: '2,400 km per leg = 70\u201390 days; 365//4 = 91 \u2014 one leg is roughly a quarter of the monsoon year' },
    ] },
    { level: 'L2', questions: [
      { q: 'Build the hold proxy from scratch: divide the hull lengths, square the ratio, and sense-check the result against the camel\u2019s tonnage.', solution: [
        'Sol. Two steps \u2014 length ratio, then square \u2014 and one sense-check.',
        'Now, the length ratio: 120 \u00f7 26 = 4.615\u2026, rounded to one decimal = 4.6 \u2014 treasure ship to Santa Maria.',
        'Then, the square: 4.6 squared = 21.3 \u2014 the rough hold proxy, about 21 hump loads per hold, because hull capacity grows with the square of length.',
        'So, the sense-check: 0.181 t \u00d7 21.3 \u2248 3.9 t of proxy capacity per hold \u2014 an order of magnitude above the hump, exactly what the capacity diagram shows.',
        'Hence 120/26 = 4.6 and 4.6 squared = 21.3 \u2014 the hold proxy, drawn to scale in the length-ratio bar below.',
      ], answer: '120/26 = 4.6; 4.6 squared = 21.3 hump loads; 0.181 \u00d7 21.3 \u2248 3.9 t per hold', figures: [
        { caption: 'The length-ratio bar: the 120 m treasure ship against the 26 m Santa Maria \u2014 4.6x length and the 21.3 hold proxy.', svg: wh4DF7() },
      ] },
      { q: 'Compute the hand-off gaps: da Gama reached Calicut in 1498 \u2014 how many years after Columbus\u2019s 1492 voyage, and how many after Zheng He\u2019s last voyage of 1433?', solution: [
        'Sol. Two subtractions from 1498, one meaning for each.',
        'Now, against Columbus: 1498 \u2212 1492 = 6 \u2014 the Calicut voyage followed the Caribbean voyage by six years.',
        'Then, against Zheng He: 1498 \u2212 1433 = 65 \u2014 the hand-off came sixty-five years after the last treasure fleet came home.',
        'So, read the pair: within one decade Europe opened both oceans, while the Ming window had stood closed for most of a lifetime \u2014 65 years is two generations of monsoon timetables unused.',
        'Hence the hand-off gaps: 6 years (1498 \u2212 1492) and 65 years (1498 \u2212 1433) \u2014 the dated door into ch.5.',
      ], answer: '1498 \u2212 1492 = 6 years after Columbus; 1498 \u2212 1433 = 65 years after Zheng He\u2019s last voyage' },
      { q: 'Reconstruct Zheng He\u2019s window: from 1405 to 1433 \u2014 how many years, how many voyages, and what average spacing between them?', solution: [
        'Sol. The window is a span, a count, and a rate.',
        'Now, the span: 1433 \u2212 1405 = 28 years.',
        'Then, the count: seven voyages sailed inside those 28 years.',
        'So, the rate: 28//7 = 4 \u2014 a 4-year average spacing, one great circuit roughly every fourth year, each riding the monsoon round of about 365 days.',
        'Hence the window: 28 years, seven voyages, 4-year average spacing \u2014 marked voyage by voyage on the Zheng He window bar below.',
      ], answer: '1433 \u2212 1405 = 28 years; 7 voyages; 28//7 = 4-year average spacing', figures: [
        { caption: 'The Zheng He window bar: seven voyage marks across 1405\u20131433 \u2014 28 years at a 4-year average spacing.', svg: wh4DF5() },
      ] },
    ] },
    { level: 'L3', questions: [
      { q: 'Compare the two timetables and state what each network could actually promise a merchant who shipped with it.', solution: [
        'Sol. Run the speed bracket diagram\u2019s two cards side by side and extract each promise.',
        'Now, the land promise: 70\u201390 days buys the next node \u2014 2,400 km per leg, auditable increments, tolls paid as you go, value transferred leg by leg.',
        'Then, the sea promise: the monsoon\u2019s roughly 365-day round voyage repeats annually \u2014 the same ports on the same winds, bulk cargo home within the year.',
        'So, the exchange rate between the promises: 365//4 = 91 \u2014 one caravan leg is roughly a quarter of the monsoon year; four legs eat one circuit, but each leg settles immediately while the voyage pays only at its end.',
        'Hence the promises: the land offers leg-by-leg transfer of dense value in 70\u201390-day steps; the sea offers an annual rhythm for bulk \u2014 the timetable against the season.',
      ], answer: 'land: 70\u201390-day legs of 2,400 km, transfer per node; sea: about 365 days per monsoon round, annual rhythm; 365//4 = 91 bridges the clocks' },
      { q: 'Compare the geometries: name three oasis nodes and three choke points, then explain why a choke-point tax scales and a node tax does not.', solution: [
        'Sol. Name each network\u2019s unit, then price the difference in control.',
        'Now, the land units: Sijilmasa, Taghaza and Timbuktu \u2014 oasis nodes where caravans form, resupply and hand value onward.',
        'Then, the sea units: the Malacca strait, Hormuz and the Red Sea gate \u2014 choke points where every ship must pass the funnel or not trade at all.',
        'So, the scaling argument: an oasis node taxes one caravan at a time, and the desert offers threads around any closed node; a choke point taxes the ocean\u2019s whole flow at once, because the water has no alternative lane.',
        'Hence the geometry lesson of the choke-points vs oasis-nodes map: whoever taxes a choke point taxes everything \u2014 node control is granular, strait control is total.',
      ], answer: 'nodes: Sijilmasa, Taghaza, Timbuktu \u2014 one caravan at a time; choke points: the Malacca strait, Hormuz, the Red Sea gate \u2014 taxes everything' },
      { q: 'The lesson refuses to say \u201cland bad, sea good\u201d. Price each network\u2019s goods and state the comparison in two honest clauses.', solution: [
        'Sol. Price the goods, not the carriers\u2019 honour.',
        'Now, the land economy: at 0.181 t per hump, only dense value pays \u2014 silk, salt, gold, pepper \u2014 because driver, fodder and toll attach to every tonne on every leg.',
        'Then, the sea economy: with 21.3 hump loads of proxy capacity per hold, the cost per tonne collapses, so bulk \u2014 grain, timber, ceramics \u2014 finally moves profitably.',
        'So, the two systems are complements: dense value kept the caravan in business for speed of transfer; bulk made the sea unbeatable on cost; neither network carried what the other priced.',
        'Hence the verdict in two clauses: bulk and cost to the sea, speed of transfer and dense value to the land \u2014 each network priced its goods, and the goods chose the network.',
      ], answer: 'each priced its goods: the 0.181 t hump carries dense value only; the 21.3-load hold moves bulk at low cost per tonne' },
    ] },
    { level: 'L4', questions: [
      { q: 'Costing a tonne: how many camel loads does one tonne of pepper require on land (at 0.181 t per load), and how many tonnes does one hold proxy (21.3 loads)?', solution: [
        'Sol. One division and one multiplication.',
        'Now, the land count: 1 \u00f7 0.181 \u2248 5.5, so call it 6 camel loads in train \u2014 with a driver, fodder and water for every animal.',
        'Then, the sea count: one hold proxies 21.3 hump loads, and 0.181 \u00d7 21.3 \u2248 3.9 t \u2014 the hold\u2019s proxy capacity in tonnes, so the pepper tonne rides among several.',
        'So, the margin: the land tonne pays for about 6 animals and handlers over 70\u201390 days per leg; the sea tonne shares one crew and one 365-day monsoon round, with tolls only at the choke points.',
        'Hence the cost per tonne: about 6 camel loads on land (1 \u00f7 0.181 \u2248 5.5) against roughly 3.9 t of proxy hold capacity at sea \u2014 the verdict\u2019s arithmetic.',
      ], answer: '1 t \u2248 6 camel loads (1 \u00f7 0.181 \u2248 5.5) on land; one hold proxies 0.181 \u00d7 21.3 \u2248 3.9 t at sea' },
      { q: 'Sort the controls by geometry and consequence: (i) a garrison on the Malacca strait, (ii) a toll at Taghaza, (iii) cannon at Hormuz. Which are choke-point controls and which are node controls?', solution: [
        'Sol. Sort each control by its geometry \u2014 funnel or node.',
        'Now, (i): a garrison on the Malacca strait is choke-point control \u2014 the sea funnel \u2014 so its toll touches every ship passing between the Spice trade and the west.',
        'Then, (ii): a toll at Taghaza is node control \u2014 the land hinge \u2014 charging one caravan at a time while the desert\u2019s other threads quietly route around it.',
        'So, (iii): cannon at Hormuz repeats (i) on a second funnel \u2014 whoever taxes a choke point taxes everything, which is why sea power concentrated force at the narrow waters instead of spreading garrisons across every port.',
        'Hence the matches: (i) Malacca and (iii) Hormuz are choke-point controls; (ii) Taghaza is a node control \u2014 strait control scales, node control does not.',
      ], answer: 'Malacca and Hormuz = choke points (taxes everything); Taghaza = oasis node (one caravan at a time)' },
      { q: 'Place the frame dates: compute the chapter\u2019s 300-year frame and the AP window from 1200, 1450 and 1500, and say where the 1498 hand-off falls.', solution: [
        'Sol. Three dates, two spans, one remainder.',
        'Now, the chapter frame: 1500 \u2212 1200 = 300 years \u2014 the full span across which this chapter\u2019s networks ran.',
        'Then, the AP window: 1450 \u2212 1200 = 250 years \u2014 the exam\u2019s Unit 2 boundary, fifty years short of the frame.',
        'So, the remainder: 1500 \u2212 1450 = 50 \u2014 the half-century in which da Gama\u2019s 1498 hand-off actually falls, outside the AP window and inside ch.5\u2019s opening.',
        'Hence the ladder: 1200 \u2192 1450 \u2192 1500, with 300 = 1500 \u2212 1200 and 250 = 1450 \u2212 1200 \u2014 drawn as the 300-year frame ladder below.',
      ], answer: '1500 \u2212 1200 = 300; 1450 \u2212 1200 = 250; the remaining 50 years hold the 1498 hand-off', figures: [
        { caption: 'The 300-year frame ladder: 1200 \u2192 1450 \u2192 1500 \u2014 the 250-year AP window inside the 300-year chapter frame.', svg: wh4DF6() },
      ] },
    ] },
    { level: 'L5', questions: [
      { q: 'Reuse Zheng He\u2019s window against the land empires of ch.3: what did holding water lack that holding territory had, and what happened when the window closed in 1433?', solution: [
        'Sol. Set the sea-empire vs land-empire comparison chart\u2019s two cards against each other.',
        'Now, the sea empire: 28 years (1433 \u2212 1405), seven voyages, 4-year spacing \u2014 presence without garrisons, size itself the weapon.',
        'Then, the land empires: territory held with garrisons, land and households taxed, obedience priced in law and grain at every node and road \u2014 slower to abandon because the machinery was permanent.',
        'So, the honest gap: when the window closed in 1433 the sea presence withdrew entirely, and 65 years later the hand-off showed the cost \u2014 holding water needs either constant display or, as the Portuguese would choose, permanent posts at the straits.',
        'Hence the reuse: the fleet proved the sea could carry an empire \u2014 28 years, 7 voyages, 4-year spacing \u2014 while ch.3\u2019s land empires price what permanence costs; the trading-post empire is the synthesis of both.',
      ], answer: '28 years, 7 voyages, 4-year spacing vs garrisoned territory; the window closed in 1433 and the presence withdrew \u2014 65 years later the posts came' },
      { q: 'A merchant holds a ring of rubies (tiny, enormous value) and a cargo of ceramics (bulky, low value-to-weight). Route each consignment and justify with the lesson\u2019s numbers.', solution: [
        'Sol. Apply the capacity logic per good, not per network.',
        'Now, the rubies: value density is extreme, so the caravan takes them \u2014 a 0.181 t hump is far more than a ring needs, and a 70\u201390-day leg is an affordable delay for a fortune in a pouch.',
        'Then, the ceramics: value per kilogram is low, so only the hold\u2019s economics survive \u2014 21.3 hump loads of proxy capacity spread over one crew and one 365-day monsoon round makes the tonne cheap.',
        'So, the principle the verdict states: dense value pays the caravan\u2019s speed of transfer; bulk pays the sea\u2019s cost per tonne \u2014 the same 2,400 km leg and the same monsoon year serve opposite goods.',
        'Hence the routing: rubies node-to-node by caravan, ceramics by monsoon hold \u2014 and pepper, dense enough for either, is the good that moved on both.',
      ], answer: 'rubies by land (0.181 t hump, dense value, 70\u201390-day legs); ceramics by sea (21.3-load hold, bulk economics)' },
    ] },
    { level: 'L6', questions: [
      { q: 'Write the comparison thesis in one paragraph using every pinned number: 0.181 t, 21.3, 70\u201390, 365, 91, the three choke points and three nodes, 28, 7, 4, 1498, 6, 65, 300, 250.', solution: [
        'Sol. Assemble the thesis in the lesson\u2019s order: capacity, timetable, geometry, window, hand-off.',
        'Now, capacity: 0.181 t per hump against 4.6 squared = 21.3 hump loads per hold \u2014 the sea wins bulk and cost per tonne.',
        'Then, timetable and geometry: 70\u201390 days per 2,400 km leg against the 365-day monsoon round, bridged by 365//4 = 91; Sijilmasa, Taghaza and Timbuktu tax one caravan at a time while Malacca, Hormuz and the Red Sea gate tax everything.',
        'So, the window: Zheng He\u2019s 28 years (1433 \u2212 1405), seven voyages, 4-year spacing, proved the sea could carry an empire without holding land \u2014 presence the 1433 close then withdrew.',
        'Hence the hand-off thesis: da Gama at Calicut in 1498 \u2014 6 years after 1492, 65 after 1433, inside the 300-year frame (1500 \u2212 1200 = 300) at the AP window\u2019s edge (1450 \u2212 1200 = 250) \u2014 the sea routes win bulk and cost, the land routes persist for speed of transfer and dense value, and ch.5 opens on the voyages.',
      ], answer: '0.181 t vs 21.3; 70\u201390 vs 365 with 91; nodes vs choke points; 28 years, 7 voyages, 4-year spacing; 1498 = 6 after 1492, 65 after 1433; 300 vs 250 \u2014 bulk to the sea, dense value to the land' },
    ] },
  ] },
]

/* ==== END SECTIONS ==== */

export const lessonWh404: Lesson = {
  id: 'wh-land-and-sea-route-comparison',
  number: '4.4',
  title: 'The Land and Sea Route Comparison',
  concepts: [
    'the capacity gap',
    'the cost per tonne',
    'the monsoon timetable vs the caravan season',
    'choke points',
    'oasis nodes',
    'Zheng He\u2019s window',
    'the sea routes win',
    'the hand-off to ch.5',
  ],
  objectives: [
    'Compare capacity: the 0.181 t camel load (0.544 t short-haul) against the 21.3x hold proxy built from the 120 m treasure ship and the 26 m Santa Maria',
    'Compare reliability: the monsoon\u2019s one-year round voyage against the 70–90-day caravan leg, with 365//4 = 91 as the quarter-year law',
    'Compare geometry: choke points at sea (Malacca, Hormuz, the Red Sea gate) against oasis nodes on land (Sijilmasa, Taghaza, Timbuktu)',
    'Price the 120 m treasure ship against the 26 m Santa Maria — a 4.6x length ratio and 21.3 as the rough hold proxy',
    'Reuse Zheng He\u2019s 28-year window (1405–1433, seven voyages, 4-year spacing) against chapter 3\u2019s land empires',
    'State the honest hand-off: da Gama at Calicut in 1498, six years after Columbus and 65 years after Zheng He\u2019s last voyage, opening chapter 5',
  ],
  prerequisites: ['wh-goods-technologies-religions-in-motion'],
  sources: ['wh-web-compare', 'wh-ncert-canon', 'wh-survey-ground'],
  blocks: [
    ...openingBlocks,
    ...capacityBlocks,
    ...reliabilityBlocks,
    ...geometryBlocks,
    ...zhengheBlocks,
    ...verdictBlocks,
    ...termsBlocks,
    ...formulaBlocks,
    ...quizBlocks,
    ...exerciseBlocks,
  ],
}

export const chapter4: Chapter = {
  number: 4,
  slug: 'networks-of-exchange',
  title: 'Networks of Exchange',
  summary:
    'The connective tissue of the pre-1500 world: the Indian Ocean monsoon system with its Gujarati and Swahili merchants; the trans-Saharan caravan routes and Mansa Musa\u2019s gold; the Silk Roads\u2019 goods, technologies and diseases; the diasporas of traders and the spread of religion along the routes; and the growing comparison — the land routes against the sea routes that were about to win.',
  status: 'complete',
  lessons: [lessonWh401, lessonWh402, lessonWh403, lessonWh404],
  plannedLessons: [],
}
