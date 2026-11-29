import type { Lesson } from '../../../src/data/library/types'

const c31 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f31 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const wh3ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const wh3ATxt = (x: number, y: number, s: string, size = 13, color = c31.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f31}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const wh3ALine = (x1: number, y1: number, x2: number, y2: number, color = c31.ink, w = 2.5, dash = ''): string =>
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
  b.push(wh3ALine(566, 58, 566, 94, c31.red, 4, '6 4'))
  b.push(wh3ATxt(558, 52, 'the chain', 11.5, c31.red, 'end'))
  b.push(wh3ALine(178, 104, 178, 336, c31.ink, 3))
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
  b.push(wh3AArrow(598, 118, 452, 86, c31.amber, 2.4))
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
  b.push(wh3AArrow(56, 172, 612, 172, c31.ink, 2.6))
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
  b.push(wh3ALine(70, 190, 580, 190, c31.ink, 2.4))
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
    { kind: 'figure', caption: 'Figure 1. The Constantinople siege panel: the Theodosian land walls with Orban\u2019s cannon positions, the chain boom across the Golden Horn, and the fleet dragged overland on greased logs on 22 April to bypass it. The siege ran 6 April to 29 May 1453 \u2014 (30 \u2212 6) + 29 = 53 days, exclusive of the start day \u2014 and the city fell to Mehmed II, aged 21.', svg: wh3AF1() },
    { kind: 'heading', text: 'Safavids and Mughals: the siblings' },
    { kind: 'para', text: 'The second throne was declared, not besieged. In 1501 the young Ismail I entered Tabriz, proclaimed the city his capital, took the title of Shah and made the Shi\u2019a confession the business of his new state \u2014 a declaration that set the Safavid Empire apart from its Sunni neighbors at the moment of birth. The Safavids ruled as a dynasty of the sword: their power rode on confederated cavalry tribes, and their founding, unlike the Ottoman proof, involved no cannon at all. From that founding to the dynasty\u2019s end in 1736 the Safavid span runs 235 years \u2014 1736 \u2212 1501 = 235 \u2014 but the test that fixed its military future arrived only 13 years in.' },
    { kind: 'para', text: 'The test was Chaldiran, fought on 23 August 1514: Selim I brought Ottoman field artillery and Janissary matchlocks against Shah Ismail I\u2019s cavalry, and the charge broke against positioned guns and volley fire. This is the gunpowder lesson in its purest form \u2014 field artillery plus matchlocks beat a cavalry charge \u2014 and it was taught by the Safavids\u2019 own defeat. In 13 years, 1514 \u2212 1501 = 13, the youngest of the three empires had met the gunpowder standard first, and failed it. The Safavids drew the conclusion in statecraft rather than in siege trains: they never rebuilt themselves around artillery the way their rivals had, and Chaldiran fixed a frontier that outlasted the campaign by centuries.' },
    { kind: 'para', text: 'Chaldiran\u2019s consequences ran wider than the battlefield. The battle fixed a frontier between the Ottoman and Safavid spheres that was also, from that day forward, a frontier between the Sunni and Shi\u2019a worlds \u2014 the military verdict hardened into the religious geography the region still carries. Notice, too, what the defeat protected: the Safavid state lost the field but kept the throne, the capital and the faith of its founding, and the dynasty that survived 23 August 1514 went on to rule for another 222 years of its 235-year span. A founding proof, this chapter keeps insisting, is whatever event shows the new state can endure the gunpowder age \u2014 and Chaldiran proves it from the losing side: endurance, not victory, is the Safavids\u2019 demonstration.' },
    { kind: 'para', text: 'The third proof went the other way. On 21 April 1526, at Panipat, Babur \u2014 a Timurid campaigning out of Kabul \u2014 met Ibrahim Khan Lodi\u2019s much larger Delhi army and beat it with matchlockmen and field artillery placed behind a wagon-anchored line. Cavalry numbers lost to positioned gunfire; the Mughal Empire counts its founding from that afternoon. Notice what the date carries: 1453 \u2192 1526 is 73 years \u2014 1526 \u2212 1453 = 73 \u2014 so the third proof lands exactly 73 years after the first, within living memory of gunpowder\u2019s arrival on the world stage.' },
    { kind: 'para', text: 'From founding proof to organizer took the Mughals 30 years: 1526 \u2192 1556 = 30, and in 1556 Akbar \u2014 a teenager, like Mehmed II and Ismail before him \u2014 acceded to a throne still being fought for. Akbar reigned 1556\u20131605, a span of 49 years \u2014 1605 \u2212 1556 = 49 \u2014 long enough to build the institutions the conquest alone could not: a single revenue system, a policy of absorbing rather than purging the defeated, and the mansabdari, the ranked nobility that this lesson unpacks below. Where the Safavids organized around faith and the Ottomans around the sultan\u2019s household, the Mughals organized around a table of ranks.' },
    { kind: 'para', text: 'There is a pattern inside these dates worth naming: the teenage throne. Mehmed II was 21 at the walls; Ismail I was a young adolescent when he proclaimed himself Shah at Tabriz in 1501; Akbar was a teenager when he acceded in 1556 to a throne still contested. In the older state-forms a minor on the throne meant dissolution \u2014 the regents and the cousins took over. In the gunpowder empires a young sovereign could be the strongest fact about a reign, because the machinery \u2014 treasury, army, levy \u2014 ran on rails the founding had already laid. The youthful founders are not decoration in this story; they are evidence of what kind of state it had become.' },
    { kind: 'para', text: 'Set the three proofs side by side and the pattern is hard to miss \u2014 Figure 2 does exactly that on one axis. Each proof is gunpowder answering an older military form; each founding year sits inside a 73-year window; and each empire then spent the following half-century converting a battlefield advantage into taxation, staffing and law. The siblings\u2019 divergence matters as much as their similarity: the Ottomans and the Mughals were founded and consolidated by the gun, while the Safavids, checked at Chaldiran, built a 235-year state around cavalry, faith and administration instead. The proof is necessary; what each dynasty does after the proof is what makes an empire.' },
    { kind: 'figure', caption: 'Figure 2. The three-thrones timeline: Constantinople 1453, Safavid Tabriz 1501 with Chaldiran 1514 ticked between, Suleiman\u2019s accession 1520, Panipat 1526, Akbar 1556 and the Taj begun 1632 \u2014 with the 67, 73 and 30-year gaps labelled above the axis and the 13, 49 and 27-year gaps below it.', svg: wh3AF2() },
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
    { kind: 'figure', caption: 'Figure 3. The devshirme pipeline: village levy of Balkan Christian boys, conversion and training, palace school, then the two exits \u2014 the Janissary corps and the imperial administration. The system peaked across the 15th and 16th centuries, the two centuries in which it staffed both the sword and the ledger of the Ottoman state.', svg: wh3AF3() },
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
    { kind: 'figure', caption: 'Figure 4. The three-empire comparison chart: founding proof (1453, 1501, 1526), span census (Suleiman 46 years, Safavids 235, Akbar 49), administration (devshirme, the shah\u2019s court and cavalry chiefs, mansabdari) and legitimation craft. One gunpowder engine; three settlements of faith and law.', svg: wh3AF4() },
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
