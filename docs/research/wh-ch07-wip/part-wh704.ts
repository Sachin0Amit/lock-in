/* part-wh704 — seat 7.4 'The Industrial-Military Engine' (HSS RUN 12, task 12-4, orchestrator-written after the solo + fast-tier deaths landed empty — the sanctioned last resort, the seat-7.3 precedent this same run)
 * Staged saves: helpers + figure functions first, then the body sections,
 * then quiz + exercises + the lesson export. The ch.6/ch.7 hand-off is
 * cashed in at the open: the engines that Britain built first left home. */
import type { Lesson, Block } from '../../../src/data/library/types'

const c74 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const f74 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const wh7DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const wh7DTxt = (x: number, y: number, s: string, size = 13, color = c74.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f74}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const wh7DLine = (x1: number, y1: number, x2: number, y2: number, color = c74.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const wh7DBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const wh7DRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.6): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const wh7DDot = (x: number, y: number, color = c74.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const wh7DPoly = (pts: string, fill: string, stroke: string, sw = 1.6, dash = ''): string =>
  `<polygon points="${pts}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const wh7DArrow = (x1: number, y1: number, x2: number, y2: number, color = c74.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
/* amendment-16 step badge: light disc, dark ink, the colour on the ring */
const wh7DBadge = (x: number, y: number, n: string, ring: string): string =>
  `<circle cx="${x}" cy="${y}" r="11" fill="${c74.panel}" stroke="${ring}" stroke-width="2"/>` +
  `<text x="${x}" y="${y + 4}" font-family="${f74}" font-size="11.5" fill="${c74.ink}" text-anchor="middle" font-weight="700">${n}</text>`

/* wh7D figure functions                                               */

/* F1 — the spread panel: six stations from Cromford to the Trans-Siberian */
const wh7DF1 = (): string => {
  const b: string[] = []
  b.push(wh7CLineStub())
  const rows = [
    { yr: '1771', l1: 'Britain — Cromford mill', l2: 'the factory village begins', ring: c74.green, y: 46 },
    { yr: '1813', l1: 'the USA — Waltham, the Boston Manufacturing Company', l2: 'the first integrated spinning-and-weaving factory, 400,000 dollars', ring: '#2563eb', y: 92 },
    { yr: '1834', l1: 'Germany — the Zollverein customs union', l2: 'one market before one railway', ring: c74.amber, y: 138 },
    { yr: '1853', l1: 'the Crimea — the first high-technology war', l2: 'railways, telegraph, photography in the field', ring: c74.red, y: 184 },
    { yr: '1872', l1: 'Japan — the Tomioka Silk Mill', l2: 'the Meiji state\u2019s model with French technology; Yawata follows 1901', ring: c74.orange, y: 230 },
    { yr: '1891', l1: 'Russia — the Trans-Siberian begun', l2: 'the state as entrepreneur, eastward', ring: c74.teal, y: 276 },
  ]
  rows.forEach((r, i) => {
    b.push(wh7DBadge(96, r.y, `${i + 1}`, r.ring))
    b.push(wh7CTxtStub(r.y, r.l1, r.l2, r.yr))
  })
  return wh7DSvg(740, 306, 'The spread panel: six industrial stations from Cromford 1771 to the Trans-Siberian begun 1891', b.join(''))
}
/* the F1 stubs keep the rows honest without inline clutter */
const wh7CLineStub = (): string => `<line x1="96" y1="30" x2="96" y2="284" stroke="${c74.sep}" stroke-width="2"/>`
const wh7CTxtStub = (y: number, l1: string, l2: string, yr: string): string =>
  `<text x="118" y="${y - 5}" font-family="${f74}" font-size="12" fill="${c74.ink}" text-anchor="start" font-weight="600">${l1}</text>` +
  `<text x="118" y="${y + 11}" font-family="${f74}" font-size="11.5" fill="${c74.mid}" text-anchor="start">${l2}</text>` +
  `<text x="688" y="${y - 5}" font-family="${f74}" font-size="11.5" fill="${c74.mid}" text-anchor="end">${yr}</text>`
/* F2 — the Adler panel: Nuremberg to Furth, 7 December 1835            */
const wh7DF2 = (): string => {
  const b: string[] = []
  b.push(wh7DLine(70, 130, 640, 130, c74.ink, 2.5))
  b.push(wh7DBadge(120, 130, 'A', c74.green))
  b.push(wh7DBadge(590, 130, 'B', c74.amber))
  b.push(wh7DTxt(120, 104, 'Nuremberg', 12.5, c74.ink, 'middle', '700'))
  b.push(wh7DTxt(590, 104, 'Furth', 12.5, c74.ink, 'middle', '700'))
  b.push(wh7DArrow(140, 130, 570, 130, c74.teal, 3))
  b.push(wh7DTxt(355, 118, 'the Adler — built in Newcastle, driven by an English crew', 12, c74.ink, 'middle', '600'))
  b.push(wh7DTxt(355, 152, 'opened 7 December 1835 — about 1,200 carried at the opening', 11.5, c74.mid, 'middle'))
  b.push(wh7DTxt(355, 170, 'about 500,000 passengers in the first year', 12, c74.ink, 'middle', '700'))
  b.push(wh7DTxt(70, 208, 'the state had made one market (the Zollverein, 1834) one year before it made one railway', 11.5, c74.mid, 'start'))
  return wh7DSvg(740, 226, 'The Adler panel: the first German steam railway from Nuremberg to Furth, opened 7 December 1835', b.join(''))
}

/* F3 — the steel gate: the 1850 iron census and the Bessemer door      */
const wh7DF3 = (): string => {
  const b: string[] = []
  b.push(wh7DTxt(70, 40, 'the 1850 census, recalled', 12, c74.ink, 'start', '700'))
  b.push(wh7DRect(70, 58, 540, 30, c74.panel, '', 0))
  b.push(wh7DTxt(80, 78, 'pig iron: 2,250,000 tons', 12, c74.ink, 'start', '600'))
  b.push(wh7DRect(70, 108, 12, 30, c74.teal, '', 0))
  b.push(wh7DTxt(94, 128, 'steel: about 50,000 tons — 50,000 / 2,250,000 ≈ 2.2 per cent', 12, c74.ink, 'start', '600'))
  b.push(wh7DTxt(70, 172, 'the gate:', 12, c74.ink, 'start', '700'))
  b.push(wh7DArrow(140, 168, 320, 168, c74.amber, 3))
  b.push(wh7DTxt(336, 172, 'Bessemer\u2019s converter, patented 1856 — 1856 − 1848 = 8 years after the Manifesto', 12, c74.ink, 'start', '600'))
  b.push(wh7DTxt(70, 206, 'steel\u2019s century follows: rails, ships, guns, girders — the converter blows the door open', 11.5, c74.mid, 'start'))
  return wh7DSvg(740, 224, 'The steel gate: of 2.25 million tons of pig iron in 1850 only about 2.2 per cent was steel, until the Bessemer converter of 1856', b.join(''))
}

/* F4 — the Crimean ledger: the composition of 450,015                  */
const wh7DF4 = (): string => {
  const b: string[] = []
  const total = 560
  const combat = Math.round(total * 73125 / 450015)
  const disease = total - combat
  b.push(wh7DTxt(90, 44, 'the Crimean ledger, 1853 to 1856', 12.5, c74.ink, 'start', '700'))
  b.push(wh7DRect(90, 62, combat, 34, c74.red, '', 0))
  b.push(wh7DRect(90 + combat, 62, disease, 34, c74.amber, '', 0))
  b.push(wh7DTxt(90 + combat / 2, 84, 'combat', 11.5, c74.white, 'middle', '700'))
  b.push(wh7DTxt(90 + combat + disease / 2, 84, 'disease and the rest', 11.5, c74.ink, 'middle', '700'))
  b.push(wh7DTxt(90, 122, '73,125 combat deaths', 12, c74.red, 'start', '700'))
  b.push(wh7DTxt(330, 122, '+ 376,890 non-combat deaths', 12, c74.amber, 'start', '700'))
  b.push(wh7DTxt(90, 144, '= 450,015 dead in all — disease about 5.2 times the battlefield', 12.5, c74.ink, 'start', '700'))
  b.push(wh7DTxt(90, 172, 'at the worst points ten men died of sickness for every one who fell to wounds', 11.5, c74.mid, 'start'))
  b.push(wh7DTxt(90, 196, 'the bar to scale: 560 px = 450,015', 11, c74.mid, 'start'))
  return wh7DSvg(740, 214, 'The Crimean ledger composition bar: 73,125 combat deaths against 376,890 non-combat deaths, 450,015 in all', b.join(''))
}

/* F5 — the Sedan funnel: the 121,000 sum and the German 9,000          */
const wh7DF5 = (): string => {
  const b: string[] = []
  const pxPer1000 = 3.8
  const w1 = Math.round(17 * pxPer1000), w2 = Math.round(21 * pxPer1000), w3 = Math.round(83 * pxPer1000)
  b.push(wh7DTxt(90, 40, 'Sedan, 1 to 2 September 1870 — the French losses, one stacked bar', 12, c74.ink, 'start', '700'))
  let x = 90
  b.push(wh7DRect(x, 56, w1, 30, c74.red, '', 0)); x += w1
  b.push(wh7DRect(x, 56, w2, 30, c74.amber, '', 0)); x += w2
  b.push(wh7DRect(x, 56, w3, 30, c74.orange, '', 0))
  b.push(wh7DTxt(90 + w1 / 2, 76, '17k', 11, c74.white, 'middle', '700'))
  b.push(wh7DTxt(90 + w1 + w2 / 2, 76, '21k', 11, c74.ink, 'middle', '700'))
  b.push(wh7DTxt(90 + w1 + w2 + w3 / 2, 76, '83k', 11, c74.white, 'middle', '700'))
  b.push(wh7DTxt(90, 112, '17,000 casualties + 21,000 captured + 83,000 surrendered = 121,000', 12, c74.ink, 'start', '700'))
  b.push(wh7DTxt(90, 132, 'Napoleon III captured with about 104,000 trapped; the empire fell two days on', 11.5, c74.mid, 'start'))
  b.push(wh7DRect(90, 152, Math.round(9 * pxPer1000), 24, c74.green, '', 0))
  b.push(wh7DTxt(90 + Math.round(9 * pxPer1000) + 12, 168, 'the German side: about 9,000 — the funnel\u2019s narrow end', 11.5, c74.ink, 'start', '600'))
  b.push(wh7DTxt(90, 200, 'bars to scale at 3.8 px per 1,000 men', 11, c74.mid, 'start'))
  return wh7DSvg(740, 216, 'The Sedan funnel: 17,000 plus 21,000 plus 83,000 makes 121,000 French lost against about 9,000 German', b.join(''))
}

/* F6 — the arms timeline: 1856 to 1884, with Berlin drawn hollow       */
const wh7DF6 = (): string => {
  const b: string[] = []
  const X = (year: number): number => 80 + (year - 1856) * 21
  b.push(wh7DLine(60, 140, 700, 140, c74.ink, 2.5))
  const ev = [
    { yr: 1856, l1: 'Bessemer\u2019s converter', ring: c74.amber, above: true },
    { yr: 1862, l1: 'the Gatling patent, 4 November', ring: c74.teal, above: false },
    { yr: 1866, l1: 'Koniggratz, 3 July — the needle gun', ring: c74.red, above: true },
    { yr: 1884, l1: 'the Maxim gun — fully automatic', ring: c74.orange, above: false },
  ]
  ev.forEach((e, i) => {
    b.push(wh7DBadge(X(e.yr), 140, `${i + 1}`, e.ring))
    const l1y = e.above ? 108 : 172
    b.push(wh7DTxt(X(e.yr), l1y, e.l1, 11.5, c74.ink, 'middle', '600'))
    b.push(wh7DTxt(X(e.yr), l1y + (e.above ? 14 : 16), `${e.yr}`, 11, c74.mid, 'middle'))
  })
  b.push(`<circle cx="700" cy="140" r="11" fill="none" stroke="${c74.sep}" stroke-width="2.4" stroke-dasharray="6 4"/>`)
  b.push(wh7DTxt(700, 108, 'Berlin, 1884 to 1885', 11.5, c74.mid, 'middle', '600'))
  b.push(wh7DTxt(700, 172, 'ch.8\u2019s whole subject', 11, c74.mid, 'middle'))
  return wh7DSvg(740, 208, 'The arms timeline from Bessemer 1856 to the Maxim gun 1884, with the Berlin Conference of 1884 to 1885 drawn hollow for the next chapter', b.join(''))
}

/* ---- solution figures (inside the exercises) ---- */

/* S1 — the 450,015 composition bar drawn as the sum it is */
const wh7DS1 = (): string => {
  const b: string[] = []
  const px = 804 / 450015
  b.push(wh7DRect(80, 46, Math.round(73125 * px), 26, c74.red, '', 0))
  b.push(wh7DTxt(80 + Math.round(73125 * px) + 12, 64, '73,125 combat deaths', 11.5, c74.ink, 'start', '600'))
  b.push(wh7DRect(80, 86, Math.round(376890 * px), 26, c74.amber, '', 0))
  b.push(wh7DTxt(80 + Math.round(376890 * px) + 12, 104, '376,890 non-combat deaths', 11.5, c74.ink, 'start', '600'))
  b.push(wh7DTxt(80, 138, 'sum:', 12, c74.mid, 'start', '700'))
  b.push(wh7DRect(80, 148, Math.round(450015 * px), 30, c74.teal, '', 0))
  b.push(wh7DTxt(84, 168, '450,015 dead in all', 12, c74.white, 'start', '700'))
  b.push(wh7DTxt(80, 200, 'bars to scale: 804 px = 450,015', 11, c74.mid, 'start'))
  return wh7DSvg(740, 216, 'The 450,015 composition bar drawn as the sum: 73,125 combat plus 376,890 disease equals the total', b.join(''))
}

/* S2 — the 121,000 Sedan sum bar drawn as the addition it is */
const wh7DS2 = (): string => {
  const b: string[] = []
  const px = 600 / 121000
  const rows = [
    { y: 44, n: 17000, color: c74.red, label: '17,000 casualties' },
    { y: 82, n: 21000, color: c74.amber, label: '21,000 captured' },
    { y: 120, n: 83000, color: c74.orange, label: '83,000 surrendered' },
  ]
  rows.forEach((r) => {
    b.push(wh7DRect(80, r.y, Math.round(r.n * px), 24, r.color, '', 0))
    b.push(wh7DTxt(80 + Math.round(r.n * px) + 12, r.y + 17, r.label, 11.5, c74.ink, 'start', '600'))
  })
  b.push(wh7DTxt(80, 166, 'sum:', 12, c74.mid, 'start', '700'))
  b.push(wh7DRect(80, 176, Math.round(121000 * px), 28, c74.teal, '', 0))
  b.push(wh7DTxt(84, 195, '121,000 French lost in all', 12, c74.white, 'start', '700'))
  b.push(wh7DTxt(80, 222, 'bars to scale: 600 px = 121,000', 11, c74.mid, 'start'))
  return wh7DSvg(740, 238, 'The 121,000 Sedan sum bar drawn as the addition: 17,000 plus 21,000 plus 83,000', b.join(''))
}

/* S3 — the arms-gap ladder: 1856 to 1862 and 1862 to 1884 */
const wh7DS3 = (): string => {
  const b: string[] = []
  const px = 18
  b.push(wh7DTxt(70, 34, 'the arms intervals, to scale', 12, c74.ink, 'start', '700'))
  b.push(wh7DRect(70, 48, 6 * px, 24, c74.teal, '', 0))
  b.push(wh7DTxt(70 + 6 * px + 12, 65, '1856 to 1862 = 6 years: converter to Gatling', 11.5, c74.ink, 'start', '600'))
  b.push(wh7DRect(70, 88, 22 * px, 24, c74.orange, '', 0))
  b.push(wh7DTxt(70 + 22 * px + 12, 105, '1862 to 1884 = 22 years: Gatling to Maxim', 11.5, c74.ink, 'start', '600'))
  b.push(wh7DTxt(70, 132, 'bars at 18 px per year', 11, c74.mid, 'start'))
  return wh7DSvg(740, 148, 'The arms gap ladder: six years from Bessemer to Gatling, twenty-two from Gatling to Maxim', b.join(''))
}

/* ================= OPENING ================= */
const openingBlocks: Block[] = [
  { kind: 'para', text: 'The engines of seat 7.1 did not stay English, and the debates of seat 7.3 did not contain them. While Parliament climbed its stair of reform and the Chartists counted their signatures, the industrial revolution crossed borders, changed owners and changed trades — from cloth to steel, from workshops to war ministries. This seat follows the engine abroad and into the armoury: who built it next (the German union, the American mill, the Japanese state factory), what it made possible (the steel gate of 1856), how its first full-scale rehearsals ran (the Crimea, the American Civil War, the wars of German unification), and what it armed (the conquest engine of the Maxim decade). The ch.7 hand-off from 7.1 still counts here: Cromford 1771 to Yawata 1901 is 130 years from one Derwent valley to a Japanese blast furnace.' },
  { kind: 'para', text: 'The pattern this seat pins is the state\u2019s arrival as an industrial entrepreneur. Britain\u2019s revolution had been private-first — partnerships, mill owners, railway companies. Everywhere else, governments led: the German customs union made the market before the railways built it; the American company at Waltham was private but the later mill city carried state-chartered corporations\u2019 ambition; Japan\u2019s Meiji government literally built model factories to be copied; Russia\u2019s Trans-Siberian was a state project from the first survey. The exam registers price exactly this contrast — AP Unit 5.4 \u2018Industrialization Spreads\u2019 and Unit 6 \u2018Consequences of Industrialization\u2019, with NCERT Theme 9\u2019s closing pages on the case of the colonies.' },
  { kind: 'callout', tone: 'historical', title: 'The word \u2018industrial war\u2019', text: 'The seat\u2019s title — the industrial-military engine — names a fusion the century itself felt arriving. Railways, telegraphs, rifles, iron hulls and shell guns each began as civilian or scientific projects; every army that bought them first bought their side-effects. By the 1860s the wars of Europe and America were being planned, supplied and reported at industrial speed, and the first observers wrote the phrase this seat carries: war itself had become an industry.' },
  { kind: 'para', text: 'How to read the figures: F1 sets the six spread stations in order; F2 zooms on the Adler, Germany\u2019s first steam railway, as the case study of the state-first pattern; F3 shows the 1850 iron census and the Bessemer gate; F4 draws the Crimean ledger\u2019s composition; F5 the Sedan funnel; F6 the arms timeline with Berlin drawn hollow — because the scramble the Maxim decade armed is chapter 8\u2019s whole subject, and this seat\u2019s close is honest about the deferral.' },
  { kind: 'para', text: 'A note on method before the stations: this seat never draws a map, because a map drawn from a schoolroom atlas invites you to colour empires before you have priced them. F1 is a ladder instead — six stations in strict time order — and the prose walks it rung by rung. The dates are pinned in the chapter engine before any prose was written, and every figure carries its scale note where scale is claimed. When you revise, do it the same way: order first, interval second, interpretation last. The interpretation is where exam marks are won, but the ordering is where they are lost.' },
  { kind: 'figure', caption: 'The spread panel — six industrial stations from Cromford 1771 to the Trans-Siberian begun 1891', svg: wh7DF1() },
]

/* ================= SECTION 1 — the spread ================= */
const sec1Blocks: Block[] = [
  { kind: 'heading', text: 'The spread across continents and oceans' },
  { kind: 'para', text: 'Belgium crossed first on the continent — British machines, British workers, a government that bought railways early — and the German lands answered with an institution rather than a machine. The Zollverein, the customs union of 1834, dissolved the internal tolls of dozens of German states and made one economic market where thirty had argued. One year on, the first German steam railway ran the six kilometres from Nuremberg to F\u00fcrth: it opened on 7 December 1835 (1835 − 1834 = 1), hauled by the Adler — the Eagle — built in Newcastle and driven by an English crew. About 1,200 passengers rode at the opening; about 500,000 rode in the first year. The sequence is the German lesson: institution first, machine second, take-off next.' },
  { kind: 'para', text: 'Across the Atlantic, the American answer was the integrated factory. The Boston Manufacturing Company, organized in 1813 by Francis Cabot Lowell and his associates at Waltham on the Charles River, put spinning and weaving under one roof for the first time anywhere — a factory that took raw cotton in and sold finished cloth out — capitalized at 400,000 dollars, a sum that dwarfed every mill then running. 1813 − 1771 = 42 years after Cromford; the power loom\u2019s plans had been memorised on a tour of British mills, and the Waltham-Lowell system that followed built an entire planned city of mills at Lowell, with boarding houses, churches and the famous \u2018mill girls\u2019 who wrote a literary magazine. America industrialised as Britain had — privately, textiles first — but at a scale the mill villages of the Derwent never attempted.' },
  { kind: 'para', text: 'Japan\u2019s turn came fastest and latest, and it was the state\u2019s from the first spade. The Meiji government commissioned the French engineer Paul Brunat in 1870 and built the Tomioka Silk Mill in 1872 (1872 − 1870 = 2) — a national model factory with French machines and French methods, meant to be copied, not monopolised: Japanese engineers trained there, then carried the technology to private mills across the country. The iron works at Yawata followed, with its first furnace fired in 1901 (1901 − 1872 = 29 years from silk to steel). Russia, meanwhile, chose the grand gesture of infrastructure: the Trans-Siberian railway, begun in 1891, stitching eleven time zones of empire together with state money and state engineers.' },
  { kind: 'para', text: 'Belgium deserves its own sentence before Germany takes the stage, because it crossed first: British machinery, British workmen and a state willing to buy railways while the railways were still strange made the little kingdom the continent\u2019s workshop within a decade of Waterloo. Its coal lay near its ports and its capital markets were old — the same five engines of seat 7.1, run at continental scale and speed. The lesson the Belgian crossing taught its neighbours was that the engines could be imported: machines bought, workers hired, methods copied. What could not be imported was the patience to keep the whole set together — which is why every later crossing, Germany\u2019s above all, leaned on the state to supply the patience the private market might not.' },
  { kind: 'figure', caption: 'The Adler panel — Germany\u2019s first steam railway from Nuremberg to F\u00fcrth, opened 7 December 1835 with the English-built Adler', svg: wh7DF2() },
  { kind: 'para', text: 'The Waltham story carries a human ledger worth pricing with the capital figure. The \u2018mill girls\u2019 who worked the Lowell city\u2019s frames were farm daughters recruited by the boarding-house system — housed, churched, magazine-writing, and strictly surveyed. Their magazines and strike letters are among the century\u2019s first industrial working-class voices in print, and their complaint — wages cut while the frames sped up — reads like the protest ladder of seat 7.3 transported across an ocean. The system\u2019s promise was dignity in industry; its proof and its contradiction lived in the same rows of windows. Price the promise and the contradiction together, and the American crossing stops being a footnote to Britain\u2019s and becomes a chapter of its own.' },
  { kind: 'para', text: 'And Japan\u2019s crossing deserves its arithmetic read aloud: the Meiji government commissioned the model in 1870, opened it in 1872, and used it as a school — French reeling technology under a French engineer, Japanese trainees in every bay, the whole establishment designed to be copied rather than kept. The private mills that outgrew it within a generation were the assignment being completed. When an exam question asks how industrialisation \u2018spread\u2019, this is the deepest answer available: it spread by teaching, not just by selling — and the states that understood that (Germany\u2019s technical schools, Japan\u2019s model factories) industrialised fastest.' },
  { kind: 'para', text: 'Set the stations side by side and the honest pattern is variety, not imitation: Britain\u2019s private-first path, Germany\u2019s union-first path, America\u2019s scale-first path, Japan\u2019s state-model path, Russia\u2019s railway-first path. What they shared was the willingness to force the pace — tariffs, charters, state mills, state rails — and what they differed on was who carried the risk. The exam register wants the pattern named, not just the dates: \u2018industrialization spreads\u2019 is AP 5.4\u2019s title, and its spread has a direction — from Britain outward, along trade lines and railway lines, arriving earliest where governments could organise and latest where they could not.' },
]

/* ================= SECTION 2 — the steel gate ================= */
const sec2Blocks: Block[] = [
  { kind: 'heading', text: 'The steel gate' },
  { kind: 'para', text: 'Recall the 1850 census from seat 7.1: of Britain\u2019s 2,250,000 tons of pig iron, only about 50,000 tons — 50,000 \u00f7 2,250,000 \u2248 2.2 per cent — became steel, because steel was made by slow, skilful, expensive processes. The metal that could hold an edge, carry a rail and survive a gun\u2019s chamber was priced like a jewel. Everything the second half of the century wanted — rails heavy enough for fast trains, hulls that could not be pierced, guns that would not burst, girders for buildings taller than stone could carry — waited behind that arithmetic.' },
  { kind: 'para', text: 'The gate opened in 1856: Henry Bessemer\u2019s converter blew air through molten pig iron and burned out the carbon in minutes instead of weeks — 1856 − 1848 = 8 years after the Manifesto, a coincidence this seat prices deliberately, because the same decade that produced the socialist analysis produced the steel that would arm the states that feared it. The converter was loud, imperfect and wildly profitable; the open-hearth refinements that followed made steel cheap enough to be ordinary. Within a generation, \u2018steel\u2019 stopped being a trade word and became the century\u2019s material adjective — steel rails, steel ships, steel cities, steel navies.' },
  { kind: 'para', text: 'The honest clause belongs here: the steel gate did not open everywhere at once. Britain\u2019s ironmasters hesitated, buying licences slowly; the American mills leapt; the German works, late to pig iron, leapt further — and by the century\u2019s end the arithmetic of 1850 had inverted, with Germany and America out-building the pioneer. The gate is also the arms story\u2019s hinge: every weapon in F6\u2019s timeline below is either steel-made or steel-improved, which is why this seat treats the converter as the year the industrial-military engine got its frame.' },
  { kind: 'para', text: 'The gate\u2019s second door opened in the same decades with electricity, and the honest note is that this seat only names it: Faraday\u2019s dynamo experiments of the 1830s became, by the century\u2019s end, the lighting of cities and the driving of trams — the so-called second industrial revolution whose full story belongs to later chapters. What matters here is the pattern it confirms: each new material or energy source followed the same ladder — laboratory curiosity, expensive novelty, industrial commodity — and each pass down the ladder shortened. Steel took centuries of chemistry and then one loud converter; electricity took decades of physics and then one generation of workshops. The engine was learning to iterate.' },
  { kind: 'figure', caption: 'The steel gate — the 1850 iron census with steel at about 2.2 per cent, and Bessemer\u2019s converter of 1856 opening the way', svg: wh7DF3() },
]

/* ================= SECTION 3 — the Crimean rehearsal ================= */
const sec3Blocks: Block[] = [
  { kind: 'heading', text: 'The Crimean rehearsal' },
  { kind: 'para', text: 'The Crimean War of 1853 to 1856 was the industrial engine\u2019s first full-scale rehearsal, and its ledger taught the century what industrial war costs. The Science Museum\u2019s register calls it the first high-technology conflict: railways carried supplies to the front in France and Britain\u2019s service, the electric telegraph brought dispatches from the peninsula to London in hours instead of weeks, and Roger Fenton\u2019s cameras brought the mud home to the public. The machines worked; the armies behind them did not keep pace with their own tools.' },
  { kind: 'para', text: 'The ledger this seat pins is the war\u2019s real verdict: 450,015 dead in all — 73,125 combat deaths against 376,890 non-combat deaths (73,125 + 376,890 = 450,015). Disease, cold and bad logistics killed about 5.2 men for every battlefield death, and at the worst points ten died of sickness for every one who fell to wounds. The arithmetic is the argument: an industrial army is only as strong as its sewers, its kitchens and its hospitals, which is why the war\u2019s most durable inventions were sanitary — Nightingale\u2019s reforms and the professional supply services that followed.' },
  { kind: 'example', title: 'Reading the Crimean composition', steps: [
    'The war\u2019s total: 450,015 dead, 1853 to 1856.',
    'Now, the split: 73,125 combat against 376,890 non-combat.',
    'Then, the multiple: 376,890 \u00f7 73,125 \u2248 5.2 — disease killed five men for every one the enemy did.',
    'So, the industrial rehearsal\u2019s lesson: logistics and hygiene are the war\u2019s first weapons.',
    'Hence, the armies that learned it — and the next war\u2019s states funded sewers before squadrons.',
  ], answer: '450,015 dead; disease about 5.2 times the battlefield — logistics and hygiene are the first weapons of industrial war' },
  { kind: 'para', text: 'The rehearsal\u2019s other lesson was about distance and time. The telegraph made the war the first conflict managed from a capital in near-real time — and made the public an audience of the war\u2019s failures, as W. H. Russell\u2019s dispatches showed. The railways made the theatres of the old grand tour into supply corridors. Neither invention chose sides; both were bought by everyone. That neutrality is the engine\u2019s signature, and it is why the arms timeline in F6 runs through civilian machines — a converter, a cranked gun, a needle rifle — before it reaches the fully automatic weapon that gave the age of empire its firepower.' },
  { kind: 'para', text: 'The ledger\u2019s arithmetic did more than shame the generals; it created a profession. Nightingale\u2019s after-war reports fought with statistics as deliberately as armies had fought with rifles, and the sanitary commissions her campaign produced rebuilt barracks, kitchens and hospitals as engineering problems. The next generation of staff colleges took the point without the shame: logistics became a science with its own tables, and the states that industrialised their supply services first — Prussia\u2019s above all — carried the lesson into 1866 and 1870. When this seat says the Crimea was a rehearsal, this is the syllabus it means: the war taught Europe how to die less of itself, and how to move an army like a shipment.' },
  { kind: 'figure', caption: 'The Crimean ledger — the composition of the war\u2019s 450,015 dead: 73,125 combat against 376,890 non-combat', svg: wh7DF4() },
]

/* ================= SECTION 4 — the industrial wars ================= */
const sec4Blocks: Block[] = [
  { kind: 'heading', text: 'The American and European industrial wars' },
  { kind: 'para', text: 'The ironclad race opened the era: France launched La Gloire in 1859, Britain answered with the all-iron HMS Warrior in 1860 (1860 − 1859 = 1 year between them), and every navy in Europe began ordering armour. The ships met in earnest at Hampton Roads on 9 March 1862, where the Union\u2019s Monitor fought the Confederacy\u2019s Virginia — rebuilt from a burnt frigate — to a five-hour stalemate that ended the era of wooden walls in a single afternoon. Neither ship sank the other; both had proven that a steam factory afloat could shrug off the guns of the age. The naval budget of every power doubled, and the arms industry had its first customers queueing.' },
  { kind: 'para', text: 'The American Civil War of 1861 to 1865 ran the full industrial checklist: railways moving armies faster than any march, the telegraph moving orders faster than any rider, ironclads closing a coast, and the rifle-musket making frontal assault a calculation of loss. Richard Gatling\u2019s gun — patented 4 November 1862, six barrels in the first model, cranked by hand — offered mechanical rate of fire; it was too new to decide that war, which was precisely the warning. The North\u2019s industrial weight — its mills, foundries and miles of track — was the strategic fact of the conflict, the first war whose outcome tracked the output of factories as closely as the courage of armies.' },
  { kind: 'para', text: 'The naval consequence of that syllabus deserves its own count. After Hampton Roads, every fleet laid down iron; after Sedan, every general staff laid timetables; and the shipyards of the next forty years turned the ironclad race into the dreadnought age — fleets whose cost entered national budgets like railways and whose influence entered foreign policy like armies. The engine had created a competition no single power could now afford to lose and no combination could afford to win: each increment of armour called for a heavier gun, each heavier gun for thicker armour, the spiral named later by the journalists who watched it. Keep that spiral in mind as chapter 8\u2019s powers posture at each other — the timetable and the shipyard are its metronome.' },
  { kind: 'para', text: 'Europe\u2019s turn came at K\u00f6niggr\u00e4tz — the battle the Germans also call Sadowa — on 3 July 1866, where Prussia\u2019s breech-loading Dreyse needle gun out-fought Austria\u2019s muzzle-loaders: the Prussian infantry could load and fire lying down, and the Austrian cavalry\u2019s charges broke against the rate of fire. The victory made the German question a Prussian answer, and it made every staff college in Europe study one number — the rate of fire the industrial army could sustain. Four years on, at Sedan on 1 to 2 September 1870 (1870 − 1866 = 4), the same engine ran at full steam: the Prussian railways moved hundreds of thousands of men to the frontier faster than France could mobilise, the army of about 104,000 under Napoleon III was trapped in the fortress\u2019s pocket, and the losses ran 17,000 casualties + 21,000 captured + 83,000 surrendered = 121,000 French against about 9,000 German. The emperor was captured; the empire fell two days on.' },
  { kind: 'para', text: 'The Ruhr\u2019s cannon foundry deserves naming here, because it is the engine\u2019s most literal face. The Krupp works at Essen grew from a small steel castings business into the armament house of the new Reich — steel guns by the thousand, exhibited at the world’s fairs alongside the looms and locomotives, sold to whichever government paid. The firm’s rise tracks the steel gate\u2019s opening exactly: no cheap steel, no mass artillery; cheap steel, and every power could buy the siege of its neighbour. The industrial-military engine was never only a state activity — private works built it and profited by it, which is why the century\u2019s peace movements aimed their arguments at shareholders as often as at chancellors.' },
  { kind: 'figure', caption: 'The Sedan funnel — the French losses as one stacked bar: 17,000 casualties, 21,000 captured, 83,000 surrendered, 121,000 in all against about 9,000 German', svg: wh7DF5() },
  { kind: 'para', text: 'Read the three wars as one syllabus and the curriculum is exact: the Crimea taught hygiene and logistics, the American war taught what industrial weight does to a strategic balance, K\u00f6niggr\u00e4tz taught rate of fire, and Sedan taught mobilisation timetables. Each lesson cost a hundred thousand men to learn. The general staffs that survived them — Prussia\u2019s above all — went home and industrialised their peacetime: railway timetables drawn for war years, reserves drilled to load in minutes, artillery works (Krupp\u2019s Essen works the biggest) contracted for steel guns by the thousand. The next war\u2019s plans were being written in the 1870s, in the language this seat has been pricing.' },
]

/* ================= SECTION 5 — the conquest engine ================= */
const sec5Blocks: Block[] = [
  { kind: 'heading', text: 'The conquest engine, and the honest close' },
  { kind: 'para', text: 'The timeline\u2019s last machine arrived in 1884: Hiram Maxim\u2019s gun, the first fully automatic machine gun — recoil loading, recoil firing, as long as the belt held. The historians\u2019 verdict on it is blunt: Martin Gilbert\u2019s phrase, \u2018the weapon most associated with imperial conquest\u2019, has stuck because it fits. A squad behind a Maxim could hold a position against columns of defenders armed with nothing faster than muzzle-loaders; the industrial power\u2019s margin over the non-industrial world had become, for the first time, a matter of machinery rather than mass or manoeuvre. 1884 − 1866 = 18 years from the needle gun\u2019s proof to full automatic fire; 1884 − 1862 = 22 from the Gatling patent.' },
  { kind: 'callout', tone: 'insight', title: 'The engine, named', text: 'By 1884 the parts of one system stand visible: Bessemer\u2019s steel for the guns and rails, the telegraph for the orders, the railways for the mass, the general staff for the timetable, the Maxim for the margin. That system — the industrial-military engine — is what turned the industrial revolution outward into the age of empire. Name its parts in an exam answer and date each one; the registers (AP 6.1 to 6.5, the GS-I imperial-scramble line) price exactly that assembly.' },
  { kind: 'para', text: 'The honest close: the very same year\u2019s conference drew the map the engine would arm. In Berlin, from November 1884 to February 1885, the European powers agreed the rules of the Scramble — effective occupation, free navigation, notification of claims — before most of them had seen the territory. This seat draws Berlin hollow in F6 on purpose: the scramble\u2019s course, the Raj\u2019s consolidation, China\u2019s century of humiliation and Japan\u2019s Meiji exception are chapter 8\u2019s whole subject, \u2018Nationalism and Imperialism\u2019. Deferring them is not a tease; it is the honest boundary between the engine and its consequences.' },
  { kind: 'para', text: 'The colonised world deserves a sentence here that chapter 8 will spend thousands giving: the engine\u2019s spread was never neutral geography. The railways that carried German grain carried Indian cotton; the mills that clothed Lancashire dressed the Raj; the telegraph that ran from London to the Crimea ran on to Calcutta. Industrial power, once built, searched for markets, materials and coaling stations — and the search shaped the map as surely as any army did. That search is why this seat\u2019s close must be honest about deferral: the machinery of expansion is priced here; the expansion itself, with its conquered and its responders, is the next chapter\u2019s census.' },
  { kind: 'para', text: 'And the bridge home: everything this chapter priced began in the five engines of seat 7.1 — coal, colonies, capital, patents, agriculture — and everything the arms timeline carries is those engines\u2019 output redirected. The factory world of seat 7.2 built the workers whose debates filled seat 7.3; the same steel gate that opened the way to cheap rails opened the way to cheap guns; the sanitary lesson of the Crimea reached back into the cities whose sewers were still unfinished. The industrial-military engine is not a separate machine from the industrial revolution — it is the same machine, with the safety off. Chapter 8 follows the safety off into the world.' },
  { kind: 'para', text: 'One more reading of F6 before the close: notice that three of its four dated machines are civilian in origin. The converter was meant for rails and girders; the Gatling\u2019s inventor pitched it as a machine that would make mass armies unnecessary by making battles too costly; the Maxim was a workshop curiosity before it was an argument for empire. The military did not invent the engine\u2019s parts — it bought them, adapted them and set their safety. That is why this seat\u2019s title names a fusion rather than a compartment: the same order form could call for bridge girders or siege guns, and the same works could fill either. The exam registers\u2019 phrase \u2018consequences of industrialization\u2019 prices exactly this ambiguity.' },
  { kind: 'figure', caption: 'The arms timeline — Bessemer 1856, Gatling 1862, K\u00f6niggr\u00e4tz 1866, Maxim 1884, with the Berlin Conference of 1884 to 1885 drawn hollow for chapter 8', svg: wh7DF6() },
  { kind: 'example', title: 'The travel times, assembled', steps: [
    'The industrial idea\u2019s three crossings, priced from the chapter\u2019s own anchors.',
    'Now, Cromford 1771 to Waltham 1813: 1813 - 1771 = 42 years — the factory crossed an ocean.',
    'Then, Cromford to Tomioka: 1872 - 1771 = 101 years — the factory crossed the world.',
    'Then, silk to steel in Japan: 1901 - 1872 = 29 years — the pupil outgrew the timetable.',
    'So, each crossing came faster than the last because each state learned from the last.',
    'Hence, 42, 101 and 29: the spread clock that F1\u2019s ladder prices.',
  ], answer: '42 years across the Atlantic, 101 years around the world, 29 years from silk to steel — the spread clock' },
]

/* ================= TERMS ================= */
const termsBlocks: Block[] = [
  { kind: 'terms', items: [
    { term: 'the Zollverein', def: 'the German customs union of 1834 — one market before one railway; the institution that preceded the machine.' },
    { term: 'the Adler', def: 'the Eagle — the English-built locomotive that opened Germany\u2019s first steam railway, Nuremberg to F\u00fcrth, on 7 December 1835.' },
    { term: 'the Waltham-Lowell system', def: 'the Boston Manufacturing Company\u2019s integrated factory of 1813 and the mill city it seeded — spinning and weaving under one roof.' },
    { term: 'the Tomioka model', def: 'the Meiji government\u2019s silk mill of 1872, built with French technology to be copied, not monopolised — the state as teacher.' },
    { term: 'the Bessemer converter', def: 'the 1856 process that blew air through molten pig iron to make steel in minutes — the gate from iron\u2019s century to steel\u2019s.' },
    { term: 'the needle gun', def: 'the Dreyse breech-loader whose rate of fire decided K\u00f6niggr\u00e4tz on 3 July 1866 — loading lying down against standing muzzle-loaders.' },
    { term: 'the ironclad', def: 'the armoured steam warship — Gloire 1859, Warrior 1860, and the first clash of Monitor and Virginia at Hampton Roads, 9 March 1862.' },
    { term: 'the Maxim gun', def: 'the first fully automatic machine gun, 1884 — recoil-loaded, belt-fed, the weapon most associated with imperial conquest.' },
    { term: 'the Berlin Conference', def: 'the powers\u2019 meeting of 1884 to 1885 that agreed the Scramble\u2019s rules — the map the industrial-military engine armed, chapter 8\u2019s subject.' },
  ] },
]

/* ================= FORMULA CARDS ================= */
const formulaBlocks: Block[] = [
  { kind: 'formula', name: 'the Crimean composition', latex: '73,125 + 376,890 = 450,015', note: 'combat plus non-combat deaths in the Crimean War, 1853 to 1856 — disease about 5.2 times the battlefield.' },
  { kind: 'formula', name: 'the Sedan sum', latex: '17,000 + 21,000 + 83,000 = 121,000', note: 'the French losses at Sedan, 1 to 2 September 1870, against about 9,000 German — the industrial army\u2019s arithmetic.' },
  { kind: 'formula', name: 'the arms intervals', latex: '1884 - 1862 = 22, \\quad 1884 - 1866 = 18', note: 'Gatling to Maxim, needle gun to Maxim — the pace of the conquest engine\u2019s firepower.' },
  { kind: 'formula', name: 'the spread clock', latex: '1813 - 1771 = 42, \\quad 1872 - 1771 = 101, \\quad 1901 - 1872 = 29', note: 'Cromford to Waltham, Cromford to Tomioka, silk to steel in Japan — the industrial idea\u2019s travel times.' },
  { kind: 'formula', name: 'the steel gate', latex: '50,000 / 2,250,000 \\approx 0.022', note: 'the 1850 iron census\u2019s steel share — the arithmetic Bessemer\u2019s converter of 1856 blew open.' },
]

/* ================= QUIZ ================= */
const quizBlocks: Block[] = [
  { kind: 'quiz', title: 'Check the engine\u2019s spread and arms', items: [
    { q: 'What was the Zollverein, and why does this seat treat it as the German lesson?',
      options: [
        'The German confederation\u2019s army reform of 1833, which standardised the states\u2019 rifles',
        'Britain\u2019s free-trade treaty with the German states of 1834',
        'The Zollverein — the German customs union of 1834 that made one economic market a year before Germany\u2019s first steam railway ran',
        'The Prussian school reform of 1835 that trained the engineers of the Ruhr',
      ], answer: 2,
      explain: 'The Zollverein of 1834 dissolved the internal tolls of dozens of German states and made one market where thirty had argued; the first German steam railway (Nuremberg to F\u00fcrth, 7 December 1835, the Adler) followed one year on — 1835 − 1834 = 1. Institution first, machine second: that sequence is the German lesson.' },
    { q: 'Which statement pins the American answer to the industrial revolution?',
      options: [
        'The Boston Manufacturing Company organized 1813 at Waltham — the world\u2019s first integrated spinning-and-weaving factory, capitalized at 400,000 dollars',
        'A Virginia plantation\u2019s slave-powered textile mill of 1813',
        'The London machine shop whose emigrants built Lowell\u2019s first looms in 1823',
        'Japan\u2019s silk model of 1872, copied by Massachusetts investors',
      ], answer: 0,
      explain: 'Francis Cabot Lowell and the Boston Associates organized the Boston Manufacturing Company in 1813 at Waltham on the Charles River, capitalized at 400,000 dollars — the first factory anywhere to take raw cotton in and sell finished cloth out; Lowell\u2019s planned mill city followed. 1813 − 1771 = 42 years after Cromford.' },
    { q: 'Which war\u2019s ledger taught the century that logistics and hygiene are industrial weapons?',
      options: [
        'The Peninsular War of 1808 to 1814',
        'The American Civil War of 1861 to 1865',
        'The Austro-Prussian War of 1866',
        'The Crimean War of 1853 to 1856 — 73,125 combat deaths against 376,890 non-combat, 450,015 in all',
      ], answer: 3,
      explain: 'The Crimea, 1853 to 1856: 73,125 + 376,890 = 450,015 dead, with disease about 5.2 times the battlefield — the first high-technology conflict (railways, telegraph, photography) whose real verdict was sanitary. Nightingale\u2019s reforms and the professional supply services are the war\u2019s durable inventions.' },
    { q: 'Where did the needle gun\u2019s rate of fire decide a war in a single afternoon?',
      options: [
        'At Sedan, where Napoleon III surrendered on 2 September 1870',
        'At K\u00f6niggr\u00e4tz — Sadowa — 3 July 1866, where Prussia\u2019s breech-loading Dreyse rifles broke Austria\u2019s muzzle-loaders',
        'At Hampton Roads, 9 March 1862, between the Monitor and the Virginia',
        'At Peterloo, 16 August 1819',
      ], answer: 1,
      explain: 'K\u00f6niggr\u00e4tz, 3 July 1866: the Prussian infantry loaded and fired lying down while Austria stood to muzzle-load — the rate of fire the industrial army could sustain became the number every staff college studied. Sedan followed four years on (1870 − 1866 = 4) with the railways doing the mobilising.' },
    { q: 'Which machine earned the phrase \u2018the weapon most associated with imperial conquest\u2019, and when?',
      options: [
        'The Gatling gun of 1862, hand-cranked with six barrels',
        'The Dreyse needle gun of the 1840s',
        'The Maxim gun of 1884 — the first fully automatic machine gun, recoil-loaded and belt-fed',
        'The Bessemer converter of 1856',
      ], answer: 2,
      explain: 'Hiram Maxim\u2019s gun of 1884 was the first fully automatic machine gun — recoil loading, recoil firing — and Martin Gilbert\u2019s phrase has stuck because it fits: a squad behind a Maxim held ground against columns armed with muzzle-loaders. The Gatling (patented 4 November 1862) was hand-cranked; the needle gun decided K\u00f6niggr\u00e4tz but not an empire.' },
  ] },
]

/* ================= EXERCISES ================= */
const exerciseBlocks: Block[] = [
  { kind: 'exercises', title: 'Work the engine\u2019s spread and arms', sets: [
    { level: 'L1', questions: [
      { q: 'Which came first in the German lands — the Zollverein or the first steam railway — and by how much?', solution: [
        'Sol. Two firsts, one year apart.',
        'Now, the Zollverein customs union: 1834.',
        'Then, the first steam railway (Nuremberg to F\u00fcrth, the Adler): 7 December 1835.',
        'So, 1835 − 1834 = 1 — one market was made one year before one railway ran on it.',
        'Hence, the Zollverein first, by one year.',
      ], answer: 'the Zollverein of 1834 came first, one year before the Adler of 1835' },
      { q: 'Where and when did the world\u2019s first integrated spinning-and-weaving factory open, and with what capital?', solution: [
        'Sol. One factory, one date, one sum.',
        'Now, the Boston Manufacturing Company at Waltham, Massachusetts — organized 1813.',
        'Then, its capital: 400,000 dollars, a sum that dwarfed every mill then running.',
        'So, raw cotton went in and finished cloth came out — under one roof, for the first time anywhere.',
        'Hence, Waltham, 1813, capitalized at 400,000 dollars.',
      ], answer: 'Waltham, 1813, capitalized at 400,000 dollars' },
      { q: 'How many years separate Japan\u2019s Tomioka Silk Mill (1872) from the first furnace at Yawata (1901)?', solution: [
        'Sol. Silk to steel, one subtraction.',
        'Now, 1901 − 1872 = 29.',
        'So, the state model factory of 1872 and the steel works of 1901 bracket the Meiji industrialisation\u2019s first generation.',
        'Hence, 29 years from silk to steel.',
      ], answer: '29 years (1901 − 1872 = 29)' },
    ] },
    { level: 'L2', questions: [
      { q: 'Assemble the Crimean ledger: 73,125 combat deaths plus 376,890 non-combat deaths. What is the total, and what share of it is disease?', solution: [
        'Sol. One addition, one share.',
        'Now, the total: 73,125 + 376,890 = 450,015 dead in all.',
        'Then, the disease share: 376,890 \u00f7 450,015 \u2248 0.838 — about 83.8 per cent.',
        'So, the battlefield was the minority of the war\u2019s dying — the sewers and the supply trains were the front line.',
        'Hence, 450,015 in all, about 83.8 per cent non-combat.',
      ], answer: '450,015 in all; 376,890 \u00f7 450,015 \u2248 83.8 per cent non-combat',
        figures: [{ caption: 'the 450,015 composition bar drawn as the sum: 73,125 combat plus 376,890 disease', svg: wh7DS1() }] },
      { q: 'How many years after Bessemer\u2019s converter (1856) did the Gatling patent (1862) and the Maxim gun (1884) arrive?', solution: [
        'Sol. Two arrivals off one spine.',
        'Now, converter to Gatling: 1862 − 1856 = 6 years.',
        'Then, Gatling to Maxim: 1884 − 1862 = 22 years — the ladder drawn in the lesson\u2019s solution figure.',
        'So, the mechanical-rate-of-fire idea took 22 years to become fully automatic.',
        'Hence, 6 years and 22 years.',
      ], answer: '6 years (1862 − 1856) and 22 years (1884 − 1862)',
        figures: [{ caption: 'the arms-gap ladder: 1856 to 1862 = 6 years, 1862 to 1884 = 22 years', svg: wh7DS3() }] },
      { q: 'The Adler carried about 1,200 passengers at its opening and about 500,000 in its first year. Roughly how many opening-day crowds is the year?', solution: [
        'Sol. One division, honestly rounded.',
        'Now, 500,000 \u00f7 1,200 \u2248 417.',
        'So, the first year carried about 417 opening days\u2019 worth of passengers — the appetite for rail was immediate.',
        'Hence, roughly 417 opening-day crowds.',
      ], answer: 'about 417 (500,000 \u00f7 1,200 \u2248 417)' },
    ] },
    { level: 'L3', questions: [
      { q: 'Price the ironclad race: Gloire 1859, Warrior 1860, Hampton Roads 9 March 1862. What intervals separate the three?', solution: [
        'Sol. Two intervals, one arms race.',
        'Now, France to Britain: 1860 − 1859 = 1 year from La Gloire to HMS Warrior.',
        'Then, launch to battle: 1862 − 1860 = 2 years from the Warrior to the Monitor-Virginia stalemate.',
        'So, the ironclad idea ran from drawing board to decisive stalemate in about three years.',
        'Hence, 1 year and then 2 years.',
      ], answer: '1 year (1859 to 1860) and 2 years (1860 to 1862)' },
      { q: 'Assemble the Sedan sum: 17,000 casualties + 21,000 captured + 83,000 surrendered. What did the French lose in all, and how does it compare with the German about 9,000?', solution: [
        'Sol. One stacked addition, one comparison.',
        'Now, the French sum: 17,000 + 21,000 + 83,000 = 121,000.',
        'Then, the comparison: 121,000 \u00f7 9,000 \u2248 13.4 — the German losses were about one thirteenth of the French.',
        'So, the railway-borne mobilisation and the steel artillery made Sedan the industrial army\u2019s demonstration.',
        'Hence, 121,000 French lost against about 9,000 German.',
      ], answer: '121,000 in all (17,000 + 21,000 + 83,000); about 13.4 times the German 9,000',
        figures: [{ caption: 'the 121,000 Sedan sum bar drawn as the addition: 17,000 plus 21,000 plus 83,000', svg: wh7DS2() }] },
      { q: 'How many years after Cromford (1771) did the Waltham system (1813) and the Tomioka model (1872) arrive?', solution: [
        'Sol. The industrial idea\u2019s travel times.',
        'Now, Cromford to Waltham: 1813 − 1771 = 42 years.',
        'Then, Cromford to Tomioka: 1872 − 1771 = 101 years.',
        'So, the factory crossed an ocean in two generations and the whole world in three.',
        'Hence, 42 years and 101 years.',
      ], answer: '42 years (1813 − 1771) and 101 years (1872 − 1771)' },
    ] },
    { level: 'L4', questions: [
      { q: 'The Crimean disease deaths were 376,890 against 73,125 combat deaths. What multiple is the disease toll, and what did that arithmetic teach the armies?', solution: [
        'Sol. One division, one lesson.',
        'Now, the multiple: 376,890 \u00f7 73,125 \u2248 5.2.',
        'Then, the teaching: disease killed about five men for every battlefield death — at the worst points, ten for one.',
        'So, the first industrial war\u2019s real enemy was the camp\u2019s own water, filth and cold; the reforms that followed were sanitary, not tactical.',
        'Hence, about 5.2 times, and the lesson is sewers before squadrons.',
      ], answer: 'about 5.2 times (376,890 \u00f7 73,125); the lesson: sewers, kitchens and hospitals are the first weapons' },
      { q: 'K\u00f6niggr\u00e4tz (1866) to Sedan (1870): what interval separates them, and what had the railways changed about war\u2019s speed?', solution: [
        'Sol. One interval, one transformation.',
        'Now, the interval: 1870 − 1866 = 4 years.',
        'Then, the change: Prussia\u2019s railways moved hundreds of thousands to the frontier on timetables, so mobilisation ran in days where marches had taken weeks.',
        'So, Sedan\u2019s trap — about 104,000 Frenchmen caught in a pocket — was a railway product before it was a battlefield product.',
        'Hence, 4 years apart, with the timetable as the new weapon.',
      ], answer: '4 years (1870 − 1866 = 4); the railways turned weeks of marching into days of mobilisation' },
    ] },
    { level: 'L5', questions: [
      { q: 'Order the spread with its largest gaps: Cromford 1771, Waltham 1813, the Zollverein 1834, the Adler 1835, Tomioka 1872, Yawata 1901. Which three intervals are the largest?', solution: [
        'Sol. Six stations, five gaps, three winners.',
        'Now, the gaps: 1813 − 1771 = 42; 1834 − 1813 = 21; 1835 − 1834 = 1; 1872 − 1835 = 37; 1901 − 1872 = 29.',
        'Then, ranked: 42 (Cromford to Waltham), 37 (Adler to Tomioka), 29 (Tomioka to Yawata).',
        'So, the engine\u2019s long jumps are the American crossing, the German-to-Japanese passage, and Japan\u2019s own silk-to-steel generation.',
        'Hence, 42, 37 and 29 years.',
      ], answer: '42 years (1771 to 1813), 37 years (1835 to 1872), 29 years (1872 to 1901)' },
      { q: 'Verify the Maxim\u2019s two intervals — 22 years after the Gatling patent (1862) and 18 years after K\u00f6niggr\u00e4tz (1866) — and state what full automatic fire changed.', solution: [
        'Sol. Two checks, one change.',
        'Now, the first interval: 1884 − 1862 = 22 \u2713.',
        'Then, the second: 1884 − 1866 = 18 \u2713.',
        'Then, the change: recoil loading and firing meant the gun fed itself as long as the belt held — rate of fire stopped depending on a hand or a stride.',
        'So, the industrial margin over the non-industrial world became a matter of machinery, not mass or manoeuvre.',
        'Hence, 22 and 18 verified; the change is autonomy of fire.',
      ], answer: '22 years and 18 years verified; full automatic fire made the industrial margin a matter of machinery' },
    ] },
    { level: 'L6', questions: [
      { q: 'Assemble the chapter\u2019s whole engine in one ledger: one anchor and its date from each of the four seats, and the chapter\u2019s full span.', solution: [
        'Sol. Four anchors, one span.',
        'Now, the anchors: 7.1 the engines — Cromford, 1771; 7.2 the factory world — the 1833 Factory Act; 7.3 the debate — the Manifesto, February 1848; 7.4 the spread and arms — the Adler 1835 and the Maxim 1884.',
        'Then, the span: from 1771 to the Berlin Conference\u2019s close in 1885 — 1885 − 1771 = 114 years.',
        'So, the chapter\u2019s arc runs from one Derwent valley to a world conference drawing the map the engine armed.',
        'Hence, four anchors as listed, and 114 years from Cromford to Berlin.',
      ], answer: 'Cromford 1771, the 1833 Factory Act, the Manifesto of February 1848, the Adler 1835 and Maxim 1884; the span 1771 to 1885 = 114 years' },
      { q: 'Write the honest close: what did the Berlin Conference of 1884 to 1885 open, and why is it chapter 8\u2019s subject rather than a section of this seat?', solution: [
        'Sol. One conference, one boundary.',
        'Now, the opening: Berlin agreed the Scramble\u2019s rules — effective occupation, notification, free navigation — for a partition the powers had barely begun.',
        'Then, the boundary: the scramble\u2019s course (the Raj\u2019s consolidation, China\u2019s century, Japan\u2019s exception) is the NEXT chapter\u2019s whole subject — \u2018Nationalism and Imperialism\u2019.',
        'Then, the arms timeline\u2019s last arrow points at Berlin drawn hollow: the engine of this chapter is the cause; the mapped world is the effect.',
        'So, deferring is honest bookkeeping — the seat prices the machine, the chapter prices what the machine did.',
        'Hence, Berlin opens the Scramble, and it rides chapter 8 by design, not omission.',
      ], answer: 'Berlin 1884 to 1885 opened the Scramble\u2019s rules; its course is chapter 8\u2019s whole subject by design' },
    ] },
  ] },
]

/* ================= EXPORT ================= */
export const lessonWh704: Lesson = {
  id: 'wh-industrial-military-engine',
  number: '7.4',
  title: 'The Industrial-Military Engine',
  concepts: [
    'the spread across continents',
    'the Zollverein and the Adler',
    'the Waltham system',
    'Japan\u2019s state mills',
    'the Crimean rehearsal',
    'the ironclad race',
    'Sedan\u2019s railway armies',
    'the conquest engine',
  ],
  objectives: [
    'Track the spread: Cromford 1771 to Waltham 1813 (42 years) to the Zollverein 1834 and the Adler 7 December 1835 (1835 − 1834 = 1) to Tomioka 1872 (Brunat commissioned 1870) and Yawata 1901 (1901 − 1872 = 29) to the Trans-Siberian begun 1891',
    'Open the steel gate: the 1850 census\u2019s 50,000 of 2,250,000 tons (about 2.2 per cent) and Bessemer\u2019s converter of 1856 (1856 − 1848 = 8 after the Manifesto)',
    'Price the Crimean rehearsal: 73,125 + 376,890 = 450,015 dead in 1853 to 1856, disease about 5.2 times the battlefield, the first high-technology conflict (railways, telegraph, photography)',
    'Run the industrial wars: Gloire 1859 to Warrior 1860 (1 year) to Hampton Roads 9 March 1862; Gatling patented 4 November 1862; K\u00f6niggr\u00e4tz 3 July 1866 (the needle gun); Sedan 1 to 2 September 1870 (1870 − 1866 = 4), the losses 17,000 + 21,000 + 83,000 = 121,000 against about 9,000 German',
    'Arm the conquest engine: the Maxim gun of 1884, the first fully automatic machine gun (1884 − 1862 = 22, 1884 − 1866 = 18), \u2018the weapon most associated with imperial conquest\u2019',
    'Close honestly: the Berlin Conference of 1884 to 1885 opened the Scramble\u2019s rules — and the scramble itself is chapter 8\u2019s whole subject, drawn hollow in the arms timeline by design',
  ],
  prerequisites: ['wh-why-britain-first', 'wh-factory-world-and-its-cities', 'wh-capitalism-socialism-debate'],
  sources: ['wh-web-spread', 'wh-web-arms', 'wh-ncert-canon', 'wh-survey-ground'],
  blocks: [
    ...openingBlocks,
    ...sec1Blocks,
    ...sec2Blocks,
    ...sec3Blocks,
    ...sec4Blocks,
    ...sec5Blocks,
    ...termsBlocks,
    ...formulaBlocks,
    ...quizBlocks,
    ...exerciseBlocks,
  ],
}
