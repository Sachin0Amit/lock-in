import type { Lesson } from '../../../src/data/library/types'

const c23 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f23 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const wh2CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const wh2CTxt = (x: number, y: number, s: string, size = 13, color = c23.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f23}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const wh2CLine = (x1: number, y1: number, x2: number, y2: number, color = c23.ink, w = 2.5, dash = ''): string =>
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
  b.push(wh2CLine(70, 150, 596, 150, c23.ink, 3))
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
  b.push(wh2CArrow(250, 106, 410, 106, c23.amber, 2.2))
  b.push(wh2CBox(60, 116, 540, 40, c23.panel, c23.amber))
  b.push(wh2CTxt(330, 142, 'east to west: silk, paper, gunpowder (later)', 12.5, c23.ink))
  b.push(wh2CArrow(410, 168, 250, 168, c23.orange, 2.2))
  b.push(wh2CBox(60, 178, 540, 40, c23.panel2, c23.orange))
  b.push(wh2CTxt(330, 204, 'west to east: glass, wool, horses', 12.5, c23.ink))
  b.push(wh2CArrow(250, 230, 340, 230, c23.tealInk, 2.2))
  b.push(wh2CArrow(410, 230, 320, 230, c23.tealInk, 2.2))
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
  b.push(wh2CLine(60, 130, 600, 130, c23.ink, 2.6))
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
  b.push(wh2CTxt(330, 26, 'The 1200 starting line, re-drawn for the answer', 13, c23.ink))
  b.push(wh2CLine(330, 44, 330, 262, c23.red, 2.4, '6 5'))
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
