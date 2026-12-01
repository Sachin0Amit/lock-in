import type { Lesson, Block } from '../../../src/data/library/types'

/* part-wh404 — seat 4.4 'The Land and Sea Route Comparison' (HSS RUN 7, task 7-d)
 * Staged saves: helpers + figures first, then body sections, quiz, exercises. */

const c44 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f44 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const wh4DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const wh4DTxt = (x: number, y: number, s: string, size = 13, color = c44.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f44}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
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
