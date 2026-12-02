import type { Chapter, Lesson } from '../../../types'

/**
 * World History — chapter 2 "The World Before 1200" — COMPLETE (3 of 3).
 *
 * OPENED and CLOSED COMPLETE by HSS RUN 3 (2026-11-28, the 22:35 IST fire)
 * in ONE first-wave whole-chapter swarm: 2.1 'The First Farmers and
 * Cities' (wh201, 66/66, 7,091 words), 2.2 'The Classical World: Greece
 * and Rome' (wh202, 71/71, 8,379 words) and 2.3 'The Silk Roads and the
 * Medieval World' (wh203, 62/62, 7,168 words, the chapter-closing seat).
 * The census reconcile per the pointer's step (a): the two leak lines
 * ('Consequences of Industrialization' — ch.7's register; 'Gs-iii:
 * Agriculture - Major Crops And Cropping Patterns, Irrigation' — the
 * Geography book's) are trimmed; the honest census is the three lessons
 * below, with the summary's '1200 starting line' beat carried as lesson
 * 2.3's closing load.
 *
 * PROVENANCE: ground = the run's reference-scan-first pass (v9.2
 * amendment 9): the banked HUMANITIES_TOC_SURVEY.md book records (Strayer
 * & Nelson's Vol-1 arc), the NCERT open-canon register (Themes in World
 * History, class 11 — curl blocked, ground via official text in search),
 * and the live web ground (Uruk/Met+Getty, the Great Pyramid, the Silk
 * Road's 130 BCE-1453 CE arc, Trajan's 117 peak, Cleisthenes 508/507, the
 * Abbasids 750/762/1258, Talas 751, the Song world of 1200) — every URL
 * and page in docs/project/SOURCE_LOG.md under the HSS RUN 3 block.
 * Every ARITHMETIC fact is brute-force pinned in
 * docs/research/wh-ch02-wip/pin_check_wh201.py (39/39 ALL GREEN) and
 * re-pinned by scripts/verify-wh-ch02.ts against THIS file.
 * STUDY-NEVER-REPRODUCE absolute: every roster, figure, Illustration,
 * quiz item and exercise below is OUR OWN.
 */
