import type { Chapter, Lesson } from '../../../types'

/**
 * World History — chapter 3 "Land-Based Empires" — COMPLETE (4 of 4).
 *
 * OPENED by HSS RUN 4 (2026-11-29, the 04:35 IST fire) with THREE of four
 * seats banked whole in the wip (a degraded gateway Task tool: 13 calls,
 * 10 empty/deadline deaths; the solo sequential pattern landed wh301/302/304)
 * and CLOSED by HSS RUN 5 (2026-11-29, the 22:35 IST fire): the wh303 seat
 * 'The Aztec and Inca States' authored solo (57/57), the orchestrator wrote
 * the three missing harnesses v-wh301/v-wh302/v-wh303 as exact mirrors of
 * v-wh304.ts, and the chapter assembled, gated and shipped in the same run.
 *
 * The seats: 3.1 'The Gunpowder Empires' (wh301, 54/54), 3.2 'Ming-Qing
 * China and the Tribute World' (wh302, 55/55), 3.3 'The Aztec and Inca
 * States' (wh303, 57/57) and 3.4 'Empire's Legitimation Craft' (wh304,
 * 50/50). The census reconcile per the pointer's step (a): ch.3's
 * plannedLessons carried exactly FOUR clean lines (no TOC-scan leaks — the
 * chapter summary's pastoral-frontier and fiscal-military beats ride inside
 * 3.1 and 3.4), no unit-review seat.
 *
 * PROVENANCE: ground = the RUN 4 reference-scan-first pass (v9.2 amendment
 * 9): three real books (NCERT Themes in World History; Satish Chandra's
 * History of Medieval India; Strayer & Nelson's Ways of the World), the AP
 * World Unit 3 'Land-Based Empires' register (the chapter title's source)
 * and the live web ground (Constantinople 1453/53 days, Chaldiran 1514,
 * Panipat 1526, the mansabdari, Suleiman 1520-1566, devshirme + millet,
 * Zheng He 1405-1433, the Forbidden City 1406-1420, keju + bagu wen,
 * Tenochtitlan 1325/1428/1521, chinampas 200,000+, Pachacuti 1438-1471,
 * the Qhapaq Nan ~40,000 km, the mita, quipu, Cajamarca 1532, the ransom
 * room 6.7 x 5.17 m) — every URL in docs/project/SOURCE_LOG.md under the
 * hss-wh-web-ground-ch03 block. Every ARITHMETIC fact is brute-force pinned
 * in docs/research/wh-ch03-wip/pin_check_wh301.py (55/55 ALL GREEN) and
 * re-pinned by scripts/verify-wh-ch03.ts against THIS file.
 * STUDY-NEVER-REPRODUCE absolute: every roster, figure, Illustration, quiz
 * item and exercise below is OUR OWN.
 */
