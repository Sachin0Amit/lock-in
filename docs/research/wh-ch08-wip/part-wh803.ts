import type { Lesson, Block } from '../../../src/data/library/types'

/* part-wh803 — seat 8.3 'The Scramble and the Age of Imperialism' (HSS RUN 13,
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

const openingBlocks: Block[] = [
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

const ledgerBlocks: Block[] = [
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

const termsBlocks: Block[] = [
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
const formulaBlocks: Block[] = [
  { kind: 'formula', name: 'the 80-point climb', latex: '90\\% - 10\\% = 80,  1914 - 1870 = 44', note: 'European control of African territory from about 10 percent in the 1870s to about 90 percent by 1914 — 80 points inside 44 years, Ethiopia and Liberia the two exceptions' },
  { kind: 'formula', name: 'the 103-day conference', latex: '15 + 31 + 31 + 26 = 103 \\; \\text{days},  1885 - 1884 = 1', note: '15 November 1884 to 26 February 1885 — 14 governments, four rules, no African representative, and the year boundary inside one conference' },
  { kind: 'formula', name: 'the Raj intervals', latex: '1869 - 1858 = 11,  1877 - 1858 = 19,  1876 - 1858 = 18', note: 'the Act to the artery in 11 years, to the Durbar in 19, to the famine\u2019s onset in 18 — the consolidation ledger' },
  { kind: 'formula', name: 'the famine ledger', latex: '1878 - 1876 = 2,  5{,}250{,}000 \\; \\text{dead}', note: 'the Great Famine\u2019s two years and its honest price — concurrent with the Durbar\u2019s year, 1877 inside 1876-78' },
  { kind: 'formula', name: 'the same year', latex: '1884 = 1884,  1900 - 1884 = 16', note: 'Maxim\u2019s patent and Berlin\u2019s table in one year; the table to the Boxer siege in 16 — the engine and the rules dated together' },
]

/* ---- 8. quiz ---- */
const quizBlocks: Block[] = [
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

const exerciseBlocks: Block[] = [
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
    ...openingBlocks,
    ...rationalesBlocks,
    ...berlinBlocks,
    ...rajBlocks,
    ...ledgerBlocks,
    ...termsBlocks,
    ...formulaBlocks,
    ...quizBlocks,
    ...exerciseBlocks,
  ],
}
