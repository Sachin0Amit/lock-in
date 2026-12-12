import type { Lesson, Block } from '../../../src/data/library/types'

/* part-wh801 — seat 8.1 'The Nation-State and Its Engines' (HSS RUN 13, task
 * 13-1, ORCHESTRATOR-WRITTEN after the wave, the solo relaunch and the
 * fast-tier retry all died empty — the RUN 12 precedent). Staged saves:
 * helpers + figures first, then the body sections, then quiz + exercises +
 * the lesson export. The palette is the 2284c81f DLD slate: 11 hexes, no warm
 * palette anywhere, authored DIRECTLY on slate. */

const c8A = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const f8A = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const wh8ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const wh8ATxt = (x: number, y: number, s: string, size = 13, color = c8A.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f8A}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const wh8ALine = (x1: number, y1: number, x2: number, y2: number, color = c8A.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const wh8ARect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.6): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const wh8ABox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const wh8ADot = (x: number, y: number, color = c8A.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const wh8APoly = (pts: string, fill: string, stroke: string, sw = 1.6, dash = ''): string =>
  `<polygon points="${pts}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const wh8AArrow = (x1: number, y1: number, x2: number, y2: number, color = c8A.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
/* amendment 16 badge: light disc, colour on the RING, dark ink number, radius >= 13 */
const wh8ABadge = (x: number, y: number, n: number | string, ring: string, r = 13): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c8A.white}" stroke="${ring}" stroke-width="2.5"/>` +
  wh8ATxt(x, y + 4.5, String(n), 12.5, c8A.ink, 'middle', '700')

/* wh8A figure functions                                               */

/* F1 — the 56-year frame: Vienna 1815 to Versailles 18 January 1871   */
const wh8AF1 = (): string => {
  const b: string[] = []
  b.push(wh8ARect(20, 20, 700, 210, c8A.white, c8A.sep))
  const x0 = 60, x1 = 680, span = 56
  const px = (y: number) => x0 + ((y - 1815) / span) * (x1 - x0)
  b.push(wh8ALine(x0, 150, x1, 150, c8A.ink, 3))
  const marks: Array<[number, string, string]> = [
    [1815, 'Vienna', '1815'],
    [1834, 'Zollverein', '1834'],
    [1848, 'Frankfurt', '18 May 1848'],
    [1871, 'Versailles', '18 Jan 1871'],
  ]
  marks.forEach(([y, name, date], i) => {
    const x = px(y)
    b.push(wh8ALine(x, 140, x, 160, i === 3 ? c8A.amber : c8A.teal, 2.5))
    b.push(wh8ADot(x, 150, i === 3 ? c8A.amber : c8A.teal, 5))
    b.push(wh8ATxt(x, 122, name, 12.5, c8A.ink, 'middle', '700'))
    b.push(wh8ATxt(x, 182, date, 11.5, c8A.mid))
  })
  b.push(wh8ABadge(370, 150, '39', c8A.orange, 15))
  b.push(wh8ATxt(370, 90, 'the German confederation of 39 states preserved at Vienna', 12.5, c8A.tealInk))
  b.push(wh8ATxt(x0, 208, '1815', 11.5, c8A.mid))
  b.push(wh8ATxt(x1, 208, '1871', 11.5, c8A.mid))
  b.push(wh8ATxt(370, 208, 'the 56-year frame: 1871 − 1815 = 56', 12, c8A.amber, 'middle', '700'))
  return wh8ASvg(740, 250, 'The 56-year frame: the four pinned dates from the Vienna Congress of 1815 through the Zollverein of 1834 and the Frankfurt parliament of 18 May 1848 to the Versailles proclamation of 18 January 1871, with the 39-state confederation marked above the axis', b)
}

/* F2 — the Vienna settlement panel                                    */
const wh8AF2 = (): string => {
  const b: string[] = []
  b.push(wh8ARect(20, 20, 700, 250, c8A.white, c8A.sep))
  b.push(wh8ATxt(370, 48, 'the Vienna settlement of 1815: restore, balance, contain', 13.5, c8A.ink, 'middle', '700'))
  const cells: Array<[number, number, string, string, string]> = [
    [45, 70, 'Metternich hosts', 'the Austrian Chancellor presides', c8A.green],
    [285, 70, 'the north joined', 'Netherlands + Belgium as one kingdom', c8A.teal],
    [525, 70, 'Italy adjusted', 'Genoa to Piedmont; Austria holds the north', c8A.amber],
    [45, 175, 'Prussia rewarded', 'new territories on the western frontiers', c8A.teal],
    [285, 175, 'Russia gains', 'part of Poland for the Tsar', c8A.orange],
    [525, 175, '39 states kept', "Napoleon's confederation left untouched", c8A.red],
  ]
  cells.forEach(([x, y, t, d, col], i) => {
    b.push(wh8ABox(x, y, 190, 82, c8A.panel, col, 8))
    b.push(wh8ABadge(x + 22, y + 24, i + 1, col, 13))
    b.push(wh8ATxt(x + 42, y + 28, t, 12, c8A.ink, 'start', '700'))
    const words = d.split(' ')
    const l1: string[] = [], l2: string[] = []
    words.forEach((wd) => ((l1.join(' ').length + wd.length) < 26 ? l1.push(wd) : l2.push(wd)))
    b.push(wh8ATxt(x + 16, y + 52, l1.join(' '), 11, c8A.mid, 'start'))
    if (l2.length) b.push(wh8ATxt(x + 16, y + 68, l2.join(' '), 11, c8A.mid, 'start'))
  })
  return wh8ASvg(740, 290, 'The Vienna settlement panel: six labelled cells — Metternich hosting, the Netherlands and Belgium joined in the north, Genoa added to Piedmont with Austria controlling northern Italy, Prussia rewarded on its western frontiers, Russia given part of Poland, and the German confederation of 39 states left untouched', b)
}

/* F3 — the Zollverein's thirty currencies folded to two               */
const wh8AF3 = (): string => {
  const b: string[] = []
  b.push(wh8ARect(20, 20, 700, 230, c8A.white, c8A.sep))
  b.push(wh8ATxt(370, 48, 'the Zollverein of 1834: the thirty currencies folded to two', 13.5, c8A.ink, 'middle', '700'))
  for (let i = 0; i < 15; i++) {
    const x = 70 + i * 28
    b.push(wh8ARect(x, 70, 22, 34, c8A.panel, c8A.mid, 1.2))
    b.push(wh8ATxt(x + 11, 92, String(i + 1), 11, c8A.mid))
  }
  for (let i = 0; i < 15; i++) {
    const x = 400 + i * 20
    b.push(wh8ARect(x, 70, 14, 26, c8A.panel, c8A.mid, 1.2))
  }
  b.push(wh8ATxt(240, 128, '30-plus currencies, 1833', 12, c8A.ink, 'middle', '700'))
  b.push(wh8ATxt(500, 128, '2 currencies, 1834', 12, c8A.teal, 'middle', '700'))
  b.push(wh8AArrow(300, 88, 390, 88, c8A.amber, 2.5))
  const x0 = 80, x1 = 660
  b.push(wh8ALine(x0, 175, x1, 175, c8A.ink, 3))
  const marks: Array<[number, string]> = [[1815, 'Vienna 1815'], [1834, 'Zollverein 1834'], [1871, 'Empire 1871']]
  marks.forEach(([y, t]) => {
    const x = x0 + ((y - 1815) / 56) * (x1 - x0)
    b.push(wh8ADot(x, 175, y === 1834 ? c8A.amber : c8A.teal, 5))
    b.push(wh8ATxt(x, 200, t, 11.5, y === 1834 ? c8A.amber : c8A.teal, 'middle', '700'))
  })
  b.push(wh8ATxt(155, 155, '1834 − 1815 = 19', 11.5, c8A.ink))
  b.push(wh8ATxt(470, 155, '1871 − 1834 = 37', 11.5, c8A.ink))
  b.push(wh8ATxt(370, 228, '19 years of union-building after Vienna; 37 more before the empire', 11.5, c8A.mid))
  return wh8ASvg(740, 250, 'The Zollverein fold: thirty currency tiles above and two below, with the timeline showing 1834 minus 1815 equals 19 years from Vienna and 1871 minus 1834 equals 37 years from the customs union to the empire', b)
}

/* F4 — the Frankfurt arithmetic: 831 representatives                  */
const wh8AF4 = (): string => {
  const b: string[] = []
  b.push(wh8ARect(20, 20, 700, 250, c8A.white, c8A.sep))
  b.push(wh8ATxt(370, 48, 'the Frankfurt arithmetic: 18 May 1848, the Church of St Paul', 13.5, c8A.ink, 'middle', '700'))
  for (let i = 0; i < 40; i++) {
    const x = 50 + (i % 20) * 33, y = 80 + Math.floor(i / 20) * 26
    b.push(wh8ADot(x, y, c8A.green, 6))
  }
  b.push(wh8ATxt(370, 145, '40 dots = 831 elected representatives (each dot 20 deputies)', 11.5, c8A.mid))
  b.push(wh8ABox(50, 165, 330, 90, c8A.panel, c8A.teal, 8))
  b.push(wh8ATxt(215, 190, 'the offer: a crown for Friedrich Wilhelm IV', 12, c8A.ink, 'middle', '700'))
  b.push(wh8ATxt(215, 212, 'constitution drafted: monarchy subject to parliament', 11, c8A.mid))
  b.push(wh8ATxt(215, 232, 'the answer: refused — the assembly failed', 11.5, c8A.red, 'middle', '700'))
  b.push(wh8ABox(410, 165, 280, 90, c8A.panel, c8A.amber, 8))
  b.push(wh8ATxt(550, 190, 'women admitted only as observers', 12, c8A.ink, 'middle', '700'))
  b.push(wh8ATxt(550, 212, 'the visitors\u2019 gallery — not the floor', 11, c8A.mid))
  b.push(wh8ATxt(550, 232, 'the gallery share: 831 to 0', 11.5, c8A.amber, 'middle', '700'))
  return wh8ASvg(740, 290, 'The Frankfurt count board: forty dots representing the 831 elected representatives of 18 May 1848, the offered crown refused by Friedrich Wilhelm IV on one panel, and women admitted only to the visitors gallery on the other', b)
}

/* F5 — the three engines wheel: print, schools, language              */
const wh8AF5 = (): string => {
  const b: string[] = []
  b.push(wh8ARect(20, 20, 700, 250, c8A.white, c8A.sep))
  b.push(wh8ATxt(370, 48, 'the three engines wheel: print, schools, language', 13.5, c8A.ink, 'middle', '700'))
  b.push(wh8ADot(370, 150, c8A.ink, 34))
  b.push(wh8ATxt(370, 146, 'the', 12, c8A.white, 'middle', '700'))
  b.push(wh8ATxt(370, 162, 'nation', 12, c8A.white, 'middle', '700'))
  const wheels: Array<[number, number, string, string, string, string]> = [
    [185, 100, 'PRINT', 'cheap papers read the', 'nation into being', c8A.green],
    [555, 100, 'SCHOOLS', 'the state\u2019s curriculum', 'trains the citizens', c8A.teal],
    [370, 225, 'LANGUAGE', 'vernaculars standardised,', 'dialects folded', c8A.orange],
  ]
  wheels.forEach(([x, y, t, l1, l2, col]) => {
    b.push(wh8ALine(370, 150, x, y, c8A.sep, 2))
    b.push(wh8ADot(x, y, col, 30))
    b.push(wh8ATxt(x, y + 4, t, 11.5, c8A.white, 'middle', '700'))
    b.push(wh8ATxt(x, y + 52, l1, 11, c8A.mid))
    b.push(wh8ATxt(x, y + 68, l2, 11, c8A.mid))
  })
  b.push(wh8ATxt(370, 74, 'one axle turns three wheels — no engine pulls alone', 11.5, c8A.amber, 'middle', '700'))
  return wh8ASvg(740, 290, 'The three engines wheel: print, schools and language drawn as three labelled wheels connected by spokes to one central axle named the nation, with the Grimm brothers and Herder named beside the language wheel', b)
}

/* F6 — Greece's eleven-year struggle                                  */
const wh8AF6 = (): string => {
  const b: string[] = []
  b.push(wh8ARect(20, 20, 700, 220, c8A.white, c8A.sep))
  b.push(wh8ATxt(370, 48, "Greece's eleven-year struggle: 1821 to 1832", 13.5, c8A.ink, 'middle', '700'))
  const x0 = 90, x1 = 470, span = 11
  const px = (y: number) => x0 + ((y - 1821) / span) * (x1 - x0)
  b.push(wh8ARect(x0, 95, x1 - x0, 40, c8A.panel, c8A.teal, 6))
  ;[1821, 1825, 1830, 1832].forEach((y) => {
    const x = px(y)
    b.push(wh8ALine(x, 90, x, 140, c8A.teal, 2))
    b.push(wh8ATxt(x, 158, String(y), 11.5, c8A.mid))
  })
  b.push(wh8ATxt((x0 + x1) / 2, 120, '11 years of struggle — 1832 − 1821 = 11', 12, c8A.ink, 'middle', '700'))
  b.push(wh8ABox(500, 70, 195, 90, c8A.panel, c8A.amber, 8))
  b.push(wh8ATxt(597, 95, 'the Romantic imagination', 11.5, c8A.ink, 'middle', '700'))
  b.push(wh8ATxt(597, 115, 'Delacroix paints the cause;', 11, c8A.mid))
  b.push(wh8ATxt(597, 131, 'Herder names the volksgeist', 11, c8A.mid))
  b.push(wh8ATxt(597, 147, '1832 − 1821 = 11', 11.5, c8A.amber, 'middle', '700'))
  b.push(wh8ATxt(370, 196, 'the Greek cause: the age\u2019s motto — nationhood as a right, won against the Ottoman stack', 11.5, c8A.tealInk))
  return wh8ASvg(740, 240, "Greece's eleven-year struggle: the span bar from the 1821 uprising to the 1832 recognition drawn to scale with the Romantic imagination panel naming Delacroix and Herder's volksgeist beside it", b)
}

/* ---- the opening + body sections ---- */

const openingBlocks: Block[] = [
  { kind: 'heading', text: 'The 56-year frame: from Vienna\u2019s restoration to Versailles\u2019 proclamation' },
  { kind: 'para', text: 'Chapter 7 ended with the industrial-military engine: the same year that armed the Scramble armed the factories, and the mills of 7.1 had filled the towns of 7.2 with workers who began, slowly, to count themselves as something new. This chapter asks what they counted themselves as. The answer is the nation — and the frame is fifty-six years wide: from the Vienna Congress of 1815, where Metternich\u2019s Europe restored the monarchies Napoleon had shaken, to the bitterly cold morning of 18 January 1871, when William I was proclaimed German Emperor at Versailles. The arithmetic opens the lesson: 1871 − 1815 = 56 years from restoration to nationhood, and inside that single span every idea this chapter needs was born, tested, failed and finally carried by armies.' },
  { kind: 'para', text: 'The disappointment came first. In 1848 — the same year Frederic Sorrieu drew his four prints of the \u201cdemocratic and social republic\u201d, the utopian image of nations marching past the torch of Enlightenment — every uprising of the liberal-nationalist wave failed. The Frankfurt parliament assembled, drafted its constitution, offered its crown, and was refused. Yet the failure was productive: 1848 − 1789 = 59 years after the French Revolution, the idea was old enough to survive its first defeat, and the 1871 − 1848 = 23 years that follow are the story of lesson 8.2\u2019s unifications. This lesson pins the theory and the engines; the next pins the states they built.' },
  { kind: 'para', text: 'The exam registers name the same material. NCERT\u2019s class X chapter 1, \u201cThe Rise of Nationalism in Europe,\u201d runs the spine — Sorrieu, Vienna, the Zollverein, Frankfurt, the Romantic imagination — and its figures are the ones every Indian board question re-asks; AP World\u2019s nationalism frame wants the causes and the state-building engines named with dates; UPSC GS-I wants nation-building as a process with its contradictions. Every one of those registers rewards dates, counts and named documents over adjectives — so this lesson pins every figure it uses, and the six figures are arguments you can recompute: the 56-year frame, the Vienna settlement panel, the currency fold, the Frankfurt arithmetic, the engines wheel and Greece\u2019s eleven-year struggle. Hold the numbers and you hold the lesson.' },
  { kind: 'figure', caption: 'The 56-year frame: the Vienna Congress of 1815 opens it, the Zollverein of 1834 and the Frankfurt parliament of 18 May 1848 sit inside it, and the proclamation of 18 January 1871 at Versailles closes it — 1871 − 1815 = 56 years, with the German confederation\u2019s 39 states marked above the axis. The frame is the lesson\u2019s clock; every date below reads against it.', svg: wh8AF1() },
]

const viennaBlocks: Block[] = [
  { kind: 'heading', text: 'Vienna\u2019s order and the revolt against it' },
  { kind: 'para', text: 'In 1815, the representatives of Britain, Russia, Prussia and Austria — the powers that had collectively defeated Napoleon — met at Vienna to draw up a settlement, and the Austrian Chancellor Duke Metternich hosted it. The settlement\u2019s logic was restoration: put back the dynasties the French Revolution had toppled, reward the victors, and build barriers around France. The kingdom of the Netherlands, which included Belgium, was set up in the north; Genoa was added to Piedmont in the south; Prussia was given important new territories on its western frontiers; Austria was given control of northern Italy; Russia received part of Poland while Prussia received a portion of Saxony. One structure Napoleon had created was deliberately preserved: the German confederation of 39 states — 39 governments where a merchant needed as many currencies as borders. The Vienna settlement drew a Europe of subjects, not citizens.' },
  { kind: 'para', text: 'The first revolt against that order was economic, and it is the engine the exams keep under-priced. In 1834 — 1834 − 1815 = 19 years after Vienna — a customs union, the Zollverein, was formed at the initiative of Prussia and joined by most of the German states: tariff barriers abolished, unhindered movement of goods, people and capital, and the number of currencies reduced from over thirty to two. The count is the story: thirty-plus currencies folded to 2, and the railways that followed knit the union together so that economic interests pulled toward unification decades before any army did. Read the two intervals together — 19 years from Vienna to the customs union, and 1871 − 1834 = 37 years from the customs union to the empire — and you hold the honest sequence: the market unified first, the state followed.' },
  { kind: 'para', text: 'The second revolt was armed and brief, and it made the age\u2019s motto. In 1821 the Greeks began a struggle for independence from the Ottoman empire — whose rule had lasted since the fifteenth century — and the struggle became the liberal-nationalist cause of the decade: poets, volunteers and painters took the Greek side, because nationalism\u2019s first generation read Greece as the birthplace of the very culture Europe was claiming. Recognition came in 1832, by the Treaty of Constantinople: 1832 − 1821 = 11 years of struggle. The eleven-year span is this lesson\u2019s first successful nation — won, unlike 1848\u2019s Frankfurt, against a stack of subjects. A nation had been argued into existence by struggle and recognition; the model was set.' },
  { kind: 'figure', caption: 'The Zollverein fold: the thirty currency tiles above and the two below \u2014 the thirty currencies folded to two by the customs union of 1834 \u2014 with the timeline pricing the patience: 1834 \u2212 1815 = 19 years from Vienna and 1871 \u2212 1834 = 37 years from the union to the empire. The fold is the market\u2019s argument for unification, drawn as arithmetic.', svg: wh8AF3() },
  { kind: 'figure', caption: 'The Vienna settlement panel: Metternich hosts; the Netherlands and Belgium are joined in the north; Genoa goes to Piedmont while Austria takes northern Italy; Prussia is rewarded on its western frontiers; Russia gains part of Poland; and the German confederation of 39 states is left untouched — six cells of a restoration Europe of subjects, numbered in the order the paragraph reads them. The 39-state count is the chaos the Zollverein\u2019s fold will answer.', svg: wh8AF2() },
]

const frankfurtBlocks: Block[] = [
  { kind: 'heading', text: 'The 1848 failure counted: Frankfurt\u2019s 831' },
  { kind: 'para', text: 'The liberal-nationalist wave of 1848 reached its German climax at Frankfurt. On 18 May 1848, 831 elected representatives — drawn from the professional classes: professors, lawyers, clergy, prosperous artisans — marched in a festive procession to take their places in the all-German National Assembly convened in the Church of St Paul. Their arithmetic of ambition: draft a constitution for a German nation to be headed by a monarchy subject to parliament, then offer the crown. The count that shames the assembly is social, not numerical: women had suffrage rights in almost none of the electorates and were admitted to the Church of St Paul only as observers, standing in the visitors\u2019 gallery — 831 on the floor, none in the seats. The revolution\u2019s assembly was already a parliament of the few.' },
  { kind: 'para', text: 'The crown was offered on those terms to Friedrich Wilhelm IV, King of Prussia, and refused — the monarch would not accept a throne handed to him by an elected body. The refusal broke the assembly\u2019s authority; the deputies drifted home; and by 1849 the parliament had dissolved without ever governing. Count the idea\u2019s age at its failure: 1848 − 1789 = 59 years after the French Revolution, the liberal-nationalist programme had been argued for nearly six decades and still could not command a crown or an army. Its failure is the pivot of the whole chapter — because the lesson 1848 taught the German and Italian elites was precisely the lesson Bismarck and Cavour would apply: unification would come from ABOVE, through monarchy, army and diplomacy, not from a parliament of enthusiasts.' },
  { kind: 'para', text: 'The social tension inside the wave explains the fragility. In Silesia — the jess301 register names it — mill owners contracted with weavers at starvation terms, and the weavers\u2019 desperate rising of 1844 met the army; in Frankfurt, the prosperous artisans who had marched in 1848 found the middle-class deputies reluctant to grant universal suffrage that would have outvoted them. The liberal and the radical strands of the movement — constitutional monarchy for one, democratic republic for the other — split exactly when the chance to win arrived. When conservative forces suppressed the scattered risings of 1849, they could not restore the old order completely, but they buried the democratic road to nationhood for a generation. The 831-representative count stands as the era\u2019s honest lesson: numbers alone do not make power.' },
  { kind: 'figure', caption: 'The Frankfurt arithmetic: forty dots stand for the 831 elected representatives who convened on 18 May 1848 in the Church of St Paul (each dot twenty deputies), the women\u2019s gallery share drawn honestly as 831 to 0, and the two panels carry the offer — a constitution for a monarchy subject to parliament, the crown extended to Friedrich Wilhelm IV — and the refusal that ended it. The 831-representative assembly had numbers; the refusal shows why numbers were not power.', svg: wh8AF4() },
]

const enginesBlocks: Block[] = [
  { kind: 'heading', text: 'The three engines: print, schools and language' },
  { kind: 'para', text: 'If 1848 failed politically, the nation was being built anyway — by engines that did not need parliaments. The first engine was print. Cheap newspapers, pamphlets and the novel carried news and argument to readers who would never meet each other, and the act of reading the same words on the same morning created the imagined community nationalism requires. The jess301 register names the mechanism precisely: print popularised the ideas of nation and citizenship faster than any government could, and the caricature — the cartoon of Bismarck, the satirical print — became the era\u2019s first mass political medium. An idea that prints weekly becomes a loyalty that outlives its authors.' },
  { kind: 'para', text: 'The second engine was the school. The state that could write a curriculum could write a citizen: history taught as the nation\u2019s story, geography taught as the nation\u2019s land, arithmetic taught in the nation\u2019s language. This engine belongs to the 1870s and after — it is the lesson 8.2\u2019s new empires and lesson 9\u2019s rivalries will run at full power — but its 1848-generation logic is already visible in Frankfurt\u2019s constitution-drafting: the assembly debated schooling alongside suffrage. The third engine was language itself, and its honest example is a measurement: an elle of textile bought in Frankfurt was a different length from an elle bought elsewhere — jess301\u2019s example of the pre-national chaos of local measures and dialects. Standardising language and measure did not merely ease trade; it made the market\u2019s participants feel like one people, which is exactly why the Zollverein\u2019s 1834 fold preceded and fed the political union of 1871.' },
  { kind: 'para', text: 'The Romantic imagination supplied the feelings the engines circulated. Romantic artists and poets praised feeling over reason and folk culture over court culture, and Johann Gottfried Herder argued that the true German culture was the volksgeist — the spirit of the common people, carried in folk songs, folk tales and dialect rather than in the French-speaking courts. The Grimm brothers collected their fairy tales as cultural nationalism: gathering the folk\u2019s voice was gathering the nation\u2019s voice. In Poland, where the state did not exist, language and music carried the nation instead — the nation survived in the tongue. Delacroix\u2019s paintings for the Greek cause showed the same current at work for others\u2019 independence. Culture, printing, schooling: three engines, one axle.' },
  { kind: 'figure', caption: 'The three engines wheel: print (cheap papers reading the nation into being), schools (the state\u2019s curriculum training citizens) and language (vernaculars standardised, dialects folded) drawn as three wheels on one central axle named the nation — the wheel arrangement is the lesson\u2019s thesis that no engine pulls alone. The Grimm brothers\u2019 folk-tale collecting and Herder\u2019s volksgeist sit beside the language wheel as its cultural proof.', svg: wh8AF5() },
  { kind: 'para', text: 'The print engine deserves its own census, because it is the engine the exams under-count. A daily newspaper is a machine for manufacturing simultaneity: thousands of strangers who will never meet read the same words on the same morning about the same events, and each reading session quietly rehearses the nation \u2014 a community that exists because its members consume it together. The era\u2019s caricatures did the same work in one frame: the satirical print mocking the Frankfurt professors, the cartoon of Bismarck, the pamphlet priced for the worker\u2019s pocket. Print turned politics from a courtroom into a breakfast table, and every state that followed inherited the fact: the nation was being read into being years before it was proclaimed.' },
  { kind: 'para', text: 'The schools engine and the language engine converged on the same honesty: standardisation is the feeling of one people, manufactured. The state that could write a curriculum could write a citizen \u2014 history taught as the nation\u2019s biography, geography as the nation\u2019s body, grammar as the nation\u2019s voice \u2014 and the 1848 generation already argued schooling alongside suffrage at Frankfurt. The measure line is the material proof: the elle of Frankfurt differed from the elle of every other town, and the drive to fold measures and currencies \u2014 the Zollverein\u2019s thirty currencies to two, the market\u2019s standards unified \u2014 did not merely ease trade; it made the trader feel that the next town was the same country. Herder\u2019s volksgeist supplied the romance, the Grimms\u2019 collected tales supplied the nursery, and the standardised school supplied the institution: three engines, one axle, one nation.' },
  { kind: 'figure', caption: "Greece's eleven-year struggle: the span bar from the 1821 uprising to the 1832 recognition by the Treaty of Constantinople drawn to scale \u2014 1832 \u2212 1821 = 11 \u2014 with the Romantic imagination panel naming Delacroix's paintings for the cause and Herder's volksgeist beside it. Greece's eleven-year struggle is the lesson's model of success: struggle plus recognition, against the Ottoman stack of subjects.", svg: wh8AF6() },
]

const ledgerBlocks: Block[] = [
  { kind: 'heading', text: 'The honest ledger: who the nation counted out' },
  { kind: 'para', text: 'The nation-state\u2019s theory deserves its honest accounting. A nation is a community of citizens with equal rights; an empire is a stack of subjects ruled from above. Vienna\u2019s order was a stack; 1848\u2019s Frankfurt tried and failed to convert the stack; 1871 will convert it under an emperor, not a parliament. The conversion had a cost the romantic nationalist literature priced late: if the state is the nation\u2019s body, everyone inside it who is not of the nation becomes a problem. jess301 names the cases plainly — the provinces of the Ottoman Empire, Ireland and Poland, the Christian subjects of a Muslim empire, the Irish inside a union that starved them, the Poles partitioned among three empires whose 1831 and 1863 risings were crushed. Nationalism\u2019s engine empowered majorities; it did not invent minorities\u2019 rights.' },
  { kind: 'para', text: 'Giuseppe Mazzini is the honest bridge between theory and failure. The Italian revolutionary — founder, in 1831, of Young Italy — believed God had intended nations to be the natural units of mankind, and his relentless opposition to monarchy made him the era\u2019s purest nationalist; his vision inspired volunteers from the provinces of the Ottoman Empire to Ireland and Poland. But Mazzini\u2019s Italy failed as a rising and succeeded only when Cavour\u2019s diplomacy and Garibaldi\u2019s sword — the aristocratic engines 8.2 pins — did the work the democrats could not. The lesson\u2019s arithmetic of prophecy holds: Young Italy in 1831, the Kingdom of Italy in 1861 — 1861 − 1831 = 30 years from the seed to the state, and the seed\u2019s plan was not the one that grew.' },
  { kind: 'para', text: 'The exam register rewards exactly this construction. NCERT\u2019s class X chapter 1 wants the Vienna settlement, the Zollverein, Frankfurt and the Romantic imagination in order; AP\u2019s frame wants the causes (print, schools, language, folk culture) and the failed 1848 tested against the successful unifications that follow; UPSC GS-I wants nation-building with its contradictions named. The honest ledger is the answer\u2019s spine: 1815\u2019s 39 states, 1834\u2019s two currencies, 1848\u2019s 831 representatives and refused crown, 11 years of Greece, 30 years of Mazzini\u2019s prophecy — and the exclusion tension that rides every one of them into the next lesson, where the theories finally become states.' },
  { kind: 'para', text: 'The Sorrieu close frames the whole lesson honestly, because the utopia is the standard against which the reality is measured. His prints imagined the peoples of Europe and the Americas marching in procession past the torch of Enlightenment, each carrying its own flag, the whole world a queue of equal nations \u2014 the democratic and social republic drawn in the very year every rising failed. Count the distance between the print and the parliament: 1848\u2019s 831 representatives could not command a crown; Vienna\u2019s order had preserved 39 German states; the first successful national struggle took 11 years and outside recognition. The utopia was right about the direction and wrong about the road \u2014 the nation would arrive, but as 8.2\u2019s unifications arrive it: through customs unions, cabinet wars and proclamations staged in other people\u2019s palaces. Hold Sorrieu\u2019s image and the 56-year frame together, and the lesson\u2019s honest sentence writes itself: the dream printed in 1848 was delivered in uniform by 1871.' },
  { kind: 'para', text: 'The railways are the Zollverein\u2019s own engine-room, and the NCERT register names them the union\u2019s accelerator: the creation of a network of railways further stimulated mobility, harnessing economic interests to national unification. Count the mechanism as the customs union\u2019s complement: the fold of 30-plus currencies to 2 removed the cost of crossing a border, and the railway removed the TIME \u2014 a merchant\u2019s week-long wagon journey became a day\u2019s train ride, and the market\u2019s towns became the market\u2019s one city. The lesson\u2019s honest reading of 1834 is therefore double: the customs union legislated one country\u2019s economics, and the rails that followed made the legislation physically real \u2014 37 years of union-running (1871 \u2212 1834) with the mileage climbing every year of it. The nation\u2019s engines had a timetable.' },
  { kind: 'para', text: 'The 1848 wave was wider than Frankfurt, and the wider wave\u2019s failures teach the same lesson with different dates. In France the monarchy fell and a republic was proclaimed in February 1848 \u2014 the Sorrieu moment\u2019s closest approach \u2014 and the June Days that followed put the workers\u2019 barricades against the republic\u2019s own guards; in the Habsburg lands Metternich himself fell in March 1848, the host of Vienna\u2019s 1815 settlement chased from office by the street, and the constitutions granted in the panic were withdrawn as the armies recovered. Count the wave\u2019s arc: February\u2019s victories, June\u2019s suppression, December\u2019s restorations \u2014 the liberal-nationalist tide rose across the continent in one season and fell inside one year. What survived the fall is the lesson\u2019s capital: the idea of the nation as the state\u2019s source, too popular to unprint, waiting for the aristocratic method of 8.2 to carry it.' },
  { kind: 'para', text: 'Metternich\u2019s fall deserves its own sentence in the lesson\u2019s ledger, because it dates the restoration order\u2019s death. The Chancellor who had hosted 1815 and suppressed every national movement for a generation left Vienna in March 1848 \u2014 1848 \u2212 1815 = 33 years after his Congress \u2014 and the order he personified fell with him: within months the constitutions, the press freedoms and the national promises of the panic season were being written across the territories he had ruled. The arithmetic of the fall is the arithmetic of the lesson: the restoration order lasted 33 years, the Frankfurt parliament\u2019s 831 representatives drafted its replacement in one summer, and the armies of 8.2 delivered the replacement in 23 more years. Vienna\u2019s world did not die at Frankfurt \u2014 but it never governed unchallenged again.' },
  { kind: 'para', text: 'One honesty closes the engines\u2019 account: the engines did not run equally for everyone they carried. The print engine\u2019s readers were the literate minority; the schools engine\u2019s citizens were the boys the census counted; the language engine\u2019s standardised tongue was usually the capital\u2019s dialect imposed on the provinces. The Frankfurt floor\u2019s 831-to-0 count is the engines\u2019 own self-portrait \u2014 the nation\u2019s builders built a nation of men like themselves. The honest exam answer names the engines\u2019 power AND their owners: print, schools and language made the nation imaginable, and made it imaginable first as somebody\u2019s nation \u2014 which is why the exclusion tension of the ledger is not an afterthought but the engines\u2019 signature.' },
  { kind: 'callout', tone: 'exam', title: 'Where this is examined — and the hand-off forward', text: 'NCERT class X ch.1 asks the chapter\u2019s own five questions — answer with the pinned spine: Sorrieu\u2019s 1848 prints as the utopia that failed; Vienna 1815 and the 39-state confederation as the order challenged; the Zollverein of 1834 (30-plus currencies to 2) as the economic ground; Frankfurt 18 May 1848 (831 representatives, the refused crown) as the democratic failure; the Romantic imagination (Herder\u2019s volksgeist, Delacroix, the Grimms) as the cultural engine. AP\u2019s nationalism frame wants causes and consequences tested against the unifications of 8.2. UPSC GS-I wants nation-building with its exclusions — Ireland, Poland, the Ottoman provinces — named. The hand-off forward: 1871 − 1848 = 23 years from Frankfurt\u2019s failure to Versailles\u2019 proclamation — the aristocratic answer to the democratic question, built in lesson 8.2.' },
]

const termsBlocks: Block[] = [
  { kind: 'terms', items: [
    { term: 'the nation-state', def: 'The form of state where a community of citizens with equal rights and a shared identity constitutes the political unit — the theory that replaced Vienna\u2019s empire of subjects between 1815 and 1871.' },
    { term: 'the Vienna Congress of 1815', def: 'The settlement hosted by Metternich that restored the overthrown monarchies, rewarded the victors and preserved the German confederation of 39 states — the order nationalism revolted against.' },
    { term: 'the Zollverein', def: 'The Prussian-led customs union of 1834 that abolished tariff barriers among most German states and folded their 30-plus currencies to two — the economic unification that ran 37 years ahead of the political one.' },
    { term: 'the Frankfurt parliament', def: 'The all-German National Assembly of 18 May 1848 — 831 elected representatives in the Church of St Paul — which drafted a constitutional monarchy, offered the crown to Friedrich Wilhelm IV and was refused.' },
    { term: 'Frederic Sorrieu', def: 'The French artist whose 1848 prints of the \u201cdemocratic and social republic\u201d pictured the nations of the world marching past the torch of Enlightenment — the utopian image drawn the same year every uprising failed.' },
    { term: "Metternich's conservatism", def: 'The Austrian Chancellor\u2019s restoration doctrine: dynasties back, borders buffered, national movements suppressed — the 1815 order that held for a generation.' },
    { term: 'Young Italy', def: 'Mazzini\u2019s revolutionary league of 1831, dedicated to a unified democratic Italy; 30 years before the Kingdom it prophesied, and displaced by the aristocratic unification that actually happened.' },
    { term: 'the Romantic imagination', def: 'The cultural movement that praised feeling and folk culture over reason and courts — Delacroix\u2019s paintings, Herder\u2019s folk line — which supplied nationalism\u2019s emotions.' },
    { term: 'volksgeist', def: "Herder's term for the spirit of a people carried in its folk songs, tales and language; the romantic claim that the nation lives among the common people, not the court." },
    { term: 'the elle', def: 'The cloth measure whose length differed from town to town — jess301\u2019s example of the local-measure chaos that standardisation ended, making the market feel like one people.' },
  ] },
]
const formulaBlocks: Block[] = [
  { kind: 'formula', name: 'the 56-year frame', latex: '1815 + 56 = 1871', note: 'Vienna to Versailles: the restoration order to the first nation-empire proclamation — the frame every date in this lesson reads against' },
  { kind: 'formula', name: 'the Zollverein intervals', latex: '1834 - 1815 = 19,  1871 - 1834 = 37', note: 'the customs union came 19 years after Vienna and ran 37 years before the empire — the market unified first, the state followed' },
  { kind: 'formula', name: 'the Frankfurt count', latex: '831 \\; \\text{representatives} \\; (1848), \\; \\text{women on the floor} = 0', note: 'the assembly\u2019s own arithmetic of exclusion — 831 on the floor, women only in the visitors\u2019 gallery, the crown refused' },
  { kind: 'formula', name: "Greece's eleven years", latex: '1832 - 1821 = 11', note: 'from the uprising to recognition by the Treaty of Constantinople — the first successful national struggle of the age' },
  { kind: 'formula', name: "Mazzini's thirty-year prophecy", latex: '1861 - 1831 = 30', note: 'Young Italy to the Kingdom of Italy — the seed to the state, though the seed\u2019s democratic plan was not the one that grew' },
]

/* ---- 8. quiz ---- */
const quizBlocks: Block[] = [
  { kind: 'quiz', title: 'Self-check quiz', items: [
    { q: 'Formed in 1834 at Prussia\u2019s initiative, the customs union that abolished tariff barriers among most German states and folded their currencies from over thirty to two is …', options: [
      'the Vienna settlement of 1815, the restoration bargain',
      'the German confederation Napoleon had created',
      'the Frankfurt National Assembly of 1848',
      'the Zollverein — 1834, 19 years after Vienna, 37 years before the empire',
    ], answer: 3, explain: 'The Zollverein of 1834 is the Prussian customs union: tariff barriers abolished, currencies folded from over thirty to two, railways knitting the market together. The dates price its patience — 1834 − 1815 = 19 years after Vienna, and 1871 − 1834 = 37 years before the political empire. The confederation is the 39-state chaos it answered, and Frankfurt is the political failure it preceded.' },
    { q: 'Convened on 18 May 1848 in the Church of St Paul with 831 elected representatives, the body that drafted a constitution, offered a crown and was refused is …', options: [
      'the Frankfurt parliament — the democratic road\u2019s one great attempt',
      'the Zollverein\u2019s tariff commission',
      'the Vienna Congress\u2019s German committee',
      'the Young Italy central committee of 1831',
    ], answer: 0, explain: 'The Frankfurt parliament of 18 May 1848 assembled 831 elected representatives in the Church of St Paul, drafted a constitution for a monarchy subject to parliament, and offered the crown to Friedrich Wilhelm IV — who refused it. Women stood in the visitors\u2019 gallery only. The refusal broke the assembly\u2019s authority and taught the elites that unification would come from above.' },
    { q: 'The French artist whose 1848 prints pictured the \u201cdemocratic and social republic\u201d — nations marching past the torch of Enlightenment — is …', options: [
      'Anton von Werner, the Versailles painter',
      'Frederic Sorrieu — the utopian image of 1848',
      'Johann Gottfried Herder, the volksgeist philosopher',
      'Eugene Delacroix, the Greek-cause painter',
    ], answer: 1, explain: 'Frederic Sorrieu drew the 1848 print series of the democratic and social republic — the nations of the world marching in procession. The image is the era\u2019s aspiration drawn the same year the uprisings failed. Delacroix painted the Greek cause, Herder wrote the volksgeist, and Werner\u2019s canvas is the 1871 proclamation of a later lesson.' },
    { q: 'The Romantic claim that the true German culture lives among the common people — in folk songs, tales and dialect — and not at the French-speaking court is named …', options: [
      'the elle standard',
      'Young Italy\u2019s oath',
      'the Zollverein treaty',
      'volksgeist — Herder\u2019s people\u2019s-spirit line',
    ], answer: 3, explain: 'Herder\u2019s volksgeist is the romantic claim that the nation\u2019s true spirit resides in the folk — songs, tales, dialect — which is why the Grimm brothers collected fairy tales and why language standardisation became a national project. The elle is the measurement example, Young Italy is Mazzini\u2019s league, and the Zollverein is the customs union.' },
    { q: 'The textile measure whose length differed from town to town — the lesson\u2019s example of the local-measure chaos that standardisation ended — is …', options: [
      'the elle — one length in Frankfurt, another elsewhere',
      'the tael, the Chinese silver unit',
      'the ell standardized by the Zollverein treaty',
      'the elle, an Ottoman tax register',
    ], answer: 0, explain: 'The elle is the cloth measure whose local variation — an elle bought in Frankfurt differed from an elle elsewhere — made the pre-national market chaotic. Folding measures and currencies to a standard made participants feel like one people, which is why the 1834 fold fed the 1871 union. The tael belongs to China\u2019s Boxer indemnity, a later lesson.' },
  ] },
]

/* ---- 9. exercises ---- */
/* solution figures                                                    */

/* S1 — the customs-union interval bars                                */
const wh8AS1 = (): string => {
  const b: string[] = []
  b.push(wh8ARect(20, 20, 700, 200, c8A.white, c8A.sep))
  b.push(wh8ATxt(370, 46, 'the customs-union interval bars: 19 and 37 years', 13, c8A.ink, 'middle', '700'))
  const scale = (y: number) => 60 + ((y - 1815) / 56) * 600
  b.push(wh8ARect(scale(1815), 70, scale(1834) - scale(1815), 34, c8A.panel, c8A.green, 2))
  b.push(wh8ATxt((scale(1815) + scale(1834)) / 2, 92, '19 years', 12, c8A.ink, 'middle', '700'))
  b.push(wh8ARect(scale(1834), 112, scale(1871) - scale(1834), 34, c8A.panel, c8A.teal, 2))
  b.push(wh8ATxt((scale(1834) + scale(1871)) / 2, 134, '37 years', 12, c8A.ink, 'middle', '700'))
  ;[1815, 1834, 1871].forEach((y) => b.push(wh8ATxt(scale(y), 175, String(y), 11.5, c8A.mid)))
  b.push(wh8ATxt(scale(1815), 62, 'Vienna', 11, c8A.green, 'start', '700'))
  b.push(wh8ATxt(scale(1834), 62, 'Zollverein', 11, c8A.teal, 'middle', '700'))
  b.push(wh8ATxt(scale(1871), 62, 'Empire', 11, c8A.teal, 'end', '700'))
  b.push(wh8ATxt(370, 195, '19 + 37 = 56 — the two unions sum to the frame', 11.5, c8A.amber))
  return wh8ASvg(740, 220, 'The customs-union interval bars: Vienna 1815 to Zollverein 1834 as a 19-year bar and Zollverein 1834 to empire 1871 as a 37-year bar, both to scale inside the 56-year frame', b)
}

/* S2 — the Frankfurt count board: the gallery share                   */
const wh8AS2 = (): string => {
  const b: string[] = []
  b.push(wh8ARect(20, 20, 700, 200, c8A.white, c8A.sep))
  b.push(wh8ATxt(370, 46, 'the Frankfurt count board: 831 to 0', 13, c8A.ink, 'middle', '700'))
  b.push(wh8ARect(60, 70, 380, 46, c8A.panel, c8A.green, 2))
  b.push(wh8ATxt(250, 98, '831 representatives on the floor', 12, c8A.ink, 'middle', '700'))
  b.push(wh8ARect(60, 126, 60, 30, c8A.white, c8A.amber, 2))
  b.push(wh8ATxt(220, 146, '0 women on the floor — the visitors\u2019 gallery only', 11.5, c8A.amber, 'start'))
  b.push(wh8ALine(140, 141, 200, 141, c8A.amber, 2, '4 4'))
  b.push(wh8ATxt(60, 185, 'the assembly that could draft a constitution but not command a crown', 11.5, c8A.tealInk, 'start'))
  return wh8ASvg(740, 220, 'The Frankfurt count board: a full bar for the 831 representatives of 18 May 1848 beside an empty bar for the zero women admitted to the floor, with the visitors gallery marked as the only seat women could hold', b)
}

/* S3 — the engines-timeline overlay: 1815 to 1871                     */
const wh8AS3 = (): string => {
  const b: string[] = []
  b.push(wh8ARect(20, 20, 700, 210, c8A.white, c8A.sep))
  b.push(wh8ATxt(370, 46, 'the engines-timeline overlay: the nation built before 1871', 13, c8A.ink, 'middle', '700'))
  const scale = (y: number) => 70 + ((y - 1815) / 56) * 580
  b.push(wh8ARect(scale(1815), 66, scale(1834) - scale(1815), 22, c8A.panel, c8A.green, 2))
  b.push(wh8ATxt((scale(1815) + scale(1834)) / 2, 81, 'market: 39 states, 30+ currencies', 11, c8A.tealInk, 'middle'))
  b.push(wh8ARect(scale(1834), 96, scale(1848) - scale(1834), 22, c8A.panel, c8A.teal, 2))
  b.push(wh8ATxt((scale(1834) + scale(1848)) / 2, 111, 'union runs; print and dialects fold', 11, c8A.tealInk, 'middle'))
  b.push(wh8ARect(scale(1848), 126, scale(1871) - scale(1848), 22, c8A.panel, c8A.orange, 2))
  b.push(wh8ATxt((scale(1848) + scale(1871)) / 2, 141, 'schools and standardisation scale up', 11, c8A.tealInk, 'middle'))
  ;[1815, 1834, 1848, 1871].forEach((y) => {
    b.push(wh8ADot(scale(y), 160, c8A.ink, 4))
    b.push(wh8ATxt(scale(y), 182, String(y), 11.5, c8A.mid))
  })
  b.push(wh8ATxt(370, 205, 'the engines\u2019 work preceded the proclamation the armies delivered', 11.5, c8A.amber))
  return wh8ASvg(740, 230, 'The engines-timeline overlay: three bands from Vienna 1815 through the Zollverein 1834 and Frankfurt 1848 to Versailles 1871 showing the market union, the print-and-dialect fold and the schooling scale-up all preceding the 1871 proclamation', b)
}

const exerciseBlocks: Block[] = [
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Price the frame: from the Vienna Congress of 1815 to the Versailles proclamation of 18 January 1871. Show the subtraction.', solution: [
        'Sol. One subtraction opens the lesson.',
        'Now, the frame: 1871 − 1815 = 56 years from Vienna\u2019s restoration order to the first proclamation of a German nation-empire.',
        'So, every date inside the lesson — 1834\u2019s customs union, 1848\u2019s assembly, 1832\u2019s Greek recognition — reads against this 56-year clock.',
        'Hence: the 56-year frame — Vienna to Versailles in one working lifetime.',
      ], answer: '1871 − 1815 = 56 years (Vienna 1815 to Versailles 18 January 1871)', figures: [] },
      { q: 'Price the Zollverein\u2019s patience: from Vienna 1815 to the customs union of 1834, and from the customs union to the empire of 1871. Show both gaps.', solution: [
        'Sol. Two subtractions date the economic road.',
        'Now, the wait: 1834 − 1815 = 19 years from Vienna to the customs union.',
        'Then, the run: 1871 − 1834 = 37 years from the customs union to the empire.',
        'So, the market unified 19 years after the restoration and ran 37 years ahead of the political union.',
        'Hence: 19 and 37 — and 19 + 37 = 56, the two unions summing exactly to the frame.',
      ], answer: '1834 − 1815 = 19 years (Vienna to the Zollverein); 1871 − 1834 = 37 years (Zollverein to the empire); 19 + 37 = 56', figures: [
        { caption: 'The customs-union interval bars: Vienna 1815 to Zollverein 1834 as a 19-year bar and Zollverein 1834 to empire 1871 as a 37-year bar, both drawn to scale inside the 56-year frame — 19 + 37 = 56.', svg: wh8AS1() },
      ] },
      { q: "Price Greece's struggle: from the 1821 uprising to recognition in 1832. Show the subtraction.", solution: [
        'Sol. One subtraction prices the first success.',
        'Now, the struggle: 1832 − 1821 = 11 years from the Greek uprising to recognition by the Treaty of Constantinople.',
        'So, eleven years of armed struggle and romantic support produced the age\u2019s first new nation.',
        'Hence: Greece\u2019s eleven years — the model 1848\u2019s parliamentarians could not repeat.',
      ], answer: '1832 − 1821 = 11 years (the Greek uprising to recognition)', figures: [] },
    ] },
    { level: 'L2', questions: [
      { q: 'Work the fold: the German states used over thirty currencies before the Zollverein and two after. Give the count before, the count after, and what the fold meant for trade.', solution: [
        'Sol. One fold, read as arithmetic.',
        'Now, before: over 30 currencies across the 39-state confederation — a merchant paid a money-changer at every border.',
        'Then, after: 2 currencies inside the customs union of 1834.',
        'So, the fold from 30-plus to 2 removed the border costs that made every journey a negotiation.',
        'Hence: 30-plus folded to 2 — the market\u2019s citizens began to feel like one people.',
      ], answer: 'over 30 currencies folded to 2 by the Zollverein of 1834', figures: [] },
      { q: 'Audit the Frankfurt assembly: 831 elected representatives convened on 18 May 1848. Compare that count with the number of women seated on the floor, and say what the comparison proves.', solution: [
        'Sol. Two counts, one comparison.',
        'Now, the floor: 831 elected representatives took their places in the Church of St Paul.',
        'Then, the exclusion: 0 women sat on the floor — women had almost no suffrage rights and stood in the visitors\u2019 gallery as observers.',
        'So, the comparison 831 to 0 proves the revolution\u2019s parliament was itself a parliament of the few.',
        'Hence: 831 on the floor, 0 in the seats — the democratic road carried its own exclusion.',
      ], answer: '831 representatives on the floor; 0 women on the floor (visitors\u2019 gallery only)', figures: [
        { caption: 'The Frankfurt count board: a full bar for the 831 representatives of 18 May 1848 beside an empty bar for the 0 women admitted to the floor — the visitors\u2019 gallery the only seat women could hold.', svg: wh8AS2() },
      ] },
      { q: 'Price Mazzini\u2019s prophecy: Young Italy founded in 1831, the Kingdom of Italy proclaimed in 1861. Show the gap and name what filled it.', solution: [
        'Sol. One subtraction and one reading.',
        'Now, the span: 1861 − 1831 = 30 years from the founding of Young Italy to the proclamation of the Kingdom of Italy.',
        'Then, the reading: the gap was filled not by Mazzini\u2019s democratic risings but by Cavour\u2019s diplomacy and Garibaldi\u2019s sword — the aristocratic engines of 8.2.',
        'So, the seed took thirty years to bear fruit, and the fruit was not the seed\u2019s plan.',
        'Hence: 30 years — the prophecy held, the method changed.',
      ], answer: '1861 − 1831 = 30 years (Young Italy to the Kingdom of Italy)', figures: [] },
    ] },
    { level: 'L3', questions: [
      { q: 'Run the union chain: Vienna 1815, Zollverein 1834, empire 1871. Show the two gaps and their sum.', solution: [
        'Sol. Two gaps and one sum close the chain.',
        'Now, the first gap: 1834 − 1815 = 19 years from Vienna to the customs union.',
        'Then, the second gap: 1871 − 1834 = 37 years from the customs union to the empire.',
        'Then, the sum: 19 + 37 = 56 — the two unions exactly fill the 56-year frame.',
        'So, the economic road ran unbroken from the restoration to the proclamation.',
        'Hence: 19 and 37, summing to 56 — the market\u2019s unity preceded and produced the state\u2019s.',
      ], answer: '1834 − 1815 = 19; 1871 − 1834 = 37; 19 + 37 = 56 years in all', figures: [] },
      { q: 'Price the idea\u2019s age at its failure: from the French Revolution of 1789 to the Frankfurt parliament of 1848. Show the subtraction and argue what the failure taught.', solution: [
        'Sol. One subtraction and one reading date the failure.',
        'Now, the age: 1848 − 1789 = 59 years from the Revolution to the Frankfurt assembly.',
        'Then, the reading: after 59 years of argument the democratic road still could not command a crown — Friedrich Wilhelm IV refused one.',
        'So, the failure taught the elites the aristocratic lesson: unification would come from above, through army and diplomacy.',
        'Hence: 59 years old and defeated — the idea survived, the method changed.',
      ], answer: '1848 − 1789 = 59 years (the French Revolution to Frankfurt); the failure taught the from-above method', figures: [] },
      { q: 'Read Greece against Frankfurt: 1821 to 1832 for Greece, 18 May 1848 to dissolution for Frankfurt. Why did the eleven-year struggle succeed where the assembly failed?', solution: [
        'Sol. Two spans and one contrast.',
        'Now, Greece: 1832 − 1821 = 11 years of armed struggle ending in recognition by the Treaty of Constantinople.',
        'Then, Frankfurt: 831 representatives, a constitution drafted, a crown offered on 18 May 1848 — and refused; the assembly dissolved ungoverning.',
        'So, Greece won against a stack of subjects with struggle plus romantic support; Frankfurt asked a monarch for legitimacy and was denied it.',
        'Hence: struggle and recognition beat petition and refusal — the 11-year model the armies of 8.2 will apply.',
      ], answer: 'Greece: 1832 − 1821 = 11 years to recognition; Frankfurt: the crown refused — struggle beat petition', figures: [] },
    ] },
    { level: 'L4', questions: [
      { q: 'Run the counterfactual: suppose the Zollverein never formed. Using the pinned counts — 39 states, 30-plus currencies, the 19 and 37-year intervals — argue what happens to unification.', solution: [
        'Sol. One assumption, three pins, one argument.',
        'Now, without the customs union, the 39 states keep their 30-plus currencies and their border tolls — the market stays fragmented.',
        'Then, the railways knit nothing: the economic interests that pulled toward unity for 37 years (1871 − 1834) never accumulate.',
        'Then, the timing: unification loses the 19-year head start (1834 − 1815) and the material ground Bismarck\u2019s wars later stood on.',
        'So, remove the Zollverein and the empire of 1871 waits on a generation of economic building the wars cannot substitute.',
        'Hence: the fold from 30-plus to 2 was the road\u2019s foundation — the state followed the market.',
      ], answer: '39 states keep 30-plus currencies; the 37-year economic ground (1871 − 1834) and the 19-year head start (1834 − 1815) both vanish — unification stalls', figures: [] },
      { q: 'Argue the exclusion: using the counts 831 to 0 (Frankfurt\u2019s floor) and the named cases — Ottoman provinces, Ireland, Poland — show that nationalism empowered majorities without inventing minority rights.', solution: [
        'Sol. Two counts and three cases, one conclusion.',
        'Now, the internal count: 831 representatives, 0 women on the floor — the nation\u2019s own parliament excluded half of the nation.',
        'Then, the external cases: the Ottoman empire\u2019s Christian provinces, Ireland inside the union, Poland partitioned — nationalism\u2019s rise made each of them a problem.',
        'So, the nation-state defined who belonged, and every definition left people outside — rights followed membership, not personhood.',
        'Hence: 831 to 0 inside, three partitioned or ruled peoples outside — the honest ledger of the nation\u2019s engines.',
      ], answer: '831 to 0 on Frankfurt\u2019s floor; the Ottoman provinces, Ireland and Poland named as the excluded — majorities empowered, minorities problematised', figures: [] },
    ] },
    { level: 'L5', questions: [
      { q: 'Assemble the readiness argument: the 19-year wait (1815 to 1834), the 37-year run (1834 to 1871), the engines of print, schools and language. Show the intervals and argue why the market\u2019s unity preceded the state\u2019s.', solution: [
        'Sol. Three intervals and three engines, one assembly.',
        'Now, the economic frame: 1834 − 1815 = 19 years from Vienna to the fold of 30-plus currencies to 2, and 1871 − 1834 = 37 years of union-running.',
        'Then, the cultural engines: print carried the same words to dispersed readers; schools later taught the same curriculum; language standardisation folded the elle\u2019s chaos into one measure.',
        'Then, the order of events: the market unified in 1834, the parliament failed in 1848, the empire came in 1871 — economic unity first, political unity last.',
        'So, readiness is cumulative: 19 years of waiting, 37 years of running, three engines turning the whole time.',
        'Hence: 19 + 37 = 56 — the market\u2019s unity preceded and produced the state\u2019s, and the engines kept the wheels turning.',
      ], answer: '1834 − 1815 = 19 and 1871 − 1834 = 37 (sum 56); print, schools and language ran throughout — the market unified first', figures: [
        { caption: 'The engines-timeline overlay: three bands from Vienna 1815 through the Zollverein 1834 and Frankfurt 1848 to Versailles 1871 — the market union, the print-and-dialect fold and the schooling scale-up all precede the 1871 proclamation.', svg: wh8AS3() },
      ] },
      { q: 'Build the 8.2 bridge: from Frankfurt\u2019s failure (1848) to Versailles\u2019 proclamation (18 January 1871) is one span. Show it, and name the method the failure taught.', solution: [
        'Sol. One subtraction and one method carry the bridge.',
        'Now, the span: 1871 − 1848 = 23 years from the parliament\u2019s refusal to the empire\u2019s proclamation.',
        'Then, the method: from above — monarchy, army and diplomacy, applied first in Italy (1859 to 1861) and completed in Germany (1864 to 1871).',
        'So, the 23 years are the aristocratic answer to the democratic question: what 831 representatives could not extract, armies extracted.',
        'Hence: 23 years — Frankfurt\u2019s failure is the instruction sheet 8.2\u2019s unifications follow.',
      ], answer: '1871 − 1848 = 23 years (Frankfurt\u2019s refusal to Versailles\u2019 proclamation); the method: unification from above', figures: [] },
    ] },
    { level: 'L6', questions: [
      { q: 'Run the honest-ledger test on the nation\u2019s engines: print, schools, language each empowered majorities. Using three pins — the 831-to-0 floor, the Ottoman provinces and Ireland, Poland — argue whether the engines could ever have produced inclusion.', solution: [
        'Sol. Three pins, one honest test.',
        'Now, the internal pin: Frankfurt\u2019s floor counted 831 representatives to 0 women — the engines\u2019 own generation practiced exclusion.',
        'Then, the external pins: the Ottoman empire\u2019s Christian provinces, Ireland and Poland — the places nationalism\u2019s rise converted into problems.',
        'Then, the mechanism: the engines bind a community by defining it — a language, a story, a school — and every definition has edges.',
        'So, the engines COULD have widened the circle (literacy, standard measures, shared schools) but their logic rewards the majority\u2019s definition.',
        'Hence: the honest ledger — the engines built citizens, not rights; inclusion required later struggles the engines did not design.',
      ], answer: '831 to 0 on the floor; Ottoman provinces, Ireland and Poland outside — the engines built the nation\u2019s membership, not universal rights', figures: [] },
      { q: 'Close the chapter\u2019s theory: Sorrieu\u2019s 1848 utopia, Frankfurt\u2019s 831, Vienna\u2019s 39 states, the Zollverein\u2019s 2 currencies. Which pin best explains why 1871\u2019s nation came from above, and what does that choice cost the theory?', solution: [
        'Sol. Four pins, one choice, one cost.',
        'Now, the utopia: Sorrieu\u2019s prints drew nations marching as equals — the aspiration of 1848.',
        'Then, the failure: Frankfurt\u2019s 831 could not command a crown; Vienna\u2019s 39 states had no currency to call common until the fold to 2 in 1834.',
        'Then, the choice: the effective engine was the Zollverein\u2019s economic unity plus the aristocratic method — monarchy and army, not the parliament.',
        'So, the theory\u2019s cost: the nation-state arrived as an emperor\u2019s gift in 1871, not a citizens\u2019 contract — the exclusion tension of the ledger rides with it into 8.2.',
        'Hence: the 2-currency fold is the best explanation — the market built the nation, and the crown collected it.',
      ], answer: 'the Zollverein\u2019s fold to 2 currencies plus the aristocratic method explains 1871\u2019s from-above nation; the cost: an emperor\u2019s gift, not a citizens\u2019 contract', figures: [] },
    ] },
  ] },
]