/* ================================================================== */
/* lesson 3.1 — from docs/research/wh-ch03-wip/part-wh301.ts            */
/* ================================================================== */
const c31 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f31 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const wh3ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const wh3ATxt = (x: number, y: number, s: string, size = 13, color = c31.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${f31}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const wh3ALine = (x1: number, y1: number, x2: number, y2: number, color = c31.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const wh3ABox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const wh3ARect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.2): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const wh3ADot = (x: number, y: number, color = c31.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const wh3AArrow = (x1: number, y1: number, x2: number, y2: number, color = c31.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}

/* wh3A figure functions */

const wh3AF1 = (): string => {
  const b: string[] = []
  b.push(wh3ARect(0, 0, 640, 430, c31.paper))
  b.push(wh3ATxt(320, 26, 'Constantinople, April\u2013May 1453', 14.5, c31.ink))
  b.push(wh3ARect(24, 56, 592, 40, c31.faint))
  b.push(wh3ARect(588, 44, 36, 292, c31.faint))
  b.push(wh3ATxt(150, 81, 'Golden Horn', 11.5, c31.tealInk))
  b.push(wh3ATxt(600, 40, 'Bosphorus', 11.5, c31.tealInk))
  b.push(wh3ALine(566, 58, 566, 94, c31.red, 1.8, '6 4'))
  b.push(wh3ATxt(558, 52, 'the chain', 11.5, c31.red, 'end'))
  b.push(wh3ALine(178, 104, 178, 336, c31.ink, 2))
  for (const y of [120, 180, 240, 300]) b.push(wh3ARect(171, y, 14, 14, c31.paper, c31.ink, 1.6))
  b.push(wh3ADot(178, 150, c31.red, 6))
  b.push(wh3ADot(178, 214, c31.red, 6))
  b.push(wh3ADot(178, 278, c31.red, 6))
  b.push(wh3ALine(100, 140, 172, 150, c31.red, 1.4))
  b.push(wh3ATxt(88, 118, 'Orban\u2019s cannon', 11.5, c31.red))
  b.push(wh3ATxt(88, 134, 'vs thousand-year walls', 11.5, c31.red))
  b.push(wh3ATxt(330, 190, 'Constantinople', 14, c31.ink))
  b.push(wh3ARect(178, 336, 410, 24, c31.faint))
  b.push(wh3ATxt(383, 352, 'Sea of Marmara', 11.5, c31.tealInk))
  b.push(wh3AArrow(598, 118, 452, 86, c31.amber, 1.8))
  b.push(wh3ADot(560, 110, c31.amber, 4))
  b.push(wh3ADot(490, 95, c31.amber, 4))
  b.push(wh3ATxt(496, 134, '22 April: the fleet dragged overland', 11.5, c31.amber))
  b.push(wh3ATxt(496, 150, 'on greased logs, past the chain', 11.5, c31.amber))
  b.push(wh3ATxt(97, 296, 'Mehmed II, aged 21,', 11.5, c31.ink))
  b.push(wh3ATxt(97, 312, 'commands the lines', 11.5, c31.ink))
  b.push(wh3ATxt(97, 328, 'from 6 April', 11.5, c31.ink))
  b.push(wh3ALine(24, 366, 616, 366, c31.sep, 1.6))
  b.push(wh3ATxt(320, 390, 'The siege: 6 April \u2192 29 May 1453 = 53 days', 13, c31.ink))
  b.push(wh3ATxt(320, 410, 'Counted exclusive of the start day: (30 \u2212 6) + 29 = 53', 12, c31.tealInk))
  return wh3ASvg(640, 430, 'Constantinople siege panel: land walls, Orban cannon positions, the Golden Horn chain and the 22 April overland ship drag', b)
}

const wh3AF2 = (): string => {
  const b: string[] = []
  b.push(wh3ATxt(320, 20, 'Three thrones on one axis, 1453\u20131653', 14, c31.ink))
  b.push(wh3AArrow(56, 172, 612, 172, c31.ink, 1.8))
  const tks: Array<[number, string]> = [[80.6, '1453'], [204, '1501'], [237.4, '1514'], [252.9, '1520'], [268.3, '1526'], [345.4, '1556'], [471.4, '1605'], [540.9, '1632']]
  for (const [x, yr] of tks) b.push(wh3ALine(x, 172, x, 179, c31.ink, 1.8))
  for (const [x, yr] of [[80.6, '1453'], [237.4, '1514'], [268.3, '1526'], [471.4, '1605']] as Array<[number, string]>) b.push(wh3ATxt(x, 196, yr, 11.5, c31.ink))
  for (const [x, yr] of [[204, '1501'], [252.9, '1520'], [345.4, '1556'], [540.9, '1632']] as Array<[number, string]>) b.push(wh3ATxt(x, 212, yr, 11.5, c31.ink))
  b.push(wh3ADot(80.6, 172, c31.amber, 5))
  b.push(wh3ADot(204, 172, c31.teal, 5))
  b.push(wh3ADot(237.4, 172, c31.orange, 5))
  b.push(wh3ADot(252.9, 172, c31.amber, 5))
  b.push(wh3ADot(268.3, 172, c31.green, 5))
  b.push(wh3ADot(345.4, 172, c31.green, 5))
  b.push(wh3ADot(471.4, 172, c31.mid, 4))
  b.push(wh3ADot(540.9, 172, c31.green, 5))
  b.push(wh3ALine(80.6, 168, 80.6, 96, c31.ink, 1.4))
  b.push(wh3ALine(204, 168, 204, 124, c31.ink, 1.4))
  b.push(wh3ALine(237.4, 168, 237.4, 96, c31.ink, 1.4))
  b.push(wh3ALine(252.9, 168, 252.9, 124, c31.ink, 1.4))
  b.push(wh3ALine(268.3, 168, 268.3, 152, c31.ink, 1.4))
  b.push(wh3ALine(345.4, 168, 345.4, 96, c31.ink, 1.4))
  b.push(wh3ALine(540.9, 168, 540.9, 124, c31.ink, 1.4))
  b.push(wh3ATxt(80.6, 88, 'Constantinople', 12, c31.ink))
  b.push(wh3ATxt(237.4, 88, 'Chaldiran', 12, c31.ink))
  b.push(wh3ATxt(345.4, 88, 'Akbar accedes', 12, c31.ink))
  b.push(wh3ATxt(200, 116, 'Safavid Shah at Tabriz', 12, c31.ink, 'end'))
  b.push(wh3ATxt(258, 116, 'Suleiman', 12, c31.ink, 'start'))
  b.push(wh3ATxt(540.9, 116, 'Taj begun', 12, c31.ink))
  b.push(wh3ATxt(274, 144, 'Panipat', 12, c31.ink, 'start'))
  b.push(wh3AArrow(80.6, 42, 268.3, 42, c31.orange, 2))
  b.push(wh3ATxt(174.5, 34, '73 years', 12, c31.orange))
  b.push(wh3AArrow(80.6, 68, 252.9, 68, c31.amber, 2))
  b.push(wh3ATxt(166.8, 58, '67 years', 12, c31.amber))
  b.push(wh3AArrow(268.3, 68, 345.4, 68, c31.amber, 2))
  b.push(wh3ATxt(306.9, 58, '30 years', 12, c31.amber))
  b.push(wh3AArrow(204, 222, 237.4, 222, c31.teal, 2))
  b.push(wh3ATxt(221, 240, '13 years', 12, c31.teal))
  b.push(wh3AArrow(345.4, 222, 471.4, 222, c31.green, 2))
  b.push(wh3ATxt(408.4, 240, '49 years', 12, c31.green))
  b.push(wh3AArrow(471.4, 222, 540.9, 222, c31.mid, 2))
  b.push(wh3ATxt(506.2, 240, '27 years', 12, c31.mid))
  b.push(wh3ATxt(320, 258, 'Three proofs inside 73 years \u2014 then the empires age into masterpieces.', 12, c31.amber))
  return wh3ASvg(640, 272, 'Three-thrones timeline: 1453 Constantinople, 1501 Tabriz, 1514 Chaldiran, 1520 Suleiman, 1526 Panipat, 1556 Akbar, 1632 Taj, with 67, 73, 30, 13, 49 and 27 year gaps', b)
}

const wh3AF3 = (): string => {
  const b: string[] = []
  b.push(wh3ATxt(320, 24, 'The devshirme pipeline', 14, c31.ink))
  b.push(wh3ABox(70, 44, 250, 60, c31.panel, c31.ink))
  b.push(wh3ATxt(195, 70, 'The levy in the village', 13, c31.ink))
  b.push(wh3ATxt(195, 90, 'Balkan Christian boys', 11.5, c31.amber))
  b.push(wh3AArrow(195, 106, 195, 136, c31.ink, 2))
  b.push(wh3ABox(70, 138, 250, 60, c31.panel2, c31.orange))
  b.push(wh3ATxt(195, 164, 'Conversion and training', 13, c31.ink))
  b.push(wh3ATxt(195, 184, 'faith, language, drill', 11.5, c31.orange))
  b.push(wh3AArrow(195, 200, 195, 230, c31.ink, 2))
  b.push(wh3ABox(70, 232, 250, 60, c31.sep, c31.mid))
  b.push(wh3ATxt(195, 258, 'The palace school', 13, c31.ink))
  b.push(wh3ATxt(195, 278, 'the ablest rise highest', 11.5, c31.mid))
  b.push(wh3AArrow(322, 254, 394, 186, c31.ink, 2))
  b.push(wh3AArrow(322, 272, 394, 296, c31.ink, 2))
  b.push(wh3ABox(398, 150, 218, 60, c31.green, c31.ink))
  b.push(wh3ATxt(507, 176, 'Janissary corps', 13, c31.white))
  b.push(wh3ATxt(507, 196, 'the standing infantry', 11.5, c31.white))
  b.push(wh3ABox(398, 262, 218, 60, c31.teal, c31.tealInk))
  b.push(wh3ATxt(507, 288, 'Imperial administration', 12.5, c31.white))
  b.push(wh3ATxt(507, 308, 'court and provincial posts', 11.5, c31.white))
  b.push(wh3ABox(398, 44, 218, 84, c31.paper, c31.amber))
  b.push(wh3ATxt(507, 70, 'Peak of the system:', 12.5, c31.amber))
  b.push(wh3ATxt(507, 92, 'the 15th\u201316th centuries', 12.5, c31.amber))
  b.push(wh3ATxt(507, 114, 'staffing sword and ledger', 11.5, c31.amber))
  b.push(wh3ALine(24, 336, 616, 336, c31.sep, 1.6))
  b.push(wh3ATxt(320, 352, 'Levy, convert, school, post \u2014 the pipeline that staffed sword and ledger.', 12.5, c31.amber))
  return wh3ASvg(640, 364, 'Devshirme pipeline: village levy, conversion and training, palace school, then Janissary corps or imperial administration', b)
}

const wh3AF4 = (): string => {
  const b: string[] = []
  b.push(wh3ATxt(320, 26, 'One engine, three thrones: the comparison', 14, c31.ink))
  b.push(wh3ABox(24, 44, 126, 32, c31.paper, c31.sep, 6))
  b.push(wh3ATxt(87, 65, 'Compare', 12, c31.ink))
  b.push(wh3ABox(154, 44, 152, 32, c31.amber, c31.ink, 6))
  b.push(wh3ATxt(230, 65, 'Ottomans', 13, c31.white))
  b.push(wh3ABox(310, 44, 152, 32, c31.teal, c31.tealInk, 6))
  b.push(wh3ATxt(386, 65, 'Safavids', 13, c31.white))
  b.push(wh3ABox(466, 44, 150, 32, c31.green, c31.ink, 6))
  b.push(wh3ATxt(541, 65, 'Mughals', 13, c31.white))
  const rows: Array<[string[], Array<[string, string, string]>, Array<[string, string, string]>, Array<[string, string, string]>]> = [
    [['Founding proof'], ['Constantinople', 'falls, 29 May 1453', c31.amber], ['Tabriz, 1501;', 'Chaldiran 1514', c31.tealInk], ['Panipat, 1526,', '21 April', c31.green]],
    [['Span census'], ['Suleiman: 46 yrs', '1520\u20131566', c31.amber], ['1501\u20131736', '= 235 years', c31.tealInk], ['Akbar: 49 yrs', '1556\u20131605', c31.green]],
    [['Administration'], ['devshirme feeds', 'the Janissaries', c31.amber], ['shah + tribal', 'cavalry chiefs', c31.tealInk], ['mansabdari ranks', 'a mixed elite', c31.green]],
    [['Legitimation', 'craft'], ['Kanuni\u2019s law code', '(sultan-caliph)', c31.amber], ['Shi\u2019a identity', 'declared 1501', c31.tealInk], ['Akbar\u2019s synthesis;', 'Taj by 1653', c31.green]],
  ]
  const ry = [80, 144, 208, 272]
  const colX = [154, 310, 466], colW = [152, 152, 150], colC = [230, 386, 541]
  for (let i = 0; i < 4; i++) {
    const y = ry[i]
    b.push(wh3ABox(24, y, 126, 60, c31.panel, c31.sep, 6))
    const lab = rows[i][0]
    if (lab.length === 1) b.push(wh3ATxt(87, y + 34, lab[0], 11, c31.ink))
    else { b.push(wh3ATxt(87, y + 24, lab[0], 11, c31.ink)); b.push(wh3ATxt(87, y + 42, lab[1], 11, c31.ink)) }
    for (let j = 0; j < 3; j++) {
      b.push(wh3ABox(colX[j], y, colW[j], 60, c31.paper, c31.sep, 6))
      const cell = rows[i][j + 1]
      b.push(wh3ATxt(colC[j], y + 24, cell[0], 11.5, c31.ink))
      b.push(wh3ATxt(colC[j], y + 44, cell[1], 11.5, cell[2]))
    }
  }
  b.push(wh3ALine(24, 344, 616, 344, c31.sep, 1.6))
  b.push(wh3ATxt(320, 360, 'One engine \u2014 guns, taxes, levied merit \u2014 three registers of faith and law.', 12.5, c31.amber))
  return wh3ASvg(640, 376, 'Three-empire comparison chart: founding proof, span census, administration and legitimation craft for Ottomans, Safavids and Mughals', b)
}

const wh3AF5 = (): string => {
  const b: string[] = []
  b.push(wh3ATxt(310, 22, 'Counting the siege days, 1453', 13.5, c31.ink))
  b.push(wh3ABox(80, 84, 200, 40, c31.panel, c31.amber, 4))
  b.push(wh3ATxt(180, 100, 'April 6 \u2192 April 30', 12, c31.ink))
  b.push(wh3ATxt(180, 116, '30 \u2212 6 = 24 days', 12.5, c31.amber))
  b.push(wh3ABox(280, 84, 280, 40, c31.panel2, c31.orange, 4))
  b.push(wh3ATxt(420, 100, 'May 1 \u2192 May 29', 12, c31.ink))
  b.push(wh3ATxt(420, 116, '29 days', 12.5, c31.orange))
  b.push(wh3ALine(80, 140, 560, 140, c31.ink, 2))
  b.push(wh3ALine(80, 135, 80, 145, c31.ink, 1.6))
  b.push(wh3ALine(560, 135, 560, 145, c31.ink, 1.6))
  b.push(wh3ATxt(320, 164, '24 + 29 = 53 days of siege', 13.5, c31.amber))
  b.push(wh3ATxt(320, 194, 'The start day is not counted: (30 \u2212 6) + 29 = 53.', 12, c31.tealInk))
  return wh3ASvg(620, 216, 'Siege-day count: April contributes 30 minus 6 equals 24 days, May contributes 29, totalling the 53-day siege of 6 April to 29 May 1453', b)
}

const wh3AF6 = (): string => {
  const b: string[] = []
  b.push(wh3ATxt(310, 22, 'Empire lifespan against Mughal landmarks', 13.5, c31.ink))
  b.push(wh3ATxt(58, 110, 'years', 11.5, c31.tealInk))
  b.push(wh3ALine(70, 190, 580, 190, c31.ink, 1.8))
  b.push(wh3ABox(100, 40, 120, 150, c31.teal, c31.tealInk, 4))
  b.push(wh3ATxt(160, 62, 'Safavid Empire', 12, c31.white))
  b.push(wh3ATxt(160, 100, '235 years', 13.5, c31.white))
  b.push(wh3ATxt(160, 124, '1501\u20131736', 11.5, c31.white))
  b.push(wh3ABox(330, 159, 90, 31, c31.green, c31.ink, 3))
  b.push(wh3ATxt(375, 152, '49', 13, c31.green))
  b.push(wh3ATxt(375, 208, 'Akbar\u2019s reign', 12, c31.ink))
  b.push(wh3ATxt(375, 226, '1556\u20131605', 11.5, c31.tealInk))
  b.push(wh3ABox(450, 177, 90, 13, c31.sep, c31.mid, 3))
  b.push(wh3ATxt(495, 168, '21', 13, c31.mid))
  b.push(wh3ATxt(495, 208, 'the Taj build', 12, c31.ink))
  b.push(wh3ATxt(495, 226, '1632\u20131653', 11.5, c31.tealInk))
  b.push(wh3ALine(330, 128, 540, 128, c31.amber, 2))
  b.push(wh3ATxt(435, 118, '49 + 21 = 70', 12, c31.amber))
  b.push(wh3ATxt(310, 246, 'The Safavid state outlasted Akbar\u2019s reign and the Taj\u2019s building years combined.', 12, c31.amber))
  return wh3ASvg(620, 258, 'Span bars: Safavid 235 years against Akbar 49 plus Taj 21, the pair summing to 70', b)
}

export const lessonWh301: Lesson = {
  id: 'wh-gunpowder-empires',
  number: '3.1',
  title: 'The Gunpowder Empires',
  concepts: [
    'the gunpowder empires',
    'the Ottoman Empire',
    'the Safavid Empire',
    'the Mughal Empire',
    'devshirme',
    'janissaries',
    'the Battle of Chaldiran',
    'the First Battle of Panipat',
    'mansabdari',
    'Suleiman the Magnificent',
  ],
  objectives: [
    'Explain what a gunpowder empire is as a state-form: big guns need big treasuries, standing armies and centralized taxation',
    'Narrate the three founding proofs \u2014 Constantinople 1453 after a 53-day siege, Tabriz 1501, and Panipat on 21 April 1526 \u2014 and order them: 1453 < 1501 < 1526',
    'Read the three-thrones timeline: the 67, 73 and 30-year gaps between conquests and accessions, with Chaldiran ticked between Tabriz and Panipat',
    'Describe devshirme and mansabdari as the two administrative solutions: a levy from outside and a ranking from within',
    'Explain Chaldiran (23 August 1514) as the battle where cannon beat cavalry, and why the Safavid state survived it for another 222 years',
    'Do the CE-span arithmetic cold: 46, 67, 13, 235, 73, 30, 49, 21 and 27, each derived from pinned years',
  ],
  prerequisites: [],
  sources: ['wh-web-gunpowder', 'wh-ncert-canon', 'wh-survey-ground'],
  blocks: [
    { kind: 'heading', text: 'Guns, taxes, and three thrones' },
    { kind: 'para', text: 'Between roughly 1450 and 1750 the political map of the Islamic world and much of Asia was redrawn by a new kind of state, and the textbook name for it is honest engineering: the gunpowder empire. The name points at the weapon, but the weapon is only the visible half of the machinery. A great cannon was ruinously expensive to cast, transport, feed and repair; a corps of musketeers had to be drilled, paid and rearmed year after year; a siege train needed roads, wagons, oxen and foundries. Only a state that collected its taxes centrally, kept a standing army on foot all year and could promote strangers on merit could afford any of it. That is the chapter\u2019s working definition, and this lesson builds it from evidence rather than asserting it.' },
    { kind: 'para', text: 'So the gun did something to the state, not merely to the enemy. Where an old cavalry aristocracy had fought on horses it fed and armed itself, an artillery army concentrates power: the treasury that pays the gunners must be central, the taxation that fills the treasury must be systematic, and the officers who command the specialists must answer to the court rather than to their own clans. Three Muslim land empires \u2014 the Ottoman, the Safavid and the Mughal \u2014 turned that machinery into thrones that lasted centuries, and the same logic was working at the same time in Ming\u2013Qing China and, in its own tragic register, in the Americas before the oceanic turn remade everything. This chapter follows the three Muslim empires; the other cases wait in their own seats.' },
    { kind: 'para', text: 'The three empires announce themselves with three founding proofs, each a battle in which gunpowder settled the question. In 1453 the young Ottoman sultan Mehmed II \u2014 he was 21 \u2014 spent 53 days breaking the walls of Constantinople with artillery, and Byzantine Rome ended on 29 May 1453. In 1501 Ismail I declared himself Shah at Tabriz and founded the Safavid Empire. In 1526 Babur\u2019s matchlockmen and field artillery beat a larger cavalry army at Panipat and founded the Mughal Empire. The order is checkable at a glance \u2014 1453 < 1501 < 1526 \u2014 and the whole sequence fits inside 73 years, because 1526 \u2212 1453 = 73.' },
    { kind: 'para', text: 'The lesson runs in four passes. First the Ottomans, whose proof is the most famous siege in the world. Then the siblings \u2014 Safavids and Mughals \u2014 whose proofs came a generation apart and point opposite ways: one empire built around cavalry survived the gunpowder test, the other was founded by it. Then the administration that made the guns sustainable: devshirme and mansabdari, a levy from outside and a ranking from within. Finally the apex \u2014 Suleiman\u2019s law and Shah Jahan\u2019s Taj \u2014 where the surplus shows in marble and code. Every number in the lesson is derived from pinned dates, and the quiz and exercises make you compute them; the AP Unit 3 register calls this region and century \u2018Land-Based Empires, 1450\u20131750\u2019, and that is exactly the frame.' },
    { kind: 'heading', text: 'Ottomans: the walls fall' },
    { kind: 'callout', tone: 'definition', title: 'Gunpowder empire', text: 'A gunpowder empire is a state whose military and political power rests on artillery and handheld firearms \u2014 weapons expensive enough to demand centralized taxation, a standing army and merit-based staffing, and destructive enough to break the fortifications and cavalry traditions of older state-forms. The classic cases are the Ottoman, Safavid and Mughal empires of the 16th and 17th centuries, each founded or consolidated by a gunpowder victory. The term names an economy and an administration as much as a weapon: no treasury, no cannon.' },
    { kind: 'para', text: 'The proof came first at Constantinople, and everything about it is measured. The siege opened on 6 April 1453 and the city fell on 29 May: a 53-day operation, and the count is exact if you keep the rule \u2014 (30 \u2212 6) + 29 = 53, exclusive of the start day. The commander was Mehmed II, twenty-one years old, already two campaigns deep into a reign that would reshape a continent. Facing him were walls that had answered every besieger for a thousand years: the Theodosian land walls, a triple line of moat, outer wall and inner wall that had watched off attackers since the fifth century and had never let a determined siege through.' },
    { kind: 'para', text: 'What broke the deadlock was Orban\u2019s giant cannon \u2014 a bombard cast for the occasion, hauled to the walls by teams of oxen, firing stone shot that no ancient masonry had been designed to meet. Artillery changed the arithmetic of a siege that had resisted the world for a millennium: where assault ladders and mining had failed for centuries, a gun position could answer the wall shot for shot until a section of it came down. The cannon did not win by one breach in one night; it won by turning the defense into a logistics problem the city could not answer \u2014 powder, stone, gunners and time all accumulating on the besieger\u2019s side of the equation.' },
    { kind: 'para', text: 'Keep the siege\u2019s numbers in view, because they are themselves evidence. A 53-day operation \u2014 (30 \u2212 6) + 29 \u2014 in the field is not a raid; it is a season of logistics: powder and stone shot arriving on schedule, gun crews rotated and fed, approaches advanced by timetable. Such continuity is precisely what a centralized state can do and a tribal host cannot. And the commander\u2019s age \u2014 Mehmed II was 21 \u2014 belongs in the same column: a throne that could hand its army to a 21-year-old and keep the siege disciplined through 53 days was a state, not a coalition. The gunpowder empire is visible in the calendar as clearly as in the cannon.' },
    { kind: 'para', text: 'The sea told the second half of the story. A chain boomed across the Golden Horn kept the Ottoman fleet out of the city\u2019s northern harbor, exactly as its defenders intended. On 22 April Mehmed answered with the most quoted maneuver of the siege: his ships were hauled out of the water and dragged overland on greased logs, relaunched inside the Horn, and the chain was bypassed without ever being broken. One morning the harbor the fleet could not enter held the fleet after all; the sea walls now needed defenders too, and the garrison \u2014 already stretched across a breached land front \u2014 had none to spare.' },
    { kind: 'para', text: 'On 29 May the city fell, Byzantine Rome ended, and the Ottoman state had its imperial capital. Read the fall as a proof about state-form: the artillery that broke walls a thousand years old was affordable only to a centralized treasury; the fleet that sailed overland was a standing navy; the army that kept a 53-day siege in discipline was a standing army. From the conquest to the accession of Suleiman the Magnificent in 1520 is 67 years \u2014 1520 \u2212 1453 = 67 \u2014 the span over which the conquered city became the seat of a gunpowder empire at its height. Figure 1 lays out the siege\u2019s working parts: walls, guns, chain and the overland drag of 22 April.' },
    { kind: 'para', text: 'The conquest also posed the question the next section answers: what does a state do with a proof? Constantinople in 1453 was not only a capital gained; it was an administration waiting to be staffed \u2014 treasuries, chanceries, dockyards, garrisons \u2014 for an empire that now straddled two continents, and whose army, freshly proven, would be asked to prove itself again and again. The Ottomans\u2019 answer, the devshirme pipeline that turned levied village boys into the Janissary corps and the imperial administration, is the system that made the second proof (Chaldiran) and the lawgiver\u2019s reign (Suleiman) possible. Keep that question in view as you read Figure 1: the walls, the cannon and the overland fleet are the empire\u2019s first act; the staffing systems are its second.' },
    { kind: 'figure', caption: 'The Constantinople siege panel: the Theodosian land walls with Orban\u2019s cannon positions, the chain boom across the Golden Horn, and the fleet dragged overland on greased logs on 22 April to bypass it. The siege ran 6 April to 29 May 1453 \u2014 (30 \u2212 6) + 29 = 53 days, exclusive of the start day \u2014 and the city fell to Mehmed II, aged 21.', svg: wh3AF1() },
    { kind: 'heading', text: 'Safavids and Mughals: the siblings' },
    { kind: 'para', text: 'The second throne was declared, not besieged. In 1501 the young Ismail I entered Tabriz, proclaimed the city his capital, took the title of Shah and made the Shi\u2019a confession the business of his new state \u2014 a declaration that set the Safavid Empire apart from its Sunni neighbors at the moment of birth. The Safavids ruled as a dynasty of the sword: their power rode on confederated cavalry tribes, and their founding, unlike the Ottoman proof, involved no cannon at all. From that founding to the dynasty\u2019s end in 1736 the Safavid span runs 235 years \u2014 1736 \u2212 1501 = 235 \u2014 but the test that fixed its military future arrived only 13 years in.' },
    { kind: 'para', text: 'The test was Chaldiran, fought on 23 August 1514: Selim I brought Ottoman field artillery and Janissary matchlocks against Shah Ismail I\u2019s cavalry, and the charge broke against positioned guns and volley fire. This is the gunpowder lesson in its purest form \u2014 field artillery plus matchlocks beat a cavalry charge \u2014 and it was taught by the Safavids\u2019 own defeat. In 13 years, 1514 \u2212 1501 = 13, the youngest of the three empires had met the gunpowder standard first, and failed it. The Safavids drew the conclusion in statecraft rather than in siege trains: they never rebuilt themselves around artillery the way their rivals had, and Chaldiran fixed a frontier that outlasted the campaign by centuries.' },
    { kind: 'para', text: 'Chaldiran\u2019s consequences ran wider than the battlefield. The battle fixed a frontier between the Ottoman and Safavid spheres that was also, from that day forward, a frontier between the Sunni and Shi\u2019a worlds \u2014 the military verdict hardened into the religious geography the region still carries. Notice, too, what the defeat protected: the Safavid state lost the field but kept the throne, the capital and the faith of its founding, and the dynasty that survived 23 August 1514 went on to rule for another 222 years of its 235-year span. A founding proof, this chapter keeps insisting, is whatever event shows the new state can endure the gunpowder age \u2014 and Chaldiran proves it from the losing side: endurance, not victory, is the Safavids\u2019 demonstration.' },
    { kind: 'para', text: 'The third proof went the other way. On 21 April 1526, at Panipat, Babur \u2014 a Timurid campaigning out of Kabul \u2014 met Ibrahim Khan Lodi\u2019s much larger Delhi army and beat it with matchlockmen and field artillery placed behind a wagon-anchored line. Cavalry numbers lost to positioned gunfire; the Mughal Empire counts its founding from that afternoon. Notice what the date carries: 1453 \u2192 1526 is 73 years \u2014 1526 \u2212 1453 = 73 \u2014 so the third proof lands exactly 73 years after the first, within living memory of gunpowder\u2019s arrival on the world stage.' },
    { kind: 'para', text: 'From founding proof to organizer took the Mughals 30 years: 1526 \u2192 1556 = 30, and in 1556 Akbar \u2014 a teenager, like Mehmed II and Ismail before him \u2014 acceded to a throne still being fought for. Akbar reigned 1556\u20131605, a span of 49 years \u2014 1605 \u2212 1556 = 49 \u2014 long enough to build the institutions the conquest alone could not: a single revenue system, a policy of absorbing rather than purging the defeated, and the mansabdari, the ranked nobility that this lesson unpacks below. Where the Safavids organized around faith and the Ottomans around the sultan\u2019s household, the Mughals organized around a table of ranks.' },
    { kind: 'para', text: 'There is a pattern inside these dates worth naming: the teenage throne. Mehmed II was 21 at the walls; Ismail I was a young adolescent when he proclaimed himself Shah at Tabriz in 1501; Akbar was a teenager when he acceded in 1556 to a throne still contested. In the older state-forms a minor on the throne meant dissolution \u2014 the regents and the cousins took over. In the gunpowder empires a young sovereign could be the strongest fact about a reign, because the machinery \u2014 treasury, army, levy \u2014 ran on rails the founding had already laid. The youthful founders are not decoration in this story; they are evidence of what kind of state it had become.' },
    { kind: 'para', text: 'Set the three proofs side by side and the pattern is hard to miss \u2014 Figure 2 does exactly that on one axis. Each proof is gunpowder answering an older military form; each founding year sits inside a 73-year window; and each empire then spent the following half-century converting a battlefield advantage into taxation, staffing and law. The siblings\u2019 divergence matters as much as their similarity: the Ottomans and the Mughals were founded and consolidated by the gun, while the Safavids, checked at Chaldiran, built a 235-year state around cavalry, faith and administration instead. The proof is necessary; what each dynasty does after the proof is what makes an empire.' },
    { kind: 'figure', caption: 'The three-thrones timeline: Constantinople 1453, Safavid Tabriz 1501 with Chaldiran 1514 ticked between, Suleiman\u2019s accession 1520, Panipat 1526, Akbar 1556 and the Taj begun 1632 \u2014 with the 67, 73 and 30-year gaps labelled above the axis and the 13, 49 and 27-year gaps below it.', svg: wh3AF2() },
    { kind: 'example', title: 'Reading Panipat as a gunpowder proof', steps: [
      'Sol. Set the question: what made 21 April 1526 a gunpowder proof rather than an ordinary victory?',
      'Now, read the numbers on each side: Ibrahim Khan Lodi brought the larger cavalry force; Babur\u2019s army was smaller \u2014 on numbers alone, Lodi should win.',
      'Then, read the ground: Babur anchored his line on wagons at Panipat, converting open cavalry country into a defended position the horsemen could not ride down.',
      'So, read the weapons: matchlock volleys broke the charges before they closed, and Babur\u2019s field artillery outranged anything the Lodi army carried.',
      'Hence the result: cavalry numbers lost to positioned gunpowder \u2014 the Mughal Empire was founded on 21 April 1526 by artillery and matchlocks, the third proof of the pattern in 73 years.',
    ] },
    { kind: 'heading', text: 'Administering the sword' },
    { kind: 'para', text: 'Guns found empires; administration kept them. The Ottoman answer to the staffing problem is the devshirme \u2014 the levy of Balkan Christian boys into palace service. Village by village, at intervals, boys were selected, registered and brought toward the capital; there they converted, learned Turkish and the disciplines of court and barracks, and were sorted by ability. The pipeline in Figure 3 is the system in miniature: levy, conversion and training, palace school, then two exits \u2014 the Janissary corps for the sword, the imperial administration for the ledger. In its two-century peak, the 15th and 16th centuries, it staffed both, which is exactly why the period\u2019s Ottoman armies and Ottoman paperwork feel so uniformly professional.' },
    { kind: 'para', text: 'The design point is loyalty. A grandee with heirs and estates becomes a rival dynasty in waiting; a levy-boy whose rank, education and livelihood all flow from the sultan does not. The Janissaries \u2014 the standing infantry corps that devshirme staffed \u2014 were the sultan\u2019s own men in a way no feudal levy could be, and the graduates who went into government filled the posts that taxed, provisioned and paid the army. Devshirme thus closes the loop the opening of this lesson drew: centralized taxation pays the guns, the guns need gunners, and the gunners and the clerks alike come from a corps bound to the center rather than to any bloodline.' },
    { kind: 'para', text: 'The Mughal answer is different in mechanism and identical in purpose. Akbar\u2019s mansabdari ranked the entire imperial elite \u2014 Persian, Turkish, Afghan, Rajput and Central Asian nobles in one table \u2014 by a numbered mansab. The rank fixed how many horsemen a holder had to maintain for the emperor; it fixed his salary, paid from the treasury or through a jagir, the right to collect revenue from assigned lands; and the whole package was audited, with musters and records checked against claims. No rank was a hereditary fief: the emperor could promote, transfer or reduce, and the elite\u2019s coherence came from standing in the same table rather than from belonging to the same tribe.' },
    { kind: 'para', text: 'The two systems were also tested on the same world stage. The Janissaries who broke Shah Ismail\u2019s charge at Chaldiran on 23 August 1514 were devshirme\u2019s product \u2014 levied boys of the previous generation, drilled into the sultan\u2019s infantry; the verdict of that afternoon is therefore a verdict on the pipeline as much as on the cannon. The Mughal equivalent is quieter but just as public: the mansabdari table under Akbar held Persian, Turkish, Afghan and Rajput nobles in one rank order, and the empire\u2019s campaigns and revenue alike ran through men who answered to the emperor\u2019s table rather than to their ancestors. Different doors into service, one shared test \u2014 does the staffing system hold under fire and under strain? For two centuries, each empire\u2019s answer was yes.' },
    { kind: 'para', text: 'Put the two systems side by side and the shared logic shows. Devshirme manufactured its people \u2014 levied boys from outside the ruling class and raised them inside the palace; mansabdari organized people the empire already had, ranking the multiethnic warrior elite onto one imperial ladder. One solves the staffing problem by recruitment from below, the other by ranking from within; both solve the deeper problem of every conquest state, which is how to make power at the center permanent. The gunpowder empires did not merely win with artillery \u2014 they built administrations that could pay for it forever, and the next section shows what that surplus bought.' },
    { kind: 'figure', caption: 'The devshirme pipeline: village levy of Balkan Christian boys, conversion and training, palace school, then the two exits \u2014 the Janissary corps and the imperial administration. The system peaked across the 15th and 16th centuries, the two centuries in which it staffed both the sword and the ledger of the Ottoman state.', svg: wh3AF3() },
    { kind: 'example', title: 'How a mansab works', steps: [
      'Sol. Take one noble and walk him through Akbar\u2019s system, stage by stage.',
      'Now, the rank: the emperor assigns a mansab \u2014 a numbered place in a single imperial table, open to Persians, Turks, Afghans, Rajputs and Central Asians alike.',
      'Then, the obligation: the rank fixes exactly how many horsemen the holder must maintain for imperial service.',
      'So, the pay: the holder draws a treasury salary, or a jagir \u2014 the right to collect revenue from assigned lands \u2014 never a hereditary fief to pass on.',
      'Hence the check: muster and record reviews verify the troops actually kept; rank, obligation, pay and audit close the loop that ties the elite to the emperor.',
    ] },
    { kind: 'heading', text: 'The Taj and the empire\u2019s apex' },
    { kind: 'para', text: 'Apexes show. The Ottoman apex belongs to Suleiman the Magnificent, the tenth sultan, whose reign ran 1520\u20131566 \u2014 46 years, 1566 \u2212 1520 = 46 \u2014 beginning 67 years after his ancestor took Constantinople. Europe remembers the campaigns; the Turkish tradition remembers the name Kanuni, the lawgiver, because Suleiman\u2019s lasting work was legal: a settled reconciliation of dynastic decree with the learned law of the empire, administered through institutions his reign filled with devshirme graduates. A gunpowder empire at its height is a courtroom as much as a battlefield \u2014 the siege train of 1453 had become, two reigns later, a code.' },
    { kind: 'para', text: 'The Mughal apex chose marble instead. Under Shah Jahan the empire raised the Taj Mahal for Mumtaz Mahal, built from 1632 to 1653 \u2014 21 years, 1653 \u2212 1632 = 21 \u2014 beginning 27 years after Akbar died, 1632 \u2212 1605 = 27. Read the arithmetic as a ledger: only a revenue system feeding a central treasury could fund two decades of the finest masonry on earth, and only a settled court could commission it. The Taj is the mansabdari surplus made visible \u2014 Akbar\u2019s table of ranks paid, generation after generation, for his grandson\u2019s monument, exactly as Kanuni\u2019s code was the siege train\u2019s surplus made legal.' },
    { kind: 'para', text: 'Why read monuments and codes as sources at all? Because an apex is a budget in disguise. A 21-year building program ties up masons, marble, timber, transport and supervision for two decades \u2014 resources no struggling state can divert; a 46-year reign that ends in a law code implies courts, clerks and a settled half-century in which the founding emergencies were over. Suleiman\u2019s Kanuni and Shah Jahan\u2019s Taj are, in this sense, the strongest evidence the gunpowder engine worked: the empires had so far outgrown their founding wars that they could afford law and beauty instead. When an examiner asks how the gunpowder empires \u201clegitimized\u201d their power, the honest answer includes exactly this \u2014 the siege train became a courtroom, and the war budget became a monument.' },
    { kind: 'para', text: 'Figure 4 sets the three empires in one frame at the moment of their maturity: founding proof, span census, administration and legitimation craft. Compare down the columns and the shared engine appears \u2014 guns, taxes and merit levies \u2014 and so does the variation the engine permits. The Ottoman column leans on the sultan\u2019s household and Kanuni\u2019s law; the Safavid column on the Shi\u2019a identity declared at Tabriz in 1501; the Mughal column on Akbar\u2019s synthesis and the table of ranks. One machine, three settlements \u2014 which is why the examiners treat the three as a single comparative unit.' },
    { kind: 'figure', caption: 'The three-empire comparison chart: founding proof (1453, 1501, 1526), span census (Suleiman 46 years, Safavids 235, Akbar 49), administration (devshirme, the shah\u2019s court and cavalry chiefs, mansabdari) and legitimation craft. One gunpowder engine; three settlements of faith and law.', svg: wh3AF4() },
    { kind: 'callout', tone: 'insight', title: 'Same engine, three faiths', text: 'Strip the three empires to their moving parts and one machine appears \u2014 and it explains the convergences as well as the differences. The engine is artillery paid by centralized taxation, standing armies drilled year-round, and staffing that promotes usefulness over birth \u2014 devshirme in one empire, mansabdari in another; the convergences are three young sovereigns, three standing armies and three ranked elites, all inside one 73-year window. The machine does not dictate the faith. The Ottomans settled as a Sunni sultanate; the Safavids made Shi\u2019a Islam the state\u2019s identity from the 1501 declaration at Tabriz; Akbar\u2019s Mughal court pursued a famously syncretic settlement, drawing its nobility from every confession it ruled. Guns explain the founding; the different faith settlements explain why the three siblings still feel like three different worlds \u2014 and why Chaldiran, a battle between two armies of the same broad Islamic world, became a frontier between two interpretations of it.' },
    { kind: 'callout', tone: 'exam', title: 'Where this is examined', text: 'The AP World History Unit 3 frame \u2014 \u201cLand-Based Empires, 1450\u20131750\u201d \u2014 is this chapter\u2019s exam spine: expect compare-and-contrast prompts across the Ottoman, Safavid and Mughal empires, and questions on how they legitimized and consolidated power. Read this lesson\u2019s four figures before the exam; each one compresses a prompt\u2019s worth of comparison into a single frame. The NCERT Themes class-11 register anchors the background in Theme 4, \u201cNomadic Empires\u201d \u2014 the pastoral frontier these states grew out of \u2014 and expects devshirme and mansabdari as named institutions. The UPSC GS-I medieval register asks for exactly the comparisons this lesson draws: Chaldiran against Panipat, devshirme against mansabdari, and the CE-span arithmetic done cold \u2014 46, 67, 13, 235, 73, 30, 49, 21 and 27.' },
    { kind: 'terms', items: [
      { term: 'Gunpowder empire', def: 'A state built on artillery and firearms paid for by centralized taxation and staffed through merit levies \u2014 the Ottoman, Safavid and Mughal model of the 16th\u201317th centuries. The label is modern; the machinery \u2014 treasury, army, levy \u2014 is sixteenth-century fact.' },
      { term: 'Ottoman Empire', def: 'The Anatolian-Balkan gunpowder empire; Constantinople fell to it on 29 May 1453 after a 53-day siege, ending Byzantine Rome. Its devshirme and Janissaries staffed both army and state.' },
      { term: 'Safavid Empire', def: 'The Shi\u2019a state Shah Ismail I declared at Tabriz in 1501 \u2014 a founding by declaration, with no cannon in it; the empire spans 1501\u20131736 = 235 years and lost the gunpowder trial at Chaldiran in 1514.' },
      { term: 'Mughal Empire', def: 'The empire founded at Panipat on 21 April 1526 by Babur\u2019s matchlocks and field artillery; Akbar reigned 1556\u20131605 = 49 years and organized its mansabdari.' },
      { term: 'Devshirme', def: 'The Ottoman levy of Balkan Christian boys into palace service \u2014 conversion, training, palace school \u2014 the staffing system of the Janissary corps, peaking in the 15th\u201316th centuries.' },
      { term: 'Janissary', def: 'A soldier of the Ottoman standing infantry, recruited through the devshirme and bound to the sultan\u2019s own service; the corps whose matchlocks helped decide Chaldiran in 1514.' },
      { term: 'Mansabdari', def: 'Akbar\u2019s system of ranked nobility: a numbered mansab fixed the troops a holder owed and his salary or jagir, integrating a multiethnic elite into one imperial table.' },
      { term: 'Chaldiran', def: 'The battle of 23 August 1514 in which Selim I\u2019s cannon and Janissaries decisively beat Shah Ismail I\u2019s cavalry \u2014 13 years after Tabriz.' },
      { term: 'Panipat', def: 'The First Battle of Panipat, 21 April 1526: Babur with matchlockmen and field artillery beat Ibrahim Khan Lodi\u2019s larger cavalry and founded the Mughal Empire, 73 years after Constantinople.' },
      { term: 'Kanuni', def: '\u201cThe lawgiver\u201d \u2014 Suleiman the Magnificent\u2019s epithet for the legal settlement of his 46-year reign, 1520\u20131566.' },
    ] },
    { kind: 'formula', name: 'The CE gap law', latex: 'gap = later - earlier', note: 'e.g. 1520 \u2212 1453 = 67: from the conquest of Constantinople to Suleiman\u2019s accession' },
    { kind: 'formula', name: 'The reign-span law', latex: 'span = reign end - reign start', note: 'Suleiman: 1566 \u2212 1520 = 46; Akbar: 1605 \u2212 1556 = 49' },
    { kind: 'formula', name: 'The Safavid span', latex: '1736 - 1501 = 235', note: 'the whole Safavid state, from the Tabriz declaration to the dynasty\u2019s end' },
    { kind: 'formula', name: 'The Taj build', latex: '1653 - 1632 = 21', note: 'years under Shah Jahan for Mumtaz Mahal; begun 27 years after Akbar died' },
    { kind: 'formula', name: 'The siege-day count', latex: '(30 - 6) + 29 = 53', note: '6 April to 29 May 1453, counted exclusive of the start day' },
    { kind: 'quiz', title: 'Self-check quiz', items: [
      { q: 'The siege that ended Byzantine Rome \u2014 53 days against walls a thousand years old \u2014 ended on 29 May of which year?', options: ['1521, the year Belgrade fell', '1453, the year Constantinople fell', '1514, the year of Chaldiran', '1526, the year of Panipat'], answer: 1, explain: '1453 is the pinned date: the 53-day siege ran from 6 April to 29 May 1453 \u2014 (30 \u2212 6) + 29 \u2014 and Mehmed II, aged 21, took the city. Option (a) belongs to Selim I\u2019s Balkan campaigns, not to the Constantinople siege; option (c) 1514 is Chaldiran, where the Ottomans beat the Safavids in the field; option (d) 1526 is Panipat, Babur\u2019s founding proof, 73 years after the walls fell.' },
      { q: 'On 23 August 1514, Selim I\u2019s cannon and Janissaries decisively beat Shah Ismail I\u2019s cavalry charge. Where was the battle fought?', options: ['Chaldiran', 'Panipat', 'the Golden Horn', 'Tabriz'], answer: 0, explain: 'Chaldiran, fought on 23 August 1514, is the battle where field artillery and matchlocks beat a cavalry charge \u2014 only 13 years after Ismail declared himself Shah at Tabriz in 1501. Panipat is Babur\u2019s battle of 21 April 1526; the Golden Horn is the waterway the Ottoman fleet entered overland in 1453, not a battle; Tabriz is the Safavid capital, not the battle site.' },
      { q: 'Babur, with matchlockmen and field artillery against Ibrahim Khan Lodi\u2019s larger cavalry, won his founding battle on 21 April 1526 \u2014 the First Battle of \u2026', options: ['Talikota', 'Khanwa', 'Plassey', 'Panipat'], answer: 3, explain: 'The First Battle of Panipat, 21 April 1526, is the Mughal founding proof \u2014 73 years after Constantinople. Talikota (1565) is the battle that broke the Vijayanagara kingdom; Khanwa (1527) was Babur\u2019s follow-up victory a year after the founding; Plassey (1757) belongs to the British conquest two centuries later. Only Panipat is the 1526 matchlock-and-artillery proof against Ibrahim Khan Lodi.' },
      { q: 'Akbar\u2019s ranked nobility \u2014 a numbered rank fixing the troops owed and the salary, integrating a multiethnic elite \u2014 was the \u2026 system.', options: ['devshirme', 'janissary', 'mansabdari', 'palace-school'], answer: 2, explain: 'Mansabdari is Akbar\u2019s ranked nobility: the mansab fixed the troops a holder owed and his pay, in cash or through a jagir. Devshirme is the Ottoman levy of Balkan Christian boys; a janissary is one soldier of the Ottoman infantry those levies staffed; the palace school is the devshirme pipeline\u2019s training stage, not a Mughal institution. The multiethnic ranked elite is mansabdari alone.' },
      { q: 'The tenth sultan, called Kanuni \u2014 the lawgiver \u2014 who reigned 46 years from 1520, was \u2026', options: ['Mehmed II', 'Suleiman the Magnificent', 'Selim I', 'Shah Jahan'], answer: 1, explain: 'Suleiman the Magnificent reigned 1520\u20131566, a span of 46 years, and his epithet Kanuni records the legal settlement of his reign. Mehmed II took Constantinople in 1453 at 21; Selim I won Chaldiran in 1514 and died in 1520, the year Suleiman acceded; Shah Jahan built the Taj Mahal in 1632\u20131653 and was a Mughal, not a sultan. Only Suleiman matches tenth sultan, lawgiver and the 46-year span.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Put the three founding proofs in order and name the throne each began: 1453, 1501, 1526.', solution: [
          'Sol. Sort the three CE years by size: 1453, then 1501, then 1526.',
          'Now attach each proof to its throne: 1453 is the Ottoman conquest of Constantinople.',
          'Then 1501 is the Safavid declaration at Tabriz, and 1526 is Babur\u2019s Panipat.',
          'So the ordering is 1453 < 1501 < 1526 \u2014 Ottomans first, Safavids second, Mughals third.',
          'Hence all three thrones were founded inside a 73-year window, since 1526 \u2212 1453 = 73.',
        ], answer: '1453 < 1501 < 1526 \u2014 Ottoman Constantinople, Safavid Tabriz, Mughal Panipat' },
        { q: 'At Panipat on 21 April 1526, which commander had the larger cavalry, and which weapons decided the day?', solution: [
          'Sol. Read the pinned matchup: Babur with matchlockmen and field artillery faced Ibrahim Khan Lodi.',
          'Now the sizes: Lodi\u2019s force was the larger cavalry army; Babur\u2019s was smaller.',
          'Then the weapons: matchlock volleys and field artillery fired from a wagon-anchored line.',
          'So numbers lost to positioned gunpowder \u2014 the larger cavalry broke against volleys and shot.',
          'Hence Babur won the First Battle of Panipat with matchlocks and artillery, founding the Mughal Empire.',
        ], answer: 'Ibrahim Khan Lodi had the larger cavalry; Babur\u2019s matchlocks and field artillery won' },
        { q: 'Name the two exits of the devshirme pipeline, and say which corps the levy staffed at its 15th\u201316th-century peak.', solution: [
          'Sol. The pipeline runs levy, conversion and training, palace school, then two exits.',
          'Now the exits: the Janissary corps for the sword, the imperial administration for the ledger.',
          'Then the corps: the Janissaries were the Ottoman standing infantry of the gunpowder army.',
          'So the devshirme was the staffing system of the Janissary corps \u2014 and of the civil elite.',
          'Hence sword and ledger both drew on one levy, peaking in the 15th and 16th centuries.',
        ], answer: 'the Janissary corps and the imperial administration; the levy staffed the Janissaries' },
      ] },
      { level: 'L2', questions: [
        { q: 'The Constantinople siege ran from 6 April to 29 May 1453. Show that it lasted 53 days, and state the counting rule you used.', solution: [
          'Sol. Split the span at the month boundary: April 6 to April 30, then May 1 to May 29.',
          'Now April\u2019s share, not counting the start day: 30 \u2212 6 = 24 days.',
          'Then May\u2019s share: 29 days, from the 1st to the 29th.',
          'So the total is 24 + 29 = 53 days of siege.',
          'Hence the rule: count exclusive of the start day \u2014 (30 \u2212 6) + 29 = 53, from 6 April to the fall on 29 May 1453.',
        ], answer: '(30 \u2212 6) + 29 = 53 days, counted exclusive of the start day', figures: [
          { caption: 'The siege-day working for the solution: April\u2019s 24 days plus May\u2019s 29 make the 53-day siege of 6 April to 29 May 1453.', svg: wh3AF5() },
        ] },
        { q: 'Mehmed II was 21 at the fall of Constantinople in 1453. In what year was he born? Work back from the pinned age and check the arithmetic forward.', solution: [
          'Sol. Work backwards from the age at the conquest: 21 years old in 1453.',
          'Now subtract: 1453 \u2212 21 = 1432, the birth year.',
          'Then check forward: 1432 + 21 = 1453 \u2014 consistent with the pinned age.',
          'So a boy born in 1432 was 21 in the year the thousand-year walls fell.',
          'Hence Mehmed II was born in 1453 \u2212 21 = 1432: a 21-year-old conqueror of Byzantine Rome.',
        ], answer: '1453 \u2212 21 = 1432' },
        { q: 'From Ismail\u2019s declaration at Tabriz in 1501 to Chaldiran on 23 August 1514: how many years separated the Safavid founding from its hardest test?', solution: [
          'Sol. Both dates are CE, so plain subtraction applies: 1514 \u2212 1501.',
          'Now the arithmetic: 1514 \u2212 1501 = 13 years.',
          'Then read the number: the youngest of the three empires met the gunpowder test first.',
          'So the Safavids faced Ottoman cannon only 13 years into their state\u2019s life \u2014 and lost the field battle.',
          'Hence the gap is 13 years: founded at Tabriz in 1501, tested and beaten at Chaldiran on 23 August 1514.',
        ], answer: '1514 \u2212 1501 = 13 years' },
      ] },
      { level: 'L3', questions: [
        { q: 'Suleiman reigned 1520\u20131566. Compute his reign-span, and compute how many years separate his accession from the conquest of Constantinople.', solution: [
          'Sol. Two spans, two subtractions \u2014 both plain CE arithmetic.',
          'Now the reign-span law: 1566 \u2212 1520 = 46 years on the throne.',
          'Then the perspective gap: 1520 \u2212 1453 = 67 years from the fall of Constantinople to Suleiman\u2019s accession.',
          'So the tenth sultan mounted the throne 67 years after Mehmed II\u2019s proof and held power 46 of them.',
          'Hence the reign-span is 46 years and the conquest-to-accession gap is 67 years.',
        ], answer: '1566 \u2212 1520 = 46 years; 1520 \u2212 1453 = 67 years' },
        { q: 'How many years separate Constantinople (1453) from Panipat (1526)? And Panipat (1526) from Akbar\u2019s accession (1556)?', solution: [
          'Sol. Each gap is later minus earlier, straight off the three-thrones timeline.',
          'Now the first gap: 1526 \u2212 1453 = 73 years, first proof to third proof.',
          'Then the second: 1556 \u2212 1526 = 30 years, founding battle to the great organiser.',
          'So all three founding proofs fit inside 73 years, and Akbar follows Panipat by a clean 30.',
          'Hence 73 years and 30 years \u2014 the timeline\u2019s two load-bearing gaps.',
        ], answer: '1526 \u2212 1453 = 73 years; 1556 \u2212 1526 = 30 years', figures: [
          { caption: 'The three-thrones gaps for the solution: 67, 73 and 30 years above the axis, 13, 49 and 27 below it.', svg: wh3AF2() },
        ] },
        { q: 'The Taj Mahal was built 1632\u20131653 for Mumtaz Mahal. Compute the build time, and how many years after Akbar\u2019s death (1605) the work began.', solution: [
          'Sol. Two spans inside the Mughal century, both plain subtraction.',
          'Now the build: 1653 \u2212 1632 = 21 years of construction.',
          'Then the distance from Akbar: 1632 \u2212 1605 = 27 years between the great organiser\u2019s death and the first Taj stone.',
          'So the empire that computed ranks and audits under Akbar spent 21 funded years on a marble ledger of love.',
          'Hence the Taj took 21 years (1632\u20131653) and began 27 years after Akbar died.',
        ], answer: '1653 \u2212 1632 = 21 years; 1632 \u2212 1605 = 27 years' },
      ] },
      { level: 'L4', questions: [
        { q: 'Classify each battle by who won and why: Chaldiran (23 August 1514) and Panipat (21 April 1526). Which proves that field artillery beats cavalry, and which proves that a gunpowder army beats a larger one?', solution: [
          'Sol. Apply the classification test: who brought the guns, and who brought the numbers?',
          'Now Chaldiran: Selim I\u2019s cannon and Janissaries beat Shah Ismail I\u2019s cavalry charge \u2014 field artillery plus matchlocks beat cavalry.',
          'Then Panipat: Babur\u2019s smaller matchlock-and-artillery army beat Ibrahim Khan Lodi\u2019s larger cavalry.',
          'So Chaldiran proves guns beat cavalry, and Panipat proves a gunpowder army beats a larger one \u2014 numbers yielded to position and range.',
          'Hence both battles are gunpowder proofs: range and volley-fire beat the older way of war in each case.',
        ], answer: 'Chaldiran: artillery beats cavalry; Panipat: a gunpowder army beats a larger cavalry army' },
        { q: 'Chaldiran was a Safavid defeat, yet the Safavid Empire spans 1501\u20131736 = 235 years. What does the span tell you about what a single lost battle does \u2014 and does not \u2014 decide?', solution: [
          'Sol. Read the span first: 1736 \u2212 1501 = 235 years of Safavid state.',
          'Now place the defeat: Chaldiran fell on 23 August 1514, only 13 years into those 235.',
          'Then reason: a lost battle checked expansion; it did not dissolve taxation, capital or dynasty.',
          'So the empire survived Chaldiran for the remaining 235 \u2212 13 = 222 years of its span.',
          'Hence a single battle decides a border, not a state: the Safavids outlived Chaldiran by 222 years \u2014 235 years in all.',
        ], answer: 'the 235-year span (1501\u20131736) shows Chaldiran checked, but did not end, the Safavid state \u2014 222 years followed the defeat' },
        { q: 'Classify devshirme and mansabdari as staffing systems: which levied boys from conquered peoples, and which ranked an existing multiethnic elite? Which system carries a pinned two-century peak?', solution: [
          'Sol. Apply the source test: where did each system\u2019s people come from?',
          'Now devshirme: the Ottoman levy of Balkan Christian boys into palace service \u2014 outsiders, levied.',
          'Then mansabdari: Akbar\u2019s ranked nobility integrating a multiethnic elite \u2014 insiders, ranked.',
          'So devshirme fed the Janissary corps and the administration, peaking in the 15th\u201316th centuries; mansabdari organized nobles already at court.',
          'Hence devshirme is the levy and mansabdari the ranking \u2014 and only the levy carries the pinned two-century peak.',
        ], answer: 'devshirme levied Balkan boys (15th\u201316th-century peak); mansabdari ranked the multiethnic elite' },
      ] },
      { level: 'L5', questions: [
        { q: 'Compare lifespans: the Safavid Empire spans 1501\u20131736 = 235 years, while Akbar\u2019s reign was 49 years (1556\u20131605) and the Taj\u2019s build took 21 (1632\u20131653). Show that the Safavid span exceeds the two Mughal measures combined, and by how much.', solution: [
          'Sol. Sum the Mughal pair before comparing: 49 + 21 = 70 years.',
          'Now compare spans: 235 \u2212 70 = 165.',
          'Then check the parts: Akbar\u2019s 49 measures a reign and the Taj\u2019s 21 a monument; 235 measures a whole state.',
          'So the Safavid state outlasted reign-plus-monument together by 165 years.',
          'Hence 235 > 70: the Safavid span exceeds the Akbar-plus-Taj pair by 235 \u2212 70 = 165 years.',
        ], answer: '235 \u2212 (49 + 21) = 165 years', figures: [
          { caption: 'The span bars for the solution: the Safavid 235 against Akbar\u2019s 49 and the Taj\u2019s 21 \u2014 the pair sums to 70, leaving 165.', svg: wh3AF6() },
        ] },
        { q: 'Both devshirme and mansabdari staffed empires without inherited feudal offices. Compare how each bound its people to the ruler, and give one pinned fact for each system.', solution: [
          'Sol. State the shared problem first: an elite loyal to the center, not to birth or tribe.',
          'Now devshirme\u2019s binding: boys levied from Balkan villages, converted and trained in palace service \u2014 careers owed entirely to the sultan.',
          'Then mansabdari\u2019s binding: rank, troops owed and salary held at the emperor\u2019s pleasure \u2014 Akbar\u2019s table integrated a multiethnic elite.',
          'So the levy creates dependence from childhood; the ranking creates dependence through pay and review.',
          'Hence the pinned facts: devshirme peaked in the 15th\u201316th centuries staffing the Janissaries; Akbar reigned 1556\u20131605 = 49 years while organizing mansabdari.',
        ], answer: 'devshirme bound levied boys to the sultan (peak 15th\u201316th centuries, Janissaries); mansabdari bound nobles by rank and salary (Akbar, 1556\u20131605)' },
      ] },
      { level: 'L6', questions: [
        { q: 'Build the full gap chain of the gunpowder century: compute 1501 \u2212 1453, 1514 \u2212 1501, 1520 \u2212 1453, 1526 \u2212 1453, 1556 \u2212 1526, 1605 \u2212 1556, 1632 \u2212 1605 and 1653 \u2212 1632, and state what the ordering 1453 < 1501 < 1526 guarantees about the chain.', solution: [
          'Sol. Run the gap law left to right through the pinned years.',
          'Now the early gaps: 1501 \u2212 1453 = 48; 1514 \u2212 1501 = 13; 1520 \u2212 1453 = 67; 1526 \u2212 1453 = 73.',
          'Then the Mughal leg: 1556 \u2212 1526 = 30; 1605 \u2212 1556 = 49; 1632 \u2212 1605 = 27; 1653 \u2212 1632 = 21.',
          'So every gap derives from pinned years, and the ordering 1453 < 1501 < 1526 holds throughout \u2014 no negative gaps anywhere.',
          'Hence the chain reads 48, 13, 67, 73, 30, 49, 27, 21: one long century in which gunpowder founded three thrones and ornamented their apexes.',
        ], answer: '48, 13, 67, 73, 30, 49, 27, 21, with 1453 < 1501 < 1526 throughout' },
      ] },
    ] },
  ],
}

