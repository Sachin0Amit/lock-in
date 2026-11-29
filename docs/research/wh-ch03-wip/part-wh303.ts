import type { Lesson } from '../../../src/data/library/types'

const c33 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f33 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const wh3CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const wh3CTxt = (x: number, y: number, s: string, size = 13, color = c33.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f33}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const wh3CLine = (x1: number, y1: number, x2: number, y2: number, color = c33.ink, w = 2.5, dash = ''): string =>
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
  b.push(wh3CArrow(560, 208, 449, 240, c33.amber, 2.5))
  b.push(wh3CArrow(180, 208, 291, 240, c33.amber, 2.5))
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
  b.push(wh3CTxt(370, 390, 'tribute in goods flows inward — the Triple Alliance of 1428', 12, c33.ink))
  return wh3CSvg(740, 430, 'The valley map: Lake Texcoco with the island capital Tenochtitlan, founded about 1325, its allies Texcoco and Tlacopan, chinampa plots, and tribute arrows flowing inward under the Triple Alliance of 1428', b)
}

/* F2 — Tawantinsuyu: Cusco as hub, the four quarters, the road spokes */
const wh3CF2 = (): string => {
  const b: string[] = []
  b.push(wh3CBox(185, 12, 370, 44, c33.panel, c33.ink))
  b.push(wh3CTxt(370, 30, 'Tawantinsuyu — the four quarters together', 12.5, c33.ink, 'middle', '700'))
  b.push(wh3CTxt(370, 48, 'Pachacuti, the ninth Sapa Inca, r. 1438–1471', 11.5, c33.tealInk))
  b.push(wh3CLine(300, 205, 180, 150, c33.tealInk, 2.4, '6 5'))
  b.push(wh3CLine(440, 205, 560, 150, c33.tealInk, 2.4, '6 5'))
  b.push(wh3CLine(300, 275, 180, 330, c33.tealInk, 2.4, '6 5'))
  b.push(wh3CLine(440, 275, 560, 330, c33.tealInk, 2.4, '6 5'))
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
  b.push(wh3CLine(80, 140, 660, 140, c33.ink, 5))
  const px = [140, 220, 300, 380, 460, 540]
  px.forEach((x) => {
    b.push(wh3CLine(x, 140, x, 300, c33.tealInk, 2.2))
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
  b.push(wh3CLine(100, 90, 640, 90, c33.red, 2.2))
  b.push(wh3CLine(100, 84, 100, 96, c33.red, 2.2))
  b.push(wh3CLine(640, 84, 640, 96, c33.red, 2.2))
  b.push(wh3CTxt(370, 78, '196 years — founding to fall', 12.5, c33.red, 'middle', '700'))
  b.push(wh3CLine(100, 118, 384, 118, c33.amber, 2.2))
  b.push(wh3CLine(100, 112, 100, 124, c33.amber, 2.2))
  b.push(wh3CLine(384, 112, 384, 124, c33.amber, 2.2))
  b.push(wh3CTxt(242, 108, '103 years', 11.5, c33.amber, 'middle', '700'))
  b.push(wh3CLine(384, 118, 640, 118, c33.orange, 2.2))
  b.push(wh3CLine(640, 112, 640, 124, c33.orange, 2.2))
  b.push(wh3CTxt(512, 108, '93 years — alliance to fall', 11.5, c33.orange, 'middle', '700'))
  b.push(wh3CLine(80, 180, 680, 180, c33.ink, 3))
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
  b.push(wh3CLine(70, 170, 720, 170, c33.ink, 2.5))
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
    { kind: 'figure', caption: 'Figure 1. The valley map. Lake Texcoco with the island capital Tenochtitlan (founded c. 1325), its chinampa plots, the allied shore towns Texcoco and Tlacopan, and tribute in goods flowing inward — the Triple Alliance of 1428 drawn as a system.', svg: wh3CF1() },
    { kind: 'para', text: 'In 1428 the lake politics crystallised into the Triple Alliance of Tenochtitlan, Texcoco and Tlacopan — the state the ocean-crossers would later call the Aztec Empire. Read its constitution honestly: it was an alliance, loose by design, of three cities that had conquered the valley towns around them and levied tribute rather than rebuilding every province in their own image. Conquered cities paid tribute in goods — cloth, food and luxury items among them — on schedules the centre published and enforced. The empire was alliance-based, tribute-led and ritual-backed: it converted the valley’s surplus into the capital’s grandeur and the capital’s awe into the leverage that kept the tribute flowing. No single code of law ran every town; a network of obligations did. That looseness is not a weakness in the design — it is the design, and in section five we will price it against the Inca alternative.' },
    { kind: 'para', text: 'So the Aztec revenue identity is simple to state: the empire taxed GOODS. A conquered town that obeyed kept its rulers and paid its quota; a town that refused met the alliance’s army. Revenue arrived as commodities and the centre consumed them in ceremony, wages and war. The chinampas sit at the bottom of that system as its calorie engine — over 200,000 people fed from engineered plots — and the tribute system sits on top as its wealth engine. Figure 1’s inward arrows are the whole fiscal theory of the state: production at the rim, consumption and ritual at the centre, and the alliance’s armies keeping the arrows one-way.' },

    { kind: 'heading', text: 'Tawantinsuyu: the four quarters' },
    { kind: 'para', text: 'Now the Andes, where the solution inverted every Aztec choice. The kingdom of Cusco became an empire under Pachacuti — Pachacuti Inca Yupanqui, the ninth Sapa Inca — who reigned from 1438 to 1471. Reign-span first: 1471 − 1438 = 33 years. In those 33 years the transformation ran from highland kingdom to Tawantinsuyu — “the four quarters together” — an empire that organised every subject place into one of four quarters around Cusco. Note the decade arithmetic, because it makes the two American cases a controlled experiment: Pachacuti took the throne in 1438, just 1438 − 1428 = 10 years after the Triple Alliance formed. Two states, two continents, one decade apart, each betting everything on a different theory of rule.' },
    { kind: 'para', text: 'Figure 2 draws Tawantinsuyu the way its own administrators would have recognised it: Cusco as the hub, and from the hub four spokes — Chinchaysuyu the northwest quarter, Antisuyu the northeast along the Andes, Contisuyu the southwest toward the sea, Collasuyu the southeast and largest. The spokes are not decorative; they are the Qhapaq Nan, the Great Inca Road, a network that reached about 40,000 km and crossed the territory of six modern nations. Roads at that scale are the empire made physical: they carry armies, relays of porters, cords of information and the mita gangs that maintain the system. A quarter is, in administrative fact, whatever the road can reach — and the road reached nearly everything.' },
    { kind: 'figure', caption: 'Figure 2. The four quarters. Cusco as hub, the Qhapaq Nan’s road spokes running to Chinchaysuyu, Antisuyu, Contisuyu and Collasuyu — about 40,000 km across six modern nations, with the mita that built and staffed them.', svg: wh3CF2() },
    { kind: 'para', text: 'The Inca revenue identity inverts the Aztec one: Tawantinsuyu taxed BODIES, not goods. The mita was the labour tax under which the head of every household owed rotating labour to the state — a turn on the roads, a season with the army, a shift in the storehouses. Where Tenochtitlan demanded a shipment of goods and let the town govern itself, Cusco demanded work and administered the workers. The state that receives labour must plan for it, so the Inca state became the storehouse state: vast, graded, counted storehouses sited along the roads, stocked by mita production and drawn down by the state’s own armies, works and relief gestures. The census that ran the whole machine was kept, in the absence of writing, on the knotted cords of the next section. Figure 2’s bottom line is the chain to hold: census → quipu → mita → road.' },

    { kind: 'heading', text: 'Running an empire without writing' },
    { kind: 'para', text: 'Every empire in this chapter before this one kept its ledger in ink. Tawantinsuyu kept its ledger in knots. The quipu is a records instrument: a main cord from which pendant cords hang, each cord carrying knots of defined types — long knots for digits, figure-eight knots for ones — combined with colours and twist directions so that a single cord can carry a number, the class of item counted, and the place it belongs. Quipus recorded censuses, stores and accounts: how many tributary households a province held, how much cloth and maize a storehouse held, what the balance was after the season’s draw-down. The specialists who made and read them, the quipucamayocs — keepers of the knots — were civil servants in everything but name, trained, attached to provinces and treasuries, and answerable for the count.' },
    { kind: 'figure', caption: 'Figure 3. The quipu anatomy. A main cord with pendant cords carrying long knots, figure-eight knots and colour-sorted clusters; read aloud by the quipucamayoc, the keeper of the knots — censuses, stores and accounts without writing.', svg: wh3CF3() },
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
    { kind: 'figure', caption: 'Figure 4. The comparison chart. The Aztec tribute empire beside Inca Tawantinsuyu across founding, span, revenue, administration and legitimation — tribute in goods against the mita labour tax, loose alliance against vertical administration.', svg: wh3CF4() },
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
            wh3CLine(70, 100, 710, 100, c33.ink, 2.5),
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
