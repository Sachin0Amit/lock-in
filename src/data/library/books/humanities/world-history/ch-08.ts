import type { Chapter, Lesson, Block } from '../../../types'

/**
 * World History — chapter 8 "Nationalism and Imperialism" — COMPLETE (4 of 4).
 *
 * OPENED AND CLOSED by HSS RUN 13 (2026-12-11/12, the 22:35 IST fire /
 * 01:05 +08 of 2026-12-12), whole chapter in one run: the verify-first
 * ground banked first (SOURCE_LOG hss-wh-web-ground-ch08 — three real NCERT
 * books live-downloaded: class X ch.1 jess301, ch.2 jess302, class XI Theme 7
 * kehs107; the Britannica Berlin Conference + Scramble census; the AP Unit 6
 * topics 6.1-6.5 register; the Raj/Boxer/Brahmo/Meiji/Ujiji/Suez census),
 * pin_check_wh8.py 73/73 ALL GREEN before any prose; the four seats — wh801
 * 'The Nation-State and Its Engines' (quiz [3,0,1,3,0]), wh802 'Unifications:
 * Italy and Germany' (quiz [1,2,0,1,2]), wh803 'The Scramble and the Age of
 * Imperialism' (quiz [0,3,3,1,0]) and wh804 'The Colonised World Responds'
 * (quiz [2,1,0,0,1]) — the wave, the solo relaunches and the fast-tier
 * retries died empty for seats 1/2/3 (the degraded-gateway law), wh804 landed
 * agent-written first-try and wh801/wh802/wh803 were ORCHESTRATOR-WRITTEN
 * (the sanctioned last resort, the RUN 12 precedent); the seat harness
 * v-wh80.ts rode 223/223 ALL GREEN on the four parts; all four authored
 * DIRECTLY on the DLD slate census (the 2284c81f directive) — the assembly's
 * migration pass rides defensive.
 *
 * PROVENANCE: ground = the RUN 13 reference-scan-first pass (v9.2 amendment
 * 9): the real books (NCERT India and the Contemporary World II chs 1-2;
 * NCERT Themes in World History Theme 7), the Britannica Berlin Conference /
 * Scramble / Adwa records, the EBSCO Congo Free State register and the
 * live-web census — every URL in docs/project/SOURCE_LOG.md under the
 * hss-wh-web-ground-ch08 block. Every ARITHMETIC fact is brute-force pinned
 * in scripts/pin_check_wh8.py (73/73 ALL GREEN before prose) and re-checked
 * by the v-wh80 harness on the parts. STUDY-NEVER-REPRODUCE absolute: every
 * roster, figure, quiz item and exercise below is OUR OWN.
 */
/* ================================================================== */
/* lesson 8.1 — from docs/research/wh-ch08-wip/part-wh801.ts            */
/* ================================================================== /* part-wh801 — seat 8.1 'The Nation-State and Its Engines' (HSS RUN 13, task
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

/* ================================================================== */
/* lesson 8.2 — from docs/research/wh-ch08-wip/part-wh802.ts            */
/* ================================================================== /* part-wh802 — seat 8.2 'Unifications: Italy and Germany' (HSS RUN 13, task 13-2F).
 * Staged saves: helpers + the nine figure functions first, then opening + body
 * sections, then terms + formula + quiz, then exercises + the lesson export.
 * Palette: the DLD slate, the 11 hexes only, no warm palette anywhere. Every
 * pinned number recomputes in prose: 1871 − 1861 = 10, 1859 − 1831 = 28,
 * 1861 − 1859 = 2, 1870 − 1861 = 9, 1866 − 1864 = 2, 1870 − 1866 = 4,
 * 1871 − 1864 = 7 (2 + 4 = 6), 1834 to 1871 = 37, 1885 − 1871 = 14, 1884 − 1871 = 13. */

const c8B = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const f8B = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const wh8BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const wh8BTxt = (x: number, y: number, s: string, size = 13, color = c8B.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f8B}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const wh8BLine = (x1: number, y1: number, x2: number, y2: number, color = c8B.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const wh8BRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.6): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const wh8BBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const wh8BDot = (x: number, y: number, color = c8B.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const wh8BPoly = (pts: string, fill: string, stroke: string, sw = 1.6, dash = ''): string =>
  `<polygon points="${pts}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const wh8BArrow = (x1: number, y1: number, x2: number, y2: number, color = c8B.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
/* amendment 16 badge: light disc, colour on the RING, dark ink number, radius >= 13 */
const wh8BBadge = (x: number, y: number, n: number | string, ring: string, r = 13): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c8B.white}" stroke="${ring}" stroke-width="2.5"/>` +
  wh8BTxt(x, y + 4.5, String(n), 12.5, c8B.ink, 'middle', '700')

/* wh8B figure functions */

/* F1 — the ten-year double proclamation: Italy 1861 vs Germany 18 January 1871 */
const wh8BF1 = (): string => {
  const b: string[] = []
  b.push(wh8BBox(140, 14, 460, 44, c8B.panel, c8B.ink))
  b.push(wh8BTxt(370, 42, 'The ten-year double proclamation: 1861 and 1871', 13, c8B.ink))
  b.push(wh8BLine(80, 330, 620, 330, c8B.ink, 2.5))
  for (const yr of [1855, 1860, 1865, 1870, 1875]) {
    const px = 80 + (yr - 1855) * 27
    b.push(wh8BLine(px, 326, px, 334, c8B.ink, 1.4))
    b.push(wh8BTxt(px, 346, String(yr), 12, c8B.mid))
  }
  b.push(wh8BLine(242, 150, 242, 132, c8B.tealInk, 1.4, '4 4'))
  b.push(wh8BRect(222, 150, 40, 180, c8B.teal, c8B.tealInk))
  b.push(wh8BTxt(242, 172, '1861', 12.5, c8B.white, 'middle', '700'))
  b.push(wh8BLine(512, 150, 512, 132, c8B.amber, 1.4, '4 4'))
  b.push(wh8BRect(492, 150, 40, 180, c8B.amber, c8B.ink))
  b.push(wh8BTxt(512, 172, '1871', 12.5, c8B.white, 'middle', '700'))
  b.push(wh8BArrow(246, 132, 508, 132, c8B.ink, 2.5))
  b.push(wh8BTxt(377, 120, '1871 − 1861 = 10 years', 12.5, c8B.ink, 'middle', '700'))
  b.push(wh8BTxt(242, 368, 'Kingdom of Italy', 12, c8B.ink, 'middle', '700'))
  b.push(wh8BTxt(242, 386, 'proclaimed 1861', 11, c8B.mid))
  b.push(wh8BTxt(512, 368, 'German Empire', 12, c8B.ink, 'middle', '700'))
  b.push(wh8BTxt(512, 386, '18 January 1871', 11, c8B.mid))
  b.push(wh8BBox(110, 400, 520, 30, c8B.panel2, c8B.sep))
  b.push(wh8BTxt(370, 420, 'both carried by war under an aristocracy\u2019s flag, not a democrat\u2019s', 11.5, c8B.ink))
  return wh8BSvg(740, 440, 'The ten-year double proclamation drawn as twin bars to scale: the Kingdom of Italy proclaimed in 1861 and the German Empire proclaimed on 18 January 1871, with the arrow between reading 1871 − 1861 = 10 years', b)
}

/* F2 — Italy's three tracks: 1831 idea, 1859 diplomacy, 1860 sword, 1861 proclamation */
const wh8BF2 = (): string => {
  const b: string[] = []
  b.push(wh8BBox(140, 14, 460, 44, c8B.panel, c8B.ink))
  b.push(wh8BTxt(370, 42, "Italy's three tracks: 1831, 1859, 1860, 1861", 13, c8B.ink))
  b.push(wh8BLine(80, 310, 600, 310, c8B.ink, 2.5))
  for (const yr of [1825, 1835, 1845]) {
    const px = 80 + (yr - 1825) * 16
    b.push(wh8BLine(px, 306, px, 314, c8B.ink, 1.4))
    b.push(wh8BTxt(px, 330, String(yr), 12, c8B.mid))
  }
  b.push(wh8BLine(100, 130, 570, 130, c8B.teal, 2))
  b.push(wh8BTxt(100, 120, 'the idea track', 11.5, c8B.teal, 'start', '700'))
  b.push(wh8BLine(100, 190, 570, 190, c8B.green, 2))
  b.push(wh8BTxt(100, 180, 'the diplomacy track', 11.5, c8B.green, 'start', '700'))
  b.push(wh8BLine(100, 250, 570, 250, c8B.red, 2))
  b.push(wh8BTxt(100, 240, 'the sword track', 11.5, c8B.red, 'start', '700'))
  b.push(wh8BDot(176, 130, c8B.teal, 6))
  b.push(wh8BBadge(176, 104, '1', c8B.teal))
  b.push(wh8BTxt(176, 86, 'Young Italy, 1831', 12, c8B.tealInk, 'middle', '700'))
  b.push(wh8BDot(524, 190, c8B.green, 6))
  b.push(wh8BBadge(524, 164, '2', c8B.green))
  b.push(wh8BTxt(548, 144, 'the alliance defeats Austria, 1859', 11.5, c8B.ink, 'end', '700'))
  b.push(wh8BDot(540, 250, c8B.red, 6))
  b.push(wh8BBadge(540, 224, '3', c8B.red))
  b.push(wh8BTxt(532, 268, 'the Thousand land, 1860', 11.5, c8B.ink, 'end', '700'))
  b.push(wh8BLine(556, 130, 556, 250, c8B.ink, 3))
  b.push(wh8BBadge(556, 104, '4', c8B.ink))
  b.push(wh8BTxt(556, 88, 'the Kingdom, 1861', 12, c8B.ink, 'middle', '700'))
  b.push(wh8BTxt(556, 268, '1861', 11, c8B.ink, 'middle', '700'))
  b.push(wh8BBox(70, 352, 600, 56, c8B.panel, c8B.sep))
  b.push(wh8BTxt(370, 372, '1859 − 1831 = 28 years from the seed to the victory · 1861 − 1859 = 2', 11.5, c8B.ink))
  b.push(wh8BTxt(370, 392, '1860 lands between: 1860 − 1859 = 1 and 1861 − 1860 = 1 · the sword fills the gap', 11.5, c8B.tealInk))
  return wh8BSvg(740, 420, 'Italy\u2019s three tracks on one axis: Young Italy founded 1831 on the idea lane, the French alliance defeating Austria 1859 on the diplomacy lane, the Thousand landing 1860 on the sword lane, the Kingdom proclaimed 1861 as the band that gathers all three, with 1859 − 1831 = 28 and 1861 − 1859 = 2 recomputed beneath', b)
}

/* F3 — Bismarck's seven-year ladder: Denmark 1864, Austria 1866, France 1870 to 1871, Versailles 1871 */
const wh8BF3 = (): string => {
  const b: string[] = []
  b.push(wh8BBox(140, 14, 460, 44, c8B.panel, c8B.ink))
  b.push(wh8BTxt(370, 42, "Bismarck's seven-year ladder: 1864, 1866, 1870 to 1871", 13, c8B.ink))
  b.push(wh8BRect(110, 250, 130, 60, c8B.teal, c8B.tealInk))
  b.push(wh8BTxt(175, 276, 'Denmark', 12.5, c8B.white, 'middle', '700'))
  b.push(wh8BTxt(175, 294, '1864', 12, c8B.white))
  b.push(wh8BRect(240, 190, 130, 120, c8B.green, c8B.ink))
  b.push(wh8BTxt(305, 216, 'Austria', 12.5, c8B.white, 'middle', '700'))
  b.push(wh8BTxt(305, 234, '1866', 12, c8B.white))
  b.push(wh8BRect(370, 130, 130, 180, c8B.orange, c8B.ink))
  b.push(wh8BTxt(435, 156, 'France', 12.5, c8B.white, 'middle', '700'))
  b.push(wh8BTxt(435, 174, '1870 to 1871', 12, c8B.white))
  b.push(wh8BRect(500, 80, 76, 230, c8B.amber, c8B.ink))
  b.push(wh8BTxt(538, 100, 'Versailles', 11.5, c8B.white, 'middle', '700'))
  b.push(wh8BTxt(538, 116, '18 January', 11, c8B.white))
  b.push(wh8BTxt(538, 132, '1871', 12.5, c8B.white, 'middle', '700'))
  b.push(wh8BArrow(236, 246, 236, 196, c8B.ink, 2))
  b.push(wh8BTxt(236, 178, '1866 − 1864 = 2', 11.5, c8B.ink, 'middle', '700'))
  b.push(wh8BArrow(366, 186, 366, 136, c8B.ink, 2))
  b.push(wh8BTxt(366, 118, '1870 − 1866 = 4', 11.5, c8B.ink, 'middle', '700'))
  b.push(wh8BArrow(494, 126, 494, 86, c8B.ink, 2))
  b.push(wh8BLine(90, 310, 650, 310, c8B.ink, 2.5))
  b.push(wh8BLine(175, 340, 538, 340, c8B.ink, 2))
  b.push(wh8BDot(175, 340, c8B.ink, 4))
  b.push(wh8BDot(538, 340, c8B.amber, 4))
  b.push(wh8BTxt(356, 358, '1871 − 1864 = 7 years', 12.5, c8B.ink, 'middle', '700'))
  b.push(wh8BTxt(356, 376, '2 + 4 = 6 war-year steps inside the seven-year span', 11.5, c8B.tealInk))
  b.push(wh8BBox(110, 392, 520, 36, c8B.panel, c8B.sep))
  b.push(wh8BTxt(370, 414, 'each rung is a war; the summit is the Hall of Mirrors proclamation', 11.5, c8B.ink))
  return wh8BSvg(740, 440, 'Bismarck\u2019s seven-year ladder drawn as ascending steps: the war with Denmark in 1864, with Austria in 1866 (1866 − 1864 = 2), with France in 1870 to 1871 (1870 − 1866 = 4), crowned by the proclamation tower at Versailles on 18 January 1871, with the span line reading 1871 − 1864 = 7 years and 2 + 4 = 6 war-year steps inside', b)
}

/* F4 — the Versailles clock: the morning of 18 January 1871, Hall of Mirrors, Werner's canvas */
const wh8BF4 = (): string => {
  const b: string[] = []
  b.push(wh8BBox(140, 14, 460, 44, c8B.panel, c8B.ink))
  b.push(wh8BTxt(370, 42, 'The Versailles clock: the Hall of Mirrors, 18 January 1871', 13, c8B.ink))
  b.push(`<circle cx="150" cy="150" r="44" fill="${c8B.white}" stroke="${c8B.ink}" stroke-width="2.5"/>`)
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6
    b.push(wh8BLine(150 + 36 * Math.cos(a), 150 + 36 * Math.sin(a), 150 + 41 * Math.cos(a), 150 + 41 * Math.sin(a), c8B.sep, 1.4))
  }
  b.push(wh8BLine(150, 150, 150, 118, c8B.ink, 2.5))
  b.push(wh8BLine(150, 150, 128, 136, c8B.ink, 2.5))
  b.push(wh8BDot(150, 150, c8B.ink, 3))
  b.push(wh8BLine(70, 100, 82, 94, c8B.sep, 1.2))
  b.push(wh8BLine(84, 88, 96, 84, c8B.sep, 1.2))
  b.push(wh8BLine(206, 92, 218, 98, c8B.sep, 1.2))
  b.push(wh8BLine(220, 106, 232, 110, c8B.sep, 1.2))
  b.push(wh8BTxt(150, 214, 'bitterly cold', 11.5, c8B.mid))
  b.push(wh8BTxt(150, 232, 'the morning of 18 January 1871', 12, c8B.ink, 'middle', '700'))
  for (let i = 0; i < 5; i++) {
    const x0 = 260 + i * 88
    b.push(wh8BRect(x0, 96, 72, 134, c8B.white, c8B.teal, 1.6))
    b.push(`<circle cx="${x0 + 36}" cy="96" r="36" fill="${c8B.white}" stroke="${c8B.teal}" stroke-width="1.6"/>`)
    b.push(wh8BLine(x0 + 12, 216, x0 + 60, 110, c8B.sep, 1.2))
  }
  b.push(wh8BLine(240, 244, 700, 244, c8B.ink, 2.5))
  b.push(wh8BDot(420, 196, c8B.ink, 7))
  b.push(wh8BRect(412, 204, 16, 34, c8B.ink))
  b.push(wh8BDot(450, 190, c8B.ink, 8))
  b.push(wh8BRect(440, 199, 20, 40, c8B.ink))
  b.push(wh8BDot(480, 196, c8B.ink, 7))
  b.push(wh8BRect(472, 204, 16, 34, c8B.ink))
  b.push(wh8BTxt(450, 266, 'the princes, the army, the Prussian ministers assembled', 11.5, c8B.ink))
  b.push(wh8BBox(70, 300, 430, 84, c8B.panel, c8B.sep))
  b.push(wh8BTxt(290, 324, 'a German empire proclaimed on French soil', 12, c8B.ink, 'middle', '700'))
  b.push(wh8BTxt(290, 344, '1871 − 1861 = 10 years after Italy\u2019s Kingdom', 11.5, c8B.ink))
  b.push(wh8BTxt(290, 364, 'the dominance of Prussian state power, sealed in the mirrors', 11.5, c8B.tealInk))
  b.push(wh8BBox(560, 300, 120, 120, c8B.panel, c8B.ink, 2))
  b.push(wh8BRect(572, 312, 96, 96, c8B.white, c8B.sep, 1.2))
  b.push(wh8BRect(588, 330, 28, 40, c8B.white, c8B.sep, 1.2))
  b.push(wh8BRect(624, 330, 28, 40, c8B.white, c8B.sep, 1.2))
  b.push(wh8BLine(580, 400, 660, 400, c8B.sep, 1.2))
  b.push(wh8BDot(602, 384, c8B.ink, 3))
  b.push(wh8BDot(620, 382, c8B.ink, 3))
  b.push(wh8BDot(638, 384, c8B.ink, 3))
  b.push(wh8BTxt(620, 436, 'Werner\u2019s canvas: 2.7 m × 2.7 m', 11.5, c8B.ink, 'middle', '700'))
  b.push(wh8BTxt(620, 454, 'presented 1885 · 1885 − 1871 = 14', 11.5, c8B.ink))
  return wh8BSvg(740, 470, 'The Versailles clock: the bitterly cold morning of 18 January 1871 in the Hall of Mirrors, the mirror arches behind the assembly of princes, army and Prussian ministers, with Werner\u2019s canvas of 2.7 m × 2.7 m presented in 1885, 1885 − 1871 = 14 years after the morning it paints', b)
}

/* F5 — the two roads panel: Italy idea→diplomacy→sword→proclamation→Rome vs Germany union→army→empire */
const wh8BF5 = (): string => {
  const b: string[] = []
  b.push(wh8BBox(140, 14, 460, 44, c8B.panel, c8B.ink))
  b.push(wh8BTxt(370, 42, 'The two roads panel: Italy\u2019s road and Germany\u2019s road', 13, c8B.ink))
  b.push(wh8BLine(100, 150, 480, 150, c8B.teal, 3))
  b.push(wh8BLine(480, 150, 620, 150, c8B.teal, 2.5, '6 5'))
  b.push(wh8BDot(120, 150, c8B.teal, 6))
  b.push(wh8BDot(240, 150, c8B.green, 6))
  b.push(wh8BDot(360, 150, c8B.red, 6))
  b.push(wh8BDot(480, 150, c8B.ink, 6))
  b.push(`<circle cx="620" cy="150" r="12" fill="none" stroke="${c8B.red}" stroke-width="1.6" stroke-dasharray="4 3"/>`)
  b.push(wh8BDot(620, 150, c8B.ink, 5))
  b.push(wh8BBadge(120, 116, '1', c8B.teal))
  b.push(wh8BTxt(120, 76, 'the idea:', 11, c8B.teal, 'middle', '700'))
  b.push(wh8BTxt(120, 92, 'Young Italy, 1831', 12, c8B.ink, 'middle', '700'))
  b.push(wh8BBadge(240, 182, '2', c8B.green))
  b.push(wh8BTxt(240, 214, 'Austria defeated, 1859', 12, c8B.ink, 'middle', '700'))
  b.push(wh8BTxt(240, 230, 'the diplomacy', 11, c8B.mid))
  b.push(wh8BBadge(360, 116, '3', c8B.red))
  b.push(wh8BTxt(360, 76, 'the sword:', 11, c8B.red, 'middle', '700'))
  b.push(wh8BTxt(360, 92, 'the Thousand land, 1860', 12, c8B.ink, 'middle', '700'))
  b.push(wh8BBadge(480, 182, '4', c8B.ink))
  b.push(wh8BTxt(480, 214, 'the Kingdom, 1861', 12, c8B.ink, 'middle', '700'))
  b.push(wh8BTxt(480, 230, 'the proclamation', 11, c8B.mid))
  b.push(wh8BTxt(620, 76, 'the capital, 9 years on:', 11, c8B.amber, 'middle', '700'))
  b.push(wh8BTxt(620, 92, 'Rome, 1870', 12, c8B.ink, 'middle', '700'))
  b.push(wh8BTxt(550, 170, '1870 − 1861 = 9', 12, c8B.amber, 'middle', '700'))
  b.push(wh8BLine(100, 340, 400, 340, c8B.green, 3))
  b.push(wh8BDot(120, 340, c8B.green, 6))
  b.push(wh8BDot(240, 340, c8B.green, 6))
  b.push(wh8BDot(400, 340, c8B.amber, 6))
  b.push(wh8BBadge(120, 306, '5', c8B.green))
  b.push(wh8BTxt(120, 266, 'the customs union first:', 11, c8B.green, 'middle', '700'))
  b.push(wh8BTxt(120, 282, 'Zollverein, 1834', 12, c8B.ink, 'middle', '700'))
  b.push(wh8BBadge(240, 372, '6', c8B.ink))
  b.push(wh8BTxt(240, 406, 'three wars, 1864 to 1871', 12, c8B.ink, 'middle', '700'))
  b.push(wh8BTxt(240, 422, 'the army second', 11, c8B.mid))
  b.push(wh8BBadge(400, 306, '7', c8B.amber))
  b.push(wh8BTxt(400, 266, 'the empire third:', 11, c8B.amber, 'middle', '700'))
  b.push(wh8BTxt(400, 282, 'Versailles, 18 January 1871', 12, c8B.ink, 'middle', '700'))
  b.push(wh8BTxt(370, 452, 'both roads end in a king-emperor: unification from above, not from below', 12, c8B.ink, 'middle', '700'))
  return wh8BSvg(740, 470, 'The two roads panel: Italy\u2019s road runs idea (Young Italy, 1831), diplomacy (Austria defeated, 1859), sword (the Thousand land, 1860), proclamation (the Kingdom, 1861), then a dashed nine-year stretch to Rome 1870 reading 1870 − 1861 = 9; Germany\u2019s road runs customs union first (Zollverein, 1834), army second (three wars, 1864 to 1871), empire third (Versailles, 18 January 1871)', b)
}

/* F6 — the exclusion panel: kleindeutsch Germany without Austria; Italy without Rome until 1870 */
const wh8BF6 = (): string => {
  const b: string[] = []
  b.push(wh8BBox(140, 14, 460, 44, c8B.panel, c8B.ink))
  b.push(wh8BTxt(370, 42, 'The exclusion panel: who was not unified', 13, c8B.ink))
  b.push(wh8BBox(60, 70, 300, 290, c8B.panel2, c8B.sep))
  b.push(wh8BTxt(210, 96, 'Germany, kleindeutsch', 12.5, c8B.ink, 'middle', '700'))
  b.push(wh8BTxt(210, 118, 'unity without Austria', 11, c8B.mid))
  b.push(wh8BPoly('120,140 300,140 312,232 244,318 130,300 106,214', c8B.white, c8B.ink, 2))
  b.push(wh8BTxt(200, 210, 'Prussia leads', 11.5, c8B.ink, 'middle', '700'))
  b.push(wh8BTxt(200, 228, 'the empire, 1871', 11, c8B.mid))
  b.push(wh8BPoly('286,254 342,264 352,304 300,336 270,300', c8B.white, c8B.red, 2, '6 4'))
  b.push(wh8BTxt(306, 352, 'Austria excluded', 11.5, c8B.red, 'middle', '700'))
  b.push(wh8BBox(380, 70, 300, 290, c8B.panel2, c8B.sep))
  b.push(wh8BTxt(530, 96, 'Italy, 1861 to 1870', 12.5, c8B.ink, 'middle', '700'))
  b.push(wh8BTxt(530, 118, '1861: the Kingdom without its capital', 11, c8B.mid))
  b.push(wh8BPoly('430,130 480,120 520,150 505,185 545,220 580,260 555,300 510,295 472,248 438,195 418,160', c8B.white, c8B.ink, 2))
  b.push(wh8BTxt(470, 165, 'Sardinia-Piedmont', 11.5, c8B.ink, 'middle', '700'))
  b.push(wh8BTxt(470, 183, 'leads the road', 11, c8B.mid))
  b.push(`<circle cx="482" cy="262" r="15" fill="none" stroke="${c8B.red}" stroke-width="1.6" stroke-dasharray="4 3"/>`)
  b.push(wh8BDot(482, 262, c8B.red, 4))
  b.push(wh8BTxt(482, 318, 'Rome out until 1870', 11.5, c8B.red, 'middle', '700'))
  b.push(wh8BTxt(482, 336, 'the 9-year gap closes in 1870', 11, c8B.mid))
  b.push(wh8BBox(90, 374, 560, 48, c8B.panel, c8B.sep))
  b.push(wh8BTxt(370, 394, 'both roads left someone out', 12, c8B.ink, 'middle', '700'))
  b.push(wh8BTxt(370, 412, 'Germany without Austria · Italy without Rome until 1870', 11.5, c8B.tealInk))
  return wh8BSvg(740, 430, 'The exclusion panel: the German empire of 1871 drawn kleindeutsch with Austria outside the border, dashed and excluded after the war of 1866, and Italy drawn from 1861 to 1870 with Rome marked outside the Kingdom until 1870, the 9-year gap that closes in 1870', b)
}

/* S1 — the Italian interval bars: 1859/1860/1861 with the 2-year and 1-year gaps */
const wh8BS1 = (): string => {
  const b: string[] = []
  b.push(wh8BBox(140, 14, 460, 44, c8B.panel, c8B.ink))
  b.push(wh8BTxt(370, 42, 'The Italian interval bars: 1859, 1860, 1861', 13, c8B.ink))
  b.push(wh8BLine(150, 90, 150, 280, c8B.sep, 1.2, '4 4'))
  b.push(wh8BLine(300, 90, 300, 280, c8B.sep, 1.2, '4 4'))
  b.push(wh8BLine(450, 150, 450, 280, c8B.sep, 1.2, '4 4'))
  b.push(wh8BRect(150, 90, 150, 34, c8B.teal, c8B.tealInk))
  b.push(wh8BTxt(225, 111, '1 year', 12.5, c8B.white, 'middle', '700'))
  b.push(wh8BTxt(140, 111, '1860 − 1859', 12, c8B.ink, 'end', '700'))
  b.push(wh8BRect(150, 150, 300, 34, c8B.green, c8B.ink))
  b.push(wh8BTxt(300, 171, '2 years', 12.5, c8B.white, 'middle', '700'))
  b.push(wh8BTxt(140, 171, '1861 − 1859', 12, c8B.ink, 'end', '700'))
  b.push(wh8BRect(300, 210, 150, 34, c8B.amber, c8B.ink))
  b.push(wh8BTxt(375, 231, '1 year', 12.5, c8B.white, 'middle', '700'))
  b.push(wh8BTxt(140, 231, '1861 − 1860', 12, c8B.ink, 'end', '700'))
  b.push(wh8BLine(150, 280, 470, 280, c8B.ink, 2))
  b.push(wh8BLine(150, 276, 150, 284, c8B.ink, 1.4))
  b.push(wh8BLine(300, 276, 300, 284, c8B.ink, 1.4))
  b.push(wh8BLine(450, 276, 450, 284, c8B.ink, 1.4))
  b.push(wh8BTxt(150, 300, '1859', 12, c8B.mid))
  b.push(wh8BTxt(300, 300, '1860', 12, c8B.mid))
  b.push(wh8BTxt(450, 300, '1861', 12, c8B.mid))
  b.push(wh8BBox(510, 140, 190, 76, c8B.panel, c8B.sep))
  b.push(wh8BTxt(605, 166, '1 + 1 = 2:', 12, c8B.ink, 'middle', '700'))
  b.push(wh8BTxt(605, 186, 'the sword year fills', 11, c8B.ink))
  b.push(wh8BTxt(605, 202, 'half the 2-year span', 11, c8B.ink))
  return wh8BSvg(740, 330, 'The Italian interval bars drawn to scale: 1860 − 1859 = 1 year, 1861 − 1859 = 2 years and 1861 − 1860 = 1 year, so the two 1-year steps add to the 2-year span from the alliance\u2019s victory over Austria to the proclamation of the Kingdom', b)
}

