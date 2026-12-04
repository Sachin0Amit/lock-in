import type { Lesson, Block } from '../../../src/data/library/types'

/* part-wh502 — seat 5.2 'The Columbian Exchange' (HSS RUN 8, task 8-2)
 * Staged saves: helpers + figures first, then body sections, quiz, exercises. */

const c52 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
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
const termsBlocks: Block[] = [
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
const formulaBlocks: Block[] = [
  { kind: 'formula', name: 'The disease toll', latex: '0.40 \\times 200000 = 80000', note: 'smallpox in 1520 killed an estimated 40 percent of the 200,000 inside Tenochtitlan — 80,000 dead the year before the city fell' },
  { kind: 'formula', name: 'The growth share', latex: '12\\% \\le s \\le 25\\%', note: 'the potato credited with 12 to 25 percent of Afro-Eurasian population growth across the 200-year window from 1700 to 1900 — and 47 percent of the urbanization increase' },
  { kind: 'formula', name: 'The term gap', latex: '1972 - 1492 = 480', note: 'Crosby named the Columbian exchange 480 years after the 1492 landfall' },
  { kind: 'formula', name: 'The fall gap', latex: '1521 - 1492 = 29', note: 'Tenochtitlan fell 29 years after the landfall, one year after the smallpox toll of 1520' },
  { kind: 'formula', name: 'The band law', latex: '80 \\le d \\le 95', note: 'the honest band for the Indigenous reduction, with about 90 percent reached within 150 years of 1492 (1492 + 150 = 1642)' },
]

/* --- 8. quiz --- */
const quizBlocks: Block[] = [
  { kind: 'quiz', title: 'Self-check quiz', items: [
    { q: 'The name for the whole two-way traffic — goods, germs and people between the Americas and Afro-Eurasia — was coined in 1972, 480 years after the landfall, by \u2026', options: ['Alfred Crosby, whose 1972 book named the Columbian exchange as one biological system', 'Vasco da Gama, who named it on his return from Calicut in 1498', 'Adam Smith, who described the exchange in his 1776 analysis of commerce', 'Christopher Columbus, who coined the term in the log of his first voyage'], answer: 0, explain: 'Crosby coined the Columbian exchange in 1972 — 1972 − 1492 = 480 years after the landfall — and the name\u2019s power is the unity it claims: goods, germs and people as one system. Da Gama\u2019s 1498 voyage belongs to the Indian Ocean lane, not the naming. Smith\u2019s commerce is economic, not biological, and Columbus recorded landfalls, not the two-way system that centuries of traffic would reveal.' },
    { q: 'In 1520, the year before Tenochtitlan fell, a single disease killed an estimated 40 percent of the 200,000 people inside the city — 80,000 dead. Which disease?', options: ['influenza, carried by the voyage\u2019s livestock', 'malaria, released from the valley wetlands', 'measles, arriving with the besieging army\u2019s tents', 'smallpox — the deadliest of the Old World diseases, 0.40 × 200,000 = 80,000'], answer: 3, explain: 'Smallpox led the catastrophe: in 1520 it killed an estimated 40 percent of the 200,000 inside Tenochtitlan — 0.40 × 200,000 = 80,000 — the year before the city fell. The other options name real Old World diseases, but none carries the pinned toll; the exam expects smallpox named first among the agents of the 80 to 95 percent Indigenous reduction.' },
    { q: 'Which crop heads the west-to-east list — the American grain that crossed everywhere as a staple of Afro-Eurasian diets?', options: ['wheat, the Old World\u2019s own staple grain', 'maize, the American grain that crossed everywhere', 'coffee, the Ethiopian shrub that went west', 'sugarcane, the plantation crop of the Atlantic system'], answer: 1, explain: 'Maize headlines the west-to-east list — the American grain adopted across Afro-Eurasia as a staple wherever it landed, the other staple dividend beside the potato. Wheat, coffee and sugarcane all ran the opposite direction, east to west: wheat as the settlers\u2019 grain, coffee from the Old World, and sugarcane as the plantation crop the Atlantic system would organize.' },
    { q: 'Scholars credit one American crop with 12 to 25 percent of Afro-Eurasian population growth from 1700 to 1900, and 47 percent of its urbanization increase. Which?', options: ['cacao, the drink crop of the elite', 'tobacco, the cash crop of the colonies', 'the potato — 12 to 25 percent of the growth, 47 percent of the urbanization increase', 'the turkey, the American bird of the eastward list'], answer: 2, explain: 'The potato dividend: across the 200-year window from 1700 to 1900, scholars credit the potato with 12 to 25 percent of Afro-Eurasian population growth and 47 percent of the urbanization increase — calories grown where Old World grains failed. Cacao and tobacco were valuable but minor feeders of population, and the turkey never fed two continents\u2019 growth.' },
    { q: 'The exchange\u2019s dark mirror ran the other way: which disease likely traveled west to east, possibly with Columbus\u2019s crew, as the return leg of the germ traffic?', options: ['syphilis, the return leg that struck Afro-Eurasia', 'smallpox, already the catastrophe of the Americas', 'malaria, riding the ships\u2019 water casks west', 'typhus, bred in the besieged cities of Mexico'], answer: 0, explain: 'Syphilis is the return leg: it likely traveled west to east, possibly with Columbus\u2019s crew — the one devastating disease the Americas apparently gave back, the exact mirror of smallpox\u2019s east-to-west catastrophe in direction though not in toll. Smallpox ran the opposite direction, and malaria and typhus are Old World diseases of the east-to-west traffic, not the return leg.' },
  ] },
]

/* --- 9. exercises (LAST block) --- */
const exerciseBlocks: Block[] = [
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
    ...termsBlocks,
    ...formulaBlocks,
    ...quizBlocks,
    ...exerciseBlocks,
  ],
}