/* ================================================================== */
/* lesson 2.1 — from docs/research/wh-ch02-wip/part-wh201.ts            */
/* ================================================================== */
const c21 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f21 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const wh2ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const wh2ATxt = (x: number, y: number, s: string, size = 13, color = c21.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${f21}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const wh2ALine = (x1: number, y1: number, x2: number, y2: number, color = c21.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const wh2ABox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const wh2ARect = (x: number, y: number, w: number, h: number, fill: string, stroke: string): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const wh2ADot = (x: number, y: number, color = c21.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const wh2AArrow = (x1: number, y1: number, x2: number, y2: number, color = c21.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}

/* wh2A figure functions                                               */

/* Figure 1 body: the four river valleys, schematic map */
const wh2AF1 = (): string => {
  const b: string[] = []
  b.push(wh2ABox(180, 12, 280, 40, c21.panel, c21.ink))
  b.push(wh2ATxt(320, 38, 'The four first-city valleys', 13.5, c21.ink))
  const rows: Array<{ y: number; river: string; cities: Array<[number, string, string, string]> }> = [
    { y: 92, river: 'Tigris\u2013Euphrates', cities: [[250, 'Uruk c. 3200 BCE', 'largest + first writing', c21.teal], [430, 'Ur', '', c21.ink]] },
    { y: 178, river: 'Nile', cities: [[230, 'Memphis c. 3100 BCE', '', c21.ink], [400, 'Giza c. 2560 BCE', 'pyramid fields', c21.orange]] },
    { y: 264, river: 'Indus', cities: [[250, 'Harappa', '', c21.ink], [420, 'Mohenjo-daro', '', c21.ink]] },
    { y: 350, river: 'Huang He', cities: [[300, 'Anyang', 'oracle bones', c21.red]] },
  ]
  for (const row of rows) {
    b.push(wh2ATxt(20, row.y + 4, row.river, 12.5, c21.ink, 'start'))
    b.push(`<polyline points="150,${row.y} 220,${row.y - 6} 300,${row.y + 4} 380,${row.y - 4} 460,${row.y + 3} 560,${row.y - 2}" fill="none" stroke="${c21.teal}" stroke-width="1.8"/>`)
    for (const [x, top, sub, col] of row.cities) {
      b.push(wh2ADot(x, row.y, col, 5.5))
      b.push(wh2ATxt(x, row.y - 12, top, 12, col === c21.ink ? c21.ink : col))
      if (sub) b.push(wh2ATxt(x, row.y + 20, sub, 11.5, c21.amber))
    }
  }
  b.push(wh2ATxt(320, 288, 'Indus mature urban phase c. 2600\u20131900 BCE', 11.5, c21.tealInk))
  b.push(wh2ATxt(320, 382, 'Shang c. 1600\u20131046 BCE', 11.5, c21.red))
  b.push(wh2ALine(20, 404, 620, 404, c21.sep, 1.6))
  b.push(wh2ATxt(320, 424, 'Four rivers, four first cities \u2014 surplus fed the first urban states.', 12.5, c21.amber))
  return wh2ASvg(640, 440, 'Schematic map of the four first-city river valleys: Tigris-Euphrates with Uruk and Ur, Nile with Memphis and Giza, Indus with Harappa and Mohenjo-daro, Huang He with Anyang', b)
}

/* Figure 2 body: Neolithic-to-cities timeline 9000 -> 1754 BCE */
const wh2AF2 = (): string => {
  const b: string[] = []
  const y = 170
  b.push(wh2ALine(44, y, 600, y, c21.ink, 1.8))
  const marks: Array<[number, string, string, string]> = [
    [60, 'Jericho walls', 'c. 9000 BCE', c21.red],
    [250, 'Uruk largest + writing', 'c. 3200 BCE', c21.teal],
    [305, 'Narmer unifies Egypt', 'c. 3100 BCE', c21.ink],
    [440, 'Great Pyramid for Khufu', 'c. 2560 BCE', c21.orange],
    [565, 'Hammurabi\u2019s code', '1754 BCE', c21.green],
  ]
  for (const [x, nm, yr, col] of marks) b.push(wh2ADot(x, y, col, 6))
  b.push(wh2ATxt(60, y + 22, 'c. 9000 BCE', 11.5, c21.red))
  b.push(wh2ATxt(250, y + 22, 'c. 3200 BCE', 11.5, c21.tealInk))
  b.push(wh2ATxt(305, y + 44, 'c. 3100 BCE', 11.5, c21.ink))
  b.push(wh2ATxt(440, y + 22, 'c. 2560 BCE', 11.5, c21.orange))
  b.push(wh2ATxt(565, y + 22, '1754 BCE', 11.5, c21.green))
  b.push(wh2ALine(60, y - 8, 60, 156, c21.red, 1.4))
  b.push(wh2ATxt(60, 150, 'Jericho walls', 12, c21.red))
  b.push(wh2ALine(250, y - 8, 250, 104, c21.tealInk, 1.4))
  b.push(wh2ATxt(235, 96, 'Uruk largest + writing', 12, c21.tealInk))
  b.push(wh2ALine(305, y - 8, 305, 158, c21.ink, 1.4))
  b.push(wh2ATxt(305, 150, 'Narmer unifies Egypt', 12, c21.ink))
  b.push(wh2ALine(440, y - 8, 440, 104, c21.orange, 1.4))
  b.push(wh2ATxt(445, 96, 'Great Pyramid for Khufu', 12, c21.orange))
  b.push(wh2ALine(565, y - 8, 565, 158, c21.green, 1.4))
  b.push(wh2ATxt(600, 150, 'Hammurabi\u2019s code', 12, c21.green, 'end'))
  b.push(wh2AArrow(64, 56, 246, 56, c21.amber))
  b.push(wh2ATxt(155, 44, '5800 = 9000 \u2212 3200', 12.5, c21.amber))
  b.push(wh2AArrow(254, 76, 561, 76, c21.orange))
  b.push(wh2ATxt(407, 68, '1446 = 3200 \u2212 1754', 12.5, c21.orange))
  b.push(wh2ATxt(320, 250, 'From Jericho\u2019s walls to Hammurabi\u2019s code \u2014 the ladder the exercises climb.', 12.5, c21.amber))
  return wh2ASvg(640, 270, 'Neolithic-to-cities timeline from 9000 BCE Jericho to 1754 BCE Hammurabi with the 5800-year and 1446-year gaps labelled', b)
}

/* Figure 3 body: the Great Pyramid height panel */
const wh2AF3 = (): string => {
  const b: string[] = []
  const base = 290
  const h1 = 146.6 * 1.6, h2 = 138.8 * 1.6
  b.push(wh2ARect(110, base - h1, 120, h1, c21.sep, c21.ink))
  b.push(wh2ARect(330, base - h2, 120, h2, c21.panel, c21.ink))
  b.push(wh2ARect(110, base - h1, 120, h1 - h2, c21.red, c21.red))
  b.push(wh2ALine(104, base - h2, 456, base - h2, c21.orange, 1.6, '7 5'))
  b.push(wh2ATxt(170, base - h1 - 12, '146.6 m', 13.5, c21.ink))
  b.push(wh2ATxt(390, base - h2 - 12, '138.8 m', 13.5, c21.amber))
  b.push(wh2ALine(243, base - h1 + 6, 232, base - h1 + 6, c21.red, 1.4))
  b.push(wh2ATxt(247, base - h1 + 10, 'lost: 7.8 m', 12, c21.red, 'start'))
  b.push(wh2ATxt(170, base + 22, 'as built, c. 2560 BCE', 12, c21.ink))
  b.push(wh2ATxt(390, base + 22, 'today', 12, c21.amber))
  b.push(wh2ALine(80, base, 470, base, c21.ink, 1.8))
  b.push(wh2ABox(500, 120, 124, 116, c21.paper, c21.amber))
  b.push(wh2ATxt(562, 146, 'over 2 million', 12, c21.amber))
  b.push(wh2ATxt(562, 166, 'limestone', 12, c21.amber))
  b.push(wh2ATxt(562, 186, 'blocks', 12, c21.amber))
  b.push(wh2ATxt(562, 210, 'Khufu\u2019s tally', 11.5, c21.ink))
  b.push(wh2ATxt(320, 336, 'A census of labour: over two million blocks set by an organised state.', 12.5, c21.amber))
  return wh2ASvg(640, 356, 'Great Pyramid height panel: 146.6 m as built against 138.8 m today with the 7.8 m lost band and the over-two-million-blocks census', b)
}

/* Solution figure a: the BCE ladder working */
const wh2AF4 = (): string => {
  const b: string[] = []
  b.push(wh2ATxt(70, 52, 'Jericho\u2019s walls \u00b7 c. 9000 BCE', 12.5, c21.red, 'start'))
  b.push(wh2ALine(70, 60, 400, 60, c21.red, 2))
  b.push(wh2ATxt(70, 142, 'Uruk largest + writing \u00b7 c. 3200 BCE', 12.5, c21.tealInk, 'start'))
  b.push(wh2ALine(70, 150, 400, 150, c21.teal, 2))
  b.push(wh2ATxt(70, 232, 'Hammurabi\u2019s code \u00b7 1754 BCE', 12.5, c21.green, 'start'))
  b.push(wh2ALine(70, 240, 400, 240, c21.green, 2))
  b.push(wh2AArrow(430, 62, 430, 148, c21.amber))
  b.push(wh2ATxt(445, 102, '5800', 13, c21.amber, 'start'))
  b.push(wh2ATxt(445, 122, '9000 \u2212 3200', 11.5, c21.amber, 'start'))
  b.push(wh2AArrow(430, 152, 430, 238, c21.orange))
  b.push(wh2ATxt(445, 192, '1446', 13, c21.orange, 'start'))
  b.push(wh2ATxt(445, 212, '3200 \u2212 1754', 11.5, c21.orange, 'start'))
  b.push(wh2ATxt(310, 284, 'BCE gaps are plain subtraction \u2014 7246 years in all.', 12.5, c21.amber))
  return wh2ASvg(620, 300, 'BCE ladder working: Jericho 9000 BCE to Uruk 3200 BCE is 5800 years, Uruk to Hammurabi 1754 BCE is 1446 years, 7246 years in all', b)
}

/* Solution figure b: the pyramid height loss re-drawn */
const wh2AF5 = (): string => {
  const b: string[] = []
  const base = 280
  const h1 = 146.6 * 1.5, h2 = 138.8 * 1.5
  b.push(wh2ARect(90, base - h1, 110, h1, c21.sep, c21.ink))
  b.push(wh2ARect(215, base - h2, 110, h2, c21.panel, c21.ink))
  b.push(wh2ARect(90, base - h1, 110, h1 - h2, c21.red, c21.red))
  b.push(wh2ALine(84, base - h2, 330, base - h2, c21.orange, 1.6, '7 5'))
  b.push(wh2ATxt(145, base - h1 - 12, '146.6 m', 13.5, c21.ink))
  b.push(wh2ATxt(270, base - h2 - 12, '138.8 m', 13.5, c21.amber))
  b.push(wh2ATxt(336, base - h1 + 10, 'the lost 7.8 m', 12, c21.red, 'start'))
  b.push(wh2ABox(360, 96, 220, 88, c21.paper, c21.tealInk))
  b.push(wh2ATxt(470, 124, '146.6 \u2212 138.8 = 7.8', 12.5, c21.tealInk))
  b.push(wh2ATxt(470, 146, '7.8 m of the crown', 11.5, c21.tealInk))
  b.push(wh2ATxt(470, 164, 'are gone', 11.5, c21.tealInk))
  b.push(wh2ALine(80, base, 340, base, c21.ink, 1.8))
  b.push(wh2ATxt(145, base + 22, 'as built', 12, c21.ink))
  b.push(wh2ATxt(270, base + 22, 'today', 12, c21.amber))
  b.push(wh2ATxt(310, 324, 'The loss band is evidence: casing stripped from the crown.', 12.5, c21.amber))
  return wh2ASvg(620, 340, 'Pyramid height loss re-drawn: 146.6 m as built against 138.8 m today, 7.8 m band marked, arithmetic 146.6 minus 138.8 equals 7.8', b)
}

/* Solution figure c: the four-valley span chart */
const wh2AF6 = (): string => {
  const b: string[] = []
  const w1 = 700 * 0.42, w2 = 554 * 0.42
  b.push(wh2ATxt(170, 96, 'Indus mature', 12, c21.tealInk, 'end'))
  b.push(wh2ATxt(170, 114, 'c. 2600\u20131900 BCE', 11.5, c21.tealInk, 'end'))
  b.push(wh2ARect(180, 70, w1, 44, c21.teal, c21.tealInk))
  b.push(wh2ATxt(180 + w1 / 2, 96, '2600 \u2212 1900 = 700', 12, c21.white))
  b.push(wh2ATxt(170, 176, 'Shang', 12, c21.orange, 'end'))
  b.push(wh2ATxt(170, 194, 'c. 1600\u20131046 BCE', 11.5, c21.orange, 'end'))
  b.push(wh2ARect(180, 150, w2, 44, c21.orange, c21.ink))
  b.push(wh2ATxt(180 + w2 / 2, 176, '1600 \u2212 1046 = 554', 12, c21.white))
  b.push(wh2ABox(180, 212, w1, 42, c21.panel, c21.amber))
  b.push(wh2ATxt(180 + w1 / 2, 238, '700 + 554 = 1254 years', 13, c21.amber))
  b.push(wh2ATxt(310, 272, 'Two dated spans from two eastern valleys: 1254 years counted.', 12.5, c21.amber))
  return wh2ASvg(620, 284, 'Four-valley span chart: Indus mature 700-year bar against Shang 554-year bar, sum 700 plus 554 equals 1254 years', b)
}

export const lessonWh201: Lesson = {
  id: 'wh-first-farmers-and-cities',
  number: '2.1',
  title: 'The First Farmers and Cities',
  concepts: [
    'the Neolithic revolution',
    'domestication',
    'Uruk',
    'cuneiform',
    'the ziggurat',
    'Code of Hammurabi',
    'the Great Pyramid',
    'the Indus cities',
    'oracle bones',
    'river-valley civilisations',
  ],
  objectives: [
    'Explain why farming surplus made cities possible, and name the chain seed → surplus → storage → specialist → state',
    'Read a river-valley map: place Uruk, Memphis, Giza, Harappa, Mohenjo-daro and Anyang on the right river',
    'State what writing was FOR at Uruk — temple accounting — and why clay keeps ledgers better than memory',
    'Compare the four first urban civilisations: their rivers, their first cities, their scripts and their evidence',
    'Do the BCE date arithmetic: plain subtraction for BCE-to-BCE gaps, A + B − 1 across the era line',
    'Read a monument as evidence: the Great Pyramid as a census of labour, Hammurabi\u2019s stele as law made public',
  ],
  prerequisites: [],
  sources: ['wh-ncert-canon', 'wh-web-cities', 'wh-survey-ground'],
  blocks: [
    { kind: 'heading', text: 'From foraging to the first cities' },
    { kind: 'para', text: 'For tens of thousands of years the human story is a story of movement: small bands of foragers following the seasons, taking what the land offered and carrying nothing they could not walk away from. Then, within a few thousand years — a heartbeat in the deep calendar — there are villages with granaries, temples with priests, cities with walls, and officials pressing receipts into clay. This lesson is about that hinge. It asks one question in four places at once: what turned a settling farmer into a city-dweller, and how do we know?' },
    { kind: 'para', text: 'The short answer is surplus. A farmer who plants a field usually grows more grain than he and his family can eat; a forager almost never can. Stored grain changes everything, because grain keeps. It can feed people who do not farm at all — the potter, the weaver, the soldier, the priest, the man who counts what comes in and what goes out. Every city in this lesson rests on that one arithmetic fact: a harvest larger than the household, stored in a public place, feeding specialists. Seed, surplus, storage, specialist, supervisor, scribe, state — the chapter will walk that chain until it feels obvious, because it is.' },
    { kind: 'para', text: 'Geography decides where the chain could first run its full length. Farming was invented independently in several places, but cities crowd where rivers do the heavy work of irrigation: flood plains where water and new silt arrive together, on a schedule, so that surplus is predictable year after year. Four river valleys ran the experiment first and left the evidence — the Tigris and Euphrates in Mesopotamia, the Nile in Egypt, the Indus in what is now Pakistan and northwest India, and the Huang He, the Yellow River, in China. The historical habit to build in this lesson is the four-valley comparison: same hinge, four different doors.' },
    { kind: 'para', text: 'This lesson opens the chapter on the world before 1200 CE, and it carries that chapter\u2019s promise: everything here is checkable. The dates are pinned so that the arithmetic can be done — 9000 BCE to 3200 BCE is 5800 years; 3100 BCE to 2560 BCE is 540 years; 3200 BCE to 1754 BCE is 1446 years. The figures are drawn to be read, the exercises will make you compute the gaps, and the quiz will audit whether the four-valley map has actually stuck. Treat the numbers as the discipline\u2019s own receipts.' },
    { kind: 'para', text: 'A word on method before the door opens, because this lesson is also where the world-history craft gets its basic toolkit. Three moves repeat all the way through. The first is map-reading: placing a city on its river is half the explanation of that city, and Figure 1 is the map you will reuse for the whole chapter. The second is date arithmetic: BCE dates count backwards, so gaps are subtractions, and a gap stated in years is a claim anyone can check with one sum. The third is source-thinking: every fact below arrives through some survivor — a wall, a tablet, a bone, a mound of brick — and part of the discipline is asking what kind of survivor it is and what it cannot say. Keep the three moves in hand and the four valleys become one story told four times.' },
    { kind: 'para', text: 'Historians give the result of that chain a name: a civilisation. The working checklist, used across the ancient world, has five items — a food surplus that supports people who do not farm; true cities, big and dense enough to need walls and administration; full-time specialists, from potters to priests; record-keeping, usually writing; and monumental public building that only an organised labour force could have made. Notice that the checklist is not a list of inventions but of institutions. Each item is a way of organising people that only surplus can pay for — which is why this lesson keeps returning to the granary, and why the four valleys, which solved the surplus problem first, are where the checklist is passed first.' },
    { kind: 'heading', text: 'The Neolithic revolution' },
    { kind: 'callout', tone: 'definition', title: 'The Neolithic revolution', text: 'The Neolithic revolution is the transformation in which farming and herding replaced foraging as the main way human groups got their food. It has two halves: domestication — breeding wild plants and animals into dependants that can only live with us, such as wheat, barley, rice, sheep, goats and cattle — and settlement — the villages, storage pits and, soon enough, fortified towns that a storable harvest makes possible. Archaeologists date its beginnings near 9000 BCE in the hills of western Asia, with other centres in China and elsewhere arising independently.' },
    { kind: 'para', text: 'Domestication is the quiet genius of the revolution. Wild wheat drops its ripe seeds to the ground; the mutant that holds them was useless in the wild but a gift to the harvester, and planting it year after year bred a wheat that waits for the sickle. Sheep and goats were tamed from wild herds, cattle from aurochs; rice was domesticated in the river country of East Asia on the same logic. Within a few hundred generations neither side could opt out: the plants could no longer scatter without people, and the people, now multiplied, could no longer walk away from their fields. Dependence ran both ways, and it still does.' },
    { kind: 'para', text: 'Surplus made the rest of the story possible, and storage made surplus usable. A household eats its harvest; a village stores it, and stored grain is a food bank that pays salaries. Granaries are among the oldest public buildings we can find, and their logic is the whole political economy of the ancient world in one building: whoever controls the store controls the specialists it feeds — and the specialists multiply, because for the first time some people can eat without farming. The potter, the metalworker, the barge-man and the priest are all, in the end, employees of the harvest.' },
    { kind: 'list', marker: 'roman', items: [
      '(i) Domestication — wheat, barley and rice among the plants; sheep, goats, cattle and pigs among the herds: species redesigned to serve, and dependent on, the farmer.',
      '(ii) Surplus and storage — the harvest that outlasts the household, kept in pits, bins and granaries: the first capital, and the first thing worth taxing, raiding or guarding.',
      '(iii) Settled towns — villages that stop moving and start building: at Jericho, a town whose occupation runs back toward 9000 BCE, with stone walls and a stone tower that make it the oldest fortified settlement we know.',
    ] },
    { kind: 'para', text: 'The evidence for all this is partly invisible, because the revolution was made of plants and habits. What survives is the durable fringe: the tells — mounds built up from generation after generation of mud-brick houses — the flint sickle-blades whose edges still carry the silica polish of cut stems, the storage pits and clay-lined bins, and the pottery that appears once people stop moving and start needing containers that stay. Reading a Neolithic site is reading storage: how much a village could keep, how long it could last, and how hard it was to take away. Settled life also invented the temptation of the raid — a granary is wealth that cannot run — and so the first villages are also the first fortifications, which is why Jericho, of all places, matters so much.' },
    { kind: 'para', text: 'Jericho deserves its moment, because it is the marker. The tell at Jericho has been inhabited since the tenth millennium BCE — from about 9000 on our ladder — and by the ninth and eighth millennia it had walls and a massive round stone tower, which is why it is called the world\u2019s oldest fortified town. Walls are never mere architecture: they mean stored wealth worth stealing, an organisation able to command labour, and a community settled enough to build in stone. The Neolithic revolution, in other words, invented not only the harvest but the reason to fight over it — and the committee that organises the defence is the ancestor of the state.' },
    { kind: 'figure', caption: 'Figure 1. The four river valleys — a schematic map of the first cities. Each band is one valley: the Tigris–Euphrates with Uruk (largest by c. 3200 BCE) and Ur; the Nile with Memphis (unification c. 3100 BCE) and the Giza pyramid fields (c. 2560 BCE); the Indus with Harappa and Mohenjo-daro (mature phase c. 2600–1900 BCE); the Huang He with Anyang (Shang c. 1600–1046 BCE). Same hinge, four doors: river, flood, surplus, city.', svg: wh2AF1() },
    { kind: 'para', text: 'Read Figure 1 as the lesson\u2019s filing system. Every valley shows the same sequence — a river that floods on schedule, canals that spread the flood, a harvest bigger than the household, and towns that grow into cities — and each valley labels its first cities with a date. The dates are not decorative: they are the inputs for every gap the exercises will compute, and the map is the answer grid for half the quiz. If you can reproduce this figure from memory — four rivers, four sets of first cities, four spans — you have the skeleton of the whole chapter.' },
    { kind: 'heading', text: 'Uruk and the invention of writing' },
    { kind: 'callout', tone: 'definition', title: 'Cuneiform', text: 'Cuneiform is the wedge-shaped script pressed into damp clay with a cut reed stylus, invented at Uruk in southern Mesopotamia around 3200 BCE. It began not as literature but as bookkeeping: pictorial signs for grain, beer, livestock and labour that hardened over centuries into a full script able to carry any sentence in any language. Because clay is cheap, fireproof and indifferent to scratches, cuneiform tablets are the most durable everyday documents in the ancient world — and the world\u2019s oldest writing is, overwhelmingly, its oldest paperwork.' },
    { kind: 'para', text: 'To understand why writing was invented, look at the institution that invented it: the temple. In a Sumerian city the temple was landlord, employer, granary and bank at once. It owned the best fields, hired the plough teams, took in the harvest, and paid out rations — grain, oil and beer — to the weavers, shepherds, fishermen and festival crews who worked for it. Goods flowed in and out every day, and the temple\u2019s problem was the same problem every organisation since has had: memory. A supervisor who dies takes the tally with him; a dispute over three sheep needs a record that outlives the argument. The ziggurat rising over the city was the visible half of this economy — the tallest thing in town, because the storehouse of the god is the wealth of the town.' },
    { kind: 'para', text: 'So the first writing is accounting, and the first literature is a ledger. The earliest tablets are ration lists, receipt tallies, herd counts and name-and-title rosters: grain in, beer out, so many ewes, so many hired hands. The recording kit grew around the tablet: a round cylinder seal, rolled over wet clay like a signature stamp, tied the document to its owner; numerical signs grew pictures; pictures grew wedges. Accounting is not glamorous, but it is exact, and exactness is what the temple needed — which is why the earliest date arithmetic in this lesson and the earliest writing in the world are both, at bottom, the temple\u2019s bookkeeping.' },
    { kind: 'para', text: 'The census, then, with the numbers pinned. By c. 3200 BCE Uruk was the largest settlement in southern Mesopotamia — if not the world — and it is the birthplace of writing, in the same city at the same time. By 3000 BCE Uruk had grown into a walled city of over two square miles with around a hundred thousand people: the largest thing humans had built since the species began, wrapped in a rampart that took an organised public to build and a bureaucracy to feed. Two square miles of mud-brick houses and a hundred thousand mouths are not a big village grown lazy — they are an administration, with a grain chain, a payroll and a wall to defend both.' },
    { kind: 'example', title: 'How a temple ledger becomes a city', steps: [
      'Sol. Start with the harvest: the temple\u2019s fields yield grain far beyond what its own staff can eat — the surplus of the Neolithic revolution, now arriving at one gate.',
      'Now, tally it: the incoming grain is counted against the incoming labour, because every ration paid out is a debt recorded in kind.',
      'Then, write it down: marks on clay, sealed with a cylinder seal, kept in the temple archive — the ledger outlives the clerk, and the count becomes checkable.',
      'So, hire from the store: the verified surplus pays specialists — potters, smiths, barge-men, priests — who eat without farming, and cluster where the pay is.',
      'Hence the wall: a city of specialists must be defended and provisioned together, and by 3000 BCE the ledger\u2019s city has two square miles, a rampart, and about a hundred thousand people.',
    ] },
    { kind: 'para', text: 'Literature came later, and the delay is evidence. For its first centuries cuneiform wrote things, not speeches: receipts, rosters, rations. Only after a few hundred years of practice did the wedge-signs loosen enough to carry hymns, proverbs, king-lists and eventually the Gilgamesh tradition — a script earning its artistic range on the job, the way a clerk grows into a poet. That ordering — administration first, epic later — is exactly what you would predict if writing was invented to solve the temple\u2019s memory problem, and it is one of the cleanest arguments from evidence to mechanism in the ancient world.' },
    { kind: 'para', text: 'Clay is the quiet hero of the whole story, and it is worth a moment of respect. Mud is free; shaped and dried, it is a page; baked, it is nearly immortal — fire is what destroys libraries, but clay tablets survive the library burning that consumes everything else. This is why the earliest writing survives at all, and why we know the temple’s account books better than we know almost any other Sumerian institution. What clay does not preserve is the life outside the accounts: the conversations, the songs, the unwritten law, the work of the majority who never appeared in a ledger. The archive is a state view of the world, and every history written from it inherits that bias — a warning that applies as much to Anyang’s royal bones as to Uruk’s grain tallies.' },
    { kind: 'figure', caption: 'Figure 2. The Neolithic-to-cities timeline, from Jericho\u2019s walls at c. 9000 BCE to Hammurabi\u2019s code at 1754 BCE. Five pinned moments — Jericho (walls), Uruk (largest + writing, c. 3200 BCE), Narmer\u2019s unification (c. 3100 BCE), the Great Pyramid (c. 2560 BCE) and Hammurabi (1754 BCE) — with the 5800-year gap from walls to city and the 1446-year gap from city to code labelled for the exercises.', svg: wh2AF2() },
    { kind: 'para', text: 'Read Figure 2 as a ladder and notice how the rungs compress. From Jericho\u2019s walls to Uruk\u2019s census is 5800 years — 9000 − 3200 — and that long span is the cost of inventing farming, pottery, metallurgy and the temple economy one settlement at a time. From Uruk\u2019s census to Hammurabi\u2019s code is 1446 years — 3200 − 1754 — and inside that span writing matured, kingship hardened and law became a public inscription. The whole ladder from walls to code is 7246 years, and the exercises will climb it rung by rung, because the compression is the finding: once surplus and record-keeping exist, the pace of institutional change quickens dramatically.' },
    { kind: 'para', text: 'The ladder also explains why this chapter can promise checkable history. Every rung on Figure 2 is a dated, excavated, published fact, and every gap between rungs is a subtraction you can be asked to perform: 5800 from Jericho to Uruk, 540 from Narmer\u2019s unification to the Great Pyramid, 1446 from Uruk to Hammurabi. The BCE convention makes the arithmetic honest — later-BCE minus earlier-BCE, no year zero anywhere in the ladder — and by the end of the quiz and exercises the four dates should feel less like trivia than like points on a line you have actually measured.' },
    { kind: 'heading', text: 'Egypt: the Nile and the state' },
    { kind: 'para', text: 'Egypt ran the same experiment on a straighter river. The Nile floods predictably, northward, through a desert that keeps its own borders — and by c. 3100 BCE a king named Narmer had unified the Delta and the Valley into a single state, the event the Egyptians themselves remembered as the joining of the Two Lands. Because the river is one long north-south corridor, unification made Egypt something Mesopotamia rarely was: one calendar, one harvest, one royal house, moving grain on barges with the current. The state\u2019s first job was river management — measuring the flood, storing the surplus, feeding the specialists — and its king was the manager of the flood before he was anything else.' },
    { kind: 'para', text: 'The Great Pyramid is that state\u2019s most audacious receipt. Built at Giza c. 2560 BCE for the king Khufu, it rose 146.6 metres — about 138.8 metres today, so some 7.8 metres of the crown have been lost to weather and quarrying — and it contains over 2 million limestone blocks. Read it as a census of labour, because that is what it is: every block was quarried, moved, hauled up a ramp and set by somebody who had to be counted, fed, watered and scheduled. No tax receipt in the ancient world is more public. Two million blocks cannot be assembled by enthusiasm; they are assembled by rosters, rations and seasons — the pyramid is the harvest of the Nile, stacked in stone.' },
    { kind: 'figure', caption: 'Figure 3. The Great Pyramid height panel. The original 146.6 m as built for Khufu at Giza c. 2560 BCE stands against today\u2019s 138.8 m, with the 7.8 m loss band marked in red at the top; the census box carries the over-2-million limestone blocks. The loss band is itself evidence: casing stripped from the crown, the monument aging in public.', svg: wh2AF3() },
    { kind: 'para', text: 'Figure 3 is drawn to be read twice. First as measurement: 146.6 against 138.8, the difference 7.8 metres — plain subtraction, and the exercises will hold you to it. Then as argument: the band of lost height is not damage without meaning but the record of three and a half millennia of weather and reuse acting on the most-visited building on Earth. And the census box beside the bars is the point of the whole panel: over 2 million blocks is a headcount of labour, and a state able to run that headcount — with grain and bread paid out of the Nile surplus — is the state the Neolithic revolution had been promising for five thousand years.' },
    { kind: 'example', title: 'Reading the pyramid as evidence', steps: [
      'Sol. Begin at the quarry: the blocks are limestone cut from beds near the site, and the tool-marks fix the technique — copper chisels, wooden levers, patience.',
      'Now, follow the road: each block travelled from quarry face to ramp to its place in the core, so the 2-million-block census is also a census of hauling.',
      'Then, count the mouths: a workforce fed through the year needs bread, beer and onions paid from stored grain — the surplus chain of this lesson, running at full power.',
      'So, weigh the organisation: rosters, schedules and seasonally timed crews are implied by the masonry itself, before a single written roster survives.',
      'Hence the state: only a unified Egypt — Narmer\u2019s Two Lands, five centuries on — could spend a king\u2019s reign stacking the Nile\u2019s harvest 146.6 metres high.',
    ] },
    { kind: 'para', text: 'Law took the same public turn, one valley over and a few centuries later. Under Hammurabi of Babylon — whose reign ended near 1750 BCE — the code was carved c. 1754 BCE on a stele: a stone pillar set up where subjects could read, or have read to them, its 282 laws. The form is the message. Law as a public inscription is fixed — the stone cannot be quietly re-edited — and it is published — the rules bind the judge because the subject can point at them. This is the pyramid\u2019s move performed in words: the state writing its own operating manual where everyone can see it, 1446 years after Uruk\u2019s first tablets.' },
    { kind: 'para', text: 'Put the pyramid and the stele side by side and you have the two faces of the same state. The pyramid is the state’s muscle made visible: grain and labour mobilised, counted and stacked. The stele is the state’s voice made permanent: rules written in public so that they bind the judge and the subject equally, at least in theory. Between them stands the paperwork that made both possible — the scribes who measured the flood, tallied the grain, wrote the rosters and copied the laws. A state that can stack 2 million blocks and carve 282 laws on stone is, above everything else, a state that keeps records; the monuments are what the records look like when they are raised off the page and set in the sky-line.' },
    { kind: 'heading', text: 'The Indus and the Yellow River' },
    { kind: 'para', text: 'The Indus cities ran the experiment and then, oddly, stopped speaking. In the mature urban phase — c. 2600 BCE to 1900 BCE, a span of 700 years — Harappa and Mohenjo-daro were planned towns of standardised baked brick: streets in grids, houses with wells and covered drains, and weights and measures so uniform that a trader could carry a scale from one city to the other and still be honest. Their script survives on hundreds of seals and inscribed objects, but it remains undeciphered — so the plumbing is loud and the writing is silent. We can measure their commerce, drainage and town-planning in detail; what we cannot yet do is read a single sentence of their speech, which is why the Indus is the four valleys\u2019 standing lesson in evidence: sometimes the material culture answers and the archive does not.' },
    { kind: 'para', text: 'The Yellow River valley answered the other way. Under the Shang — c. 1600 BCE to 1046 BCE, a span of 554 years — Chinese kings at their late capital near modern Anyang consulted their royal ancestors before everything: hunts, harvests, battles, births. The consultation was divination by fire: a question was carved into an ox scapula or a turtle plastron, heat-cracks were read as the ancestor\u2019s reply, and both question and verdict were recorded on the bone. These are the oracle bones, and they carry the earliest substantial Chinese writing — the ancestor-writing line that runs, script-frame and all, to the characters still read today. Where Uruk wrote to count grain, Anyang wrote to ask great-grandfathers whether the harvest would come; both are administration, because both are the state keeping its decision-making in files.' },
    { kind: 'para', text: 'Set the two side by side and the comparison writes itself, because the two valleys leave opposite kinds of evidence. The Indus speaks through things: bricks, drains, seals, standard weights — a civilisation whose institutions are legible and whose words are not. The Shang speaks through words: bones, verdicts, king-lists — a civilisation whose later written tradition sits on top of its own inscribed archive. Between them they bracket the historian\u2019s whole supply problem, and they justify the four-valley comparison this lesson keeps making: the same surplus hinge can leave you a spreadsheet or a prayer, and you must build your history out of whichever one survived.' },
    { kind: 'example', title: 'What an oracle bone can and cannot tell', steps: [
      'Sol. Start with the object: an ox scapula or turtle plastron from Anyang, prepared smooth for the diviner\u2019s fire.',
      'Now, read the ritual: the king\u2019s question — rain, harvest, campaign, dream — is carved on one face; the cracks raised by heat are the ancestor\u2019s answer.',
      'Then, watch the file close: question, crack-reading and sometimes the later outcome are all inscribed — a dated record of a royal decision, kept on purpose.',
      'So, take the gain: real names, real dates inside the Shang span 1600\u20131046, and the earliest Chinese writing, ancestral to what is read today.',
      'Hence the limit: the bones answer only royal questions — farmers, merchants and the river\u2019s ordinary days survive only by accident — so the archive is rich, official and biased, exactly like every archive.',
    ] },
    { kind: 'para', text: 'The valleys were not islands, and their goods travelled further than their scripts. Indus weights and seals have been excavated as far away as Mesopotamia and the Gulf, evidence that Harappan merchants moved along the coasts their rivers opened; Mesopotamian records list overseas trade goods plausibly arriving from that direction. Meanwhile the Nile and the Tigris–Euphrates world kept their own overland contacts northward into the Levant. Exchange, however, is not the same as convergence: the four valleys stayed institutionally distinct — different kings, different gods, different scripts — which is exactly why they make such a good comparative set. Same hinge, four doors; and each door opens onto a different kind of surviving evidence.' },
    { kind: 'callout', tone: 'insight', title: 'The four valleys, compared in one breath', text: 'Rivers make surplus: a flood plain that refills the soil on schedule turns seed into a harvest bigger than the household. Surplus makes record-keepers: once grain is stored in public, someone must count what comes in and what goes out, and the count demands writing — Uruk\u2019s ledgers, Anyang\u2019s bones, Egypt\u2019s rosters. Record-keepers make states: a table that knows the harvest knows the labour, and can feed specialists, wall a city, stack a pyramid and carve a law. That is the chain — river, surplus, scribe, state — running through all four valleys at once, and every date and figure in this lesson is a waypoint on it.' },
    { kind: 'callout', tone: 'exam', title: 'Where this is examined', text: 'UPSC GS-I\u2019s ancient-world register sets the first cities straight: expect a map question on the four river valleys, a short note on cuneiform or oracle bones, or a comparison of Mesopotamian and Egyptian urbanism. NCERT\u2019s Themes in World History (chs 2\u20133) treats exactly this terrain — the Neolithic, the first cities, writing — as anchor material, so answers that quote the Uruk census or the pyramid\u2019s numbers score as evidence, not assertion. AP World\u2019s first unit wants the same chain in one sentence: agriculture makes surplus, surplus makes states. Practise the date arithmetic — 5800, 540, 1446, 700, 554 — because examiners reward the candidate who can put a number between two monuments.' },
    { kind: 'terms', items: [
      { term: 'Neolithic revolution', def: 'The replacement of foraging by farming and herding — domestication plus settlement — beginning near 9000 BCE in western Asia and independently elsewhere.' },
      { term: 'Domestication', def: 'Breeding wild plants and animals into dependants — wheat, barley, rice; sheep, goats, cattle — that cannot live without the farmer, and vice versa.' },
      { term: 'Surplus', def: 'The stored harvest that outlasts the household: the food bank that pays specialists, funds walls and makes the state possible.' },
      { term: 'Cuneiform', def: 'The wedge-script pressed into clay at Uruk from c. 3200 BCE — invented for temple accounting, grown into the world\u2019s longest-serving writing system.' },
      { term: 'Ziggurat', def: 'The stepped temple tower of a Sumerian city — the visible top of the temple economy that stored, paid and counted.' },
      { term: 'City-state', def: 'A city that is also a state — Uruk, Ur — with its own fields, temple administration, wall and ruler.' },
      { term: 'Stele', def: 'A carved stone pillar set up in public to carry a text: Hammurabi\u2019s code of 282 laws is the classic case of law as inscription.' },
      { term: 'Oracle bones', def: 'Ox scapulae and turtle plastrons carved with royal questions, fired, cracked and read at Anyang — the Shang dynasty\u2019s divination archive and the earliest Chinese writing.' },
      { term: 'River-valley civilisation', def: 'Any of the four first urban societies — Tigris-Euphrates, Nile, Indus, Huang He — built on flood-plain surplus and irrigation.' },
      { term: 'Cylinder seal', def: 'A carved stone cylinder rolled over wet clay to seal and sign a tablet — the accountant\u2019s signature stamp of Mesopotamia.' },
    ] },
    { kind: 'formula', name: 'The BCE gap law', latex: 'gap = later\\ BCE - earlier\\ BCE', note: 'plain subtraction within BCE: 3200 − 1754 = 1446; 9000 − 3200 = 5800; 3100 − 2560 = 540' },
    { kind: 'formula', name: 'The no-year-zero law', latex: 'BCE\\ to\\ CE\\ span = A + B - 1', note: 'across the era line there is no year 0: 2560 BCE to 2026 CE = 2560 + 2026 − 1 = 4585 years' },
    { kind: 'formula', name: 'The pyramid height loss', latex: '146.6 - 138.8 = 7.8\\ m', note: 'the crown lost from Khufu\u2019s 146.6 m pyramid at Giza — the red band in Figure 3' },
    { kind: 'formula', name: 'The four-valley census', latex: '700 + 554 = 1254', note: 'mature Indus span (2600 − 1900 = 700) plus Shang span (1600 − 1046 = 554) — two dated spans from the eastern valleys' },
    { kind: 'quiz', title: 'Self-check quiz', items: [
      { q: 'The transformation in which farming and herding replaced foraging — the hinge on which this whole chapter turns — is called \u2026', options: ['the Urban revolution, a label for the growth of walled cities', 'the Bronze Age transition, dated by metalworking', 'the Neolithic revolution \u2014 domestication plus settlement, from about 9000 BCE', 'the Industrial revolution'], answer: 2, explain: 'The Neolithic revolution is the food-production change: domesticated wheat, barley, rice and herds, plus the settled towns (Jericho\u2019s walls from the tenth millennium onward) that a storable harvest makes possible. Option (a) names a later consequence, not the transformation; option (b) dates by metallurgy, which is a technology marker, not the farming hinge; option (d) is anachronistic by millennia.' },
      { q: 'The city that was the largest settlement in southern Mesopotamia by c. 3200 BCE and the birthplace of writing is \u2026', options: ['Memphis, the Egyptian royal city on the Nile', 'Uruk \u2014 walled by 3000 BCE, over two square miles, around a hundred thousand people', 'Harappa, the Indus type-site', 'Jericho, the earliest fortified town'], answer: 1, explain: 'Uruk is the pinned census: largest by c. 3200 BCE, birthplace of cuneiform writing the same era, and by 3000 BCE a walled city of over two square miles with around a hundred thousand people. Memphis belongs to the Nile after Narmer\u2019s unification; Harappa is the Indus site with the undeciphered script; Jericho is the Neolithic walls marker, five millennia earlier.' },
      { q: 'The stone stele carved c. 1754 BCE carrying 282 laws — law made public inscription — records the code of \u2026', options: ['Hammurabi of Babylon', 'Khufu of Egypt', 'Narmer of Egypt', 'a Shang king of Anyang'], answer: 0, explain: 'Hammurabi\u2019s stele is the classic: 282 laws carved c. 1754 BCE on stone for subjects to point at — the pyramid\u2019s publicity performed in words. Khufu\u2019s monument is the Great Pyramid of 2560 BCE, not a law code; Narmer\u2019s monument is unification, c. 3100 BCE; Shang royal records are oracle bones, not a stele of laws.' },
      { q: 'The river valley whose mature urban phase ran c. 2600\u20131900 BCE and whose script remains undeciphered is \u2026', options: ['the Nile', 'the Tigris\u2013Euphrates', 'the Huang He (Yellow River)', 'the Indus \u2014 Harappa and Mohenjo-daro'], answer: 3, explain: 'The Indus mature phase is the pinned 700-year span 2600\u20131900 BCE, with standardised bricks, drains and weights — and a script still unread, so the plumbing speaks and the writing does not. The Nile\u2019s script (hieroglyphs) was deciphered; the Tigris\u2013Euphrates has cuneiform, read since the nineteenth century; the Huang He\u2019s oracle-bone script is ancestral to Chinese characters read today.' },
      { q: 'The Shang royal records of the Yellow River valley — questions to ancestors carved on ox scapulae and turtle plastrons, read from fire-cracks — are called \u2026', options: ['cylinder seals', 'hieroglyphic annals', 'oracle bones', 'cuneiform ledgers'], answer: 2, explain: 'Oracle bones are the Shang divination archive from Anyang: the question carved, the heat-cracks read as the ancestor\u2019s reply, both recorded — the earliest substantial Chinese writing, spanning 1600\u20131046 BCE. Cylinder seals sign Uruk\u2019s tablets; hieroglyphic annals are Egyptian; cuneiform ledgers are Mesopotamian clay accounting.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Name the four river-valley civilisations of this lesson and match each to one first city and one pinned date.', solution: [
          'Sol. Use Figure 1 as the grid: river, first cities, pinned dates.',
          'Tigris–Euphrates: Uruk, largest by c. 3200 BCE, with Ur nearby.',
          'Nile: Memphis from Narmer\u2019s unification c. 3100 BCE, with the Giza pyramid fields at c. 2560 BCE.',
          'Indus: Harappa and Mohenjo-daro, mature c. 2600\u20131900 BCE; Huang He: Anyang under the Shang c. 1600\u20131046 BCE.',
          'Hence: Tigris–Euphrates–Uruk 3200; Nile–Memphis 3100; Indus–Harappa 2600; Huang He–Anyang 1600 — the four-valley map.',
        ], answer: 'Tigris-Euphrates: Uruk c. 3200; Nile: Memphis c. 3100; Indus: Harappa c. 2600; Huang He: Anyang c. 1600 (all BCE)' },
        { q: 'What was writing FOR at Uruk? Name the earliest genre of the tablets and the institution behind them.', solution: [
          'Sol. Ask what the earliest tablets actually carry: rations, receipts, herd counts, rosters.',
          'Now, name the genre: accounting — the temple\u2019s grain-in, labour-out bookkeeping, pressed into clay.',
          'Then, name the institution: the temple, which stored the harvest, hired the crews and paid the specialists.',
          'So the first literature is a ledger, sealed with a cylinder seal and kept in the archive.',
          'Hence writing at Uruk was for administration — counting what the city\u2019s store took in and paid out.',
        ], answer: 'temple accounting — ration lists, receipts and rosters on clay tablets, written for the temple economy' },
        { q: 'Jericho\u2019s occupation runs back to about 9000 BCE and Uruk is the largest city by 3200 BCE. Compute the gap between the two markers.', solution: [
          'Sol. Both dates are BCE, so the BCE gap law is plain subtraction: 9000 − 3200.',
          'Now compute: 9000 − 3200 = 5800.',
          'Then check the sense: five millennia is the space in which farming, herding and the temple economy matured.',
          'So the gap is the Neolithic revolution\u2019s runway, not a rounding error.',
          'Hence the gap from Jericho\u2019s walls to Uruk\u2019s census is 5800 years.',
        ], answer: '5800 years (9000 − 3200 = 5800)' },
      ] },
      { level: 'L2', questions: [
        { q: 'Narmer unifies Egypt c. 3100 BCE; the Great Pyramid stands complete at Giza c. 2560 BCE. How long passed between unification and the pyramid?', solution: [
          'Sol. Both markers are BCE: subtract the later year from the earlier — 3100 − 2560.',
          'Now compute: 3100 − 2560 = 540.',
          'Then set the context: five and a half centuries separate the joining of the Two Lands from Khufu\u2019s stone census.',
          'So the pyramid state had 540 years of Nile management behind it when it stacked the stone.',
          'Hence the unification-to-pyramid gap is 540 years.',
        ], answer: '540 years (3100 − 2560 = 540)' },
        { q: 'The Shang dynasty spans c. 1600 BCE to 1046 BCE. Compute the span, and name the archive that records the dynasty\u2019s royal decisions.', solution: [
          'Sol. Same-valley span, both BCE: 1600 − 1046.',
          'Now compute: 1600 − 1046 = 554.',
          'Then name the archive: the oracle bones of Anyang — questions, fire-cracks and verdicts carved on ox scapulae and turtle plastrons.',
          'So the dynasty\u2019s own paperwork dates it: a 554-year span with an inscribed decision-file.',
          'Hence the Shang span is 554 years, recorded in the oracle-bone archive at Anyang.',
        ], answer: '554 years (1600 − 1046 = 554); recorded on oracle bones at Anyang' },
        { q: 'Uruk by 3000 BCE: a walled city of over two square miles with around 100000 people. If the population spread evenly over the walled area, roughly how many people per square mile is that?', solution: [
          'Sol. Divide the census by the area: 100000 people on 2 square miles.',
          'Now compute: 100000 ÷ 2 = 50000 people per square mile.',
          'Then read the density: fifty thousand per square mile of mud-brick city — streets, temples, houses and workshops packed inside one rampart.',
          'So the census is a density as well as a total: a real city, not a spread-out village.',
          'Hence about 50000 people per square mile, from 100000 people on two square miles.',
        ], answer: 'about 50000 people per square mile (100000 ÷ 2)' },
      ] },
      { level: 'L3', questions: [
        { q: 'Climb the BCE ladder: compute the gap from Jericho (c. 9000 BCE) to Uruk (c. 3200 BCE), then from Uruk to Hammurabi\u2019s code (1754 BCE), then the whole ladder from Jericho to the code.', solution: [
          'Sol. Three subtractions, all within BCE, so the gap law applies directly.',
          'Now the first rung: 9000 − 3200 = 5800 years from Jericho\u2019s walls to Uruk\u2019s census.',
          'Then the second rung: 3200 − 1754 = 1446 years from Uruk to Hammurabi\u2019s code.',
          'So the whole ladder: 5800 + 1446 = 7246 years — and check it directly, 9000 − 1754 = 7246.',
          'Hence: 5800, then 1446, then 7246 years — the Neolithic-to-cities ladder of Figure 2.',
        ], answer: '5800 years (9000 − 3200); 1446 years (3200 − 1754); whole ladder 7246 years (9000 − 1754)', figures: [
          { caption: 'The BCE ladder working for this solution: three rungs with 9000 − 3200 = 5800 and 3200 − 1754 = 1446, totalling 7246 years.', svg: wh2AF4() },
        ] },
        { q: 'The Great Pyramid was 146.6 m tall as built and stands about 138.8 m today. How much of the crown is lost, and what does the loss band testify to?', solution: [
          'Sol. Plain subtraction on the two heights: 146.6 − 138.8.',
          'Now compute: 146.6 − 138.8 = 7.8 metres of the crown gone.',
          'Then interpret: the 7.8 m band is casing stripped and stone weathered over three and a half millennia.',
          'So the loss is not noise but a record — the monument aging in public, its outer face recycled.',
          'Hence the pyramid has lost 7.8 m of its 146.6 m — the red band of Figure 3 — and the band itself is evidence.',
        ], answer: '7.8 m lost (146.6 − 138.8 = 7.8); the band records weathering and quarrying over millennia', figures: [
          { caption: 'The pyramid height loss re-drawn for this solution: 146.6 m as built against 138.8 m today, the 7.8 m band marked, with 146.6 − 138.8 = 7.8.', svg: wh2AF5() },
        ] },
        { q: 'Compute the mature Indus span (2600\u20131900 BCE) and the Shang span (1600\u20131046 BCE), then their sum — the four-valley census of dated eastern urban life.', solution: [
          'Sol. Two spans, both BCE, both plain subtraction.',
          'Now the Indus: 2600 − 1900 = 700 years of mature urban phase.',
          'Then the Shang: 1600 − 1046 = 554 years of dynasty.',
          'So the sum: 700 + 554 = 1254 years of dated mature urban life across the two eastern valleys.',
          'Hence: 700, then 554, and the four-valley census total of 1254 years.',
        ], answer: 'Indus 700 years (2600 − 1900); Shang 554 years (1600 − 1046); sum 1254 years', figures: [
          { caption: 'The four-valley span chart for this solution: the Indus mature 700-year bar against the Shang 554-year bar, summing to 700 + 554 = 1254 years.', svg: wh2AF6() },
        ] },
      ] },
      { level: 'L4', questions: [
        { q: 'Explain the chain seed → surplus → storage → specialist → state in your own words, using one concrete detail from each of two different valleys.', solution: [
          'Sol. Start at the seed: domesticated wheat on the Tigris–Euphrates flood plain yields more than the household eats.',
          'Now the store: that surplus is storable grain, so the temple can pay weavers and smiths who never farm — specialists multiply.',
          'Then the second valley: on the Nile, the same surplus feeds the crews who haul over 2 million limestone blocks up a ramp at Giza.',
          'So the specialist city needs counting and defending: Uruk\u2019s ledger and wall, Egypt\u2019s rosters and pyramid — the state is the surplus\u2019s manager.',
          'Hence the chain runs identically in both valleys: seed, surplus, storage, specialist, state — differing only in what each state chose to stack.',
        ], answer: 'farming surplus stored in public pays specialists; specialists need counting and defence; the counting institution is the state — Uruk\u2019s temple ledgers, Egypt\u2019s pyramid crews' },
        { q: 'Compare what writing was FOR in three valleys — Uruk, Anyang and the undeciphered Indus. What does each case contribute to the idea that writing begins as administration?', solution: [
          'Sol. Take each valley\u2019s earliest substantial writing on its own terms.',
          'Now Uruk: receipts, rosters, rations — cuneiform begins as temple accounting, administration pure and simple.',
          'Then Anyang: oracle bones are administrative too — the king\u2019s decisions filed with their divine sign-off across 1600\u20131046 BCE.',
          'So the Indus seals resist the rule: their script is unread, so administration cannot be proven from text — only inferred from standardised weights, seals and brick.',
          'Hence two valleys prove the rule from text and the third warns against assuming it: writing\u2019s administrative origin is what the deciphered evidence shows, not a law of nature.',
        ], answer: 'Uruk: temple accounting on clay; Anyang: royal divination files on bone; Indus: unread script — administration inferred from weights and seals, not proven from text' },
        { q: 'Hammurabi\u2019s code was carved c. 1754 BCE carrying 282 laws. Explain why carving law on a public stele changes what law IS, and place the act on the BCE ladder.', solution: [
          'Sol. Note the form first: 282 laws cut into stone, set up where subjects can point at them.',
          'Now the change: a public inscription cannot be quietly re-edited, and the judge is bound by what the subject can read or hear read.',
          'Then place it: 3200 − 1754 = 1446 years after Uruk\u2019s first tablets, in the same Tigris–Euphrates world.',
          'So the stele is writing grown up: from counting grain to publishing the state\u2019s own rules.',
          'Hence law becomes public and fixed — 282 laws c. 1754 BCE, 1446 years down the ladder from cuneiform\u2019s first ledger.',
        ], answer: 'law fixed and published — 282 laws on stone c. 1754 BCE; 1446 years (3200 − 1754) after writing\u2019s first ledgers at Uruk' },
      ] },
      { level: 'L5', questions: [
        { q: 'How long before 2026 CE was Uruk the largest city? Use the no-year-zero law on c. 3200 BCE to 2026 CE.', solution: [
          'Sol. This crosses the era line, so the no-year-zero law applies: span = A + B − 1.',
          'Now substitute: A = 3200 (BCE) and B = 2026 (CE), giving 3200 + 2026 − 1.',
          'Then compute: 3200 + 2026 − 1 = 5225.',
          'So the minus-one removes the fictitious year zero between 1 BCE and 1 CE.',
          'Hence Uruk\u2019s census stands 5225 years before 2026 CE (3200 + 2026 − 1 = 5225).',
        ], answer: '5225 years (3200 + 2026 − 1 = 5225)' },
        { q: 'The whole ladder: from Jericho\u2019s walls (c. 9000 BCE) to Hammurabi\u2019s code (1754 BCE). Compute it two ways — direct subtraction and rung by rung — and confirm the routes agree.', solution: [
          'Sol. Way one, direct: both BCE, so subtract the code year from the walls year — 9000 − 1754.',
          'Now compute: 9000 − 1754 = 7246.',
          'Then way two, rung by rung: 9000 − 3200 = 5800 and 3200 − 1754 = 1446, so 5800 + 1446 = 7246.',
          'So the two routes agree: the ladder\u2019s total is 7246 years, however it is climbed.',
          'Hence 7246 years from Jericho\u2019s walls to Hammurabi\u2019s code — by direct subtraction and by rungs, identically.',
        ], answer: '7246 years, both ways (9000 − 1754 = 7246; 5800 + 1446 = 7246)' },
      ] },
      { level: 'L6', questions: [
        { q: 'Synthesis: state the surplus chain in one sentence, then date it — give the four valleys\u2019 anchor dates and compute the three gaps (Jericho to Uruk, Narmer to pyramid, Uruk to Hammurabi) plus the two eastern spans and their sum.', solution: [
          'Sol. The chain first: rivers make surplus; surplus makes record-keepers; record-keepers make states.',
          'Now the anchors: Jericho\u2019s walls c. 9000 BCE, Uruk largest and writing c. 3200 BCE, Narmer\u2019s unification c. 3100 BCE, the Great Pyramid c. 2560 BCE, Hammurabi\u2019s code 1754 BCE.',
          'Then the gaps: 9000 − 3200 = 5800; 3100 − 2560 = 540; 3200 − 1754 = 1446.',
          'So the eastern spans: Indus mature 2600 − 1900 = 700 and Shang 1600 − 1046 = 554, summing to 700 + 554 = 1254.',
          'Hence the dated story: 5800 years from walls to city, 540 from unification to pyramid, 1446 from city to code, and 1254 years of dated eastern urban life — every claim a subtraction, every subtraction a check.',
        ], answer: 'chain: river → surplus → scribe → state; gaps 5800, 540, 1446; eastern spans 700 and 554, sum 1254 (all in years, BCE anchors)' },
      ] },
    ] },
  ],
}

/* ================================================================== */
/* lesson 2.2 — from docs/research/wh-ch02-wip/part-wh202.ts            */
/* ================================================================== */
/* wh202 — lesson 2.2 'The Classical World: Greece and Rome' (seat 2-b, RUN 3)
 * Palette c22 + font f22 + helpers wh2B* — same 14 hexes as ch.1's c11. SVG law:
 * text plain, minus U+2212, years plain, font-size 11–14.5, strokes >= 1.2. */

const c22 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f22 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const wh2BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const wh2BTxt = (x: number, y: number, s: string, size = 13, color = c22.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${f22}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const wh2BLine = (x1: number, y1: number, x2: number, y2: number, color = c22.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const wh2BBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const wh2BDot = (x: number, y: number, color = c22.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const wh2BArrow = (x1: number, y1: number, x2: number, y2: number, color = c22.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}

/* wh2B figure functions — F1 Athens–Rome dual timeline, F2 imperial census panel,
 * F3 no-year-zero working panel, F4 Augustus span (solution), F5 collapse gap
 * (solution), F6 Republic vs unbroken line bars (solution). */

const wh2BF1 = (): string => {
  const b: string[] = []
  // era line (drawn first so bars paint over it)
  b.push(wh2BLine(349, 88, 349, 216, c22.orange, 1.8, '5 4'))
  b.push(wh2BTxt(349, 80, '1 BCE | 1 CE \u2014 no year 0', 11.5, c22.orange))
  // axis
  b.push(wh2BLine(76, 210, 604, 210, c22.ink, 1.8))
  // Athens events above the axis
  b.push(wh2BDot(77, 210, c22.green, 5))
  b.push(wh2BLine(77, 204, 77, 124, c22.green, 1.6))
  b.push(wh2BTxt(14, 96, 'Athens: Cleisthenes\u2019 demokratia', 11.5, c22.tealInk, 'start'))
  b.push(wh2BTxt(14, 112, '508/507 BCE', 11.5, c22.tealInk, 'start'))
  b.push(wh2BBox(118, 170, 14, 16, c22.orange, c22.red, 4))
  b.push(wh2BTxt(134, 164, 'Peloponnesian War 431\u2013404 BCE: 27 years', 11.5, c22.red, 'start'))
  b.push(wh2BDot(169, 210, c22.red, 5))
  b.push(wh2BTxt(169, 192, 'Alexander 336\u2013323 BCE: 13 years', 11.5, c22.amber))
  // Rome bars below the axis
  b.push(wh2BBox(76, 222, 258, 26, c22.teal, c22.tealInk, 6))
  b.push(wh2BTxt(205, 240, 'the Roman Republic \u00b7 482 years', 12, c22.white))
  b.push(wh2BBox(334, 222, 22, 26, c22.amber, c22.ink, 4))
  b.push(wh2BBox(356, 222, 55, 26, c22.panel, c22.mid, 4))
  b.push(wh2BBox(411, 222, 193, 26, c22.panel2, c22.orange, 6))
  b.push(wh2BTxt(507, 240, 'peak \u2192 fall = 359 years', 12, c22.orange))
  b.push(wh2BDot(411, 210, c22.red, 5))
  // year strip
  b.push(wh2BLine(345, 250, 345, 266, c22.amber, 1.6))
  b.push(wh2BTxt(75.5, 261.0, '509 BCE', 11.5, c22.ink))
  b.push(wh2BTxt(216.8, 260.7, '264', 11.5, c22.ink))
  b.push(wh2BTxt(271.7, 260.9, '146', 11.5, c22.ink))
  b.push(wh2BTxt(323.9, 260.3, '27 BCE', 11.5, c22.ink))
  b.push(wh2BTxt(411.7, 260.9, '117', 11.5, c22.ink))
  b.push(wh2BTxt(604.1, 261.0, '476', 11.5, c22.ink))
  // Augustus label
  b.push(wh2BTxt(345, 280, 'Augustus 27 BCE \u2013 14 CE = 40 years', 11.5, c22.amber))
  // Trajan labels
  b.push(wh2BTxt(480, 104, 'Trajan\u2019s peak: 117 CE', 12, c22.ink))
  b.push(wh2BTxt(480, 120, '5 million km\u00b2 \u00b7 55\u201360 million people', 11.5, c22.ink))
  b.push(wh2BArrow(465, 128, 416, 202, c22.red))
  // takeaways
  b.push(wh2BTxt(320, 316, 'one unbroken western state: 509 BCE to 476 CE = 509 + 476 \u2212 1 = 984 years', 12, c22.ink))
  b.push(wh2BTxt(320, 340, 'Athens invents citizen politics; Rome builds the state that carries the classical west.', 11.5, c22.amber))
  return wh2BSvg(640, 360, 'Athens and Rome dual timeline from 509 BCE to 476 CE with the Republic band, Augustus bar, Trajan peak and the 359-year fall gap', b)
}

const wh2BF2 = (): string => {
  const b: string[] = []
  b.push(wh2BBox(150, 14, 300, 40, c22.panel, c22.amber))
  b.push(wh2BTxt(300, 40, 'Rome at its peak vs the Han census', 13, c22.ink))
  // Rome area bar
  b.push(wh2BTxt(30, 86, 'Rome at Trajan\u2019s peak, 117 CE', 11.5, c22.tealInk, 'start'))
  b.push(wh2BBox(30, 94, 345, 30, c22.teal, c22.tealInk, 6))
  b.push(wh2BTxt(385, 114, '5 million km\u00b2', 12.5, c22.tealInk, 'start'))
  // Rome population band
  b.push(wh2BTxt(30, 148, 'Rome\u2019s people: the traditional estimate', 11.5, c22.ink, 'start'))
  b.push(wh2BBox(30, 156, 300, 26, c22.mid, c22.ink, 6))
  b.push(wh2BBox(330, 156, 30, 26, c22.panel, c22.mid, 6))
  b.push(wh2BTxt(368, 174, '55\u201360 million', 12.5, c22.ink, 'start'))
  // Han census bar
  b.push(wh2BTxt(30, 214, 'the Han census of 2 CE', 11.5, c22.ink, 'start'))
  b.push(wh2BBox(30, 222, 316, 26, c22.green, c22.ink, 6))
  b.push(wh2BTxt(354, 240, '57.7 million', 12.5, c22.ink, 'start'))
  b.push(wh2BTxt(354, 258, '(57,671,400 recorded)', 11.5, c22.ink, 'start'))
  // takeaway
  b.push(wh2BTxt(310, 322, 'the Han census of 2 CE records 57,671,400 people \u2014 57.7 million,', 12, c22.amber))
  b.push(wh2BTxt(310, 340, 'inside Rome\u2019s 55\u201360 million band: two classical empires of comparable size.', 12, c22.amber))
  return wh2BSvg(620, 360, 'Imperial census panel: Trajan 117 CE area of 5 million square km and population band 55 to 60 million beside the Han census of 2 CE at 57.7 million', b)
}

const wh2BF3 = (): string => {
  const b: string[] = []
  b.push(wh2BBox(150, 14, 320, 40, c22.panel, c22.amber))
  b.push(wh2BTxt(310, 40, 'The era line: 27 BCE to 14 CE', 13, c22.ink))
  // counting arrow
  b.push(wh2BArrow(65, 90, 415, 90, c22.amber))
  b.push(wh2BTxt(240, 76, '40 years from first to last \u2014 27 + 14 \u2212 1 = 40', 12, c22.amber))
  // year cells: 27 BCE ... 1 BCE
  for (let i = 27; i >= 1; i--) {
    const x = 60 + (27 - i) * 10
    const fill = i === 27 ? c22.amber : c22.paper
    b.push(wh2BBox(x, 108, 10, 24, fill, c22.ink, 2))
  }
  // the missing year zero
  b.push(wh2BBox(270, 108, 10, 24, c22.white, c22.red, 2))
  b.push(wh2BLine(270, 108, 280, 132, c22.red, 1.6))
  b.push(wh2BLine(280, 108, 270, 132, c22.red, 1.6))
  // CE cells: 1 CE ... 14 CE
  for (let j = 1; j <= 14; j++) {
    const x = 280 + (j - 1) * 10
    const fill = j === 14 ? c22.green : c22.paper
    b.push(wh2BBox(x, 108, 10, 24, fill, c22.ink, 2))
  }
  // labels
  b.push(wh2BTxt(165, 100, '27 BCE years', 11, c22.ink))
  b.push(wh2BTxt(350, 100, '14 CE years', 11, c22.ink))
  b.push(wh2BTxt(65, 158, '27 BCE', 11.5, c22.ink))
  b.push(wh2BTxt(272, 158, '1 BCE', 11.5, c22.ink, 'end'))
  b.push(wh2BTxt(278, 158, '1 CE', 11.5, c22.ink, 'start'))
  b.push(wh2BTxt(415, 158, '14 CE', 11.5, c22.ink))
  b.push(wh2BTxt(275, 176, 'no year 0', 11, c22.red))
  b.push(wh2BTxt(240, 204, 'count the steps, not the named years: 26 + 1 + 13 = 40', 12, c22.ink))
  b.push(wh2BTxt(240, 232, 'the era line has no zero \u2014 subtract 1 when counting across it', 11.5, c22.amber))
  return wh2BSvg(620, 250, 'No-year-zero working panel: 27 BCE cells, the missing year 0 drawn as a crossed gap cell, 14 CE cells, and 27 plus 14 minus 1 equals 40', b)
}

const wh2BF4 = (): string => {
  const b: string[] = []
  b.push(wh2BTxt(310, 40, 'Augustus\u2019 reign drawn across the era line', 12.5, c22.ink))
  b.push(wh2BArrow(125, 70, 535, 70, c22.amber))
  b.push(wh2BTxt(330, 58, 'span = 27 + 14 \u2212 1 = 40 years', 13, c22.amber))
  for (let i = 27; i >= 1; i--) {
    const x = 120 + (27 - i) * 10
    b.push(wh2BBox(x, 96, 10, 26, c22.amber, c22.ink, 2))
  }
  b.push(wh2BBox(390, 96, 10, 26, c22.white, c22.red, 2))
  b.push(wh2BLine(390, 96, 400, 122, c22.red, 1.6))
  b.push(wh2BLine(400, 96, 390, 122, c22.red, 1.6))
  for (let j = 1; j <= 14; j++) {
    const x = 400 + (j - 1) * 10
    b.push(wh2BBox(x, 96, 10, 26, c22.panel, c22.ink, 2))
  }
  b.push(wh2BTxt(125, 142, '27 BCE', 11.5, c22.ink))
  b.push(wh2BTxt(392, 142, '1 BCE', 11.5, c22.ink, 'end'))
  b.push(wh2BTxt(398, 142, '1 CE', 11.5, c22.ink, 'start'))
  b.push(wh2BTxt(535, 142, '14 CE', 11.5, c22.ink))
  b.push(wh2BTxt(395, 158, 'no year 0', 11, c22.red))
  b.push(wh2BTxt(310, 190, 'count 27 + 14, then subtract 1 for the era line: 40', 11.5, c22.amber))
  return wh2BSvg(620, 210, 'Solution figure: the Augustus 27 BCE to 14 CE span drawn as 41 named year cells with the missing year zero crossed out, totalling 40 years', b)
}

const wh2BF5 = (): string => {
  const b: string[] = []
  b.push(wh2BTxt(310, 40, 'The long slope: from Trajan\u2019s peak to the western fall', 12.5, c22.ink))
  b.push(wh2BDot(100, 80, c22.tealInk, 5))
  b.push(wh2BTxt(100, 64, 'peak, 117 CE', 11.5, c22.tealInk))
  b.push(`<polyline points="100,80 200,90 300,105 400,130 460,150 540,170" fill="none" stroke="${c22.red}" stroke-width="1.8"/>`)
  b.push(wh2BDot(540, 170, c22.red, 5))
  b.push(wh2BTxt(503.7, 168.2, 'fall, 476 CE', 11.5, c22.red))
  b.push(wh2BTxt(470, 96, 'the east carries on as Byzantium', 11.5, c22.mid))
  b.push(wh2BLine(100, 86, 100, 204, c22.ink, 1.4, '4 3'))
  b.push(wh2BLine(540, 176, 540, 204, c22.ink, 1.4, '4 3'))
  b.push(wh2BArrow(100, 204, 540, 204, c22.orange))
  b.push(wh2BTxt(320, 222, '359 years = 476 \u2212 117', 13, c22.orange))
  return wh2BSvg(620, 230, 'Solution figure: the collapse gap from the 117 CE peak down to the 476 CE western fall, 359 years, with the Byzantine east noted', b)
}

const wh2BF6 = (): string => {
  const b: string[] = []
  b.push(wh2BTxt(310, 40, 'Republic years vs the full western line', 12.5, c22.ink))
  b.push(wh2BTxt(140, 72, 'the Republic, 509 \u2192 27 BCE', 11.5, c22.tealInk, 'start'))
  b.push(wh2BBox(140, 80, 217, 34, c22.teal, c22.tealInk, 6))
  b.push(wh2BTxt(300, 102, '482 years', 12.5, c22.white))
  b.push(wh2BTxt(140, 142, 'the unbroken western line, 509 BCE \u2192 476 CE', 11.5, c22.amber, 'start'))
  b.push(wh2BBox(140, 150, 443, 34, c22.amber, c22.ink, 6))
  b.push(wh2BTxt(545, 172, '984 years', 12.5, c22.white))
  b.push(wh2BLine(357, 114, 357, 205, c22.ink, 1.4, '4 3'))
  b.push(wh2BLine(583, 184, 583, 205, c22.ink, 1.4, '4 3'))
  b.push(wh2BArrow(357, 205, 583, 205, c22.orange))
  b.push(wh2BTxt(470, 222, '984 \u2212 482 = 502 more years', 11.5, c22.orange))
  b.push(wh2BTxt(310, 244, 'the republic is half the story: the state outlives its republic by half a millennium', 11.5, c22.ink))
  return wh2BSvg(620, 260, 'Solution figure: duration bars comparing the 482-year Republic with the 984-year unbroken western line from 509 BCE to 476 CE', b)
}

export const lessonWh202: Lesson = {
  id: 'wh-classical-world-greece-and-rome',
  number: '2.2',
  title: 'The Classical World: Greece and Rome',
  concepts: [
    'the polis',
    'demokratia',
    'the Peloponnesian War',
    'Alexander',
    'the Roman Republic',
    'the Punic Wars',
    'Augustus',
    'the Pax Romana',
    'Trajan',
    'the Han mirror',
  ],
  objectives: [
    'Explain what made the polis politically inventive and how Cleisthenes\u2019 demokratia of 508/507 BCE put citizens, not aristocrats, at the centre of power',
    'Date the Roman Republic\u2019s arc \u2014 509 BCE to 27 BCE, 482 years \u2014 and place the Punic Wars\u2019 118-year span inside it',
    'Use the no-year-zero law (span = A + B \u2212 1) on imperial reigns: Augustus\u2019 40 years, the 143 years from Augustus to Trajan\u2019s peak',
    'Read Rome\u2019s peak census honestly \u2014 about 5 million km\u00b2 and 55\u201360 million people at Trajan\u2019s death in 117 CE \u2014 against the Han census of 2 CE at 57.7 million',
    'Follow the 359-year slope from the 117 CE peak to the western fall of 476 CE, and say what the eastern half carried on',
    'Connect the Han and Roman worlds as twin classical laboratories linked by the Silk Roads',
  ],
  prerequisites: ['wh-first-farmers-and-cities'],
  sources: ['wh-web-classical', 'wh-ncert-canon', 'wh-survey-ground'],
  blocks: [
    { kind: 'heading', text: 'The second act: why classical?' },
    { kind: 'para', text: 'The last lesson followed farmers into cities: irrigation, surplus, writing, and the first states along the great river valleys. This lesson is the second act of the same story. Around the middle of the first millennium BCE, on two shores of Eurasia, some of those river-valley inventions were turned inside out. On the northern shore of the Mediterranean, small city-states began asking who should hold power and experimenting with the answer; in the Yellow River basin and the coastal plains east of it, a unified administrative empire consolidated the same question in the opposite direction. Historians call the Mediterranean half of this act classical, and the label is now shared by both shores: a Greek half that invented the vocabulary, and a Roman half that built the machinery and carried it west for nearly a thousand years.' },
    { kind: 'para', text: 'The word classical is a claim, and like every claim it needs costing. It says that these societies set standards \u2014 in citizenship, law, architecture, warfare, historical writing \u2014 that later ages measured themselves against, sometimes admiringly and sometimes in rebellion. What the claim costs is proportion. The classical world was a slave-holding world; its celebrated citizenship usually excluded women, foreigners and the enslaved; its democracies practised empire, and its empires practised extermination when it paid. So this lesson holds two ideas at once: the polis and the Republic produced genuinely new political technology, and that technology served a narrow base. Keep both and the label classical becomes useful instead of ornamental.' },
    { kind: 'para', text: 'The geography is the first cause. Greece is a landscape of mountains and islands where no single power could easily swallow the whole, so political life stayed local and competitive: the polis, a city and its farmland functioning as one self-governing community. Italy offered the opposite bargain \u2014 fertile plains, a central position in the inland sea, and no deep tradition of city-state independence to overcome \u2014 so Rome grew by absorption instead. And far to the east, the Han empire governed perhaps a fifth of humanity with a census-taking bureaucracy. The Mediterranean and China were twin laboratories running the same experiment \u2014 how to organise millions of people under one political order \u2014 with opposite equipment.' },
    { kind: 'para', text: 'The lesson runs on checkable numbers, and the exercises will make you compute every one. Athens installs the demokratia in 508/507 BCE; the Peloponnesian War burns the polis world for 27 years; Alexander\u2019s 13-year reign carries Greek culture to the Indus. Rome\u2019s Republic runs 509 BCE to 27 BCE \u2014 482 years \u2014 with the Punic Wars\u2019 118-year span as its making; Augustus reigns 40 years across the era line; Trajan\u2019s empire peaks in 117 CE at about 5 million km\u00b2 and 55\u201360 million people; the western state falls in 476 CE, 359 years later. One line, one law of arithmetic across the era line, and one honest census at the far end.' },
    { kind: 'heading', text: 'The polis and the demokratia' },
    { kind: 'callout', tone: 'definition', title: 'Polis', text: 'A polis was the basic political unit of the Greek world: a city \u2014 usually small, often walled \u2014 together with its surrounding farmland and villages, organised as an independent community of citizens with its own laws, cults, assemblies and magistrates. The polis was not primarily a place but a people: a body of citizens who made, obeyed and fought for their own laws. Athens, Sparta, Corinth and Thebes were poleis; the scale was human \u2014 most held a few thousand citizens \u2014 and that scale is what made face-to-face politics possible.' },
    { kind: 'callout', tone: 'definition', title: 'Demokratia', text: 'Demokratia means literally \u201crule of the people\u201d (demos, kratos): a constitution in which sovereign decisions rest with the assembled body of citizens rather than with a monarch, an aristocratic council or a priesthood. In the Athenian version created by Cleisthenes\u2019 reforms of 508/507 BCE, the citizens\u2019 Assembly met regularly and voted the great questions of war, peace, law and finance; a re-formed council of 500 prepared its agenda; and a large share of public offices was filled by lot \u2014 sortition \u2014 so that ordinary citizens rotated through the work of government itself.' },
    { kind: 'para', text: 'Begin with the unit. A polis was small enough that a citizen could walk to the assembly and back in an afternoon, and proud enough that it counted political freedom among its possessions. That combination \u2014 tiny scale, armed and land-holding citizenship, no sacred monarchy above it \u2014 is what made the polis politically inventive. Kings and aristocrats ruled most of the ancient world; the poleis, having often begun under kings and then fallen under landowning councils, spent the seventh and sixth centuries BCE arguing about the next step, sometimes under lawgivers who codified rules, sometimes under tyrants who broke aristocratic monopolies, always with the question of who counts as the demos left open.' },
    { kind: 'para', text: 'Athens pushed the question furthest. By 508/507 BCE, after a factional crisis that had already put three regimes in as many years, Cleisthenes reorganised the citizen body into ten new tribes assembled from local demes, breaking the old aristocratic neighbourhoods\u2019 grip on voting blocks. The reforms that followed are the reason this lesson uses the word demokratia: the Assembly became the sovereign forum where citizens voted war, peace and laws; the council of 500 \u2014 fifty men from each tribe, chosen by lot \u2014 set its agenda and ran the day-to-day administration; and the principle of sortition put juries, magistracies and council seats into citizens\u2019 hands by chance rather than by birth or purchase. The citizen was conceived as an office-holder: politics was not something done to him but something he took turns doing.' },
    { kind: 'para', text: 'Costs and limits, immediately. The demos that ruled Athens meant adult male citizens only; women, resident foreigners and the enslaved majority of the workforce stood outside the circle entirely, though they lived inside all its consequences. The system also rested on empire for its day-to-day finance \u2014 tribute from allied cities paid for jury pay and naval crews \u2014 so Athenian democracy and Athenian power grew up intertwined. And the lot, for all its equality, guaranteed amateurs: a brilliant general might be followed by an incompetent one, which is exactly why the strategoi, the military commanders, stayed elected while the accounts clerks were drawn. None of this weakens the achievement; it explains its shape. The demokratia was a machine for making citizens govern, and it charged for the privilege.' },
    { kind: 'para', text: 'Now place Rome beside Athens, because the founding dates sit almost on top of each other. Roman tradition set the Republic\u2019s birth in 509 BCE \u2014 the expulsion of the last king, Tarquinius Superbus \u2014 one year before Cleisthenes\u2019 reforms: 509 \u2212 508 = 1. The near-synchrony is mostly coincidence; the two cities were solving different problems in different ways. Athens was redistributing power inside a citizen body; Rome was replacing one-man rule with annual magistrates and a senatorial aristocracy. But the coincidence is a gift to the historian: it marks the decades around 510 BCE as the moment when the western Mediterranean world joined the Aegean in the experiment of governing without a king, and it gives this lesson its first honest gap to compute.' },
    { kind: 'example', title: 'One year between two experiments', steps: [
      'Sol. The claim to check: Rome\u2019s Republic and Athens\u2019 demokratia began one year apart \u2014 and the gap must be read honestly, not celebrated into significance.',
      'Now, fix the dates: Roman tradition dates the king\u2019s expulsion and the Republic\u2019s founding to 509 BCE; Cleisthenes\u2019 tribal reorganisation and demokratia reforms are dated 508/507 BCE.',
      'So, subtract within the same BCE scale: 509 \u2212 508 = 1 year between the traditional founding dates \u2014 both events on the same side of the era line, so plain subtraction applies, no era-line correction needed.',
      'Then, read honestly: the 509 date is a later Roman tradition (modern scholars treat the early Republic\u2019s details as reconstruction), and 508/507 is a range; so the honest statement is \u201cabout one year apart on the traditional chronology,\u201d not \u201cRome copied Athens\u201d \u2014 no evidence says so.',
      'Hence: the gap is 1 year as the sources give them, and its real work is chronological bookkeeping \u2014 anchoring both experiments in the same decade of the sixth century BCE\u2019s close.',
    ] },
    { kind: 'figure', caption: 'Figure 1. The Athens\u2013Rome dual timeline, 509 BCE to 476 CE. Athens\u2019 demokratia (508/507), the Peloponnesian War (431\u2013404) and Alexander (336\u2013323) sit above the axis in the Greek register; below it Rome\u2019s Republic band runs 482 years to Augustus, whose 40-year reign straddles the era line, then the 359-year slope from Trajan\u2019s 117 CE peak to the 476 CE fall. The whole line is one unbroken western state: 509 + 476 \u2212 1 = 984 years.', svg: wh2BF1() },
    { kind: 'para', text: 'Figure 1 is the lesson\u2019s spine, and it deserves a slow read. Everything Greek happens on the left third of the axis: Cleisthenes\u2019 reforms sit almost on top of Rome\u2019s founding dot; the Peloponnesian War\u2019s 27-year band and Alexander\u2019s 13-year reign follow within the next century and a half. Everything Roman fills the remaining two thirds: the Republic band stretching 482 years, the amber sliver of Augustus straddling the era line \u2014 notice it is the only band that crosses 1 BCE to 1 CE \u2014 and the long orange slope from Trajan\u2019s peak to the fall. The figure\u2019s honest lesson is asymmetry: the Greek cities invented the political forms in a burst of two centuries, and Rome spent nearly eight centuries proving one of them could be scaled to a world estate.' },
    { kind: 'para', text: 'Read the axis as arithmetic, too. The gap between Rome\u2019s founding and the fall of the west is 509 + 476 \u2212 1 = 984 years, because the era line holds no year zero \u2014 a law this lesson works through in full below. The Republic\u2019s own band is 509 \u2212 27 = 482 years. From Augustus to the peak under Trajan is 27 + 117 \u2212 1 = 143 years. From the peak to the fall is 476 \u2212 117 = 359 years. Each of those numbers is pinned, checkable, and about to earn its keep in the exercises \u2014 the axis is not decoration but a worksheet drawn to scale.' },
    { kind: 'heading', text: 'War and the Macedonian interlude' },
    { kind: 'para', text: 'The polis world\u2019s proudest century \u2014 the one in which Athens\u2019 democracy defeated Persia\u2019s second invasion, founded an alliance-empire, and rebuilt the acropolis \u2014 ended in a war of attrition against Sparta. The Peloponnesian War, fought from 431 to 404 BCE between the Athenian-led Delian League and the Spartan-led Peloponnesian League, ran 27 years by our arithmetic: 431 \u2212 404 = 27, no era line crossed, plain subtraction. Thucydides, an exiled Athenian general who lived through it, wrote its history on the principle that it would be great because both sides were at their peak \u2014 and he was right in a way he did not intend: the war became the classical case study of how a league of small states exhausts itself.' },
    { kind: 'para', text: 'What 27 years of war did to the polis is the point. The war was fought everywhere the poleis lived \u2014 in Attica\u2019s fields, at Syracuse in Sicily, in the Aegean islands \u2014 and its costs were demographic, fiscal and moral: plague inside the besieged city, fleets lost in Sicily, allies flipping sides, stasis (civil strife) inside city after city. Sparta won in 404, tore down Athens\u2019 long walls and installed a junta; but no power could hold the Greek system together afterwards, and the fourth century was a grinding series of shifting leagues and hegemonies. The polis as a political form was not abolished \u2014 it kept its assemblies and its laws for centuries \u2014 but the age in which a polis could set the terms of its own security was over. A political unit sized for an afternoon\u2019s assembly had met a strategic problem sized for an empire.' },
    { kind: 'para', text: 'The problem found its exploiter quickly. Macedon, the half-peripheral kingdom north of the poleis, had drilled a professional infantry in phalanx formation and built the best combined-arms machine of the day; its king Philip II beat a coalition of the southern poleis at Chaeronea in 338 BCE and brought the mainland under Macedonian command. His son Alexander, aged twenty at the accession, crossed to Asia in 334 BCE and in a reign of 13 years (336\u2013323) broke the Persian empire at three decisive battles, took Egypt, and marched as far as the Indus before his army refused to go on. The arithmetic is worth pausing over: 336 \u2212 323 = 13 \u2014 thirteen years to dismantle the largest empire the Mediterranean world had known. Alexander died in Babylon in June 323 BCE, in his thirty-third year, and his generals divided the conquest within a generation.' },
    { kind: 'callout', tone: 'definition', title: 'Hellenistic', text: 'Hellenistic names the centuries after Alexander (conventionally 323 BCE to about 31 BCE) in which Greek language, coinage, art, urban forms and political habits spread and mixed across the lands of the former Persian empire \u2014 Egypt under the Ptolemies, Asia under the Seleucids, and beyond \u2014 fusing with local traditions to produce new, cosmopolitan cultures. The Hellenistic world is the bridge this lesson\u2019s Roman half will walk: Rome conquered the Hellenistic east militarily, but the east\u2019s Greek culture, administration and luxury conquered Roman taste in return.' },
    { kind: 'para', text: 'Call the Macedonian episode an interlude, as the heading does, because it changed the carrier of Greek culture without erasing the polis. Alexandria in Egypt, with its library and its museum, was a polis-sized civic engine bolted onto a continental empire; Greek became the administrative tongue from the Aegean to Afghanistan; and the scattered Greek-speaking cities of Asia became the nodes through which Roman conquerors would later move. The bridge ran eastward in ideas as well: astronomy and geometry traded routes with Babylonian arithmetic and Indian numbers along the very corridors the conquests opened. When Rome arrived in the east, it did not meet the polis world of 431 BCE \u2014 it met the Hellenistic synthesis, and hired it.' },
    { kind: 'heading', text: 'The Roman Republic' },
    { kind: 'para', text: 'Rome\u2019s Republic, as tradition dates it, began with an expulsion: in 509 BCE the aristocracy and people of the city drove out Tarquinius Superbus, the last of the kings, and swore never again to tolerate one. What they built instead was a constitution of distributed offices: two consuls elected annually and equal in power so that neither could become a king; a senate of elder statesmen from the great families advising and, in practice, steering; and popular assemblies that elected the magistrates and, in time, passed the laws. The Republic was a compromise frozen into institutions \u2014 patrician families kept the social weight, plebeian citizens kept the votes and the veto \u2014 and its genius was that it could survive losing individual battles, years and men: no office lasted long enough to become a throne.' },
    { kind: 'para', text: 'For its first two centuries the Republic was a regional power in central Italy, fighting neighbours league by league and absorbing the defeated with a particular Roman trick: it turned enemies into partners, extending citizenship or allied status with obligations on both sides, so that every war left the manpower base larger. By 264 BCE Rome controlled the Italian peninsula below the Po, and it now faced the western Mediterranean\u2019s other great power: Carthage, the maritime trading empire of the Phoenician diaspora, with its harbours, its mercenaries and its hegemony over Sicily, Sardinia and the Spanish coasts. The collision came over Sicily and lasted, with interruptions, for more than a century.' },
    { kind: 'para', text: 'The three Punic Wars ran across a 118-year span \u2014 264 to 146 BCE: 264 \u2212 146 = 118. The first (264\u2013241) was a naval war for Sicily that taught a farming people to build fleets in their hundreds; the second (218\u2013201) brought Hannibal and his elephants over the Alps, slaughtered Roman armies at Trebia, Trasimene and Cannae, and ended when a younger Scipio took the war to Africa and beat him at Zama; the third (149\u2013146) was the grim epilogue in which a besieging army razed Carthage itself. Count the arithmetic honestly: the wars were not 118 years of continuous fighting \u2014 the fighting years add up to far less \u2014 but the span matters, because every year of it remade Roman society, and 146 BCE left Rome without a rival west of the Aegean.' },
    { kind: 'para', text: 'What the wars built, at scale, was a Mediterranean estate. Victory produced provinces \u2014 Sicily, Sardinia and Corsica, then Spain, then Africa and Macedonia \u2014 each governed by a Roman magistrate with an army and a tax demand; tribute and plunder flowed toward the city; and the Republic\u2019s original machinery, designed for a city-state, now administered an empire from a senate chamber. The strain showed in the countryside: smallholders who farmed Italy\u2019s fields were conscripted for years at a time, their plots absorbed into vast estates worked by slaves captured in the conquests, while a landless urban mass grew in Rome itself. The Republic had solved its security problem so well that it destabilised its own foundations \u2014 the reformers of the late second century BCE died for proposing land laws, and the first century BCE opened with generals marching their legions on Rome.' },
    { kind: 'example', title: 'How 118 years of Punic wars remake a city-state', steps: [
      'Sol. Trace the causal chain the wars set moving \u2014 grain, fleet, provinces, generals \u2014 and watch a city-state become a Mediterranean power.',
      'Now, the fleet: Sicily in 264 BCE forced Rome to fight at sea; by the war\u2019s end it had built and lost fleets in their hundreds and learned naval logistics as a habit.',
      'So, the provinces: victory left overseas possessions that could not be governed by annual committees of farmers \u2014 Sicily in 241 BCE became the first province, a permanent governed territory with a standing tax demand.',
      'Then, the generals: provinces meant multi-year commands, armies loyal to their commanders, and fortunes for the men who held both \u2014 the office that ends the story, from Marius through Sulla to Caesar, grows directly out of this soil.',
      'Hence the span\u2019s meaning: 264 \u2212 146 = 118 years that turned a hard-pressed city-state into an empire\u2019s manager \u2014 and manager of an empire, the Republic was already carrying the institutions that would end it.',
    ] },
    { kind: 'para', text: 'Set the Republic\u2019s whole arc on one line and count it: 509 BCE to 27 BCE is 509 \u2212 27 = 482 years \u2014 nearly five centuries of annual magistrates, senatorial debates and plebeian vetoes, and the single longest-reigning constitutional order in the ancient Mediterranean. The crisis that consumed its last century was not one event but a feedback loop: provincial commands created private armies; private armies made senators into warlords; civil war made each new warlord the state\u2019s rescuer; and the rescuer\u2019s rewards required more provinces and more armies. Julius Caesar, conqueror of Gaul and briefly dictator, was assassinated in 44 BCE for grasping at kingship; thirteen more years of civil war followed his death, ending at Actium in 31 BCE, when Octavian defeated Antony and Cleopatra and stood, at thirty-two, master of the Roman world alone.' },
    { kind: 'figure', caption: 'Figure 2. The imperial census panel. Rome\u2019s estate at Trajan\u2019s 117 CE peak \u2014 about 5 million km\u00b2 \u2014 drawn beside the traditional population band of 55\u201360 million, and the Han empire\u2019s census of 2 CE, which registered 57,671,400 people: about 57.7 million, inside Rome\u2019s band. The two bars share one scale; the two ends of Eurasia carried classical populations of comparable size.', svg: wh2BF2() },
    { kind: 'para', text: 'Octavian\u2019s settlement of 27 BCE is the hinge of Figure 2\u2019s left side and of Roman history. He renounced the war powers and the panic they caused, kept the substance, and took the name Augustus \u2014 \u201cthe revered one\u201d \u2014 along with control of the frontier armies and the provinces that needed them. The Republic\u2019s forms survived: consuls still elected, senate still consulted, assemblies still meeting. The Republic\u2019s power had moved: one man held the army, the treasury and the veto over appointments. This constitutional fiction is the principate \u2014 the princeps, first citizen, ruling a restored-looking Republic that was in fact a monarchy with its roots hidden. Augustus reigned from 27 BCE to 14 CE: 27 + 14 \u2212 1 = 40 years across the era line, long enough to train successors and to make the fiction habitual.' },
    { kind: 'para', text: 'The order Augustus built \u2014 and the Julio-Claudians, Flavians and the adopted \u201cfive good emperors\u201d after him maintained \u2014 rested on three load-bearing institutions. Roads: a graded, bridged, milestone-marked network radiating from the city, built first for the legions\u2019 boots and couriers\u2019 relays, then colonised by trade until it was the empire\u2019s circulatory system. Law: Roman private law \u2014 contracts, property, inheritance, the rights of persons \u2014 administered by magistrates and jurists whose reasoning still structures legal training today, extended city by city until the Mediterranean shared one legal grammar. The army: about thirty legions, permanently enrolled and professionally drilled, garrisoning the frontiers, and in their idle hours building the roads, bridges, aqueducts and fortifications that the provinces ran on.' },
    { kind: 'para', text: 'The Pax Romana \u2014 the two centuries of general internal peace from Augustus onward \u2014 was the compound interest on those institutions. Piracy suppressed, customs barriers internal erased, a common coinage minted from Britain to Syria: trade integrated the inland sea at a depth it had never reached before, and provincial elites bought into the order because the order paid them. The census figure on the right of Figure 2 is the era\u2019s scoreboard. At Trajan\u2019s death in 117 CE the empire was at its largest \u2014 about 5 million km\u00b2, from the Atlantic to the Euphrates, Britain to the Sahara \u2014 and its traditional population estimate stands at 55\u201360 million. At the opposite end of Eurasia, the Han census of 2 CE recorded 57,671,400 people, about 57.7 million. Two empires, neither aware of the other\u2019s statistics, holding populations of the same order of magnitude. The Silk Roads that connected them are the next lesson\u2019s story; here, mark the symmetry: the classical age happened on both ends of the continent at once.' },
    { kind: 'figure', caption: 'Figure 3. The no-year-zero working panel. Augustus\u2019 reign drawn as named year cells: 27 BCE years, then the crossed gap where year zero would be, then 14 CE years. Counting named years gives 27 + 14 = 41; counting elapsed steps gives 26 + 1 + 13 = 40. The era line itself eats the difference \u2014 there is no year 0 to bridge 1 BCE to 1 CE.', svg: wh2BF3() },
    { kind: 'para', text: 'Figure 3 makes the era line physical, because this is where date arithmetic goes wrong. The calendar as historians use it runs \u2026 2 BCE, 1 BCE, 1 CE, 2 CE \u2026 with no year zero between the eras \u2014 a fact inherited from a sixth-century monk who numbered years backward from 1 CE and simply had no zero in his arithmetic. Every span that crosses the line therefore needs one subtraction: from 27 BCE to 14 CE the naive sum 27 + 14 = 41 counts the two runs of named years, but the crossing itself supplies no zeroth year to step on, so the true elapsed span is 27 + 14 \u2212 1 = 40. The derivation below states the law once, works the Augustus case, and leaves you with the three spans this lesson will keep computing.' },
    { kind: 'derivation', title: 'Reign spans across the era line', statement: 'Given a reign beginning A years before the era line and ending B years after it, find the elapsed span, using the calendar\u2019s absence of a year zero.', steps: [
      { label: 'State the law', explanation: 'The year sequence is \u2026 2 BCE, 1 BCE, 1 CE, 2 CE \u2026 with no zero between 1 BCE and 1 CE. A span that crosses the line therefore counts A years on one side plus B years on the other, minus the one overlap at the joint itself: span = A + B \u2212 1.', formula: 'span = A + B - 1' },
      { label: 'Work the Augustus case', explanation: 'Augustus held power from 27 BCE to 14 CE: A = 27, B = 14. The naive sum 27 + 14 = 41 counts named years; the true span is 27 + 14 \u2212 1 = 40 \u2014 twenty-six steps from 27 BCE to 1 BCE, one step across the era line, thirteen more to 14 CE.', formula: '27 + 14 - 1 = 40' },
      { label: 'Apply to the lesson\u2019s other crossings', explanation: 'Augustus to Trajan\u2019s peak: 27 + 117 \u2212 1 = 143 years. The whole western line from the Republic\u2019s founding to the fall: 509 + 476 \u2212 1 = 984 years. Spans that stay on one side of the line need no correction: the Republic\u2019s 509 \u2212 27 = 482 years and the peak-to-fall 476 \u2212 117 = 359 years are plain subtraction.', formula: '27 + 117 - 1 = 143,\\ 509 + 476 - 1 = 984' },
    ], result: 'Any BCE-to-CE span is A + B \u2212 1 because the calendar holds no year zero: Augustus 27 BCE to 14 CE = 40 years; Augustus to Trajan\u2019s peak = 143; the unbroken western line 509 BCE to 476 CE = 984 years.' },
    { kind: 'heading', text: 'The fall, honestly' },
    { kind: 'para', text: 'Now read the right third of Figure 1 slowly, because it is the lesson\u2019s hardest honesty test. From Trajan\u2019s peak in 117 CE to the fall of the western empire in 476 CE is 476 \u2212 117 = 359 years. Those 359 years were not a collapse in the sense of a building falling \u2014 they were a slope: the empire lost first the transient conquests beyond the rivers, then the coherence of its succession (the third century\u2019s civil wars and usurpations), then the administrative unity (Diocletian\u2019s division of the state into eastern and western halves), then the tax base and the western field armies, and finally the fiction itself, when in 476 CE the last western emperor, a boy named Romulus Augustulus, was pensioned off by a Germanic general who ruled Italy as a king in all but name.' },
    { kind: 'para', text: 'A slope needs its causes named, and the honest list is structural rather than moral: a state of 5 million km\u00b2 defending long land frontiers with a professional army that cost the treasury everything it earned; a succession rule that treated the empire as spoils; an economy in which plague, recoinage and tax flight drained the cities; and a frontier that had become a filter rather than a wall, through which Gothic and Germanic peoples moved \u2014 sometimes as recruits, sometimes as refugees, finally as kingdoms in possession. None of this means the empire \u201cfell\u201d everywhere at once: the speed varied by province by decade, and the eastern half \u2014 Greek-speaking, richer, better defended at the Bosporus \u2014 carried on for another thousand years as the Byzantine empire, keeping Roman law, Roman roads and the imperial title until Constantinople fell in 1453.' },
    { kind: 'para', text: 'And what does \u201cfall\u201d mean for a census? The 55\u201360 million people of Trajan\u2019s peak did not vanish in 476; the estate shrank, the tax collector withdrew, and the population redistributed into smaller polities \u2014 Gothic, Frankish, Visigothic, Vandal \u2014 whose kings inherited Roman taxation, Roman law courts and Roman church structures. The western fall of 476 is a date in the history of sovereignty, not of humanity: the state line breaks, the people continue. That is precisely why this lesson counts the western state as one unbroken line from 509 BCE to 476 CE \u2014 509 + 476 \u2212 1 = 984 years \u2014 and why the number is worth knowing: it measures how long one constitutional community held the same Mediterranean heartland, through republic, principate and slope, before the western half of it changed hands.' },
    { kind: 'table', head: ['Event', 'Dates', 'Span or gap', 'How computed'], rows: [
      ['Athens\u2019 demokratia after Cleisthenes\u2019 reforms', '508/507 BCE', '1 year after Rome\u2019s Republic', '509 \u2212 508 = 1'],
      ['Peloponnesian War', '431\u2013404 BCE', '27 years', '431 \u2212 404 = 27'],
      ['Alexander\u2019s reign', '336\u2013323 BCE', '13 years', '336 \u2212 323 = 13'],
      ['Roman Republic', '509 \u2192 27 BCE', '482 years', '509 \u2212 27 = 482'],
      ['Punic Wars\u2019 span', '264\u2013146 BCE', '118 years', '264 \u2212 146 = 118'],
      ['Augustus\u2019 reign (principate opens)', '27 BCE \u2192 14 CE', '40 years', '27 + 14 \u2212 1 = 40'],
      ['Augustus to Trajan\u2019s peak', '27 BCE \u2192 117 CE', '143 years', '27 + 117 \u2212 1 = 143'],
      ['Peak to western fall', '117 \u2192 476 CE', '359 years', '476 \u2212 117 = 359'],
      ['Unbroken western line', '509 BCE \u2192 476 CE', '984 years', '509 + 476 \u2212 1 = 984'],
      ['Han census beside Rome\u2019s band', '2 CE vs 117 CE', '57.7 vs 55\u201360 million', '57.7 inside 55\u201360'],
    ] },
    { kind: 'callout', tone: 'insight', title: 'What the medieval world inherits', text: 'The classical inventions do not die with the western state; they are the medieval world\u2019s starting capital. Roman law survives in the east\u2019s codifications and the west\u2019s church courts. The roads survive as the skeleton of European travel for a millennium. The Assembly idea \u2014 that ordinary citizens may legitimately deliberate and vote \u2014 survives in councils, estates, parliaments and the entire vocabulary of republican government. Even the census idea survives in the church\u2019s parish registers. When a later lesson hands you the medieval world, its institutions will already be speaking Latin and Greek.' },
    { kind: 'callout', tone: 'exam', title: 'Where this is examined', text: 'UPSC GS-I sets the classical register directly: the polis and Athenian democracy, Alexander\u2019s campaigns and the Hellenistic world, the Republic-to-principate transition, Roman administration and law, and comparative questions that pair Rome with Han China. The NCERT Themes treatment (chapter 4 of the Themes in World History reader) uses exactly these anchors \u2014 the Roman Republic\u2019s institutions, slavery in the classical economies, and the late-antique transition \u2014 so practise citing the census and the date arithmetic as evidence, not decoration. The AP World unit on classical Mediterranean empires tests the same spans and the Rome\u2013Han comparison, usually with a map or a census-style prompt.' },
    { kind: 'terms', items: [
      { term: 'Polis', def: 'The self-governing city-state of the Greek world \u2014 city plus farmland plus citizen body \u2014 the political unit in which the demokratia was built.' },
      { term: 'Demokratia', def: '\u201cRule of the people\u201d: Cleisthenes\u2019 508/507 BCE constitution putting the citizen Assembly, the council of 500 and the lot at Athens\u2019 centre.' },
      { term: 'Assembly', def: 'The sovereign citizens\u2019 forum of a polis; at Athens it voted war, peace, laws and finance, and any citizen could speak and vote.' },
      { term: 'Sortition (the lot)', def: 'Filling public offices by chance rather than election or birth \u2014 the demokratia\u2019s device for making citizens take turns governing.' },
      { term: 'Hellenistic', def: 'The post-Alexander centuries (from 323 BCE) in which Greek culture fused with the former Persian empire\u2019s lands \u2014 the bridge east that Rome later walked.' },
      { term: 'Roman Republic', def: 'The constitution of annual magistrates, senate and assemblies that ran Rome from its traditional founding in 509 BCE to 27 BCE \u2014 482 years.' },
      { term: 'Punic Wars', def: 'The three wars against Carthage spanning 264\u2013146 BCE (118 years) that made Rome a Mediterranean empire and remade its society.' },
      { term: 'Principate', def: 'Augustus\u2019 27 BCE settlement: monarchy in substance, restored Republic in form \u2014 the princeps holding army, treasury and appointments.' },
      { term: 'Pax Romana', def: 'The two centuries of internal peace, roads, coinage and law from Augustus onward \u2014 the compound interest that made the Mediterranean one market.' },
      { term: 'Legion', def: 'The Roman heavy-infantry division of some 4,000\u20136,000 men; thirty-ish legions on the frontiers were the empire\u2019s garrison and its builders.' },
      { term: 'Census', def: 'The state\u2019s registered count of people and property \u2014 Rome\u2019s traditional 55\u201360 million at the 117 CE peak; the Han\u2019s 57.7 million in 2 CE.' },
    ] },
    { kind: 'formula', name: 'The no-year-zero law', latex: 'span = A + B - 1', note: 'a BCE-to-CE span crosses a calendar with no year 0: Augustus 27 + 14 \u2212 1 = 40 years' },
    { kind: 'formula', name: 'The Republic\u2019s arc', latex: '509 - 27 = 482', note: 'same-side span, plain subtraction: the Republic runs 482 years from founding to Augustus' },
    { kind: 'formula', name: 'The peak-to-fall gap', latex: '476 - 117 = 359', note: 'same-side span: Trajan\u2019s 117 CE peak to the western fall of 476 CE' },
    { kind: 'formula', name: 'The unbroken western line', latex: '509 + 476 - 1 = 984', note: 'one constitutional community from Republic\u2019s founding to western fall, era line crossed once' },
    { kind: 'formula', name: 'Augustus to Trajan', latex: '27 + 117 - 1 = 143', note: 'from the principate\u2019s open to the empire\u2019s largest extent under Trajan' },
    { kind: 'quiz', title: 'Self-check quiz', items: [
      { q: 'Cleisthenes rebuilt Athens\u2019 tribes in 508/507 BCE around deme-based voting units. The word for the system he created \u2014 literally \u201crule of the people\u201d \u2014 is \u2026', options: ['demokratia, with the Assembly, the council of 500 and the lot at its centre', 'oligarchy, the constitution in which the few wealthy hold all offices', 'tyranny, the emergency rule of one aristocratic strongman', 'autocracy, the concentration of all power in a single monarch'], answer: 0, explain: 'Demokratia (demos + kratos) is the lesson\u2019s pinned term for Cleisthenes\u2019 system: sovereign Assembly, agenda-setting council chosen by lot, offices filled by sortition. Option (b) names the rival the reforms displaced; option (c) is the sixth-century pattern the poleis outgrew; option (d) describes the monarchy the Greek world largely lacked \u2014 none of these carries the citizens\u2019 Assembly the term requires.' },
      { q: 'Roman tradition dates the founding of the Republic \u2014 the expulsion of the last king \u2014 to \u2026', options: ['753 BCE, the legendary founding of the city itself', '431 BCE, the year the Peloponnesian War broke out', '264 BCE, the outbreak of the First Punic War', '509 BCE, one year before Cleisthenes\u2019 demokratia reforms at Athens'], answer: 3, explain: 'The Republic\u2019s traditional founding is 509 BCE \u2014 and 509 \u2212 508 = 1, the honest one-year gap to Athens\u2019 reforms. Option (a) is the city\u2019s mythic foundation, two and a half centuries earlier; option (b) dates a Greek war Rome had nothing to do with; option (c) dates the Sicilian collision that made the Republic a naval power a quarter-millennium after its birth.' },
      { q: 'The reign that opened the principate \u2014 27 BCE to 14 CE, forty years spanning the era line \u2014 belonged to \u2026', options: ['Julius Caesar, the dictator assassinated in 44 BCE', 'Marcus Aurelius, the philosopher-emperor of the late second century', 'Augustus, who took the name in 27 BCE and held army, treasury and appointments', 'Trajan, the optimus princeps under whom the empire reached its largest extent'], answer: 2, explain: 'Augustus is the pinned case: 27 BCE \u2192 14 CE, and 27 + 14 \u2212 1 = 40 years across the era line, opening the principate. Caesar died before the settlement and never held the name Augustus; Marcus Aurelius reigns nearly two centuries later in the Antonine succession; Trajan inherits the principate and extends it \u2014 he closes the arc, he does not open it.' },
      { q: 'The Roman Empire reached its largest territorial extent \u2014 about 5 million km\u00b2, population traditionally 55\u201360 million \u2014 under \u2026', options: ['Augustus, in the settlement years after Actium', 'Trajan, at the 117 CE peak after the Dacian and eastern conquests', 'Hadrian, who consolidated and built walls along the frontiers', 'Diocletian, who redivided and fortified the empire late in the third century'], answer: 1, explain: 'Trajan\u2019s death in 117 CE marks the maximum: the pinned 5 million km\u00b2 and the 55\u201360 million band. Augustus organised the estate but did not hold its maximum; Hadrian voluntarily gave up Trajan\u2019s eastern conquests and drew lines instead of arrows; Diocletian inherits a smaller, reorganised state two centuries down the slope \u2014 after the peak, not at it.' },
      { q: 'Counting the western Roman state as one unbroken constitutional line from the Republic\u2019s founding to the conventional western fall, its length is \u2026', options: ['984 years \u2014 509 + 476 \u2212 1, because no year zero separates the eras', '482 years \u2014 the Republic\u2019s arc from 509 to 27 BCE', '40 years \u2014 Augustus\u2019 reign across the era line', '985 years \u2014 509 + 476, counting the era line as a normal year'], answer: 0, explain: 'The unbroken line runs 509 BCE \u2192 476 CE: 509 + 476 \u2212 1 = 984 years, the pinned no-year-zero computation. Option (b) is the Republic\u2019s 482-year arc, which stops at Augustus; option (c) is one reign, not the state\u2019s line; option (d) is the classic error the derivation dismantles \u2014 adding without subtracting 1, as if the calendar held a year 0.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Define the polis in two sentences, and name the three political instruments of the demokratia that this lesson pins to Cleisthenes\u2019 reforms of 508/507 BCE.', solution: [
          'Sol. Answer the definition first, then the instruments \u2014 both come straight from the lesson\u2019s pinned facts.',
          'The polis is the basic political unit of the Greek world: a city with its farmland, organised as an independent community of citizens making their own laws.',
          'Its political work ran through face-to-face institutions, because the scale \u2014 a few thousand citizens \u2014 let everyone attend.',
          'Instrument 1: the Assembly, the sovereign forum where citizens voted war, peace, laws and finance.',
          'Instrument 2: the council of 500, chosen by lot from the ten tribes, which set the Assembly\u2019s agenda; Instrument 3: the lot itself \u2014 sortition filling juries and offices so citizens took turns governing.',
          'Hence: the polis is the unit, and the demokratia\u2019s instruments are the Assembly, the council (by lot) and sortition \u2014 the citizen as office-holder.',
        ], answer: 'polis = independent citizen city-state; instruments = the Assembly, the council of 500, and the lot (sortition)' },
        { q: 'Arrange these events in chronological order and give each its pinned date: Augustus\u2019 principate opens; Cleisthenes\u2019 reforms; the fall of the western empire; the Republic\u2019s founding; Alexander\u2019s accession; the Peloponnesian War\u2019s outbreak.', solution: [
          'Sol. Work down the BCE scale first, then cross the era line with the no-year-zero law in mind.',
          'Rome\u2019s Republic is founded in 509 BCE \u2014 earliest of the six.',
          'Cleisthenes\u2019 reforms follow in 508/507 BCE (the honest 1-year gap: 509 \u2212 508 = 1).',
          'The Peloponnesian War breaks out in 431 BCE; Alexander accedes in 336 BCE.',
          'The era line passes uncounted: Augustus\u2019 principate opens in 27 BCE, and the western empire falls in 476 CE \u2014 the only CE event in the list.',
          'Hence: 509 BCE (Republic), 508/507 (reforms), 431 (war), 336 (Alexander), 27 (principate), 476 CE (fall).',
        ], answer: 'Republic 509 BCE \u2192 Cleisthenes 508/507 \u2192 Peloponnesian War 431 \u2192 Alexander 336 \u2192 Augustus 27 \u2192 western fall 476 CE' },
        { q: 'State the three pinned numbers of Trajan\u2019s peak (year, area, population), and say which lesson fact makes the Han empire its mirror.', solution: [
          'Sol. The peak numbers are pinned by the lesson\u2019s figure and prose; the mirror is a census.',
          'Year: 117 CE, the peak of Roman territorial extent at Trajan\u2019s death.',
          'Area: about 5 million km\u00b2, from the Atlantic to the Euphrates.',
          'Population: the traditional estimate of 55\u201360 million people.',
          'The mirror: the Han census of 2 CE records 57,671,400 people \u2014 about 57.7 million \u2014 inside Rome\u2019s band: two classical empires of comparable population at opposite ends of Eurasia.',
          'Hence: 117 CE, about 5 million km\u00b2, 55\u201360 million \u2014 mirrored by the Han\u2019s 57.7 million in 2 CE.',
        ], answer: '117 CE; about 5 million km\u00b2; 55\u201360 million people \u2014 mirrored by the Han census of 2 CE at 57.7 million' },
      ] },
      { level: 'L2', questions: [
        { q: 'Compute the length of the Peloponnesian War (431\u2013404 BCE) and the length of Alexander\u2019s reign (336\u2013323 BCE). Both stay on one side of the era line \u2014 say why the arithmetic needs no correction.', solution: [
          'Sol. Both spans are BCE-to-BCE, so plain subtraction applies; no era line is crossed.',
          'The Peloponnesian War: 431 \u2212 404 = 27 years between outbreak and Spartan victory.',
          'Alexander\u2019s reign: 336 \u2212 323 = 13 years from accession to death in Babylon.',
          'The correction A + B \u2212 1 is only for spans that cross 1 BCE to 1 CE; subtracting within BCE is ordinary arithmetic.',
          'Hence: the war ran 27 years and Alexander reigned 13 \u2014 both plain subtractions, no year-zero correction needed.',
        ], answer: 'Peloponnesian War = 431 \u2212 404 = 27 years; Alexander = 336 \u2212 323 = 13 years' },
        { q: 'Rome\u2019s Republic is traditionally dated 509 BCE and Cleisthenes\u2019 reforms 508/507 BCE. Compute the gap between the two founding dates and state what the gap does NOT prove.', solution: [
          'Sol. Both dates sit on the BCE side, so subtract directly: 509 \u2212 508 = 1.',
          'Now check the edge: the 508/507 is a two-year range, so the honest gap is about one year (509 \u2212 507 = 2 at the widest).',
          'So the traditional founding dates are one year apart \u2014 the same decade\u2019s close, as Figure 1 draws them.',
          'What it does not prove: influence or copying \u2014 Rome replaced a king with annual magistrates while Athens redistributed power to citizens; different problems, different solutions.',
          'Hence: gap = 1 year on the traditional chronology, evidence of synchrony, not of borrowing.',
        ], answer: '509 \u2212 508 = 1 year apart on the traditional chronology; it proves synchrony, not influence' },
        { q: 'Augustus reigned from 27 BCE to 14 CE. Compute the reign\u2019s length using the no-year-zero law, and show the naive count it corrects.', solution: [
          'Sol. The span crosses the era line, so the law applies: span = A + B \u2212 1 with A = 27, B = 14.',
          'Now the naive count: 27 + 14 = 41 named years \u2014 but the calendar holds no year 0 between 1 BCE and 1 CE.',
          'So correct it: 27 + 14 \u2212 1 = 40 years, as the working panel draws with the crossed gap cell.',
          'Then count the steps honestly: 26 steps from 27 BCE to 1 BCE, 1 step across the era line, 13 more to 14 CE \u2014 26 + 1 + 13 = 40.',
          'Hence: Augustus reigned 40 years (27 + 14 \u2212 1), not 41.', ],
          answer: '27 + 14 \u2212 1 = 40 years (the naive 27 + 14 = 41 double-counts across the yearless line)', figures: [
          { caption: 'The Augustus 40-year span drawn across the era line: 27 amber BCE cells, the crossed no-year-0 gap, 14 pale CE cells, and the arrow labelled 27 + 14 \u2212 1 = 40.', svg: wh2BF4() },
        ] },
      ] },
      { level: 'L3', questions: [
        { q: 'The Roman Republic ran from its traditional founding in 509 BCE to Augustus\u2019 settlement in 27 BCE. Compute the Republic\u2019s span, and compare it with Alexander\u2019s 13-year reign \u2014 how many times would Alexander\u2019s whole career fit into the Republic\u2019s arc?', solution: [
          'Sol. The Republic\u2019s dates stay on the BCE side: 509 \u2212 27 = 482 years.',
          'Now the comparison: 482 \u00f7 13 = 37 remainder 1, since 13 \u00d7 37 = 481.',
          'So Alexander\u2019s entire 13-year career would fit into the Republic\u2019s arc 37 full times, with 1 year left over.',
          'Then read the proportion: the Republic outlasted the Macedonian interlude by more than four centuries of annual magistrates.',
          'Hence: the Republic ran 482 years \u2014 482 \u00f7 13 = 37 Alexander-length reigns plus 1 spare year.',
        ], answer: '509 \u2212 27 = 482 years; 482 \u00f7 13 = 37 full Alexander reigns (481) with 1 year to spare' },
        { q: 'The three Punic Wars span 264\u2013146 BCE. Compute the span, and show how many times the 27-year Peloponnesian War would fit into it, with the remainder.', solution: [
          'Sol. The span stays on the BCE side: 264 \u2212 146 = 118 years.',
          'Now fit the Peloponnesian War: 27 \u00d7 4 = 108, and 118 \u2212 108 = 10.',
          'So the Greek world\u2019s great 27-year war would fit into the Punic span four times, with 10 years left over.',
          'Then read honestly: 118 years is the span from first outbreak to final destruction, not continuous fighting \u2014 the wars ran roughly 24 + 17 + 3 fighting years inside it.',
          'Hence: the Punic span is 118 years (264 \u2212 146), room for four Peloponnesian Wars and a 10-year remainder.',
        ], answer: '264 \u2212 146 = 118 years; 27 \u00d7 4 = 108, leaving 118 \u2212 108 = 10 years' },
        { q: 'From Augustus\u2019 settlement in 27 BCE to Trajan\u2019s peak in 117 CE \u2014 compute the gap with the era-line law, and name the two reigns that bracket the principate\u2019s high noon.', solution: [
          'Sol. The gap crosses from BCE to CE, so span = A + B \u2212 1 with A = 27, B = 117.',
          'Now compute: 27 + 117 = 144 named years; subtract 1 for the yearless line: 27 + 117 \u2212 1 = 143.',
          'So 143 years separate the principate\u2019s opening from the empire\u2019s largest extent.',
          'The bracketing reigns: Augustus opens the principate in 27 BCE; Trajan\u2019s 117 CE death marks the territorial peak of about 5 million km\u00b2.',
          'Hence: 143 years from Augustus to Trajan\u2019s peak \u2014 the principate\u2019s whole rise, computed with one subtraction at the era line.',
        ], answer: '27 + 117 \u2212 1 = 143 years from Augustus\u2019 settlement to Trajan\u2019s peak' },
      ] },
      { level: 'L4', questions: [
        { q: 'Compute the peak-to-fall gap: from Trajan\u2019s 117 CE peak to the western fall of 476 CE. Then explain why the lesson calls it a slope rather than a collapse, and name what continues in the east.', solution: [
          'Sol. Both dates are CE, so plain subtraction: 476 \u2212 117 = 359 years.',
          'Now the slope reading: the 359 years lose the empire in stages \u2014 overreach beyond the rivers, third-century civil wars, the Diocletian division, the western field armies\u2019 decay.',
          'So no single event is the fall; 476 CE is the last administrative act, when Romulus Augustulus was pensioned off and a Germanic general ruled Italy.',
          'Then the east: the Greek-speaking half carries on as the Byzantine empire \u2014 Roman law, roads and title intact for another thousand years, to 1453.',
          'Hence: 476 \u2212 117 = 359 years of slope, ending the western line while the eastern empire continues.',
        ], answer: '476 \u2212 117 = 359 years; a staged slope, not a collapse \u2014 the Byzantine east continues', figures: [
          { caption: 'The collapse gap chart for the solution: the red slope from the 117 CE peak to the 476 CE fall, the 359-year arrow beneath it, and the Byzantine east noted above.', svg: wh2BF5() },
        ] },
        { q: 'Count the western Roman state as one unbroken line from the Republic\u2019s founding (509 BCE) to the western fall (476 CE). Compute its length, and compute how many years the state outlived its Republic (984 \u2212 482).', solution: [
          'Sol. The line crosses the era line once, so the law applies: 509 + 476 \u2212 1 = 984 years.',
          'Now the Republic\u2019s arc alone: 509 \u2212 27 = 482 years.',
          'So the state\u2019s post-Republican remainder is 984 \u2212 482 = 502 years \u2014 check it directly as 27 BCE to 476 CE: 27 + 476 \u2212 1 = 502.',
          'Then read the bars: the Republic is just under half the story; principate plus slope carries the other 502 years.',
          'Hence: the unbroken western line is 984 years, of which 502 run after the Republic \u2014 the state outlives its republic by half a millennium.',
        ], answer: '509 + 476 \u2212 1 = 984 years; the state outlives the Republic by 984 \u2212 482 = 502 years', figures: [
          { caption: 'The Republic-vs-empire duration bars for the solution: the 482-year Republic bar against the full 984-year western line, with the 502-year remainder arrowed.', svg: wh2BF6() },
        ] },
      ] },
      { level: 'L5', questions: [
        { q: 'Rome\u2019s traditional population band at the peak is 55\u201360 million and the Han census of 2 CE records 57.7 million. Verify that the Han figure lies inside Rome\u2019s band, compute the band\u2019s midpoint, and the difference between census and midpoint.', solution: [
          'Sol. Inside test: the band runs 55 to 60, and 55 \u2264 57.7 \u2264 60 \u2014 the census lies inside it.',
          'Now the midpoint: (55 + 60) \u00f7 2 = 115 \u00f7 2 = 57.5 million.',
          'Then the difference: 57.7 \u2212 57.5 = 0.2 million \u2014 200,000 people above the midpoint.',
          'So the Han count sits almost exactly at the centre of Rome\u2019s traditional band: the comparandum is fair, not rhetorical.',
          'Hence: 57.7 is inside 55\u201360; midpoint 57.5 million; the census exceeds it by 0.2 million.',
        ], answer: 'yes: 55 \u2264 57.7 \u2264 60; midpoint = (55 + 60) \u00f7 2 = 57.5; 57.7 \u2212 57.5 = 0.2 million above it' },
        { q: 'Using the pinned figures, compute the combined lower and upper population of the two classical empires \u2014 Rome\u2019s band 55\u201360 million plus the Han census 57.7 million \u2014 and state what the pair implies about the classical age\u2019s scale.', solution: [
          'Sol. Take the band\u2019s ends and add the census to each: lower 55 + 57.7 = 112.7 million; upper 60 + 57.7 = 117.7 million.',
          'Now read the interval: the two empires together held between 112.7 and 117.7 million people \u2014 each empire alone roughly the same order of magnitude.',
          'So the classical age concentrated perhaps a fifth of humanity into two administrative systems, at opposite ends of Eurasia.',
          'Then connect: the Silk Roads will link these two demographic masses \u2014 the next lesson\u2019s subject \u2014 with trade running between the Roman demand for silk and the Han supply.',
          'Hence: combined range 112.7\u2013117.7 million (55 + 57.7 and 60 + 57.7) \u2014 twin populations awaiting one road network.',
        ], answer: 'lower 55 + 57.7 = 112.7 million; upper 60 + 57.7 = 117.7 million combined' },
      ] },
      { level: 'L6', questions: [
        { q: 'Verify by two routes that the span from Augustus\u2019 settlement (27 BCE) to the western fall (476 CE) is 502 years: once directly with the era-line law, once as the sum of the lesson\u2019s two intermediate gaps (Augustus to Trajan, Trajan to fall).', solution: [
          'Sol. Route 1, direct: the span crosses the era line once \u2014 27 + 476 \u2212 1 = 502 years.',
          'Now route 2, by segments: Augustus to Trajan\u2019s peak is 27 + 117 \u2212 1 = 143 years.',
          'Then Trajan\u2019s peak to the fall is 476 \u2212 117 = 359 years.',
          'So the segmented total is 143 + 359 = 502 \u2014 and the two routes agree, as they must: the era-line correction is applied exactly once, at the BCE-to-CE crossing.',
          'Hence: 502 years from Augustus to the fall (27 + 476 \u2212 1 = 143 + 359) \u2014 the additivity check that proves the law\u2019s consistency.',
        ], answer: '27 + 476 \u2212 1 = 502 years, and 143 + 359 = 502 \u2014 both routes agree' },
        { q: 'Design a one-minute timeline talk carrying a listener from 509 BCE to 476 CE using only this lesson\u2019s pinned numbers (the 1-year founding gap, 27-year war, 13-year reign, 118-year Punic span, 482-year Republic, 40-year Augustus, 143 and 359 gaps, the 984 line, and the two censuses). Write the sequence of nine beats.', solution: [
          'Sol. The talk must run chronologically with each beat carrying one pinned number \u2014 nine beats, no invented figures.',
          'Beat 1: \u201cIn 509 BCE Rome expels its king \u2014 one year before Athens\u2019 demokratia, 508/507.\u201d',
          'Beat 2: \u201cThe polis world fights a 27-year war, 431\u2013404; Beat 3: Alexander\u2019s 13-year reign (336\u2013323) carries Greek culture to the Indus.\u201d',
          'Beat 4: \u201cRome fights Carthage across 118 years (264\u2013146) and inherits the Mediterranean; Beat 5: the Republic that began in 509 ends after 482 years, in 27 BCE.\u201d',
          'Beat 6: \u201cAugustus reigns 40 years across the yearless line (27 + 14 \u2212 1); Beat 7: 143 years after his settlement, Trajan peaks in 117 CE at 5 million km\u00b2 and 55\u201360 million people \u2014 the Han census of 2 CE counts 57.7 million.\u201d',
          'Beat 8: \u201c359 years of slope bring the western line to 476 CE.\u201d Beat 9: \u201cOne unbroken state: 509 + 476 \u2212 1 = 984 years.\u201d Hence the nine-beat chain: 1, 27, 13, 118, 482, 40, 143, 359, 984 \u2014 the whole classical west on one line.',
        ], answer: 'nine beats carrying 1, 27, 13, 118, 482, 40, 143, 359, 984 \u2014 plus the 55\u201360 / 57.7 million censuses at the peak' },
      ] },
    ] },
  ],
}

/* ================================================================== */
/* lesson 2.3 — from docs/research/wh-ch02-wip/part-wh203.ts            */
/* ================================================================== */
const c23 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f23 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const wh2CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const wh2CTxt = (x: number, y: number, s: string, size = 13, color = c23.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${f23}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const wh2CLine = (x1: number, y1: number, x2: number, y2: number, color = c23.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const wh2CBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const wh2CRect = wh2CBox
const wh2CDot = (x: number, y: number, color = c23.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const wh2CArrow = (x1: number, y1: number, x2: number, y2: number, color = c23.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}

/* wh2C figure functions                                               */

const wh2CF1 = (): string => {
  const b: string[] = []
  b.push(wh2CTxt(330, 26, 'The overland network as relay segments', 13.5, c23.ink))
  b.push(wh2CArrow(96, 96, 186, 96, c23.teal, 2))
  b.push(wh2CTxt(141, 86, 'silk, paper west', 11.5, c23.tealInk))
  b.push(wh2CArrow(566, 96, 476, 96, c23.orange, 2))
  b.push(wh2CTxt(521, 86, 'horses, glass east', 11.5, c23.orange))
  b.push(wh2CLine(70, 150, 596, 150, c23.ink, 2))
  const st: Array<[number, string, string, string]> = [
    [70, 'Chang\u2019an', 'east terminus', c23.red],
    [205, 'Dunhuang', 'oasis gate', c23.tealInk],
    [345, 'Samarkand', 'Sogdian hub', c23.amber],
    [480, 'Baghdad', 'caliphal hub', c23.green],
    [596, 'Constantinople', 'west terminus', c23.orange],
  ]
  for (const [x, nm, tag, col] of st) {
    b.push(wh2CDot(x, 150, col, 6))
    b.push(wh2CTxt(x, 132, nm, 12.5, c23.ink))
    b.push(wh2CTxt(x, 172, tag, 11.5, col))
  }
  b.push(wh2CLine(70, 205, 596, 205, c23.amber, 2))
  b.push(wh2CLine(70, 199, 70, 211, c23.amber, 2))
  b.push(wh2CLine(596, 199, 596, 211, c23.amber, 2))
  b.push(wh2CTxt(333, 228, 'over 6,400 km, stitched from relayed segments', 12.5, c23.amber))
  b.push(wh2CBox(96, 248, 470, 44, c23.panel, c23.amber))
  b.push(wh2CTxt(331, 266, 'active c. 130 BCE to 1453 CE', 12.5, c23.ink))
  b.push(wh2CTxt(331, 284, '1582 years: 130 + 1453 \u2212 1 (no year zero)', 12.5, c23.amber))
  return wh2CSvg(660, 312, 'Silk Road route schematic: five relay stations from Chang\u2019an to Constantinople, the 6400 km span and the 1582-year arc', b)
}

const wh2CF2 = (): string => {
  const b: string[] = []
  b.push(wh2CTxt(330, 26, 'The goods-and-ideas exchange, sorted by direction', 13.5, c23.ink))
  b.push(wh2CBox(30, 44, 180, 46, c23.teal, c23.tealInk))
  b.push(wh2CTxt(120, 62, 'China and', 12.5, c23.white))
  b.push(wh2CTxt(120, 78, 'the east', 12.5, c23.white))
  b.push(wh2CBox(450, 44, 180, 46, c23.green, c23.ink))
  b.push(wh2CTxt(540, 62, 'Persia, Rome,', 12.5, c23.white))
  b.push(wh2CTxt(540, 78, 'the west', 12.5, c23.white))
  b.push(wh2CArrow(250, 106, 410, 106, c23.amber, 1.8))
  b.push(wh2CBox(60, 116, 540, 40, c23.panel, c23.amber))
  b.push(wh2CTxt(330, 142, 'east to west: silk, paper, gunpowder (later)', 12.5, c23.ink))
  b.push(wh2CArrow(410, 168, 250, 168, c23.orange, 1.8))
  b.push(wh2CBox(60, 178, 540, 40, c23.panel2, c23.orange))
  b.push(wh2CTxt(330, 204, 'west to east: glass, wool, horses', 12.5, c23.ink))
  b.push(wh2CArrow(250, 230, 340, 230, c23.tealInk, 1.8))
  b.push(wh2CArrow(410, 230, 320, 230, c23.tealInk, 1.8))
  b.push(wh2CBox(60, 240, 540, 40, c23.sep, c23.mid))
  b.push(wh2CTxt(330, 266, 'both ways: religions, scripts, disease', 12.5, c23.ink))
  b.push(wh2CTxt(330, 306, 'Every wanted cargo pulled the unwanted along: disease rode the same corridors.', 12.5, c23.amber))
  b.push(wh2CLine(60, 320, 600, 320, c23.sep, 1.6))
  return wh2CSvg(660, 340, 'Goods-and-ideas exchange chart: east-to-west and west-to-east lanes with the shared band of religions, scripts and disease', b)
}

const wh2CF3 = (): string => {
  const b: string[] = []
  b.push(wh2CTxt(330, 26, 'Four durations on one scale', 13.5, c23.ink))
  const rows: Array<[string, string, number, string]> = [
    ['Han', '202 BCE to 220 CE', 421, c23.teal],
    ['Tang', '618 to 907', 289, c23.green],
    ['Abbasid', '750 to 1258', 508, c23.amber],
    ['Song', '960 to 1279', 319, c23.orange],
  ]
  const x0 = 190, scale = 400 / 508
  rows.forEach(([nm, dates, n, col], i) => {
    const y = 48 + i * 62
    const w = n * scale
    b.push(wh2CTxt(178, y + 17, nm, 12.5, c23.ink, 'end'))
    b.push(wh2CTxt(178, y + 33, dates, 11, c23.tealInk, 'end'))
    b.push(wh2CBox(x0, y, w, 42, col, c23.ink, 6))
    b.push(wh2CTxt(x0 + w + 12, y + 26, String(n), 13, c23.ink, 'start'))
  })
  b.push(wh2CTxt(330, 300, 'BCE to CE adds the two ends and subtracts one; CE to CE subtracts plainly.', 12, c23.amber))
  return wh2CSvg(660, 320, 'Dynasties duration chart: Han 421, Tang 289, Abbasid 508 and Song 319 years on one scale', b)
}

const wh2CF4 = (): string => {
  const b: string[] = []
  b.push(wh2CTxt(330, 26, 'The 1200 starting line: four panels', 14, c23.ink))
  b.push(wh2CBox(30, 44, 292, 156, c23.teal, c23.tealInk))
  b.push(wh2CTxt(176, 66, 'Song China', 13, c23.white))
  b.push(wh2CTxt(176, 86, 'dynasty 960 to 1279, running', 11.5, c23.white))
  b.push(wh2CTxt(176, 108, 'Champa rice: about 100 million people', 11.5, c23.white))
  b.push(wh2CTxt(176, 130, 'Bi Sheng\u2019s movable type, c. 1040', 11.5, c23.white))
  b.push(wh2CTxt(176, 152, 'Kaifeng near a million (c. 1100)', 11.5, c23.white))
  b.push(wh2CBox(338, 44, 292, 156, c23.amber, c23.ink))
  b.push(wh2CTxt(484, 66, 'The Abbasid world', 13, c23.ink))
  b.push(wh2CTxt(484, 86, 'caliphate 750 to 1258, twilight', 11.5, c23.ink))
  b.push(wh2CTxt(484, 108, 'Baghdad (founded 762) still stands', 11.5, c23.ink))
  b.push(wh2CTxt(484, 130, 'House of Wisdom tradition endures', 11.5, c23.ink))
  b.push(wh2CTxt(484, 152, 'fifty-eight years remain to 1258', 11.5, c23.ink))
  b.push(wh2CBox(30, 214, 292, 156, c23.panel, c23.amber))
  b.push(wh2CTxt(176, 236, 'Feudal Europe and Ghana', 13, c23.ink))
  b.push(wh2CTxt(176, 256, 'manors and three-field rotation', 11.5, c23.ink))
  b.push(wh2CTxt(176, 278, 'Ghana c. 700 to 1240: gold for salt', 11.5, c23.ink))
  b.push(wh2CTxt(176, 300, 'the gold-salt trade: 540 years so far', 11.5, c23.ink))
  b.push(wh2CTxt(176, 322, 'knights, castles, clearing land', 11.5, c23.ink))
  b.push(wh2CBox(338, 214, 292, 156, c23.panel2, c23.orange))
  b.push(wh2CTxt(484, 236, 'The Maya classic', 13, c23.ink))
  b.push(wh2CTxt(484, 256, 'c. 250 to 900: 650 years, closed', 11.5, c23.ink))
  b.push(wh2CTxt(484, 278, 'city-states of Mesoamerica', 11.5, c23.ink))
  b.push(wh2CTxt(484, 300, 'the Americas develop apart', 11.5, c23.ink))
  b.push(wh2CTxt(484, 322, 'no Eurasian road touches them', 11.5, c23.ink))
  b.push(wh2CTxt(330, 392, 'Four regions, four clocks \u2014 one shared year 1200.', 12.5, c23.amber))
  return wh2CSvg(660, 408, 'The 1200 four-panel snapshot: Song China, the Abbasid world, feudal Europe with Ghana, and the Maya classic, with dates and one fact each', b)
}

const wh2CF5 = (): string => {
  const b: string[] = []
  b.push(wh2CTxt(330, 26, 'The 1582-year span, drawn across the era line', 13.5, c23.ink))
  b.push(wh2CLine(80, 74, 560, 74, c23.amber, 2))
  b.push(wh2CLine(80, 68, 80, 80, c23.amber, 2))
  b.push(wh2CLine(560, 68, 560, 80, c23.amber, 2))
  b.push(wh2CTxt(320, 52, '1582 years: 130 + 1453 \u2212 1', 13, c23.amber))
  b.push(wh2CLine(60, 130, 600, 130, c23.ink, 1.8))
  b.push(wh2CDot(80, 130, c23.amber, 6))
  b.push(wh2CDot(560, 130, c23.orange, 6))
  b.push(wh2CLine(330, 116, 330, 144, c23.mid, 1.6, '4 4'))
  b.push(wh2CTxt(80, 106, '130 BCE', 12.5, c23.amber))
  b.push(wh2CTxt(330, 106, 'no year zero', 11.5, c23.tealInk))
  b.push(wh2CTxt(560, 106, '1453 CE', 12.5, c23.orange))
  b.push(wh2CTxt(80, 166, 'official trade opens', 11.5, c23.tealInk))
  b.push(wh2CTxt(330, 166, '1 BCE | 1 CE', 11.5, c23.tealInk))
  b.push(wh2CTxt(560, 166, 'the route fades', 11.5, c23.orange))
  b.push(wh2CTxt(330, 208, 'Count both end years, then subtract one for the missing year zero.', 12.5, c23.amber))
  return wh2CSvg(660, 224, 'The 1582-year span across the era line for the solution: 130 BCE to 1453 CE with the no-year-zero joint marked', b)
}

const wh2CF6 = (): string => {
  const b: string[] = []
  b.push(wh2CTxt(330.0, 20.0, 'The 1200 starting line, re-drawn for the answer', 13, c23.ink))
  b.push(wh2CLine(330, 44, 330, 262, c23.red, 1.8, '6 5'))
  b.push(wh2CTxt(330, 38, '1200', 13, c23.red))
  const left: Array<[number, string]> = [
    [54, 'Song China \u2014 running (960 to 1279)'],
    [94, 'Abbasids \u2014 twilight (750 to 1258)'],
    [134, 'Ghana \u2014 running (c. 700 to 1240)'],
    [174, 'Maya classic \u2014 closed by 900'],
    [214, 'feudal Europe \u2014 manor and field'],
  ]
  for (const [y, s] of left) {
    b.push(wh2CBox(24, y, 272, 30, c23.paper, c23.tealInk, 6))
    b.push(wh2CTxt(160, y + 20, s, 11.5, c23.tealInk))
  }
  b.push(wh2CTxt(500, 76, 'beyond 1200 (next chapter)', 11.5, c23.amber))
  const right: number[] = [94, 154, 214]
  const rlabels = ['the Mongol century waits', 'the oceanic turn waits', 'the printing wave waits']
  right.forEach((y, i) => {
    b.push(wh2CArrow(336, y + 15, 358, y + 15, c23.amber, 1.6))
    b.push(wh2CBox(364, y, 272, 30, c23.panel, c23.amber, 6))
    b.push(wh2CTxt(500, y + 20, rlabels[i], 11.5, c23.amber))
  })
  b.push(wh2CTxt(330, 292, 'Every region faces the line blind \u2014 the reader alone has hindsight.', 12.5, c23.amber))
  return wh2CSvg(660, 308, 'The 1200 starting line re-drawn for the solution: four regions on the left of the line, three unknowns waiting beyond it', b)
}

export const lessonWh203: Lesson = {
  id: 'wh-silk-roads-and-the-medieval-world',
  number: '2.3',
  title: 'The Silk Roads and the Medieval World',
  concepts: [
    'the Silk Roads',
    'Zhang Qian',
    'the Han opening',
    'religions in motion',
    'the Abbasid world',
    'Baghdad',
    'the Battle of Talas',
    'Song China',
    'feudal Europe',
    'Ghana',
    'the Maya',
    'the 1200 starting line',
  ],
  objectives: [
    'Date the Silk Road\u2019s full arc \u2014 from the 130 BCE official opening to the 1453 close, 1582 years by the no-year-zero law \u2014 and place Zhang Qian\u2019s 138 BCE departure and the eight-year gap between departure and opening',
    'Trace goods, technologies and religions along the routes: silk west, horses and glass east, paper west after 751, and the 199-year gap between the two great technology transfers of 552 and 751',
    'Read the Abbasid world\u2019s rise and fall: the caliphate of 750 to 1258, Baghdad founded in 762 and breached on 10 April 1258 \u2014 508 years of caliphate, 496 years of city',
    'Snapshot the world as 1200 finds it: Song China\u2019s 319-year run with Champa rice and Bi Sheng\u2019s movable type, feudal Europe\u2019s manors, Ghana\u2019s 540-year gold-salt trade, and the Maya\u2019s 650-year classic already closed',
    'Compute every span with the no-year-zero law \u2014 add the two end years and subtract one across the era line; subtract plainly within one era \u2014 and audit the chapter\u2019s numbers yourself',
    'Close the chapter\u2019s arc from runway to classical age to connected medieval world, and see the 1200 starting line where the next chapter\u2019s land empires wait',
  ],
  prerequisites: ['wh-first-farmers-and-cities', 'wh-classical-world-greece-and-rome'],
  sources: ['wh-web-routes', 'wh-ncert-canon', 'wh-survey-ground'],
  blocks: [
    { kind: 'heading', text: 'The classical world was never islands' },
    { kind: 'para', text: 'The classical empires of the last lesson \u2014 Rome at its Mediterranean height, the Han governing China\u2019s rivers and plains, the great states between them \u2014 can be drawn as neat separate blocks on a map, and every such drawing lies. The blocks traded with one another constantly, and the trade ran overland through a chain of oasis towns, mountain passes and steppe corridors that later ages would name the Silk Roads. Roman senators complained about the price of silk while Chinese farmers raised the worms that spun it; the demand of one civilization priced the labour of another, two years\u2019 travel away. This lesson closes the chapter by following those threads \u2014 out of the classical age, across the medieval centuries, and up to a single year, 1200, where the chapter stops and the next one starts.' },
    { kind: 'para', text: 'First, be precise about the word road. Nothing here is a paved highway with signs and stage inns from end to end. The network the sources describe runs over 6,400 km, and almost nobody walked it all. It was what historians call relay trade: a bolt of silk moved from weaver to caravan to oasis broker to toll-collector to merchant, each leg priced, each hand taking a margin, so that goods travelled while owners changed. A road in this sense is not a surface but a chain of agreements \u2014 markets, guides, water rights, tolls \u2014 and the chain, not any single traveller, is the thing that lasted. That is why this lesson keeps counting networks against dynasties: the dynasties fell, the chain held.' },
    { kind: 'para', text: 'The lesson proceeds in four movements. First the opening: Zhang Qian\u2019s 138 BCE departure from Chang\u2019an and the Han court\u2019s official opening of western trade in 130 BCE, eight years later, with the two missions nineteen years apart. Second the cargo: goods, technologies and religions, including the two great technology transfers of 552 and 751, exactly 199 years apart. Third the Abbasid world: the caliphate of 750 to 1258, its Baghdad founded in 762 and breached on 10 April 1258, and a dynasty census that puts its 508 years beside the Han\u2019s 421, the Tang\u2019s 289 and the Song\u2019s 319. Fourth the snapshot: the world as the year 1200 finds it, region by region, before the closing paragraph hands the story on.' },
    { kind: 'para', text: 'One arithmetic rule governs every date in this lesson, and the exercises will drill it. Spans that cross the era line \u2014 any BCE year joined to any CE year \u2014 must add the two numbers and subtract one, because the Western calendar has no year zero: from 130 BCE to 1453 CE is 130 + 1453 \u2212 1 = 1582 years, not 1583. Spans inside one era subtract plainly: the Tang\u2019s 618 to 907 is 289 years, full stop. Every number in this chapter is checkable in a line of arithmetic, and the exercises will make you check them the same way. Keep the rule close; it earns its keep a dozen times before this lesson ends.' },
    { kind: 'heading', text: 'Zhang Qian and the opening' },
    { kind: 'callout', tone: 'definition', title: 'The Silk Roads', text: 'The Silk Roads are the overland trade network \u2014 not one road but a mesh of caravan routes \u2014 linking Chang\u2019an and eastern China through Central Asia, Persia and the Levant to the Mediterranean, running over 6,400 km and active from the second century BCE to the mid-fifteenth century. The name is modern, given for the network\u2019s most glamorous cargo; its actual traffic included horses, glass, wool, paper, faiths, scripts and diseases. Its organizing principle was relay trade: goods changed hands many times, no one owned the whole chain, and the chain worked because every segment had a market at both ends.' },
    { kind: 'para', text: 'In 138 BCE the Han court sent the envoy Zhang Qian west out of Chang\u2019an, toward peoples the empire had only heard rumours of. The mission was diplomacy, not commerce: cross the steppe, find potential allies, come back with the map of the unknown. He was held for years on the way, pressed on regardless, and returned after more than a decade with something the court had not bargained for \u2014 a report full of goods. He described lands that raised horses of extraordinary strength and traded in jade; he had seen silk\u2019s future customers. The date is nailed down exactly: the first mission departed Chang\u2019an in 138 BCE, and every number in this paragraph hangs off it.' },
    { kind: 'para', text: 'The court acted on the report with deliberation. Official Han trade with the west opened in 130 BCE \u2014 eight years after the 138 BCE departure, which is the gap you get from 138 \u2212 130. Read the eight years as the state\u2019s decision time: report, debate, policy, then the first sanctioned caravans. Zhang Qian went west again in 119 BCE, nineteen years after the first mission (138 \u2212 119), this time along corridors partly known and with embassies multiplying behind him. The order matters: between the envoy\u2019s report and the caravans stood a corridor of knowledge, and the missions built it first; the opening of 130 BCE monetized what the missions had mapped.' },
    { kind: 'para', text: 'The trade that followed was never one merchant\u2019s journey. Silk went west \u2014 light, valuable, price-dense, the perfect relay good. Eastward came the things the report had flagged and more: strong horses from the steppe lands, jade from the oasis mines, later glass and wool from the Roman side. Every long leg was broken into short ones by middlemen \u2014 oasis traders at Dunhuang and Samarkand, Sogdian merchants who became the network\u2019s great linguists and brokers, Parthian authorities who taxed each crossing into their territory. Each segment had its price, its guards and its risks; margins stacked leg by leg, which is why silk that left Chang\u2019an affordable arrived in Rome ruinous.' },
    { kind: 'example', title: 'One bolt of silk, four owners', steps: [
      'Sol. Follow one bolt of silk from loom to wardrobe and count its owners \u2014 the relay, not the road, is the thing being studied.',
      'Now, owner one: the weaver near Chang\u2019an sells the bolt into the trade after the 130 BCE opening \u2014 the first price is set at the loom.',
      'Then, owner two: a Sogdian middleman buys at the oasis marts \u2014 Samarkand\u2019s brokers finance, guide and guard the next leg, in their own script and tongue.',
      'So, owner three: the Parthian toll-taker taxes the bolt\u2019s crossing of Persia \u2014 the same cloth is priced again at the frontier, and the margin stacks.',
      'Hence, owner four: the Roman buyer pays the accumulated margins at the Mediterranean end \u2014 four owners, four prices, and not one person who walked the whole way.',
    ] },
    { kind: 'figure', caption: 'Figure 1. The Silk Road route schematic: five relay stations from Chang\u2019an through Dunhuang, Samarkand and Baghdad to Constantinople, stitched into one network of over 6,400 km, active from c. 130 BCE to 1453 CE \u2014 an arc of 1582 years by the no-year-zero law. The schematic compresses geography to show what each station contributes to the chain of agreements.', svg: wh2CF1() },
    { kind: 'para', text: 'Read Figure 1 as a chain of roles rather than a map of miles. Chang\u2019an is the eastern terminus, where imperial policy after 130 BCE turned private silk into sanctioned cargo. Dunhuang is the oasis gate, where the routes funnel past the desert\u2019s edge and caravans restock. Samarkand is the Sogdian hub, the broker-city whose merchants carried the network\u2019s paperwork and faiths as readily as its freight. Baghdad, once the Abbasids found it in 762, becomes the caliphal collection point where routes, rivers and the House of Wisdom meet. Constantinople is the western terminus \u2014 the gate into European demand, and the city where, in 552, the west will finally get its own silk.' },
    { kind: 'para', text: 'The schematic also understates, by design. The real network forked into northern and southern oasis routes, leaned on steppe corridors, and grew sea lanes that in time carried more cargo than the camels did; this lesson keeps to the land spine because its dates and numbers are the chapter\u2019s checkable ones. What the drawing cannot show is time: the chain was assembled by the missions of 138 and 119 BCE, opened officially in 130 BCE, and did not close until the mid-fifteenth century \u2014 1582 years from 130 BCE to 1453 CE, one chain outliving every dynasty that taxed it. That endurance is the point the next sections test.' },
    { kind: 'heading', text: 'Goods, technologies, religions' },
    { kind: 'para', text: 'Silk was the network\u2019s flagship cargo, and Rome its hungriest market. By the empire\u2019s height, silk was no curiosity in the Mediterranean: it clothed the wealthy, scandalized the moralists and drained bullion eastward \u2014 Roman writers complained, in effect, that the west exported its coin for Chinese cloth. The complaint is itself evidence: a trade large enough to provoke moral panic is a trade large enough to rewire budgets. The Roman drain was the first great case of a trade imbalance carried across a continent \u2014 gold and glass going east, textiles and status going west \u2014 and it made the routes self-financing: every caravan westward carried the purchasing power that paid for the next caravan eastward.' },
    { kind: 'para', text: 'The west did not stay a customer forever. In 552, by the story Byzantium told with pride, monks smuggled silkworm eggs out of the east \u2014 hollow canes are the traditional hiding place \u2014 and delivered them to Emperor Justinian in Constantinople. There the empire learned to raise the worms, feed them mulberry leaves and reel the filament, and Byzantine silk became a guarded state industry and a state secret. The legend may be tidier than the whole truth \u2014 other channels of knowledge surely helped \u2014 but the date marks the turn: from 552 on, Europe had its own silk, and the eastern looms\u2019 monopoly was broken. Hold the date; it returns in the next paragraph as half of a 199-year gap.' },
    { kind: 'para', text: 'The second transfer came by war. In 751, at the Battle of Talas, an Abbasid army met a Tang army in Central Asia \u2014 the first and only direct clash between a Chinese dynasty and a caliphate \u2014 and the Tang force lost. In the aftermath, the old account runs, papermakers were among the skilled prisoners carried west, and papermaking crossed into the Islamic world: Samarkand became famous for its paper within a generation, and Baghdad learned the craft soon after, just as its book trade was taking off. Whatever the exact channel \u2014 prisoners, deserters or plain imitation \u2014 the direction is beyond argument: after 751, paper moved west. Set the two transfers side by side and the gap computes: 751 \u2212 552 = 199 years between the smuggled worm and the wandering papermaker.' },
    { kind: 'para', text: 'Goods do not travel alone; the routes carried meaning as cargo. Buddhism moved east along the corridors from India into Central Asia and China, leaving murals and monasteries at the oasis towns it passed. Christianity travelled east too, reaching communities deep in Asia centuries before Europe\u2019s missionaries imagined them. Islam, rising in the seventh century, spread along the same chains \u2014 by trade, settlement and conversion at the market towns \u2014 until the caliphate\u2019s world and the routes\u2019 world overlapped almost entirely. Scripts and techniques rode along: Sogdian became the trade tongue of the network\u2019s middle third, and paper transformed record-keeping wherever it landed. And the unwanted cargo moved with the wanted: disease is relay trade\u2019s silent partner, the lesson the fourteenth century would teach Europe at terrible cost.' },
    { kind: 'figure', caption: 'Figure 2. The goods-and-ideas exchange chart, sorted by direction: east to west ran silk, paper and \u2014 later \u2014 gunpowder; west to east ran glass, wool and horses; and both ways ran the shared cargo of religions, scripts and disease. The chart\u2019s middle band carries the lesson\u2019s deepest claim: the routes moved meaning as efficiently as they moved matter.', svg: wh2CF2() },
    { kind: 'para', text: 'Figure 2 sorts the traffic by direction, and the sorting does analytical work. The east-to-west lane carries the east\u2019s manufactures and inventions \u2014 silk first, then paper after 751, and gunpowder only later, after this chapter\u2019s 1200 line, which is exactly why the chart marks it (later). The west-to-east lane carries the east\u2019s wants: Mediterranean glass, woollen cloth and above all horses \u2014 the steppe export Chinese policy paid for again and again. The shared band has no direction because its cargo was not priced: religions, scripts and diseases did not care which way the money ran; they moved wherever people moved. Every band on the chart is documented in this lesson, and the exercises will ask you to rebuild it.' },
    { kind: 'example', title: 'The two technology transfers, 199 years apart', steps: [
      'Sol. Set the two transfers on one line: 552 and 751, both technology leaps, both travelling west.',
      'Now, transfer one: in 552 silkworm eggs reach Justinian\u2019s Constantinople by the smugglers\u2019 route \u2014 the west gains its own silk and a guarded state industry.',
      'Then, count the gap: 751 \u2212 552 = 199 years \u2014 two centuries in which the routes carried nearly everything except the secret of cheap paper.',
      'So, transfer two: in 751 the Battle of Talas ends the only China-caliphate clash, and papermaking crosses west \u2014 Samarkand first, then Baghdad\u2019s book trade.',
      'Hence the rhythm: one 199-year gap separates the smuggled worm from the captured papermaker, and each transfer permanently rebuilt the end that received it.',
    ] },
    { kind: 'heading', text: 'The Abbasid world' },
    { kind: 'para', text: 'In 750 the Abbasid dynasty overthrew the Umayyads and took up the caliphate \u2014 and with it the western end of the routes. The new dynasty\u2019s master move was urban: in 762 Caliph al-Mansur founded Baghdad on the Tigris, a purpose-built capital set where river, road and market meet. The city was planned, provisioned and policed as the hub of an empire, and within a generation it was the hub of the routes besides: caravans from the east, river traffic from the north and the Mediterranean trade beyond all converged there. From 762 to 1258 the city stood \u2014 496 years, as the exercises will compute \u2014 and for most of them it was the richest node in the network this chapter follows.' },
    { kind: 'para', text: 'Baghdad\u2019s second monument was intellectual. The tradition modern historians associate with the House of Wisdom \u2014 the caliphal court\u2019s translation-and-research movement \u2014 gathered Greek philosophy, Persian administration and Indian mathematics into Arabic, and made the city the book capital of its world. The timing is no accident: paper arrived in the aftermath of Talas, and cheap paper made cheap books, and cheap books made the translation program scalable. Astronomy, medicine, algebra and geography advanced on the backs of scribes the routes had provisioned. This is the lesson\u2019s central loop in miniature: trade carried the technology, the technology fed the scholarship, and the scholarship drew more trade.' },
    { kind: 'para', text: 'The dynasty\u2019s arc was long and ended violently. The caliphate ran from 750 to 1258 \u2014 508 years, the longest duration in this chapter\u2019s census \u2014 though its later centuries held less power than prestige, as provinces broke away and soldiers obeyed other masters. The city\u2019s arc ended on a precise date: on 10 April 1258 the Mongol army of Hulagu breached Baghdad\u2019s walls, and the destruction that followed ended the Abbasid line and the city\u2019s standing at a stroke. Subtract founding from breach and the census reads 1258 \u2212 762 = 496 years of Baghdad. The routes survived their greatest patron \u2014 networks outlast states, the next section argues \u2014 but the Abbasid world\u2019s centre was gone.' },
    { kind: 'derivation', title: 'Dynasty durations', statement: 'Given the founding and ending dates of four dynasties \u2014 the Han (202 BCE to 220 CE), the Tang (618 to 907), the Abbasid caliphate (750 to 1258) and the Song (960 to 1279) \u2014 compute each duration with the correct era rule and compare them on one scale.', steps: [
      { label: 'BCE to CE: add and subtract one', formula: '202 + 220 - 1 = 421', explanation: 'The Han crosses the era line, so the no-year-zero law applies: add the two end years, subtract one. The dynasty lasted 421 years \u2014 not 422, because the year zero never existed.' },
      { label: 'CE to CE: subtract plainly', formula: '907 - 618 = 289', explanation: 'The Tang lives entirely inside the CE era, so plain subtraction works: 289 years from founding to fall.' },
      { label: 'The caliphate\u2019s run', formula: '1258 - 750 = 508', explanation: 'The Abbasid arc from rise to the Mongol breach: 508 years, the longest bar on the chart drawn in Figure 3.' },
      { label: 'The Song\u2019s run', formula: '1279 - 960 = 319', explanation: 'The Song, the chapter\u2019s standing dynasty at the 1200 line: 319 years, still mid-arc as this lesson\u2019s snapshot is taken.' },
    ], result: 'Han 421, Tang 289, Abbasid 508, Song 319 \u2014 four durations computed by two rules: add-and-subtract-one across the era line, plain subtraction within it. Every later duration in this chapter reuses exactly these two moves.' },
    { kind: 'figure', caption: 'Figure 3. The dynasties duration chart: four horizontal bars on one scale \u2014 the Han\u2019s 421 years, the Tang\u2019s 289, the Abbasid caliphate\u2019s 508 and the Song\u2019s 319 \u2014 each computed with the era rule it needs. One glance sorts the chapter\u2019s states by stamina; one subtraction each audits them.', svg: wh2CF3() },
    { kind: 'para', text: 'What duration measures is stamina; what it hides is continuity, and the difference matters. The Abbasid bar\u2019s 508 years were not 508 years of the same control: the later caliphs held shrinking real power inside a state other men commanded. The Song\u2019s 319 years span a dynasty that lost the north in 1127 and rebuilt in the south, its economy transformed under the same name. Duration also hides what institutions do across dynastic seams: the routes kept running when the Han fell, the book trade kept its paper when the caliphate\u2019s politics frayed. So read Figure 3 as a first-order map of political stamina \u2014 then always ask what survived the seams. The answer, this chapter\u2019s argument goes, is the network.' },
    { kind: 'para', text: 'The census also sets up the snapshot\u2019s arithmetic. At the 1200 line, two of the four states are live: the Song is 240 years into its run (1200 \u2212 960), and the Abbasid caliphate is 450 years into its 508 (1200 \u2212 750), deep in the twilight the next section describes. The Han and Tang are memories \u2014 but memories with teeth, because their institutional habits of examination, irrigation and market law still shaped the regions they once ruled. Keep those live bars in mind as the lesson turns to the year 1200 itself: the next heading\u2019s four panels are precisely these states of these bars, plus the regions the routes never touched.' },
    { kind: 'heading', text: 'The world as 1200 finds it' },
    { kind: 'para', text: 'Pick any year as a starting line and it will find the world mid-stride; 1200 finds it mid-stride in four different gaits. In China the Song dynasty, founded in 960, is 240 years into a 319-year run. Its economy has been rebuilt from the fields up: Champa rice \u2014 the fast-ripening strain that arrived from the Champa coast \u2014 let farmers harvest twice a season, and the population climbed toward an estimated 100 million people. In the Northern Song (960 to 1127) the artisan Bi Sheng built movable type around c. 1040 \u2014 carved characters that could be composed, printed, and recomposed \u2014 centuries before Europe\u2019s press. The capital Kaifeng ran toward a million people by around 1100 (estimates vary), arguably the largest city on earth, sitting where the routes\u2019 eastern commerce met the new economy.' },
    { kind: 'para', text: 'Two panels down, the picture shifts. The Abbasid world at 1200 is in twilight: the caliphate founded in 750 is 450 years into its 508, Baghdad \u2014 founded 762 \u2014 is still the symbolic centre, but real power has leaked to provinces and soldier-sultans, and fifty-eight years remain until the Mongol breach of 10 April 1258. Europe, meanwhile, is feudal: a countryside organized into manors, worked by tenants who owe the lord labour and grain, fed by three-field rotation that cycles winter grain, spring grain and fallow, and governed by a warrior class that lives in castles. And south of the Sahara the empire of Ghana \u2014 c. 700 to 1240 \u2014 is some five centuries into a 540-year run on the gold-salt trade: gold from the southern fields, salt from the desert mines, taxes collected wherever the exchange crossed the frontier.' },
    { kind: 'para', text: 'The fourth panel is the one the routes cannot reach. The Maya classic period, c. 250 to 900, had already closed by 1200 \u2014 650 years of monumental calendars, competing city-states and a developed script, ending before the line where this chapter stops. The Americas were developing apart from Eurasia: no relay chain connected the hemispheres; maize, not wheat or rice, anchored the agriculture; the great exchange corridors ran north to south along their own geography, without a camel, a cart or a Sogdian broker in sight. When an oceanic turn finally connected the hemispheres, that happened in the next chapter\u2019s aftermath \u2014 which is exactly why this snapshot must be drawn as four panels rather than one world. At 1200, the disconnection was total.' },
    { kind: 'table', head: ['Region', 'Dates', 'What 1200 finds'], rows: [
      ['Song China', '960 to 1279, running', 'Champa rice, about 100 million people, Bi Sheng\u2019s movable type of c. 1040'],
      ['The Abbasid world', '750 to 1258, twilight', 'Baghdad since 762, the House of Wisdom tradition, fifty-eight years to the Mongol breach'],
      ['Feudal Europe', 'manor by manor', 'manors, three-field rotation, a countryside organized around the castle'],
      ['Ghana', 'c. 700 to 1240, running', 'the gold-salt trade, 540 years old and still taxing'],
      ['The Maya classic', 'c. 250 to 900, closed', '650 years of city-states, already a memory at the line'],
    ] },
    { kind: 'figure', caption: 'Figure 4. The 1200 starting-line snapshot in four panels: Song China running with its rice and its movable type; the Abbasid world in its twilight; feudal Europe and Ghana on their own clocks; and the Maya classic already closed while the Americas develop apart. Each panel carries its dates and one fact \u2014 the exercises will redraw these panels from memory.', svg: wh2CF4() },
    { kind: 'para', text: 'Figure 4 is the chapter in one drawing, and it rewards being read as clocks rather than pictures. Two panels run: the Song, 240 years deep with three decades of reform and a rice revolution behind it, and Ghana, mid-stride in a 540-year trade. One panel winds down: the Abbasid world, its caliphate\u2019s remaining years now countable on one hand of decades, the House of Wisdom\u2019s tradition still glowing in its cities. One panel has stopped: the Maya classic, closed by c. 900, and the panel beside it \u2014 the Americas apart \u2014 explains why no route on this chapter\u2019s maps ever touched it. Every date printed in the drawing is one the exercises will make you recompute.' },
    { kind: 'example', title: 'Standing at the 1200 line', steps: [
      'Sol. Take the four panels and ask what each region cannot yet know from where it stands.',
      'Now, Song China: it prints with movable type (c. 1040) and feeds about 100 million, but it cannot know the western printing wave that arrives only after the line.',
      'Then, the Abbasid world: it holds the routes\u2019 western hub and cannot know that fifty-eight years remain \u2014 the Mongol century is not its information.',
      'So, feudal Europe and Ghana: manor and gold-salt tax both run on local knowledge, not on the oceanic turn that will one day dissolve both.',
      'Hence the standing-line method: every region faces 1200 blind, and the reader alone holds what none of them had \u2014 hindsight.',
    ] },
    { kind: 'callout', tone: 'insight', title: 'Networks outlive states', text: 'Every case in this chapter rhymes. Zhang Qian\u2019s corridor of knowledge outlasted the Han that sent him; paper outlasted the caliphate\u2019s politics and kept Baghdad\u2019s books alive past its walls\u2019 fall; the routes outlived every dynasty that taxed them and ran on until 1453. States own territory and fall with it; networks own agreements and survive the states that built them. That is why this chapter\u2019s numbers are durations, gaps and arcs rather than a list of dates: the arithmetic of a network\u2019s life is the arithmetic of what survives, and 1582 years is the chapter\u2019s answer to every 289- or 508-year bar on Figure 3.' },
    { kind: 'callout', tone: 'exam', title: 'Where this is examined', text: 'UPSC GS-I and the history optionals set the medieval-exchange register regularly: the Silk Road\u2019s opening (Zhang Qian\u2019s 138 BCE departure, the official trade of 130 BCE), the goods-and-ideas traffic, the Abbasid world and the Battle of Talas (751). The NCERT Themes medieval chapters (chs 4\u20135) treat exchange networks and travellers as anchor material \u2014 use dates and routes as evidence, not decoration. The AP networks-of-exchange unit opens at c. 1200, exactly this lesson\u2019s starting line, so the four-panel snapshot \u2014 Song China, the Abbasid twilight, feudal Europe with Ghana, the Americas apart \u2014 is that unit\u2019s required baseline.' },
    { kind: 'terms', items: [
      { term: 'Silk Roads', def: 'The overland trade network from Chang\u2019an to the Mediterranean \u2014 over 6,400 km of relayed caravan routes, active c. 130 BCE to 1453 CE.' },
      { term: 'Relay trade', def: 'Trade conducted through many short legs and many hands: goods travel while owners change, each segment priced and taxed.' },
      { term: 'Zhang Qian', def: 'The Han envoy who departed Chang\u2019an in 138 BCE; his reports led to the official opening of western trade in 130 BCE.' },
      { term: 'The Han opening', def: 'The court\u2019s official sanctioning of westward trade in 130 BCE \u2014 eight years after the first mission departed.' },
      { term: 'Caliphate', def: 'The Islamic state led by a caliph; the Abbasid caliphate ran from 750 to 1258, a 508-year arc.' },
      { term: 'House of Wisdom', def: 'Baghdad\u2019s caliphal translation-and-research tradition, made scalable by cheap paper after 751.' },
      { term: 'Battle of Talas', def: 'The 751 clash \u2014 the first and only between a Chinese dynasty and a caliphate \u2014 after which papermaking moved west.' },
      { term: 'Movable type', def: 'Bi Sheng\u2019s c. 1040 printing system of recomposable characters, inside the Northern Song (960 to 1127).' },
      { term: 'Champa rice', def: 'The fast-ripening rice strain behind Song China\u2019s growth toward an estimated 100 million people.' },
      { term: 'Manorialism', def: 'Feudal Europe\u2019s manor economy \u2014 lords, tenants and demesne land organized around the castle.' },
      { term: 'Three-field rotation', def: 'The European crop system cycling winter grain, spring grain and fallow across three fields.' },
      { term: 'Gold-salt trade', def: 'Ghana\u2019s c. 700 to 1240 exchange \u2014 540 years of gold moving north and salt moving south.' },
      { term: 'The Maya classic', def: 'Mesoamerica\u2019s c. 250 to 900 era of Maya city-states, calendars and script \u2014 650 years, closed before 1200.' },
      { term: 'Starting line', def: 'This chapter\u2019s name for the year 1200: the baseline the next chapter\u2019s land empires inherit.' },
    ] },
    { kind: 'formula', name: 'The no-year-zero law', latex: '130 + 1453 - 1 = 1582', note: 'the Silk Road\u2019s full arc, 130 BCE to 1453 CE; BCE-to-CE spans add the two ends and subtract one' },
    { kind: 'formula', name: 'The missions gap', latex: '138 - 130 = 8', note: 'departure to official opening; the second mission of 119 BCE sits 19 years after the first (138 - 119)' },
    { kind: 'formula', name: 'The dynasty census', latex: '202 + 220 - 1 = 421', note: 'the Han across the era line; the Tang 907 - 618 = 289, the Abbasid 1258 - 750 = 508, the Song 1279 - 960 = 319' },
    { kind: 'formula', name: 'The city years', latex: '1258 - 762 = 496', note: 'Baghdad from al-Mansur\u2019s founding to the Mongol breach of 10 April 1258' },
    { kind: 'formula', name: 'The technology-transfer gap', latex: '751 - 552 = 199', note: 'from Justinian\u2019s silk secret to Talas and paper\u2019s westward crossing' },
    { kind: 'quiz', title: 'Self-check quiz', items: [
      { q: 'The overland mesh of caravan routes from Chang\u2019an to the Mediterranean \u2014 over 6,400 km of it, and the network this chapter follows \u2014 is called \u2026', options: ['the Amber Road', 'the Grand Trunk Road', 'the Incense Route', 'the Silk Roads'], answer: 3, explain: 'The Silk Roads is the modern name for the overland relay network \u2014 over 6,400 km, active from c. 130 BCE to 1453 CE. Option (a) is the Baltic amber trade; option (b) is South Asia\u2019s arterial highway; option (c) is the Arabian frankincense network \u2014 related business, but not the Chang\u2019an-to-Mediterranean mesh this lesson maps.' },
      { q: 'The Han envoy whose 138 BCE departure from Chang\u2019an began the corridor of knowledge that led to official trade in 130 BCE was \u2026', options: ['a Sogdian merchant of Samarkand', 'the emperor Wudi himself, travelling west', 'Zhang Qian, the envoy of the two missions', 'Xuanzang, the later Buddhist pilgrim'], answer: 2, explain: 'Zhang Qian departed Chang\u2019an in 138 BCE, reported on horses and jade, and went west again in 119 BCE; trade opened officially in 130 BCE. Option (a) confuses the envoy with the middlemen who came after him; option (b) \u2014 the emperor sent the envoy, he did not walk the route; option (d) travels three centuries later on a road already open.' },
      { q: 'Official Han trade with the west opened in \u2026', options: ['138 BCE, when the first mission departed', '130 BCE, eight years after the departure', '119 BCE, the second mission\u2019s year', '202 BCE, the dynasty\u2019s founding'], answer: 1, explain: 'The official opening came in 130 BCE: 138 \u2212 130 = 8 years after Zhang Qian left Chang\u2019an. Option (a) is the departure itself, not the opening; option (c) marks the second mission, which sits 19 years after the first; option (d) is the Han dynasty\u2019s founding year \u2014 a different anchor entirely.' },
      { q: 'The caliphate that rose in 750, founded Baghdad in 762 and fell to the Mongols on 10 April 1258 is the \u2026', options: ['Abbasid caliphate', 'Umayyad caliphate', 'Ottoman caliphate', 'Fatimid caliphate'], answer: 0, explain: 'The Abbasids ran 750 to 1258 \u2014 508 years \u2014 with their Baghdad, founded in 762, breached on 10 April 1258: 496 years of city. Option (b) is the dynasty the Abbasids overthrew in 750; option (c) is centuries later and ruled from elsewhere; option (d) ruled from Cairo, not Baghdad.' },
      { q: 'The starting line where this chapter leaves the world \u2014 Song China printing, the Abbasid twilight, feudal Europe, the Maya already closed \u2014 is the year \u2026', options: ['751', '1040', '1258', '1200'], answer: 3, explain: '1200 is the chapter\u2019s starting line: the Song running (960 to 1279), the Abbasids in twilight (750 to 1258), Europe feudal, Ghana mid-trade, the Maya classic closed. Option (a) is the Talas date; option (b) is Bi Sheng\u2019s movable type; option (c) is the fall of Baghdad \u2014 all inside the story, none of them the line.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Sort this chapter\u2019s cargo by its channel, as Figure 2 does: silk, papermaking, Buddhism, the plague, glass, horses. Which move east to west, which west to east, and which share both lanes?', solution: [
          'Sol. Apply the exchange chart\u2019s two lanes plus the shared band.',
          'Now, the east-to-west lane carries the east\u2019s manufactures and inventions: silk first, then papermaking after 751.',
          'Then, the west-to-east lane carries the west\u2019s goods and the steppe\u2019s cavalry: glass and horses.',
          'So, the shared band has no direction: Buddhism rode with people in every lane, and disease \u2014 the plague \u2014 rode wherever humans did.',
          'Hence silk and papermaking run east to west, glass and horses run west to east, and Buddhism and the plague share both lanes.',
        ], answer: 'east to west: silk, papermaking; west to east: glass, horses; both lanes: Buddhism (religions) and the plague (disease)' },
        { q: 'Put the five schematic stations of Figure 1 in westward order starting from Chang\u2019an, and give each station\u2019s role in one phrase.', solution: [
          'Sol. Westward means from the eastern terminus toward the western terminus, as Figure 1 draws the chain.',
          'Now, station one is Chang\u2019an \u2014 the eastern terminus, where imperial policy turned silk into sanctioned cargo after 130 BCE.',
          'Then, Dunhuang follows \u2014 the oasis gate \u2014 and Samarkand after it \u2014 the Sogdian hub of brokers and guides.',
          'So, Baghdad comes next \u2014 the caliphal collection point after 762 \u2014 and Constantinople ends the chain as the western terminus and gateway to European demand.',
          'Hence the order: Chang\u2019an, Dunhuang, Samarkand, Baghdad, Constantinople \u2014 five roles, one relay chain.',
        ], answer: 'Chang\u2019an \u2192 Dunhuang \u2192 Samarkand \u2192 Baghdad \u2192 Constantinople' },
        { q: 'Zhang Qian departed Chang\u2019an in 138 BCE; the Han court officially opened western trade in 130 BCE. Compute the gap, and say what the court was doing with it.', solution: [
          'Sol. Both dates are BCE, so plain subtraction works: 138 \u2212 130 = 8.',
          'Now read the eight years as decision time: report, debate, policy, then the first sanctioned caravans.',
          'Then place the second mission: 119 BCE, which sits 19 years after the first (138 \u2212 119).',
          'So the sequence runs 138, 130, 119 \u2014 envoy, opening, second embassy \u2014 each step widening the corridor.',
          'Hence the gap is 8 years (138 \u2212 130): the state\u2019s deliberation between knowledge and commerce.',
        ], answer: '8 years (138 \u2212 130); the court turned the report into policy before opening trade' },
      ] },
      { level: 'L2', questions: [
        { q: 'Compute the Silk Road\u2019s full arc \u2014 from the 130 BCE official opening to the mid-fifteenth-century close of 1453 \u2014 using the no-year-zero law, and draw the era line with its joint.', solution: [
          'Sol. The span crosses the era line, so the law applies: add the two end years, subtract one.',
          'Now compute: 130 + 1453 \u2212 1 = 1582 years \u2014 not 1583, because between 1 BCE and 1 CE no year zero exists.',
          'Then audit: from 130 BCE to 1 BCE is 129 years; the joint 1 BCE \u2192 1 CE adds 1; from 1 CE to 1453 CE adds 1452 \u2014 129 + 1 + 1452 = 1582.',
          'So the network opened officially in 130 BCE and faded in 1453: one chain, 1582 years long.',
          'Hence the arc is 1582 years, drawn across the era line with the no-year-zero joint marked.',
        ], answer: '1582 years (130 + 1453 \u2212 1)', figures: [
          { caption: 'The 1582-year span drawn across the era line for the solution: 130 BCE to 1453 CE, with the 1 BCE | 1 CE joint and the no-year-zero subtraction marked.', svg: wh2CF5() },
        ] },
        { q: 'The Han dynasty ran from 202 BCE to 220 CE. Compute its duration with the correct era rule, and compare it to the Tang\u2019s 618 to 907.', solution: [
          'Sol. The Han crosses the era line: 202 + 220 \u2212 1 = 421 years.',
          'Now the Tang, fully inside the CE era: 907 \u2212 618 = 289 years.',
          'Then the comparison: 421 \u2212 289 = 132 more Han years than Tang years.',
          'So the census opens: Han 421, Tang 289 \u2014 two rules, two durations, one scale.',
          'Hence the Han lasted 421 years (202 + 220 \u2212 1), 132 years longer than the Tang\u2019s 289.',
        ], answer: 'Han 421 years (202 + 220 \u2212 1); Tang 289 years (907 \u2212 618); difference 132' },
        { q: 'Zhang Qian\u2019s second mission departed in 119 BCE. How many years after the first mission was that, and how many years after the official opening of 130 BCE?', solution: [
          'Sol. From first mission to second: 138 \u2212 119 = 19 years.',
          'Now from opening to second mission: 130 \u2212 119 = 11 years.',
          'Then the audit line: departure 138, opening 130, second mission 119 \u2014 gaps of 8 and 11.',
          'So the corridor of knowledge (8 years) and the corridor of embassies (11 more) both preceded the mature trade.',
          'Hence 19 years from first mission to second (138 \u2212 119), and 11 years from opening to second mission (130 \u2212 119).',
        ], answer: '19 years (138 \u2212 119) after the first mission; 11 years (130 \u2212 119) after the opening' },
      ] },
      { level: 'L3', questions: [
        { q: 'Compute the Abbasid caliphate\u2019s duration (750 to 1258) and the Song\u2019s (960 to 1279), and say which outlasted the other, by how many years.', solution: [
          'Sol. Both arcs are CE-to-CE, so subtract plainly: 1258 \u2212 750 = 508.',
          'Now the Song: 1279 \u2212 960 = 319 years.',
          'Then the comparison: 508 \u2212 319 = 189 \u2014 the caliphate outlasted the Song by 189 years.',
          'So the census fills in beside the Han\u2019s 421 and the Tang\u2019s 289: four bars, one scale, as Figure 3 draws them.',
          'Hence Abbasid 508 years, Song 319 years; the caliphate ran 189 years longer.',
        ], answer: 'Abbasid 508 years (1258 \u2212 750); Song 319 years (1279 \u2212 960); Abbasid longer by 189', figures: [
          { caption: 'The dynasties duration chart re-drawn for the solution: Han 421, Tang 289, Abbasid 508 and Song 319 on one scale, with the caliphate\u2019s 189-year lead over the Song visible bar to bar.', svg: wh2CF3() },
        ] },
        { q: 'Baghdad was founded in 762 and breached by the Mongols on 10 April 1258. How many years did the city stand as the caliphate\u2019s capital?', solution: [
          'Sol. Both dates are CE, so plain subtraction: 1258 \u2212 762 = 496.',
          'Now check against the dynasty: the caliphate\u2019s 508 years began in 750, twelve years before the city (762 \u2212 750 = 12).',
          'Then the two arcs: 508 years of caliphate, 496 of city \u2014 the breach of 10 April 1258 closed both at once.',
          'So the city\u2019s whole capital life, founding to breach, is one subtraction: 1258 \u2212 762.',
          'Hence Baghdad stood 496 years (1258 \u2212 762) before the Mongol breach.',
        ], answer: '496 years (1258 \u2212 762); founded 762, breached 10 April 1258' },
        { q: 'Compute the Tang dynasty\u2019s duration (618 to 907) and Ghana\u2019s (c. 700 to 1240). Which was longer, and by how much?', solution: [
          'Sol. The Tang, CE-to-CE: 907 \u2212 618 = 289 years.',
          'Now Ghana, also CE-to-CE: 1240 \u2212 700 = 540 years.',
          'Then the comparison: 540 \u2212 289 = 251 \u2014 Ghana\u2019s gold-salt run outlasted the Tang by 251 years.',
          'So the chapter\u2019s longest African arc more than doubles the Tang\u2019s run on the same scale.',
          'Hence Tang 289 years, Ghana 540 years; Ghana longer by 251.',
        ], answer: 'Tang 289 years (907 \u2212 618); Ghana 540 years (1240 \u2212 700); Ghana longer by 251' },
      ] },
      { level: 'L4', questions: [
        { q: 'Justinian\u2019s silk secret arrived in 552; papermaking crossed west after the Battle of Talas in 751. Compute the gap between the two technology transfers, and name what each moved.', solution: [
          'Sol. Both dates are CE, so subtract plainly: 751 \u2212 552 = 199 years between the two transfers.',
          'Now transfer one: silkworm eggs reach Constantinople in 552 \u2014 the west gains its own guarded silk industry.',
          'Then transfer two: after Talas in 751, papermaking moves west \u2014 Samarkand first, then Baghdad\u2019s book trade.',
          'So the two leaps sit 199 years apart, both travelling the same direction: west.',
          'Hence the technology-transfer gap is 199 years (751 \u2212 552): silk\u2019s secret first, paper\u2019s craft second.',
        ], answer: '199 years (751 \u2212 552); silkworm eggs and silk-making in 552, papermaking after 751' },
        { q: 'Compute the Maya classic\u2019s span (c. 250 to 900) and Ghana\u2019s (c. 700 to 1240). Which closed first, and how many years earlier?', solution: [
          'Sol. Maya, CE-to-CE: 900 \u2212 250 = 650 years of classic civilization.',
          'Now Ghana: 1240 \u2212 700 = 540 years of the gold-salt trade.',
          'Then the endings: the Maya classic closed by c. 900; Ghana ran to c. 1240 \u2014 340 years later (1240 \u2212 900).',
          'So the Maya\u2019s 650 years ended long before the line of 1200, while Ghana was still running at it.',
          'Hence Maya 650 years, Ghana 540 years; the Maya closed first, about 340 years before Ghana\u2019s end.',
        ], answer: 'Maya 650 years (900 \u2212 250); Ghana 540 years (1240 \u2212 700); Maya closed first, about 340 years before 1240' },
        { q: 'At the 1200 starting line, decide each state\u2019s status \u2014 running, twilight, or already closed \u2014 for the Song (960 to 1279), the Abbasid caliphate (750 to 1258), Ghana (c. 700 to 1240) and the Maya classic (c. 250 to 900), with the arithmetic that proves each verdict.', solution: [
          'Sol. The status test: is 1200 inside the span, in its last stretch, or after its end?',
          'Now the Song: 1200 sits inside 960 to 1279 \u2014 240 years in, 79 to go (1279 \u2212 1200) \u2014 running.',
          'Then the Abbasids: 1200 sits inside 750 to 1258, with 58 years left (1258 \u2212 1200) \u2014 twilight.',
          'So Ghana: inside c. 700 to 1240, some 500 years in \u2014 running. The Maya: 1200 is 300 years past c. 900 (1200 \u2212 900) \u2014 closed.',
          'Hence running: Song and Ghana; twilight: the Abbasids (58 years remain); closed: the Maya classic (300 years past).',
        ], answer: 'Song running (240 in, 79 to go); Abbasid twilight (58 remain); Ghana running; Maya closed (1200 \u2212 900 = 300 past)' },
      ] },
      { level: 'L5', questions: [
        { q: 'Compute both cross-era spans: from Zhang Qian\u2019s departure in 138 BCE to the fall of Baghdad in 1258 CE, and from the Han\u2019s founding in 202 BCE to the Song\u2019s fall in 1279 CE.', solution: [
          'Sol. Span one crosses the era line: 138 + 1258 \u2212 1 = 1395 years.',
          'Now span two: 202 + 1279 \u2212 1 = 1480 years.',
          'Then the audit: each span subtracts one for the missing year zero \u2014 the same law as 130 + 1453 \u2212 1 = 1582.',
          'So the envoy\u2019s corridor reaches 1395 years into the caliphate\u2019s fall, and the imperial story runs 1480 years from Han founding to Song fall.',
          'Hence 1395 years (138 + 1258 \u2212 1) and 1480 years (202 + 1279 \u2212 1).',
        ], answer: '138 + 1258 \u2212 1 = 1395 years; 202 + 1279 \u2212 1 = 1480 years' },
        { q: 'The routes faded in 1453. Compute how many years of route life came after the Han dynasty fell in 220 CE, and after the Abbasid caliphate fell in 1258 \u2014 and say what that arithmetic proves about networks and states.', solution: [
          'Sol. After the Han: 1453 \u2212 220 = 1233 years of route life beyond the dynasty.',
          'Now after the Abbasids: 1453 \u2212 1258 = 195 years of route life beyond the caliphate.',
          'Then read the two numbers: 1233 and 195 \u2014 both large, both positive, both plain CE-to-CE subtractions.',
          'So the chain kept carrying cargo for 1233 years after its founding dynasty ended, and 195 more after its greatest patron fell.',
          'Hence the proof: networks outlive states \u2014 1233 years beyond the Han, 195 beyond the Abbasids.',
        ], answer: '1453 \u2212 220 = 1233 years beyond the Han; 1453 \u2212 1258 = 195 years beyond the Abbasids' },
      ] },
      { level: 'L6', questions: [
        { q: 'Write the chapter\u2019s closing argument: from the runway of farmers and cities, through the classical age, into the connected medieval world, arriving at the 1200 starting line \u2014 and state, with one checkable number from each stage, what the next chapter\u2019s land empires inherit.', solution: [
          'Sol. Assemble the arc in four stages and attach one audited number to each.',
          'Now, the runway: farmers, cities and the first long-distance exchanges laid the ground every corridor later walks.',
          'Then, the classical age: the Han (421 years, 202 + 220 \u2212 1) anchored the routes\u2019 first great era, opened officially in 130 BCE.',
          'So, the connected medieval world: the Abbasids (508 years), Song (319) and Ghana (540) hold the snapshot with feudal Europe \u2014 two running, one twilight, one closed (the Maya, 650 years, ended by c. 900).',
          'At the line: 1582 years of route (130 + 1453 \u2212 1) stand between the reader and 1453; beyond 1200 wait the Mongol century, the oceanic turn and the printing wave \u2014 the next chapter\u2019s inheritance.',
          'Hence the land empires inherit a connected world: four panels, one starting line, and every number re-computable in a line of arithmetic.',
        ], answer: 'runway \u2192 classical age \u2192 connected medieval world \u2192 the 1200 starting line; the land empires inherit the connected world and its audited arithmetic', figures: [
          { caption: 'The 1200 starting-line panel re-drawn for the solution: the four regions left of the line \u2014 Song running, Abbasids in twilight, Ghana running, the Maya closed \u2014 and the three unknowns waiting beyond it.', svg: wh2CF6() },
        ] },
      ] },
    ] },
    { kind: 'para', text: 'This closes the chapter\u2019s arc. The runway lessons showed farming, cities and the first exchanges laying the ground; the classical-age lessons showed Greece, Rome and the Han anchoring a connected east and west; and this lesson showed the medieval world knitting those anchors into one overland network \u2014 opened officially in 130 BCE, carrying silk, paper, faiths and disease both ways, taxed by dynasties that all fell while it ran on. At the 1200 starting line the snapshot is four panels: Song China running with rice and movable type, the Abbasid world in its twilight, feudal Europe and Ghana on their own clocks, and the Maya already closed with the Americas apart. What waits beyond the line \u2014 the Mongol century, the oceanic turn, the printing wave \u2014 is the next chapter\u2019s story, and its land empires will inherit exactly what this chapter audited: a connected world, and the arithmetic that keeps it honest.' },
  ],
}

export const chapter2: Chapter = {
  number: 2,
  slug: 'before-1200',
  title: 'The World Before 1200',
  summary:
    'The long runway: the Palaeolithic scatter and the Neolithic revolution (agriculture as the first technology of consequence); the first cities \u2014 Mesopotamia, Egypt, the Indus civilisation, Shang China; the classical age of Greece and Rome with its political inventions; the great empires of land and their collapse; the Silk Roads and the Buddhist-Christian-Islamic travels of religion; the world as the 1200 starting line found it \u2014 Song China, the Abbasid twilight, feudal Europe, the African kingdoms and the Americas apart.',
  status: 'complete',
  lessons: [lessonWh201, lessonWh202, lessonWh203],
  plannedLessons: [],
}