/* S2 — the three-wars arithmetic board: 1864→1866→1871, 2 + 4 = 6 inside 7 */
const wh8BS2 = (): string => {
  const b: string[] = []
  b.push(wh8BBox(140, 14, 460, 44, c8B.panel, c8B.ink))
  b.push(wh8BTxt(370, 42, 'The three-wars arithmetic board: 1864 to 1871', 13, c8B.ink))
  b.push(wh8BBox(60, 62, 620, 238, c8B.tealInk, c8B.ink, 10))
  b.push(wh8BTxt(370, 90, 'Bismarck\u2019s ledger, in chalk', 12, c8B.white, 'middle', '700'))
  b.push(wh8BLine(90, 104, 650, 104, c8B.sep, 1.2))
  b.push(wh8BTxt(90, 132, '1866 − 1864 = 2', 13, c8B.white, 'start', '700'))
  b.push(wh8BTxt(360, 132, 'Denmark to Austria', 12, c8B.sep, 'start'))
  b.push(wh8BTxt(90, 166, '1870 − 1866 = 4', 13, c8B.white, 'start', '700'))
  b.push(wh8BTxt(360, 166, 'Austria to France', 12, c8B.sep, 'start'))
  b.push(wh8BTxt(90, 200, '2 + 4 = 6', 13, c8B.white, 'start', '700'))
  b.push(wh8BTxt(360, 200, 'war-year steps inside the span', 12, c8B.sep, 'start'))
  b.push(wh8BLine(90, 210, 178, 210, c8B.teal, 2))
  b.push(wh8BTxt(90, 240, '1871 − 1864 = 7', 13, c8B.white, 'start', '700'))
  b.push(wh8BTxt(360, 240, 'Denmark to Versailles, the whole span', 12, c8B.sep, 'start'))
  b.push(wh8BLine(90, 250, 178, 250, c8B.teal, 2))
  b.push(wh8BTxt(370, 326, 'three wars over seven years — each gap recomputed', 11.5, c8B.ink))
  return wh8BSvg(740, 340, 'The three-wars arithmetic board chalked on the 1864 to 1871 span: 1866 − 1864 = 2 from Denmark to Austria, 1870 − 1866 = 4 from Austria to France, 2 + 4 = 6 war-year steps inside the span, and 1871 − 1864 = 7 for the whole seven-year ladder', b)
}

/* S3 — the Rome gap bar: 1861→1870 (9 years) beside the Versailles proclamation of 1871 */
const wh8BS3 = (): string => {
  const b: string[] = []
  b.push(wh8BBox(140, 14, 460, 44, c8B.panel, c8B.ink))
  b.push(wh8BTxt(370, 42, 'The Rome gap bar: 1861 to 1870, beside Versailles', 13, c8B.ink))
  b.push(wh8BLine(148, 150, 148, 250, c8B.sep, 1.2, '4 4'))
  b.push(wh8BLine(364, 150, 364, 250, c8B.sep, 1.2, '4 4'))
  b.push(wh8BLine(388, 70, 388, 250, c8B.amber, 1.4, '4 4'))
  b.push(wh8BRect(148, 110, 216, 40, c8B.teal, c8B.tealInk))
  b.push(wh8BTxt(256, 135, '1870 − 1861 = 9', 12.5, c8B.white, 'middle', '700'))
  b.push(wh8BTxt(140, 134, 'Kingdom to capital', 12, c8B.ink, 'end', '700'))
  b.push(wh8BRect(378, 80, 20, 140, c8B.amber, c8B.ink))
  b.push(wh8BTxt(410, 150, 'Versailles', 12.5, c8B.ink, 'start', '700'))
  b.push(wh8BTxt(410, 168, '18 January 1871', 12, c8B.ink, 'start'))
  b.push(wh8BArrow(364, 222, 388, 222, c8B.amber, 2))
  b.push(wh8BTxt(376, 240, 'one year later', 11, c8B.mid))
  b.push(wh8BLine(100, 250, 500, 250, c8B.ink, 2))
  b.push(wh8BLine(148, 246, 148, 254, c8B.ink, 1.4))
  b.push(wh8BLine(244, 246, 244, 254, c8B.ink, 1.4))
  b.push(wh8BLine(364, 246, 364, 254, c8B.ink, 1.4))
  b.push(wh8BLine(388, 246, 388, 254, c8B.ink, 1.4))
  b.push(wh8BTxt(148, 270, '1861', 12, c8B.mid))
  b.push(wh8BTxt(244, 270, '1865', 12, c8B.mid))
  b.push(wh8BTxt(364, 270, '1870', 12, c8B.mid))
  b.push(wh8BBox(110, 290, 520, 50, c8B.panel2, c8B.sep))
  b.push(wh8BTxt(370, 312, 'Rome completed Italy 9 years after the proclamation;', 11.5, c8B.ink))
  b.push(wh8BTxt(370, 330, 'one year later the German Empire was proclaimed at Versailles', 11.5, c8B.ink))
  return wh8BSvg(740, 360, 'The Rome gap bar: the teal bar runs 1861 to 1870 and reads 1870 − 1861 = 9 years from the Kingdom to its capital, and the amber column beside it marks the Versailles proclamation of 18 January 1871, one year after Rome', b)
}

/* ---- 1. opening ---- */
const openingBlocksB: Block[] = [
  { kind: 'heading', text: 'Two proclamations, ten years apart' },
  { kind: 'para', text: 'Two headlines close nationalism\u2019s first act. In 1861 Victor Emmanuel II was proclaimed King of united Italy; on the bitterly cold morning of 18 January 1871, in the Hall of Mirrors at Versailles, William I was proclaimed German Emperor. Put the two dates side by side and subtract: 1871 − 1861 = 10 years between the proclamations — one decade in which the map of central and southern Europe was redrawn without a single elected assembly presiding over the drawing. Both states were carried into being by war, and both were proclaimed under an aristocracy\u2019s flag, not a democrat\u2019s: a king of the house of Savoy crowned for a united people, and a Prussian king raised to an imperial title by his princes, his army and his ministers.' },
  { kind: 'para', text: 'This lesson is the exam\u2019s own chapter. NCERT\u2019s class X opening chapter carries both stories on its spine — Young Italy, Cavour, Garibaldi, the proclamation of 1861, Bismarck, the three wars, the Hall of Mirrors — and the AP European and AP World registers treat them as the state-building case studies, while the UPSC GS-I unification register asks for dates, names and honest costs rather than adjectives. Lesson 8.1 built the nation-state\u2019s engines: print, schooling, the idea of a people. This lesson watches what happened when those engines were seized by kings. The pattern every one of those registers rewards is arithmetic first: 1861, 1871, and the 10 years between, with every interval inside the decade recomputed until it holds.' },
  { kind: 'para', text: 'The pins are few and hard, and this lesson recomputes all of them. For Italy: Young Italy founded in 1831; Austria defeated in 1859, so 1859 − 1831 = 28 years from seed to victory; Garibaldi\u2019s expedition of the Thousand landing in 1860; the Kingdom proclaimed in 1861, so 1861 − 1859 = 2 years from victory to crown; Rome reached in 1870, so 1870 − 1861 = 9 years from Kingdom to capital. For Germany: the Zollverein binding the economies from 1834 to 1871 — a 37-year economic ground laid before any shot was fired; Bismarck\u2019s three wars over seven years, with Denmark in 1864, with Austria in 1866 (1866 − 1864 = 2), with France in 1870 to 1871 (1870 − 1866 = 4, and 1871 − 1864 = 7 for the whole span); the proclamation at Versailles; Werner\u2019s canvas of 1885 (1885 − 1871 = 14). Six figures redraw these numbers until you can rebuild each one on demand.' },
  { kind: 'para', text: 'One honesty rule before the story starts. Unification is a word that promises completeness, and both cases fall short of it: Germany was made kleindeutsch — small-German — with Austria deliberately left outside, and Italy was proclaimed in 1861 without Rome, reaching its capital only in 1870. Both roads ran through war and both ended in crowns; the democrats of 1848 were displaced by the armies of 1859 to 1871. Hold the arithmetic and the honesty together and the exam answers write themselves — which is exactly what the six figures, the ten terms, the four formula cards, the quiz and the fifteen exercises of this lesson are built to make you do.' },
  { kind: 'figure', caption: 'Drawn to scale, the ten-year double proclamation: the Kingdom of Italy proclaimed in 1861 and the German Empire proclaimed on 18 January 1871, twin bars on one year axis, with the arrow between reading 1871 − 1861 = 10 years. Both bars stand equal because both proclamations were carried by war under an aristocracy\u2019s flag, not a democrat\u2019s.', svg: wh8BF1() },
]

/* ---- 2. Italy: Mazzini's seed, Cavour's diplomacy, Garibaldi's sword ---- */
const italyBlocks: Block[] = [
  { kind: 'heading', text: 'Italy: Mazzini\u2019s seed, Cavour\u2019s diplomacy, Garibaldi\u2019s sword' },
  { kind: 'para', text: 'The Italian story opens with an idea, not an army. Giuseppe Mazzini founded Young Italy in 1831 — a secret society dedicated to a unified, republican Italy — and the seed he planted was thirty years early: 1861 − 1831 = 30 years from Young Italy to the Kingdom it argued for. Mazzini\u2019s Romantic nationalism trusted the educated middle classes and the power of print; it organised conspiracies and risings, and it failed in each one. But it kept the word Italia alive in a peninsula of regional dialects and dynastic borders, and it supplied the moral vocabulary that the statesmen of the 1850s would quietly borrow while discarding the republic that came attached to it.' },
  { kind: 'para', text: 'The statesman who did the borrowing was Cavour, chief minister of Sardinia-Piedmont under Victor Emmanuel II. The honest portrait stands exactly as the canon carries it: he was neither a revolutionary nor a democrat — he spoke French better than Italian — and he wanted a united Italy as a constitutional monarchy, not a republic. What he built was the diplomacy track: a modernised, efficient Piedmontese state, and then the tactful French alliance engineered with Napoleon III. When the joint war came in 1859, it defeated Austria — 1859 − 1831 = 28 years from Mazzini\u2019s seed to the defeat of Austria, an interval the exam asks you to compute without hesitating.' },
  { kind: 'para', text: 'The sword track belongs to Garibaldi. In 1860 he sailed south with the expedition of the Thousand — a volunteer force in red shirts — landed on the southern coast, and found what Mazzini\u2019s risings had never had: the local peasants\u2019 support. The south, ruled by Spanish-descended kings, fell to the thousand and the peasants behind them, and Garibaldi then handed his conquests to Victor Emmanuel II rather than to a republic. The idea track, the diplomacy track and the sword track thus met within two years of each other: the north freed from Austria in 1859, the south taken in 1860, the Kingdom proclaimed in 1861 — three different keys opening three different doors of the same peninsula.' },
  { kind: 'para', text: 'In 1861 Victor Emmanuel II was proclaimed King of united Italy — 1861 − 1859 = 2 years from the alliance\u2019s victory to the proclamation. The honesty line follows the proclamation, and it is carried exactly: much of the new nation was illiterate, and many peasants are recorded believing that Italia — La Talia in the telling — was the name of Victor Emmanuel\u2019s wife. A state proclaimed before its people understood the word for the state is a state with work still to do, and the anecdote survives in the exam register precisely because it measures the distance between the proclamation and the nation it proclaimed.' },
  { kind: 'callout', tone: 'exam', title: 'The exam register: Italy', text: 'NCERT\u2019s class X chapter asks Italy\u2019s story as a chain — who founded Young Italy and when (Mazzini, 1831), whose diplomacy defeated Austria (Cavour\u2019s French alliance, 1859), whose expedition of the Thousand took the south (Garibaldi, 1860), who was proclaimed in 1861 (Victor Emmanuel II) — and it rewards the La Talia honesty as much as the dates. The AP state-building frame and the UPSC GS-I register ask the same chain with intervals attached: 1859 − 1831 = 28, 1861 − 1859 = 2.' },
  { kind: 'para', text: 'And the Kingdom of 1861 was not the whole map. Rome remained the Pope\u2019s city, outside the Kingdom and protected by a power that would only look away in 1870 — 1870 − 1861 = 9 years from Kingdom to capital. Venetia in the north-east was likewise still Austrian, recovered only after Austria\u2019s later defeats. Italy\u2019s unification therefore ran long past its own proclamation — a warning against reading 1861 as an ending. The German story in the next section runs the opposite way round: an economic union first, wars second, proclamation last — and it is Bismarck who sets the pace.' },
  { kind: 'figure', caption: "Italy's three tracks on one axis: Mazzini\u2019s Young Italy in 1831 (the idea), Cavour\u2019s French alliance defeating Austria in 1859 (the diplomacy), Garibaldi\u2019s Thousand landing in 1860 (the sword), Victor Emmanuel II proclaimed in 1861 as the band that gathers all three. The strip beneath recomputes the intervals: 1859 − 1831 = 28 and 1861 − 1859 = 2, while 1860 − 1859 = 1 and 1861 − 1860 = 1 show the sword year fitting exactly between.", svg: wh8BF2() },
]

/* ---- 3. Germany: Bismarck's three wars over seven years ---- */
const germanyBlocks: Block[] = [
  { kind: 'heading', text: 'Germany: Bismarck\u2019s three wars over seven years' },
  { kind: 'para', text: 'In the German lands the leadership question was answered by Prussia, and the answer had a name. Otto von Bismarck became the architect of unification, and the canon\u2019s line is exact: the process was carried out with the help of the Prussian army and bureaucracy. The elected Frankfurt parliament of 1848 had debated whether a future Germany should include Austria and had been dismissed by the crown for its trouble; Bismarck inherited the parliament\u2019s question and answered it with soldiers. His instrument was the monarchy in alliance with the army and the bureaucracy — aristocratic capture again, the same displacement that had overtaken Italy\u2019s republicans, executed with more discipline and a better-trained army.' },
  { kind: 'para', text: 'The material ground had been prepared long before the wars. From 1834 the Zollverein — the Prussian-led customs union — bound the German economies together: it abolished tariff barriers and reduced the number of currencies from over thirty to two, and the railways it financed stitched the separate markets into one. Run the clock: 1834 to 1871 is 1871 − 1834 = 37 years, the 37-year economic union that made unification thinkable before any war was fought. When the canon says the union strengthened wider nationalist sentiment, it means this: the merchants who moved goods across thirty currencies\u2019 worth of borders had already unified the economy that the army would later give a flag.' },
  { kind: 'para', text: 'Then came the ladder of wars — three wars over seven years, each one widening Prussia\u2019s lead. With Denmark in 1864; with Austria in 1866; with France in 1870 to 1871. The arithmetic is the exam\u2019s favourite: 1866 − 1864 = 2 years from Denmark to Austria, 1870 − 1866 = 4 years from Austria to France, and the whole span 1871 − 1864 = 7 years — with 2 + 4 = 6 war-year steps fitting inside the seven-year frame. Each victory delivered its prize: the joint conquest was settled with Denmark, Austria was expelled from German affairs in 1866, and the French war of 1870 to 1871 rallied the southern German states to Prussia\u2019s side and crowned the climb.' },
  { kind: 'para', text: 'The ladder\u2019s speed deserves its own arithmetic. From the Zollverein\u2019s first year to the first war is 1864 − 1834 = 30 years of patient economic knitting; the three wars then fit inside 1871 − 1864 = 7 years, with 2 + 4 = 6 war-year steps in the middle. Germany\u2019s road therefore spent thirty years preparing and seven collecting — the opposite proportion to Italy\u2019s, whose seed waited 28 years for its diplomatic harvest and then needed only 1861 − 1859 = 2 more for the crown. The exam reads the two proportions as two philosophies: Germany bought its unity with preparation, Italy chased it with adventure — and both, in the end, signed under a crown.' },
  { kind: 'para', text: 'The proclamation was staged like the victory it was. On the bitterly cold morning of 18 January 1871, in the Hall of Mirrors at Versailles — the palace of the defeated French — William I was proclaimed German Emperor, the princes, the army representatives and the Prussian ministers assembled under the mirrors. The place was the message: a German empire proclaimed on French soil closed the war of 1870 to 1871 and demonstrated the dominance of Prussian state power for all of Europe to see. The date is worth its symmetry: 1871 − 1861 = 10 years after Italy\u2019s proclamation, the second of the decade\u2019s two crowns.' },
  { kind: 'para', text: 'Unification was followed by its administrative consolidation: the empire unified the currency, banking, legal and judicial systems — the modernising line that turned a proclamation into a working state. And the event was immediately turned into an image: Anton von Werner\u2019s canvas of the proclamation, 2.7 m × 2.7 m of painted Hall of Mirrors, presented to Bismarck on his 70th birthday in 1885 — 1885 − 1871 = 14 years after the morning it depicts, and 1885 − 1815 = 70 years after the man himself. A state that commissions its own founding picture at that scale, as a gift to the chancellor who made it, is a state that knows exactly what the proclamation was made to be: remembered.' },
  { kind: 'figure', caption: "Bismarck's seven-year ladder, rung by rung: the war with Denmark in 1864, the war with Austria in 1866 (1866 − 1864 = 2) and the war with France in 1870 to 1871 (1870 − 1866 = 4), crowned by the proclamation tower at Versailles. The span line beneath reads 1871 − 1864 = 7 years, and the arithmetic inside is 2 + 4 = 6 — six war-year steps inside the seven-year climb.", svg: wh8BF3() },
  { kind: 'figure', caption: 'The clock face at the left marks the bitterly cold morning of 18 January 1871 in the Hall of Mirrors — the Versailles clock, running the room where the princes, the army and the Prussian ministers assembled before William I. At the lower right sits Werner\u2019s canvas at 2.7 m × 2.7 m, presented to Bismarck on his 70th birthday in 1885 — 1885 − 1871 = 14 years after the morning it paints, and 1885 − 1815 = 70 years after the man.', svg: wh8BF4() },
]

/* ---- 4. the two roads compared honestly ---- */
const roadsBlocks: Block[] = [
  { kind: 'heading', text: 'The two roads, compared honestly' },
  { kind: 'para', text: 'Set the roads side by side and the comparison teaches as much as either story. Italy began fragmented — the honest line counts seven states, of which only Sardinia-Piedmont was ruled by an Italian princely house: Lombardy and Venetia in the north under Austria, the Papal states across the centre, the south under Spanish-descended rulers. Its road ran idea, then diplomacy, then sword, then proclamation: Young Italy in 1831, the French alliance and Austria\u2019s defeat in 1859, the Thousand in 1860, the Kingdom in 1861 — and then the long wait for Rome, 1870 − 1861 = 9 years. A road of adventures, finished by a seizure of the capital that the war of 1870 to 1871 made opportune.' },
  { kind: 'para', text: 'Germany ran the road in the opposite order, and the honest headline runs: the customs union first — 19 years of Zollverein after Vienna, 37 years of union before the empire — the army second, the empire third. Unification from above is the honest label: no Mazzini, no Thousand, no peasant band behind a red shirt; instead a customs union drawing the economies together from 1834, a ladder of three cabinet wars from 1864, and a proclamation staged in a rival\u2019s palace in 1871. The 37-year union, 1834 to 1871, did what print and parliaments could not do alone: it made the German states need each other before anyone forced them to want one another.' },
  { kind: 'para', text: 'Both roads, notice, ran under the same weather. The print-and-schools nationalism of lesson 8.1 had made the word nation common property, but neither road trusted the nation with the wheel: Cavour\u2019s Piedmont used the press and the schools it had, yet the decisive instrument was the alliance of 1859, and Bismarck\u2019s Prussia inherited the Zollverein\u2019s railways and its trained bureaucracy, yet the decisive instrument was the army of 1864 to 1871. The idea prepared the ground; the state harvested it. That division of labour — ideas to prepare, armies to collect — is why the exam\u2019s favourite comparison line is exactly this one: both unifications were completed from above.' },
  { kind: 'para', text: 'The shared ending matters more than the different roads: both unifications were nationalism\u2019s aristocratic capture. The Frankfurt democrats of 1848 — the elected assembly that debated a united Germany and was dispersed by the crown — were displaced by the armies of 1859 to 1871; Italy\u2019s republicans were handed a monarchy instead of the republic Mazzini had promised. Both roads ended in a king-emperor proclaimed by princes, not by the people the nationalism was supposedly for. Count the spans and the capture is visible: Italy\u2019s road ran 1861 − 1831 = 30 years from seed to Kingdom; Germany\u2019s ran 1871 − 1834 = 37 years from customs union to empire; and the two proclamations stand 1871 − 1861 = 10 years apart.' },
  { kind: 'para', text: 'The honest ledger also records who was left out. Germany was made kleindeutsch — deliberately small-German: Austria, the old presiding power of the confederation and the second-largest German state, was fought in 1866 and excluded from the empire of 1871; the grossdeutsch answer that included Austria had lost to Bismarck\u2019s army, not to an election. Italy was proclaimed without Rome, which joined only in 1870, and even then the Pope\u2019s temporal rule ended while his spiritual office remained — a tension the new state inherited rather than resolved. Unification, both times, was a decision about who counted as the nation, taken by the people who held the sword.' },
  { kind: 'figure', caption: 'Drawn as the two roads panel: Italy\u2019s road runs idea (Young Italy, 1831), diplomacy (Austria defeated, 1859), sword (the Thousand land, 1860) and proclamation (the Kingdom, 1861), then a dashed 9-year stretch to Rome, 1870 — 1870 − 1861 = 9; Germany\u2019s road runs customs union first (Zollverein, 1834), army second (three wars, 1864 to 1871) and empire third (Versailles, 18 January 1871). Both roads end in a king-emperor, which is the comparison\u2019s honest punchline.', svg: wh8BF5() },
  { kind: 'figure', caption: 'Drawn as the exclusion panel, the honest who-is-out map: Germany rendered kleindeutsch — the empire of 1871 with Austria outside it, dashed and excluded after the war of 1866 — and Italy rendered from 1861 to 1870, with Rome marked outside the Kingdom until 1870 (1870 − 1861 = 9). Both panels record the same lesson: unification decided who counted as the nation, and both decisions left a named party out.', svg: wh8BF6() },
]

/* ---- 5. the ledger and the hand-off ---- */
const ledgerBlocksB: Block[] = [
  { kind: 'heading', text: 'The ledger and the hand-off' },
  { kind: 'para', text: 'So the exam answer, assembled: state power, diplomacy and war completed what print and schools had begun — the engines of lesson 8.1 aimed and fired by thrones. The cost line is carried honestly. Chapter 7 pinned the Sedan sum at 121,000 — the French army\u2019s collapse of September 1870, carried here as the Franco-Prussian war\u2019s price from a single battle. Italy used that same war to reach Rome in 1870, and Germany used it to be proclaimed in 1871 — 1871 − 1870 = 1 year between the seizure of the capital and the Hall of Mirrors. Wars build states in this chapter; the ledger names what was paid for the building.' },
  { kind: 'para', text: 'The register also carries the failures, because the exam does. The Frankfurt democrats of 1848 asked the national question and were dispersed for asking — 1871 − 1848 = 23 years before Versailles answered it without them. The peasant who thought Italia was the queen\u2019s name measured the gap between proclamation and nation at its widest. Austria measured the kleindeutsch exclusion in its own absence from the empire of 1871. An honest answer names all three: the crowns, the cost, and the ones left out — 1861 and 1871 with their arithmetic, 121,000 at Sedan, and the 9-year Rome gap.' },
  { kind: 'callout', tone: 'exam', title: 'The exam register: the unification questions', text: 'NCERT\u2019s class X chapter turns both unifications into a chain — Young Italy 1831, Cavour\u2019s alliance and Austria 1859, Garibaldi\u2019s Thousand 1860, Victor Emmanuel II 1861, Bismarck\u2019s three wars 1864 to 1871 and Versailles on 18 January 1871 — and asks them back as dates and names. The AP state-expansion frame and the UPSC GS-I register add the honest extras this lesson carried: the kleindeutsch exclusion, the Rome gap of 1870 − 1861 = 9, and the Sedan cost line. Rehearse the intervals, not the adjectives.' },
  { kind: 'para', text: 'The hand-off to the next lesson is the same engine aimed outward. From the proclamation at Versailles on 18 January 1871 to the conference table Bismarck convenes in Berlin in 1884 is 1884 − 1871 = 13 years — the shortest gap in this chapter between a state built and a state hungry. The unification engine that forged Germany at home turns, within thirteen years, to the partition of a continent abroad: lesson 8.3 follows it to Berlin\u2019s table, where the same efficiency that collected 37 years of Zollverein ground and a 7-year military climb now draws the world\u2019s maps with a ruler. Nationalism inside, imperialism outside — one engine, two directions.' },
]

/* ---- 6. terms ---- */
const termsBlocksB: Block[] = [
  { kind: 'terms', items: [
    { term: 'Young Italy', def: 'Mazzini\u2019s secret society, founded in 1831 for a unified republican Italy — 1861 − 1831 = 30 years before the Kingdom it seeded, and the first of Italy\u2019s three tracks: the idea.' },
    { term: "Cavour's French alliance", def: 'The tactful diplomacy of 1859 with which Cavour drew France into the war that defeated Austria — 1859 − 1831 = 28 years after Young Italy, and the victory the proclamation followed by 1861 − 1859 = 2 years.' },
    { term: 'the expedition of the Thousand', def: 'Garibaldi\u2019s 1860 landing in the south with a volunteer thousand in red shirts, carried by the local peasants\u2019 support — the sword track that handed the south to Victor Emmanuel II within a year (1861 − 1860 = 1).' },
    { term: 'Victor Emmanuel II', def: 'The Savoy king proclaimed King of united Italy in 1861 — the monarch into whose hands the idea, the diplomacy and the sword all converged; the king whom some peasants took to be Italia\u2019s husband.' },
    { term: 'Bismarck', def: 'Otto von Bismarck, Prussia\u2019s architect of unification, who built the empire with the help of the Prussian army and bureaucracy — three wars over seven years and a proclamation staged at Versailles.' },
    { term: 'the three wars', def: 'Denmark in 1864, Austria in 1866, France in 1870 to 1871 — 1866 − 1864 = 2, 1870 − 1866 = 4, and 1871 − 1864 = 7: six war-year steps inside the seven-year span.' },
    { term: 'the Hall of Mirrors proclamation', def: 'William I proclaimed German Emperor on the bitterly cold morning of 18 January 1871, in the Hall of Mirrors at Versailles, the princes, army and Prussian ministers assembled — 1871 − 1861 = 10 years after Italy\u2019s proclamation.' },
    { term: 'kleindeutsch', def: 'The small-German answer to the national question: an empire of 1871 that excluded Austria, won by the Prussian army over the grossdeutsch inclusion the democrats of 1848 had debated.' },
    { term: "the Zollverein's 37 years", def: 'The Prussian-led customs union of 1834 to 1871 — 1871 − 1834 = 37 — that abolished tariff barriers and cut over thirty currencies to two: the economic ground laid before the wars.' },
    { term: "Anton von Werner's canvas", def: 'The 2.7 m × 2.7 m painting of the proclamation, presented to Bismarck on his 70th birthday in 1885 — 1885 − 1871 = 14 years after the event it fixed in the empire\u2019s memory.' },
  ] },
]