/* ---- 10. the lesson export ---- */
export const lessonWh801: Lesson = {
  id: 'wh-nation-state-and-its-engines',
  number: '8.1',
  title: 'The Nation-State and Its Engines',
  concepts: [
    'the 56-year frame from Vienna',
    'the Vienna settlement of 1815',
    'the Zollverein\u2019s currency fold',
    'the Frankfurt parliament of 1848',
    'Sorrieu\u2019s 1848 utopia',
    "Greece's eleven-year struggle",
    'the three engines: print, schools, language',
    'the volksgeist and the Romantic imagination',
  ],
  objectives: [
    'Recompute the frame: 1871 − 1815 = 56 (Vienna to Versailles) and hold every date against it',
    'Recompute the Zollverein\u2019s intervals: 1834 − 1815 = 19 (Vienna to the customs union), 1871 − 1834 = 37 (union to empire), 19 + 37 = 56, and the fold from 30-plus currencies to 2',
    'Recompute the Frankfurt arithmetic: 18 May 1848, 831 elected representatives, 0 women on the floor, the crown offered to Friedrich Wilhelm IV and refused',
    "Recompute Greece's span: 1832 − 1821 = 11 from uprising to recognition, and Mazzini's 1861 − 1831 = 30 from Young Italy to the Kingdom",
    'Name the three engines with their evidence: print (papers and caricatures), schools (the curriculum citizen), language (the elle chaos standardised), with Herder\u2019s volksgeist and the Grimms as the cultural proof',
    'Hold the honest ledger: 831 to 0 on the floor, and the Ottoman provinces, Ireland and Poland as the people the nation\u2019s engines counted out',
  ],
  prerequisites: ['wh-industrial-military-engine'],
  sources: ['wh-web-nationstate', 'wh-ncert-canon', 'wh-survey-ground'],
  blocks: [
    ...openingBlocks,
    ...viennaBlocks,
    ...frankfurtBlocks,
    ...enginesBlocks,
    ...ledgerBlocks,
    ...termsBlocks,
    ...formulaBlocks,
    ...quizBlocks,
    ...exerciseBlocks,
  ],
}