/* ================================================================== */
/* lesson 3.2 — from docs/research/wh-ch03-wip/part-wh302.ts            */
/* ================================================================== */
const c32 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f32 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const wh3BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const wh3BTxt = (x: number, y: number, s: string, size = 13, color = c32.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${f32}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const wh3BLine = (x1: number, y1: number, x2: number, y2: number, color = c32.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const wh3BBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const wh3BDot = (x: number, y: number, color = c32.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const wh3BArrow = (x1: number, y1: number, x2: number, y2: number, color = c32.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}

/* wh3B figure functions — body figures F1..F4, solution figures F5..F7 */

const wh3BF1 = (): string => {
  const fx = (yr: number): number => 60 + ((yr - 1340) / 590) * 540
  const b: string[] = []
  b.push(wh3BTxt(127, 22, 'Forbidden City built 1406–1420', 12, c32.ink))
  b.push(wh3BTxt(127, 38, '14 years of building', 11, c32.tealInk))
  b.push(wh3BLine(127, 44, 114, 92, c32.tealInk, 1.4))
  b.push(wh3BTxt(338, 22, 'April 1644 pivot', 12, c32.red))
  b.push(wh3BTxt(338, 52, 'Li Zicheng takes Beijing; the Qing claim the Mandate', 11, c32.red))
  b.push(wh3BLine(338, 58, 338, 92, c32.red, 1.6))
  b.push(wh3BBox(fx(1368), 96, fx(1644) - fx(1368), 30, c32.teal, c32.tealInk, 6))
  b.push(wh3BTxt((fx(1368) + fx(1644)) / 2, 115, 'MING 1368–1644', 12, c32.white))
  b.push(wh3BBox(fx(1644), 96, fx(1912) - fx(1644), 30, c32.green, c32.ink, 6))
  b.push(wh3BTxt((fx(1644) + fx(1912)) / 2, 115, 'QING 1644–1912', 12, c32.white))
  b.push(wh3BLine(60, 134, 600, 134, c32.ink, 1.8))
  for (const yr of [1368, 1644, 1912]) {
    b.push(wh3BLine(fx(yr), 134, fx(yr), 140, c32.ink, 1.6))
    b.push(wh3BTxt(fx(yr), 152, String(yr), 11.5, c32.ink))
  }
  b.push(wh3BBox(fx(1405), 158, fx(1433) - fx(1405), 18, c32.amber, c32.orange, 5))
  b.push(wh3BLine(fx(1433) + 2, 167, fx(1433) + 9, 167, c32.orange, 1.4))
  b.push(wh3BTxt(fx(1405) + 36, 171, 'Zheng He’s seven voyages 1405–1433 = 28 years', 11.5, c32.orange, 'start'))
  b.push(wh3BLine(fx(1420), 182, fx(1420), 196, c32.mid, 1.4))
  b.push(wh3BLine(fx(1644), 182, fx(1644), 196, c32.mid, 1.4))
  b.push(wh3BLine(fx(1420), 196, fx(1644), 196, c32.mid, 1.6))
  b.push(wh3BTxt((fx(1420) + fx(1644)) / 2, 210, 'Ming seat 1420–1644 = 224 years', 12, c32.mid))
  b.push(wh3BLine(fx(1368), 228, fx(1644), 228, c32.ink, 1.6))
  b.push(wh3BDot(fx(1368), 228, c32.ink, 3)); b.push(wh3BDot(fx(1644), 228, c32.ink, 3))
  b.push(wh3BTxt((fx(1368) + fx(1644)) / 2, 222, 'Ming = 276 years', 12, c32.ink))
  b.push(wh3BLine(fx(1644), 228, fx(1912), 228, c32.ink, 1.6))
  b.push(wh3BDot(fx(1912), 228, c32.ink, 3))
  b.push(wh3BTxt((fx(1644) + fx(1912)) / 2, 222, 'Qing = 268 years', 12, c32.ink))
  b.push(wh3BLine(fx(1368), 252, fx(1912), 252, c32.amber, 1.6))
  b.push(wh3BDot(fx(1368), 252, c32.amber, 3)); b.push(wh3BDot(fx(1912), 252, c32.amber, 3))
  b.push(wh3BTxt((fx(1368) + fx(1912)) / 2, 246, 'Ming + Qing = 276 + 268 = 544 years', 12, c32.amber))
  return wh3BSvg(640, 264, 'mingqing-timeline: the Ming 1368 to 1644 and the Qing 1644 to 1912, with the 1644 pivot, the seven voyages band and 276 plus 268 equals 544 years', b)
}

const wh3BF2 = (): string => {
  const b: string[] = []
  b.push(`<rect x="20" y="20" width="600" height="260" rx="10" fill="${c32.paper}" stroke="${c32.faint}" stroke-width="2"/>`)
  b.push(`<polyline points="120,74 150,120 230,150 300,110 380,150 470,120 560,88" fill="none" stroke="${c32.teal}" stroke-width="1.8"/>`)
  b.push(wh3BLine(540, 78, 160, 64, c32.mid, 2, '6 5'))
  b.push(wh3BDot(160, 64, c32.mid, 3.5))
  b.push(wh3BTxt(350, 52, 'the homeward legs', 11, c32.mid))
  b.push(wh3BBox(40, 30, 150, 34, c32.panel, c32.ink, 6))
  b.push(wh3BTxt(115, 51, 'Beijing — the court', 12, c32.ink))
  b.push(wh3BDot(120, 74, c32.ink, 5))
  b.push(wh3BTxt(30, 90, 'the yards, 1403 to 1405', 11, c32.ink, 'start'))
  b.push(wh3BDot(230, 150, c32.amber, 5))
  b.push(wh3BTxt(230, 172, 'Southeast Asia', 11, c32.ink))
  b.push(wh3BDot(300, 110, c32.amber, 5))
  b.push(wh3BTxt(300, 100, 'Calicut, India', 11, c32.ink))
  b.push(wh3BDot(380, 150, c32.amber, 5))
  b.push(wh3BTxt(380, 172, 'Hormuz, Arabia', 11, c32.ink))
  b.push(wh3BDot(470, 120, c32.amber, 5))
  b.push(wh3BTxt(470, 140, 'the African coast', 11, c32.ink))
  b.push(wh3BDot(560, 88, c32.amber, 5))
  b.push(wh3BBox(440, 26, 180, 40, c32.panel, c32.amber, 6))
  b.push(wh3BTxt(530, 44, 'first sailing 1405', 12, c32.amber))
  b.push(wh3BTxt(530, 58, 'last return 1433', 11.5, c32.amber))
  b.push(wh3BTxt(30, 302, 'ordered 1403 → first sailing 1405 = 2 years to fit out', 11.5, c32.ink, 'start'))
  b.push(wh3BTxt(610, 302, 'seven voyages = 28 years', 11.5, c32.amber, 'end'))
  return wh3BSvg(640, 314, 'treasure voyage route: from the yards to Southeast Asia, India, Arabia and the African coast, with the order in 1403 and seven voyages over 28 years', b)
}

const wh3BF3 = (): string => {
  const b: string[] = []
  b.push(`<circle cx="320" cy="158" r="150" fill="none" stroke="${c32.mid}" stroke-width="1.4" stroke-dasharray="5 6"/>`)
  b.push(`<circle cx="320" cy="158" r="64" fill="${c32.panel}" stroke="${c32.ink}" stroke-width="2"/>`)
  b.push(wh3BTxt(320, 150, 'The emperor', 13.5, c32.ink))
  b.push(wh3BTxt(320, 172, 'of the order', 11, c32.tealInk))
  b.push(wh3BArrow(180, 92, 268, 124, c32.amber, 1.8))
  b.push(wh3BTxt(196, 98, 'tribute in', 11, c32.amber, 'start'))
  b.push(wh3BArrow(180, 228, 268, 192, c32.tealInk, 1.8))
  b.push(wh3BTxt(250, 246, 'kowtow in', 11, c32.tealInk, 'start'))
  b.push(wh3BArrow(372, 124, 452, 92, c32.green, 1.8))
  b.push(wh3BTxt(398, 80, 'titles out', 11, c32.green, 'end'))
  b.push(wh3BArrow(372, 196, 452, 228, c32.orange, 1.8))
  b.push(wh3BTxt(459.9, 234.8, 'gifts out', 11, c32.orange, 'start'))
  b.push(wh3BBox(70, 40, 168, 46, c32.paper, c32.tealInk))
  b.push(wh3BTxt(154, 58, 'Envoy missions arrive', 12, c32.ink))
  b.push(wh3BTxt(154, 76, 'by land and by sea', 11, c32.tealInk))
  b.push(wh3BBox(402, 40, 168, 46, c32.paper, c32.green))
  b.push(wh3BTxt(486, 58, 'Enfeoffment conferred', 12, c32.ink))
  b.push(wh3BTxt(494, 76, 'rank from the throne', 11, c32.green))
  b.push(wh3BBox(70, 240, 168, 46, c32.paper, c32.ink))
  b.push(wh3BTxt(146, 258, 'The rites performed', 12, c32.ink))
  b.push(wh3BTxt(154, 276, 'kowtow at the capital', 11, c32.tealInk))
  b.push(wh3BBox(402, 240, 168, 46, c32.paper, c32.orange))
  b.push(wh3BTxt(486, 258, 'Gifts flow out', 12, c32.ink))
  b.push(wh3BTxt(486, 276, 'silk, coin, porcelain', 11, c32.orange))
  b.push(wh3BTxt(320, 322, 'A hierarchy priced in ritual: what circulates is legitimacy and honour,', 11.5, c32.amber))
  b.push(wh3BTxt(320, 338, 'settled by the rites — an order around the emperor, not a market.', 11.5, c32.amber))
  return wh3BSvg(640, 350, 'tribute-ring: the tribute system drawn as a ring around the emperor with tribute in, kowtow in, titles out and gifts out', b)
}

const wh3BF4 = (): string => {
  const b: string[] = []
  b.push(wh3BBox(30, 28, 190, 110, c32.panel, c32.amber))
  b.push(wh3BTxt(125, 50, 'The bagu wen skeleton', 12.5, c32.amber))
  b.push(wh3BTxt(125, 72, '1 break open · 2 carry on', 11, c32.ink))
  b.push(wh3BTxt(125, 88, '3 open discourse · 4 enter', 11, c32.ink))
  b.push(wh3BTxt(125, 104, '5–8 the four paired legs', 11, c32.ink))
  b.push(wh3BTxt(125, 122, 'near 700 characters', 11, c32.tealInk))
  b.push(wh3BLine(220, 88, 340, 150, c32.tealInk, 1.4, '5 5'))
  b.push(wh3BBox(30, 246, 150, 44, c32.paper, c32.ink))
  b.push(wh3BTxt(105, 264, 'County — shengyuan', 12, c32.ink))
  b.push(wh3BTxt(105, 282, 'the first gate', 11, c32.ink))
  b.push(wh3BArrow(182, 252, 202, 234, c32.ink, 2))
  b.push(wh3BBox(185, 188, 150, 44, c32.paper, c32.tealInk))
  b.push(wh3BTxt(260, 206, 'Province — juren', 12, c32.ink))
  b.push(wh3BTxt(260, 224, 'the provincial pass', 11, c32.tealInk))
  b.push(wh3BArrow(335, 194, 358, 172, c32.tealInk, 2))
  b.push(wh3BBox(340, 130, 150, 44, c32.paper, c32.mid))
  b.push(wh3BTxt(415, 148, 'Capital — gongshi', 12, c32.ink))
  b.push(wh3BTxt(415, 166, 'the capital pass', 11, c32.mid))
  b.push(wh3BArrow(492, 148, 505, 118, c32.mid, 2))
  b.push(wh3BBox(476, 72, 150, 44, c32.panel, c32.amber))
  b.push(wh3BTxt(551, 90, 'Palace — jinshi', 12, c32.amber))
  b.push(wh3BTxt(551, 108, 'the emperor’s list', 11, c32.amber))
  b.push(wh3BTxt(620, 50, 'the palace gate crowns the ladder', 11.5, c32.tealInk, 'end'))
  b.push(wh3BTxt(320, 312, 'One ladder, one canon: Confucian orthodoxy decided who could serve the state.', 12, c32.amber))
  return wh3BSvg(640, 324, 'exam-ladder: the four gates from county to palace with the bagu wen skeleton inset, its eight sections near 700 characters', b)
}

const wh3BF5 = (): string => {
  const b: string[] = []
  b.push(wh3BTxt(100, 100, '+', 14, c32.ink))
  b.push(wh3BBox(118, 52, 254, 36, c32.teal, c32.tealInk, 6))
  b.push(wh3BTxt(245, 74, 'Ming 1368–1644', 12.5, c32.white))
  b.push(wh3BTxt(380, 74, '276 years', 12.5, c32.ink, 'start'))
  b.push(wh3BBox(118, 104, 246.6, 36, c32.green, c32.ink, 6))
  b.push(wh3BTxt(241, 126, 'Qing 1644–1912', 12.5, c32.white))
  b.push(wh3BTxt(372, 126, '268 years', 12.5, c32.ink, 'start'))
  b.push(wh3BTxt(100, 182, '=', 14, c32.ink))
  b.push(wh3BBox(118, 158, 500.5, 36, c32.panel, c32.amber, 6))
  b.push(wh3BTxt(368, 180, 'Ming + Qing together = 544 years', 12.5, c32.ink))
  b.push(wh3BTxt(320, 222, 'true to scale: 268 sits beside 276, and 544 crowns both', 12, c32.amber))
  return wh3BSvg(640, 236, 'dynasty span chart drawn true to scale: the Ming bar of 276 years, the Qing bar of 268 years, and the combined 544 year bar', b)
}

const wh3BF6 = (): string => {
  const fx = (yr: number): number => 70 + (yr - 1400) * 11.8
  const b: string[] = []
  b.push(wh3BLine(60, 150, 590, 150, c32.ink, 1.8))
  for (const yr of [1400, 1405, 1410, 1420, 1430, 1433]) {
    const hot = yr === 1405 || yr === 1433
    b.push(wh3BLine(fx(yr), 150, fx(yr), 156, hot ? c32.amber : c32.ink, 1.4))
    b.push(wh3BTxt(fx(yr), 172, String(yr), hot ? 12.5 : 11.5, hot ? c32.amber : c32.ink))
  }
  b.push(wh3BDot(129, 110, c32.amber, 4)); b.push(wh3BDot(fx(1433), 110, c32.amber, 4))
  b.push(wh3BLine(129, 110, fx(1433), 110, c32.amber, 2))
  b.push(wh3BTxt(294, 96, 'seven voyages: 1405 → 1433 = 28 years', 12, c32.amber))
  b.push(wh3BLine(fx(1403), 60, fx(1403), 150, c32.ink, 1.4, '4 4'))
  b.push(wh3BDot(fx(1403), 150, c32.ink, 5))
  b.push(wh3BTxt(fx(1403), 48, 'fleet ordered 1403', 11, c32.ink))
  b.push(wh3BArrow(fx(1403), 122, fx(1405), 122, c32.orange, 2))
  b.push(wh3BTxt(135, 138, '2 years to fit out', 11, c32.orange, 'start'))
  b.push(wh3BBox(fx(1402), 190, fx(1424) - fx(1402), 16, c32.faint, c32.tealInk, 4))
  b.push(wh3BTxt(360, 202, 'six of the seven under Yongle 1402–1424', 11, c32.tealInk, 'start'))
  return wh3BSvg(640, 222, 'voyage window drawn to scale: the order in 1403, two years to fit out, then seven voyages from 1405 to 1433, six of them under Yongle', b)
}

const wh3BF7 = (): string => {
  const b: string[] = []
  b.push(wh3BLine(60, 230, 580, 230, c32.ink, 1.8))
  b.push(wh3BBox(120, 218.1, 90, 11.9, c32.amber, c32.orange, 4))
  b.push(wh3BTxt(165, 194, 'build', 11.5, c32.ink))
  b.push(wh3BTxt(165, 210, '14 years', 12.5, c32.orange))
  b.push(wh3BTxt(165, 252, '1406–1420', 11.5, c32.ink))
  b.push(wh3BBox(300, 39.6, 90, 190.4, c32.teal, c32.tealInk, 4))
  b.push(wh3BTxt(345, 60, '224 years', 12.5, c32.white))
  b.push(wh3BTxt(345, 80, 'Ming seat', 11.5, c32.white))
  b.push(wh3BTxt(345, 252, '1420–1644', 11.5, c32.ink))
  b.push(wh3BTxt(452, 118, '224 = 16 × 14', 12.5, c32.amber, 'start'))
  b.push(wh3BTxt(452, 138, 'the city served as seat', 11, c32.ink, 'start'))
  b.push(wh3BTxt(452, 156, 'sixteen times longer', 11, c32.ink, 'start'))
  b.push(wh3BTxt(452, 174, 'than its building', 11, c32.ink, 'start'))
  b.push(wh3BDot(120, 230, c32.ink, 4)); b.push(wh3BDot(300, 230, c32.ink, 4))
  b.push(wh3BTxt(320, 274, '14 to build; 224 to seat; 24 emperors in all.', 12, c32.amber))
  return wh3BSvg(640, 286, 'Forbidden City seat panel: a 14 year build bar beside a 224 year Ming seat bar, sixteen times longer, with 24 emperors in all', b)
}

export const lessonWh302: Lesson = {
  id: 'wh-ming-qing-tribute-world',
  number: '3.2',
  title: 'Ming-Qing China and the Tribute World',
  concepts: [
    'the Ming dynasty',
    'the Qing dynasty',
    'the tribute system',
    'Zheng He',
    'the Yongle Emperor',
    'the Forbidden City',
    'the imperial examination',
    'the eight-legged essay',
    'the Mandate of Heaven',
  ],
  objectives: [
    'Narrate the Ming restoration of 1368 and read the dynasty timeline through the April 1644 pivot',
    'Recount Zheng He’s seven voyages (1405–1433 = 28 years) and explain why the court stopped them',
    'Explain the tribute system as a diplomatic order — missions, kowtow, enfeoffment, gifts — not merely a trade scheme',
    'Describe the examination ladder from county to palace and the eight-legged bagu wen form of about 700 characters',
    'Do the CE-span arithmetic of the period: 276, 268, 544, 28, 2, 22, 14 and 224 years',
    'Read the 1644 pivot as a change of dynasty inside a continuing state and social order',
  ],
  prerequisites: ['wh-gunpowder-empires'],
  sources: ['wh-web-mingqing', 'wh-ncert-canon', 'wh-survey-ground'],
  blocks: [
    { kind: 'heading', text: 'The empire that chose order' },
    { kind: 'para', text: 'In the era of the gunpowder empires, while sultans and shahs were carving their realms out of cavalry charges, the largest land empire on earth was restoring itself on the other side of the world. In 1368 a former monk and rebel leader expelled the Mongol Yuan dynasty from China and proclaimed the Ming. The state he founded would run, with one violent interruption, for the next five and a half centuries: the Ming from 1368 to 1644, the Qing from 1644 to 1912. Measure the two spans now, because every page of this lesson leans on them: 1644 − 1368 = 276 years of Ming, and 1912 − 1644 = 268 years of Qing, so the two dynasties together cover 276 + 268 = 544 years — more than half a millennium in which the same capital city, the same written classical language, the same examination ladder and the same ritual vocabulary of rule kept a civilisation-sized state coherent.' },
    { kind: 'para', text: 'The chapter’s question is not how big this state was but what it did with its strength. Around the year 1400 the Ming was, by most measures that mattered — population, tax capacity, administrative depth, naval reach — the most powerful polity on the planet. Its fleets could sail to the African coast; its armies could hold the steppe frontier; its bureaucracy could move grain across a continent. And yet after 1433 the treasure fleets stopped sailing, the state stopped reaching across the ocean, and the strongest power of its age chose to organise its neighbourhood through tribute rather than to conquer it. That choice — order over conquest, ritual priced above soldiers — is the thread of this lesson, and by the end you should be able to argue about it with evidence.' },
    { kind: 'para', text: 'The arithmetic spine of the lesson is a set of small, checkable numbers. The Ming dynasty lasted 1368 to 1644: 276 years. The Qing lasted 1644 to 1912: 268 years. Together they cover 544 years. Inside the Ming’s 276 sits the reign of the Yongle Emperor, 1402 to 1424 — 22 years — which ordered the treasure fleet in 1403 and saw it first sail in 1405, a gap of just 2 years. The voyages ran from 1405 to 1433: 28 years of ocean. The Forbidden City was built from 1406 to 1420 — 14 years — and then served as the Ming seat from 1420 to 1644: 224 years. These numbers are pinned, and the quiz and exercises will make you compute every one of them.' },
    { kind: 'para', text: 'The lesson walks one long argument in five moves. First, the Ming restoration: how a native dynasty rebuilt rule on the Mandate of Heaven and raised a capital whose palace would outlive the dynasty that built it. Second, Zheng He’s treasure fleet: the greatest projection of sea power of its century, and the deliberate decision to bring it home. Third, the tribute world: the diplomatic order the fleet and the frontier served, an order of missions, kowtow, enfeoffment and gifts rather than provinces and garrisons. Fourth, the examination state: the civil-service ladder and the eight-legged essay that reproduced the governing class for five centuries. Fifth, the pivot of 1644, when conquest changed the dynasty but preserved the order — and when 24 emperors of two dynasties ended up ruling from the same halls.' },
    { kind: 'heading', text: 'The Ming restoration' },
    { kind: 'callout', tone: 'definition', title: 'The Mandate of Heaven', text: 'The Mandate of Heaven is the Chinese doctrine of legitimate rule: heaven authorises a virtuous ruler to govern, and withdraws that authorisation when a dynasty misgoverns. It does two jobs at once. It explains success — a founder who wins is by that very fact shown to hold the Mandate — and it licenses replacement, because a dynasty that loses order, or is overcome, has demonstrably lost heaven’s favour. The doctrine made dynastic change thinkable without treating it as mere usurpation: the 1644 transfer from Ming to Qing was argued, by the Qing themselves, as the Mandate passing to a worthier claimant.' },
    { kind: 'para', text: 'The Ming dynasty was founded in 1368 by Zhu Yuanzhang, a man of the poorest origins of any major founder in this period — orphaned, a monastery dependent, a rebel commander — who took the reign title Hongwu, “vast martial power”. What he founded was a restoration: after barely a century of Mongol Yuan rule, the Ming claimed to be restoring native Chinese government, and they did it through institutions rather than slogans. A network of local registers tied every household to its tax and service obligations; land was surveyed; the classics were made the official content of office; and the imperial examination, inherited from earlier dynasties, was rebuilt into the standard road into the civil service. The restoration was conservative in form and radical in capacity: it took the machinery of a universal empire and ran it harder than it had ever been run.' },
    { kind: 'para', text: 'The second founder mattered more to this lesson. Zhu Di, the Prince of Yan, took the throne in 1402 by force — a civil war against his own nephew — and reigned as the Yongle Emperor, “perpetual joy”, from 1402 to 1424: a reign of just 22 years that reshaped the state. Yongle moved the effective capital north to Beijing, close to the steppe frontier he personally campaigned against; he commissioned the treasure fleet in 1403; he rebuilt the Grand Canal to move grain to his new capital; and he ordered a palace. His reign dates are worth memorising because they compress the whole story: 1402 usurpation, 1403 fleet order, 1405 first sailing, 1406 palace begun, 1424 reign ends. Six of the seven treasure voyages sailed under his reign.' },
    { kind: 'para', text: 'The palace was the Forbidden City, built on Beijing’s central axis between 1406 and 1420 — 14 years from foundation to completion, an astonishing pace for the largest palace complex on earth, achieved by mobilising labour and materials on a scale the state alone could command. From 1420 the Ming court sat in its new halls, and it sat there until the dynasty fell: the Ming seat ran 1420 to 1644, which is 224 years — sixteen times the build time, a proportion worth holding onto. Across the Ming and Qing together, the same palace housed 24 emperors. When people call the Forbidden City the political centre of late imperial China, the numbers are the proof: it was not one dynasty’s residence but the continuous seat of two.' },
    { kind: 'para', text: 'Figure 1 lays the whole period out on one axis, and the way to read it is to read it against the numbers. The Ming band (1368–1644) and the Qing band (1644–1912) are drawn true to scale, so you can see at a glance that the two dynasties were nearly equal in length and that the 1644 pivot falls almost exactly at the midpoint of the combined 544 years. Above the axis sit the Yongle-era events: the fleet order of 1403, the Forbidden City build of 1406–1420. Below the axis, the amber block marks the seven voyages compressed into their 28-year window, and the bracket marks the 224-year Ming seat in Beijing. Every number on this figure is one you will compute again in the exercises.' },
    { kind: 'figure', caption: 'The Ming-Qing timeline, true to scale. Ming 1368–1644 = 276 years; Qing 1644–1912 = 268 years; together 544. The April 1644 pivot — Li Zicheng takes Beijing and the Qing claim the Mandate — splits the combined span almost exactly in half. The voyages band (1405–1433 = 28 years) and the Ming seat bracket (1420–1644 = 224 years) show how much of the story clusters inside the first Ming century.', svg: wh3BF1() },
    { kind: 'para', text: 'What the timeline quietly proves is continuity of a particular kind. Dynasties rose and fell; the institutions between them barely moved. The Qing would conquer the Ming in 1644 and then govern with the Ming’s own tools — the same examination, the same boards and ministries, the same tribute protocol, the same palace. That is why this lesson treats the two dynasties as one system with two management changes rather than two separate stories. The 544-year combined span is not just arithmetic; it is the duration of an order, and the order had parts that outlasted every conquest.' },
    { kind: 'para', text: 'One caution before we sail. The restoration was not peaceful in its origins — the Yongle Emperor’s throne came through a civil war — and it was not gentle in its reach: the early Ming campaigned hard on the northern frontier and intervened in Korea and Vietnam. What made the Ming exceptional was not softness but range: the same state could garrison the steppe edge, rebuild a canal, launch a fleet of ocean-going treasure ships, and examine half a million candidates — in the same two decades. Keep that range in mind when you weigh the court’s later choice between sea and land.' },
    { kind: 'heading', text: 'Zheng He’s treasure fleet' },
    { kind: 'para', text: 'In 1403 the Yongle Emperor ordered an ocean fleet built. In 1405 it sailed — a gap of just 2 years between order and first departure, which tells you what the Ming state could do when it decided to. Between 1405 and 1433 the fleet made seven voyages: 1433 − 1405 = 28 years of expeditions, six of them under Yongle himself (whose reign, remember, lasted only 22 years — the fleet was that reign’s personal instrument). The commander was Zheng He, a Muslim eunuch admiral of the imperial household, and the ships — the great “treasure ships” at the head of scores of support vessels — were the largest ocean-going craft of their day. This was state theatre, state diplomacy and state logistics fused into a single instrument.' },
    { kind: 'para', text: 'The reach of the voyages is the second pinned fact. The fleet called at Southeast Asia, crossed the Indian Ocean to India, reached Arabia, and touched the African coast. Figure 2 sketches the route as a chain of landfalls: out from the yards and ports, down the Southeast Asian coast, across to India and the Persian Gulf mouth, and down to Africa. At each stop the pattern was the same in kind if not in size: announce the emperor, exchange gifts, escort envoys, take on provisions, and bring local rulers into the tribute orbit — sometimes returning with them to Beijing to perform the rites before the throne. The treasure in “treasure fleet” was cargo in both directions: silk, coin and porcelain going out; exotic goods, animals, envoys and prestige coming back.' },
    { kind: 'para', text: 'Note what the fleet did not do. It did not conquer ports, install colonies or garrison the ocean. Where the Portuguese would appear in the same waters a century later and start seizing the choke points, Zheng He’s squadrons fought when they had to — pirates, and one hostile port — but their normal weapon was size: a fleet so large, and gifts so rich, that submission was cheaper than resistance. The voyages were gunpowder-age power projection without conquest, which is exactly why they matter to the chapter’s argument. The strongest navy of its century was used to build an order, not an empire.' },
    { kind: 'figure', caption: 'The treasure voyages as a route. The fleet was ordered in 1403 and first sailed in 1405 — 2 years to fit out — then made seven voyages between 1405 and 1433 = 28 years, reaching Southeast Asia, India, Arabia and the African coast, with homeward legs escorting envoys to the Ming court.', svg: wh3BF2() },
    { kind: 'para', text: 'Then, after 1433, the voyages simply stop. No fleet like it sails again for the rest of the dynasty. The stop was a court decision, not a shipwreck or a defeat, and the standard explanation is the fiscal-military one: the Ming state faced an expensive, permanent land problem on its northern frontier — the steppe — and a bureaucracy that never stopped costing money. Ocean expeditions returned prestige and envoy-goods, but they drained the treasury and the granaries that the frontier armies needed. So the court redirected its strength to the land frontiers and let the ocean instrument lapse. Read the stop as a budget decision about which frontier mattered more, made by a state rich enough to have had a choice at all.' },
    { kind: 'list', marker: 'roman', items: [
      '(i) Ships and yards — the fixed capital: the treasure ships and their escort fleet, built in 2 years to the emperor’s order, needing state docks, timber and permanent shipyards to keep seaworthy.',
      '(ii) Crews and provisions — the running cost: tens of thousands of men at sea per expedition, fed from state granaries, salaried through the military system, timed to the monsoon calendar.',
      '(iii) Tribute cargo and gifts — the political freight: silk, coin and porcelain outbound as imperial gifts; envoy tribute, prestige goods and animals inbound; the whole circuit priced in legitimacy rather than profit.',
    ] },
    { kind: 'example', title: 'Costing a treasure voyage', steps: [
      'Sol. Treat one voyage as a ledger with three columns — what the state pays, what the state carries, what the state receives — and watch where the balance lands.',
      'Now, the pay side: the fleet ordered in 1403 took 2 years to fit out, so the capital cost (ships, yards, refits) came before any sailing; the running cost (crews, grain, guards, interpreters) recurred for all 28 years of the voyaging window.',
      'Then, the cargo side: outbound the ships carried imperial gifts — silk, coin, porcelain — goods produced by the state’s own industries and given away, not sold.',
      'So, the receive side was measured in allegiance, not bullion: rulers sent tribute missions to Beijing, envoys were escorted home, and the emperor’s prestige — the real return — accrued to the throne, not to a merchant class.',
      'Hence the ledger never balanced in money: the voyages were affordable only while a conquering, expansive emperor wanted them, and when the frontier armies’ costs pressed hardest, the stop of 1433 was the arithmetic answer — power redirected to the land.',
    ] },
    { kind: 'para', text: 'Hold the ledger example against the earlier chapter on the gunpowder empires. Those states ran their conquests as profit engines: tribute and land taxes funded the next campaign. The Ming voyages ran in reverse — state wealth was spent to purchase acknowledgment. That inversion is the first full appearance of the theme this chapter keeps returning to: in the tribute world, power is priced in ritual standing, and a state that misunderstands the pricing rule wastes its strength. The court of the 1430s, whatever else it got wrong, understood its own accounting.' },
    { kind: 'heading', text: 'The tribute world' },
    { kind: 'para', text: 'Around the emperor, the Ming and Qing organised their foreign relations as a hierarchy of ritual: the tribute system. Its moving parts are four, and the spec of each is worth fixing in mind. Neighbouring states sent tribute missions — embassies carrying local goods and a letter of submission, timed to the court’s calendar. The envoys performed the rites: the kowtow, the full ceremonial prostration before the throne, which enacted the hierarchy bodily. The emperor granted enfeoffment: a patent of title — a seal, an investiture — that recognised the neighbouring ruler as a king within the Chinese order. And the court returned gifts: silk, coin, coin-equivalents and privilege, deliberately more generous than what arrived, because the exchange was designed to make participation worth the trip. None of these parts was a market transaction; together they were a diplomacy.' },
    { kind: 'para', text: 'This is the point the vocabulary keeps hiding: the tribute system was an order, not a trade scheme. Trade certainly rode along with it — missions carried merchants, and frontier markets hummed — but the trade was embedded in the ritual framework, licensed by it, and subordinated to it. A merchant could not simply sail up and transact; he came as a member of a mission that performed the rites and accepted the hierarchy, or he traded in approved marts under supervision. The system priced the relationship in standing: acknowledgment at the centre was the scarce good, and goods, seals and sailing rights were the medium. Compare that with the contemporary European logic — factor, fort, monopoly — and you can see why the same Indian Ocean that drew Portuguese cannon drew only Chinese ceremony.' },
    { kind: 'para', text: 'Figure 3 draws the system as a ring, and the diagram’s value is the direction of its arrows. Tribute flows in from the northwest quarter and the rites flow in from the southwest: two streams converging on the centre, both of them performances of subordination and standing. Enfeoffment and gifts flow out to the eastern quarters: the emperor’s counter-moves, which convert subordination into obligation and honour. What circulates around the ring is not profit but legitimacy — and because legitimacy is produced only by performance, the system needed the missions to keep coming. The ring is stable exactly as long as every participant finds the centre’s gifts (in both senses) worth the journey.' },
    { kind: 'figure', caption: 'The tribute ring. Envoy missions arrive and perform the kowtow; the emperor returns enfeoffment and gifts. Four flows, one centre: what circulates is legitimacy and honour, priced by ritual — an order centred on the emperor, not a market.', svg: wh3BF3() },
    { kind: 'para', text: 'Read as a whole, the ring explains two things the voyages and the frontier were for. The treasure fleet was the ring extended by sea: Zheng He’s squadrons were mobile tribute ceremonies, conveying distant rulers into an orbit that protocol alone could not reach. The examination state was the ring domesticated: the same orthodoxy that ranked envoys ranked candidates. And the ring had a striking asymmetry at its edge: much of the ocean trade of the period was carried not by the tribute system but around it, by Chinese merchant diasporas settled in Southeast Asian ports, whose commerce flourished precisely because it did not need to perform the rites. The court’s formal order and the merchants’ informal network grew together, one priced in ritual, the other in silver — a tension the Qing would inherit along with everything else.' },
    { kind: 'table', head: ['Element', 'What the envoy or vassal did', 'What the emperor returned'], rows: [
      ['Tribute mission', 'Travelled to the capital on the court’s schedule, bearing local products and a document of submission', 'Reception at court, audiences, provisioning on the road — the stage on which the rest is performed'],
      ['The kowtow', 'Performed the full rites before the throne, bodily enacting the hierarchy between centre and vassal', 'Prestige and standing: acknowledgment as a legitimate ruler within the order'],
      ['Enfeoffment', 'Accepted a patent of investiture — title and seal — from the emperor', 'Recognition that stabilised the vassal’s own legitimacy at home and against rivals'],
      ['Gifts', 'Offered tribute goods as the ritual price of admission', 'Returned gifts deliberately exceeding the tribute’s value: silk, coin, trade privileges, escort'],
    ] },
    { kind: 'para', text: 'The table rewards a second reading, because every row pairs a costly act with a costly counter-act. That symmetry is deliberate: the system worked by making hierarchy profitable to both ends of it. The centre gave away more than it received in goods and received more than it gave in standing; the vassal gave standing and received goods, protection and title. Where the gunpowder empires priced hierarchy in soldiers and tax rolls, the tribute world priced it in performance — and the ledger, unlike the campaign ledger, stayed balanced by design.' },
    { kind: 'heading', text: 'The examination state' },
    { kind: 'para', text: 'Inside China, the order rested on a different ring: the imperial examination system, the keju — the civil-service ladder that selected officials by Confucian learning rather than birth. The ladder had gates, and the names of its passes became the names of degrees. Candidates climbed from the county examinations to the provincial, from the provincial to the capital, and from the capital to the palace examination, where the emperor’s own examiners ranked the top finishers. Each gate thinned the field brutally and each pass carried privilege: exemption from corvée, legal standing, eligibility for office. Figure 4 draws the staircase; the point to notice is that every gate examined the same canon, so the whole ladder was a single filter applied four times.' },
    { kind: 'para', text: 'In the Ming and Qing the ladder’s answer form hardened into the eight-legged essay, the bagu wen: a composition with eight required sections — an opening that breaks open the theme, a continuation, a preliminary discourse, an entry into the topic, and then four paired, parallel argumentative “legs” — held to a format of about 700 characters. The form looks exotic and is best understood as a machine for enforcing orthodoxy: the candidate argued strictly from the Confucian classics, in the voice of the sages, within a structure that left no room for novelty of either form or doctrine. Examiners could compare 700-character performances directly; the state got officials whose minds had been formatted by the same grid for centuries. That was the design, and for most of five centuries the design worked.' },
    { kind: 'para', text: 'The ladder included and excluded with the same stroke. It included, in principle, anyone who could master the canon — a peasant’s son who passed the county gate entered the gentry, and the system was famous for producing a governing class renewed by talent rather than closed by birth. It excluded, in practice, everyone without the years of leisure to memorise the classics: the poor, most women, the manual labouring majority. The result was a scholar-gentry that was open at its entry point and narrow in its culture — an elite unified by a shared textual training so complete that it survived the fall of the dynasty that ran it. When you weigh the system’s costs, weigh both facts: the openness was real, and so was the narrowing.' },
    { kind: 'figure', caption: 'The examination ladder with the bagu wen skeleton inset. Four gates — county, province, capital, palace — all examining one Confucian canon; the Ming-Qing answer form held eight required sections in about 700 characters. One ladder, one canon: the state’s personnel filter and its orthodoxy machine in the same diagram.', svg: wh3BF4() },
    { kind: 'para', text: 'Figure 4 repays one more look because it puts the two halves of the system side by side. The staircase is the ladder of degrees; the inset card is the ladder’s content — the bagu wen’s eight sections, near 700 characters, the grid every paper followed. The system’s genius and its trap were the same fact: such a well-specified filter measures exactly what it specifies. It produced officials superbly trained in the classics and, by the nineteenth century, critics blamed it for a governing class unprepared for a world that had stopped asking classical questions. The examination state built the Qing’s strength and, on some readings, signed its limits — which is why examiners love it and reformers abolish it, in 1905, with a stroke.' },
    { kind: 'derivation', title: 'The CE-span law, worked twice', statement: 'Given any span of years inside the Common Era, the length of the span is end minus start. Apply this to the Ming dynasty and then to the combined Ming-Qing order to generate every headline number of the lesson.', steps: [
      { label: 'One dynasty, one subtraction', explanation: 'The Ming ran from 1368 to 1644, so its length is 1644 − 1368 = 276 years. The Qing ran from 1644 to 1912, so its length is 1912 − 1644 = 268 years. Both spans share the year 1644, the pivot — one dynasty’s last year sits against the other’s first.' },
      { label: 'Combine the spans', explanation: 'Because the Qing begins where the Ming ends, the combined length is the sum: 276 + 268 = 544 years. Check it directly: 1912 − 1368 = 544. The two routes agree, which is the whole discipline of span arithmetic — compute twice, differently.' },
      { label: 'Nest the sub-spans', explanation: 'Every other pinned number is a subtraction inside these spans: the Yongle reign 1424 − 1402 = 22; the voyage window 1433 − 1405 = 28; the order-to-sailing gap 1405 − 1403 = 2; the build 1420 − 1406 = 14; the Ming seat 1644 − 1420 = 224. The timeline of Figure 1 is just this law drawn to scale.' },
    ], result: 'Ming 1644 − 1368 = 276 years; Qing 1912 − 1644 = 268 years; combined 276 + 268 = 544 years; and within them the Yongle-era figures 22, 28, 2, 14 and 224.' },
    { kind: 'heading', text: '1644: the Qing pivot' },
    { kind: 'para', text: 'In April 1644, Li Zicheng’s rebel army took Beijing. The last Ming emperor died as the city fell; the dynasty that had ruled for 276 years ended not by foreign conquest but by internal collapse — rebellion, famine, fiscal exhaustion. Then came the twist the month’s chaos produced: the Manchu Qing, already a organised state on the northeastern frontier, came through the passes, defeated Li Zicheng, and claimed the Mandate of Heaven in the same year. One April in one city, and the throne passed from a native dynasty to a conquest dynasty — which then ruled for 1912 − 1644 = 268 more years, completing the 544-year combined span of Figure 1.' },
    { kind: 'para', text: 'What changed at the pivot was the dynasty: the rulers, their origin, the style of the court, the military system, and — visibly — the dress and hair codes the conquerors imposed. What did not change was nearly everything this lesson has built up. The Qing kept the Forbidden City as the seat, so the palace that had held 224 years of Ming emperors went on housing the throne through the whole Qing span. They kept the examination ladder and the bagu wen, recruiting their scholar-officials from the same canon. They kept the tribute system, receiving missions under the same protocol. The conquest changed the management; the order — the thing the Ming had spent its first century building — continued, and the 24 emperors of the Ming and Qing together, ruling from the same halls, are the countable proof of it.' },
    { kind: 'para', text: 'That is why the pivot is best read as continuity, and the exercise below makes you argue exactly that. The Mandate doctrine did heavy explanatory lifting: a fallen dynasty has lost heaven’s favour, a victor who restores order has gained it, so the same spring’s events could be narrated, without absurdity, as heaven transferring the Mandate from a house that had failed to a house that could still hold the frontier. The doctrine’s flexibility is the point — it is a theory of legitimate change, not of legitimacy frozen — and the Qing, a conquest dynasty, needed precisely that flexibility and used it immediately.' },
    { kind: 'example', title: 'Reading the 1644 pivot as continuity', steps: [
      'Sol. Test the claim “1644 was a rupture” against each component of the late-imperial order, component by component, and score each as changed or continued.',
      'Now, the seat: the Forbidden City, built 1406–1420 and the Ming seat for 224 years (1420–1644), remains the throne’s residence — the Qing do not build a new capital; they inherit one, and 24 emperors across the two dynasties rule from the same halls.',
      'Then, the personnel machine: the examination ladder — county, province, capital, palace — continues, bagu wen form and all, so the scholar-gentry that staffs the state is reproduced across the pivot without interruption.',
      'So, the external order: tribute missions, kowtow, enfeoffment and gifts continue under the same protocol; the ring of Figure 3 simply acquires a new occupant at its centre.',
      'Hence the components of the order outlast the dynasty that built them: 1644 changes the rulers — 276 years of Ming become 268 years of Qing — while the examination state, the tribute world and the palace itself continue, which is why the combined 544-year span reads as one order with two houses.',
    ] },
    { kind: 'para', text: 'Set the pivot beside the other empires of this chapter block and its meaning sharpens. Where the gunpowder empires of the era each eventually broke — on succession, on frontier costs, on the very armies that made them — the Chinese order absorbed its own conquest and carried on for another two hundred and sixty-eight years. The lesson’s answer to the chapter question is now on the table: the strongest state on earth did not need to conquer its neighbourhood because its order made acknowledgment cheaper than conquest, and when it was conquered in turn, it was the order that survived. Ritual, in the end, outlasted gunpowder.' },
    { kind: 'callout', tone: 'insight', title: 'Two ways to price an empire', text: 'Put this lesson beside the gunpowder empires and watch the pricing systems differ. The gunpowder empires priced hierarchy in soldiers: tribute came from the threat of cavalry, revenue came from the land tax rolls of conquered provinces, and legitimacy was argued by conquest itself. The Ming-Qing order priced hierarchy in ritual: the tribute ring made standing the scarce good, the examination made orthodoxy the road to power, and the emperor’s central function was to perform and allocate honour. Both systems were stable for centuries; they failed differently too — the soldier-priced empires shattered when the soldiers stopped being paid, while the ritual-priced order outlived its own conquest. The comparison is the chapter’s deepest idea: an empire’s institutions are its accounting system, and you can read a civilisation’s future off what it chooses to make expensive.' },
    { kind: 'callout', tone: 'exam', title: 'Where this is examined', text: 'AP Unit 3 registers East Asia as the land-based empire of the era that did not fall to guns from outside — expect comparison items that ask why Ming-Qing stability contrasted with the fragmentation of the other land empires, and short-answer items on Zheng He’s voyages as state-sponsored projection. NCERT Themes class-11 carries the Ming-Qing state and the examination system in Theme 7, “Paths to Modernisation” — the examination ladder and the tribute missions are the anchor documents, and the theme invites exactly the continuity argument made in the worked example above. The UPSC GS-I register asks for the salient features of the Ming-Qing order — the tribute system as a diplomatic institution, the keju and the bagu wen, the 1644 transition — typically as 10–15 mark discuss-questions; always anchor an answer with the span arithmetic (276 + 268 = 544) and one structural comparison, ritual-priced versus soldier-priced.' },
    { kind: 'terms', items: [
      { term: 'Ming dynasty', def: 'The native Chinese dynasty of 1368–1644 (276 years) that restored rule after the Yuan, built the Forbidden City and sent the treasure fleet; fell in the April 1644 pivot.' },
      { term: 'Qing dynasty', def: 'The Manchu conquest dynasty of 1644–1912 (268 years) that claimed the Mandate in 1644 and ruled the same order from the same palace to 1912.' },
      { term: 'Mandate of Heaven', def: 'The doctrine that heaven authorises a virtuous ruler and withdraws its authorisation from a failing one — the theory that made dynastic change legitimate.' },
      { term: 'Yongle Emperor', def: 'Ming ruler 1402–1424 (22 years) who took the throne by civil war, moved the capital to Beijing, ordered the fleet in 1403 and the Forbidden City in 1406.' },
      { term: 'Zheng He', def: 'The admiral of the seven treasure voyages (1405–1433 = 28 years), reaching Southeast Asia, India, Arabia and the African coast.' },
      { term: 'Tribute system', def: 'The diplomatic order centred on the emperor: neighbouring states sent missions, performed the rites, and received enfeoffment and gifts — an order, not a trade scheme.' },
      { term: 'Kowtow', def: 'The full ceremonial prostration before the throne performed by envoys and vassals — the bodily enactment of the hierarchy the tribute system priced.' },
      { term: 'Enfeoffment', def: 'The emperor’s grant of title and seal recognising a neighbouring ruler within the order — the outward counter-flow to tribute and kowtow.' },
      { term: 'Keju', def: 'The imperial civil-service examination ladder — county, province, capital, palace — selecting officials by Confucian learning; the state’s personnel filter.' },
      { term: 'Bagu wen', def: 'The eight-legged essay: the Ming-Qing examination answer form with eight required sections in about 700 characters, enforcing one orthodoxy.' },
    ] },
    { kind: 'formula', name: 'The dynasty-span law', latex: '1644 - 1368 = 276', note: 'a dynasty’s length is end year minus start year — here the Ming, 1368 to 1644' },
    { kind: 'formula', name: 'The combined law', latex: '276 + 268 = 544', note: 'Ming 1368–1644 plus Qing 1644–1912: the two dynasties share the 1644 pivot, so the spans add' },
    { kind: 'formula', name: 'The voyage window', latex: '1433 - 1405 = 28', note: 'Zheng He’s seven voyages from first sailing to last return; the fleet itself was ordered in 1403, a 2-year gap to the first departure' },
    { kind: 'formula', name: 'The Ming seat', latex: '1644 - 1420 = 224', note: 'the Forbidden City as the Ming seat, completion to pivot — sixteen times its 14-year build (1406–1420)' },
    { kind: 'quiz', title: 'Self-check quiz', items: [
      { q: 'The year the treasure fleet first sailed — the year the seven voyages began — was …', options: ['1403, when the order went out', '1424, when Yongle died', '1433, when the last voyage returned', '1405 — the first of the seven sailings'], answer: 3, explain: 'The fleet was ordered in 1403 and first sailed in 1405 — a gap of 2 years — and the voyages ran until 1433 (28 years in all). Option (a) is the order year, not the sailing; (b) is Yongle’s death, which ended his personal fleet but not the voyages, since the seventh voyage still sailed in 1431–1433; (c) is the last return, the end of the window, not its beginning.' },
      { q: 'The tribute system of the Ming and Qing is best described as …', options: ['a diplomatic order centred on the emperor — tribute missions, rites, enfeoffment and gifts', 'a free-trade customs union of Asian ports', 'a colonial scheme of direct taxation abroad', 'a pilgrimage network run by monasteries'], answer: 0, explain: 'Tribute was an ORDER: neighbouring states sent missions, performed the kowtow, and received enfeoffment and gifts, with trade riding along under licence. Option (b) inverts the logic — trade was embedded in ritual, not the other way round; (c) describes what the system conspicuously avoided, since tribute vassals kept their thrones; (d) confuses the state cult with interstate diplomacy.' },
      { q: 'The examination answer form that defined the Ming-Qing keju — eight required sections, about 700 characters — was the …', options: ['five-clause chancery report', 'registry memorial of the censorate', 'eight-legged essay (bagu wen)', 'oral disputation before the throne'], answer: 2, explain: 'The bagu wen — the eight-legged essay — set eight sections in a format of about 700 characters, arguing strictly from the Confucian classics. Option (a) and (b) are administrative paperwork, not examination forms; (d) misplaces the test — the ladder’s gates (county, province, capital, palace) were written examinations, and the palace examination did not introduce a new form.' },
      { q: 'The pivot year in which Li Zicheng’s rebels took Beijing, the Ming fell, and the new dynasty claimed the Mandate in the same year was …', options: ['1368', '1644', '1420', '1912'], answer: 1, explain: 'April 1644: Li Zicheng took Beijing, the last Ming emperor died, and the Qing claimed the Mandate that same year — one pivot carrying 276 years of Ming into 268 years of Qing. Option (a) is the Ming founding; (c) is the year the Forbidden City was completed and the Ming seat began; (d) is the end of the Qing and of the imperial order altogether.' },
      { q: 'The dynasty that held the throne from 1644 to 1912 — adding 268 years to the Ming’s 276 for a combined 544 — was the …', options: ['Yuan', 'Song', 'Tang', 'Qing'], answer: 3, explain: 'The Qing, a Manchu conquest dynasty, ruled 1644 to 1912: 1912 − 1644 = 268 years, completing 276 + 268 = 544 for the two dynasties together. Option (a), the Yuan, was the Mongol dynasty the Ming expelled in 1368; (b) and (c) are Song and Tang, centuries earlier — none of them sits on the 1644 hinge.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Arrange these four years in order — 1644, 1368, 1912, 1403 — and compute the length of the Ming dynasty from its start year to its end year.', solution: [
          'Sol. Put the four years on one axis, oldest first.',
          'Now, the order is 1368, 1403, 1644, 1912: the Ming founding, the fleet order, the pivot, the Qing end.',
          'Then, the Ming runs from its start to the pivot: 1644 − 1368.',
          'So, 1644 − 1368 = 276.',
          'Hence the Ming dynasty lasted 276 years, with the fleet order of 1403 falling 35 years into the span.',
        ], answer: 'order 1368 → 1403 → 1644 → 1912; Ming span = 1644 − 1368 = 276 years' },
        { q: 'The Ming lasted 276 years and the Qing lasted 268 years. Which dynasty was longer, and by how many years?', solution: [
          'Sol. Compare the two spans directly.',
          'Now, 276 − 268 = 8.',
          'Then, check the sense of it: both dynasties sit either side of the 1644 pivot, Ming first, Qing second, nearly equal in length.',
          'So, the Ming was the longer house by 8 years — about 3 percent of the combined 544.',
          'Hence: Ming 276, Qing 268, Ming longer by 8 years.',
        ], answer: 'the Ming, by 276 − 268 = 8 years' },
        { q: 'The Forbidden City was begun in 1406 and completed in 1420. How many years did the build take?', solution: [
          'Sol. Both dates are CE, so the span law is end minus start.',
          'Now, 1420 − 1406 = 14.',
          'Then, place it: the build sits inside Yongle’s reign of 1402–1424, and the palace was done 4 years before that reign ended.',
          'So, 14 years from foundation to completion for the largest palace complex on earth.',
          'Hence the build took 14 years, with the Ming seat beginning in 1420.',
        ], answer: '1420 − 1406 = 14 years' },
      ] },
      { level: 'L2', questions: [
        { q: 'Zheng He’s fleet sailed on seven voyages between 1405 and 1433. Compute the length of the voyaging window, and show the fleet-order gap separately: the order went out in 1403.', solution: [
          'Sol. Two spans: the sailing window and the order-to-sailing gap.',
          'Now, the window: 1433 − 1405 = 28 years, seven voyages inside it.',
          'Then, the gap: 1405 − 1403 = 2 years between order and first sailing — the time the yards needed to fit the fleet out.',
          'So, the whole programme from order to last return was 1403 to 1433 = 30 years, of which only 2 were building.',
          'Hence the voyaging window was 28 years and the fleet-order gap 2 years — the diagram below shows both on one axis.',
        ], answer: 'window = 1433 − 1405 = 28 years; order-to-sailing gap = 1405 − 1403 = 2 years', figures: [
          { caption: 'The voyage window for this solution, drawn to scale: the fleet order at 1403, the 2-year fit-out gap, and the seven voyages filling 1405 to 1433 = 28 years, six of them under Yongle (r. 1402–1424).', svg: wh3BF6() },
        ] },
        { q: 'The Yongle Emperor reigned from 1402 to 1424, and six of the seven treasure voyages sailed under him. Compute the reign length, and state the last voyage’s relation to his reign.', solution: [
          'Sol. Reign span first: 1424 − 1402.',
          'Now, 1424 − 1402 = 22 years.',
          'Then, the voyages: the first six sailed between 1405 and 1422, all inside the reign; the seventh, 1431–1433, sailed after it.',
          'So, six of the seven voyages — six sevenths of the programme — were that one reign’s work, launched within its first 20 years.',
          'Hence Yongle reigned 22 years and personally carried six of the seven voyages; the stop of 1433 came 9 years after his death.',
        ], answer: 'reign = 1424 − 1402 = 22 years; six of seven voyages under Yongle, the seventh after his death' },
        { q: 'The Ming span is 276 years and the Qing span is 268 years, the two sharing the year 1644. Compute the combined span, and verify it by a second route.', solution: [
          'Sol. Route one: add the spans, since the Qing begins where the Ming ends.',
          'Now, 276 + 268 = 544.',
          'Then, route two: single subtraction across both dynasties, 1912 − 1368.',
          'So, 1912 − 1368 = 544 — the two routes agree.',
          'Hence the combined Ming-Qing span is 544 years, checked two ways: addition across the shared pivot equals one subtraction across the whole.',
        ], answer: '276 + 268 = 544 years, verified by 1912 − 1368 = 544' },
      ] },
      { level: 'L3', questions: [
        { q: 'The Forbidden City was completed in 1420 and served as the Ming seat until 1644. Compute the length of the Ming seat, and compare it with the 14-year build.', solution: [
          'Sol. Seat span first: from completion to the pivot.',
          'Now, 1644 − 1420 = 224 years of Ming occupancy.',
          'Then, compare with the build: 224 ÷ 14 = 16.',
          'So, the city was seated sixteen times as long as it took to raise — a state’s monumental capital cost 14 years and then anchored the throne for 224.',
          'Hence the Ming seat ran 224 years, sixteen times the build; the panel below draws the two bars true to scale.',
        ], answer: 'seat = 1644 − 1420 = 224 years = 16 × the 14-year build', figures: [
          { caption: 'The Forbidden City seat panel for this solution: the 14-year build bar (1406–1420) against the 224-year Ming seat bar (1420–1644), drawn true to scale — 224 = 16 × 14.', svg: wh3BF7() },
        ] },
        { q: 'Draw (or compute) a true-to-scale bar chart of the two dynasties and their combined span, taking 1 unit = 20 years. Give the three bar lengths.', solution: [
          'Sol. Fix the scale: 1 unit = 20 years, so divide each span by 20.',
          'Now, the Ming bar: 276 ÷ 20 = 13.8 units.',
          'Then, the Qing bar: 268 ÷ 20 = 13.4 units.',
          'So, the combined bar: 544 ÷ 20 = 27.2 units — and note 13.8 + 13.4 = 27.2, the parts summing exactly to the whole.',
          'Hence the three bars are 13.8, 13.4 and 27.2 units; the chart below shows the same proportions drawn directly in years.',
        ], answer: 'Ming 13.8 units, Qing 13.4 units, combined 27.2 units (1 unit = 20 years)', figures: [
          { caption: 'The span chart for this solution, true to scale: the Ming bar of 276 years beside the Qing bar of 268, with the combined 544-year bar crowning both.', svg: wh3BF5() },
        ] },
        { q: 'Across the Ming and Qing, 24 emperors ruled from the Forbidden City over a combined span of 544 years. Compute the average reign length, and compare it with Yongle’s 22-year reign.', solution: [
          'Sol. Divide the combined span by the number of emperors.',
          'Now, 544 ÷ 24 = 22.666…, so about 22.7 years per emperor on average.',
          'Then, compare: Yongle’s reign of 22 years sat within a rounding error of that average.',
          'So, a typical emperor of the two dynasties reigned roughly two decades — and Yongle, in just such two decades, reordered the capital, the fleet and the canal.',
          'Hence the average reign was about 22.7 years, essentially Yongle’s 22 — one energetic reign-length is the unit in which the whole 544-year order was built.',
        ], answer: '544 ÷ 24 ≈ 22.7 years average reign; Yongle’s 22 years sits right at it' },
      ] },
      { level: 'L4', questions: [
        { q: 'Express the 28-year voyaging window as a fraction of the 276-year Ming span, as a percentage, and as a fraction of the combined 544-year span.', solution: [
          'Sol. Three quotients from the pinned numbers.',
          'Now, of the Ming: 28 ÷ 276 ≈ 0.101, so about one-tenth.',
          'Then, as a percentage: 0.101 × 100 ≈ 10.1 percent.',
          'So, of the combined span: 28 ÷ 544 ≈ 0.051, about 1 in 20 — and 10.1 percent of 276 plus a smaller share of 268 averages out, as expected.',
          'Hence the voyages filled about 10.1 percent of the Ming era and about 5.1 percent of the 544 combined years — one emperor’s generation, compressed.',
        ], answer: '28/276 ≈ 10.1 percent of the Ming; 28/544 ≈ 5.1 percent of the combined span' },
        { q: 'Verify twice that the Ming seat (224 years) equals sixteen build-times of 14 years, and give the seat as a percentage of the Ming span (276 years).', solution: [
          'Sol. Two checks on the ratio, then the percentage.',
          'Now, 224 ÷ 14 = 16, so 14 × 16 = 224 — the ratio holds both ways.',
          'Then, the second check: the build plus four seat-fifths? No — add directly: 14 + 224 = 238 years from foundation to the 1644 pivot.',
          'So, as a share of the Ming span: 224 ÷ 276 ≈ 0.812, about 81 percent.',
          'Hence 224 = 16 × 14 is exact, the palace’s working life from 1420 covered about 81 percent of the Ming era, and 14 of the remaining 19 percent was its construction.',
        ], answer: '224 ÷ 14 = 16 (exact); seat share = 224/276 ≈ 81 percent of the Ming span' },
        { q: 'A candidate climbs the keju ladder in the Ming-Qing order. Name the four gates in sequence, and state the form and length limit that governed the written answer in this era.', solution: [
          'Sol. The ladder, bottom to top, then the answer form.',
          'Now, the gates: county, province, capital, palace — each a written examination thinning the field.',
          'Then, the form: the bagu wen, the eight-legged essay, with eight required sections.',
          'So, the length: a format of about 700 characters, tight enough that candidates could be compared directly.',
          'Hence county → province → capital → palace, answered in the eight-legged bagu wen of about 700 characters — one ladder, one canon, one form.',
        ], answer: 'county, province, capital, palace; bagu wen, eight sections, about 700 characters' },
      ] },
      { level: 'L5', questions: [
        { q: 'Argue, in the voice of a Ming grand secretary of the 1430s, why the treasure voyages should be stopped. Use the ledger structure (fixed capital, running cost, political return) and land-sea priorities; classify each of your reasons as fiscal, military or administrative.', solution: [
          'Sol. Build the stop case as a ledger against the voyages, then classify it.',
          'Now, the fixed capital is stranded: ships and yards decay unless continually refitted, so the fleet’s cost is renewed every year it exists (fiscal).',
          'Then, the running cost recurs: crews and grain of expedition scale, drawn from the same granaries and salaried men the northern frontier needs (military).',
          'So, the return is political, not financial: tribute, prestige and envoy-goods accrue to the throne and cannot be redirected to frontier pay (administrative).',
          'Hence: stop the voyages and concentrate on the land frontiers — the reasons are one fiscal, one military, one administrative, and all three point the same way, which is how the court of 1433 actually ruled.',
        ], answer: 'stop case = stranded capital (fiscal) + recurring crews against frontier needs (military) + political-only return (administrative): power to the land' },
        { q: 'Compare the tribute order of the Ming-Qing with the tribute-taking of a gunpowder empire, assigning each of the six features below to the pricing system it fits: (i) tribute carried to the centre by force or by mission; (ii) legitimacy argued by conquest; (iii) legitimacy argued by ritual performance; (iv) revenue from conquered land-tax rolls; (v) standing as the scarce good; (vi) gifts exceeding tribute in value.', solution: [
          'Sol. Two pricing systems: soldier-priced and ritual-priced. Sort the six features.',
          'Now, soldier-priced: (i) tribute carried by force, (ii) legitimacy argued by conquest, (iv) revenue from conquered land-tax rolls.',
          'Then, ritual-priced: (iii) legitimacy argued by ritual performance, (v) standing as the scarce good, (vi) gifts exceeding tribute in value.',
          'So, the soldier-priced empire collects with the army and spends on the next campaign; the ritual-priced empire gives more than it takes and banks standing instead.',
          'Hence three features each: (i), (ii), (iv) gunpowder tribute-taking; (iii), (v), (vi) the Ming-Qing tribute order — two hierarchies, two accounting systems.',
        ], answer: 'gunpowder: (i), (ii), (iv); Ming-Qing tribute: (iii), (v), (vi)' },
      ] },
      { level: 'L6', questions: [
        { q: 'Evaluate the claim: “The 1644 pivot proves that the Ming-Qing order was stronger than any dynasty that ran it.” Assemble the continuity evidence (the seat, the examination state, the tribute world), the arithmetic that quantifies it (276, 268, 544, 224, 24), and give a verdict with one limitation of the claim.', solution: [
          'Sol. A continuity thesis: test whether the order’s components survived a change of dynasty.',
          'Now, the seat: the Forbidden City, 14 years to build, 224 years as the Ming seat, continues as the Qing seat — 24 emperors of the two houses rule from the same halls.',
          'Then, the machinery: the keju ladder with its bagu wen and the tribute ring with its missions, kowtow, enfeoffment and gifts both continue across April 1644.',
          'So, the arithmetic: 276 years of Ming plus 268 of Qing = 544, one continuous span across a violent hinge — the order measured 544 years while its longest house measured 276.',
          'Hence the claim stands in its strong form: the institutions outlasted the dynasty that built them, which is what “stronger than its dynasties” means; the limitation is that the claim covers institutions, not living standards — the seventeenth century’s collapse and conquest cost real lives the continuity arithmetic does not count.',
        ], answer: 'verdict: the claim holds for the institutions — seat (224, then Qing), keju, tribute ring — spanning 276 + 268 = 544 years across 24 emperors; limited in that institutional continuity is not human cost counted' },
      ] },
    ] },
  ],
}

/* ================================================================== */
/* lesson 3.3 — from docs/research/wh-ch03-wip/part-wh303.ts            */
/* ================================================================== */
const c33 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f33 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const wh3CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const wh3CTxt = (x: number, y: number, s: string, size = 13, color = c33.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${f33}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const wh3CLine = (x1: number, y1: number, x2: number, y2: number, color = c33.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const wh3CBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const wh3CRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.6, r = 5): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
const wh3CDot = (x: number, y: number, color = c33.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const wh3CEll = (cx: number, cy: number, rx: number, ry: number, fill: string, stroke: string, sw = 2): string =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
const wh3CArrow = (x1: number, y1: number, x2: number, y2: number, color = c33.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}

/* wh3C figure functions */

/* F1 — the valley map: Lake Texcoco, the island capital, tribute inward */
const wh3CF1 = (): string => {
  const b: string[] = []
  b.push(wh3CBox(190, 12, 360, 44, c33.panel, c33.ink))
  b.push(wh3CTxt(370, 30, 'The Valley of Mexico c. 1500', 13, c33.ink, 'middle', '700'))
  b.push(wh3CTxt(370, 48, 'the lake world of the Mexica', 11.5, c33.tealInk))
  b.push(wh3CEll(370, 250, 310, 140, c33.faint, c33.tealInk, 2))
  b.push(wh3CTxt(370, 132, 'Lake Texcoco', 12, c33.tealInk))
  b.push(wh3CTxt(370, 165, '1428: Tenochtitlan–Texcoco–Tlacopan', 11.5, c33.tealInk))
  b.push(wh3CArrow(560, 208, 449, 240, c33.amber, 1.8))
  b.push(wh3CArrow(180, 208, 291, 240, c33.amber, 1.8))
  b.push(wh3CBox(295, 205, 150, 84, c33.white, c33.ink))
  b.push(wh3CTxt(370, 228, 'Tenochtitlan', 13, c33.ink, 'middle', '700'))
  b.push(wh3CTxt(370, 248, 'the island capital', 11.5, c33.tealInk))
  b.push(wh3CTxt(370, 268, 'founded c. 1325', 11.5, c33.ink))
  b.push(wh3CRect(255, 296, 72, 24, c33.mid, c33.ink, 1.6, 4))
  b.push(wh3CRect(338, 300, 72, 24, c33.mid, c33.ink, 1.6, 4))
  b.push(wh3CRect(421, 296, 72, 24, c33.mid, c33.ink, 1.6, 4))
  b.push(wh3CTxt(370, 346, 'chinampa plots — the lake gardens', 11.5, c33.ink))
  b.push(wh3CBox(560, 180, 130, 56, c33.panel2, c33.orange))
  b.push(wh3CTxt(625, 204, 'Texcoco', 13, c33.orange, 'middle', '700'))
  b.push(wh3CTxt(625, 224, 'alliance partner', 11.5, c33.ink))
  b.push(wh3CBox(50, 180, 130, 56, c33.panel2, c33.orange))
  b.push(wh3CTxt(115, 204, 'Tlacopan', 13, c33.orange, 'middle', '700'))
  b.push(wh3CTxt(115, 224, 'alliance partner', 11.5, c33.ink))
  b.push(wh3CTxt(370, 414, 'tribute in goods flows inward — the Triple Alliance of 1428', 12, c33.ink))
  return wh3CSvg(740, 430, 'The valley map: Lake Texcoco with the island capital Tenochtitlan, founded about 1325, its allies Texcoco and Tlacopan, chinampa plots, and tribute arrows flowing inward under the Triple Alliance of 1428', b)
}

/* F2 — Tawantinsuyu: Cusco as hub, the four quarters, the road spokes */
const wh3CF2 = (): string => {
  const b: string[] = []
  b.push(wh3CBox(185, 12, 370, 44, c33.panel, c33.ink))
  b.push(wh3CTxt(370, 30, 'Tawantinsuyu — the four quarters together', 12.5, c33.ink, 'middle', '700'))
  b.push(wh3CTxt(370, 48, 'Pachacuti, the ninth Sapa Inca, r. 1438–1471', 11.5, c33.tealInk))
  b.push(wh3CLine(300, 205, 180, 150, c33.tealInk, 1.8, '6 5'))
  b.push(wh3CLine(440, 205, 560, 150, c33.tealInk, 1.8, '6 5'))
  b.push(wh3CLine(300, 275, 180, 330, c33.tealInk, 1.8, '6 5'))
  b.push(wh3CLine(440, 275, 560, 330, c33.tealInk, 1.8, '6 5'))
  b.push(wh3CTxt(370, 188, 'road spokes of the Qhapaq Nan', 11.5, c33.amber))
  b.push(wh3CBox(290, 205, 160, 70, c33.white, c33.ink))
  b.push(wh3CTxt(370, 232, 'Cusco', 13, c33.ink, 'middle', '700'))
  b.push(wh3CTxt(370, 252, 'the empire’s hub', 11.5, c33.tealInk))
  b.push(wh3CBox(60, 90, 220, 60, c33.panel2, c33.orange))
  b.push(wh3CTxt(170, 115, 'Chinchaysuyu', 12.5, c33.orange, 'middle', '700'))
  b.push(wh3CTxt(170, 135, 'the northwest quarter', 11.5, c33.ink))
  b.push(wh3CBox(460, 90, 220, 60, c33.panel2, c33.orange))
  b.push(wh3CTxt(570, 115, 'Antisuyu', 12.5, c33.orange, 'middle', '700'))
  b.push(wh3CTxt(570, 135, 'the northeast, the Andes', 11.5, c33.ink))
  b.push(wh3CBox(60, 330, 220, 60, c33.panel2, c33.orange))
  b.push(wh3CTxt(170, 355, 'Contisuyu', 12.5, c33.orange, 'middle', '700'))
  b.push(wh3CTxt(170, 375, 'the southwest, to the sea', 11.5, c33.ink))
  b.push(wh3CBox(460, 330, 220, 60, c33.panel2, c33.orange))
  b.push(wh3CTxt(570, 355, 'Collasuyu', 12.5, c33.orange, 'middle', '700'))
  b.push(wh3CTxt(570, 375, 'the southeast, the largest', 11.5, c33.ink))
  b.push(wh3CTxt(370, 414, 'census → quipu → mita → road', 11.5, c33.tealInk))
  b.push(wh3CTxt(370, 432, 'the Qhapaq Nan — about 40,000 km of road across six modern nations', 12, c33.ink))
  return wh3CSvg(740, 440, 'The Tawantinsuyu diagram: Cusco as the hub with road spokes of the Qhapaq Nan running to the four quarters Chinchaysuyu, Antisuyu, Contisuyu and Collasuyu, about 40,000 kilometres across six modern nations', b)
}

/* F3 — the quipu anatomy: main cord, pendant cords, knots, a census */
const wh3CF3 = (): string => {
  const b: string[] = []
  b.push(wh3CBox(185, 12, 370, 44, c33.panel, c33.ink))
  b.push(wh3CTxt(370, 30, 'The quipu — an empire read in knots', 13, c33.ink, 'middle', '700'))
  b.push(wh3CTxt(370, 48, 'censuses, stores and accounts — no writing', 11.5, c33.tealInk))
  b.push(wh3CTxt(370, 125, 'the main cord', 11.5, c33.tealInk))
  b.push(wh3CLine(80, 140, 660, 140, c33.ink, 1.8))
  const px = [140, 220, 300, 380, 460, 540]
  px.forEach((x) => {
    b.push(wh3CLine(x, 140, x, 300, c33.tealInk, 1.8))
    b.push(wh3CDot(x, 180, c33.orange, 5))
    b.push(wh3CDot(x, 204, c33.amber, 3.5))
    b.push(wh3CDot(x, 226, c33.mid, 2.5))
  })
  b.push(wh3CTxt(95, 320, 'pendant cords hang from the main cord', 11.5, c33.ink, 'start'))
  b.push(wh3CBox(90, 330, 180, 44, c33.panel2, c33.orange))
  b.push(wh3CTxt(180, 357, 'long knot = a digit', 11.5, c33.ink))
  b.push(wh3CBox(300, 330, 180, 44, c33.panel2, c33.orange))
  b.push(wh3CTxt(390, 357, 'figure-eight knot = 1', 11.5, c33.ink))
  b.push(wh3CBox(510, 330, 180, 44, c33.panel2, c33.orange))
  b.push(wh3CTxt(600, 357, 'colours sort the count', 11.5, c33.ink))
  b.push(wh3CTxt(370, 392, 'the quipucamayoc — keeper of the knots — reads the census aloud', 12, c33.ink))
  return wh3CSvg(740, 400, 'The quipu anatomy diagram: a main cord with pendant cords carrying long knots, figure-eight knots and colour-coded clusters, read aloud by the quipucamayoc to record censuses, stores and accounts', b)
}

/* F4 — the comparison chart: Aztec vs Inca across five rows */
const wh3CF4 = (): string => {
  const b: string[] = []
  b.push(wh3CBox(200, 12, 360, 40, c33.panel, c33.ink))
  b.push(wh3CTxt(380, 38, 'The two American states side by side', 13, c33.ink, 'middle', '700'))
  b.push(wh3CBox(205, 70, 255, 46, c33.panel2, c33.orange))
  b.push(wh3CTxt(332, 100, 'The Aztec tribute empire', 12.5, c33.orange, 'middle', '700'))
  b.push(wh3CBox(500, 70, 255, 46, c33.panel2, c33.tealInk))
  b.push(wh3CTxt(627, 100, 'Inca Tawantinsuyu', 12.5, c33.tealInk, 'middle', '700'))
  const rows: Array<[string, string, string, string, string]> = [
    ['founding', 'Triple Alliance, 1428', 'Tenochtitlan–Texcoco–Tlacopan', 'Tawantinsuyu under Pachacuti', 'the ninth Sapa Inca, 1438'],
    ['span', '1325 → 1521 = 196 years', '93 from the alliance of 1428', 'Pachacuti r. 1438–1471', '= 33 years of rule'],
    ['revenue', 'tribute in goods', 'owed by conquered cities', 'the mita — labour owed', 'by every household'],
    ['administration', 'a loose alliance', 'ritual-backed, tribute-led', 'vertical: census → quipu', 'storehouses, roads, armies'],
    ['legitimation', 'festival and sacrifice', 'the calendar prices the dues', 'the sun cult', 'reciprocity: feasts return'],
  ]
  rows.forEach((r, i) => {
    const y = 124 + i * 68
    b.push(wh3CBox(15, y, 180, 58, c33.paper, c33.ink))
    b.push(wh3CTxt(105, y + 34, r[0], 12, c33.ink, 'middle', '700'))
    b.push(wh3CBox(205, y, 255, 58, c33.white, c33.orange))
    b.push(wh3CTxt(332, y + 24, r[1], 11.5, c33.ink))
    b.push(wh3CTxt(332, y + 44, r[2], 11.5, c33.ink))
    b.push(wh3CBox(500, y, 255, 58, c33.white, c33.tealInk))
    b.push(wh3CTxt(627, y + 24, r[3], 11.5, c33.ink))
    b.push(wh3CTxt(627, y + 44, r[4], 11.5, c33.ink))
  })
  b.push(wh3CTxt(380, 472, 'two solutions to one problem — empire without the Old World’s tools', 12, c33.ink))
  return wh3CSvg(760, 480, 'The comparison chart: the Aztec tribute empire beside Inca Tawantinsuyu across founding, span, revenue, administration and legitimation — tribute in goods against the mita labour tax', b)
}

/* F5 — the Tenochtitlan ladder: 1325 → 1428 → 1521, 196 with the 93 sub-gap */
const wh3CF5 = (): string => {
  const b: string[] = []
  b.push(wh3CTxt(380, 30, 'The Tenochtitlan ladder — founded to fall', 13, c33.ink, 'middle', '700'))
  b.push(wh3CLine(100, 90, 640, 90, c33.red, 1.8))
  b.push(wh3CLine(100, 84, 100, 96, c33.red, 1.8))
  b.push(wh3CLine(640, 84, 640, 96, c33.red, 1.8))
  b.push(wh3CTxt(370, 78, '196 years — founding to fall', 12.5, c33.red, 'middle', '700'))
  b.push(wh3CLine(100, 118, 384, 118, c33.amber, 1.8))
  b.push(wh3CLine(100, 112, 100, 124, c33.amber, 1.8))
  b.push(wh3CLine(384, 112, 384, 124, c33.amber, 1.8))
  b.push(wh3CTxt(242, 108, '103 years', 11.5, c33.amber, 'middle', '700'))
  b.push(wh3CLine(384, 118, 640, 118, c33.orange, 1.8))
  b.push(wh3CLine(640, 112, 640, 124, c33.orange, 1.8))
  b.push(wh3CTxt(512, 108, '93 years — alliance to fall', 11.5, c33.orange, 'middle', '700'))
  b.push(wh3CLine(80, 180, 680, 180, c33.ink, 2))
  b.push(wh3CDot(100, 180, c33.red, 6))
  b.push(wh3CDot(384, 180, c33.orange, 6))
  b.push(wh3CDot(640, 180, c33.green, 6))
  b.push(wh3CTxt(100, 160, '1325', 12.5, c33.red, 'middle', '700'))
  b.push(wh3CTxt(384, 160, '1428', 12.5, c33.orange, 'middle', '700'))
  b.push(wh3CTxt(640, 160, '1521', 12.5, c33.green, 'middle', '700'))
  b.push(wh3CTxt(100, 205, 'the island city founded', 11.5, c33.ink))
  b.push(wh3CTxt(384, 205, 'the Triple Alliance', 11.5, c33.ink))
  b.push(wh3CTxt(640, 205, 'the fall, 13 August', 11.5, c33.ink))
  b.push(wh3CTxt(380, 240, '103 + 93 = 196 years from lake founding to the fall of 1521', 12, c33.ink))
  return wh3CSvg(760, 300, 'The Tenochtitlan ladder: 1325 founded, 1428 the Triple Alliance, 1521 the fall — a 103-year first segment plus a 93-year alliance-to-fall gap making 196 years in all', b)
}

/* F6 — the Pachacuti bar (33) beside the alliance gap (10) */
const wh3CF6 = (): string => {
  const b: string[] = []
  b.push(wh3CTxt(380, 28, 'Pachacuti’s reign beside the alliance gap', 13, c33.ink, 'middle', '700'))
  b.push(wh3CRect(90, 90, 142, 36, c33.panel2, c33.amber, 2))
  b.push(wh3CTxt(161, 78, '10 years', 11.5, c33.amber, 'middle', '700'))
  b.push(wh3CTxt(161, 113, '1428 → 1438', 11.5, c33.ink))
  b.push(wh3CRect(232, 90, 468, 36, c33.panel, c33.green, 2))
  b.push(wh3CTxt(466, 78, '33 years — the ninth Sapa Inca', 12.5, c33.green, 'middle', '700'))
  b.push(wh3CTxt(466, 113, 'r. 1438–1471', 11.5, c33.ink))
  b.push(wh3CLine(70, 170, 720, 170, c33.ink, 1.8))
  b.push(wh3CDot(90, 170, c33.ink, 4))
  b.push(wh3CDot(232, 170, c33.ink, 4))
  b.push(wh3CDot(700, 170, c33.ink, 4))
  b.push(wh3CTxt(90, 196, '1428', 12, c33.ink))
  b.push(wh3CTxt(232, 196, '1438', 12, c33.ink))
  b.push(wh3CTxt(700, 196, '1471', 12, c33.ink))
  b.push(wh3CTxt(380, 240, 'Pachacuti rises 1438 − 1428 = 10 years after the Triple Alliance forms', 12, c33.ink))
  b.push(wh3CTxt(380, 262, '33 years in which the kingdom of Cusco becomes Tawantinsuyu', 11.5, c33.tealInk))
  return wh3CSvg(760, 280, 'The Pachacuti bar: the 10-year alliance gap 1428 to 1438 beside the 33-year reign 1438 to 1471 of the ninth Sapa Inca who built Tawantinsuyu', b)
}

export const lessonWh303: Lesson = {
  id: 'wh-aztec-and-inca-states',
  number: '3.3',
  title: 'The Aztec and Inca States',
  concepts: [
    'Tenochtitlan',
    'the Triple Alliance',
    'chinampas',
    'the tribute empire',
    'Tawantinsuyu',
    'mita',
    'quipu',
    'the Qhapaq Nan',
    'Pachacuti',
    'Cajamarca',
  ],
  objectives: [
    'Narrate the two American empires the ocean-crossers met in 1519–1532 — the Aztec tribute empire around Lake Texcoco and the Inca labour-tax state of Tawantinsuyu',
    'Compare a tribute empire of goods with a labour-tax empire of bodies, and say why each design matched its own terrain',
    'Read the four-quarters diagram: Cusco as hub, the Qhapaq Nan’s 40,000 km of road, and the mita that staffed it',
    'Explain chinampas as engineered agriculture — artificial island gardens that fed a population of over 200,000',
    'Do the CE-span arithmetic: 196 and 93 for the Aztec case, 33 and 10 for the Inca case, 11 between the two falls',
    'Explain how an empire was administered without writing — knots, cords, censuses and storehouses',
  ],
  prerequisites: ['wh-gunpowder-empires', 'wh-ming-qing-tribute-world'],
  sources: ['wh-web-americas', 'wh-ncert-canon', 'wh-survey-ground'],
  blocks: [
    { kind: 'heading', text: 'The American counter-case: empire without the gunpowder engine' },
    { kind: 'para', text: 'Everything this chapter has built so far ran on the Old World’s machinery. The gunpowder lesson showed the armies — muskets, cannon, drilled infantry, and the treasuries that paid for them. The tribute-world lesson showed the taxes — land revenue systems, tribute flows, the examination staff that made collection routine. This lesson crosses the ocean and meets two states that assembled empire WITHOUT any of that toolkit. Between 1519 and 1532, ocean-crossers came face to face with them: Hernando Cortés before Tenochtitlan in 1519, Francisco Pizarro at Cajamarca in 1532. Both American states were old by then — older, in institutional terms, than the ships that found them. Tenochtitlan had been founded around 1325 on Lake Texcoco, so by the year of its fall the city was 196 years deep: 1521 − 1325 = 196. Empires, this lesson argues, are a family of solutions, not a single engine — and the American cases are the proof.' },
    { kind: 'para', text: 'Ask what land empire meant here, without the Old World’s tools, and the answer is startling: the same four jobs, done with different instruments. Feed the capital; arm the centre; administer the territory; legitimate the whole. The Old World did those jobs with gunpowder, alphabetic archives, wheel-borne logistics and scriptural churches. The American states did them with lake gardens and tribute schedules, with knotted cords and human porterage, with festival calendars and a sun cult. No gunpowder appears anywhere in either case; in the Andes not even an alphabetic archive exists — the empire ran on knots. The problem, though, was identical, and so was the discipline of the answer. That is why this chapter can put them side by side with the Ottomans, the Safavids, the Mughals and the Ming–Qing world: same questions, different tools, comparable ledgers.' },
    { kind: 'para', text: 'Hold the two cases in one breath before we slow down. The Aztec state was the Triple Alliance, formed in 1428 by Tenochtitlan, Texcoco and Tlacopan — a tribute empire whose conquered cities paid scheduled goods into the lake capital, held together loosely and bound by ritual. Its founding city stood 93 years as an alliance capital: 1521 − 1428 = 93. The Inca state was Tawantinsuyu — “the four quarters together” — transformed out of the kingdom of Cusco by Pachacuti, the ninth Sapa Inca, who reigned 1438 to 1471: 1471 − 1438 = 33 years that turned a highland kingdom into the largest state of the Americas, administered vertically and paid in labour through the mita. Pachacuti’s accession came ten years after the Triple Alliance formed: 1438 − 1428 = 10. The two empires were assembling themselves within a single decade of each other, on opposite sides of a continent neither knew existed.' },
    { kind: 'para', text: 'The arithmetic this lesson keeps is all CE-only, all checkable, and all small: 196, 93, 33, 10, 11. Five numbers, each a claim. The 196 years run from Tenochtitlan’s founding to its fall; the 93 from the alliance to the same fall; the 33 are Pachacuti’s reign; the 10 separate the two empires’ political take-offs; and the 11 run between the falls — Tenochtitlan on 13 August 1521, Cajamarca in November 1532 — so that the two American empires fell within eleven years of each other, inside the opening of the oceanic turn. Keep the five numbers in hand; every section below earns one of them.' },

    { kind: 'heading', text: 'The Mexica and the lake' },
    { kind: 'callout', tone: 'definition', title: 'Chinampas', text: 'Chinampas are artificial island gardens: plots built up from layers of lake mud and vegetation, staked into the shallow lakebed and renewed with canal muck, so that each plot yields several harvests a year from land that did not exist until its builders made it. They are not farms on a lake shore; they are agriculture manufactured on the water itself — the engineered base of the lake capital’s food supply.' },
    { kind: 'para', text: 'Start on the water. Around 1325 — the traditional date — the Mexica founded Tenochtitlan on an island in Lake Texcoco, and the choice looks like destitution until you read it as engineering. An island site has no fields, so the Mexica made fields: chinampas, the artificial island gardens defined above, staked plot by plot into the shallow lake. The gardens fed a population of over 200,000 at the empire’s height — a city fed by agriculture its own citizens had manufactured from lakebed. The valley map in Figure 1 shows the system whole: the lake, the island capital at its centre, the chinampa plots ringing it, and the allied towns of Texcoco and Tlacopan on the shore. Every arrow in that figure points inward, and the arrows are the state.' },
    { kind: 'figure', caption: 'The valley map. Lake Texcoco with the island capital Tenochtitlan (founded c. 1325), its chinampa plots, the allied shore towns Texcoco and Tlacopan, and tribute in goods flowing inward — the Triple Alliance of 1428 drawn as a system.', svg: wh3CF1() },
    { kind: 'para', text: 'In 1428 the lake politics crystallised into the Triple Alliance of Tenochtitlan, Texcoco and Tlacopan — the state the ocean-crossers would later call the Aztec Empire. Read its constitution honestly: it was an alliance, loose by design, of three cities that had conquered the valley towns around them and levied tribute rather than rebuilding every province in their own image. Conquered cities paid tribute in goods — cloth, food and luxury items among them — on schedules the centre published and enforced. The empire was alliance-based, tribute-led and ritual-backed: it converted the valley’s surplus into the capital’s grandeur and the capital’s awe into the leverage that kept the tribute flowing. No single code of law ran every town; a network of obligations did. That looseness is not a weakness in the design — it is the design, and in section five we will price it against the Inca alternative.' },
    { kind: 'para', text: 'So the Aztec revenue identity is simple to state: the empire taxed GOODS. A conquered town that obeyed kept its rulers and paid its quota; a town that refused met the alliance’s army. Revenue arrived as commodities and the centre consumed them in ceremony, wages and war. The chinampas sit at the bottom of that system as its calorie engine — over 200,000 people fed from engineered plots — and the tribute system sits on top as its wealth engine. Figure 1’s inward arrows are the whole fiscal theory of the state: production at the rim, consumption and ritual at the centre, and the alliance’s armies keeping the arrows one-way.' },

    { kind: 'heading', text: 'Tawantinsuyu: the four quarters' },
    { kind: 'para', text: 'Now the Andes, where the solution inverted every Aztec choice. The kingdom of Cusco became an empire under Pachacuti — Pachacuti Inca Yupanqui, the ninth Sapa Inca — who reigned from 1438 to 1471. Reign-span first: 1471 − 1438 = 33 years. In those 33 years the transformation ran from highland kingdom to Tawantinsuyu — “the four quarters together” — an empire that organised every subject place into one of four quarters around Cusco. Note the decade arithmetic, because it makes the two American cases a controlled experiment: Pachacuti took the throne in 1438, just 1438 − 1428 = 10 years after the Triple Alliance formed. Two states, two continents, one decade apart, each betting everything on a different theory of rule.' },
    { kind: 'para', text: 'Figure 2 draws Tawantinsuyu the way its own administrators would have recognised it: Cusco as the hub, and from the hub four spokes — Chinchaysuyu the northwest quarter, Antisuyu the northeast along the Andes, Contisuyu the southwest toward the sea, Collasuyu the southeast and largest. The spokes are not decorative; they are the Qhapaq Nan, the Great Inca Road, a network that reached about 40,000 km and crossed the territory of six modern nations. Roads at that scale are the empire made physical: they carry armies, relays of porters, cords of information and the mita gangs that maintain the system. A quarter is, in administrative fact, whatever the road can reach — and the road reached nearly everything.' },
    { kind: 'figure', caption: 'The four quarters. Cusco as hub, the Qhapaq Nan’s road spokes running to Chinchaysuyu, Antisuyu, Contisuyu and Collasuyu — about 40,000 km across six modern nations, with the mita that built and staffed them.', svg: wh3CF2() },
    { kind: 'para', text: 'The Inca revenue identity inverts the Aztec one: Tawantinsuyu taxed BODIES, not goods. The mita was the labour tax under which the head of every household owed rotating labour to the state — a turn on the roads, a season with the army, a shift in the storehouses. Where Tenochtitlan demanded a shipment of goods and let the town govern itself, Cusco demanded work and administered the workers. The state that receives labour must plan for it, so the Inca state became the storehouse state: vast, graded, counted storehouses sited along the roads, stocked by mita production and drawn down by the state’s own armies, works and relief gestures. The census that ran the whole machine was kept, in the absence of writing, on the knotted cords of the next section. Figure 2’s bottom line is the chain to hold: census → quipu → mita → road.' },

    { kind: 'heading', text: 'Running an empire without writing' },
    { kind: 'para', text: 'Every empire in this chapter before this one kept its ledger in ink. Tawantinsuyu kept its ledger in knots. The quipu is a records instrument: a main cord from which pendant cords hang, each cord carrying knots of defined types — long knots for digits, figure-eight knots for ones — combined with colours and twist directions so that a single cord can carry a number, the class of item counted, and the place it belongs. Quipus recorded censuses, stores and accounts: how many tributary households a province held, how much cloth and maize a storehouse held, what the balance was after the season’s draw-down. The specialists who made and read them, the quipucamayocs — keepers of the knots — were civil servants in everything but name, trained, attached to provinces and treasuries, and answerable for the count.' },
    { kind: 'figure', caption: 'The quipu anatomy. A main cord with pendant cords carrying long knots, figure-eight knots and colour-sorted clusters; read aloud by the quipucamayoc, the keeper of the knots — censuses, stores and accounts without writing.', svg: wh3CF3() },
    { kind: 'para', text: 'Figure 3 shows the anatomy; the deeper point is the institutional one. An empire administered WITHOUT writing is not an empire without records — it is an empire with a different records technology, one whose archive is a trained human memory attached to a physical register. The quipu’s numbers could be audited the way any ledger is audited: re-count the province, re-read the cords, check the storehouse against the knot cluster. What knots could not do is carry free-running prose — treaties, chronicles, poetry — so the Andean state put its memory into structures instead: roads laid in straight ruler-lines, storehouses ranked in visible grades, quarters fixed by name. The medium shaped the bureaucracy, and the bureaucracy, remarkably, ran an empire of six modern nations’ territory without dropping the count.' },
    { kind: 'para', text: 'Watch the mita and the quipu working as one machine. The mita sends labour; the quipu counts what labour produced and what the storehouses hold; the storehouses feed the next mita gang; the roads carry all of it. The worked example below walks one household through one rotation of that cycle — census to register to call-up to labour banked to storehouse — because the cycle, not any single part of it, is the Inca state. When section five asks what a labour-tax empire is, the answer is this loop, running on 40,000 km of road, counted in knots, for 33 years under its architect and long after him.' },
    { kind: 'example', title: 'How a mita rotation ran', steps: [
      'Sol. Follow one highland household through one full mita rotation, station by station, as the cords carry it.',
      'Census. The quipucamayocs of the province count the household onto the register: members, ages, the obligation owed — the entry ends in knots, not ink.',
      'Register. The household’s name sits on the province’s quota list; its mita turn is a date fixed by the count, not a negotiation with a collector.',
      'Call-up. The rotation summons the owed labour for the season’s works — a road gang, an army column, a storehouse shift — and the quipu moves the household’s entry from “owing” to “serving.”',
      'Labour banked. The season’s work is recorded back onto the cords: what was built, what was stored, what the province’s balance now runs at.',
      'Hence the loop closes: storehouses fill; the roads and armies they supply extend the census next year. The state literally counts itself into existence — census → register → call-up → banked → stores.',
    ], answer: 'census → household register → rotation call-up → labour banked → storehouses: one mita cycle, kept honest by the quipu' },

    { kind: 'heading', text: 'Comparing the two American states' },
    { kind: 'para', text: 'Put the two designs on one table, because the contrast is the argument. Revenue first: the Aztec empire was a TRIBUTE EMPIRE — it collected goods. Conquered cities shipped cloth, food and luxury items on schedule, and the state consumed what arrived. The Inca state was a labour-tax empire — it collected bodies. The mita owed the head of every household rotating labour, and the state organised what the labour built. Goods versus bodies is not a nuance of accounting; it decides what the centre must possess to rule. A tribute empire needs ships of enforcement — armies that show up when quotas fail — and can otherwise leave its subjects alone. A labour-tax empire needs planning depth — censuses, registers, rotations, storehouses — because it has promised to deploy its own revenue, and bodies cannot be warehoused the way cloth can.' },
    { kind: 'para', text: 'Administration follows revenue. The Aztec constitution was a loose alliance: three sovereign cities at the core, conquered towns paying quotas under their own rulers, obligation rather than integration binding the rim. The Inca constitution was vertical: from Cusco through the four quarters, down the road network, into every counted household — one chain of command, one census, one labour tax, one road system. Neither design is the “advanced” one. The Aztec design priced flexibility and low occupation cost; the Inca design priced control and mobilisation depth. The comparison chart in Figure 4 sets the two across founding, span, revenue, administration and legitimation, and its point is that every cell in the Aztec column answers the same question differently from the cell beside it — two complete systems, not one system and its failure.' },
    { kind: 'figure', caption: 'The comparison chart. The Aztec tribute empire beside Inca Tawantinsuyu across founding, span, revenue, administration and legitimation — tribute in goods against the mita labour tax, loose alliance against vertical administration.', svg: wh3CF4() },
    { kind: 'para', text: 'Legitimation completes the contrast. The Aztec centre ruled through ritual capital: the festival calendar priced the tribute dues, and the ceremony of the capital — sacrifice at its apex — displayed what disobedience cost and what obedience bought. The Inca centre ruled through the sun cult and reciprocity: the Sapa Inca stood as the sun’s descendant, and the mita’s product returned as roads, feasts and relief, so the tax visibly came back. Both states, mark it, were pre-oceanic systems that held multi-ethnic territories together for generations — Tenochtitlan’s order for 93 years after 1428 and Tawantinsuyu’s for nearly a century after Pachacuti — without the gunpowder engine, the alphabet or the wheel-borne logistics the Old World considered prerequisites. The falls were coming for both. What the falls prove, and do not prove, is section six’s work.' },

    { kind: 'heading', text: 'The falls: 1521 and 1532' },
    { kind: 'para', text: 'Tenochtitlan fell on 13 August 1521, after a siege that began in May — four calendar months, May to August, of attack, cut causeways, lake fighting and famine inside the island city. The state that fell was 196 years old from its founding: 1521 − 1325 = 196. Its alliance constitution was 93 years old: 1521 − 1428 = 93. Cortés won, but it is false to say he won alone — the siege succeeded because thousands of Indigenous allies who resented Aztec tribute joined the attack, and because disease moved through the valley ahead of and behind the armies. The 196-year-old system was not brittle; it was outflanked — by defection, by the smallpox wave the ocean had carried in, and by a siege that turned the chinampas’ lake, the city’s great asset, into its trap.' },
    { kind: 'para', text: 'Eleven years later the Andean version fell — and this time in a single afternoon. In November 1532, at Cajamarca, Pizarro captured Atahualpa, the Sapa Inca, in the middle of his own newly won civil war. The empire offered its recorded wealth for his life: a room measuring 6.7 m by 5.17 m — about 22 feet by 17 feet — to be filled once with gold and twice with silver. The fill ran; the ransom census is the lesson’s starkest datum: gold once + silver twice = 3 room-fills of treasure for one man. The promise was honoured; the promise was not honoured back. Atahualpa was executed in 1533, after about 8 months of captivity — the empire’s stores had bought no life.' },
    { kind: 'para', text: 'Now the gap the lesson’s title numbers rest on: 1532 − 1521 = 11. The two American empires fell within 11 years of each other, both to the same oceanic intruder, both within one human generation of their first contact with it. That closeness is not a coincidence to be waved at; it is the oceanic turn’s verdict on systems built for a world without it. Both states had solved the problem of ruling without the Old World’s tools — and neither had solved the problem of an enemy arriving from a sea neither empire patrolled, carrying germs no Andean or Mexica immune system had met, and recruiting the internal grievances both systems had left standing: tribute resentment on the lake, civil war on the Andes. The 11-year band, drawn in the worked example and the exercises below, is the seam where this chapter hands the story to the oceanic turn.' },
    { kind: 'example', title: 'Costing the ransom room', steps: [
      'Sol. Cost the room the way this lesson costs everything — in checkable numbers, then in what the numbers argue.',
      'Now, the floor. The room ran 6.7 m by 5.17 m: $6.7 \\times 5.17 = 34.639$ square metres of floor — about 22 feet by 17 feet, a room, not a warehouse.',
      'Then, the fill. Once with gold, twice with silver: the ransom census says 3 room-fills of precious metal were promised for one captive’s life — and 3 room-fills were delivered.',
      'So, the stores. The demand was priced in room-fills because the wealth was STORED — the quipu knew where the gold lay and the empire could draw 3 room-fills without visibly stopping: the hoard was a balance, not the whole treasury.',
      'Hence, the verdict. About 8 months of captivity ended at the execution in 1533. The arithmetic stays and the man did not: stored wealth, counted to the knot, bought no life — the falls gap has eleven years left to run.',
    ], answer: '6.7 × 5.17 = 34.64 m²; gold once + silver twice = 3 room-fills; executed 1533 after about 8 months — stored wealth bought no life' },

    { kind: 'callout', tone: 'warn', title: 'Five mistakes this lesson is built to kill', text: 'First: never read the Americas as an empty or “primitive” stage. The lake capital fed over 200,000 people from chinampas its own builders manufactured, and Tawantinsuyu administered six modern nations’ worth of territory without writing — these were engineered states, not encampments. Second: do not blur the two empires. The Triple Alliance of 1428 (Tenochtitlan, Texcoco, Tlacopan) taxed GOODS through a loose, ritual-backed alliance; Tawantinsuyu taxed BODIES through the mita and a vertical chain from Cusco — different constitutions, different falls. Third: do not say Cortés and Pizarro won alone. The siege of 1521 needed Indigenous allies who resented tribute; Cajamarca in November 1532 met an empire split by civil war; germs ran ahead of both armies. Fourth: do not read the ransom room as the empire’s whole treasury — 3 room-fills (gold once, silver twice) from a room 6.7 m by 5.17 m is a drawn BALANCE, a storehouse withdrawal the quipu could locate, not the bottom of the vault. Fifth: do not fumble the arithmetic under time pressure. 196 = 1521 − 1325 is the city-span; 93 = 1521 − 1428 is the alliance-span; 33 = 1471 − 1438 is the reign-span; 10 = 1438 − 1428 is the take-off gap; 11 = 1532 − 1521 is the falls gap. Five subtractions, five claims — mix any two and the essay’s spine collapses.' },
    { kind: 'callout', tone: 'insight', title: 'Empire is a family of solutions, not a single engine', text: 'This is the lesson’s claim about the whole chapter. The six land empires ran six different machines: devshirme and law, faith-border, wide door and mansab, Mandate and examination, ritual-priced tribute, labour tax and knot-counted reciprocity. The American pair completes the set and proves the point by inversion: two empires assembled rule, revenue, administration and legitimacy with no gunpowder, and in the Andes with no writing at all — and each held multi-ethnic territory for generations. What they shared was not a technology but a discipline: match the revenue design to the terrain, count what you claim, and make obedience pay back visibly. When the ocean delivered germs, steel and internal allies, the machines did not fail their own tests — they met a test none of the six had been built for. That is the oceanic turn’s meaning, and the next chapter’s opening problem.' },
    { kind: 'callout', tone: 'exam', title: 'Where this is examined', text: 'AP World Unit 3 sets the American empires inside its land-based empires comparison every year: expect prompts pairing Aztec tribute with Inca mita, asking how each empire used religion to legitimate rule, and demanding the chinampas and the Qhapaq Nan as evidence of state capacity. Quote institutions, not slogans — the Triple Alliance of 1428, the four quarters, the quipu census, the storehouse state. The NCERT Themes chapter 4 carries the American material in its pastoral and frontier register — read the Andes as a frontier the road system digested. UPSC GS-I sets the world-history register: the two falls of 1521 and 1532, eleven years apart, are the standard datable spine for any essay on the coming of the Europeans to the Americas — and the 6.7 m by 5.17 m ransom room is a gift of a concrete detail; use it.' },

    { kind: 'terms', items: [
      { term: 'Tenochtitlan', def: 'The island capital on Lake Texcoco, founded around 1325, fed by chinampas, fallen on 13 August 1521 — 196 years from founding to fall.' },
      { term: 'Triple Alliance', def: 'The alliance of Tenochtitlan, Texcoco and Tlacopan formed in 1428 — the constitution of what the ocean-crossers called the Aztec Empire; 93 years old at the fall.' },
      { term: 'chinampas', def: 'Artificial island gardens staked into the shallow lake — engineered agriculture that fed a population of over 200,000.' },
      { term: 'tribute empire', def: 'A state whose conquered cities pay scheduled quotas of goods while keeping their own rulers — the Aztec revenue design: loose, alliance-based, ritual-backed.' },
      { term: 'Tawantinsuyu', def: '“The four quarters together” — the Inca empire organised around Cusco into Chinchaysuyu, Antisuyu, Contisuyu and Collasuyu.' },
      { term: 'Qhapaq Nan', def: 'The Great Inca Road: about 40,000 km of engineered route crossing six modern nations — the spine of Inca administration.' },
      { term: 'mita', def: 'The Inca labour tax: the head of every household owed rotating labour to the state — roads, armies, storehouses — a tax of bodies, not goods.' },
      { term: 'quipu', def: 'The knotted-cord records system — knots, colours and twists carrying censuses, stores and accounts; the instrument of an empire administered without writing.' },
      { term: 'Pachacuti', def: 'Pachacuti Inca Yupanqui, the ninth Sapa Inca (r. 1438–1471, 33 years), who transformed the kingdom of Cusco into Tawantinsuyu.' },
      { term: 'Cajamarca', def: 'The Andean town where Pizarro captured Atahualpa in November 1532 and demanded the ransom room — 6.7 m by 5.17 m, gold once, silver twice.' },
    ] },

    { kind: 'formula', name: 'The city-span law', latex: '1521 - 1325 = 196', note: 'Tenochtitlan’s founding to its fall — 196 years of lake urbanism' },
    { kind: 'formula', name: 'The CE gap law', latex: '1521 - 1428 = 93', note: 'from the Triple Alliance to the fall — 93 years of tribute empire' },
    { kind: 'formula', name: 'The reign-span law', latex: '1471 - 1438 = 33', note: 'Pachacuti’s 33 years — the ninth Sapa Inca’s transformation window' },
    { kind: 'formula', name: 'The alliance gap', latex: '1438 - 1428 = 10', note: 'Pachacuti rises ten years after the Triple Alliance forms' },
    { kind: 'formula', name: 'The falls gap', latex: '1532 - 1521 = 11', note: 'the two American empires fell within 11 years of each other' },
    { kind: 'formula', name: 'The ransom census', latex: '1 \\text{ gold fill} + 2 \\text{ silver fills} = 3 \\text{ room-fills}', note: 'the ransom room 6.7 m × 5.17 m — gold once, silver twice, for a life the stores could not buy' },

    { kind: 'quiz', title: 'Self-check quiz', items: [
      { q: 'The island capital on Lake Texcoco that led the Triple Alliance from its formation in 1428 was …', options: ['Texcoco, the eastern shore partner', 'Tlacopan, the smaller western partner', 'Tenochtitlan, the lake capital founded around 1325', 'Cusco, the highland capital of the quarters'], answer: 2, explain: 'Tenochtitlan is the pinned answer: founded c. 1325 on Lake Texcoco, it led the Triple Alliance formed in 1428 and fell on 13 August 1521 — 196 years from founding to fall. Texcoco was a real alliance member but the second partner, not the leader; Tlacopan was the third and smallest partner; Cusco belongs to the other case entirely — the Andean capital of Tawantinsuyu, not a lake city of the valley.' },
      { q: 'The engineered agriculture that fed a population of over 200,000 in the lake capital was …', options: ['terraced Andean slopes', 'the storehouse stocks of Cusco', 'the tribute quotas of conquered cities', 'chinampas — artificial island gardens built on the lake'], answer: 3, explain: 'Chinampas are the pinned answer: artificial island gardens staked into the shallow lakebed, renewed with canal mud, feeding over 200,000 people from land manufactured on the water. Terraces are the Andes’ slope technology, a different empire’s answer; storehouse stocks are what the mita accumulated, food stored rather than grown; tribute quotas are goods OWED by conquered cities — revenue, not agriculture. Only chinampas are agriculture built on the lake itself.' },
      { q: 'The knotted-cord system that recorded censuses, stores and accounts in an empire administered without writing was …', options: ['the quipu', 'the mita', 'the Qhapaq Nan', 'the tribute schedule'], answer: 0, explain: 'The quipu is the pinned answer: a main cord carrying pendant cords whose knots, colours and twists recorded censuses, stores and accounts, read by the quipucamayocs — records without writing. The mita is the labour tax, not the records system; the Qhapaq Nan is the 40,000 km road network; the tribute schedule is the Aztec system of goods quotas, which relied on the tribute list rather than knots. Each distractor is a real institution of the lesson — but only one is the archive.' },
      { q: 'The Inca labour tax under which the head of every household owed rotating labour to the state was …', options: ['the tribute quota', 'the mita', 'the encomienda of the conquest era', 'the chinampa cycle'], answer: 1, explain: 'The mita is the pinned answer: rotating labour owed by every household’s head — road gangs, army service, storehouse shifts — the tax of bodies that built and staffed the Qhapaq Nan and filled the storehouses. The tribute quota is the Aztec system’s goods levy, the opposite design; the encomienda is the SPANISH post-conquest institution, not an Inca one; the chinampa cycle is the lake agriculture of Tenochtitlan. Bodies, not goods — that distinction is the mita’s whole identity.' },
      { q: 'The ninth Sapa Inca, reigning 1438 to 1471, who transformed the kingdom of Cusco into Tawantinsuyu was …', options: ['Atahualpa, the emperor captured at Cajamarca', 'an earlier Sapa Inca of the road-building age', 'Pachacuti — Pachacuti Inca Yupanqui', 'the Mexica ruler who met the ocean-crossers'], answer: 2, explain: 'Pachacuti is the pinned answer: the ninth Sapa Inca, r. 1438–1471 — 33 years — who turned the kingdom of Cusco into Tawantinsuyu, the four quarters together. Atahualpa is the last Sapa Inca of the falls, captured at Cajamarca in November 1532, a century later in the story; the vague “earlier” ruler dodges the pinned reign dates; the Mexica reference confuses the two American cases. Only Pachacuti carries the 1438–1471 dates and the transformation claim together.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Name the three member cities and the formation year of the Triple Alliance, and give the meaning of the name Tawantinsuyu together with its four quarters.', solution: [
          'Sol. Two constitutions, one answer sheet: the Aztec alliance first, the Inca quarters second.',
          'Now, the alliance: Tenochtitlan, Texcoco and Tlacopan formed the Triple Alliance in 1428 — three lake cities, one tribute constitution.',
          'Then, the meaning: Tawantinsuyu is “the four quarters together” — the empire organised around Cusco into Chinchaysuyu, Antisuyu, Contisuyu and Collasuyu.',
          'So, the contrast in one line: a loose alliance of three cities that taxed goods, against a single state divided into four quarters that taxed labour.',
          'Hence the two constitutions of this lesson: 1428 with its three members; Tawantinsuyu with its four quarters.',
        ], answer: 'Triple Alliance 1428: Tenochtitlan–Texcoco–Tlacopan; Tawantinsuyu = the four quarters together — Chinchaysuyu, Antisuyu, Contisuyu, Collasuyu' },
        { q: 'Compute the two Aztec spans: from the founding of Tenochtitlan (1325) to the fall (1521), and from the Triple Alliance (1428) to the same fall. State what each span covers.', solution: [
          'Sol. Both dates are CE, so plain subtraction holds.',
          'Now, the founding span: 1521 − 1325 = 196 years from Tenochtitlan’s founding to its fall.',
          'Then, the alliance span: 1521 − 1428 = 93 years from the Triple Alliance to the same fall.',
          'So, read them together: the 196 cover the city and its engineered lake agriculture; the 93 cover the tribute empire the alliance built after 1428.',
          'Hence 196 years and 93 years — the city-span and the alliance-span of one ending, both checkable at sight.',
        ], answer: '196 years = 1521 − 1325 (founding to fall); 93 years = 1521 − 1428 (alliance to fall)' },
      ] },
      { level: 'L2', questions: [
        { q: 'Explain chinampas as engineered agriculture, and give the population figure the lesson pins to them.', solution: [
          'Sol. Define the engineering first, then the yield.',
          'Now, the build: chinampas are artificial island gardens — layers of lake mud and vegetation staked into the shallow lakebed, renewed with canal muck, plots of land that did not exist until they were made.',
          'Then, the yield: renewed plots produce several harvests a year, grown on the water itself rather than on fields ashore.',
          'So, the scale: at the empire’s height the lake gardens fed a population of over 200,000 — a capital fed by agriculture its own builders manufactured.',
          'Hence chinampas are engineered agriculture: land made, not found — the calorie engine under Tenochtitlan’s 196 years.',
        ], answer: 'artificial island gardens built on the shallow lake, renewed with canal mud, several harvests a year — feeding over 200,000' },
        { q: 'Define the mita, and name three kinds of state work it staffed.', solution: [
          'Sol. State the obligation, then follow the labour to its works.',
          'Now, the definition: the mita was the Inca labour tax — the head of EVERY household owed rotating labour to the state.',
          'Then, the works: the rotation staffed the roads, the armies and the storehouses — the three assets Figure 2 and the quipu cycle keep visible.',
          'So, the revenue identity: Tawantinsuyu taxed bodies where the Aztec empire taxed goods — labour was the levy, organisation was the collection.',
          'Hence the mita in one line: every household serves in turn, and the state’s roads, armies and storehouses live on that rotation.',
        ], answer: 'the labour tax: every household’s head serves in rotation — staffing roads, armies and storehouses' },
        { q: 'Give the Qhapaq Nan’s reach and scale, and explain what the road network did for the four quarters.', solution: [
          'Sol. The numbers first, the function second.',
          'Now, the scale: the Qhapaq Nan — the Great Inca Road — reached about 40,000 km, crossing the territory of six modern nations.',
          'Then, the function: the roads carried armies, porter relays, quipu information and the mita gangs that maintained the system.',
          'So, the design: a quarter was, administratively, whatever the road could reach — the spokes in Figure 2 are the state itself.',
          'Hence 40,000 km across six modern nations made the four quarters ONE state: the Qhapaq Nan is Tawantinsuyu made physical.',
        ], answer: 'about 40,000 km, six modern nations; the roads carried armies, information and mita labour — binding the four quarters to Cusco' },
      ] },
      { level: 'L3', questions: [
        { q: 'The Tenochtitlan ladder: 1325 (founding), 1428 (Triple Alliance), 1521 (fall). Compute both segments and the whole span, and verify the segments sum to the whole.', solution: [
          'Sol. Work the ladder left to right and check the sum.',
          'Now, the first segment: 1428 − 1325 = 103 years from founding to alliance.',
          'Then, the second segment: 1521 − 1428 = 93 years from alliance to fall.',
          'So, the whole: 103 + 93 = 196 = 1521 − 1325 — the founding-to-fall span checks exactly.',
          'Hence the ladder in the solution figure: 103 years of city-building, then 93 years of tribute empire — 196 in all.',
        ], answer: '103 + 93 = 196 years: founding → alliance 103, alliance → fall 93, founding → fall 196', figures: [
          { caption: 'The Tenochtitlan ladder for the solution: 1325 founded, 1428 the Triple Alliance, 1521 the fall — segments of 103 and 93 years summing to the 196-year founding-to-fall span.', svg: wh3CF5() },
        ] },
        { q: 'Pachacuti reigned 1438 to 1471 as the ninth Sapa Inca. Compute his reign span and the gap between the Triple Alliance’s formation and his accession, and say what each number measures.', solution: [
          'Sol. Two subtractions, two different clocks.',
          'Now, the reign span: 1471 − 1438 = 33 years — the ninth Sapa Inca’s transformation window.',
          'Then, the alliance gap: 1438 − 1428 = 10 years between the Triple Alliance forming and Pachacuti taking the throne.',
          'So, what the pair measures: 33 is ONE empire’s take-off in one reign; 10 is the distance between the two American empires’ take-offs — two states assembling within a single decade, a continent apart.',
          'Hence 33 and 10: the reign that built Tawantinsuyu, and the decade that made the American comparison a controlled experiment.',
        ], answer: 'reign span 1471 − 1438 = 33 years; alliance gap 1438 − 1428 = 10 years — one transformation window, and the decade between the two take-offs', figures: [
          { caption: 'The Pachacuti bar for the solution: the 33-year reign 1438–1471 beside the 10-year alliance gap 1428–1438 — one transformation window and the decade separating the two take-offs.', svg: wh3CF6() },
        ] },
        { q: 'The ransom room measured 6.7 m by 5.17 m. Compute the floor area, state the ransom census of room-fills, and give the length of Atahualpa’s captivity and its ending.', solution: [
          'Sol. Three pinned quantities, one room.',
          'Now, the area: 6.7 × 5.17 = 34.639 square metres — about 22 feet by 17 feet: a room, not a warehouse.',
          'Then, the census: gold once + silver twice = 3 room-fills of precious metal promised for one life — and delivered.',
          'So, the captivity: about 8 months, ending with the execution in 1533 — the fill met, the promise broken.',
          'Hence the room’s arithmetic: 34.64 square metres of floor, 3 room-fills of treasure, 8 months of captivity — stores bought no life.',
        ], answer: '6.7 × 5.17 = 34.64 m²; gold once + silver twice = 3 room-fills; about 8 months, executed 1533' },
      ] },
      { level: 'L4', questions: [
        { q: 'Compare a tribute empire with a labour-tax empire: what each collects, what each must build to collect it, and which American state ran each design.', solution: [
          'Sol. Compare by revenue first, then by the machinery each revenue choice forces.',
          'Now, the Aztec design: a tribute empire collects GOODS — conquered cities pay scheduled quotas while keeping their own rulers; the state must build enforcement, armies that answer failed quotas, and the ritual that makes payment honourable.',
          'Then, the Inca design: a labour-tax empire collects BODIES — the mita owes every household’s head rotating labour; the state must build planning depth: censuses, registers, rotations, storehouses, roads.',
          'So, the fork: goods can be warehoused and the payers left alone; bodies must be organised — the tribute empire priced flexibility, the labour-tax empire priced control.',
          'Hence the comparison in one line: Tenochtitlan’s quotas of cloth and food against Cusco’s rotation of workers — two complete revenue theories, each with its own administration.',
        ], answer: 'tribute empire = goods quotas + enforcement and ritual (Aztec); labour-tax empire = rotating bodies + census, rotation and storehouse machinery (Inca)' },
        { q: 'Sequence the two falls: give the date and place of each, compute the gap between them, and state what the gap measures.', solution: [
          'Sol. Two dates, one subtraction, one meaning.',
          'Now, the first fall: Tenochtitlan, 13 August 1521, after the siege that began in May — four calendar months, May to August.',
          'Then, the second: Cajamarca, November 1532 — Pizarro captures Atahualpa; the execution follows in 1533, about 8 months on.',
          'So, the gap: 1532 − 1521 = 11 years between the falls.',
          'Hence what 11 measures: the two American empires fell within 11 years of each other — one oceanic intruder, one generation, and the chapter’s hinge to the oceanic turn.',
        ], answer: 'Tenochtitlan 13 August 1521; Cajamarca November 1532; 1532 − 1521 = 11 years — both American empires fell within 11 years', figures: [
          { caption: 'The falls gap chart for the solution: 13 August 1521 at Tenochtitlan; November 1532 at Cajamarca; the band 1532 − 1521 = 11 years; the execution of 1533, about 8 months of captivity.', svg: wh3CSvg(760, 280, 'The falls gap chart: Tenochtitlan falls 13 August 1521, Cajamarca November 1532, an 11-year band between the falls, and the execution of 1533 after about 8 months of captivity', [
            wh3CTxt(380, 28, 'The falls gap — 1521 and 1532', 13, c33.ink, 'middle', '700'),
            wh3CLine(70, 100, 710, 100, c33.ink, 1.8),
            wh3CRect(110, 100, 504, 44, c33.panel, c33.amber, 2),
            wh3CTxt(362, 127, 'the 11-year band: 1532 − 1521 = 11', 12.5, c33.ink),
            wh3CDot(110, 100, c33.red, 6),
            wh3CDot(614, 100, c33.orange, 6),
            wh3CDot(660, 100, c33.green, 5),
            wh3CTxt(110, 80, '1521', 12.5, c33.red, 'middle', '700'),
            wh3CTxt(110, 62, 'the fall, 13 August', 11.5, c33.ink),
            wh3CTxt(614, 80, '1532', 12.5, c33.orange, 'middle', '700'),
            wh3CTxt(614, 62, 'Cajamarca, November', 11.5, c33.ink),
            wh3CTxt(660, 196, '1533', 12, c33.ink),
            wh3CTxt(660, 216, 'the execution', 11.5, c33.ink),
            wh3CTxt(660, 232, '8 months in captivity', 11.5, c33.ink),
            wh3CTxt(380, 254, 'the two American empires fell within 11 years of each other', 12, c33.ink),
          ].join('')) },
        ] },
        { q: 'Explain how Tawantinsuyu was administered without writing: the quipu, the quipucamayocs, and what the storehouse state counted.', solution: [
          'Sol. Rebuild the archive from its parts: cords, keepers, storehouses.',
          'Now, the instrument: the quipu records numbers and categories in knots, colours and twists — long knots for digits, figure-eight knots for ones, colours for the class of item.',
          'Then, the personnel: quipucamayocs — keepers of the knots — made, read and answered for the cords, province by province, treasury by treasury.',
          'So, the audit: what was counted was what the mita produced and the state consumed — censuses of households, stores of the state’s stock, accounts of the balance; recount and re-read made the ledger checkable.',
          'Hence an empire without writing is not an empire without records: knots + keepers + storehouses = a working archive for the four quarters.',
        ], answer: 'quipu knots carried censuses, stores and accounts; quipucamayocs kept and read them; the storehouse state audited by recount' },
      ] },
      { level: 'L5', questions: [
        { q: 'Defend the claim that “empire is a family of solutions, not a single engine”, using the two American states and one Old World empire as your three cases.', solution: [
          'Sol. State the claim as a family tree: one problem — ruling multi-ethnic territory — answered by many machines.',
          'Now, case one: the Triple Alliance ran tribute and ritual — goods quotas, festival pricing, loose alliance — and held the lake order for 93 years after 1428.',
          'Then, case two: Tawantinsuyu ran mita and quipu — labour owed, knots counted, 40,000 km of road — and held six modern nations’ territory together without writing.',
          'Then, case three, one Old World check: the Ming–Qing world ran the Mandate through the examination ladder — a third machine, again unlike either American one.',
          'So, the pattern: the same jobs — feed, arm, administer, legitimate — done with different tools every time; the American cases prove it in its strongest form, assembling empire with no gunpowder and, in the Andes, no writing at all.',
          'Hence the claim stands: empire is a family of solutions — the machine a state builds is chosen by its terrain, not dictated by a single template.',
        ], answer: 'three machines, one problem: tribute + ritual (Aztec), mita + quipu (Inca), Mandate + examination (Ming–Qing) — empire is a family of solutions' },
        { q: 'Both falls were decided by germs and allies as much as by steel. Explain for EACH fall, and then say what the 11-year gap adds to the argument.', solution: [
          'Sol. Take the falls in order and distribute the causes honestly.',
          'Now, 1521: the siege beginning in May ran four calendar months; thousands of Indigenous allies who resented Aztec tribute joined Cortés, and disease moved through the valley — the lake capital’s own lake became the siege’s trap.',
          'Then, 1532: Cajamarca met an empire already split by civil war — the intruder recruited the grievance the succession struggle left open; the ransom of 3 room-fills did not prevent the execution of 1533.',
          'So, the symmetry: in both cases the invader’s edge was multiplied by internal allies and by germs the states had never met — tribute resentment on the lake, civil war on the Andes.',
          'Hence the 11-year gap sharpens the point: 1532 − 1521 = 11 — within one generation of contact, both systems built for a world without the ocean met an enemy that arrived by the ocean.',
        ], answer: '1521: allies + disease through the valley; 1532: civil war + capture; 11 years between the falls — the ocean recruited each system’s own seam' },
      ] },
      { level: 'L6', questions: [
        { q: 'Research essay: “The 11-year band is the hinge between this chapter’s land empires and the oceanic turn.” Write the assessment, using the two falls, the ransom census and the five-number ledger.', solution: [
          'Sol. Argue the hinge: what closes, and what opens.',
          'Now, what closes: Tenochtitlan on 13 August 1521 — 196 years from founding, 93 from the alliance; Cajamarca in November 1532 — capture, the ransom of 3 room-fills, the execution of 1533 after about 8 months.',
          'Then, the ledger as evidence: 196 and 93 prove endurance; 33 and 10 prove parallel take-offs; 11 proves the synchronised falls — five numbers, all checkable, none rhetorical.',
          'So, the seam: both empires were answers to land-empire questions — countable households, controllable frontiers, tribute and labour — and neither had built for a sea-borne enemy carrying unfamiliar germs.',
          'Hence the verdict: the band 1532 − 1521 = 11 is the hinge because it shows the oceanic turn was not the siege of one weak state but a decade in which every American solution met the same new test — the next chapter’s question is what happened when that test reached the Old World’s empires.',
        ], answer: '196, 93, 33 and 10 prove systems at strength; 11 proves the falls synchronised — the hinge is the ocean meeting complete land answers' },
        { q: 'The five-number ledger: 196, 93, 33, 10, 11. For each number, state the subtraction that produces it and the claim it underwrites; then rank the three a comparative historian must never drop.', solution: [
          'Sol. Five lines of arithmetic, then an editorial judgement.',
          'Now, the Aztec pair: 196 = 1521 − 1325 (founding to fall — the city’s span); 93 = 1521 − 1428 (alliance to fall — the tribute empire’s span).',
          'Then, the Inca pair: 33 = 1471 − 1438 (Pachacuti’s reign — the transformation window); 10 = 1438 − 1428 (alliance to accession — the parallel take-off).',
          'Then, the hinge: 11 = 1532 − 1521 (the falls gap — the synchronised ending).',
          'So, the ranking: 11 must never drop — it carries the oceanic turn; 196 next — it proves the system the ocean ended was old and working; 33 third — it prices the Inca transformation in one reign; 93 and 10 refine the other three.',
          'Hence the ledger defended: every number is a subtraction a reader can run, and every subtraction is a claim about empire — the chapter’s method in five integers.',
        ], answer: '196 = 1521 − 1325; 93 = 1521 − 1428; 33 = 1471 − 1438; 10 = 1438 − 1428; 11 = 1532 − 1521 — rank 11, 196 and 33 as the irreducible three' },
      ] },
    ] },
  ],
}

/* ================================================================== */
/* lesson 3.4 — from docs/research/wh-ch03-wip/part-wh304.ts            */
/* ================================================================== */
const c34 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f34 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const wh3DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const wh3DTxt = (x: number, y: number, s: string, size = 13, color = c34.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${f34}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const wh3DLine = (x1: number, y1: number, x2: number, y2: number, color = c34.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const wh3DBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const wh3DRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.6, r = 5): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
const wh3DDot = (x: number, y: number, color = c34.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const wh3DArrow = (x1: number, y1: number, x2: number, y2: number, color = c34.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}

/* wh3D figure functions                                               */

/* F1 — the legitimation craft map: six empires, six craft tokens      */
const wh3DF1 = (): string => {
  const b: string[] = []
  b.push(wh3DBox(170, 14, 400, 44, c34.panel, c34.ink))
  b.push(wh3DTxt(370, 42, 'Guns and taxes \u2014 how the empires rule', 13.5, c34.ink))
  b.push(wh3DArrow(215, 60, 215, 96, c34.ink))
  b.push(wh3DArrow(545, 60, 545, 96, c34.ink))
  const card = (x: number, y: number, title: string, tcol: string, lines: string[]): void => {
    b.push(wh3DBox(x, y, 310, 112, c34.paper, tcol))
    b.push(wh3DTxt(x + 155, y + 24, title, 13, tcol, 'middle', '700'))
    lines.forEach((s, i) => b.push(wh3DTxt(x + 155, y + 48 + i * 21, s, 11.5, c34.ink)))
  }
  card(60, 100, 'Ottoman craft', c34.tealInk, [
    'devshirme levy \u2192 Janissaries + court',
    'millet autonomy under the sultan',
    'Kanuni law \u2014 1520\u20131566 = 46 years',
  ])
  card(390, 100, 'Safavid craft', c34.green, [
    'Shi\u2019a Islam as state identity, 1501',
    'the confessional line sealed, 1514',
    'shrine and madrasa building',
  ])
  card(60, 228, 'Mughal craft', c34.orange, [
    'sulh-i-kul \u2014 the wide door',
    'Rajput alliance + mansab ranks',
    'Din-i-Ilahi 1582 \u2014 17\u201318 disciples',
  ])
  card(390, 228, 'Ming\u2013Qing craft', c34.ink, [
    'the Mandate of Heaven',
    'keju ladder + bagu wen form',
    'the 1644 Qing claim renewed it',
  ])
  card(60, 356, 'Aztec craft', c34.red, [
    'festival ritual prices tribute',
    'the calendar gives each demand',
    'its place and its meaning',
  ])
  card(390, 356, 'Inca craft', c34.mid, [
    'the sun cult \u2014 Sapa Inca as',
    'the sun\u2019s descendant; mita',
    'reciprocity + quipu records',
  ])
  b.push(wh3DArrow(215, 470, 215, 484, c34.orange))
  b.push(wh3DArrow(545, 470, 545, 484, c34.orange))
  b.push(wh3DBox(150, 486, 440, 60, c34.panel2, c34.orange))
  b.push(wh3DTxt(370, 510, 'Legitimation \u2014 why obedience feels right', 13, c34.orange))
  b.push(wh3DTxt(370, 530, 'the craft census: six states, six crafts \u2014 none interchangeable', 11.5, c34.ink))
  return wh3DSvg(740, 560, 'The legitimation craft map: six empires and their craft tokens from devshirme to mita', b)
}

/* F2 — the sulh-i-kul court diagram: the composite elite              */
const wh3DF2 = (): string => {
  const b: string[] = []
  b.push(wh3DBox(250, 200, 240, 72, c34.panel, c34.ink))
  b.push(wh3DTxt(370, 228, 'the emperor\u2019s wide door', 13.5, c34.ink))
  b.push(wh3DTxt(370, 250, 'sulh-i-kul \u2014 universal peace', 12, c34.orange))
  const sat = (x: number, y: number, t1: string, t2: string): void => {
    b.push(wh3DBox(x, y, 200, 56, c34.paper, c34.tealInk))
    b.push(wh3DTxt(x + 100, y + 24, t1, 12.5, c34.ink))
    b.push(wh3DTxt(x + 100, y + 44, t2, 11.5, c34.tealInk))
  }
  sat(40, 40, 'Muslim ulema', 'law and school')
  sat(270, 24, 'Rajput chiefs', 'warrior elites as nobles')
  sat(500, 40, 'Jesuit priests', 'missionaries heard')
  sat(100, 360, 'Jain merchants', 'finance and trade')
  sat(440, 360, 'Persian scribes', 'the pen of the state')
  b.push(wh3DArrow(300, 198, 160, 98, c34.tealInk))
  b.push(wh3DArrow(370, 198, 370, 82, c34.tealInk))
  b.push(wh3DArrow(440, 198, 580, 98, c34.tealInk))
  b.push(wh3DArrow(300, 274, 210, 358, c34.tealInk))
  b.push(wh3DArrow(440, 274, 530, 358, c34.tealInk))
  b.push(wh3DTxt(370, 446, 'one door, five communities \u2014 the composite elite', 12.5, c34.amber))
  b.push(wh3DTxt(370, 128, 'kept, heard, hired, taxed', 11.5, c34.mid))
  return wh3DSvg(740, 470, 'The sulh-i-kul court diagram: the emperor gathers ulema, Rajputs, Jesuits, Jains and Persian scribes', b)
}

/* F3 — the exam ladder to the Mandate                                 */
const wh3DF3 = (): string => {
  const b: string[] = []
  b.push(wh3DBox(460, 30, 230, 60, c34.panel2, c34.orange))
  b.push(wh3DTxt(575, 56, 'the Mandate of Heaven', 12.5, c34.orange))
  b.push(wh3DTxt(575, 76, 'speaks through the ladder', 11.5, c34.ink))
  b.push(wh3DArrow(460, 60, 384, 58, c34.orange))
  const rungs: Array<[string, string]> = [
    ['the village school', 'letters under the local teacher'],
    ['the county examination', 'the first gate'],
    ['the province examination', 'the bagu wen \u2014 eight legs, about 700 characters'],
    ['the capital examination', 'the empire\u2019s chosen few'],
    ['the palace examination', 'the emperor\u2019s own list'],
    ['the bureaucracy', 'the Mandate speaks through this ladder'],
  ]
  rungs.forEach(([t, s], i) => {
    const y = 30 + i * 88
    b.push(wh3DBox(80, y, 300, 52, i === 5 ? c34.panel : c34.paper, c34.ink))
    b.push(wh3DTxt(230, y + 22, t, 12.5, c34.ink))
    b.push(wh3DTxt(230, y + 42, s, 11.5, c34.tealInk))
    if (i < 5) b.push(wh3DArrow(230, y + 52, 230, y + 86, c34.ink))
  })
  b.push(wh3DTxt(615, 150, 'each rung certifies', 11.5, c34.amber))
  b.push(wh3DTxt(615, 168, 'orthodoxy as it', 11.5, c34.amber))
  b.push(wh3DTxt(615, 186, 'certifies learning', 11.5, c34.amber))
  b.push(wh3DTxt(615, 300, 'the essay form is', 11.5, c34.amber))
  b.push(wh3DTxt(615, 318, 'the ideology, tested', 11.5, c34.amber))
  b.push(wh3DTxt(615, 336, 'character by character', 11.5, c34.amber))
  return wh3DSvg(740, 560, 'The exam ladder from village school to the bureaucracy the Mandate speaks through', b)
}

/* F4 — solution: the reign-span bars, Suleiman beside Kangxi          */
const wh3DF4 = (): string => {
  const b: string[] = []
  const fx = (yr: number): number => 80 + (yr - 1500) * (620 / 240)
  b.push(wh3DLine(80, 240, 700, 240, c34.ink, 1.8))
  for (const yr of [1500, 1550, 1600, 1650, 1700]) {
    b.push(wh3DLine(fx(yr), 240, fx(yr), 247, c34.ink, 1.8))
    b.push(wh3DTxt(fx(yr), 264, String(yr), 11.5, c34.ink))
  }
  const suX = fx(1520), suW = fx(1566) - fx(1520)
  b.push(wh3DBox(suX, 80, suW, 44, c34.teal, c34.tealInk, 6))
  b.push(wh3DTxt(suX + suW / 2, 106, '46 years', 12.5, c34.white))
  b.push(wh3DTxt(suX + suW / 2, 68, 'Suleiman the Lawgiver \u2014 1520\u20131566', 12, c34.tealInk))
  const kaX = fx(1661), kaW = fx(1722) - fx(1661)
  b.push(wh3DBox(kaX, 150, kaW, 44, c34.amber, c34.ink, 6))
  b.push(wh3DTxt(kaX + kaW / 2, 176, '61 years', 12.5, c34.white))
  b.push(wh3DTxt(kaX + kaW / 2, 138, 'Kangxi \u2014 c. 1661\u20131722, verify-duty dates', 11.5, c34.amber))
  b.push(wh3DTxt(370, 296, 'one axis of years \u2014 bar length is reign span: 46 against 61', 12.5, c34.amber))
  return wh3DSvg(740, 320, 'Reign-span bars: Suleiman 1520 to 1566 = 46 years beside Kangxi 1661 to 1722 = 61 years', b)
}

/* F5 — solution: the Taj timeline working                             */
const wh3DF5 = (): string => {
  const b: string[] = []
  const fx = (yr: number): number => 80 + (yr - 1600) * (620 / 60)
  b.push(wh3DLine(80, 200, 700, 200, c34.ink, 1.8))
  b.push(wh3DDot(fx(1605), 200, c34.red, 6))
  b.push(wh3DDot(fx(1632), 200, c34.amber, 6))
  b.push(wh3DDot(fx(1653), 200, c34.green, 6))
  b.push(wh3DTxt(fx(1605), 176, 'Akbar dies \u2014 1605', 12, c34.red))
  b.push(wh3DTxt(fx(1632), 152, 'the Taj begun \u2014 1632', 12, c34.amber))
  b.push(wh3DTxt(fx(1653), 176, 'the Taj complete \u2014 1653', 12, c34.green))
  b.push(wh3DArrow(fx(1605), 226, fx(1632), 226, c34.orange))
  b.push(wh3DTxt((fx(1605) + fx(1632)) / 2, 248, '= 27 years', 12.5, c34.orange))
  b.push(wh3DArrow(fx(1632), 272, fx(1653), 272, c34.amber))
  b.push(wh3DTxt((fx(1632) + fx(1653)) / 2, 294, '= 21 years', 12.5, c34.amber))
  b.push(wh3DTxt(370, 318, '27 years from Akbar\u2019s death to the first stone; 21 years from stone to done', 12.5, c34.ink))
  return wh3DSvg(740, 336, 'The Taj timeline: 1605 Akbar dies, 1632 build starts, 1653 complete, gaps 27 and 21 years', b)
}

/* F6 — solution: the Din-i-Ilahi gap chart                            */
const wh3DF6 = (): string => {
  const b: string[] = []
  const fx = (yr: number): number => 80 + (yr - 1570) * (620 / 45)
  b.push(wh3DLine(80, 210, 700, 210, c34.ink, 1.8))
  b.push(wh3DDot(fx(1582), 210, c34.amber, 6))
  b.push(wh3DDot(fx(1605), 210, c34.red, 6))
  b.push(wh3DTxt(fx(1582), 186, 'Din-i-Ilahi \u2014 1582', 12, c34.amber))
  b.push(wh3DTxt(fx(1605), 186, 'Akbar dies \u2014 1605', 12, c34.red))
  b.push(wh3DArrow(fx(1582), 236, fx(1605), 236, c34.orange))
  b.push(wh3DTxt((fx(1582) + fx(1605)) / 2, 258, '= 23 years', 12.5, c34.orange))
  b.push(wh3DBox(430, 40, 250, 84, c34.panel, c34.amber))
  b.push(wh3DTxt(555, 68, 'a small court circle', 12.5, c34.ink))
  b.push(wh3DTxt(555, 88, 'about 17\u201318 disciples', 12.5, c34.amber))
  b.push(wh3DTxt(555, 108, 'not a mass religion', 12.5, c34.ink))
  b.push(wh3DTxt(370, 300, 'the honest census: a court circle, not a creed for the millions', 12.5, c34.amber))
  return wh3DSvg(740, 324, 'The Din-i-Ilahi gap: proclaimed 1582, Akbar dies 1605, 23 years, about 17 to 18 disciples', b)
}

export const lessonWh304: Lesson = {
  id: 'wh-empires-legitimation-craft',
  number: '3.4',
  title: 'Empire\u2019s Legitimation Craft',
  concepts: [
    'legitimation',
    'devshirme',
    'millet',
    'sulh-i-kul',
    'Din-i-Ilahi',
    'the Mandate of Heaven',
    'the sun cult',
    'imperial architecture',
    'the examination orthodoxy',
    'the fiscal-military logic',
  ],
  objectives: [
    'Define legitimation as the craft that makes obedience feel right \u2014 religion, law, art, ritual, administration and revenue design working together',
    'Compare the six empires\u2019 craft tokens across the chapter and argue the census: one craft per state, none interchangeable',
    'Read the craft map, the court diagram and the exam ladder as arguments rather than decoration',
    'Explain architecture and ritual as state-building \u2014 the Taj as a ledger in marble, the festival calendar as tribute pricing',
    'Compute the chapter\u2019s spans and gaps \u2014 46, 21, 27, 23, 61 and 573 \u2014 and say what each number claims',
    'Close the chapter\u2019s arc: the land empires, their undigested frontiers and the fiscal-military loop on the eve of the oceanic turn',
  ],
  prerequisites: ['wh-gunpowder-empires', 'wh-ming-qing-tribute-world', 'wh-aztec-and-inca-states'],
  sources: ['wh-web-legitimacy', 'wh-ncert-canon', 'wh-survey-ground'],
  blocks: [
    { kind: 'heading', text: 'Why people obey: the chapter\u2019s last question' },
    { kind: 'para', text: 'Three lessons built this chapter\u2019s machinery. The gunpowder lesson showed the armies \u2014 muskets, cannon, drill, the new cost of force. The tribute lesson showed the taxes \u2014 the land revenue systems, the tribute flows, the treasuries that paid for the guns. The American lesson showed two states that assembled the same package without a gunpowder factory, on the backs of tribute and labour. Together they answer the question HOW: how did the six great land empires of 1450 to 1650 actually feed, arm and administer themselves? This final lesson answers the question that machinery cannot answer by itself: WHY did anyone obey? Every empire in this chapter was outnumbered by its subjects a hundred to one or worse. No tax collector, no musket column, no magistrate can stand alone in a district of ten thousand households. The empire runs only because most people, most of the time, pay without being dragged \u2014 and that is not a fact about force. It is a fact about belief.' },
    { kind: 'para', text: 'The word for that fact is legitimation. Legitimation is the craft by which power makes itself FEEL right \u2014 the deliberate work of arranging religion, law, art, ritual, administration and revenue design so that obedience stops feeling like surrender and starts feeling like the natural order of things. Notice the word craft, not trick. Legitimation is not a poster on a wall. It is built into institutions with budgets and payrolls: a levy that removes boys from one community and returns them as the state\u2019s own men; a law code that makes the ruler the fountain of justice; an examination that makes the state\u2019s ideology the road to every career worth having; a labour tax whose stores feed back as feasts; a temple whose calendar tells every village when its grain is due. Ideology, in this chapter, has an accounting department.' },
    { kind: 'para', text: 'The census at the heart of the lesson is simple to state and worth memorising: six states, six crafts, one per state, none interchangeable. The Ottomans built their claim on the levy and the law. The Safavids built theirs on faith as a border. The Mughals built theirs on the wide door. The Ming\u2013Qing world built its claim on the Mandate and the examination ladder. The Aztecs priced their hierarchy in ritual. The Incas bound their subjects in reciprocity. Why one each? Because legitimation answers a specific question posed by a specific population and a specific frontier, and the six states faced six different questions. A dynasty of conquerors ruling an older, lettered majority needs the Mandate\u2019s language of moral warrant. An empire of steppe-born rulers over Christian and Muslim subjects needs either a wide door or a confessional wall. A state without writing needs ritual and reciprocity to do what edicts do elsewhere. The craft fits the problem.' },
    { kind: 'para', text: 'The lesson walks the crafts in the chapter\u2019s order \u2014 Ottoman, Safavid, Mughal, Chinese, American \u2014 and closes with the loop that ties them all to the machinery of lessons 3.1 to 3.3: the fiscal-military logic. Guns need taxes; taxes need administrators; administrators need legitimacy; legitimacy spends back into guns. It also keeps the chapter\u2019s honest witness in view \u2014 the arithmetic of spans and gaps that you can check: 46 years for Suleiman\u2019s reign, 21 years for the Taj\u2019s build, 27 years between Akbar\u2019s death and the Taj\u2019s first stone, 23 years between the Din-i-Ilahi\u2019s proclamation and Akbar\u2019s death, 61 years for Kangxi (a standard textbook date, flagged for verification duty), and 573 years from 1453 to 2026. The quiz and exercises will make you compute every one.' },
    { kind: 'heading', text: 'Ottoman craft: the levy and the law' },
    { kind: 'callout', tone: 'definition', title: 'Legitimation', text: 'Legitimation is the craft by which a state arranges religion, law, art, ritual, administration and revenue design so that obedience feels right rather than merely compelled. It is distinct from coercion (which compels the body) and from persuasion by argument alone (which moves only the literate and the willing). Legitimation works on the sense that the order of the world itself \u2014 who commands, who pays, who prays where \u2014 is as it should be. Every empire in this chapter ran a legitimation programme alongside its army and its treasury, and the programme\u2019s design is a historical datum as solid as any battle order.' },
    { kind: 'para', text: 'The Ottoman craft had two moving parts, and they pointed in opposite directions on purpose. The first was the devshirme \u2014 the levy of Balkan Christian boys. At its peak, across the fifteenth and sixteenth centuries (a two-century window), Ottoman agents collected boys from villages of the empire\u2019s Christian subjects, converted them to Islam, and trained them for the two services the state most needed: the Janissary corps, the standing infantry at the empire\u2019s core, and the administration, the paperwork of empire. Read the design coldly and admire it. The empire took sons from the very populations it ruled and made them the sultan\u2019s men: cut off from their villages\u2019 inheritance (a convert did not inherit), bound by salary and status to the master, and promoted through a ladder the master alone controlled. Agrandizement ran toward the sultan, not toward the family. The levy manufactured an elite whose interest was the empire\u2019s survival.' },
    { kind: 'para', text: 'The second part ran the other way. The millet system granted the empire\u2019s religious communities \u2014 the Orthodox Christians most prominently, alongside other recognised communities \u2014 autonomy in their own internal affairs: their personal law, their schools, their charities, administered under their own leadership, with the community\u2019s senior clergy serving as the sultan\u2019s officers for the community\u2019s affairs. Where the devshirme extracted, the millet protected. The two together form a coherent bargain: the sultan takes some sons for his own service and, in exchange, leaves the communities themselves to live under their own laws rather than his. Legitimation here is contract-shaped \u2014 autonomy and protection traded for loyalty and revenue \u2014 and it is struck not with every household but with the community\u2019s leadership, which is what made it administrable.' },
    { kind: 'para', text: 'The third Ottoman craft token is a man. Suleiman \u2014 the reign the West calls \u201cthe Magnificent\u201d \u2014 ruled from 1520 to 1566: 1566 \u2212 1520 = 46 years, one of the longest and most consequential reigns in this chapter. His own world gave him a different name: Kanuni, the lawgiver. That name IS the claim. Suleiman\u2019s legitimacy rested not only on conquest (though his reign had conquest) but on the ordering of the empire\u2019s law \u2014 the sultan as the fountain of justice whose edicts reconciled custom and dynasty interest into a coherent code. Where his contemporaries claimed descent or divine election, the Ottoman court could claim that the empire was lawful \u2014 that obedience to the sultan was obedience to an ordered, predictable legal world. Making law itself the legitimacy claim is the Ottomans\u2019 most exportable idea, and their neighbours noticed.' },
    { kind: 'para', text: 'Figure 1 collects the six states\u2019 craft tokens into one map, and it is worth reading as an argument rather than a summary. Notice that no token transfers cleanly. The devshirme presupposes subject religious communities to levy from; the sulh-i-kul presupposes wealthy minority elites worth folding in; the bagu wen presupposes a written classical culture with a bureaucracy to staff; the sun cult presupposes a temple state whose stores can honour the descendant of the sun. Each craft is a solution to a local legitimation problem, which is why the census holds: one craft per state, none interchangeable.' },
    { kind: 'figure', caption: 'The legitimation craft map. Six empires and their craft tokens \u2014 the Ottoman levy, millet and law; the Safavid faith-border; the Mughal wide door and its honest small creed; the Chinese Mandate and examination ladder; Aztec ritual pricing; Inca reciprocity \u2014 one craft per state, none interchangeable.', svg: wh3DF1() },
    { kind: 'example', title: 'How a devshirme boy becomes the sultan\u2019s man', steps: [
      'Sol. Follow one boy through the pipeline and watch each stage cut one tie and tie another.',
      'Now, the village: a Christian household in the Balkans; the boy\u2019s future, absent the levy, is the family\u2019s craft and the village\u2019s world.',
      'Then, the levy: agents collect the boys \u2014 the state\u2019s first claim on the child, before any inheritance or marriage can.',
      'So, conversion and training: the boy enters Islam and the state\u2019s schools; the village\u2019s claim on his future is severed (a convert does not inherit), and the sultan\u2019s replaces it.',
      'Then, the palace school and the corps: talent sorts the survivors into the Janissary infantry or the administration \u2014 salary, uniform, ladder, all the master\u2019s.',
      'Hence the finished man: whatever his birth, his interest now rises and falls with the empire \u2014 the levy has manufactured loyalty where it could only have taxed for it.',
    ] },
    { kind: 'para', text: 'Two honest limits belong here, because they carry into the chapter\u2019s close. First, the devshirme was resented \u2014 the levy is extraction wearing a career\u2019s clothes, and mothers\u2019 resistance to it is recorded wherever the records run. Second, the system\u2019s success created its own problem: a slave-elite with salaries and pride becomes a political class, and the Janissaries\u2019 later weight on the throne is the future\u2019s warning written in the present\u2019s design. Legitimation solves the obedience problem of one reign; it also builds the actors of the next one. Keep both halves in view \u2014 the chapter\u2019s empires are strong and brittle at once, and for related reasons.' },
    { kind: 'heading', text: 'Safavid craft: faith as a border' },
    { kind: 'para', text: 'In 1501, at Tabriz, Ismail made a declaration that set his empire\u2019s course: Shi\u2019a Islam would be the identity of the Safavid state. The move looks religious and is in fact territorial. Between the Ottoman Empire to the west and the Mughal Empire to the east \u2014 both Sunni-ruled, both larger, both armed with the same gunpowder packages \u2014 the Safavids needed a border that guns alone could not draw. They drew it in confession: the empire\u2019s faith would be Shi\u2019a, its rivals\u2019 Sunni, and the line between the confessions would do the work of a frontier that no treaty could police. This is faith as the empire\u2019s border-marker \u2014 the Safavid craft token, and the chapter\u2019s clearest case of legitimation drawn as a map.' },
    { kind: 'para', text: 'The seal came in 1514. At Chaldiran, the Safavid army met the Ottomans with their artillery, and the battle\u2019s result confirmed what the declaration had promised: the confessional line between the two empires became the fixed edge of both. Chaldiran is famous as a battle, but read it as a legitimation event \u2014 it took the faith-border from proclamation to demonstration. A claim sealed by a battle outlives the battle, and the confessional geography the two empires drew in 1514 remained the region\u2019s underlying map long after both dynasties that drew it were gone. Few legitimacy claims in this chapter can show a longer survival.' },
    { kind: 'para', text: 'A faith-border, once declared, must be built. The Safavid state spent on shrines and madrasas \u2014 the pilgrimage architecture and the schools that train a clergy \u2014 as deliberate statecraft, the same way it spent on walls. Building a shrine is not merely devotion; it is the creation of a destination that pulls pilgrims, revenue and clerical loyalty into the empire\u2019s own confessional gravity. Building a madrasa is not merely education; it is the manufacture of the next generation of the clergy who will preach the border. In the Safavid case, architecture and school are army corps of the legitimation campaign, budgeted and sited like fortresses.' },
    { kind: 'para', text: 'The Safavid case also shows the cost side of the faith-border, which the other crafts price differently. A confession imposed from the throne must be preached into a population that did not choose it, and the state\u2019s effort \u2014 persuasion, patronage, and where needed pressure \u2014 ran for generations. Where the Ottoman bargain contracts with communities as they are, the Safavid programme re-makes the communities themselves. That is legitimation at its most ambitious and its most expensive: it purchases not obedience but identity, and identity takes time, money and clergy to install. The chapter\u2019s census exists because no two states could afford the same purchase.' },
    { kind: 'para', text: 'Set the Safavid token beside its neighbours and the map\u2019s logic sharpens. The Ottomans answer a mixed population with contract and law; the Safavids answer encirclement by rivals with a confession that makes the empire legible at a glance \u2014 a traveller can tell which empire he is in by which prayer he hears. The Mughals, facing the subcontinent\u2019s majority in a faith not the dynasty\u2019s own, will refuse the wall entirely and build the opposite thing: a door. The three tokens are three answers to the same question \u2014 how does a dynasty of one faith rule populations of many? \u2014 and the question\u2019s pressure is what makes them differ.' },
    { kind: 'heading', text: 'Mughal craft: the wide door' },
    { kind: 'para', text: 'Akbar\u2019s state policy was sulh-i-kul \u2014 \u201cuniversal peace\u201d \u2014 and the phrase names the Mughal craft: the emperor\u2019s door stands open to every community of his empire, and the empire\u2019s legitimacy rests on keeping it open. In practice sulh-i-kul meant that the court hired across confessions, taxed without confessional handicap, and heard disputes without requiring uniformity of belief. Where the Safavids drew a wall and the Ottomans struck a contract with community leaders, the Mughals made the throne itself the meeting point of all communities \u2014 legitimacy as arbitration. The wide door is not tolerance as decoration; it is a ruling technology, aimed at the specific problem of a Muslim dynasty governing an empire whose wealth and manpower were majority non-Muslim.' },
    { kind: 'para', text: 'The door\u2019s most valuable visitors were the Rajputs \u2014 the warrior elites of the subcontinent\u2019s northwest, whose military talent the dynasty needed and whose independence the dynasty could not afford to leave outside. The Rajput alliance folded them into the nobility itself: marriages into the imperial family, high command in the armies, the governance of their homelands continued under their own chiefs as imperial officers. The design converts potential enemies into stakeholders. A Rajput chief inside the nobility defends the throne that honours him; outside it, he is a rebellion waiting for a season. This is legitimation by incorporation \u2014 the empire does not persuade the elite to love it; it makes the elite\u2019s own interest the empire\u2019s interest, which is more durable.' },
    { kind: 'para', text: 'The administrative spine of the same craft was the mansabdari system \u2014 the ranking of the nobility into graded ranks, each carrying defined obligations to bring troops and horses and defined rights to salary and position. The mansab ladder is a legitimacy instrument disguised as a pay scale: it ranks Muslim grandees, Rajput chiefs, Persian newcomers and local magnates on ONE ladder, so that the empire\u2019s competing elites measure their status against the emperor\u2019s grade rather than against each other\u2019s sects. Notice the family resemblance to the exam ladder you will meet in the next section: both turn status itself into something the state issues. When the state is the only mint of honour, obedience follows the way coinage follows the mint.' },
    { kind: 'para', text: 'The most discussed Mughal craft token needs the honestest framing. In 1582 Akbar proclaimed the Din-i-Ilahi \u2014 a courtly order of disciples bound to the emperor\u2019s spiritual leadership. The romantic story makes it a new religion for the empire; the record makes it a salon. The honest census: the Din-i-Ilahi attracted only about 17 to 18 disciples \u2014 a small court circle, not a mass religion, and never a creed with villages attached. Its historical importance is what it shows about the design space: Akbar probed whether the throne could stand above the confessions as their point of union, found the experiment\u2019s reach was small, and the empire\u2019s real work continued through sulh-i-kul, the Rajputs and the mansab. A legitimation craft is what the state RELIES on, not what it plays with \u2014 and the ledger separates the two.' },
    { kind: 'para', text: 'Figure 2 draws the craft: the emperor\u2019s wide door with the composite elite gathered around it \u2014 the Muslim ulema who interpret the law, the Rajput chiefs who command the armies, the Jesuit priests who came as missionaries and were heard at court, the Jain merchants whose finance moved the empire\u2019s trade, the Persian scribes whose pen ran the paperwork. Each community keeps its own law and school; each stands close enough to the throne to be heard; none alone can claim the throne. The diagram\u2019s geometry is the argument: the emperor\u2019s legitimacy lives in the centre, equidistant from all five.' },
    { kind: 'figure', caption: 'The sulh-i-kul court diagram. The emperor\u2019s wide door gathers the composite elite \u2014 Muslim ulema, Rajput chiefs, Jesuit priests, Jain merchants, Persian scribes \u2014 each community kept, heard, hired and taxed under one crown; the throne\u2019s claim is the centre they share.', svg: wh3DF2() },
    { kind: 'para', text: 'The wide door\u2019s grandest monument is not its own creed but its architecture, and the chapter\u2019s most checkable numbers are carved in it. The Taj Mahal was built from 1632 to 1653: 1653 \u2212 1632 = 21 years of construction \u2014 a generation of the empire\u2019s revenue in stone. And the date arithmetic carries the deeper claim: Akbar, the wide door\u2019s maker, died in 1605, so the first Taj stone was laid 1632 \u2212 1605 = 27 years after his death. The dynasty that ordered the Taj was not Akbar\u2019s reign any more \u2014 it was his line, spending the empire\u2019s surplus to argue that the line\u2019s authority, piety and permanence deserved marble. Legitimation architecture is a ledger you can read: its dates are the entries.' },
    { kind: 'example', title: 'Pricing the Taj as legitimation', steps: [
      'Sol. Treat the building as a claim with a budget, and read the dates as its entries.',
      'Now, the start: 1632 \u2014 27 years after Akbar\u2019s death (1605), the dynasty still spends its surplus on the family\u2019s public claim.',
      'Then, the span: 1653 \u2212 1632 = 21 years of construction \u2014 the commitment survives reigns and seasons; the claim is not an afternoon\u2019s gesture.',
      'So, the price: two decades of masons, materials and supervision drawn from the empire\u2019s revenue \u2014 a fiscal choice that competes with armies and canals.',
      'Hence the reading: the Taj is the dynasty\u2019s argument rendered in stone \u2014 permanence, piety and command priced at 21 years of empire, and legible to every visitor since.',
    ] },
    { kind: 'heading', text: 'Chinese craft: the Mandate and the ladder' },
    { kind: 'para', text: 'The Chinese empire\u2019s legitimacy claim was the oldest and the most portable in the chapter: the Mandate of Heaven. The Mandate says that Heaven authorises a just ruler; rebellion and disaster are Heaven\u2019s withdrawal of the authorisation; and a dynasty that loses battles, loses harvests and loses the people\u2019s peace has LOST the Mandate \u2014 which is why the victor\u2019s accession is not usurpation but the Mandate\u2019s transfer. The doctrine is elegant because it explains both obedience and replacement with one instrument: you obey the dynasty that holds the Mandate, and you recognise the new dynasty precisely when the old one has demonstrably lost it. The claim is also a permanent exam for the holder \u2014 the Mandate can be lost, and every flood reminds the court of it.' },
    { kind: 'para', text: 'The Mandate\u2019s enforcement machinery ran through the keju, the examination system, and its most notorious instrument: the bagu wen, the \u201ceight-legged essay\u201d \u2014 a composition form of roughly 700 characters whose structure was fixed by rule. Every candidate aiming at office had to master the same classical curriculum, the same orthodoxy, the same form. Read the bagu wen as ideology with a marking scheme: a million candidates rehearsing the state\u2019s canon for a career is a legitimacy programme of enormous throughput. The examination orthodoxy does not merely test learning; it manufactures, year after year, a class of men whose advancement \u2014 and their families\u2019 \u2014 depends on the state\u2019s syllabus being the truth. Few legitimacy instruments in world history have worked at this scale for this long.' },
    { kind: 'para', text: 'Figure 3 draws the ladder the examinations built: village school to county, province, capital and palace examinations, ending in the bureaucracy that the Mandate speaks through. The ladder\u2019s geometry is the argument: every rung is both a filter and an indoctrination point, and the rungs\u2019 order means the state\u2019s ideology is tested at every stage before authority is granted. The ladder also binds the elites to the centre \u2014 the brilliant village boy\u2019s career leads to the capital, not to the local magnate \u2014 which is why the examination orthodoxy is also a centripetal force. A bureaucracy staffed by its own ladder answers to the ladder\u2019s owner.' },
    { kind: 'figure', caption: 'The exam ladder to the Mandate. Village school, county, province, capital and palace examinations rise to the bureaucracy the Mandate of Heaven speaks through; the bagu wen form \u2014 eight legs, about 700 characters \u2014 is the orthodoxy every rung tests.', svg: wh3DF3() },
    { kind: 'para', text: 'The Mandate\u2019s portability was proven in 1644. The Ming dynasty fell, and the Qing \u2014 a conquest dynasty of Manchu origin, foreign by blood and language \u2014 took the throne by claiming the SAME Mandate. No new theology was needed; the instrument was ready-made, and its logic told the empire\u2019s scholars and subjects exactly how to read the transfer: the Ming had lost Heaven\u2019s warrant, the Qing had received it. A legitimacy craft that survives a change of dynasty and a change of ethnicity is the chapter\u2019s most successful single design, and the reason is structural \u2014 the Mandate legitimates the OFFICE, not the family, so any family that wins the office inherits the claim.' },
    { kind: 'para', text: 'The Qing stabilised the claim with the long reign. The Kangxi emperor reigned from c. 1661 to 1722 \u2014 a span of 1722 \u2212 1661 = 61 years, one of the longest reigns in the history of the world\u2019s thrones (the dates are the standard textbook ones; they carry our verify-duty flag, to be softened to \u201cc.\u201d confidence if a source fetch ever fails). A 61-year reign buys something no doctrine can: memory. An empire\u2019s officials, whose careers began under the emperor, retire under the same emperor; three generations of subjects know no other sovereign; the ladder\u2019s owner is a fixed point for a lifetime. The Mandate explains why the Qing may rule; the long reign makes the ruling feel like the weather \u2014 permanent, natural, unquestionable. That is legitimation\u2019s deepest register.' },
    { kind: 'para', text: 'One warning belongs here, and it will return in the exercises: the examination orthodoxy\u2019s very success made it brittle. A syllabus that has selected every official for centuries selects for mastery of the syllabus, not for the skills a changing world demands \u2014 and the oceanic turn that closes this chapter\u2019s era will arrive precisely at the seam. The Chinese craft, like the Ottoman levy and the Mughal door, is a solution to the legitimacy problems of a LAND empire; the sixteenth-century ocean rewrote the problems faster than the crafts could adapt. Keep the warning folded until the close; the lesson returns to it deliberately.' },
    { kind: 'heading', text: 'American craft: ritual and reciprocity' },
    { kind: 'para', text: 'Across the ocean, the Aztec and Inca states ran legitimacy programmes with the same seriousness and different materials: no writing system in the alphabet sense, no paper archive, no cathedral-school clergy class \u2014 and yet obedience at a scale that built cities and moved armies. The Aztec craft token is ritual and festival pricing the tribute hierarchy. The tribute demands that the Aztec empire levied on subject towns were not a flat rate; they were scheduled, announced and staged through the calendar of festivals, and each festival gave the demand its place in the sacred order \u2014 when the grain was due, when the goods were due, and to whom they would be presented under whose eyes. The ritual calendar did what an imperial gazette does elsewhere: it published the schedule of obligation. What looks like ceremony is the bureaucracy\u2019s notice board, and the honour shown at the festival is the receipt.' },
    { kind: 'para', text: 'The Inca craft token is the sun cult: the Sapa Inca \u2014 the ruler himself \u2014 claimed descent from the sun, so that obedience to the throne was obedience to the sky\u2019s own order. Around the cult the state wove its economic engine, the mita: a labour tax by which households owed the state rotating service, and the state stored what the labour tax brought in \u2014 roads built, herds gathered, stores filled \u2014 and then flowed part of it BACK as feasts and cloth and care in crisis. The quipu, the knotted-cord record system, carried the administration\u2019s arithmetic: households owed, labour served, stores held, flows returned. Notice that the sun cult does the devshirme\u2019s work by other means \u2014 it binds the household to the state through an authority no village can supply \u2014 and the mita does the millet\u2019s work in reverse: not autonomy in exchange for loyalty, but reciprocity in exchange for obedience.' },
    { kind: 'para', text: 'What does legitimation look like without writing? It looks like architecture and calendar doing the archive\u2019s work. A state without alphabetical records must make its claims visible: in storehouses whose fullness argues the state\u2019s competence, in roads whose engineering argues its reach, in festivals whose sequence argues its eternity, in a ruler whose genealogy argues the sky\u2019s favour. The American states remind the whole chapter that legitimation is not a function of literacy \u2014 it is a function of design. The tribute hierarchy held because every element of it \u2014 the demand, the schedule, the presentation, the feast \u2014 was staged where the gods could be seen to endorse it.' },
    { kind: 'para', text: 'Set the two American tokens beside the Old World\u2019s and the census completes itself. The Aztecs price obedience in ritual \u2014 the festival is the ledger. The Incas price it in reciprocity \u2014 the storehouse is the ledger. Neither needs a confession-border or a Mandate because the problems they solve are local: tribute hierarchies of conquered towns need ceremony to be legible; Andean landscapes need labour mobilised at scale and honoured in return. One craft per state \u2014 the sixth and final entry in the census \u2014 and again, none interchangeable: the bagu wen could not run a tribute empire without alphabets, and the sun cult could not outbid the Mandate in a land of million-candidate examinations.' },
    { kind: 'example', title: 'The reciprocity wheel', steps: [
      'Sol. The mita is often misread as pure extraction; follow one turn of the wheel and read its balance.',
      'Now, the household\u2019s turn: a family owes the state its mita labour \u2014 men and women dispatched to fields, herds, roads or stores.',
      'Then, the state\u2019s work: the labour builds roads and fills state storehouses \u2014 the empire\u2019s granary and highway register, recorded on quipu cords.',
      'So, the flow back: from those stores the state returns feasts, cloth and crisis relief \u2014 the honoured return for honoured duty.',
      'Hence the wheel: household \u2192 labour \u2192 roads and stores \u2192 feast and cloth back \u2192 and the cycle repeats \u2014 obedience that feeds itself, which is why it held.',
    ] },
    { kind: 'callout', tone: 'insight', title: 'The fiscal-military loop, closed', text: 'Now close the loop the chapter has been building. Guns need taxes; taxes need administrators; administrators need legitimacy \u2014 and legitimacy spends back into guns. Every empire in this chapter stands inside that circuit: the Ottoman levy staffs the administration that collects the revenue that buys the artillery; the Ming\u2013Qing examination manufactures the officials who run the revenue system that pays the banners; the Mughal door and mansab keep the elites inside the payroll that conquest must pay; Aztec ritual makes tribute collectable; Inca reciprocity turns labour tax into roads and stores that armies march on. And the loop has a frontier condition the chapter\u2019s map keeps visible: the pastoral and forest worlds these empires never fully digested \u2014 the steppe, the hill, the deep woods where the states taxed only lightly and obedience was negotiable. The crafts of this lesson work where households are countable; the frontier is where the census thins.' },
    { kind: 'callout', tone: 'exam', title: 'Where this is examined \u2014 and the chapter\u2019s close', text: 'AP World Unit 3 asks legitimation lines every year: the devshirme and the Janissaries, the millet, sulh-i-kul and the Rajput alliance, the Mandate of Heaven and the examination system, and the tribute-and-ritual states of the Americas \u2014 expect comparison prompts that make you pair a land empire\u2019s craft with its fiscal-military machine. The NCERT Themes chapters 4 and 7 carry the three realms\u2019 texts (the Ottoman and central Islamic lands; the Ming\u2013Qing world; the Americas) \u2014 quote the institutions, not the slogans. UPSC GS-I sets the comparative register: gunpowder empires, revenue systems, legitimacy claims in one essay. With this lesson the chapter closes COMPLETE here: armies, taxes, administrators, legitimation \u2014 and the land empires standing whole on the eve of the oceanic turn.' },
    { kind: 'terms', items: [
      { term: 'Legitimation', def: 'The craft by which power makes obedience feel right \u2014 religion, law, art, ritual, administration and revenue design working together.' },
      { term: 'Devshirme', def: 'The Ottoman levy of Balkan Christian boys (peak, the fifteenth\u2013sixteenth centuries) converted and trained for the Janissary corps and the administration.' },
      { term: 'Millet', def: 'The Ottoman system granting religious communities autonomy in internal law, schooling and charity under the sultan\u2019s protection.' },
      { term: 'Sulh-i-kul', def: 'Akbar\u2019s state policy of \u201cuniversal peace\u201d \u2014 the emperor\u2019s wide door to every community, the Mughal legitimacy craft.' },
      { term: 'Din-i-Ilahi', def: 'Akbar\u2019s courtly order of 1582 \u2014 honestly a small circle of about 17\u201318 disciples, not a mass religion.' },
      { term: 'Rajput alliance', def: 'The Mughal incorporation of warrior elites into the nobility by marriage, command and homeland governance \u2014 legitimation by stakeholding.' },
      { term: 'Mandate of Heaven', def: 'The Chinese dynastic claim that Heaven authorises the just ruler and withdraws from the unjust \u2014 portable across dynasties, as 1644 proved.' },
      { term: 'Bagu wen', def: 'The \u201ceight-legged essay\u201d of the keju examinations \u2014 a fixed form of about 700 characters that made the state\u2019s orthodoxy the road to office.' },
      { term: 'Sun cult', def: 'The Inca state religion in which the Sapa Inca is the sun\u2019s descendant \u2014 the frame that sanctifies the mita.' },
      { term: 'Mita', def: 'The Inca labour tax whose product the state stores and returns as feasts, cloth and relief \u2014 reciprocity as legitimacy.' },
    ] },
    { kind: 'formula', name: 'The reign-span law', latex: '1566 - 1520 = 46', note: 'Suleiman the Lawgiver\u2019s 46 years \u2014 law itself as the Ottoman legitimacy claim' },
    { kind: 'formula', name: 'The Taj law', latex: '1653 - 1632 = 21', note: '21 years of building \u2014 legitimation architecture priced in time' },
    { kind: 'formula', name: 'The gap law', latex: '1632 - 1605 = 27', note: 'from Akbar\u2019s death to the first Taj stone \u2014 the dynasty\u2019s claim outlives its maker' },
    { kind: 'formula', name: 'The Din-i-Ilahi gap', latex: '1605 - 1582 = 23', note: 'from proclamation to Akbar\u2019s death \u2014 the honest circle of 17\u201318 never became a creed' },
    { kind: 'formula', name: 'The Kangxi span', latex: '1722 - 1661 = 61', note: 'the long reign that made the Mandate feel like weather (verify-duty standard dates)' },
    { kind: 'formula', name: 'The no-year-zero witness', latex: '2026 - 1453 = 573', note: 'Constantinople\u2019s fall to this writing \u2014 the chapter\u2019s witness kept visible' },
    { kind: 'formula', name: 'The craft census', latex: '6 \\text{ empires} \\times 1 \\text{ craft} = 6', note: 'one craft per state, none interchangeable \u2014 the lesson\u2019s organising claim' },
    { kind: 'quiz', title: 'Self-check quiz', items: [
      { q: 'The Ottoman institution that levied Balkan Christian boys for the Janissary corps and the administration was \u2026', options: ['the devshirme levy', 'the millet settlement', 'the capitulation charter', 'the waqf endowment'], answer: 0, explain: 'The devshirme levy took Balkan Christian boys across its fifteenth\u2013sixteenth-century peak, converted and trained them for the Janissary corps and the administration. The millet settlement governed religious communities\u2019 internal autonomy, not recruitment; the capitulation charter is a commercial grant to foreign traders; the waqf endowment funds pious works \u2014 neither has a levy function.' },
      { q: 'Akbar\u2019s state policy of universal peace across religions \u2014 the Mughal legitimacy craft itself \u2014 was called \u2026', options: ['the Din-i-Ilahi order', 'the mansab rank ladder', 'sulh-i-kul \u2014 universal peace', 'the Rajput marriage code'], answer: 2, explain: 'Sulh-i-kul, \u201cuniversal peace\u201d, was the state policy behind the wide door \u2014 hiring, taxing and hearing across confessions. The Din-i-Ilahi was the small 1582 court circle of about 17\u201318 disciples, an experiment rather than the working policy; the mansab ladder ranked the nobility and the Rajput alliance folded in the chiefs, but neither is the universal-peace doctrine itself.' },
      { q: 'The Chinese dynastic claim that Heaven authorises a just ruler and withdraws from an unjust one is \u2026', options: ['the keju ladder', 'the Mandate of Heaven', 'the tribute kowtow', 'the bagu wen form'], answer: 1, explain: 'The Mandate of Heaven legitimates the office and explains dynastic replacement \u2014 which is how the Qing claimed it in 1644. The keju ladder is the examination system that staffs the bureaucracy; the kowtow is ritual etiquette of the tribute world; the bagu wen is the essay form \u2014 all instruments beneath the claim, not the claim itself.' },
      { q: 'Built between 1632 and 1653 \u2014 27 years after Akbar\u2019s death \u2014 the dynasty\u2019s claim rendered in marble is \u2026', options: ['the Red Fort at Delhi', 'Humayun\u2019s tomb', 'the Agra fort ramparts', 'the Taj Mahal'], answer: 3, explain: 'The Taj Mahal\u2019s build ran 1653 \u2212 1632 = 21 years, beginning 1632 \u2212 1605 = 27 years after Akbar\u2019s death \u2014 the dates this lesson computes. The Red Fort and Agra fort are fortified palaces of administration; Humayun\u2019s tomb is a dynastic predecessor in the same idiom; none carries the 1632\u20131653 ledger the lesson prices.' },
      { q: 'The Inca state cult that made the Sapa Inca the sun\u2019s descendant and sanctified the mita was \u2026', options: ['the sun cult', 'the mountain oracles', 'the jaguar warrior orders', 'the temple of the moon'], answer: 0, explain: 'The sun cult bound obedience to the sky\u2019s own order \u2014 the Sapa Inca as the sun\u2019s descendant \u2014 and gave the mita its religious frame. Mountain oracles and moon temples belong to local and rival devotions, not the state\u2019s central claim; the jaguar orders are a military status, not the cult that legitimises labour taxation.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Define legitimation in one sentence, and list the six states\u2019 craft tokens \u2014 one per state \u2014 from the lesson\u2019s census.', solution: [
          'Sol. Start with the definition, then run the census in the chapter\u2019s order.',
          'Definition: legitimation is the craft by which power makes obedience feel right \u2014 religion, law, art, ritual, administration and revenue design working together.',
          'Ottomans: the devshirme levy, the millet autonomy and Kanuni\u2019s law (1520\u20131566).',
          'Safavids: Shi\u2019a faith as the state\u2019s border-marker (1501; Chaldiran 1514).',
          'Mughals: sulh-i-kul, the Rajput alliance, the mansab ranks (and the honest small Din-i-Ilahi).',
          'Ming\u2013Qing: the Mandate of Heaven enforced through the keju ladder and the bagu wen.',
          'Aztecs: ritual and festival pricing the tribute hierarchy; Incas: the sun cult and mita reciprocity.',
          'Hence six states, six crafts \u2014 one per state, none interchangeable, each answering its own population\u2019s problem.',
        ], answer: 'legitimation = the craft that makes obedience feel right; tokens: devshirme\u2013millet\u2013Kanuni / faith-border 1501 / sulh-i-kul door / Mandate + keju / ritual pricing / sun cult + mita' },
        { q: 'Compute Suleiman\u2019s reign span from the dates 1520 to 1566, and explain what the name \u201cKanuni\u201d adds to the number.', solution: [
          'Sol. The span is plain subtraction within CE: 1566 \u2212 1520 = 46.',
          'Now, read the number: 46 years \u2014 nearly half a century \u2014 of continuous, personal rule at the empire\u2019s height.',
          'Then, the name: Kanuni, \u201cthe lawgiver\u201d \u2014 the title his own world gave him.',
          'So, the claim: the legitimacy token is law itself \u2014 the sultan as the fountain of a coherent, predictable legal order.',
          'Hence 46 years is the ledger line under which that claim was built, enforced and felt \u2014 span and craft are one argument.',
        ], answer: '1566 \u2212 1520 = 46 years; \u201cKanuni\u201d makes law itself the legitimacy claim' },
        { q: 'The Safavid dates are 1501 (Tabriz) and 1514 (Chaldiran). Compute the gap between them and state what each date did to the faith-border.', solution: [
          'Sol. The gap: 1514 \u2212 1501 = 13 years from proclamation to seal.',
          'Now, 1501: at Tabriz, Ismail declares Shi\u2019a Islam the state\u2019s identity \u2014 the faith-border proclaimed.',
          'Then, 1514: at Chaldiran, the Ottoman artillery confirms the confessional line between the empires \u2014 the faith-border demonstrated.',
          'So, the two dates bracket a legitimation programme: declare, then defend; the line outlives the battle that sealed it.',
          'Hence 13 years separate the claim from its proof \u2014 and the proof made the claim permanent.',
        ], answer: '1514 \u2212 1501 = 13 years: 1501 proclaims the faith-border, 1514 seals it at Chaldiran' },
      ] },
      { level: 'L2', questions: [
        { q: 'Set out the five stages of the devshirme pipeline in order, and explain why ANY one stage removed breaks the craft.', solution: [
          'Sol. The pipeline: village \u2192 levy \u2192 conversion + training \u2192 palace school \u2192 corps or court.',
          'Now, test each link: the village supplies the boys; the levy transfers the claim to the state before inheritance can.',
          'Then, conversion and training sever the village\u2019s future on the boy (a convert does not inherit) and install the state\u2019s curriculum.',
          'So, the palace school sorts by talent; the corps or court employs \u2014 salary, uniform and ladder all the sultan\u2019s.',
          'Remove any stage and the craft leaks: keep the family tie and loyalty splits; skip the school and merit fails; skip the corps and the state starves its own army.',
          'Hence the pipeline is a single mechanism \u2014 obedience manufactured stage by stage, with no stage optional.',
        ], answer: 'village \u2192 levy \u2192 conversion + training \u2192 palace school \u2192 corps/court; each stage severs one tie and ties the sultan\u2019s \u2014 none optional' },
        { q: 'Two long reigns, two claims: compute Suleiman\u2019s span (1520\u20131566) and Kangxi\u2019s (c. 1661\u20131722), give the difference, and say what each reign\u2019s LENGTH bought its craft.', solution: [
          'Sol. Suleiman: 1566 \u2212 1520 = 46 years. Kangxi: 1722 \u2212 1661 = 61 years (standard textbook dates, verify-duty flagged).',
          'Now, the difference: 61 \u2212 46 = 15 years \u2014 Kangxi\u2019s reign runs fifteen years longer.',
          'Then, what length buys Suleiman: time to make LAW the claim \u2014 the Kanuni\u2019s code needs decades of cases to feel like nature.',
          'So, what length buys Kangxi: MEMORY \u2014 three generations know no other sovereign; the Mandate\u2019s holder becomes as fixed as the weather.',
          'Hence both reigns prove the same law: legitimacy compounds with duration \u2014 46 and 61 are not just durations but interest rates on obedience.',
        ], answer: '46 years vs 61 years (verify-duty), difference 15; Suleiman\u2019s length builds law, Kangxi\u2019s builds memory', figures: [
          { caption: 'The reign-span bars for the solution: Suleiman 1520\u20131566 = 46 years beside Kangxi c. 1661\u20131722 = 61 years (verify-duty standard dates) on one shared axis of years \u2014 bar length is the argument.', svg: wh3DF4() },
        ] },
        { q: 'The Mandate of Heaven explains both obedience AND dynastic replacement. Show how, using the Qing\u2019s 1644 accession as the worked case.', solution: [
          'Sol. The Mandate is one instrument with two readings: authorisation while just, withdrawal when unjust.',
          'Now, the obedience side: as long as the dynasty holds the Mandate, obeying it is obeying Heaven \u2014 the claim needs no further proof.',
          'Then, the replacement side: lost battles, failed harvests and unrest read as Heaven\u2019s withdrawal \u2014 the dynasty\u2019s fall is Heaven\u2019s verdict, not a crime.',
          'So, 1644: the Ming falls; the Qing \u2014 Manchu, foreign by blood \u2014 claims the SAME Mandate, and the doctrine tells scholars how to read the transfer.',
          'Hence the portability: the Mandate legitimates the OFFICE, not the family \u2014 which is why one conquest dynasty could inherit the claim whole.',
        ], answer: 'authorisation justifies obedience; withdrawal justifies replacement \u2014 in 1644 the Qing inherited the same Mandate because the office, not the family, is what Heaven warrants' },
      ] },
      { level: 'L3', questions: [
        { q: 'The Taj arithmetic: Akbar dies in 1605; the build starts in 1632; it completes in 1653. Compute both gaps and explain what the pair of numbers argues.', solution: [
          'Sol. Gap one: 1632 \u2212 1605 = 27 \u2014 from Akbar\u2019s death to the first stone.',
          'Now, gap two: 1653 \u2212 1632 = 21 \u2014 the build\u2019s own span, first stone to completion.',
          'Then, read the pair: 27 years after the wide door\u2019s maker died, his LINE still commands the empire\u2019s surplus.',
          'So, the 21-year span shows the commitment surviving seasons and reigns \u2014 legitimation architecture is a fiscal choice, not a gesture.',
          'Hence the marble argues two things at once: the dynasty endures (27) and it can commit (21) \u2014 both legible in dates any reader can check.',
        ], answer: '27 = 1632 \u2212 1605; 21 = 1653 \u2212 1632 \u2014 the dynasty endures and can commit, argued in two checkable numbers', figures: [
          { caption: 'The Taj timeline for the solution: Akbar dies 1605; the build starts 1632 \u2014 a gap of 27 years; the build runs 1632\u20131653 \u2014 a span of 21 years.', svg: wh3DF5() },
        ] },
        { q: 'The Din-i-Ilahi was proclaimed in 1582 and Akbar died in 1605. Compute the gap, and give the HONEST framing of the experiment\u2019s reach.', solution: [
          'Sol. The gap: 1605 \u2212 1582 = 23 years from proclamation to the emperor\u2019s death.',
          'Now, the honest census: the order attracted only about 17\u201318 disciples \u2014 a small court circle.',
          'Then, the framing: not a mass religion, never a creed with villages attached \u2014 a probe at the design space, not the empire\u2019s working craft.',
          'So, the empire\u2019s real legitimacy ran through sulh-i-kul, the Rajput alliance and the mansab \u2014 what the state RELIES on, not what it plays with.',
          'Hence 23 years is the experiment\u2019s whole window \u2014 and the ledger\u2019s honesty is part of the lesson\u2019s method: count the disciples, then judge the craft.',
        ], answer: '1605 \u2212 1582 = 23 years; a court circle of about 17\u201318 disciples \u2014 an experiment, not the working craft', figures: [
          { caption: 'The Din-i-Ilahi gap chart for the solution: proclaimed 1582, Akbar dies 1605 \u2014 23 years \u2014 with the honest census boxed: about 17\u201318 disciples, not a mass religion.', svg: wh3DF6() },
        ] },
        { q: 'The no-year-zero witness: compute the span from Constantinople\u2019s fall in 1453 to this writing in 2026, and explain why the chapter keeps the number visible.', solution: [
          'Sol. Both years are CE, so plain subtraction holds: 2026 \u2212 1453 = 573.',
          'Now, why \u201cwitness\u201d: the number marks the chapter\u2019s era \u2014 the land empires\u2019 world opens at 1453 and we read it 573 years later.',
          'Then, the discipline: dates are checkable, so the chapter\u2019s claims can be audited \u2014 legitimation is argued in numbers as well as stones.',
          'So, the craft of history keeps its arithmetic honest: spans, gaps and censuses are recomputed, not recited.',
          'Hence 573 years \u2014 the no-year-zero witness kept visible, the chapter\u2019s own legitimacy claim about its own evidence.',
        ], answer: '2026 \u2212 1453 = 573 years \u2014 the chapter\u2019s era-span, kept visible as a checkable witness' },
      ] },
      { level: 'L4', questions: [
        { q: 'The Ottoman pair \u2014 devshirme and millet \u2014 points in opposite directions: one extracts, one grants autonomy. Explain why the OPPOSITE pair is coherent as a single legitimacy craft.', solution: [
          'Sol. Name the directions first: devshirme extracts sons from subject communities; millet returns autonomy to those same communities\u2019 internal life.',
          'Now, the coherence: the two strike ONE bargain at two levels \u2014 the community keeps its law and schools; the sultan takes some sons for corps and court.',
          'Then, the audience differs: the millet addresses the community\u2019s leadership (clergy become officers of the community); the devshirme addresses the state\u2019s need for a bound elite.',
          'So, the exchange is legible on both sides: autonomy and protection for loyalty and revenue; a career for a severed village tie.',
          'Hence opposites compose: extraction without autonomy breeds revolt, autonomy without extraction starves the state \u2014 the pair is one contract, not two policies.',
        ], answer: 'one bargain at two levels \u2014 autonomy for the community, bound careers for the taken sons; each leg pays for the other' },
        { q: 'Show that sulh-i-kul is a FISCAL instrument as much as a moral one: trace how the wide door, the Rajput alliance and the mansab lower the cost of ruling.', solution: [
          'Sol. Begin with the ledger: every enemy left outside the payroll must be fought; every elite folded inside it collects revenue and fields troops instead.',
          'Now, the door: hiring across confessions doubles the talent pool the court can draw on \u2014 Persian scribes, Jain financiers, Rajput commanders.',
          'Then, the Rajputs: alliance converts conquest\u2019s costliest opponent into the nobility\u2019s own stakeholder \u2014 marriages, high command, homelands governed as imperial officers.',
          'So, the mansab: one rank ladder for all factions \u2014 status itself becomes something only the emperor mints, so honour flows from the centre, not the sect.',
          'Hence sulh-i-kul pays for itself: legitimacy by incorporation is cheaper than legitimacy by suppression \u2014 which is why the wide door is statecraft, not sentiment.',
        ], answer: 'the door widens the talent pool, the Rajputs convert enemies to stakeholders, the mansab makes honour imperial-only \u2014 incorporation is cheaper than suppression' },
        { q: 'Both American states legitimated without alphabetical writing. Compare the Aztec and Inca mechanisms \u2014 what each substitutes for the archive, and where each is strongest.', solution: [
          'Sol. State the shared problem: obligations and claims must be recorded, published and honoured \u2014 with no alphabet, the medium must be staged.',
          'Now, the Aztec substitution: the ritual calendar PUBLISHES the tribute schedule \u2014 festival as gazette, presentation as receipt, honour as audit.',
          'Then, the Inca substitution: the quipu cords CARRY the arithmetic \u2014 households owed, labour served, stores held \u2014 while storehouses and roads display the state\u2019s competence.',
          'So, strength differs: Aztec ritual is strongest where conquered towns must be kept legible and awed; Inca reciprocity is strongest where labour must be mobilised at landscape scale and honoured in return.',
          'Hence two substitutions for the archive \u2014 ceremony and cord \u2014 each matched to its own terrain, and neither weaker than paper at its own task.',
        ], answer: 'Aztec: the festival calendar is the archive and the receipt; Inca: quipu cords carry the arithmetic \u2014 ceremony for tribute towns, reciprocity for the Andes' },
      ] },
      { level: 'L5', questions: [
        { q: 'Write the fiscal-military loop for ONE empire of your choice from the chapter \u2014 guns, taxes, administrators, legitimacy \u2014 naming its actual institutions at each station.', solution: [
          'Sol. Choose the Ottomans and walk the circuit station by station.',
          'Guns: the Janissary corps \u2014 the standing infantry at the core of the empire\u2019s force.',
          'Taxes: the revenue system over the empire\u2019s subjects \u2014 collected where the millet\u2019s contracted communities and provinces make collection administrable.',
          'Administrators: the devshirme pipeline\u2019s graduates \u2014 palace-schooled men whose careers belong to the sultan alone.',
          'Legitimacy: Kanuni\u2019s law and the millet\u2019s protection \u2014 obedience to the sultan feels like obedience to an ordered legal world.',
          'Hence the loop closes: legitimacy keeps taxes collectable; taxes buy the corps; the corps guards the law \u2014 and the levy staffs the whole circuit.',
        ], answer: 'Janissaries \u2192 revenue \u2192 devshirme administrators \u2192 Kanuni law + millet protection \u2192 collectable taxes \u2192 back to guns \u2014 the circuit closed with named institutions' },
        { q: 'The census says one craft per state, none interchangeable. Defend BOTH halves of the claim \u2014 why one, and why none transferable \u2014 using two concrete mismatches as evidence.', solution: [
          'Sol. Take the halves in turn: why each state needs ONE dominant craft, and why the crafts do not trade.',
          'Now, why one: a legitimacy craft must be uniform enough to feel like nature \u2014 mixed tokens would advertise the throne\u2019s doubt.',
          'Then, mismatch one: the bagu wen presupposes a written classical canon and a career ladder \u2014 it cannot price an Aztec tribute list delivered in ritual.',
          'Then, mismatch two: the sun cult presupposes a temple-state\u2019s stores to honour the sun\u2019s descendant \u2014 it cannot outbid the Mandate where a million candidates sit examinations.',
          'So, each craft is glued to its population\u2019s problem: frontier, confession, terrain, literacy \u2014 the problem, not the ruler\u2019s taste, selects the craft.',
          'Hence the census holds: six problems, six solutions, no loanable legitimacy \u2014 the map\u2019s boxes cannot be shuffled.',
        ], answer: 'one craft because legitimacy must feel like nature; none transferable because each presupposes its own population\u2019s canon, terrain and frontier \u2014 two mismatches shown' },
      ] },
      { level: 'L6', questions: [
        { q: 'Chapter-closing essay: \u201cThe land empires on the eve of the oceanic turn.\u201d Using the 573-year witness (1453 to 2026), the Taj arithmetic (27, 21), Kangxi\u2019s span (61, verify-duty) and the craft census, write the assessment the whole chapter has been building toward \u2014 strength, seam and successor problem.', solution: [
          'Sol. The essay\u2019s spine: the empires of 1453\u2019s world were COMPLETE \u2014 and completeness is precisely where the seam lies.',
          'Now, the strength: by the census, each state had solved its own obedience problem \u2014 levy and law, faith-border, wide door, Mandate ladder, ritual pricing, reciprocity \u2014 and each sat inside a working fiscal-military loop.',
          'Then, the arithmetic as evidence: 27 years after Akbar, the line still spends on marble; 21 years of build argue a treasury that can commit; 61 years of Kangxi argue a throne that outlasts memory \u2014 these are states at their confidence\u2019s peak, 573 years behind our witness.',
          'So, the seam: every craft is calibrated to a LAND empire\u2019s problems \u2014 countable households, controllable frontiers \u2014 and the pastoral and forest worlds already show where the census thins.',
          'Then, the successor problem: the oceanic turn moves wealth, power and information onto routes none of the six crafts were built to tax or patrol \u2014 the examination orthodoxy trains the wrong mastery, the levy\u2019s geography fades, the tribute ledger meets ships.',
          'Hence the chapter\u2019s verdict: the land empires were not weak \u2014 they were finished, each a complete answer to a question the ocean was about to replace; the seam is not decay but design, and the successor problem is ours to name in the next chapter.',
        ], answer: 'complete crafts + working loops = peak confidence; the seam is design calibrated to land \u2014 the oceanic turn replaces the questions; verdict argued from 573, 27, 21, 61 and the census' },
      ] },
    ] },
  ],
}

export const chapter3: Chapter = {
  number: 3,
  slug: 'land-based-empires',
  title: 'Land-Based Empires',
  summary:
    'The land empires of 1450-1750 run without the ocean: the gunpowder thrones of the Ottomans, Safavids and Mughals; Ming-Qing China and its tribute world; the two American counter-cases the ocean-crossers met, the Aztec tribute empire and the Inca four-quarters state; and the legitimation craft every one of them practised \u2014 art, religion, and the exam hall.',
  status: 'complete',
  lessons: [lessonWh301, lessonWh302, lessonWh303, lessonWh304],
  plannedLessons: [],
}