/* ---- 7. formula cards ---- */
const formulaBlocksB: Block[] = [
  { kind: 'formula', name: 'the ten-year double proclamation', latex: '1871 - 1861 = 10', note: 'Italy proclaimed in 1861, Germany on 18 January 1871 — the decade between the two proclamations, and the span the whole lesson\u2019s comparison hangs on' },
  { kind: 'formula', name: "Bismarck's three wars", latex: '1866 - 1864 = 2,  1870 - 1866 = 4,  1871 - 1864 = 7', note: 'Denmark 1864, Austria 1866, France 1870 to 1871 — two years from the first war to the second, four to the third, seven in all, with 2 + 4 = 6 war-year steps inside the span' },
  { kind: 'formula', name: "Italy's intervals", latex: '1859 - 1831 = 28,  1861 - 1859 = 2,  1870 - 1861 = 9', note: 'from Young Italy to the defeat of Austria, from the alliance\u2019s victory to the Kingdom, from the Kingdom to Rome — Italy\u2019s clock in three subtractions' },
  { kind: 'formula', name: "from Versailles to Berlin's table", latex: '1884 - 1871 = 13', note: 'the Hall of Mirrors proclamation of 18 January 1871 to the conference table Bismarck convenes in 1884 — the engine turning outward, thirteen years on' },
]

/* ---- 8. quiz ---- */
const quizBlocksB: Block[] = [
  { kind: 'quiz', title: 'Self-check quiz', items: [
    { q: 'The chief minister who was neither a revolutionary nor a democrat, spoke French better than Italian, and engineered the tactful French alliance whose war defeated Austria in 1859 — 1859 − 1831 = 28 years after Young Italy — was …', options: [
      'Giuseppe Mazzini, founder of Young Italy in 1831, the idea track\u2019s apostle',
      'Count Camillo de Cavour, Sardinia-Piedmont\u2019s chief minister — the diplomacy of 1859',
      'Giuseppe Garibaldi, leader of the expedition of the Thousand in 1860',
      'Otto von Bismarck, the Prussian architect of the three wars',
    ], answer: 1, explain: 'Cavour is the pinned answer: the canon\u2019s honest line calls him neither a revolutionary nor a democrat, and the tactful French alliance he engineered defeated Austria in 1859 — 1859 − 1831 = 28 years after Young Italy was founded. Mazzini supplies the idea of 1831, Garibaldi the sword of 1860, and Bismarck the German wars — none of them the diplomat of 1859.' },
    { q: 'In 1860 a volunteer force landed in the south of the peninsula, found the local peasants behind it, and handed its conquests to Victor Emmanuel II within a year — 1861 − 1860 = 1. That expedition was …', options: [
      'Cavour\u2019s regular army crossing into the Papal states',
      'the Frankfurt parliament\u2019s volunteers of 1848, resuming their march',
      'Garibaldi\u2019s expedition of the Thousand, the Red Shirts landing in the south in 1860',
      'the Prussian army\u2019s southern push after the war of 1866',
    ], answer: 2, explain: 'Garibaldi\u2019s Thousand sailed in 1860 — the sword track — landed among peasants whose support carried it, and handed the south to the king: 1861 − 1860 = 1 year from the landing to the proclamation of the Kingdom. Cavour\u2019s track was diplomacy, Frankfurt\u2019s assembly had failed in 1848, and Prussia\u2019s wars were German, not Italian.' },
    { q: 'On the bitterly cold morning of 18 January 1871, with the princes, the army representatives and the Prussian ministers assembled, William I was proclaimed German Emperor at …', options: [
      'the Hall of Mirrors at Versailles, in the palace of the defeated French',
      'the Reichstag in Berlin, before the new empire\u2019s parliament',
      'Frankfurt\u2019s Paulskirche, where the 1848 assembly had met',
      'the field of Sedan, where the French army had collapsed',
    ], answer: 0, explain: 'The proclamation was staged at Versailles: the Hall of Mirrors, on French soil, on 18 January 1871 — 1871 − 1861 = 10 years after Italy\u2019s proclamation, the decade\u2019s second crown. Berlin\u2019s Reichstag and Frankfurt\u2019s Paulskirche are the wrong rooms for a monarchy\u2019s spectacle, and Sedan was the victory, not the stage.' },
    { q: 'Bismarck fought three wars inside one span — with Denmark, with Austria, with France — fitting 2 + 4 = 6 war-year steps inside it. That span, the exam\u2019s seven years, runs …', options: [
      '1834 to 1848, from the customs union to the Frankfurt assembly',
      '1864 to 1871 — Denmark 1864, Austria 1866, France 1870 to 1871 — Bismarck\u2019s seven years',
      '1859 to 1861, the same years as Italy\u2019s road to proclamation',
      '1866 to 1870, from Austria\u2019s defeat to the French war alone',
    ], answer: 1, explain: 'The seven-year span is 1864 to 1871: 1871 − 1864 = 7, with 1866 − 1864 = 2 years to the Austrian war and 1870 − 1866 = 4 more to the French war — 2 + 4 = 6 war-year steps inside the 7-year frame. The Zollverein\u2019s 37 years run 1834 to 1871, and Italy\u2019s 1859 to 1861 is a different road\u2019s arithmetic.' },
    { q: 'Italy was proclaimed in 1861 without its capital; the Kingdom completed its map only when the Franco-Prussian war of 1870 to 1871 gave the moment. The completion came …', options: [
      'with the whole north at the proclamation itself, in 1861',
      'in 1866, when the southern states voted to join the Kingdom',
      'at Rome in 1870 — 1870 − 1861 = 9 years after the proclamation',
      'in 1871, on the same morning the German Empire was proclaimed',
    ], answer: 2, explain: 'Rome was taken in 1870, while France\u2019s war with Prussia absorbed the power that had shielded the Pope\u2019s city: 1870 − 1861 = 9 years from the Kingdom to its capital. The proclamation of 1861 had deliberately left Rome outside, the completion waits the full nine, and Versailles follows just one year later.' },
  ] },
]

/* ---- 9. exercises (last block) ---- */
const exerciseBlocksB: Block[] = [
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Price the decade between the headlines: the Kingdom of Italy was proclaimed in 1861 and the German Empire on 18 January 1871. Show the subtraction and name both proclamations.', solution: [
        'Sol. One subtraction prices the decade this lesson runs on.',
        'Now, the Italian headline: Victor Emmanuel II proclaimed King of united Italy in 1861.',
        'Then, the German headline: William I proclaimed German Emperor at Versailles on 18 January 1871.',
        'So, 1871 − 1861 = 10 years between the two proclamations — the ten-year double proclamation.',
        'Hence: one decade holds both unifications, and both were carried by war under an aristocracy\u2019s flag.',
      ], answer: '1871 − 1861 = 10 years between the proclamation of 1861 and the proclamation of 18 January 1871', figures: [] },
      { q: 'Measure the alliance\u2019s payoff: Austria was defeated in 1859 and the Kingdom was proclaimed in 1861. Compute the interval and say what happened at each end.', solution: [
        'Sol. Two pinned dates, one subtraction.',
        'Now, the first end: in 1859 the tactful French alliance engineered by Cavour defeated Austria.',
        'Then, the second end: in 1861 Victor Emmanuel II was proclaimed King of united Italy.',
        'So, 1861 − 1859 = 2 years from the alliance\u2019s victory to the proclamation.',
        'Hence: the diplomacy track paid out in just 2 years — the fastest interval on Italy\u2019s road.',
      ], answer: '1861 − 1859 = 2 years from the defeat of Austria (1859) to the proclamation (1861)', figures: [] },
      { q: 'Span the German wars: the first war was with Denmark in 1864 and the proclamation came at Versailles in 1871. Compute the whole span and check it against the ladder 2 + 4 = 6.', solution: [
        'Sol. The span and the ladder must agree.',
        'Now, the span: 1871 − 1864 = 7 years from the Danish war to the Hall of Mirrors proclamation.',
        'Then, the ladder: 1866 − 1864 = 2 from Denmark to Austria, and 1870 − 1866 = 4 from Austria to France.',
        'So, 2 + 4 = 6 war-year steps inside the 7-year span — the final year closes with the proclamation, not a battle.',
        'Hence: three wars over seven years, with the arithmetic checked at both ends.',
      ], answer: '1871 − 1864 = 7 years (Denmark 1864 to Versailles 1871), holding 2 + 4 = 6 war-year steps', figures: [] },
    ] },
    { level: 'L2', questions: [
      { q: 'Lay Italy\u2019s line end to end: Young Italy founded in 1831, Austria defeated in 1859, the Thousand landing in 1860, the Kingdom proclaimed in 1861. Compute 1859 − 1831 and the three interval bars 1860 − 1859, 1861 − 1859 and 1861 − 1860.', solution: [
        'Sol. Four dates, four subtractions, one road.',
        'Now, the seed interval: 1859 − 1831 = 28 years from Young Italy to the defeat of Austria.',
        'Then, the first bar: 1860 − 1859 = 1 year, the Thousand\u2019s landing after the victory.',
        'Then, the full bar: 1861 − 1859 = 2 years from the alliance\u2019s victory to the proclamation.',
        'Then, the closing bar: 1861 − 1860 = 1 year, the sword year inside the 2-year span.',
        'So, 1 + 1 = 2: the two 1-year bars add to the 2-year bar, exactly as the interval figure draws them.',
        'Hence: 28, then 1, 2 and 1 — Italy\u2019s intervals pinned.',
      ], answer: '1859 − 1831 = 28 years; 1860 − 1859 = 1; 1861 − 1859 = 2; 1861 − 1860 = 1 — the Italian interval bars', figures: [
        { caption: 'Drawn to scale from the 1859 baseline, the Italian interval bars: 1860 − 1859 = 1 year, 1861 − 1859 = 2 years and 1861 − 1860 = 1 year, with the note that 1 + 1 = 2 — the sword year fills half the 2-year span from the alliance\u2019s victory to the proclamation.', svg: wh8BS1() },
      ] },
      { q: 'The Rome gap: the Kingdom was proclaimed in 1861 and Rome was reached in 1870. Compute the gap and explain why the proclamation of 1861 could not be the map\u2019s end.', solution: [
        'Sol. One subtraction, one honesty line.',
        'Now, the gap: 1870 − 1861 = 9 years from the Kingdom to the capital.',
        'Then, the reason: the proclamation of 1861 left the Pope\u2019s Rome outside, and the moment came only when the Franco-Prussian war opened it in 1870.',
        'So, a 9-year gap separates the state from its capital — unification ran long past its own headline.',
        'Hence: 9 years, the Rome gap, carried honestly beside the kleindeutsch exclusion on Germany\u2019s side.',
      ], answer: '1870 − 1861 = 9 years — the Rome gap', figures: [] },
      { q: 'Prove the six-in-seven ladder: from Denmark 1864 to Austria 1866, and from Austria 1866 to France 1870. Show both gaps, their sum, and the span that contains them.', solution: [
        'Sol. Three subtractions and one addition build the ladder.',
        'Now, the first rung: 1866 − 1864 = 2 years from Denmark to Austria.',
        'Then, the second rung: 1870 − 1866 = 4 years from Austria to the French war.',
        'Then, the sum: 2 + 4 = 6 war-year steps inside the ladder.',
        'So, the containing span: 1871 − 1864 = 7 years — six steps of war, one final year ending at the proclamation.',
        'Hence: three wars over seven years, 2 + 4 = 6 inside 7, the ladder recomputed rung by rung.',
      ], answer: '1866 − 1864 = 2; 1870 − 1866 = 4; 2 + 4 = 6 inside 1871 − 1864 = 7', figures: [] },
    ] },
    { level: 'L3', questions: [
      { q: 'Chain Germany\u2019s ground and wars: the Zollverein from 1834, the Danish war 1864, the Austrian war 1866, the French war 1870 to 1871 and the proclamation 1871. Compute 1864 − 1834, 1866 − 1864, 1870 − 1866 and 1871 − 1834, and check the last against the 37-year union.', solution: [
        'Sol. The German chain in four subtractions.',
        'Now, the economic ground: 1864 − 1834 = 30 years of Zollverein before the first war.',
        'Then, the ladder: 1866 − 1864 = 2 and 1870 − 1866 = 4, so 2 + 4 = 6 war-year steps inside the 7-year span.',
        'Then, the whole arc: 1871 − 1834 = 37 years from the customs union\u2019s first year to the proclamation.',
        'So, the check agrees: the union ran 1834 to 1871 — the 37-year economic ground — and the wars occupied only its final 7.',
        'Hence: 30, 2, 4 and 37 — the German chain, with the arithmetic board to prove the middle.',
      ], answer: '1864 − 1834 = 30; 1866 − 1864 = 2; 1870 − 1866 = 4; 1871 − 1834 = 37 — the German chain from Zollverein to Versailles', figures: [
        { caption: 'Written in chalk on the 1864 to 1871 span, the three-wars arithmetic board carries: 1866 − 1864 = 2 from Denmark to Austria, 1870 − 1866 = 4 from Austria to France, 2 + 4 = 6 war-year steps, and 1871 − 1864 = 7 for the whole seven-year ladder.', svg: wh8BS2() },
      ] },
      { q: 'Sum Italy\u2019s chain in full: 1831 to 1859, 1859 to 1860, 1860 to 1861. Compute every gap, add them, and show the sum equals 1861 − 1831.', solution: [
        'Sol. Three gaps, one sum, one check.',
        'Now, the idea to the diplomacy: 1859 − 1831 = 28 years from Young Italy to the defeat of Austria.',
        'Then, the diplomacy to the sword: 1860 − 1859 = 1 year to the Thousand\u2019s landing.',
        'Then, the sword to the proclamation: 1861 − 1860 = 1 year to the Kingdom.',
        'So, the sum: 28 + 1 + 1 = 30 years from seed to Kingdom.',
        'Hence, the check: 1861 − 1831 = 30 — the summed gaps equal the whole span, as they must.',
      ], answer: '28 + 1 + 1 = 30 years (1861 − 1831 = 30) — Italy\u2019s chain from Young Italy to the Kingdom', figures: [] },
      { q: 'Werner\u2019s canvas: Anton von Werner\u2019s 2.7 m × 2.7 m painting of the proclamation was presented to Bismarck on his 70th birthday in 1885. Compute 1885 − 1871 and 1885 − 1815, and say what each interval measures.', solution: [
        'Sol. Two subtractions date the empire\u2019s self-portrait.',
        'Now, the event gap: 1885 − 1871 = 14 years from the Hall of Mirrors morning to the canvas\u2019s presentation.',
        'Then, the man\u2019s gap: 1885 − 1815 = 70 years — the canvas was a 70th-birthday gift to Bismarck.',
        'So, a proclamation 14 years old was already history worth painting at 2.7 m by 2.7 m, and the chancellor it honoured was 70.',
        'Hence: 14 and 70 — the picture measures both the event\u2019s memory and the man\u2019s lifetime.',
      ], answer: '1885 − 1871 = 14 years (event to canvas); 1885 − 1815 = 70 (Bismarck\u2019s 70th birthday)', figures: [] },
    ] },
    { level: 'L4', questions: [
      { q: 'Argue the aristocratic capture with dates: the Frankfurt democrats of 1848 debated a united Germany and were dispersed; the unifications of 1861 and 1871 were proclaimed by kings. Compute 1861 − 1848 and 1871 − 1848 and build the argument.', solution: [
        'Sol. The argument is carried by two subtractions.',
        'Now, to Italy\u2019s crown: 1861 − 1848 = 13 years from Frankfurt\u2019s failure to Victor Emmanuel II\u2019s proclamation.',
        'Then, to Germany\u2019s crown: 1871 − 1848 = 23 years from the same failure to William I at Versailles.',
        'Then, the displacement: the democrats\u2019 question — a united nation — was answered by monarchs\u2019 armies in 1859 to 1871, not by elected assemblies.',
        'So, both roads ended under an aristocracy\u2019s flag: a Savoy king in 1861, a Prussian-led emperor in 1871.',
        'Hence: 13 and 23 years after 1848, nationalism\u2019s demand was delivered by the very crowns the democrats had challenged.',
      ], answer: '1861 − 1848 = 13 and 1871 − 1848 = 23 — the democratic road failed; the royal roads delivered', figures: [] },
      { q: 'Argue the kleindeutsch exclusion: the empire proclaimed on 18 January 1871 excluded Austria. Reconstruct the argument — the 1848 question, the war of 1866, the proclamation — and say who was left outside.', solution: [
        'Sol. Three steps reconstruct the exclusion.',
        'Now, the question: in 1848 the Frankfurt assembly debated whether a united Germany should include Austria — the grossdeutsch answer.',
        'Then, the answer by force: Bismarck\u2019s war with Austria in 1866 — 1866 − 1864 = 2 years after Denmark — expelled Austria from German affairs.',
        'Then, the settlement: on 18 January 1871 the empire was proclaimed kleindeutsch, small-German, with Austria outside it.',
        'So, the second-largest German power was left out by design: unity meant Prussian leadership, not German completeness.',
        'Hence: the exclusion is the honesty — the 1871 empire was built against inclusion, and the maps still show the notch.',
      ], answer: 'kleindeutsch: the empire of 18 January 1871 excluded Austria, settled by the war of 1866', figures: [] },
    ] },
    { level: 'L5', questions: [
      { q: 'Assemble both roads with all six pinned intervals: 1871 − 1861, 1861 − 1859, 1871 − 1864, 1859 − 1831, 1870 − 1861 and 1884 − 1871. Compute each and label which road it belongs to.', solution: [
        'Sol. Six intervals pin both roads end to end.',
        'Now, Italy\u2019s: 1859 − 1831 = 28 from Young Italy to Austria\u2019s defeat; 1861 − 1859 = 2 from the victory to the proclamation; 1870 − 1861 = 9 from the Kingdom to Rome.',
        'Then, Germany\u2019s: 1871 − 1864 = 7 for the three wars, 2 + 4 = 6 inside; 1884 − 1871 = 13 from Versailles to Berlin\u2019s table.',
        'Then, between the roads: 1871 − 1861 = 10 years between the two proclamations.',
        'So, the set reads 28, 2, 9 on Italy\u2019s road; 7 and 13 on Germany\u2019s; 10 between them — six numbers, two roads, one decade of crowns.',
        'Hence: the Rome gap of 9 years and the Versailles proclamation of 1871 close the set.',
      ], answer: '28, 2, 9 (Italy); 7, 13 (Germany); 10 between the proclamations — the six pinned intervals', figures: [
        { caption: 'Drawn beside the Versailles proclamation, the Rome gap bar: the teal bar runs 1861 to 1870 and reads 1870 − 1861 = 9 years — the Rome gap — and the amber marker stands at 18 January 1871, one year later; together they close the two roads\u2019 six pinned intervals.', svg: wh8BS3() },
      ] },
      { q: 'Make the hand-off argument: from the proclamation at Versailles on 18 January 1871 to the table Bismarck convenes at Berlin in 1884. Compute the interval and argue why the same engine turned outward.', solution: [
        'Sol. One subtraction opens the hand-off.',
        'Now, the interval: 1884 − 1871 = 13 years from the Hall of Mirrors to Berlin\u2019s table.',
        'Then, the engine: the state-power machine that unified by army and bureaucracy — three wars over seven years, then currency, banking, legal and judicial consolidation — had no remaining work at home.',
        'Then, the turn: in 1884 the same chancellor convenes the conference table that partitions outward, the unification logic aimed at a continent.',
        'So, thirteen years separate the empire\u2019s crown from the scramble\u2019s gavel — the shortest gap in this chapter between a state built and a state hungry.',
        'Hence: 1884 − 1871 = 13 — the bridge this chapter hands to lesson 8.3.',
      ], answer: '1884 − 1871 = 13 years from Versailles to Berlin\u2019s table — the outward turn', figures: [] },
    ] },
    { level: 'L6', questions: [
      { q: 'Write the honest ledger: the Franco-Prussian war\u2019s price at Sedan — 121,000 carried from chapter 7 — against the Frankfurt democrats\u2019 failure of 1848. Argue which force paid and which force lost, with dates.', solution: [
        'Sol. The ledger has two columns: blood and ballots.',
        'Now, the blood column: chapter 7 pinned the Sedan sum at 121,000 — the French army\u2019s collapse of September 1870, the Franco-Prussian war\u2019s price from one battle.',
        'Then, the ballot column: the Frankfurt democrats of 1848 debated a united Germany and were dispersed by the crown — 1871 − 1848 = 23 years before unification arrived anyway.',
        'Then, the reading: Italy took Rome in 1870 and Germany was proclaimed in 1871 on the strength of that same war — 1871 − 1870 = 1 year between the capital seized and the crown given.',
        'So, war paid for unification in territory, and democracy paid in delay: the assemblies lost, the armies won.',
        'Hence: 121,000 at Sedan, 23 years from Frankfurt to Versailles — the honest cost line of the two roads.',
      ], answer: '121,000 at Sedan (September 1870) and 1871 − 1848 = 23 years from Frankfurt\u2019s failure — war paid, democracy lost', figures: [] },
      { q: 'Close the bridge to lesson 8.3: the engine aimed outward. Compute 1884 − 1871, name the two events of 1884, and state the bridge in one sentence.', solution: [
        'Sol. The bridge is one subtraction and one coincidence of years.',
        'Now, the subtraction: 1884 − 1871 = 13 years from the proclamation at Versailles to the table at Berlin.',
        'Then, the two events of 1884: Bismarck convenes Berlin\u2019s table, and the Maxim gun — the engine\u2019s newest tool — is 1884\u2019s as well.',
        'Then, the reading: the state-power machine that unified Germany at home turns, thirteen years on, to partition abroad.',
        'So, lesson 8.3 opens where this lesson closes: the same engine, aimed outward.',
        'Hence: 1884 − 1871 = 13 — Versailles to Berlin\u2019s table, the chapter\u2019s hand-off.',
      ], answer: '1884 − 1871 = 13 years; 1884 is both Berlin\u2019s table and the Maxim gun\u2019s year — the engine aimed outward', figures: [] },
    ] },
  ] },
]

/* ---- 10. the lesson export ---- */
export const lessonWh802: Lesson = {
  id: 'wh-unifications-italy-germany',
  number: '8.2',
  title: 'Unifications: Italy and Germany',
  concepts: [
    'the ten-year double proclamation',
    'Young Italy and the idea track',
    'Cavour\u2019s French alliance of 1859',
    'Garibaldi\u2019s expedition of the Thousand',
    'the Zollverein\u2019s 37-year economic ground',
    'Bismarck\u2019s three wars over seven years',
    'the Hall of Mirrors proclamation at Versailles',
    'the kleindeutsch exclusion and the Rome gap',
  ],
  objectives: [
    'Recompute the double proclamation: 1871 − 1861 = 10 years between the Kingdom of Italy (1861) and the German Empire (18 January 1871), both carried by war under an aristocracy\u2019s flag',
    'Recompute Italy\u2019s three tracks: Young Italy 1831, Austria defeated 1859 (1859 − 1831 = 28), the Thousand 1860, Victor Emmanuel II proclaimed 1861 (1861 − 1859 = 2), Rome 1870 (1870 − 1861 = 9)',
    'Recompute Bismarck\u2019s ladder: Denmark 1864, Austria 1866 (1866 − 1864 = 2), France 1870 to 1871 (1870 − 1866 = 4), the whole span 1871 − 1864 = 7 with 2 + 4 = 6 inside',
    'Recompute the economic ground: the Zollverein 1834 to 1871 = 37 years, tariff barriers abolished and over thirty currencies cut to two before any war was fought',
    'Carry the honesty lines: kleindeutsch (Austria excluded in 1871), the Rome gap (1870 − 1861 = 9), the La Talia anecdote of peasant illiteracy, and Werner\u2019s 2.7 m × 2.7 m canvas of 1885 (1885 − 1871 = 14)',
    'Price the ledger and the hand-off: Sedan\u2019s 121,000 carried from chapter 7 as the Franco-Prussian war\u2019s price, and 1884 − 1871 = 13 from Versailles to Berlin\u2019s table — the engine turned outward',
  ],
  prerequisites: ['wh-nation-state-and-its-engines'],
  sources: ['wh-web-unifications', 'wh-ncert-canon', 'wh-survey-ground'],
  blocks: [
    ...openingBlocksB,
    ...italyBlocks,
    ...germanyBlocks,
    ...roadsBlocks,
    ...ledgerBlocksB,
    ...termsBlocksB,
    ...formulaBlocksB,
    ...quizBlocksB,
    ...exerciseBlocksB,
  ],
}

/* ================================================================== */
/* lesson 8.3 — from docs/research/wh-ch08-wip/part-wh803.ts            */
/* ================================================================== /* part-wh803 — seat 8.3 'The Scramble and the Age of Imperialism' (HSS RUN 13,
 * task 13-3, ORCHESTRATOR-WRITTEN after the wave, the solo relaunch and the
 * fast-tier retry all died empty — the RUN 12 precedent). Staged saves: helpers
 * + figures first, then the body sections, then quiz + exercises + the lesson
 * export. The palette is the 2284c81f DLD slate: 11 hexes, no warm palette
 * anywhere, authored DIRECTLY on slate. */

