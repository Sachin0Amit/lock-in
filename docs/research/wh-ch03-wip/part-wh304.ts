import type { Lesson } from '../../../src/data/library/types'

const c34 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f34 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const wh3DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const wh3DTxt = (x: number, y: number, s: string, size = 13, color = c34.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f34}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const wh3DLine = (x1: number, y1: number, x2: number, y2: number, color = c34.ink, w = 2.5, dash = ''): string =>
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
  b.push(wh3DLine(80, 240, 700, 240, c34.ink, 2.4))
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
  b.push(wh3DLine(80, 200, 700, 200, c34.ink, 2.4))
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
  b.push(wh3DLine(80, 210, 700, 210, c34.ink, 2.4))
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
    { kind: 'figure', caption: 'Figure 1. The legitimation craft map. Six empires and their craft tokens \u2014 the Ottoman levy, millet and law; the Safavid faith-border; the Mughal wide door and its honest small creed; the Chinese Mandate and examination ladder; Aztec ritual pricing; Inca reciprocity \u2014 one craft per state, none interchangeable.', svg: wh3DF1() },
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
    { kind: 'figure', caption: 'Figure 2. The sulh-i-kul court diagram. The emperor\u2019s wide door gathers the composite elite \u2014 Muslim ulema, Rajput chiefs, Jesuit priests, Jain merchants, Persian scribes \u2014 each community kept, heard, hired and taxed under one crown; the throne\u2019s claim is the centre they share.', svg: wh3DF2() },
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
    { kind: 'figure', caption: 'Figure 3. The exam ladder to the Mandate. Village school, county, province, capital and palace examinations rise to the bureaucracy the Mandate of Heaven speaks through; the bagu wen form \u2014 eight legs, about 700 characters \u2014 is the orthodoxy every rung tests.', svg: wh3DF3() },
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
