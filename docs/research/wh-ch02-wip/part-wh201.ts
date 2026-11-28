import type { Lesson } from '../../../src/data/library/types'

const c21 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f21 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const wh2ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const wh2ATxt = (x: number, y: number, s: string, size = 13, color = c21.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f21}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const wh2ALine = (x1: number, y1: number, x2: number, y2: number, color = c21.ink, w = 2.5, dash = ''): string =>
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
    b.push(`<polyline points="150,${row.y} 220,${row.y - 6} 300,${row.y + 4} 380,${row.y - 4} 460,${row.y + 3} 560,${row.y - 2}" fill="none" stroke="${c21.teal}" stroke-width="3"/>`)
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
  b.push(wh2ALine(44, y, 600, y, c21.ink, 2.6))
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
  b.push(wh2ALine(80, base, 470, base, c21.ink, 2.4))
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
  b.push(wh2ALine(70, 60, 400, 60, c21.red, 3))
  b.push(wh2ATxt(70, 142, 'Uruk largest + writing \u00b7 c. 3200 BCE', 12.5, c21.tealInk, 'start'))
  b.push(wh2ALine(70, 150, 400, 150, c21.teal, 3))
  b.push(wh2ATxt(70, 232, 'Hammurabi\u2019s code \u00b7 1754 BCE', 12.5, c21.green, 'start'))
  b.push(wh2ALine(70, 240, 400, 240, c21.green, 3))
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
  b.push(wh2ALine(80, base, 340, base, c21.ink, 2.4))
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