const c8C = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const f8C = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const wh8CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const wh8CTxt = (x: number, y: number, s: string, size = 13, color = c8C.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f8C}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const wh8CLine = (x1: number, y1: number, x2: number, y2: number, color = c8C.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const wh8CRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.6): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const wh8CBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const wh8CDot = (x: number, y: number, color = c8C.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const wh8CArrow = (x1: number, y1: number, x2: number, y2: number, color = c8C.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
/* amendment 16 badge: light disc, colour on the RING, dark ink number, radius >= 13 */
const wh8CBadge = (x: number, y: number, n: number | string, ring: string, r = 13): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c8C.white}" stroke="${ring}" stroke-width="2.5"/>` +
  wh8CTxt(x, y + 4.5, String(n), 12.5, c8C.ink, 'middle', '700')

/* wh8C figure functions                                               */

/* F1 — the 80-point climb: 10% (1870s) to 90% (1914)                  */
const wh8CF1 = (): string => {
  const b: string[] = []
  b.push(wh8CRect(20, 20, 700, 230, c8C.white, c8C.sep))
  b.push(wh8CTxt(370, 48, 'the 80-point climb: European control of African territory', 13.5, c8C.ink, 'middle', '700'))
  b.push(wh8CRect(80, 80, 80, 120, c8C.panel, c8C.mid, 1.6))
  b.push(wh8CTxt(120, 148, '10%', 12.5, c8C.ink, 'middle', '700'))
  b.push(wh8CTxt(120, 218, 'the 1870s', 11.5, c8C.mid))
  b.push(wh8CRect(560, 20 + 10, 80, 180, c8C.panel, c8C.amber, 1.6))
  b.push(wh8CTxt(600, 118, '90%', 12.5, c8C.ink, 'middle', '700'))
  b.push(wh8CTxt(600, 218, '1914', 11.5, c8C.mid))
  b.push(wh8CArrow(180, 120, 540, 120, c8C.amber, 2.5))
  b.push(wh8CTxt(360, 108, '90 − 10 = 80 points', 12.5, c8C.amber, 'middle', '700'))
  b.push(wh8CTxt(360, 146, '1914 − 1870 = 44 years', 12, c8C.ink))
  b.push(wh8CTxt(360, 170, 'Ethiopia and Liberia outside European control', 11.5, c8C.teal))
  return wh8CSvg(740, 250, 'The 80-point climb: a 10 percent bar for the European-controlled share of African territory in the 1870s against a 90 percent bar by 1914, the 80-point difference drawn over a 44-year arrow, with Ethiopia and Liberia named as the two territories outside European control', b)
}

/* F2 — the rationale-versus-census panel                              */
const wh8CF2 = (): string => {
  const b: string[] = []
  b.push(wh8CRect(20, 20, 700, 260, c8C.white, c8C.sep))
  b.push(wh8CTxt(370, 48, 'the rationale-versus-census panel: what was said, what was counted', 13.5, c8C.ink, 'middle', '700'))
  b.push(wh8CBox(45, 70, 320, 170, c8C.panel, c8C.green, 8))
  b.push(wh8CTxt(205, 95, 'the RATIONALES (what was said)', 12.5, c8C.green, 'middle', '700'))
  const said: Array<[string, string]> = [
    ['the civilising mission', 'Europe\u2019s duty, claimed in print'],
    ['Christianity carried', 'missions followed the flag'],
    ['markets and materials', 'the mills\u2019 appetite dressed as gift'],
  ]
  said.forEach(([t, d], i) => {
    b.push(wh8CBadge(75, 125 + i * 40, i + 1, c8C.green, 12))
    b.push(wh8CTxt(95, 122 + i * 40, t, 11.5, c8C.ink, 'start', '700'))
    b.push(wh8CTxt(95, 138 + i * 40, d, 11, c8C.mid, 'start'))
  })
  b.push(wh8CBox(385, 70, 320, 170, c8C.panel, c8C.red, 8))
  b.push(wh8CTxt(545, 95, 'the CENSUS (what was counted)', 12.5, c8C.red, 'middle', '700'))
  const counted: Array<[string, string]> = [
    ['10% \u2192 90%', 'the territory taken, 1870s to 1914'],
    ['5,250,000 dead', 'the famine of 1876 to 1878 in India alone'],
    ['450 million taels', 'China\u2019s indemnity after 1901'],
  ]
  counted.forEach(([t, d], i) => {
    b.push(wh8CBadge(415, 125 + i * 40, i + 1, c8C.red, 12))
    b.push(wh8CTxt(435, 122 + i * 40, t, 11.5, c8C.ink, 'start', '700'))
    b.push(wh8CTxt(435, 138 + i * 40, d, 11, c8C.mid, 'start'))
  })
  b.push(wh8CTxt(370, 250, 'the honest reading: judge empires by their census, not their rhetoric', 11.5, c8C.amber, 'middle', '700'))
  return wh8CSvg(740, 280, 'The rationale-versus-census panel: the left cell lists what imperialists said — the civilising mission, Christianity, markets — and the right cell lists what was counted — the 10 to 90 percent territory climb, the famine of 1876 to 1878 with 5.25 million dead, and the 450 million taels indemnity', b)
}

/* F3 — the 103-day conference clock                                   */
const wh8CF3 = (): string => {
  const b: string[] = []
  b.push(wh8CRect(20, 20, 700, 240, c8C.white, c8C.sep))
  b.push(wh8CTxt(370, 48, 'the 103-day conference: Berlin, 15 November 1884 to 26 February 1885', 13, c8C.ink, 'middle', '700'))
  const flags = ['Austria-Hungary', 'Belgium', 'Denmark', 'France', 'Germany', 'Great Britain', 'Italy', 'Netherlands', 'Ottoman Empire', 'Portugal', 'Russia', 'Spain', 'Sweden-Norway', 'USA']
  flags.forEach((f, i) => {
    const col = i < 7 ? 0 : 1
    const x = 60 + col * 330, y = 78 + (i % 7) * 20
    b.push(wh8CDot(x, y, c8C.green, 5))
    b.push(wh8CTxt(x + 12, y + 4, f, 11, c8C.ink, 'start'))
  })
  b.push(wh8CTxt(370, 226, '14 governments — and no African representative anywhere at the table', 12, c8C.red, 'middle', '700'))
  const x0 = 100, x1 = 640
  b.push(wh8CRect(x0, 196 - 34, x1 - x0, 16, c8C.panel, c8C.amber, 1.6))
  b.push(wh8CTxt(180, 172, '15 Nov 1884', 11, c8C.ink, 'start'))
  b.push(wh8CTxt(560, 172, '26 Feb 1885', 11, c8C.ink, 'start'))
  b.push(wh8CTxt(370, 162, '15 + 31 + 31 + 26 = 103 days', 11.5, c8C.amber, 'middle', '700'))
  return wh8CSvg(740, 260, 'The 103-day conference clock: the bar from 15 November 1884 to 26 February 1885, fourteen named governments as dots in two columns, and the honesty line that no African representative sat anywhere at the table', b)
}

/* F4 — the General Act's four rules                                   */
const wh8CF4 = (): string => {
  const b: string[] = []
  b.push(wh8CRect(20, 20, 700, 220, c8C.white, c8C.sep))
  b.push(wh8CTxt(370, 48, "the General Act's four rules", 13.5, c8C.ink, 'middle', '700'))
  const rules: Array<[number, number, string, string, string, string]> = [
    [45, 70, 'effective occupation', 'coastal claims count only if', 'governed, not merely named', c8C.green],
    [385, 70, 'the Congo basin neutral', 'free trade and shipping', 'for every signatory', c8C.teal],
    [45, 145, 'free navigation', 'the Congo and the Niger', 'open to all flags', c8C.teal],
    [385, 145, 'the slave trade forbidden', 'the Act\u2019s one moral clause,', 'paper without police', c8C.red],
  ]
  rules.forEach(([x, y, t, l1, l2, col], i) => {
    b.push(wh8CBox(x, y, 290, 62, c8C.panel, col, 8))
    b.push(wh8CBadge(x + 22, y + 24, i + 1, col, 13))
    b.push(wh8CTxt(x + 42, y + 28, t, 12, c8C.ink, 'start', '700'))
    b.push(wh8CTxt(x + 42, y + 45, l1, 11, c8C.mid, 'start'))
    b.push(wh8CTxt(x + 42, y + 58, l2, 11, c8C.mid, 'start'))
  })
  b.push(wh8CTxt(370, 205, 'Portugal\u2019s estuary claim vs Leopold II resolved — the pace \u201cgreatly accelerated\u201d after', 11.5, c8C.amber, 'middle', '700'))
  return wh8CSvg(740, 240, "The General Act's four rules: effective occupation for coastal claims, the neutral Congo basin with free trade and shipping, free navigation of the Congo and the Niger, and the slave trade forbidden — with the Portugal versus Leopold estuary resolution named beneath", b)
}

/* F5 — the Raj consolidation tower                                    */
const wh8CF5 = (): string => {
  const b: string[] = []
  b.push(wh8CRect(20, 20, 700, 250, c8C.white, c8C.sep))
  b.push(wh8CTxt(370, 48, 'the Raj consolidation tower: 1858 to 1877', 13.5, c8C.ink, 'middle', '700'))
  const floors: Array<[string, string, string]> = [
    ['1858', 'the Government of India Act — the Crown takes the Raj', '1869 − 1858 = 11'],
    ['1869', 'the Suez Canal opens — the artery through Egypt', '1876 − 1869 = 7'],
    ['1876 to 1878', 'the Great Famine — about 5,250,000 dead', '1877 − 1876 = 1'],
    ['1877', 'the Delhi Durbar — Victoria Empress, Qaisar-i-Hind', '1877 − 1858 = 19'],
  ]
  floors.forEach(([d, t, gap], i) => {
    const y = 70 + i * 44
    b.push(wh8CBox(70, y, 520, 36, i === 2 ? c8C.panel : c8C.panel, i === 2 ? c8C.red : i === 3 ? c8C.amber : c8C.teal, 6))
    b.push(wh8CBadge(95, y + 18, i + 1, i === 2 ? c8C.red : i === 3 ? c8C.amber : c8C.teal, 13))
    b.push(wh8CTxt(118, y + 15, d, 11.5, c8C.ink, 'start', '700'))
    b.push(wh8CTxt(118, y + 30, t, 11, c8C.mid, 'start'))
    b.push(wh8CTxt(655, y + 24, gap, 11, c8C.tealInk, 'start', '700'))
  })
  b.push(wh8CTxt(370, 236, 'the Raj\u2019s own ledger: artery and Durbar built while the famine ran', 11.5, c8C.amber, 'middle', '700'))
  return wh8CSvg(740, 260, 'The Raj consolidation tower: four dated floors — the Government of India Act of 1858, the Suez Canal of 1869, the Great Famine of 1876 to 1878 with about 5.25 million dead, and the Delhi Durbar of 1877 naming Victoria Qaisar-i-Hind — with the intervals 11, 7, 1 and 19 years marked beside', b)
}

/* F6 — the same-year engine: 1884                                     */
const wh8CF6 = (): string => {
  const b: string[] = []
  b.push(wh8CRect(20, 20, 700, 210, c8C.white, c8C.sep))
  b.push(wh8CTxt(370, 48, 'the same-year engine: 1884 armed the Scramble and set its rules', 13, c8C.ink, 'middle', '700'))
  b.push(wh8CBox(45, 70, 320, 100, c8C.panel, c8C.red, 8))
  b.push(wh8CTxt(205, 95, 'Maxim\u2019s machine gun, 1884', 12.5, c8C.ink, 'middle', '700'))
  b.push(wh8CTxt(205, 118, 'the first fully automatic weapon', 11, c8C.mid))
  b.push(wh8CTxt(205, 136, 'the conquest engine of ch.7\u2019s census', 11, c8C.mid))
  b.push(wh8CBox(385, 70, 320, 100, c8C.panel, c8C.green, 8))
  b.push(wh8CTxt(545, 95, 'Berlin\u2019s table, 1884', 12.5, c8C.ink, 'middle', '700'))
  b.push(wh8CTxt(545, 118, 'the rules of partition agreed', 11, c8C.mid))
  b.push(wh8CTxt(545, 136, '14 governments, 103 days', 11, c8C.mid))
  b.push(wh8CArrow(370, 120, 385, 120, c8C.amber, 2))
  b.push(wh8CTxt(370, 190, '1884 + 16 = 1900 — from the table to the Boxer siege', 12, c8C.amber, 'middle', '700'))
  return wh8CSvg(740, 230, 'The same-year engine: Maxim\u2019s 1884 machine gun on one panel and the 1884 Berlin table on the other, with the arrow from the table sixteen years forward to the Boxer siege of 1900', b)
}

/* F7 — the two exceptions panel                                       */
const wh8CF7 = (): string => {
  const b: string[] = []
  b.push(wh8CRect(20, 20, 700, 200, c8C.white, c8C.sep))
  b.push(wh8CTxt(370, 48, 'the two exceptions panel: 1914\u2019s honest count', 13.5, c8C.ink, 'middle', '700'))
  b.push(wh8CRect(60, 90, 620, 40, c8C.panel, c8C.mid, 1.6))
  b.push(wh8CTxt(370, 116, '90% European-controlled by 1914', 12, c8C.ink, 'middle', '700'))
  b.push(wh8CBox(120, 140, 180, 40, c8C.white, c8C.teal, 8))
  b.push(wh8CTxt(210, 164, 'Ethiopia — unconquered', 11.5, c8C.teal, 'middle', '700'))
  b.push(wh8CBox(440, 140, 180, 40, c8C.white, c8C.teal, 8))
  b.push(wh8CTxt(530, 164, 'Liberia — unconquered', 11.5, c8C.teal, 'middle', '700'))
  b.push(wh8CTxt(370, 196, '2 of the continent\u2019s states outside European control — the census\u2019s honest remainder', 11.5, c8C.amber, 'middle', '700'))
  return wh8CSvg(740, 220, 'The two exceptions panel: the 90 percent European-controlled bar of 1914 above two surviving unconquered states, Ethiopia and Liberia, named as the honest remainder of the Scramble', b)
}

/* ---- the opening + body sections ---- */

const openingBlocksC: Block[] = [
  { kind: 'heading', text: 'The 80-point climb: from 10 percent to 90' },
  { kind: 'para', text: 'Lesson 8.2 ended with the unifications — 1871\u2019s Germany and 1861\u2019s Italy built by the same state-power engine, and the bridge arithmetic named the direction of travel: 1884 − 1871 = 13 years from Versailles\u2019 proclamation to Bismarck convening Berlin\u2019s table. This lesson counts what the engine did when it pointed outward. The census opens it: in the 1870s, about 10 percent of African territory was controlled by European countries; by 1914, about 90 percent was. The climb is 90 − 10 = 80 points, run inside 1914 − 1870 = 44 years — and at the end of it, only Ethiopia and Liberia remained outside European control. No fact in modern history carries a cleaner numerator-denominator honesty: 80 points of territory in 44 years, 2 states unconquered out of a continent.' },
  { kind: 'para', text: 'The exam registers frame the same census. AP World History: Modern carries it as Unit 6, Consequences of Industrialization — topic 6.1 the rationales for imperialism, 6.2 state expansion, 6.3 indigenous responses, 6.4 global economic development, 6.5 economic imperialism — and the five topics are exactly this lesson\u2019s sections in exam order. NCERT\u2019s global-world chapters supply the artery and the colonial case; UPSC GS-I wants imperialism\u2019s phases and its consequences. Every one of those registers rewards dates, counts and named documents over adjectives — so this lesson pins every figure it uses, and the seven figures are arguments you can recompute: the 80-point climb, the rationale-versus-census panel, the 103-day conference clock, the General Act\u2019s four rules, the Raj consolidation tower, the same-year engine and the two exceptions panel. Hold the numbers and you hold the lesson.' },
  { kind: 'figure', caption: 'The 80-point climb: the European-controlled share of African territory drawn as a 10 percent bar for the 1870s against a 90 percent bar for 1914 — 90 − 10 = 80 points inside 1914 − 1870 = 44 years — with Ethiopia and Liberia named as the two territories outside European control at the end. The bar pair is the lesson\u2019s whole subject in one honest ratio.', svg: wh8CF1() },
]

const rationalesBlocks: Block[] = [
  { kind: 'heading', text: 'The rationales and the artery: why the engine pointed outward' },
  { kind: 'para', text: 'The rationales were industrial. Chapter 7\u2019s engines — the mills, the mines, the railways — had built a production machine that needed three things the island could not grow: raw materials it did not produce (cotton, rubber, palm oil, minerals), captive markets that would take its cloth and hardware, and outlets for accumulated capital that earned more abroad than at home. AP topic 6.1 prices each rationale honestly: the industrialising states expanded not because they were uniquely greedy but because the machine they had built consumed, and its owners competed for the inputs. The honest ledger writes the third line too: the \u201ccivilising mission\u201d and the carrying of Christianity were what imperialists SAID — the register the newspapers printed and the parliaments funded — and the census of what was actually taken is this lesson\u2019s yardstick against it.' },
  { kind: 'para', text: 'The artery that made the outward turn cheap was dug before the appetite peaked: the Suez Canal opened in November 1869 — 1885 − 1869 = 16 years from the canal to Berlin\u2019s table — cutting the Europe-to-Asia run around the Cape to a passage through Egypt, and making India minutes-closer in imperial time. Egypt itself slid toward British control as the canal\u2019s guarantor. The exploration-press engine ran beside it: David Livingstone, missing on the Zambezi and the Congo, was found by Henry Morton Stanley at Ujiji on 10 November 1871 — 1884 − 1871 = 13 years before the Berlin Conference — and the newspapers\u2019 serialization of the meeting sold millions of readers their first map of the interior. Exploration, printing and the artery together turned Africa from a coastline into an investment.' },
  { kind: 'para', text: 'The Raj was the model case of the artery\u2019s power, and its consolidation is counted in 8.3\u2019s own tower: the Government of India Act of 1858 — 21 & 22 Victoria c.106 — transferred the Company\u2019s conquests to the Crown a year after the 1857 revolt, with a Council of India of fifteen members to advise the Secretary of State; Lord Canning announced Queen Victoria\u2019s proclamation to \u201cthe Princes, Chiefs and Peoples of India\u201d on 1 November 1858. The Delhi Durbar of 1877 completed the theatre — Victoria proclaimed Empress of India, Qaisar-i-Hind — 1877 − 1858 = 19 years after the Act. Between the Act and the Durbar the artery opened (1869) and the famine ran (1876-78): the imperial state\u2019s greatest display and greatest failure share one 19-year ledger, and 8.4\u2019s responders will inherit both lines.' },
  { kind: 'figure', caption: 'The rationale-versus-census panel: the left cell lists what was said — the civilising mission, Christianity carried, markets and materials dressed as gifts — and the right cell lists what was counted — the 10 percent to 90 percent territory climb, the famine of 1876 to 1878 with about 5,250,000 dead in India alone, and China\u2019s 450 million taels indemnity after 1901. The rationale-versus-census panel is the lesson\u2019s honesty instrument: judge empires by their census, not their rhetoric.', svg: wh8CF2() },
]

const berlinBlocks: Block[] = [
  { kind: 'heading', text: 'The Berlin Conference counted: 103 days, 14 governments, no Africans' },
  { kind: 'para', text: 'The Scramble\u2019s legal instrument is the Berlin Conference, and its arithmetic is the exam\u2019s favorite. Convened by Otto von Bismarck — the unifier of 8.2, now hosting — it ran from 15 November 1884 to 26 February 1885: 15 + 31 + 31 + 26 = 103 days, spanning the year boundary 1884 to 1885. Fourteen governments sent representatives: Austria-Hungary, Belgium, Denmark, France, Germany, Great Britain, Italy, the Netherlands, the Ottoman Empire, Portugal, Russia, Spain, Sweden-Norway and the United States. The count that makes the conference honest to teach: no African representative sat anywhere at the table — a continent\u2019s partition settled by fourteen non-African governments in 103 days.' },
  { kind: 'para', text: 'The General Act\u2019s rules are four, and each is a pin. First, effective occupation: coastal claims counted only if actually governed — notification required, administration proved — the rule that turned paper claims into a race to build administrations and lit the pace \u201cgreatly accelerated\u201d after the Act. Second, the Congo River basin was held neutral with freedom of trade and shipping for all states in the basin — the compromise that resolved Portugal\u2019s estuary claim against Leopold II\u2019s, and handed the interior to the king\u2019s private venture. Third, free navigation of the Congo and of the Niger — the rivers opened to all flags. Fourth, the slave trade was forbidden — the Act\u2019s one moral clause, written by the same governments whose Indian famine ran concurrently and whose Congo venture would become the century\u2019s atrocity ledger. Rules, not morality, were the Act\u2019s business.' },
  { kind: 'para', text: 'The consequence line prices the Act: the pace of colonization greatly accelerated after 1885, and the 80-point climb of this lesson\u2019s opening is the acceleration measured — from the 1870s\u2019 10 percent to 1914\u2019s 90 percent, with the two exceptions holding out. The engine behind the acceleration is 8.3\u2019s own same-year arithmetic: the Berlin table sat in 1884 and Hiram Maxim\u2019s fully automatic machine gun was patented in 1884 — the same year armed the Scramble and set its rules. Count the reach: 1900 − 1884 = 16 years from the table to the Boxer siege, and 1914 − 1885 = 29 years from the General Act to the war that ends the first order. The Act\u2019s 103 days carry all three dates forward.' },
  { kind: 'figure', caption: 'The 103-day conference clock: the bar from 15 November 1884 to 26 February 1885 — 15 + 31 + 31 + 26 = 103 days across the year boundary — and the fourteen governments named as dots, with the honesty line printed beneath: no African representative anywhere at the table. The 103-day conference is the shortest bar in the chapter and the longest shadow.', svg: wh8CF3() },
  { kind: 'figure', caption: 'The General Act\u2019s four rules: effective occupation for coastal claims, the neutral Congo basin with free trade and shipping, free navigation of the Congo and the Niger, and the slave trade forbidden — four numbered cells, with Portugal\u2019s estuary claim versus Leopold II resolved and the pace \u201cgreatly accelerated\u201d named beneath. The General Act\u2019s four rules are what the exam means by \u201cthe rules of partition.\u201d', svg: wh8CF4() },
]

const rajBlocks: Block[] = [
  { kind: 'heading', text: 'The Raj\u2019s consolidation and the famine\u2019s price' },
  { kind: 'para', text: 'The Raj\u2019s ledger deserves its own count, because it is the case every Indian exam reads. The Government of India Act of 1858 — the statute 21 & 22 Victoria c.106 — ended Company rule after the 1857 revolt, created the fifteen-member Council of India, and put the Secretary of State for India into the British cabinet; Canning\u2019s proclamation of 1 November 1858 promised the princes their treaties \u201cscrupulously\u201d maintained. The consolidation then built its theatre: the Delhi Durbar of 1877 proclaimed Victoria Empress of India — Qaisar-i-Hind, the title the Library of Congress register pins — 1877 − 1858 = 19 years after the Act. The same 19-year window dug the artery: Suez opened in 1869, 11 years after the Act, and the passage through Egypt made the Raj governable in fortnightly time.' },
  { kind: 'para', text: 'The famine is the tower\u2019s honest floor. The Great Famine of 1876-1878 ran two years — 1878 − 1876 = 2 — and killed about 5,250,000 people, the relief offered at reduced wages and the doctrine of non-interference pricing the dead; 1876 − 1858 = 18 years from the Raj\u2019s founding proclamation to the famine\u2019s onset. The Durbar\u2019s year (1877) sits INSIDE the famine\u2019s window (1876-78) — the empire\u2019s grandest ceremony and its greatest preventable loss ran concurrently, which is exactly why the famine ledger belongs in every exam answer about the imperial age. The census honesty carries to Africa: the same governments that could not feed 5.25 million subjects in India were, in 1884-85, dividing a continent at a table with no Africans present.' },
  { kind: 'para', text: 'The same-year engine completes the consolidation\u2019s arithmetic. Maxim\u2019s gun of 1884 — chapter 7\u2019s conquest-engine pin — and Berlin\u2019s table of 1884 are the imperial age in one coincidence: the weapon that made 14 governments\u2019 rule enforceable at the cost of small expeditionary forces, and the rules that made the enforcement legal. Count the engine\u2019s reach forward: 1900 − 1884 = 16 years to the Boxer siege (8.4\u2019s subject), and 1914 − 1884 = 30 years to the war. The lesson\u2019s honest conclusion is arithmetic, not rhetoric: the Raj\u2019s tower, Berlin\u2019s 103 days, the 80-point climb and Maxim\u2019s patent are one machine\u2019s four outputs, dated 1858, 1884-85 and the 44-year climb between.' },
  { kind: 'figure', caption: 'The Raj consolidation tower: four dated floors — the Government of India Act of 1858 with its fifteen-member Council of India, the Suez Canal of 1869, the Great Famine of 1876-78 with about 5,250,000 dead, and the Delhi Durbar of 1877 naming Victoria Qaisar-i-Hind — the intervals 11, 7, 1 and 19 years marked beside, and the Durbar\u2019s year sitting inside the famine\u2019s window. The Raj consolidation tower is the empire\u2019s ledger drawn honestly: artery and theatre built while the famine ran.', svg: wh8CF5() },
  { kind: 'figure', caption: 'The same-year engine: Maxim\u2019s 1884 machine gun — the first fully automatic weapon, chapter 7\u2019s conquest-engine pin — and Berlin\u2019s 1884 table with its 14 governments and 103 days, drawn as one split panel; the arrow runs 1884 + 16 = 1900, from the table to the Boxer siege. The same-year engine is the lesson\u2019s thesis in one date: the year that armed the Scramble also set its rules.', svg: wh8CF6() },
]

const ledgerBlocksC: Block[] = [
  { kind: 'heading', text: 'The honest ledger: 80 points, 2 exceptions, one tension' },
  { kind: 'para', text: 'Assemble the lesson\u2019s census and its honesty in one ledger. Territory: 10 percent European-controlled in the 1870s, 90 percent by 1914 — 80 points in 44 years. Exceptions: Ethiopia and Liberia — 2 of the continent\u2019s states outside European control at the end, the honest remainder every map of 1914 must show. Instrument: the Berlin Conference\u2019s 103 days, 14 governments, four rules, no Africans. Enforcer: Maxim\u2019s 1884 gun, the same year\u2019s patent. Cost line: the famine of 1876-78\u2019s 5,250,000 dead inside the Raj\u2019s own 19-year consolidation. The tension accumulating toward 1914: 1914 − 1885 = 29 years from the General Act to the war that will end the first order — every partition, every protectorate and every indemnity of the age riding those 29 years into ch.9\u2019s subject.' },
  { kind: 'para', text: 'The exam register rewards exactly this construction. AP topic 6.2 wants the state expansion priced — answer with the 80-point climb, the Berlin rules and the two exceptions; topic 6.1 wants rationales — answer with the rationale-versus-census panel; topic 6.5 wants economic imperialism — answer with the artery, the canal and the famine\u2019s reduced-wage relief. NCERT\u2019s global-world chapters want the canal, the colonial case and the famine named with dates; UPSC GS-I wants the phases of imperialism and the Raj\u2019s structure — the 1858 Act\u2019s fifteen-member Council and the 1877 Durbar\u2019s Qaisar-i-Hind title are the statute-and-theatre pins. The hand-off to 8.4 is built into the ledger: every takeover counted above produced a response, and the responses — from the Brahmo of 1828 to the Boxer of 1900 — are the next lesson\u2019s census, opening with the same arithmetic: 1900 − 1828 = 72 years between the first response and the last.' },
  { kind: 'callout', tone: 'exam', title: 'Where this is examined — and the hand-off forward', text: 'AP Unit 6 carries this lesson\u2019s whole frame: 6.1 rationales — the rationale-versus-census panel; 6.2 state expansion — the 80-point climb, Berlin\u2019s 103 days and 14 governments, the two exceptions; 6.3 indigenous responses — the bridge to 8.4\u2019s census; 6.4 and 6.5 the economic development and economic-imperialism registers — the artery, the canal and the famine\u2019s price. NCERT\u2019s global-world line wants Suez 1869, the Raj\u2019s 1858 Act and 1877 Durbar, and the famine of 1876-78 with its counts. UPSC GS-I wants the phases of imperialism and the Raj\u2019s statute. The hand-off forward: 1900 − 1884 = 16 and 1914 − 1885 = 29 — the tension Berlin\u2019s table built breaks in ch.9, and 8.4 counts the answers first.' },
  { kind: 'para', text: 'The effective-occupation race deserves its mechanics read, because the rule\u2019s text explains the map\u2019s speed. A claim now needed administration: surveyors, resident commissioners, treaty posts, garrisons \u2014 and the man who had shown the powers how to build them was Henry Morton Stanley, hired by Leopold in 1879 to survey the Congo\u2019s navigable stretches, build roads and posts, and sign treaties with the chiefs along the banks under the philanthropic disguise of the International Association of the Congo. Count the disguise against the outcome: a private holding company presented to the fourteen governments as science and free trade became, inside one year of the Act\u2019s completion, the Congo Free State \u2014 the largest personal possession on earth. The race\u2019s arithmetic is the Act\u2019s: administration proved the claim, the claim triggered the neighbour\u2019s counter-claim, and 80 points of territory fell in 44 years.' },
  { kind: 'para', text: 'The reform press\u2019s counter-census is the Scramble\u2019s honest mirror, and its arithmetic is worth pinning. Edmund Dene Morel \u2014 the journalist who read the Congo\u2019s shipping manifests and saw guns going out while rubber came back with no return cargo anything like a free trade would buy \u2014 built the case with Roger Casement\u2019s consular report behind it, and the Congo Reform Association they seeded became the era\u2019s first large-scale human-rights movement. The campaign\u2019s outcome is the ledger\u2019s one intervention line: Belgium annexed the venture in 1908 \u2014 1908 \u2212 1885 = 23 years after the Act recognised it \u2014 ending the personal rule though not the colonial one. The honest lesson: the press could price an atrocity in public, and the price took twenty-three years to collect.' },
  { kind: 'para', text: 'The famine doctrine is the Raj\u2019s own honesty test, and the reduced-wage relief line deserves its full arithmetic. The relief offered during the 1876-78 famine was rationed at wages below the working rate on the theory that generous relief would weaken labour\u2019s discipline \u2014 the doctrine of non-interference priced in 5,250,000 dead, 1878 \u2212 1876 = 2 years of it, while the Durbar\u2019s spectacle ran its course in 1877. The exam question the doctrine answers is the economics one: AP topics 6.4 and 6.5 want the global economic development and economic-imperialism registers \u2014 capital\u2019s outlets, canal dues, the colonial reordering of trade \u2014 and the famine\u2019s relief arithmetic is the register\u2019s honest floor: the same administration that moved troops through Suez in fortnights could not move grain to its own districts in months. Count the canal\u2019s dues, count the relief\u2019s wages, and economic imperialism writes its own answer.' },
  { kind: 'para', text: 'The tension line closes the lesson\u2019s ledger with its own count. The Berlin Act\u2019s 103 days wrote the rules; Maxim\u2019s 1884 patent armed them; the 80-point climb executed them; and the crisis points \u2014 1900\u2019s siege, 1904-05\u2019s Japan-Russia war, the new century\u2019s Moroccan crises \u2014 accumulated inside 1914 \u2212 1885 = 29 years from the Act to the war that ends the first order. The honest reading is not that imperialism caused the war single-handedly \u2014 ch.9\u2019s causes are a bundle, not a line \u2014 but that the Scramble\u2019s 44-year climb built the rivalries, the alliances and the armed confidence the war spent. 80 points of territory, 2 exceptions, 103 days, 5.25 million dead, 450 million taels, 29 years to the war: the lesson\u2019s numbers ARE its argument.' },
  { kind: 'para', text: 'The canal\u2019s arithmetic deserves one more pin, because it is the exam\u2019s favorite economic register. The Suez route cut the London-to-Bombay run by about 7,000 kilometres against the Cape passage \u2014 the standard school-register figure \u2014 and the distance saved was charged for: every ton of the Raj\u2019s trade paid the canal\u2019s dues, every reinforcement moved through a waterway guarded as the empire\u2019s jugular, and Egypt\u2019s own slide into occupation followed the waterway\u2019s logic \u2014 the artery\u2019s guarantor became the artery\u2019s owner. Count the sequence: the canal opened in November 1869, 1885 \u2212 1869 = 16 years before the General Act, and the occupation of Egypt in 1882 \u2014 1882 \u2212 1869 = 13 years after the opening \u2014 is the artery\u2019s own partition, run before the rules were written. AP topic 6.5\u2019s economic imperialism is this arithmetic: trade\u2019s shortcut, priced and then possessed.' },
  { kind: 'para', text: 'The Adwa ledger carries one more pin for the exceptions\u2019 account. The battle\u2019s March 1896 date \u2014 1896 \u2212 1885 = 11 years after the General Act \u2014 falls inside the accelerated pace the Act promised, which sharpens the counter-example: while 80 points of the continent were falling elsewhere inside those 44 years, an African army was destroying a European one in the Horn. Menilek II\u2019s victory was followed by treaty recognition of Ethiopia\u2019s independence, and the exception held through 1914 and beyond \u2014 the census\u2019s 2 surviving to be counted at the war. The honest exam answer uses Adwa twice: as the proof that the Scramble\u2019s takeover was military and beatable, and as the response-register\u2019s bridge \u2014 8.4\u2019s responses were fought as well as thought, from Adwa\u2019s bayonets to the Boxer\u2019s siege.' },
  { kind: 'para', text: 'The Congo ledger is the General Act\u2019s honest cost line, and it deserves its own count. The Berlin table adjudicated Portugal\u2019s estuary claim against Leopold II\u2019s \u2014 and the resolution handed the interior to the king\u2019s private venture: the Congo Free State, recognised at the very conference whose Act had promised free trade and the slave trade\u2019s end. Leopold\u2019s venture ran from 1885 to 1908 as his personal possession \u2014 a territory some eighty times the size of Belgium \u2014 on a regime of forced labour for rubber and ivory whose consequences the reform press priced at an estimated ten million Congolese dead over twenty-two years; Belgium annexed the territory in 1908 only after the international campaign \u2014 the Congo Reform Association, the era\u2019s first large-scale human-rights movement \u2014 had made the abuses impossible for the respectable press to ignore. The honest ledger carries the number with its estimate honestly marked, and carries the lesson with it: the Act\u2019s moral clause and the Act\u2019s largest beneficiary were written by the same 103 days.' },
  { kind: 'para', text: 'The exceptions\u2019 proof is Ethiopia\u2019s, and it is the Scramble\u2019s one great counter-example: in March 1896 \u2014 1896 \u2212 1885 = 11 years after the General Act \u2014 Emperor Menilek II\u2019s army crushed an invading Italian force at Adwa, over 6,000 Italian and colonial troops killed and about 3,800 captured, and Italy\u2019s expansion checked for a generation. Adwa is why the two exceptions panel is honest history and not a courtesy: Ethiopia\u2019s independence was preserved by an African army\u2019s victory against a European one, the single decisive battlefield defeat any European power suffered in the Scramble\u2019s conquest phase. Liberia\u2019s exception ran on a different track \u2014 the settled free-black republic \u2014 but the lesson\u2019s arithmetic holds for both: at 1914, 2 of the continent\u2019s states stood outside European control, and one of them had won that status at the point of the bayonet at Adwa.' },
  { kind: 'figure', caption: 'The two exceptions panel: the 90 percent European-controlled bar of 1914 above the two surviving unconquered states \u2014 Ethiopia, preserved by Menilek II\u2019s March 1896 victory at Adwa (over 6,000 Italian and colonial troops killed), and Liberia, the settled free-black republic \u2014 the honest remainder of the Scramble. The two exceptions panel is the census\u2019s closing honesty: 2 of the continent\u2019s states outside European control, one by victory.', svg: wh8CF7() },
]

const termsBlocksC: Block[] = [
  { kind: 'terms', items: [
    { term: 'the Scramble for Africa', def: 'The 1870s-1914 partition of the continent measured by the 80-point climb — about 10 percent European-controlled in the 1870s to about 90 percent by 1914, with only Ethiopia and Liberia outside European control.' },
    { term: 'the Berlin Conference', def: 'The 103-day conference convened by Bismarck from 15 November 1884 to 26 February 1885 by 14 governments to settle the partition\u2019s rules — with no African representative at the table.' },
    { term: 'effective occupation', def: 'The General Act\u2019s first rule: a coastal claim counted only if actually governed — the rule that turned paper claims into a race to build administrations and greatly accelerated the pace after 1885.' },
    { term: 'the General Act', def: 'Berlin\u2019s output: effective occupation, the neutral Congo basin with free trade and shipping, free navigation of the Congo and the Niger, the slave trade forbidden, and the Portugal-Leopold estuary resolution.' },
    { term: 'the Suez Canal', def: 'The artery opened in November 1869 that cut the Europe-to-Asia run through Egypt — 16 years before Berlin\u2019s table and 11 years after the Raj\u2019s founding Act.' },
    { term: 'the Government of India Act 1858', def: 'The statute (21 & 22 Victoria c.106) that ended Company rule after the 1857 revolt, created the fifteen-member Council of India, and moved India under the Crown — Canning announcing Victoria\u2019s proclamation on 1 November 1858.' },
    { term: 'Qaisar-i-Hind', def: 'The title \u201cEmperor of India\u201d proclaimed for Victoria at the Delhi Durbar of 1877 — 19 years after the 1858 Act, inside the famine\u2019s 1876-78 window.' },
    { term: 'the Great Famine of 1876-78', def: 'The two-year famine that killed about 5,250,000 people under reduced-wage relief — 18 years after the Raj\u2019s founding and concurrent with the Durbar\u2019s year.' },
    { term: "Maxim's machine gun", def: 'Hiram Maxim\u2019s 1884 patent, the first fully automatic weapon — chapter 7\u2019s conquest engine and the same-year twin of Berlin\u2019s rules.' },
    { term: 'Ujiji, 10 November 1871', def: 'Where Stanley met Livingstone — the exploration-press engine\u2019s famous scoop, 13 years before the Berlin table it helped whet.' },
  ] },
]
const formulaBlocksC: Block[] = [
  { kind: 'formula', name: 'the 80-point climb', latex: '90\\% - 10\\% = 80,  1914 - 1870 = 44', note: 'European control of African territory from about 10 percent in the 1870s to about 90 percent by 1914 — 80 points inside 44 years, Ethiopia and Liberia the two exceptions' },
  { kind: 'formula', name: 'the 103-day conference', latex: '15 + 31 + 31 + 26 = 103 \\; \\text{days},  1885 - 1884 = 1', note: '15 November 1884 to 26 February 1885 — 14 governments, four rules, no African representative, and the year boundary inside one conference' },
  { kind: 'formula', name: 'the Raj intervals', latex: '1869 - 1858 = 11,  1877 - 1858 = 19,  1876 - 1858 = 18', note: 'the Act to the artery in 11 years, to the Durbar in 19, to the famine\u2019s onset in 18 — the consolidation ledger' },
  { kind: 'formula', name: 'the famine ledger', latex: '1878 - 1876 = 2,  5{,}250{,}000 \\; \\text{dead}', note: 'the Great Famine\u2019s two years and its honest price — concurrent with the Durbar\u2019s year, 1877 inside 1876-78' },
  { kind: 'formula', name: 'the same year', latex: '1884 = 1884,  1900 - 1884 = 16', note: 'Maxim\u2019s patent and Berlin\u2019s table in one year; the table to the Boxer siege in 16 — the engine and the rules dated together' },
]

/* ---- 8. quiz ---- */
const quizBlocksC: Block[] = [
  { kind: 'quiz', title: 'Self-check quiz', items: [
    { q: 'Berlin\u2019s first rule — a coastal claim counts only if actually governed, not merely named — is called …', options: [
      'effective occupation — notification required, administration proved',
      'the neutral basin doctrine',
      'free navigation of the Niger',
      'the estuary compromise',
    ], answer: 0, explain: 'Effective occupation is the General Act\u2019s first rule: paper claims count only where administration is proved. It turned the partition into a race to govern and made the pace \u201cgreatly accelerated\u201d after 1885. The neutral basin, free navigation and the estuary compromise are the Act\u2019s other clauses.' },
    { q: 'Who convened the conference that ran 15 November 1884 to 26 February 1885 — 103 days, 14 governments, no Africans? ', options: [
      'Leopold II, private king of the Congo venture',
      'Canning, announcing the 1858 proclamation',
      'Napoleon III, engineering the Italian alliance',
      'Otto von Bismarck — the unifier hosting the partition',
    ], answer: 3, explain: 'Bismarck convened the Berlin Conference — 15 November 1884 to 26 February 1885, 15 + 31 + 31 + 26 = 103 days, fourteen governments, no African representative. Leopold II was the claimant the conference adjudicated for, Canning\u2019s proclamation is 1858\u2019s Raj statute line, and Napoleon III is 1859\u2019s Italian alliance.' },
    { q: 'By 1914 the two African states outside European control were …', options: [
      'Egypt and Morocco, the canal states',
      'the Congo and the Niger basins',
      'Sierra Leone and the Gold Coast',
      'Ethiopia and Liberia — the census\u2019s honest remainder',
    ], answer: 3, explain: 'Ethiopia and Liberia are the two exceptions — the only African states outside European control when the 80-point climb ended at 90 percent in 1914. Every other territory was claimed, occupied or administered; the exceptions are the honest remainder every 1914 map shows.' },
    { q: 'Proclaimed at the Delhi Durbar of 1877 — 19 years after the 1858 Act — the title Victoria took was …', options: [
      'Rajadhiraja, the old Chola title',
      'Qaisar-i-Hind — Empress of India',
      'Kaiser-i-Hind of the Mughal line',
      'Padishah of the Company\u2019s heir',
    ], answer: 1, explain: 'The Delhi Durbar of 1877 proclaimed Victoria Empress of India — Qaisar-i-Hind. The interval is pinned: 1877 − 1858 = 19 years after the Government of India Act, and the Durbar\u2019s year sits inside the famine\u2019s 1876-78 window. The other titles are distractors from other empires\u2019 vocabularies.' },
    { q: 'Opened in November 1869 — 16 years before Berlin\u2019s table — the artery that made Asia minutes-closer to Europe is …', options: [
      'the Suez Canal — the passage through Egypt',
      'the trans-Siberian railway',
      'the Panama route of 1914',
      'the overland caravan road through Persia',
    ], answer: 0, explain: 'The Suez Canal opened in November 1869 and cut the Europe-to-Asia run through Egypt — 1885 − 1869 = 16 years from the artery to the partition\u2019s rules. The trans-Siberian is 1891\u2019s land line, Panama is 1914\u2019s, and the caravan road is the pre-1869 baseline the canal replaced.' },
  ] },
]

/* ---- 9. exercises ---- */
/* solution figures                                                    */

/* S1 — the 44-year span bars                                          */
const wh8CS1 = (): string => {
  const b: string[] = []
  b.push(wh8CRect(20, 20, 700, 200, c8C.white, c8C.sep))
  b.push(wh8CTxt(370, 46, 'the 44-year span bars: 1870 to 1914', 13, c8C.ink, 'middle', '700'))
  const scale = (y: number) => 70 + ((y - 1870) / 44) * 560
  b.push(wh8CRect(scale(1870), 66, scale(1914) - scale(1870), 30, c8C.panel, c8C.amber, 2))
  b.push(wh8CTxt((scale(1870) + scale(1914)) / 2, 86, 'the climb: 10% to 90% — 80 points', 12, c8C.ink, 'middle', '700'))
  ;[1870, 1885, 1914].forEach((y) => {
    b.push(wh8CDot(scale(y), 120, y === 1885 ? c8C.green : c8C.ink, 5))
    b.push(wh8CTxt(scale(y), 150, String(y), 11.5, c8C.mid))
  })
  b.push(wh8CTxt(scale(1885), 112, 'Berlin\u2019s Act', 11, c8C.green, 'middle', '700'))
  b.push(wh8CTxt(370, 185, '1914 − 1870 = 44 years; 90 − 10 = 80 points; 2 exceptions', 11.5, c8C.amber))
  return wh8CSvg(740, 220, 'The 44-year span bars: the climb from 10 percent European control in 1870 to 90 percent by 1914 drawn on the year axis, Berlin\u2019s 1885 General Act marked inside, and the two exceptions named', b)
}

/* S2 — the Berlin arithmetic board                                    */
const wh8CS2 = (): string => {
  const b: string[] = []
  b.push(wh8CRect(20, 20, 700, 200, c8C.white, c8C.sep))
  b.push(wh8CTxt(370, 46, 'the Berlin arithmetic board', 13, c8C.ink, 'middle', '700'))
  b.push(wh8CBadge(80, 90, '103', c8C.amber, 15))
  b.push(wh8CTxt(105, 94, 'days: 15 + 31 + 31 + 26', 11.5, c8C.ink, 'start'))
  b.push(wh8CBadge(80, 130, '14', c8C.green, 15))
  b.push(wh8CTxt(105, 134, 'governments at the table', 11.5, c8C.ink, 'start'))
  b.push(wh8CBadge(80, 170, '2', c8C.red, 15))
  b.push(wh8CTxt(105, 174, 'rivers named free: the Congo and the Niger', 11.5, c8C.ink, 'start'))
  b.push(wh8CTxt(430, 120, '1 year boundary: 1884 \u2192 1885', 11.5, c8C.teal, 'start'))
  b.push(wh8CTxt(430, 150, '0 African representatives', 12, c8C.red, 'start', '700'))
  b.push(wh8CTxt(430, 180, 'the board\u2019s honesty line', 11, c8C.mid, 'start'))
  return wh8CSvg(740, 220, 'The Berlin arithmetic board: badges for 103 days, 14 governments and 2 rivers named free, with the one year boundary and the zero African representatives as the honesty line', b)
}

/* S3 — the famine interval bars                                       */
const wh8CS3 = (): string => {
  const b: string[] = []
  b.push(wh8CRect(20, 20, 700, 210, c8C.white, c8C.sep))
  b.push(wh8CTxt(370, 46, 'the famine interval bars: 1876 to 1878', 13, c8C.ink, 'middle', '700'))
  b.push(wh8CRect(70, 66, 560, 30, c8C.panel, c8C.red, 2))
  b.push(wh8CTxt(350, 86, '1876 \u2192 1878: 2 years, about 5,250,000 dead', 12, c8C.ink, 'middle', '700'))
  b.push(wh8CRect(70, 116, 320, 30, c8C.panel, c8C.amber, 2))
  b.push(wh8CTxt(230, 136, '1876 \u2192 1877: the Durbar\u2019s year inside', 11.5, c8C.ink, 'middle', '700'))
  b.push(wh8CTxt(470, 136, '1877 − 1858 = 19', 11.5, c8C.teal, 'middle', '700'))
  b.push(wh8CTxt(70, 172, '1876 − 1858 = 18 — the famine\u2019s onset after the Raj\u2019s founding', 11.5, c8C.tealInk, 'start'))
  b.push(wh8CTxt(370, 196, 'the empire\u2019s theatre and its greatest loss ran concurrently', 11.5, c8C.amber))
  return wh8CSvg(740, 230, 'The famine interval bars: the two-year famine of 1876 to 1878 with about 5.25 million dead, the Durbar year of 1877 drawn inside the famine window, and the 19-year interval from the 1858 Act marked beside', b)
}

const exerciseBlocksC: Block[] = [
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Price the climb: European control ran about 10 percent in the 1870s and about 90 percent by 1914. Show the point difference and the span.', solution: [
        'Sol. Two subtractions price the Scramble.',
        'Now, the points: 90 − 10 = 80 points of territory taken.',
        'Then, the span: 1914 − 1870 = 44 years from the 1870s baseline to the war-year census.',
        'So, 80 points in 44 years — and only Ethiopia and Liberia outside European control at the end.',
        'Hence: the 80-point climb inside 44 years is the Scramble\u2019s whole census.',
      ], answer: '90 − 10 = 80 points; 1914 − 1870 = 44 years', figures: [] },
      { q: 'Price the artery: from the Suez Canal\u2019s opening in November 1869 to Berlin\u2019s table in November 1884. Show the interval.', solution: [
        'Sol. One subtraction dates the artery\u2019s head start.',
        'Now, the interval: 1885 − 1869 = 16 years from the canal\u2019s opening to the General Act\u2019s completion.',
        'So, the passage through Egypt ran sixteen years before the partition\u2019s rules were written.',
        'Hence: 16 years — the artery was dug while the appetite was forming.',
      ], answer: '1885 − 1869 = 16 years (Suez to the General Act)', figures: [] },
      { q: 'Price the Raj\u2019s theatre: from the Government of India Act of 1858 to the Delhi Durbar of 1877. Show the subtraction.', solution: [
        'Sol. One subtraction dates the consolidation.',
        'Now, the theatre: 1877 − 1858 = 19 years from the Crown\u2019s taking of India to Victoria\u2019s proclamation as Empress, Qaisar-i-Hind.',
        'So, the statute came first and the ceremony nineteen years later — consolidation\u2019s own rhythm.',
        'Hence: 19 years — and the Durbar\u2019s year sits inside the famine\u2019s 1876-78 window.',
      ], answer: '1877 − 1858 = 19 years (the 1858 Act to the Delhi Durbar)', figures: [] },
    ] },
    { level: 'L2', questions: [
      { q: 'Audit the Berlin Conference\u2019s length: opened 15 November 1884, closed 26 February 1885. Show the 103-day count and the year boundary.', solution: [
        'Sol. Month arithmetic gives the 103.',
        'Now, the parts: 15 days in November, 31 in December, 31 in January, 26 in February.',
        'Then, the sum: 15 + 31 + 31 + 26 = 103 days.',
        'Then, the boundary: the conference began in 1884 and closed in 1885 — 1885 − 1884 = 1, the year crossing inside one session.',
        'So, 103 days across a year boundary wrote the rules for 44 years of taking.',
        'Hence: 103 days, 14 governments, no African representative — the shortest bar, the longest shadow.',
      ], answer: '15 + 31 + 31 + 26 = 103 days; 1884 \u2192 1885 the year boundary; 14 governments', figures: [
        { caption: 'The 44-year span bars: the climb from 10 percent European control in 1870 to 90 percent by 1914 on the year axis, Berlin\u2019s 1885 General Act marked inside — 1914 − 1870 = 44 years and 90 − 10 = 80 points.', svg: wh8CS1() },
      ] },
      { q: 'Count the table: 14 governments attended the Berlin Conference. List five of them, name the continent absent, and give the rivers the Act opened.', solution: [
        'Sol. A census, an absence and two rivers.',
        'Now, five of the fourteen: Germany, Great Britain, France, Portugal, and the United States — with Austria-Hungary, Belgium, Denmark, Italy, the Netherlands, Ottoman Empire, Russia, Spain and Sweden-Norway the rest.',
        'Then, the absence: Africa — no African representative sat anywhere at the table.',
        'Then, the rivers: free navigation of the Congo and of the Niger was guaranteed to all flags.',
        'So, fourteen non-African governments partitioned a continent in 103 days and opened its two great rivers.',
        'Hence: the Berlin arithmetic board — 103 days, 14 governments, 2 rivers, 0 Africans.',
      ], answer: '14 governments (five named); Africa absent — 0 African representatives; the Congo and the Niger opened', figures: [
        { caption: 'The Berlin arithmetic board: badges for the 103 days, the 14 governments and the 2 rivers named free, with the year boundary and the zero African representatives as the honesty line.', svg: wh8CS2() },
      ] },
      { q: 'Work the Durbar-famine overlap: the Great Famine ran 1876 to 1878 and the Delhi Durbar fell in 1877. Show that the Durbar\u2019s year lies inside the famine\u2019s window, and give the famine\u2019s price.', solution: [
        'Sol. One containment test and one count.',
        'Now, the window: 1878 − 1876 = 2 years of famine, from the onset to the close.',
        'Then, the containment: 1876 ≤ 1877 ≤ 1878 — the Durbar\u2019s year lies inside the famine\u2019s window.',
        'Then, the price: about 5,250,000 dead under reduced-wage relief.',
        'So, the empire\u2019s grandest ceremony ran while its greatest preventable loss accumulated.',
        'Hence: the Durbar inside the famine — the honest floor of the Raj consolidation tower.',
      ], answer: '1878 − 1876 = 2 years; 1877 inside the window; about 5,250,000 dead', figures: [] },
    ] },
    { level: 'L3', questions: [
      { q: 'Run the Scramble chain: Ujiji 1871, Berlin 1884-85, the war 1914. Show the three intervals the chain gives.', solution: [
        'Sol. Three subtractions run the chain.',
        'Now, press to table: 1884 − 1871 = 13 years from Stanley\u2019s meeting with Livingstone at Ujiji to Berlin\u2019s convening.',
        'Then, table to Act: 1885 − 1884 = 1 — the conference spans one year boundary.',
        'Then, Act to war: 1914 − 1885 = 29 years from the General Act to the war that ends the first order.',
        'So, 13 years of exploration-press, 103 days of rules, 29 years of acceleration.',
        'Hence: 13, 1 and 29 — the chain from the newspaper scoop to the world\u2019s war.',
      ], answer: '1884 − 1871 = 13 (Ujiji to Berlin); 1885 − 1884 = 1 (the year boundary); 1914 − 1885 = 29 (Act to war)', figures: [] },
      { q: 'Run the Raj chain: Act 1858, artery 1869, famine onset 1876, Durbar 1877. Show all three gaps.', solution: [
        'Sol. Three gaps date the consolidation.',
        'Now, Act to artery: 1869 − 1858 = 11 years to the Suez Canal\u2019s opening.',
        'Then, artery to famine: 1876 − 1869 = 7 years to the famine\u2019s onset.',
        'Then, famine to Durbar: 1877 − 1876 = 1 year — the ceremony inside the catastrophe.',
        'So, 11, 7 and 1 — the consolidation tower\u2019s floors, with the famine as the honest floor.',
        'Hence: 11, 7, 1 and the 19-year total (1877 − 1858) — the Raj\u2019s own ledger.',
      ], answer: '1869 − 1858 = 11; 1876 − 1869 = 7; 1877 − 1876 = 1; total 1877 − 1858 = 19', figures: [] },
      { q: 'Work the famine arithmetic: two years, about 5,250,000 dead, the Raj founded 1858. Give the onset interval (1876 from 1858) and argue what the concurrency with the Durbar proves.', solution: [
        'Sol. One subtraction and one concurrency reading.',
        'Now, the onset interval: 1876 − 1858 = 18 years from the founding proclamation to the famine\u2019s first year.',
        'Then, the count: 1878 − 1876 = 2 years, about 5,250,000 dead.',
        'Then, the concurrency: 1876 ≤ 1877 ≤ 1878 — the Durbar\u2019s year inside the famine\u2019s window.',
        'So, the empire that could proclaim an Empress could not feed its subjects — the theatre and the loss share one ledger.',
        'Hence: 18 years to onset, 2 years of famine, 5.25 million dead — the census against the rhetoric.',
      ], answer: '1876 − 1858 = 18 (onset); 1878 − 1876 = 2 years; 5,250,000 dead; 1877 the Durbar inside', figures: [] },
    ] },
    { level: 'L4', questions: [
      { q: 'Argue the rationale-versus-census test: the imperial states SAID civilising mission and Christianity; they COUNTED 80 points of territory, 5.25 million famine dead and 450 million taels of indemnity. Using the panel\u2019s three counts, argue which side a historian must weigh.', solution: [
        'Sol. Three counts against two claims.',
        'Now, the claims: the civilising mission and the carrying of Christianity — the printed rationale the parliaments funded.',
        'Then, the counts: 90 − 10 = 80 points of African territory, 5,250,000 famine dead in the Raj\u2019s own window, and China\u2019s 450 million taels after 1901.',
        'Then, the test: rationales are words that cost nothing; counts are consequences that cost millions.',
        'So, the historian weighs the census — territory, dead and indemnity — because those are the outcomes the words produced.',
        'Hence: judge empires by their census, not their rhetoric — the panel\u2019s honesty line.',
      ], answer: 'the claims (civilising mission, Christianity) against the counts (80 points, 5.25 million dead, 450 million taels) — the census wins', figures: [] },
      { q: 'Argue the no-African honesty: 14 governments, 103 days, the General Act\u2019s four rules, and zero African representatives. Why does the absence matter more than the rules\u2019 text?', solution: [
        'Sol. One absence, four rules, one argument.',
        'Now, the absence: Africa\u2019s 0 representatives — the partition of a continent settled entirely by others.',
        'Then, the rules: effective occupation, the neutral basin, free navigation, the slave-trade clause — all written without the partitioned.',
        'Then, the proof of the absence\u2019s weight: the pace \u201cgreatly accelerated\u201d after 1885 — the rules worked exactly as their authors intended, on the authors\u2019 terms.',
        'So, the rules\u2019 text matters less than who wrote it: the absence produced acceleration, the partitioned produced nothing.',
        'Hence: 14 governments, 103 days, 0 Africans — the conference\u2019s arithmetic IS the imperial argument.',
      ], answer: '0 African representatives among 14 governments; the rules written by the partitioned\u2019s absentees; the accelerated pace proves whose interests the Act served', figures: [] },
    ] },
    { level: 'L5', questions: [
      { q: 'Assemble the Raj tower: Act 1858, artery 1869, famine 1876-78, Durbar 1877. Show every interval and argue the tower\u2019s honest conclusion.', solution: [
        'Sol. Four floors, three intervals, one conclusion.',
        'Now, the floors: 1858\u2019s Act (the fifteen-member Council of India), 1869\u2019s artery, 1876-78\u2019s famine, 1877\u2019s Durbar.',
        'Then, the intervals: 1869 − 1858 = 11; 1876 − 1869 = 7; 1877 − 1876 = 1; the whole 1877 − 1858 = 19.',
        'Then, the concurrency: the Durbar\u2019s year inside the famine\u2019s window, about 5,250,000 dead.',
        'So, the tower\u2019s honest conclusion: the Raj built its artery and its theatre while its subjects starved.',
        'Hence: 11, 7, 1, 19 — and the famine floor beneath the Durbar floor.',
      ], answer: '1869 − 1858 = 11; 1876 − 1869 = 7; 1877 − 1876 = 1; 1877 − 1858 = 19; the Durbar inside the famine', figures: [
        { caption: 'The famine interval bars: the two-year famine of 1876 to 1878 with about 5.25 million dead, the Durbar\u2019s year of 1877 drawn inside the famine window, and 1877 − 1858 = 19 marked beside.', svg: wh8CS3() },
      ] },
      { q: 'Argue the same-year engine: Maxim\u2019s patent and Berlin\u2019s table share 1884. Show the reach forward (16 and 30 years) and argue what the coincidence proves.', solution: [
        'Sol. One year, two pins, two reaches.',
        'Now, the year: 1884 = 1884 — Maxim\u2019s fully automatic gun patented, Berlin\u2019s rules agreed.',
        'Then, reach one: 1900 − 1884 = 16 years from the table to the Boxer siege — the armed order tested at Peking.',
        'Then, reach two: 1914 − 1884 = 30 years from the same year to the world war.',
        'So, the coincidence is a thesis: the year that armed the Scramble also legalized it — weapon and rules, one machine.',
        'Hence: 16 and 30 — the same-year engine\u2019s reach runs from Berlin\u2019s table to both the siege and the war.',
      ], answer: '1884 = 1884 (Maxim + Berlin); 1900 − 1884 = 16 (to the siege); 1914 − 1884 = 30 (to the war)', figures: [] },
    ] },
    { level: 'L6', questions: [
      { q: 'Run the honest-ledger test on the whole lesson: 80 points of territory, 2 exceptions, 103 days and 14 governments at the table, 5.25 million famine dead, 450 million taels of indemnity. Argue whether any rationale survives the census.', solution: [
        'Sol. Five counts, one verdict.',
        'Now, the territory count: 90 − 10 = 80 points in 44 years, Ethiopia and Liberia the only exceptions.',
        'Then, the instrument count: 103 days, 14 governments, 0 Africans, four rules.',
        'Then, the cost counts: 5,250,000 famine dead inside the Raj\u2019s 19-year window; China\u2019s 450 million taels after the 1901 protocol.',
        'Then, the test: a rationale survives only if its outcomes match its words — the words said duty, the outcomes ran to dead subjects and emptied treasuries.',
        'So, no rationale survives: the census is the verdict, and 8.4\u2019s responses are the answer the words provoked.',
        'Hence: the honest ledger — 80 points, 2 exceptions, 103 days, 5.25 million, 450 million taels; the rationale-versus-census panel stands.',
      ], answer: '80 points; 2 exceptions; 103 days and 14 governments with 0 Africans; 5.25 million dead; 450 million taels — no rationale survives the census', figures: [] },
      { q: 'Build the 8.4 bridge: Berlin\u2019s Act 1885 to the Boxer siege 1900 is 16 years; the first pinned response (the Brahmo, 1828) to the last (the Boxer, 1900) is 72 years. Show both spans and say which the bridge rides.', solution: [
        'Sol. Two spans and one bridge.',
        'Now, the empire\u2019s span: 1900 − 1884 = 16 years from the rules to the siege.',
        'Then, the response span: 1900 − 1828 = 72 years from the Brahmo Sabha\u2019s first assembly to the Boxer crisis.',
        'Then, the reading: the bridge rides the 72 — the responses began BEFORE Berlin\u2019s rules (1828 precedes 1884) and outlasted them.',
        'So, the colonised world did not wait for the Act to answer; the Act only sharpened the answer\u2019s urgency.',
        'Hence: 16 and 72 — the bridge rides the 72-year response span into 8.4.',
      ], answer: '1900 − 1884 = 16 (Act to siege); 1900 − 1828 = 72 (Brahmo to Boxer) — the bridge rides the 72', figures: [] },
    ] },
  ] },
]

/* ---- 10. the lesson export ---- */
export const lessonWh803: Lesson = {
  id: 'wh-scramble-and-age-of-imperialism',
  number: '8.3',
  title: 'The Scramble and the Age of Imperialism',
  concepts: [
    'the 80-point climb from 10 to 90',
    'the rationales versus the census',
    'the Berlin Conference\u2019s 103 days',
    'the General Act\u2019s four rules',
    'the Raj consolidation tower',
    'the famine of 1876-78',
    'the same-year engine of 1884',
    'Ethiopia and Liberia, the two exceptions',
  ],
  objectives: [
    'Recompute the climb: 90 − 10 = 80 points of African territory inside 1914 − 1870 = 44 years, with Ethiopia and Liberia the two outside European control',
    'Recompute the Berlin arithmetic: 15 November 1884 to 26 February 1885, 15 + 31 + 31 + 26 = 103 days, 14 governments, 0 African representatives, the four General Act rules',
    'Recompute the Raj intervals: 1869 − 1858 = 11 (Act to Suez), 1877 − 1858 = 19 (Act to Durbar, Qaisar-i-Hind), 1876 − 1858 = 18 (Act to famine onset)',
    'Recompute the famine ledger: 1878 − 1876 = 2 years, about 5,250,000 dead, the Durbar\u2019s 1877 inside the famine\u2019s window',
    'Recompute the same-year engine: Maxim\u2019s 1884 patent and Berlin\u2019s 1884 table, reaching 1900 − 1884 = 16 to the siege and 1914 − 1884 = 30 to the war',
    'Hold the honest ledger: the rationale-versus-census panel, the 103-day clock with no Africans, and the tension 1914 − 1885 = 29 from the Act to the war',
  ],
  prerequisites: ['wh-nation-state-and-its-engines', 'wh-unifications-italy-germany'],
  sources: ['wh-web-scramble', 'wh-ncert-canon', 'wh-survey-ground'],
  blocks: [
    ...openingBlocksC,
    ...rationalesBlocks,
    ...berlinBlocks,
    ...rajBlocks,
    ...ledgerBlocksC,
    ...termsBlocksC,
    ...formulaBlocksC,
    ...quizBlocksC,
    ...exerciseBlocksC,
  ],
}

/* ================================================================== */
/* lesson 8.4 — from docs/research/wh-ch08-wip/part-wh804.ts            */
/* ================================================================== /* part-wh804 — seat 8.4 'The Colonised World Responds' (HSS RUN 13, task 13-4).
 * Staged saves: helpers + figures first, then the body sections, then terms +
 * formula + quiz, then exercises + the lesson export. The palette is the DLD
 * slate: 11 hexes, no warm palette anywhere, authored DIRECTLY on slate. */

const c8D = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const f8D = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const wh8DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const wh8DTxt = (x: number, y: number, s: string, size = 13, color = c8D.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f8D}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const wh8DLine = (x1: number, y1: number, x2: number, y2: number, color = c8D.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const wh8DBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const wh8DRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.6): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const wh8DDot = (x: number, y: number, color = c8D.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const wh8DPoly = (pts: string, fill: string, stroke: string, sw = 1.6, dash = ''): string =>
  `<polygon points="${pts}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const wh8DArrow = (x1: number, y1: number, x2: number, y2: number, color = c8D.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
/* amendment 16 badge: light disc, colour on the RING, dark ink number, radius >= 13 */
const wh8DBadge = (x: number, y: number, n: number | string, ring: string, r = 13): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c8D.white}" stroke="${ring}" stroke-width="2.5"/>` +
  wh8DTxt(x, y + 4.5, String(n), 12.5, c8D.ink, 'middle', '700')

/* wh8D figure functions                                               */

/* F1 — the 72-year response span: 1828 Brahmo to 1900 Boxer, four modes */
const wh8DF1 = (): string => {
  const b: string[] = []
  b.push(wh8DBox(120, 14, 500, 44, c8D.panel, c8D.ink))
  b.push(wh8DTxt(370, 42, 'The 72-year response span: 1828 to 1900', 13, c8D.ink))
  b.push(wh8DTxt(90, 124, '1828', 11.5, c8D.ink))
  b.push(wh8DTxt(167, 124, '1839', 11.5, c8D.ink))
  b.push(wh8DTxt(370, 124, '1868', 11.5, c8D.ink))
  b.push(wh8DTxt(594, 124, '1900', 11.5, c8D.ink))
  b.push(wh8DTxt(629, 124, '1905', 11.5, c8D.orange))
  b.push(wh8DRect(90, 132, 504, 40, c8D.panel, c8D.tealInk, 2))
  b.push(wh8DRect(594, 132, 35, 40, c8D.white, c8D.orange, 2))
  b.push(wh8DBadge(90, 152, '1', c8D.green))
  b.push(wh8DBadge(167, 152, '2', c8D.amber))
  b.push(wh8DBadge(370, 152, '3', c8D.green))
  b.push(wh8DBadge(594, 152, '4', c8D.red))
  b.push(wh8DBadge(629, 152, '5', c8D.orange))
  b.push(wh8DLine(70, 186, 700, 186, c8D.ink, 2))
  b.push(wh8DLine(90, 186, 90, 194, c8D.ink, 1.4))
  b.push(wh8DLine(167, 186, 167, 194, c8D.ink, 1.4))
  b.push(wh8DLine(370, 186, 370, 194, c8D.ink, 1.4))
  b.push(wh8DLine(594, 186, 594, 194, c8D.ink, 1.4))
  b.push(wh8DLine(629, 186, 629, 194, c8D.orange, 1.4))
  b.push(wh8DTxt(90, 210, '1828', 11.5, c8D.ink))
  b.push(wh8DTxt(167, 210, '1839', 11.5, c8D.ink))
  b.push(wh8DTxt(370, 210, '1868', 11.5, c8D.ink))
  b.push(wh8DTxt(594, 210, '1900', 11.5, c8D.ink))
  b.push(wh8DTxt(629, 210, '1905', 11.5, c8D.orange))
  b.push(wh8DBox(110, 238, 520, 106, c8D.panel2, c8D.sep))
  b.push(wh8DTxt(130, 260, '1 · 1828 the Brahmo Sabha assembles: reform', 11.5, c8D.green, 'start', '700'))
  b.push(wh8DTxt(130, 279, '2 · 1839 the first Opium War opens: the takeover answered in war', 11.5, c8D.amber, 'start', '700'))
  b.push(wh8DTxt(130, 298, '3 · 1868 the Meiji Restoration: modernising', 11.5, c8D.green, 'start', '700'))
  b.push(wh8DTxt(130, 317, '4 · 1900 the Boxer Rebellion besieges the Legation Quarter: insurgent', 11.5, c8D.red, 'start', '700'))
  b.push(wh8DTxt(130, 336, '5 · 1905 swadeshi answers the Bengal partition: mass nationalist', 11.5, c8D.orange, 'start', '700'))
  b.push(wh8DTxt(370, 362, '1900 − 1828 = 72 years from the first response to the last', 12.5, c8D.teal, 'middle', '700'))
  return wh8DSvg(740, 372, 'The 72-year response span bar from the Brahmo Sabha of 1828 to the Boxer Rebellion of 1900, drawn to scale in years, with the four response modes marked at 1828 reform, 1839 war, 1868 modernising, 1900 insurgent and 1905 mass nationalist, and 1900 − 1828 = 72 named beneath', b)
}

/* F2 — the Opium humiliation clock: 1839-42 first war, 1839-60 row, 1866 Sun */
const wh8DF2 = (): string => {
  const b: string[] = []
  b.push(wh8DBox(120, 14, 500, 44, c8D.panel, c8D.ink))
  b.push(wh8DTxt(370, 42, 'The Opium humiliation clock: 1839 to 1866', 13, c8D.ink))
  b.push(wh8DTxt(100, 100, 'the first Opium War', 12, c8D.red, 'start', '700'))
  b.push(wh8DRect(100, 108, 54, 36, c8D.red, c8D.red, 1.6))
  b.push(wh8DTxt(166, 130, '1842 − 1839 = 3 years: the trade forced open, the Qing undermined', 12, c8D.ink, 'start'))
  b.push(wh8DRect(100, 168, 378, 36, c8D.panel, c8D.red, 2))
  b.push(wh8DTxt(289, 190, 'the two Opium Wars row: 1860 − 1839 = 21 years', 12, c8D.ink, 'middle', '700'))
  b.push(wh8DLine(586, 104, 586, 236, c8D.orange, 2, '5,3'))
  b.push(wh8DDot(586, 104, c8D.orange, 4.5))
  b.push(wh8DTxt(586, 92, 'Sun Yat-sen born, 1866', 11.5, c8D.orange))
  b.push(wh8DLine(80, 246, 700, 246, c8D.ink, 2))
  b.push(wh8DLine(100, 246, 100, 254, c8D.ink, 1.4))
  b.push(wh8DLine(154, 246, 154, 254, c8D.ink, 1.4))
  b.push(wh8DLine(478, 246, 478, 254, c8D.ink, 1.4))
  b.push(wh8DLine(586, 246, 586, 254, c8D.orange, 1.4))
  b.push(wh8DTxt(100, 272, '1839', 11.5, c8D.ink))
  b.push(wh8DTxt(154, 272, '1842', 11.5, c8D.ink))
  b.push(wh8DTxt(478, 272, '1860', 11.5, c8D.ink))
  b.push(wh8DTxt(586, 272, '1866', 11.5, c8D.orange))
  b.push(wh8DBox(110, 288, 520, 48, c8D.panel2, c8D.sep))
  b.push(wh8DTxt(370, 308, '1866 − 1842 = 24 years: the first war\u2019s end to the republican\u2019s birth', 11.5, c8D.ink))
  b.push(wh8DTxt(370, 326, 'three years of war, twenty-one of row, one generation of humiliation', 11.5, c8D.tealInk))
  return wh8DSvg(740, 350, 'The Opium humiliation clock: the first Opium War of 1839 to 1842 drawn as a 3-year bar, the two Opium Wars row of 1839 to 1860 drawn as a 21-year bar, and Sun Yat-sen born in 1866 marked 24 years after the first war ended', b)
}

/* F3 — the 55-day siege: month-split bar 10 + 31 + 14, 882 inside */
const wh8DF3 = (): string => {
  const b: string[] = []
  b.push(wh8DBox(120, 14, 500, 44, c8D.panel, c8D.ink))
  b.push(wh8DTxt(370, 42, 'The 55-day siege of the Legation Quarter, 1900', 13, c8D.ink))
  b.push(wh8DTxt(100, 108, '20 June', 11.5, c8D.ink))
  b.push(wh8DTxt(192, 108, '30 June', 11.5, c8D.ink))
  b.push(wh8DTxt(476, 108, '31 July', 11.5, c8D.ink))
  b.push(wh8DTxt(604, 108, '14 August', 11.5, c8D.ink))
  b.push(wh8DRect(100, 118, 92, 44, c8D.green, c8D.green, 1.6))
  b.push(wh8DRect(192, 118, 284, 44, c8D.amber, c8D.amber, 1.6))
  b.push(wh8DRect(476, 118, 128, 44, c8D.red, c8D.red, 1.6))
  b.push(wh8DTxt(146, 145, '10', 13, c8D.white, 'middle', '700'))
  b.push(wh8DTxt(334, 145, '31', 13, c8D.ink, 'middle', '700'))
  b.push(wh8DTxt(540, 145, '14', 13, c8D.white, 'middle', '700'))
  b.push(wh8DTxt(146, 180, 'June: 10 days', 11.5, c8D.ink))
  b.push(wh8DTxt(334, 180, 'July: 31 days', 11.5, c8D.ink))
  b.push(wh8DTxt(540, 180, 'August: 14 days', 11.5, c8D.ink))
  b.push(wh8DTxt(370, 210, '10 + 31 + 14 = 55 days under siege', 12.5, c8D.teal, 'middle', '700'))
  b.push(wh8DBox(110, 232, 520, 66, c8D.panel2, c8D.sep))
  b.push(wh8DTxt(370, 252, '473 foreign civilians + 409 soldiers = 882 inside the Quarter', 12, c8D.ink, 'middle', '700'))
  b.push(wh8DTxt(370, 272, 'the Eight-Nation Alliance relieves the siege; the court had backed the Boxers', 11.5, c8D.tealInk, 'middle'))
  b.push(wh8DTxt(370, 318, 'the Boxer Protocol follows on 7 September 1901: 1901 − 1900 = 1 year after the siege', 11.5, c8D.ink))
  return wh8DSvg(740, 340, 'The 55-day siege of the Legation Quarter as a month-split bar to scale: 10 June days, 31 July days and 14 August days make 10 + 31 + 14 = 55 days from 20 June to 14 August 1900, with 473 civilians plus 409 soldiers, 882 people, inside', b)
}

/* F4 — the Meiji ladder: 1853, 1868, 1872, 1889, 1894-95, 1904-05 */
const wh8DF4 = (): string => {
  const b: string[] = []
  b.push(wh8DBox(120, 14, 500, 44, c8D.panel, c8D.ink))
  b.push(wh8DTxt(370, 42, 'The Meiji ladder: 1853 to 1905', 13, c8D.ink))
  b.push(wh8DLine(84, 64, 84, 332, c8D.sep, 1.4))
  b.push(wh8DBadge(84, 84, '1', c8D.amber))
  b.push(wh8DTxt(112, 88, '1853', 13, c8D.ink, 'start', '700'))
  b.push(wh8DTxt(240, 88, 'Perry\u2019s black ships arrive; the treaty of 1854 follows', 12, c8D.tealInk, 'start'))
  b.push(wh8DTxt(700, 111, '1868 − 1853 = 15', 11.5, c8D.green, 'end', '700'))
  b.push(wh8DBadge(84, 130, '2', c8D.green))
  b.push(wh8DTxt(112, 134, '1868', 13, c8D.ink, 'start', '700'))
  b.push(wh8DTxt(240, 134, 'the Meiji Restoration: the shogun removed, Edo renamed Tokyo', 12, c8D.tealInk, 'start'))
  b.push(wh8DTxt(700, 157, '1872 − 1868 = 4', 11.5, c8D.teal, 'end', '700'))
  b.push(wh8DBadge(84, 176, '3', c8D.teal))
  b.push(wh8DTxt(112, 180, '1872', 13, c8D.ink, 'start', '700'))
  b.push(wh8DTxt(240, 180, 'compulsory education; the Tokyo to Yokohama railway', 12, c8D.tealInk, 'start'))
  b.push(wh8DTxt(700, 203, '17 more; 1889 − 1868 = 21 in all', 11.5, c8D.orange, 'end', '700'))
  b.push(wh8DBadge(84, 222, '4', c8D.orange))
  b.push(wh8DTxt(112, 226, '1889', 13, c8D.ink, 'start', '700'))
  b.push(wh8DTxt(240, 226, 'the Meiji Constitution on a restricted franchise', 12, c8D.tealInk, 'start'))
  b.push(wh8DTxt(700, 249, '1894 − 1889 = 5', 11.5, c8D.red, 'end', '700'))
  b.push(wh8DBadge(84, 268, '5', c8D.red))
  b.push(wh8DTxt(112, 272, '1894 to 1895', 13, c8D.ink, 'start', '700'))
  b.push(wh8DTxt(240, 272, 'the Japan-China War: the first victory', 12, c8D.tealInk, 'start'))
  b.push(wh8DTxt(700, 295, '1905 − 1894 = 11 between the victories', 11.5, c8D.amber, 'end', '700'))
  b.push(wh8DBadge(84, 314, '6', c8D.amber))
  b.push(wh8DTxt(112, 318, '1904 to 1905', 13, c8D.ink, 'start', '700'))
  b.push(wh8DTxt(240, 318, 'the Japan-Russia War: the second victory', 12, c8D.tealInk, 'start'))
  b.push(wh8DBox(110, 342, 520, 38, c8D.panel2, c8D.sep))
  b.push(wh8DTxt(370, 366, '1868 − 1853 = 15, 1872 − 1868 = 4, 1889 − 1868 = 21; 1905 − 1894 = 11', 12, c8D.ink, 'middle', '700'))
  return wh8DSvg(740, 396, 'The Meiji ladder as six badge rungs from 1853 Perry to 1904 to 1905, with each interval named: 15 years to the 1868 Restoration, 4 to the schools and railway of 1872, 21 in all to the 1889 Constitution, and 11 years between the Japan-China and Japan-Russia victories', b)
}

/* F5 — the four response modes panel */
const wh8DF5 = (): string => {
  const b: string[] = []
  b.push(wh8DBox(120, 14, 500, 44, c8D.panel, c8D.ink))
  b.push(wh8DTxt(370, 42, 'The four response modes panel', 13, c8D.ink))
  b.push(wh8DBox(26, 76, 160, 160, c8D.panel, c8D.green, 2))
  b.push(wh8DTxt(106, 100, 'REFORM', 12.5, c8D.green, 'middle', '700'))
  b.push(wh8DTxt(106, 124, 'the Brahmo Sabha', 11.5, c8D.ink, 'middle', '700'))
  b.push(wh8DTxt(106, 150, '20 August 1828', 14, c8D.ink, 'middle', '700'))
  b.push(wh8DTxt(106, 176, 'Rammohun Roy opens', 11.5, c8D.tealInk, 'middle'))
  b.push(wh8DTxt(106, 194, 'the Bengal Renaissance', 11.5, c8D.tealInk, 'middle'))
  b.push(wh8DBox(202, 76, 160, 160, c8D.panel, c8D.green, 2))
  b.push(wh8DTxt(282, 100, 'MODERNISING', 12.5, c8D.green, 'middle', '700'))
  b.push(wh8DTxt(282, 124, 'the Meiji Restoration', 11.5, c8D.ink, 'middle', '700'))
  b.push(wh8DTxt(282, 150, '1868', 14, c8D.ink, 'middle', '700'))
  b.push(wh8DTxt(282, 176, 'Edo becomes Tokyo;', 11.5, c8D.tealInk, 'middle'))
  b.push(wh8DTxt(282, 194, 'schools and rails by 1872', 11.5, c8D.tealInk, 'middle'))
  b.push(wh8DBox(378, 76, 160, 160, c8D.panel, c8D.red, 2))
  b.push(wh8DTxt(458, 100, 'INSURGENT', 12.5, c8D.red, 'middle', '700'))
  b.push(wh8DTxt(458, 124, 'the Boxer Rebellion', 11.5, c8D.ink, 'middle', '700'))
  b.push(wh8DTxt(458, 150, '1900', 14, c8D.ink, 'middle', '700'))
  b.push(wh8DTxt(458, 176, 'the 55-day siege of', 11.5, c8D.tealInk, 'middle'))
  b.push(wh8DTxt(458, 194, 'the Legation Quarter', 11.5, c8D.tealInk, 'middle'))
  b.push(wh8DBox(554, 76, 160, 160, c8D.panel, c8D.orange, 2))
  b.push(wh8DTxt(634, 100, 'MASS NATIONALIST', 12.5, c8D.orange, 'middle', '700'))
  b.push(wh8DTxt(634, 124, 'swadeshi', 11.5, c8D.ink, 'middle', '700'))
  b.push(wh8DTxt(634, 150, '1905 to 1911', 14, c8D.ink, 'middle', '700'))
  b.push(wh8DTxt(634, 176, 'the Bengal partition', 11.5, c8D.tealInk, 'middle'))
  b.push(wh8DTxt(634, 194, 'answered by home cloth', 11.5, c8D.tealInk, 'middle'))
  b.push(wh8DTxt(370, 262, 'no single mode suffices: four answers across 1905 − 1828 = 77 years', 12.5, c8D.teal, 'middle', '700'))
  b.push(wh8DTxt(370, 284, 'reform inside the system, modernising beside it, insurgency against it, the nation mobilised', 11.5, c8D.mid))
  return wh8DSvg(740, 320, 'The four response modes panel: reform at the Brahmo Sabha of 20 August 1828, modernising at the Meiji Restoration of 1868, insurgent at the Boxer Rebellion of 1900 and mass nationalist at swadeshi of 1905 to 1911, each pinned to its date', b)
}

/* F6 — the 13-year threshold bar: 1901 protocol to 1914, 86 years beneath */
const wh8DF6 = (): string => {
  const b: string[] = []
  b.push(wh8DBox(120, 14, 500, 44, c8D.panel, c8D.ink))
  b.push(wh8DTxt(370, 42, 'The 13-year threshold bar: 1901 to 1914', 13, c8D.ink))
  b.push(wh8DTxt(347, 100, '1914 − 1901 = 13 years from the Boxer Protocol to Sarajevo', 12.5, c8D.red, 'middle', '700'))
  b.push(wh8DPoly('594,100 601,116 587,116', c8D.red, c8D.red, 1.6))
  b.push(wh8DRect(100, 120, 494, 46, c8D.panel, c8D.red, 2))
  b.push(wh8DArrow(112, 143, 582, 143, c8D.red, 2))
  b.push(wh8DDot(100, 143, c8D.red, 5))
  b.push(wh8DDot(594, 143, c8D.red, 5))
  b.push(wh8DLine(100, 166, 100, 174, c8D.ink, 1.4))
  b.push(wh8DLine(594, 166, 594, 174, c8D.ink, 1.4))
  b.push(wh8DTxt(100, 190, '1901', 11.5, c8D.ink))
  b.push(wh8DTxt(594, 190, '1914', 11.5, c8D.ink))
  b.push(wh8DTxt(100, 208, 'the Boxer Protocol', 11.5, c8D.red, 'start'))
  b.push(wh8DTxt(594, 208, 'Sarajevo', 11.5, c8D.red, 'middle'))
  b.push(wh8DTxt(370, 228, '1914 − 1828 = 86 years from the Brahmo to the threshold', 11.5, c8D.green, 'middle', '700'))
  b.push(wh8DRect(100, 236, 540, 24, c8D.white, c8D.sep, 1.6))
  b.push(wh8DDot(100, 248, c8D.green, 4.5))
  b.push(wh8DDot(640, 248, c8D.green, 4.5))
  b.push(wh8DLine(100, 260, 100, 268, c8D.ink, 1.4))
  b.push(wh8DLine(288, 260, 288, 268, c8D.ink, 1.4))
  b.push(wh8DLine(558, 260, 558, 268, c8D.ink, 1.4))
  b.push(wh8DLine(640, 260, 640, 268, c8D.ink, 1.4))
  b.push(wh8DTxt(100, 286, '1828', 11.5, c8D.ink))
  b.push(wh8DTxt(288, 286, '1858', 11.5, c8D.ink))
  b.push(wh8DTxt(558, 286, '1901', 11.5, c8D.ink))
  b.push(wh8DTxt(640, 286, '1914', 11.5, c8D.ink))
  b.push(wh8DTxt(370, 312, 'the tension breaks in 1914: chapter 9, the world wars, opens next', 12, c8D.ink, 'middle', '700'))
  return wh8DSvg(740, 330, 'The 13-year threshold bar from the Boxer Protocol of 1901 to Sarajevo in 1914 with 1914 − 1901 = 13, above a thinner 86-year bar from the Brahmo Sabha of 1828 to the threshold, 1914 − 1828 = 86', b)
}

/* solution figures                                                    */

/* S1 — the siege month-board: 10 + 31 + 14 = 55 */
const wh8DS1 = (): string => {
  const b: string[] = []
  b.push(wh8DBox(160, 14, 440, 44, c8D.panel, c8D.ink))
  b.push(wh8DTxt(380, 42, 'The siege month-board: 10 + 31 + 14', 13, c8D.ink))
  b.push(wh8DRect(40, 130, 110, 60, c8D.green, c8D.green, 1.6))
  b.push(wh8DTxt(95, 155, 'JUNE', 12, c8D.white, 'middle', '700'))
  b.push(wh8DTxt(95, 175, '10 days', 12, c8D.white, 'middle', '700'))
  b.push(wh8DTxt(163, 168, '+', 14.5, c8D.ink, 'middle', '700'))
  b.push(wh8DRect(188, 130, 250, 60, c8D.amber, c8D.amber, 1.6))
  b.push(wh8DTxt(313, 155, 'JULY', 12, c8D.ink, 'middle', '700'))
  b.push(wh8DTxt(313, 175, '31 days', 12, c8D.ink, 'middle', '700'))
  b.push(wh8DTxt(451, 168, '+', 14.5, c8D.ink, 'middle', '700'))
  b.push(wh8DRect(476, 130, 150, 60, c8D.red, c8D.red, 1.6))
  b.push(wh8DTxt(551, 155, 'AUGUST', 12, c8D.white, 'middle', '700'))
  b.push(wh8DTxt(551, 175, '14 days', 12, c8D.white, 'middle', '700'))
  b.push(wh8DTxt(639, 168, '=', 14.5, c8D.ink, 'middle', '700'))
  b.push(wh8DRect(658, 130, 78, 60, c8D.panel, c8D.tealInk, 2))
  b.push(wh8DTxt(697, 157, '55', 14, c8D.teal, 'middle', '700'))
  b.push(wh8DTxt(697, 177, 'days', 11.5, c8D.ink, 'middle'))
  b.push(wh8DTxt(380, 224, 'the Legation Quarter besieged from 20 June to 14 August 1900', 12, c8D.ink))
  b.push(wh8DTxt(380, 246, '473 foreign civilians + 409 soldiers = 882 inside', 12, c8D.teal, 'middle', '700'))
  b.push(wh8DTxt(380, 268, 'the Eight-Nation Alliance fights through and relieves the Quarter', 11.5, c8D.ink))
  b.push(wh8DTxt(380, 290, 'the Boxer Protocol follows on 7 September 1901: 450 million taels of fine silver', 11.5, c8D.ink))
  return wh8DSvg(760, 330, 'The siege month-board: three day-boards for June with 10 days, July with 31 and August with 14, summed as 10 + 31 + 14 = 55 days for the siege of 20 June to 14 August 1900, with 473 plus 409 equals 882 inside and the Protocol that followed', b)
}

/* S2 — the Meiji interval bars: 15 / 4 / 21 / 11 */
const wh8DS2 = (): string => {
  const b: string[] = []
  b.push(wh8DBox(160, 14, 420, 44, c8D.panel, c8D.ink))
  b.push(wh8DTxt(370, 42, 'The Meiji interval bars: 15, 4, 21, 11', 13, c8D.ink))
  b.push(wh8DTxt(152, 115, 'Perry to the Restoration', 11.5, c8D.ink, 'end'))
  b.push(wh8DRect(160, 96, 150, 30, c8D.green, c8D.green, 1.6))
  b.push(wh8DTxt(320, 115, '1868 − 1853 = 15', 12, c8D.green, 'start', '700'))
  b.push(wh8DTxt(152, 159, 'Restoration to schools and rails', 11.5, c8D.ink, 'end'))
  b.push(wh8DRect(160, 140, 40, 30, c8D.teal, c8D.teal, 1.6))
  b.push(wh8DTxt(210, 159, '1872 − 1868 = 4', 12, c8D.teal, 'start', '700'))
  b.push(wh8DTxt(152, 203, 'Restoration to the Constitution', 11.5, c8D.ink, 'end'))
  b.push(wh8DRect(160, 184, 210, 30, c8D.orange, c8D.orange, 1.6))
  b.push(wh8DTxt(380, 203, '1889 − 1868 = 21', 12, c8D.orange, 'start', '700'))
  b.push(wh8DTxt(152, 247, 'victory to victory, 1895 to 1905', 11.5, c8D.ink, 'end'))
  b.push(wh8DRect(160, 228, 110, 30, c8D.red, c8D.red, 1.6))
  b.push(wh8DTxt(280, 247, '1905 − 1894 = 11', 12, c8D.red, 'start', '700'))
  b.push(wh8DLine(160, 90, 160, 264, c8D.sep, 1.4, '4,3'))
  b.push(wh8DBox(110, 286, 520, 40, c8D.panel2, c8D.sep))
  b.push(wh8DTxt(370, 302, 'bars left-aligned on one baseline, lengths to scale in years', 11.5, c8D.ink))
  b.push(wh8DTxt(370, 320, 'modernisation fast (4), the constitution slower (21), the victories 11 apart', 11.5, c8D.tealInk))
  return wh8DSvg(740, 340, 'The Meiji interval bars drawn from a common baseline with lengths to scale: 1868 − 1853 = 15 from Perry to the Restoration, 1872 − 1868 = 4 to schools and the first railway, 1889 − 1868 = 21 to the Constitution, and 1905 − 1894 = 11 between the victories', b)
}

/* S3 — the India span board: 1828 to 1858 (30), 1905 (77), 1905 to 1911 (6) */
const wh8DS3 = (): string => {
  const b: string[] = []
  b.push(wh8DBox(160, 14, 420, 44, c8D.panel, c8D.ink))
  b.push(wh8DTxt(370, 42, 'The India span board: 30, 77, 6', 13, c8D.ink))
  b.push(wh8DTxt(142, 115, 'the Brahmo to the Raj', 11.5, c8D.ink, 'end'))
  b.push(wh8DRect(150, 96, 180, 30, c8D.green, c8D.green, 1.6))
  b.push(wh8DTxt(340, 115, '1858 − 1828 = 30', 12, c8D.green, 'start', '700'))
  b.push(wh8DTxt(142, 165, 'the Brahmo to swadeshi', 11.5, c8D.ink, 'end'))
  b.push(wh8DRect(150, 146, 462, 30, c8D.teal, c8D.teal, 1.6))
  b.push(wh8DTxt(622, 165, '1905 − 1828 = 77', 12, c8D.teal, 'start', '700'))
  b.push(wh8DTxt(142, 215, 'swadeshi\u2019s run', 11.5, c8D.ink, 'end'))
  b.push(wh8DRect(612, 196, 36, 30, c8D.orange, c8D.orange, 1.6))
  b.push(wh8DTxt(736, 190, '1911 − 1905 = 6', 12, c8D.orange, 'end', '700'))
  b.push(wh8DLine(80, 250, 700, 250, c8D.ink, 2))
  b.push(wh8DLine(150, 250, 150, 258, c8D.ink, 1.4))
  b.push(wh8DLine(330, 250, 330, 258, c8D.ink, 1.4))
  b.push(wh8DLine(612, 250, 612, 258, c8D.ink, 1.4))
  b.push(wh8DLine(648, 250, 648, 258, c8D.orange, 1.4))
  b.push(wh8DTxt(150, 276, '1828', 11.5, c8D.ink))
  b.push(wh8DTxt(330, 276, '1858', 11.5, c8D.ink))
  b.push(wh8DTxt(612, 276, '1905', 11.5, c8D.ink))
  b.push(wh8DTxt(648, 276, '1911', 11.5, c8D.orange))
  b.push(wh8DBox(110, 294, 520, 40, c8D.panel2, c8D.sep))
  b.push(wh8DTxt(370, 310, '30 years of reform before the Crown took over; 6 years of swadeshi', 11.5, c8D.ink))
  b.push(wh8DTxt(370, 328, '77 years from the Brahmo Sabha\u2019s first assembly to the partition\u2019s answer', 11.5, c8D.tealInk))
  return wh8DSvg(740, 350, 'The India span board: 1858 − 1828 = 30 years from the Brahmo Sabha to the Raj, 1905 − 1828 = 77 years from the Brahmo to swadeshi, and 1911 − 1905 = 6 years of the swadeshi movement, bars drawn to scale on one time axis', b)
}

/* ---- 1. the opening ---- */
const openingBlocksD: Block[] = [
  { kind: 'heading', text: 'The response census: 72 years of answers' },
  { kind: 'para', text: 'Lesson 8.3 ended with the takeover system at its height: territories annexed, markets forced, and the old states of Asia pressed by the same machinery of gunboats and treaties. This lesson is the answer sheet. Every takeover produced a response, and the census opens with two dates: the Brahmo Sabha\u2019s first assembly on 20 August 1828 and the Boxer Rebellion\u2019s siege of the Legation Quarter in 1900. Between them lies 1900 − 1828 = 72 years — the 72-year response span this lesson counts, from the first organised reform body in Bengal to the last armed rising in Beijing. The span is the lesson\u2019s clock: every response named in what follows has a pinned date on it, and every interval between the dates can be recomputed in your head.' },
  { kind: 'para', text: 'The honest frame is that the answers came in four different keys. Reform: the Brahmo Sabha, assembled by Rammohun Roy with Dwarkanath Tagore, worked inside the system\u2019s own language of religion and law. Modernising: Japan\u2019s Meiji Restoration of 1868 — 1868 − 1853 = 15 years after Perry\u2019s ships — copied the rival\u2019s schools, railways and constitutions at speed. Insurgent: the Boxer Rebellion of 1900 turned on the foreigners themselves and drew the punishment of the Protocol. Mass nationalist: swadeshi, from the Bengal partition of 1905 to 1911 — 1911 − 1905 = 6 years of boycott and home cloth, and 1905 − 1828 = 77 years after the Brahmo — mobilised a whole province. No single mode sufficed; this lesson holds all four, and holds their costs honestly.' },
  { kind: 'para', text: 'The exam registers name this material plainly. NCERT\u2019s class X India and the Contemporary World carries it as chapters 1 and 2 — nationalism in Europe and nationalism in India — while class XI\u2019s Themes in World History rows the wider Asian frame on its timeline, from the two Opium Wars of 1839 to 1860 to the Meiji Constitution of 1889; AP World History: Modern treats the register as topic 6.3, Indigenous Responses to State Expansion; UPSC GS-I asks for the responses to imperialism as a list with dates. Every one of those registers rewards the same discipline: named answers, pinned dates, recomputed intervals. So this lesson pins everything — the 3 years of the first Opium War, the 21-year row, the 55-day siege, the 15, 4, 21 and 11 of the Meiji ladder, the 30, 77 and 6 of the India spans — and the six figures are arguments you can recompute, not illustrations you must memorise.' },
  { kind: 'para', text: 'One honesty rule governs the whole census: a response is not a virtue. The Boxers\u2019 xenophobia was real, and the Qing court hijacked their movement for its own ends; Japan\u2019s modernisation built an empire on the very logic of force it had suffered; even the reformers of Bengal spoke for a thin, educated elite. The census counts answers, not virtues — and the ledger at the close adds up what each answer cost. Hold that rule and the 72-year span reads cleanly: a system that pressed on every part of life drew answers in every part of life, from a prayer-house reform in Calcutta to a besieged legation street in Beijing.' },
  { kind: 'figure', caption: 'The response census drawn to scale in years: the bar runs from the Brahmo Sabha\u2019s first assembly of 20 August 1828 to the Boxer Rebellion of 1900, and 1900 − 1828 = 72 years — the 72-year response span this lesson counts. The four modes sit along it at their pinned dates, reform at 1828, modernising at 1868, insurgent at 1900, with swadeshi\u2019s mass nationalism just past the bar at 1905, where 1905 − 1828 = 77.' , svg: wh8DF1() },
]

/* ---- 2. China ---- */
const chinaBlocks: Block[] = [
  { kind: 'heading', text: 'China: the Opium wars and the Boxer crisis' },
  { kind: 'para', text: 'China\u2019s register opens with a war that was not China\u2019s choice. The British, unable to pay silver for the tea and silk they wanted, found a new option — opium, grown in India and sold to China — and when the Qing state moved against the drug trade in 1839, Britain used force to protect and expand it. The first Opium War ran from 1839 to 1842 — 1842 − 1839 = 3 years — and its outcome is the register kehs107 records: Britain used force to expand its lucrative trade in opium, the trade was forced open, and the ruling Qing dynasty was undermined. Three years of war cracked a state that had ruled for centuries, because the war did not stay military: the settlement pried China open to the trade and set the pattern every later power copied.' },
  { kind: 'para', text: 'Read the two Opium Wars as one row and the arithmetic darkens. The wars span 1839 to 1860, and 1860 − 1839 = 21 years of forced opening from the first gunboat to the second treaty-settlement — kehs107\u2019s timeline rows them together as the two Opium Wars of 1839 to 1860. In that row the Qing lost twice, the trade it had outlawed became legal in practice, and the dynasty lost an authority it never recovered. The row is the humiliation clock\u2019s long hand: 3 years won the first war, but 21 years is what the whole forced opening took. When an exam asks what imperialism did to China, this row is the answer\u2019s spine — pressure, war, treaty, and a state undermined in its own eyes and its subjects\u2019.' },
  { kind: 'para', text: 'The humiliation had a second generation, and the census pins its birth. Sun Yat-sen, the republican revolutionary who would eventually lead the movement that ended the empire, was born in 1866 and lived until 1925 — and 1866 − 1842 = 24 years from the first Opium War\u2019s end to the republican\u2019s birth. He never saw the war; he inherited its consequences, a state undermined and a country under carved pressure. That is what the interval means: 24 years after the treaty of the first war, the man who would answer imperialism with a republic was a child of the humiliation\u2019s aftermath, and the republican politics kehs107 records for him grew from soil the Opium row had prepared.' },
  { kind: 'figure', caption: 'The Opium humiliation clock: the first Opium War of 1839 to 1842 takes 1842 − 1839 = 3 years to force the trade open and undermine the Qing, and the two Opium Wars row runs 1860 − 1839 = 21 years from first gunboat to second settlement. Sun Yat-sen, born in 1866, stands 1866 − 1842 = 24 years from the first war\u2019s end — the humiliation\u2019s second generation, marked on the Opium humiliation clock it inherited.' , svg: wh8DF2() },
  { kind: 'para', text: 'The insurgent answer came in 1900, and its measure is days. From 20 June to 14 August 1900 the Boxers — backed by the court at Beijing — besieged the foreign Legation Quarter, and the siege\u2019s arithmetic splits by month: 10 June days, then 31 July days, then 14 August days, so 10 + 31 + 14 = 55 days under siege. Inside were 473 foreign civilians and 409 soldiers, and 473 + 409 = 882 people counting the days behind the barricades. The relief came from outside: the Eight-Nation Alliance fought its way to Beijing and lifted the siege in August 1900. Hold both numbers — 55 days of siege, 882 inside — because they are the counts the crisis is remembered by, and they are the counts the exam asks for.' },
  { kind: 'para', text: 'The aftermath was a document, and it is the census\u2019s costliest line. The Boxer Protocol was signed on 7 September 1901 — 1901 − 1900 = 1 year from siege to protocol — and its terms were punitive in every direction: officials implicated in the rising were executed, foreign troops were stationed in China, and China was charged an indemnity of 450 million taels of fine silver. And the honesty rule applies here with full force: the Boxer movement was xenophobic from the start, and the court hijacked it, endorsing the siege when it suited the dynasty\u2019s politics — so the response turned inward as well as outward, against China\u2019s own people as well as against the foreigners. The Protocol punished both, a rising born of humiliation and a court that used it; the indemnity\u2019s 450 million taels became the weight under every Chinese politics that followed.' },
  { kind: 'figure', caption: 'The 55-day siege drawn by month: from 20 June to 14 August 1900 the Legation Quarter holds out for 10 June days + 31 July days + 14 August days = 55 days, with 473 foreign civilians and 409 soldiers — 473 + 409 = 882 — inside awaiting the Eight-Nation Alliance. The bar\u2019s three segments are drawn in proportion to their days, so July\u2019s 31 dominate the middle of the 55-day siege, and the Protocol line beneath dates the aftermath to 1901 − 1900 = 1 year later.' , svg: wh8DF3() },
]

/* ---- 3. Japan ---- */
const japanBlocks: Block[] = [
  { kind: 'heading', text: 'Japan\u2019s Meiji exception: the modernising answer' },
  { kind: 'para', text: 'The same gunboat diplomacy that broke China met a different answer in Japan. In 1853 the USA sent Commodore Matthew Perry to Japan to demand a treaty, and in 1854 Japan and the USA concluded the treaty that ended Japan\u2019s seclusion — kehs107\u2019s timeline rows the two dates exactly so. Where the Qing fought the trade the gunboats imposed and lost, Japan\u2019s ruling class asked a different question: not how to stop the ships, but how to build ships of its own. The pressure was the same; the answer was a choice, and the choice is the Meiji exception — the one state in this census that answered takeover by becoming a takeover state itself.' },
  { kind: 'para', text: 'The choice was made official in 1868, and the arithmetic of its speed is the ladder\u2019s first rung: 1868 − 1853 = 15 years from Perry\u2019s arrival to the Meiji Restoration. The Restoration removed the shogun and restored imperial rule as the political cover for a revolution from above, and it renamed the shogun\u2019s capital: Edo became Tokyo, the eastern capital. In April 1868 the new government issued the Charter Oath — the honest frame for the promise, because the oath\u2019s April 1868 line that knowledge shall be sought throughout the world became the modernisers\u2019 licence, and its promise of deliberative assemblies is held honestly against what actually arrived: an assembly with a restricted franchise in 1889. Fifteen years, one oath, one renamed capital — the modernising answer had its state.' },
  { kind: 'para', text: 'Then the ladder climbed fast, and its rungs are all subtractions. In 1872 the Meiji government imposed a compulsory education system and opened the first railway line between Tokyo and Yokohama — 1872 − 1868 = 4 years from the Restoration to schools and rails together, the fastest rung on any ladder in this census. In 1889 the Meiji Constitution was enacted — 1889 − 1868 = 21 years from the Restoration, and 1889 − 1853 = 36 from the black ships — on a restricted franchise, creating a parliament whose electorate the constitution kept narrow. Four years to a school system, twenty-one to a constitution: modernisation outran representation, and the ladder\u2019s honest shape is that the gap never fully closed.' },
  { kind: 'para', text: 'The wars prove the exception worked — and prove what it was made of. In 1894 to 1895 Japan fought and beat China, and the victory stripped China of Taiwan; in 1904 to 1905 Japan fought and beat Russia, the first modern defeat of a European power by an Asian one. The interval between the victories is 1905 − 1894 = 11 years, and each victory followed the logic the ladder had been built for: an industrial state with schools, railways and a constitution could field an army the old Asia could not match. Read the two wars as the ladder\u2019s proof, and read their dates honestly — 1894 to 1895, then 1904 to 1905, with 11 years between the two victories.' },
  { kind: 'figure', caption: 'The Meiji ladder, rung by rung: Perry arrives in 1853 and the treaty follows in 1854; the Restoration of 1868 — 1868 − 1853 = 15 years later — removes the shogun and renames Edo as Tokyo; 1872 — 1872 − 1868 = 4 — brings compulsory schooling and the Tokyo to Yokohama railway; 1889 — 1889 − 1868 = 21 in all — brings the Meiji Constitution on a restricted franchise. The wars follow at 1894 to 1895 and 1904 to 1905, with 1905 − 1894 = 11 years between the two victories — the Meiji ladder read from black ships to empire.' , svg: wh8DF4() },
  { kind: 'para', text: 'Now hold the exception\u2019s limit honestly, because the exam holds it. The constitution\u2019s franchise was restricted from the start — the 21-year rung built representation for the few — and the state the ladder built used force to expand its own lucrative trade, exactly the logic Britain had used against China: Japan took Taiwan from China after the war of 1894 to 1895 and annexed Korea in 1910, ruling it as a colony until 1945. kehs107\u2019s register writes the line plainly, and this census repeats it: the modernising answer succeeded by becoming, in its own region, the thing it had answered. The Meiji exception is real — 15 years to a revolution, 4 to schools, 11 between victories — and its honest cost is written on Taiwan and Korea.' },
]

/* ---- 4. India ---- */
const indiaBlocks: Block[] = [
  { kind: 'heading', text: 'India: reform, then swadeshi' },
  { kind: 'para', text: 'India\u2019s census entry opens before the Crown does, which is the fact most exam answers miss. On 20 August 1828 the Brahmo Sabha held its first assembly, founded by Rammohun Roy together with Dwarkanath Tagore — a reform body that argued against idolatry, for a reinterpreted monotheism, and for remaking Indian society from inside its own tradition. This is the Bengal Renaissance\u2019s opening line: reform in religion and society, conducted in Calcutta\u2019s own language, thirty years before the state the reformers addressed had changed hands. The date is the census\u2019s first pin, and everything else in India\u2019s entry is measured from it.' },
  { kind: 'para', text: 'The first measurement: reform preceded the Raj by a generation. The Crown took direct rule of India in 1858 after the uprising of 1857, and 1858 − 1828 = 30 years from the Brahmo Sabha\u2019s first assembly to the Raj. Thirty years is long enough to matter: when the Crown\u2019s rule began, three decades of reform argument already existed — societies, schools, printed debate — so Indian responses to imperialism did not begin with the Raj; the Raj walked into a room where Indians had already organised an answer. Hold the order of events: first the Brahmo, 20 August 1828; then the Raj, 1858 — the reformers preceded the Crown\u2019s rule.' },
  { kind: 'para', text: 'The second measurement is the mass-nationalist answer, and it arrives in the census\u2019s final years. In 1905 Bengal was partitioned, and the answer was swadeshi: a movement of boycott of foreign cloth and promotion of home-made goods that ran from 1905 to 1911 — 1911 − 1905 = 6 years — until the partition was undone. The long view is the census\u2019s view: 1905 − 1828 = 77 years from the Brahmo Sabha to swadeshi, a reform century\u2019s slow build from elite prayer-house debate to a province-wide movement of shops, schools and street processions. Six years of swadeshi, seventy-seven years in the making: mass nationalism did not appear, it accumulated.' },
  { kind: 'para', text: 'And the arc is Asia-wide, which the cross-references name. NCERT\u2019s own register carries the arc forward: jess302\u2019s chapter on nationalism in India frames the growth of nationalism in the colonies as an anti-colonial movement and sends the reader to compare India with Indo-China, while its account of the Rowlatt Act of 1919 — pushed through the Imperial Legislative Council despite the united opposition of the Indian members — shows the same imposed-legislation pattern this lesson\u2019s China rows show. Japan modernised beside the arc, China fought it in war and siege, India reformed it and then mobilised against it: one takeover system, four regional answers, one 72-year span. The Indo-China comparison is not decoration; it is the exam\u2019s way of asking whether you can see the pattern across borders.' },
]

/* ---- 5. the close ---- */
const closeBlocks: Block[] = [
  { kind: 'heading', text: 'The ledger and the threshold: four modes, thirteen years' },
  { kind: 'para', text: 'Count the four modes one last time, with their pins. Reform: the Brahmo Sabha, 20 August 1828, the Bengal Renaissance\u2019s opening assembly. Modernising: the Meiji Restoration, 1868, Edo renamed Tokyo, the ladder that climbed 15, 4 and 21. Insurgent: the Boxer Rebellion, 1900, the 55-day siege of the Legation Quarter. Mass nationalist: swadeshi, 1905 to 1911, six years of boycott answering the partition of Bengal. The four response modes panel spans 1905 − 1828 = 77 years and four different answers to the same system — and the honest reading is not that one was best but that each answered a different layer of the takeover: religion and society, the state\u2019s machinery, the foreigner\u2019s presence, the market\u2019s cloth.' },
  { kind: 'figure', caption: 'The four response modes panel: reform (the Brahmo Sabha, 20 August 1828), modernising (the Meiji Restoration, 1868), insurgent (the Boxer Rebellion, 1900) and mass nationalism (swadeshi, 1905 to 1911), each pinned to its own date. No single mode suffices — the four response modes panel spans 1905 − 1828 = 77 years and four different answers to one takeover system.' , svg: wh8DF5() },
  { kind: 'para', text: 'Then total the honest cost ledger, because every mode left costs written in it. The insurgent answer\u2019s cost: 55 days of siege inside the Legation Quarter and, one year later — 1901 − 1900 = 1 — an indemnity of 450 million taels of fine silver, executed officials and stationed foreign troops under the Boxer Protocol. The carried-forward cost from 8.3: the famine ledger, with its roughly 5.25 million dead, predates every response in this census and shadows every one of them — the takeover system killed by hunger as well as by war. The modernising answer\u2019s cost: Taiwan in 1895 and Korea from 1910, an empire built on the logic the ladder was built to resist. A ledger this heavy is the honest reason the census has no hero: 55 days, 450 million taels, 5.25 million famine dead — the numbers remember what the slogans forget.' },
  { kind: 'para', text: 'And the system\u2019s tension did not dissolve; it accumulated toward a date this chapter has been approaching. From the Boxer Protocol of 7 September 1901 to Sarajevo in 1914 is 1914 − 1901 = 13 years — the 13-year threshold bar. From the Brahmo Sabha\u2019s first assembly to the same threshold is 1914 − 1828 = 86 years: the whole response census, reform through mass nationalism, fits inside 86 years. Thirteen years after Beijing\u2019s indemnity, the European powers took the same logic of force to war with each other, and the colonised world\u2019s answers became part of a war\u2019s story. The tension breaks in 1914 — and chapter 9, the world wars, opens next.' },
  { kind: 'figure', caption: 'The 13-year threshold bar: from the Boxer Protocol of 7 September 1901 to Sarajevo in 1914 is 1914 − 1901 = 13 years, and beneath it the longer span runs 1914 − 1828 = 86 years from the Brahmo Sabha to the war\u2019s threshold, with the Raj\u2019s 1858 and the Protocol\u2019s 1901 ticked in between. The tension this chapter accumulated compounds inside the 13-year threshold bar — and breaks where the bar ends.' , svg: wh8DF6() },
  { kind: 'callout', tone: 'exam', title: 'Where this is examined — and the bridge forward', text: 'AP World History: Modern topic 6.3, Indigenous Responses to State Expansion, wants the responses named with dates: answer with the four modes and their pins (1828, 1868, 1900, 1905) and recompute the intervals (1900 − 1828 = 72; 1905 − 1828 = 77). NCERT class X chapters 1 and 2 want India\u2019s line — the Brahmo Sabha of 20 August 1828, the partition of 1905, swadeshi to 1911 — and class XI\u2019s Theme 7 timeline wants the Asian rows: the two Opium Wars 1839 to 1860, the Meiji Restoration 1868, the Meiji Constitution 1889, the wars of 1894 to 1895 and 1904 to 1905. UPSC GS-I wants the responses to imperialism as a dated register with the honest costs attached — the 55-day siege, the 450 million taels, the court\u2019s hijack of the Boxers. And the bridge: 1914 − 1901 = 13 years from the Protocol to Sarajevo, 1914 − 1828 = 86 from the Brahmo to the threshold — the tension breaks in 1914, and chapter 9\u2019s world wars carry the story.' },
]

/* ---- 6. terms ---- */
const termsBlocksD: Block[] = [
  { kind: 'terms', items: [
    { term: 'the Brahmo Sabha', def: 'The reform body whose first assembly met on 20 August 1828, founded by Rammohun Roy with Dwarkanath Tagore — the opening pin of the 72-year response census and the Bengal Renaissance\u2019s first organised line.' },
    { term: 'Rammohun Roy', def: 'The reformer who assembled the Brahmo Sabha in 1828, arguing for a reinterpreted monotheism and for remaking Indian society from inside its own tradition — reform\u2019s answer, thirty years before the Raj.' },
    { term: 'the Bengal Renaissance', def: 'The Calcutta-centred flowering of reform argument in religion, society and letters that the Brahmo Sabha\u2019s 1828 assembly opens — the slow century that ends in swadeshi\u2019s mass movement, 1905 − 1828 = 77 years later.' },
    { term: 'the Opium Wars', def: 'The two wars of 1839 to 1842 and 1860 in one row: Britain used force to expand its lucrative trade in opium, the trade was forced open and the ruling Qing dynasty undermined — 1842 − 1839 = 3 years for the first war, 1860 − 1839 = 21 for the row.' },
    { term: 'Sun Yat-sen', def: 'The republican revolutionary (1866 to 1925) born 1866 − 1842 = 24 years after the first Opium War\u2019s end — the humiliation\u2019s second generation, who grew into the man whose politics ended the empire.' },
    { term: 'the Boxer Rebellion', def: 'The insurgent answer of 1900, xenophobic from the start and hijacked by the Qing court, which besieged the Legation Quarter from 20 June to 14 August 1900 — 10 + 31 + 14 = 55 days — until the Eight-Nation Alliance relieved it.' },
    { term: 'the Eight-Nation Alliance', def: 'The eight-power relief force that fought its way to Beijing in August 1900 and lifted the 55-day siege of the 882 foreigners — 473 civilians + 409 soldiers — inside the Legation Quarter.' },
    { term: 'the Boxer Protocol', def: 'The settlement of 7 September 1901 — 1901 − 1900 = 1 year after the siege — executing implicated officials, stationing foreign troops in China and charging an indemnity of 450 million taels of fine silver.' },
    { term: 'the Legation Quarter', def: 'The Beijing compound of the foreign legations besieged in 1900; its arithmetic — 55 days, 473 + 409 = 882 inside — is the count the Boxer crisis is remembered by.' },
    { term: 'the Meiji Restoration', def: 'The 1868 revolution from above that removed the shogun, restored imperial rule and renamed Edo as Tokyo, the eastern capital — 1868 − 1853 = 15 years after Perry, the first rung of the Meiji ladder.' },
    { term: 'the Charter Oath frame', def: 'The new Meiji government\u2019s April 1868 promise — knowledge sought throughout the world, deliberative assemblies established — the modernisers\u2019 licence for the ladder; held honestly, its assemblies arrived restricted, with the 1889 franchise kept narrow.' },
    { term: 'swadeshi', def: 'The mass-nationalist answer to the 1905 partition of Bengal: boycott of foreign cloth and promotion of home-made goods from 1905 to 1911 — 1911 − 1905 = 6 years — seventy-seven years after the Brahmo Sabha.' },
  ] },
]

/* ---- 7. formula cards ---- */
const formulaBlocksD: Block[] = [
  { kind: 'formula', name: 'the 72-year response span', latex: '1900 - 1828 = 72', note: 'from the Brahmo Sabha\u2019s first assembly of 20 August 1828 to the Boxer Rebellion of 1900 — the span that holds every response this lesson counts, with swadeshi just past it at 1905 − 1828 = 77' },
  { kind: 'formula', name: 'the 55-day siege', latex: '10 + 31 + 14 = 55,  473 + 409 = 882', note: 'the Legation Quarter besieged from 20 June to 14 August 1900: 10 June days, 31 July days, 14 August days, and 473 foreign civilians plus 409 soldiers — 882 — inside' },
  { kind: 'formula', name: 'the Meiji intervals', latex: '1868 - 1853 = 15,  1872 - 1868 = 4,  1889 - 1868 = 21', note: 'Perry to the Restoration in 15 years, to compulsory schooling and the Tokyo to Yokohama railway in 4 more, to the restricted-franchise Constitution in 21 — with 1905 − 1894 = 11 between the two victories' },
  { kind: 'formula', name: 'the Opium humiliation clock', latex: '1842 - 1839 = 3,  1860 - 1839 = 21', note: 'the first Opium War in 3 years, the two Opium Wars row in 21 — the forced opening that undermined the Qing, with Sun Yat-sen born 1866 − 1842 = 24 years after the first war\u2019s end' },
  { kind: 'formula', name: 'the threshold bar', latex: '1914 - 1901 = 13,  1914 - 1828 = 86', note: 'from the Boxer Protocol of 7 September 1901 to Sarajevo in 13 years, and from the Brahmo Sabha to the same threshold in 86 — the tension this chapter accumulated, about to break' },
]

/* ---- 8. quiz ---- */
const quizBlocksD: Block[] = [
  { kind: 'quiz', title: 'Self-check quiz', items: [
    { q: 'The first assembly that opens this lesson\u2019s 72-year response census — the reform answer assembled by Rammohun Roy with Dwarkanath Tagore — met on …', options: [
      '7 September 1901, the day the Boxer Protocol was signed',
      '20 June 1900, the day the Legation Quarter\u2019s siege began',
      '20 August 1828 — the first assembly of the Brahmo Sabha',
      '20 August 1858, the day the Crown took direct rule of India',
    ], answer: 2, explain: 'The Brahmo Sabha\u2019s first assembly met on 20 August 1828 — 1858 − 1828 = 30 years before the Raj and 1905 − 1828 = 77 years before swadeshi. The 1900 and 1901 dates belong to the Boxer crisis, and 1858 is the Crown\u2019s takeover, which the reformers preceded by a generation.' },
    { q: 'The modernising answer that removed the shogun and renamed the shogun\u2019s capital as the eastern capital — 1868 − 1853 = 15 years after Perry\u2019s ships — is …', options: [
      'the Boxer Rebellion, the insurgent answer of 1900',
      'the Meiji Restoration of 1868 — the shogun removed, Edo renamed Tokyo',
      'the swadeshi movement of 1905 to 1911',
      'the first Opium War of 1839 to 1842',
    ], answer: 1, explain: 'The Meiji Restoration of 1868 is the modernising answer: 1868 − 1853 = 15 years after Perry, and by 1872 — 1872 − 1868 = 4 — compulsory schooling and the Tokyo to Yokohama railway were running. The Boxer, swadeshi and Opium answers belong to the other three modes.' },
    { q: 'From 20 June to 14 August 1900 the Legation Quarter held out against the Boxers and the court\u2019s backing. The siege lasted …', options: [
      '55 days — 10 June days + 31 July days + 14 August days',
      '13 days, the span from the Protocol to Sarajevo',
      '882 days, one for each person counted inside',
      '21 days, the length of the two Opium Wars row',
    ], answer: 0, explain: 'The month split is 10 + 31 + 14 = 55 days — the 55-day siege. The 882 figure is people, not days: 473 foreign civilians + 409 soldiers inside; 21 belongs to the Opium row in years, and 13 runs from the 1901 Protocol to Sarajevo in 1914.' },
    { q: 'The Boxer Protocol of 7 September 1901 — 1901 − 1900 = 1 year after the siege — punished China with …', options: [
      '450 million taels of fine silver, executed officials and stationed foreign troops',
      '450 million pounds sterling, paid to the Eight-Nation Alliance in London',
      '55 million taels, one for each day of the siege',
      'no indemnity at all — the Protocol only opened fresh ports',
    ], answer: 0, explain: 'The Boxer Protocol charged China an indemnity of 450 million taels of fine silver, executed officials implicated in the rising and stationed foreign troops. The other options swap the currency, scramble the siege\u2019s day count into money, or deny the indemnity the Protocol imposed.' },
    { q: 'The mass-nationalist answer to the 1905 partition of Bengal — 1905 − 1828 = 77 years after the Brahmo Sabha — is …', options: [
      'the Charter Oath of April 1868',
      'swadeshi, the 1905 to 1911 movement of boycott and home-made cloth',
      'Perry\u2019s expedition of 1853',
      'the Meiji Constitution of 1889',
    ], answer: 1, explain: 'Swadeshi answered the partition from 1905 to 1911 — 1911 − 1905 = 6 years of boycott and home industry, 77 years after the Brahmo Sabha. The Charter Oath and the Constitution are Japan\u2019s Meiji answers, and Perry\u2019s 1853 expedition is the pressure, not the reply.' },
  ] },
]

/* ---- 9. exercises ---- */
const exerciseBlocksD: Block[] = [
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Price the response census: from the Brahmo Sabha\u2019s first assembly in 1828 to the Boxer Rebellion in 1900. Show the span and name the two ends.', solution: [
        'Sol. One subtraction opens the census.',
        'Now, the first pinned response: the Brahmo Sabha assembles on 20 August 1828 — Rammohun Roy with Dwarkanath Tagore.',
        'Then, the last pinned response: the Boxer Rebellion besieges the Legation Quarter in 1900.',
        'So, 1900 − 1828 = 72 years between the first answer and the last — the 72-year response span.',
        'Hence: 72 years, four modes, one census — reform at one end, insurgency at the other.',
      ], answer: '1900 − 1828 = 72 years (the Brahmo Sabha 1828 to the Boxer Rebellion 1900)', figures: [] },
      { q: 'Price the first Opium War: it opens in 1839 and closes in 1842. Show the war\u2019s length, and the length of the two Opium Wars row that closes in 1860.', solution: [
        'Sol. Two subtractions date the forced opening.',
        'Now, the first war: 1842 − 1839 = 3 years from the opening of hostilities to the settlement that forced the trade open.',
        'Then, the row: 1860 − 1839 = 21 years from the first war\u2019s opening to the close of the second — the two Opium Wars row.',
        'So, 3 years won the first war, and 21 years is what the whole forced opening took, the Qing undermined throughout.',
        'Hence: 3 and 21 — the Opium humiliation clock\u2019s two hands.',
      ], answer: '1842 − 1839 = 3 years (the first Opium War); 1860 − 1839 = 21 years (the two Opium Wars row)', figures: [] },
      { q: 'Price Meiji\u2019s first modernisation rung: the Restoration in 1868, then compulsory education and the Tokyo to Yokohama railway in 1872. Show the gap.', solution: [
        'Sol. One subtraction prices the fastest rung.',
        'Now, the baseline: the Meiji Restoration of 1868 removes the shogun and renames Edo as Tokyo.',
        'Then, the rung: 1872 brings the compulsory education system and the first railway line between Tokyo and Yokohama.',
        'So, 1872 − 1868 = 4 years from Restoration to schools and rails together.',
        'Hence: 4 years — the Meiji ladder\u2019s fastest climb, and no other mode in the census modernised so quickly.',
      ], answer: '1872 − 1868 = 4 years (the Restoration to compulsory education and the Tokyo to Yokohama railway)', figures: [] },
    ] },
    { level: 'L2', questions: [
      { q: 'Split the siege by month: the Legation Quarter holds out from 20 June to 14 August 1900. Give each month\u2019s share of the 55 days and the sum.', solution: [
        'Sol. Three month shares and one sum board the siege of 1900.',
        'Now, June\u2019s share: from 20 June the month gives 10 days.',
        'Then, July\u2019s share: the full month gives 31 days.',
        'Then, August\u2019s share: to 14 August gives 14 days.',
        'So, 10 + 31 + 14 = 55 days — the 55-day siege, month by month.',
        'Hence: 10 June days, 31 July days, 14 August days — 55 days under siege in all.',
      ], answer: '10 June days + 31 July days + 14 August days = 55 days (20 June to 14 August 1900)', figures: [
        { caption: 'The siege month-board: the 55 days of the Legation Quarter\u2019s siege split as 10 June days + 31 July days + 14 August days = 55, drawn as three boards in proportion with the sum at the right. The board also carries the count inside — 473 foreign civilians + 409 soldiers = 882 — and the Protocol of 7 September 1901 that followed one year after the siege: the siege month-board in full.', svg: wh8DS1() },
      ] },
      { q: 'Count the people inside: 473 foreign civilians and 409 soldiers shelter in the Legation Quarter during the siege. Give the total inside, and the interval from siege to Boxer Protocol.', solution: [
        'Sol. One addition and one subtraction count the Quarter.',
        'Now, the people: 473 foreign civilians + 409 soldiers = 882 inside the Legation Quarter.',
        'Then, the relief: the Eight-Nation Alliance fights its way to Beijing and lifts the siege in August 1900.',
        'Then, the aftermath: the Boxer Protocol follows on 7 September 1901 — 1901 − 1900 = 1 year after the siege.',
        'So, 882 inside, relieved in 1900, and a Protocol one year later charging 450 million taels of fine silver.',
        'Hence: 473 + 409 = 882 — the count the siege is remembered by.',
      ], answer: '473 + 409 = 882 inside the Legation Quarter; the Boxer Protocol follows 1 year later (1901 − 1900 = 1)', figures: [] },
      { q: 'Price the constitution gap: the Meiji Restoration arrives in 1868, the Meiji Constitution in 1889 on a restricted franchise. Show the gap, and the fuller run from Perry\u2019s arrival in 1853.', solution: [
        'Sol. Two subtractions date the constitutional rung.',
        'Now, the rung: 1889 − 1868 = 21 years from the Restoration to the Meiji Constitution.',
        'Then, the fuller run: 1889 − 1853 = 36 years from Perry\u2019s black ships to the restricted franchise.',
        'So, 21 years to a constitution, 36 from the gunboats — and the franchise the Charter Oath promised arrived restricted.',
        'Hence: 21 years — modernisation outran representation on the same ladder.',
      ], answer: '1889 − 1868 = 21 years (Restoration to the Meiji Constitution); 1889 − 1853 = 36 years from Perry', figures: [] },
    ] },
    { level: 'L3', questions: [
      { q: 'Climb the Japan chain: Perry 1853, the treaty 1854, the Restoration 1868, schools and the railway 1872, the Constitution 1889, the wars of 1894 to 1895 and 1904 to 1905. Compute every interval in the chain.', solution: [
        'Sol. The chain is a ladder of subtractions.',
        'Now, the entry: Perry arrives in 1853 and the treaty ends Japan\u2019s seclusion in 1854.',
        'Then, the Restoration: 1868 − 1853 = 15 years from the black ships to the Meiji Restoration and Tokyo.',
        'Then, the rungs: 1872 − 1868 = 4 years to compulsory schooling and the Tokyo to Yokohama railway; 1889 − 1868 = 21 years to the Meiji Constitution.',
        'Then, the victories: 1894 to 1895 beats China and 1904 to 1905 beats Russia — 1905 − 1894 = 11 years between them.',
        'So, 15, 4, 21, then 11 — the Meiji interval bars in full.',
        'Hence: 15, 4, 21, 11 — the exception built on a clock.',
      ], answer: '1868 − 1853 = 15; 1872 − 1868 = 4; 1889 − 1868 = 21; 1905 − 1894 = 11 (the Meiji interval bars)', figures: [
        { caption: 'The Meiji interval bars, drawn from a common baseline with lengths to scale: 1868 − 1853 = 15 from Perry to the Restoration, 1872 − 1868 = 4 to schools and the first railway, 1889 − 1868 = 21 to the restricted-franchise Constitution, and 1905 − 1894 = 11 from the Japan-China victory to the Japan-Russia victory — the Meiji interval bars in full.', svg: wh8DS2() },
      ] },
      { q: 'Walk the China chain: the first Opium War opens 1839 and closes 1842, the two Opium Wars row closes 1860, Sun Yat-sen is born 1866. Compute each step\u2019s interval.', solution: [
        'Sol. Three steps chain the humiliation.',
        'Now, the first war: 1842 − 1839 = 3 years, forcing the trade open and undermining the Qing.',
        'Then, the row: 1860 − 1839 = 21 years of the two Opium Wars\u2019 forced opening.',
        'Then, the second generation: 1866 − 1842 = 24 years from the first war\u2019s end to Sun Yat-sen\u2019s birth, the republican to come.',
        'So, 3, 21, 24: war, row, and the man who would end the empire born inside the humiliation.',
        'Hence: 1839 to 1842 to 1860 to 1866 — the Opium humiliation clock read end to end.',
      ], answer: '1842 − 1839 = 3; 1860 − 1839 = 21; 1866 − 1842 = 24 (Sun Yat-sen born 24 years after the first war\u2019s end)', figures: [] },
      { q: 'Walk the India chain: the Brahmo Sabha 1828, the Raj 1858, the Bengal partition 1905, swadeshi to 1911. Compute each interval and say what the ordering proves.', solution: [
        'Sol. Three intervals chain reform to mass nationalism.',
        'Now, reform to Crown: 1858 − 1828 = 30 years from the Brahmo Sabha\u2019s first assembly to the Raj — the reformers preceded the Crown\u2019s rule.',
        'Then, reform to swadeshi: 1905 − 1828 = 77 years from the Brahmo to the partition\u2019s mass answer.',
        'Then, the movement itself: 1911 − 1905 = 6 years of swadeshi, until the partition was undone.',
        'So, 30, 77, 6: a slow century of reform, then six years of mobilised province.',
        'Hence: 1828 to 1858 to 1905 to 1911 — the India span board in full.',
      ], answer: '1858 − 1828 = 30; 1905 − 1828 = 77; 1911 − 1905 = 6 (the India span board)', figures: [] },
    ] },
    { level: 'L4', questions: [
      { q: 'Argue from the four modes with their dates: reform (the Brahmo Sabha, 1828), modernising (the Meiji Restoration, 1868), insurgent (the Boxer Rebellion, 1900), mass nationalist (swadeshi, 1905 to 1911). Why does no single mode suffice?', solution: [
        'Sol. Four dates, four modes, one argument.',
        'Now, the spread: 1900 − 1828 = 72 years separate the Brahmo\u2019s reform from the Boxer\u2019s insurgency, and swadeshi falls later still, 1905 − 1828 = 77.',
        'Then, the kinds differ: reform works inside religion and law; modernising copies the rival\u2019s schools, railways and constitutions; insurgency strikes the foreigner in the street; mass nationalism boycotts the rival\u2019s cloth.',
        'Then, the tests: the Brahmo\u2019s elite reform reached few; the Boxers\u2019 siege drew the Protocol\u2019s 450 million taels; Meiji built an empire on the logic it resisted; swadeshi ran 1911 − 1905 = 6 years and undid the partition but not the system.',
        'So, each mode answered a different layer of the takeover — religion and society, the state\u2019s machinery, the foreigner\u2019s presence, the market\u2019s cloth.',
        'Hence: four modes pinned at 1828, 1868, 1900 and 1905 — no single answer suffices.',
      ], answer: 'reform 1828, modernising 1868, insurgent 1900, mass nationalist 1905 to 1911 — 1900 − 1828 = 72 and 1905 − 1828 = 77, four modes, no single answer suffices', figures: [] },
      { q: 'Run the counterfactual: the same gunboat diplomacy met China in 1839 and Japan in 1853. Using 1842 − 1839 = 3, 1860 − 1839 = 21, 1868 − 1853 = 15 and 1872 − 1868 = 4, argue why the answers diverged.', solution: [
        'Sol. Same pressure, different answers — the dates argue it.',
        'Now, China\u2019s clock: the first war ran 1842 − 1839 = 3 years and the two-war row 1860 − 1839 = 21 years — opening imposed from outside, the Qing undermined.',
        'Then, Japan\u2019s clock: 1868 − 1853 = 15 years from Perry to the Restoration, then 1872 − 1868 = 4 years to compulsory schooling and the first railway — opening answered from inside.',
        'Then, the divergence: China fought the trade the gunboats imposed and lost it twice; Japan studied the gunboats\u2019 society, copied its schools and railways, and built its own force.',
        'So, the gunboats were the same; the answer was a choice — modernise in 4 years or be opened over 21.',
        'Hence: the Meiji exception is proven by the clocks — 15 and 4 against 3 and 21.',
      ], answer: 'China: 1842 − 1839 = 3 and 1860 − 1839 = 21, opening imposed; Japan: 1868 − 1853 = 15 and 1872 − 1868 = 4, modernising chosen — the same gunboats, different answers', figures: [] },
    ] },
    { level: 'L5', questions: [
      { q: 'Assemble the full response census: 1900 − 1828 for the span; 3 and 21 for the Opium clock; 24 to Sun Yat-sen; 55 for the siege; 15, 4, 21 and 11 for Meiji; 30, 77 and 6 for India. Present every interval and say what the census shows.', solution: [
        'Sol. The census is a list of subtractions, and every one is checkable.',
        'Now, the span: 1900 − 1828 = 72 years from the Brahmo Sabha to the Boxer Rebellion.',
        'Then, China: 1842 − 1839 = 3, 1860 − 1839 = 21, 1866 − 1842 = 24, and the siege\u2019s 10 + 31 + 14 = 55 days.',
        'Then, Japan: 1868 − 1853 = 15, 1872 − 1868 = 4, 1889 − 1868 = 21, 1905 − 1894 = 11.',
        'Then, India: 1858 − 1828 = 30, 1905 − 1828 = 77, 1911 − 1905 = 6 — the India span board.',
        'So, the census shows answers in every mode across 72 years: reform first, modernising by 1868, insurgency and mass nationalism at the span\u2019s end.',
        'Hence: one ledger, every interval recomputed — hold the numbers and you hold the lesson.',
      ], answer: '72; 3, 21 and 24; 55; 15, 4, 21 and 11; 30, 77 and 6 — the full response census, 1900 − 1828 = 72 years', figures: [
        { caption: 'The India span board inside the full census: 1858 − 1828 = 30 years from the Brahmo Sabha to the Raj, 1905 − 1828 = 77 years from the Brahmo to swadeshi, and 1911 − 1905 = 6 years of the swadeshi movement — the India span board shows reform running thirty years ahead of Crown rule and seventy-seven ahead of mass nationalism.', svg: wh8DS3() },
      ] },
      { q: 'Total the honest costs: the 55-day siege, the 450 million taels of the Boxer Protocol, and the famine dead of 8.3 carried forward at about 5.25 million. Argue what the ledger says about the responses.', solution: [
        'Sol. Three costs, one ledger, one reading.',
        'Now, the siege: 10 + 31 + 14 = 55 days inside the Legation Quarter, with 473 foreign civilians + 409 soldiers = 882 waiting for the Eight-Nation Alliance.',
        'Then, the Protocol: 7 September 1901 — 1901 − 1900 = 1 year after the siege — executes implicated officials, stations foreign troops and charges 450 million taels of fine silver.',
        'Then, the carried cost: the famine ledger of 8.3, about 5.25 million dead, predates every response in this census and shadows all of them.',
        'So, the responses answered a system already killing by hunger as well as by war — and the insurgent answer drew a punishment measured in taels while reform and modernising drew their own costs.',
        'Hence: 55 days, 450 million taels, 5.25 million famine dead — the honest ledger behind the four modes.',
      ], answer: '55 days (10 + 31 + 14); 450 million taels; about 5.25 million famine dead carried from 8.3 — the honest cost ledger', figures: [] },
    ] },
    { level: 'L6', questions: [
      { q: 'Write the honest ledger of the responses: no single mode sufficed, and the insurgent answer turned inward — the court hijacked the Boxers. Argue with 1866 − 1842 = 24, 1889 − 1868 = 21 and the Protocol\u2019s terms.', solution: [
        'Sol. The ledger has two sides: the answers and their costs.',
        'Now, the inward turn: the Boxer movement began as xenophobic insurgency and was hijacked by the Qing court — the response turned inward as well as outward, and honesty writes that line.',
        'Then, the price of the inward turn: the Boxer Protocol of 1901 — 450 million taels of fine silver, officials executed, foreign troops stationed — punished the hijack as well as the siege.',
        'Then, the limits of the others: Japan\u2019s Constitution arrived 1889 − 1868 = 21 years after the Restoration with a restricted franchise, and Japan used force to expand its own lucrative trade in Taiwan and Korea; China\u2019s republican answer waited for Sun Yat-sen, born 1866 − 1842 = 24 years after the first war\u2019s end.',
        'So, every mode carried a limit: elite reform reached few, insurgency drew punishment, modernisation built an empire.',
        'Hence: no single response mode suffices — the honest ledger is the lesson\u2019s thesis.',
      ], answer: '450 million taels, officials executed, troops stationed; 1889 − 1868 = 21 to a restricted franchise; 1866 − 1842 = 24 to the republican generation — no single mode suffices', figures: [] },
      { q: 'Build the bridge to chapter 9: show that 1914 − 1901 = 13 years from the Boxer Protocol to Sarajevo, and 1914 − 1828 = 86 years from the Brahmo to the war\u2019s threshold. Say what breaks in 1914.', solution: [
        'Sol. Two subtractions aim the lesson at 1914.',
        'Now, the near span: 1914 − 1901 = 13 years from the Boxer Protocol of 7 September 1901 to Sarajevo — the 13-year threshold bar.',
        'Then, the long span: 1914 − 1828 = 86 years from the Brahmo Sabha\u2019s first assembly to the same threshold — the whole response census fits inside it.',
        'Then, the reading: the tension this chapter accumulated — forced markets, humiliated courts, restricted constitutions, partitioned provinces — did not dissolve; it compounded.',
        'So, in 1914 the tension breaks: the powers turn the same logic of force on each other, and the colonised world\u2019s answers enter a world war\u2019s story.',
        'Hence: 13 years from Protocol to Sarajevo, 86 from Brahmo to threshold — chapter 9, the world wars, opens next.',
      ], answer: '1914 − 1901 = 13 years (Protocol to Sarajevo); 1914 − 1828 = 86 years (Brahmo to the threshold) — the tension breaks in 1914', figures: [] },
    ] },
  ] },
]

/* ---- 10. the lesson export ---- */
export const lessonWh804: Lesson = {
  id: 'wh-colonised-world-responds',
  number: '8.4',
  title: 'The Colonised World Responds',
  concepts: [
    'the 72-year response census',
    'the Opium humiliation clock',
    'the 55-day siege of the Legation Quarter',
    'the Boxer Protocol and its 450 million taels',
    'the Meiji ladder from Perry to empire',
    'the Charter Oath frame and the restricted franchise',
    'the Brahmo Sabha and the Bengal Renaissance',
    'swadeshi against the partition of Bengal',
  ],
  objectives: [
    'Recompute the response census: 1900 − 1828 = 72 years from the Brahmo Sabha (20 August 1828) to the Boxer Rebellion (1900), with swadeshi just past at 1905 − 1828 = 77',
    'Recompute the Opium humiliation clock: 1842 − 1839 = 3 years for the first war, 1860 − 1839 = 21 years for the two-war row, and 1866 − 1842 = 24 years from the first war\u2019s end to Sun Yat-sen\u2019s birth',
    'Recompute the Boxer crisis: 10 + 31 + 14 = 55 days of siege; 473 + 409 = 882 inside the Legation Quarter; the Boxer Protocol of 7 September 1901 (1901 − 1900 = 1) with 450 million taels of fine silver',
    'Recompute the Meiji ladder: 1868 − 1853 = 15 to the Restoration, 1872 − 1868 = 4 to compulsory schooling and the Tokyo to Yokohama railway, 1889 − 1868 = 21 to the restricted franchise, 1905 − 1894 = 11 between the victories',
    'Recompute the India spans: 1858 − 1828 = 30 from the Brahmo to the Raj, 1911 − 1905 = 6 of swadeshi, 1905 − 1828 = 77 from the Brahmo to swadeshi',
    'Recompute the threshold: 1914 − 1901 = 13 years from the Boxer Protocol to Sarajevo and 1914 − 1828 = 86 years from the Brahmo to the war\u2019s threshold — the bridge to chapter 9',
  ],
  prerequisites: ['wh-nation-state-and-its-engines', 'wh-unifications-italy-germany', 'wh-scramble-and-age-of-imperialism'],
  sources: ['wh-web-responses', 'wh-ncert-canon', 'wh-survey-ground'],
  blocks: [
    ...openingBlocksD,
    ...chinaBlocks,
    ...japanBlocks,
    ...indiaBlocks,
    ...closeBlocks,
    ...termsBlocksD,
    ...formulaBlocksD,
    ...quizBlocksD,
    ...exerciseBlocksD,
  ],
}

export const chapter8: Chapter = {
  number: 7,
  slug: 'nationalism-and-imperialism',
  title: 'Nationalism and Imperialism',
  summary:
    'The nation-state system: nationalism\u2019s theory and its engines (print, schools, language standardisation), the unifications of Italy and Germany, the multi-national empires\u2019 dilemma; the age of imperialism 1870-1914 — the Scramble for Africa at Berlin\u2019s table, the Raj\u2019s consolidation, China\u2019s century of humiliation, Japan\u2019s Meiji exception; the colonised world\u2019s responses from the Brahmo to the Boxer; and the system\u2019s tension accumulating toward 1914.',
  status: 'complete',
  lessons: [lessonWh801, lessonWh802, lessonWh803, lessonWh804],
  plannedLessons: [],
}
