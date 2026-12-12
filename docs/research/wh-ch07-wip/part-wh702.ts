import type { Lesson, Block } from '../../../src/data/library/types'

/* part-wh702 — seat 7.2 'The Factory World and Its Cities' (HSS RUN 12, task 12-2,
 * SOLO relaunch after an empty wave — the RUN 9/10 precedent). Staged saves:
 * helpers + figures first, then the body sections, then quiz + exercises +
 * the lesson export. The palette is the 2284c81f DLD slate: 11 hexes, no warm
 * palette anywhere, authored DIRECTLY on slate. */

const c72 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const f72 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const wh7BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const wh7BTxt = (x: number, y: number, s: string, size = 13, color = c72.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f72}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const wh7BLine = (x1: number, y1: number, x2: number, y2: number, color = c72.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const wh7BBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const wh7BRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.6): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const wh7BDot = (x: number, y: number, color = c72.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const wh7BPoly = (pts: string, fill: string, stroke: string, sw = 1.6, dash = ''): string =>
  `<polygon points="${pts}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const wh7BArrow = (x1: number, y1: number, x2: number, y2: number, color = c72.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
/* amendment 16 badge: light disc, colour on the RING, dark ink number, radius >= 10.5 */
const wh7BBadge = (x: number, y: number, n: number | string, ring: string, r = 13): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c72.white}" stroke="${ring}" stroke-width="2.5"/>` +
  wh7BTxt(x, y + 4.5, String(n), 12.5, c72.ink, 'middle', '700')

/* wh7B figure functions                                               */

/* F1 — the factory clock: the season and the task yield to the shift  */
const wh7BF1 = (): string => {
  const b: string[] = []
  b.push(wh7BBox(140, 14, 460, 44, c72.panel, c72.ink))
  b.push(wh7BTxt(370, 42, 'The factory clock: the season yields to the shift', 13, c72.ink))
  b.push(wh7BBox(60, 84, 280, 150, c72.paper, c72.sep))
  b.push(wh7BTxt(210, 110, 'before: the season and the task', 12.5, c72.tealInk, 'middle', '700'))
  b.push(wh7BTxt(200, 148, 'work starts with the light', 11.5, c72.ink))
  b.push(wh7BTxt(200, 172, 'it ends when the task ends', 11.5, c72.ink))
  b.push(wh7BTxt(200, 196, 'no gate, no bell, no fine book', 11.5, c72.ink))
  b.push(wh7BBox(400, 84, 280, 150, c72.paper, c72.sep))
  b.push(wh7BTxt(550, 110, 'after: the clock and the shift', 12.5, c72.teal, 'middle', '700'))
  const cx = 540, cy = 168, r = 38
  b.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c72.white}" stroke="${c72.tealInk}" stroke-width="2.5"/>`)
  for (let i = 0; i < 12; i++) {
    const ang = (i * Math.PI) / 6
    const x1 = cx + 31 * Math.sin(ang), y1 = cy - 31 * Math.cos(ang)
    const x2 = cx + 37 * Math.sin(ang), y2 = cy - 37 * Math.cos(ang)
    b.push(wh7BLine(x1, y1, x2, y2, c72.tealInk, 1.4))
  }
  b.push(wh7BLine(cx, cy, cx, cy - 22, c72.ink, 2.2))
  b.push(wh7BLine(cx, cy, cx + 16, cy - 8, c72.amber, 2.2))
  b.push(wh7BDot(cx, cy, c72.ink, 3))
  b.push(wh7BTxt(550, 222, 'the gate, the bell, the fine book', 11.5, c72.ink))
  b.push(wh7BArrow(346, 160, 394, 160, c72.amber, 2.5))
  b.push(wh7BBox(110, 262, 520, 64, c72.panel2, c72.sep))
  b.push(wh7BTxt(370, 286, 'the factory is a machine of hours, walls and workers — the engine only powers it', 12, c72.ink, 'middle', '700'))
  b.push(wh7BTxt(370, 308, 'the shift replaces the season; the clock replaces the task', 11.5, c72.tealInk))
  return wh7BSvg(740, 340, 'The factory clock: before the factory, work started with the light and ended when the task ended, with no gate, no bell and no fine book; after Cromford, the clock and the shift rule the day through the gate, the bell and the fine book, because the factory is a machine of hours, walls and workers that the engine only powers', b)
}

/* F2 — the three age bands of the 1833 Factory Act, bars to scale     */
const wh7BF2 = (): string => {
  const b: string[] = []
  b.push(wh7BBox(140, 14, 460, 44, c72.panel, c72.ink))
  b.push(wh7BTxt(370, 42, 'The 1833 Factory Act: the three age bands', 13, c72.ink))
  b.push(`<rect x="120" y="80" width="480" height="40" rx="4" fill="${c72.white}" stroke="${c72.red}" stroke-width="2" stroke-dasharray="7 5"/>`)
  b.push(wh7BLine(126, 86, 148, 114, c72.red, 2))
  b.push(wh7BLine(148, 86, 126, 114, c72.red, 2))
  b.push(wh7BTxt(380, 105, 'under 9: barred from the textile mills', 12.5, c72.red, 'middle', '700'))
  b.push(wh7BBadge(100, 100, 1, c72.red))
  b.push(wh7BRect(120, 152, 320, 40, c72.teal, c72.teal, 1.6))
  b.push(wh7BTxt(280, 177, 'ages 9 to 13: 8 hours a day', 12.5, c72.white, 'middle', '700'))
  b.push(wh7BTxt(452, 177, '48 h a week', 12, c72.teal, 'start', '700'))
  b.push(wh7BBadge(100, 172, 2, c72.teal))
  b.push(wh7BRect(120, 224, 480, 40, c72.green, c72.green, 1.6))
  b.push(wh7BTxt(360, 249, 'ages 13 to 18: 12 hours a day', 12.5, c72.white, 'middle', '700'))
  b.push(wh7BBadge(100, 244, 3, c72.green))
  b.push(wh7BTxt(370, 292, 'bars to scale in daily hours: 8 h against 12 h, the barred band an empty outline', 11.5, c72.mid))
  b.push(wh7BBox(150, 312, 440, 56, c72.panel2, c72.amber))
  b.push(wh7BTxt(370, 334, 'the 9 to 13 week: 48 h ÷ 8 h = 6 days, two hours of schooling on top', 12, c72.ink, 'middle', '700'))
  b.push(wh7BTxt(370, 354, 'the first factory inspectorate: four inspectors, law with teeth', 11.5, c72.tealInk))
  return wh7BSvg(740, 384, 'The three age bands of the 1833 Factory Act as bars to scale in daily hours: under nines barred from the textile mills shown as an empty dashed outline, ages 9 to 13 at 8 hours a day totalling 48 hours a week over six days with two hours of schooling, and ages 13 to 18 at 12 hours a day, enforced by the first factory inspectorate of four inspectors', b)
}

/* F3 — the Chadwick table, July 1842: three cities by three ranks     */
const wh7BF3 = (): string => {
  const b: string[] = []
  b.push(wh7BBox(140, 14, 460, 44, c72.panel, c72.ink))
  b.push(wh7BTxt(370, 42, 'Chadwick\u2019s table, July 1842: average age at death', 13, c72.ink))
  const cols: Array<[number, string]> = [
    [220, 'professional'],
    [340, 'tradesmen'],
    [460, 'labourers'],
  ]
  for (const [x, name] of cols) {
    b.push(wh7BRect(x, 80, 120, 32, c72.panel, c72.sep, 1.4))
    b.push(wh7BTxt(x + 60, 100, name, 11.5, c72.tealInk, 'middle', '700'))
  }
  const rows: Array<[string, number, number, number]> = [
    ['Manchester', 38, 20, 17],
    ['Liverpool', 35, 22, 15],
    ['Rutland', 52, 41, 38],
  ]
  let y = 112
  for (const [city, p, t, l] of rows) {
    b.push(wh7BRect(100, y, 120, 56, c72.panel, c72.sep, 1.4))
    b.push(wh7BTxt(160, y + 33, city, 12.5, c72.ink, 'middle', '700'))
    b.push(wh7BRect(220, y, 120, 56, c72.paper, c72.sep, 1.4))
    b.push(wh7BTxt(280, y + 34, String(p), 14, c72.tealInk, 'middle', '700'))
    b.push(wh7BRect(340, y, 120, 56, c72.paper, c72.sep, 1.4))
    b.push(wh7BTxt(400, y + 34, String(t), 14, c72.ink, 'middle', '700'))
    b.push(wh7BRect(460, y, 120, 56, c72.paper, c72.sep, 1.4))
    b.push(wh7BTxt(520, y + 34, String(l), 14, c72.red, 'middle', '700'))
    y += 56
  }
  b.push(wh7BTxt(648, 148, '52 \u2212 38 = 14', 12, c72.amber, 'middle', '700'))
  b.push(wh7BTxt(648, 166, 'Rutland over Manchester', 11, c72.ink))
  b.push(wh7BTxt(648, 204, '38 \u2212 17 = 21', 12, c72.amber, 'middle', '700'))
  b.push(wh7BTxt(648, 222, 'Manchester, rank to rank', 11, c72.ink))
  b.push(wh7BTxt(648, 260, '35 \u2212 15 = 20', 12, c72.amber, 'middle', '700'))
  b.push(wh7BTxt(648, 278, 'Liverpool, rank to rank', 11, c72.ink))
  b.push(wh7BBox(110, 296, 520, 60, c72.panel2, c72.sep))
  b.push(wh7BTxt(370, 318, 'the average age at death, priced by rank: the towns killed the poor fastest', 12, c72.ink, 'middle', '700'))
  b.push(wh7BTxt(370, 340, 'the rural control: Rutland\u2019s labourers at 38 matched Manchester\u2019s professionals', 11.5, c72.tealInk))
  return wh7BSvg(740, 372, 'Chadwick table of July 1842, average age at death by rank: Manchester 38 professional, 20 tradesmen, 17 labourers; Liverpool 35, 22, 15; Rutland 52, 41, 38. The gaps read 52 minus 38 is 14 Rutland over Manchester, 38 minus 17 is 21 Manchester rank to rank, 35 minus 15 is 20 Liverpool rank to rank; Rutland rural labourers at 38 matched Manchester professionals', b)
}

/* F4 — the cholera years: autumn 1831 to September 1854               */
const wh7BF4 = (): string => {
  const b: string[] = []
  b.push(wh7BBox(140, 14, 460, 44, c72.panel, c72.ink))
  b.push(wh7BTxt(370, 42, 'The cholera years: 1831 to 1854', 13, c72.ink))
  b.push(wh7BLine(80, 200, 660, 200, c72.ink, 2.5))
  for (const yr of [1831, 1836, 1841, 1846, 1851]) {
    const px = 80 + (yr - 1831) * 24
    b.push(wh7BLine(px, 196, px, 204, c72.mid, 1.4))
    b.push(wh7BTxt(px, 222, String(yr), 11, c72.mid))
  }
  b.push(wh7BDot(80, 200, c72.tealInk, 6))
  b.push(wh7BLine(80, 194, 80, 148, c72.tealInk, 1.4, '4 4'))
  b.push(wh7BTxt(140, 122, 'autumn 1831: the first cases', 12, c72.tealInk, 'middle', '700'))
  b.push(wh7BTxt(140, 140, 'the disease lands on the port towns', 11, c72.ink))
  b.push(wh7BDot(104, 200, c72.amber, 6))
  b.push(wh7BLine(104, 206, 104, 240, c72.amber, 1.4, '4 4'))
  b.push(wh7BTxt(160, 258, 'summer 1832: the epidemic', 12, c72.amber, 'middle', '700'))
  b.push(wh7BTxt(160, 278, 'Britain 32,000 dead; London 6,536', 11, c72.ink))
  b.push(wh7BTxt(160, 296, '\u201cKing Cholera\u201d crosses the map', 11, c72.ink))
  b.push(wh7BDot(488, 200, c72.green, 6))
  b.push(wh7BLine(488, 194, 488, 148, c72.green, 1.4, '4 4'))
  b.push(wh7BTxt(468, 122, '1848 to 1849: the second epidemic', 12, c72.green, 'middle', '700'))
  b.push(wh7BTxt(468, 140, 'the Public Health Act, 1848', 11, c72.ink))
  b.push(wh7BTxt(478, 158, '1848 \u2212 1842 = 6 years after Chadwick\u2019s table', 11, c72.amber, 'end'))
  b.push(wh7BDot(632, 200, c72.red, 6))
  b.push(wh7BLine(632, 206, 632, 240, c72.red, 1.4, '4 4'))
  b.push(wh7BTxt(596, 258, 'September 1854: Snow at the pump', 12, c72.red, 'middle', '700'))
  b.push(wh7BTxt(596, 278, 'more than 500 deaths around Broad Street', 11, c72.ink))
  b.push(wh7BTxt(596, 296, 'the handle removed 8 September', 11, c72.ink))
  b.push(wh7BBox(110, 318, 520, 44, c72.panel2, c72.sep))
  b.push(wh7BTxt(370, 336, 'the authorities blamed the smell; the water carried the truth', 11.5, c72.ink))
  b.push(wh7BTxt(370, 352, 'the pump\u2019s handle was the first clue the towns could act on', 11.5, c72.tealInk))
  return wh7BSvg(740, 378, 'The cholera years on one time axis: autumn 1831 the first cases land on the port towns; the summer 1832 epidemic kills 32,000 across Britain with 6,536 in London under the name King Cholera; the second epidemic of 1848 to 1849 arrives as the Public Health Act of 1848 passes, six years after Chadwick; September 1854 more than 500 deaths around the Broad Street pump, the handle removed 8 September', b)
}

/* F5 — Manchester's doubling stair, 1801 to 1901                      */
const wh7BF5 = (): string => {
  const b: string[] = []
  b.push(wh7BBox(140, 14, 460, 44, c72.panel, c72.ink))
  b.push(wh7BTxt(370, 42, 'Manchester\u2019s doubling stair, 1801 to 1901', 13, c72.ink))
  b.push(wh7BLine(120, 330, 640, 330, c72.ink, 2.5))
  b.push(wh7BRect(170, 298.5, 120, 31.5, c72.teal, c72.teal, 1.6))
  b.push(wh7BTxt(230, 286, 'under 75,000', 12, c72.ink, 'middle', '700'))
  b.push(wh7BTxt(230, 352, '1801', 12, c72.ink))
  b.push(wh7BRect(330, 204, 120, 126, c72.green, c72.green, 1.6))
  b.push(wh7BTxt(390, 192, 'more than 300,000', 12, c72.ink, 'middle', '700'))
  b.push(wh7BTxt(390, 352, '1851', 12, c72.ink))
  b.push(wh7BRect(490, 78, 120, 252, c72.amber, c72.amber, 1.6))
  b.push(wh7BTxt(550, 72, '600,000 and more', 12, c72.ink, 'middle', '700'))
  b.push(wh7BTxt(550, 352, '1901', 12, c72.ink))
  b.push(wh7BArrow(300, 296, 326, 212, c72.amber, 2))
  b.push(wh7BTxt(312, 262, '\u00d74', 12.5, c72.amber, 'middle', '700'))
  b.push(wh7BArrow(458, 200, 484, 88, c72.amber, 2))
  b.push(wh7BTxt(466, 148, '\u00d72 on', 12.5, c72.amber, 'middle', '700'))
  b.push(wh7BTxt(370, 378, 'bars to scale: 75 thousand, 300 thousand, 600 thousand \u2014 the stair of one mill town', 11.5, c72.mid))
  b.push(wh7BBox(110, 392, 520, 48, c72.panel2, c72.sep))
  b.push(wh7BTxt(370, 412, '4\u00d7 in the 50 years to 1851, another doubling on to 1901', 12, c72.ink, 'middle', '700'))
  b.push(wh7BTxt(370, 430, 'the mills peaked at 108 in 1853; the municipal borough came 37 years after the first census', 11.5, c72.tealInk))
  return wh7BSvg(740, 456, 'Manchester doubling stair drawn to scale: under 75,000 people in 1801, more than 300,000 by 1851, a fourfold in 50 years, and 600,000 and more by 1901, another doubling on; the mill count peaked at 108 in 1853 and the municipal borough arrived 37 years after the first census', b)
}

/* F6 — the census of 30 March 1851: the urban-majority panel          */
const wh7BF6 = (): string => {
  const b: string[] = []
  b.push(wh7BBox(140, 14, 460, 44, c72.panel, c72.ink))
  b.push(wh7BTxt(370, 42, 'The census of 30 March 1851: the urban majority', 13, c72.ink))
  b.push(wh7BTxt(370, 110, '17,922,768', 14.5, c72.ink, 'middle', '700'))
  b.push(wh7BTxt(370, 132, 'counted in Great Britain on 30 March 1851', 12, c72.ink))
  b.push(wh7BTxt(370, 158, 'about twice the 9,000,000 of 1801: 17,922,768 ÷ 9,000,000 \u2248 2.0', 12, c72.teal, 'middle', '700'))
  b.push(wh7BRect(110, 200, 520, 44, c72.white, c72.sep, 2))
  b.push(wh7BRect(110, 200, 281, 44, c72.teal, c72.teal, 1.6))
  b.push(wh7BTxt(250, 227, 'in towns: about 54 percent', 12, c72.white, 'middle', '700'))
  b.push(wh7BTxt(510, 227, 'still rural', 12, c72.ink, 'middle', '700'))
  b.push(wh7BTxt(370, 272, 'the first urban-majority census: over half lived in towns', 12.5, c72.ink, 'middle', '700'))
  b.push(wh7BBox(110, 296, 520, 56, c72.panel2, c72.sep))
  b.push(wh7BTxt(370, 318, '50 years, and the count doubled \u2014 the towns took the doubling', 11.5, c72.tealInk))
  b.push(wh7BTxt(370, 338, 'the census mirror: the factory world now held the majority of the people', 11.5, c72.ink))
  return wh7BSvg(740, 370, 'The census of 30 March 1851 panel: 17,922,768 people counted in Great Britain, about twice the 9,000,000 of 1801 since 17,922,768 divided by 9,000,000 is about 2.0, and the urban bar shows about 54 percent living in towns, the first urban-majority census, over half the population in towns for the first time', b)
}

/* F7 — the Great Exhibition ledger, 1851                              */
const wh7BF7 = (): string => {
  const b: string[] = []
  b.push(wh7BBox(140, 14, 460, 44, c72.panel, c72.ink))
  b.push(wh7BTxt(370, 42, 'The Great Exhibition ledger, 1851', 13, c72.ink))
  const cells: Array<{ x: number; y: number; num: string; col: string; l1: string; l2: string }> = [
    { x: 100, y: 84, num: '167', col: c72.teal, l1: 'days: 1 May to 15 October', l2: '30+30+31+31+30+15' },
    { x: 300, y: 84, num: '13,000', col: c72.green, l1: 'exhibits under the glass', l2: 'machines, goods, colonies' },
    { x: 500, y: 84, num: '6,039,722', col: c72.amber, l1: 'visitors: about one third', l2: 'of the census (33.7 percent)' },
    { x: 100, y: 200, num: '42,831', col: c72.tealInk, l1: 'the reported average day', l2: '109,915 at the 7 October peak' },
    { x: 300, y: 200, num: '4.5 million', col: c72.green, l1: 'shilling admissions', l2: '74.5 percent of attendance' },
    { x: 500, y: 200, num: '23 acres', col: c72.red, l1: 'of glass: about 92,000 m\u00b2', l2: '5,000 labourers, five months' },
  ]
  for (const c of cells) {
    b.push(wh7BBox(c.x, c.y, 190, 92, c72.paper, c72.sep))
    b.push(wh7BTxt(c.x + 95, c.y + 34, c.num, 14, c.col, 'middle', '700'))
    b.push(wh7BTxt(c.x + 95, c.y + 58, c.l1, 11.5, c72.ink))
    b.push(wh7BTxt(c.x + 95, c.y + 76, c.l2, 11, c72.mid))
  }
  b.push(wh7BBox(110, 320, 520, 64, c72.panel2, c72.sep))
  b.push(wh7BTxt(370, 342, 'the century\u2019s self-portrait: machines and colonies under one glass roof', 12, c72.ink, 'middle', '700'))
  b.push(wh7BTxt(370, 364, 'the new rich and the new poor, both counted \u2014 the debate is 7.3\u2019s', 11.5, c72.tealInk))
  return wh7BSvg(740, 404, 'The Great Exhibition ledger of 1851 in six counts: 167 days from 1 May to 15 October, 13,000 exhibits under the glass, 6,039,722 visitors about one third of the census at 33.7 percent, the reported average day 42,831 with the 7 October peak at 109,915, 4.5 million shilling admissions making 74.5 percent of attendance, and 23 acres of glass about 92,000 square metres raised by 5,000 labourers in about five months', b)
}

/* ---- 1. the opening ---- */
const openingBlocks: Block[] = [
  { kind: 'heading', text: 'Sixty-two years from the mill to the law' },
  { kind: 'para', text: 'Lesson 7.1 ended with the engines \u2014 coal islands, colonies, capital, the patent culture and the fields \u2014 firing together on one small island. This lesson walks into what those engines actually built: a new world of work. The frame is one lifetime wide: from Cromford mill, opened in 1771 as the first factory village, to the Factory Act of 1833, the first with teeth, is 1833 \u2212 1771 = 62 years. In those 62 years the machine shaped its workforce, the clock replaced the season, children kept the ledger of hours, and the towns grew faster than anyone could govern them. The engines made the world; the factory world is where its bills came in.' },
  { kind: 'para', text: 'The route runs in five stops, each with its own pinned numbers. First the factory as machine: why the building, the clock and the shift beat the cottage and the task, and why the factory won. Second the children\u2019s ledger: the Act of 1833\u2019s three age bands \u2014 under-9s barred, ages 9 to 13 at 48 hours a week limited to 8 hours a day, ages 13 to 18 at 12 hours a day \u2014 and the four inspectors who made the law enforceable. Third the sanitary awakening: Chadwick\u2019s July 1842 table of average ages at death, the cholera years, the Public Health Act of 1848, and Snow at the Broad Street pump in September 1854. Fourth the new cities: Manchester\u2019s stair from under 75,000 to more than 300,000 to 600,000 and more, and the census of 30 March 1851, the first in which over half the counted population lived in towns. Fifth the Great Exhibition: 167 days under glass, 6,039,722 visitors, one third of the census, and the century\u2019s self-portrait.' },
  { kind: 'para', text: 'The stakes are the exam\u2019s stakes. AP World History: Modern treats this material as topic 5.9, \u201cSociety and the Industrial Age\u201d \u2014 class structures, urbanisation, factory discipline and the sanitary response as the social effects of industrialisation. NCERT\u2019s class X India and the Contemporary World II opens chapter 4, \u201cThe Age of Industrialisation\u201d, with the coming of the factory system and reads it from the other side of the empire; UPSC GS-I wants the Industrial Revolution\u2019s effects on society \u2014 the line its syllabus draws straight through this lesson. Every one of those registers rewards dates, counts and named documents: the Act\u2019s bands, the table\u2019s gaps, the census\u2019s total, the Exhibition\u2019s ledger.' },
  { kind: 'para', text: 'Read the figures the way the lesson writes them: as arguments you can recompute. $1833 - 1771 = 62$ frames the whole lesson; the Act\u2019s bands are drawn to scale in hours; Chadwick\u2019s table is a grid whose gaps subtract; Manchester\u2019s stair is three bars whose ratios double; the Exhibition\u2019s ledger is six counts that divide against the census. Hold the numbers and you hold the lesson \u2014 every figure below is pinned to the same arithmetic the exam will ask you to perform.' },
  { kind: 'figure', caption: 'The factory clock: before the factory, work started with the light and ended when the task was done \u2014 no gate, no bell, no fine book; after Cromford, the clock and the shift rule the day, because the factory is a machine of hours, walls and workers that the engine only powers.', svg: wh7BF1() },
]

/* ---- 2. the factory as machine ---- */
const machineBlocks: Block[] = [
  { kind: 'heading', text: 'The factory as machine: the building that shaped its workforce' },
  { kind: 'para', text: 'The water frame demanded water power, and water power demanded a building. When Arkwright set his frame to work at Cromford on the River Derwent in 1771 \u2014 seven years after the jenny of about 1764, as lesson 7.1 pinned \u2014 he was not just installing a machine; he was assembling a village. Workers came to the machine in shifts, because the river turned the wheel whether or not anyone felt like working; the building collected them, arranged them by task, and set their hours by the wheel\u2019s turn. That is the factory\u2019s first lesson: the machine is not the frame alone but the frame plus the building plus the workforce arranged inside it.' },
  { kind: 'para', text: 'Inside that building, the clock replaced the season. Cottage work had run on task time: spin the wool, weave the cloth, stop when the work was done or the light failed. Factory work ran on clock time: the bell opened the gate, the shift ran its fixed hours, and arriving late or leaving early cost a fine entered in a book. Historians call it time-discipline, and the phrase is exact \u2014 what the factory sold was not just thread but hours of supervised work, measured and priced. A worker\u2019s day became an amount of time someone else owned, and the gate, the bell and the fine book were how that ownership was enforced.' },
  { kind: 'para', text: 'The factory won on three fronts at once. Power: water wheels first, then Watt\u2019s rotative engine after 1781, drove rows of machines no cottage could house. Supervision: one overlooker could watch a whole room of spinners, enforcing pace and quality in person \u2014 something the putting-out system never managed. And the division of labour: Adam Smith had argued in the Wealth of Nations of 1776 that splitting a manufacture into small repeated operations multiplies output, and the factory was that argument built in brick \u2014 each worker set to one step, each step set beside the next. None of the three worked alone: power needed the building, supervision needed the concentration, and the division of labour needed both.' },
  { kind: 'para', text: 'The honest note is what the factory did not conquer quickly: the handloom weavers\u2019 long twilight. Cartwright\u2019s power loom of 1785 mechanised weaving, yet for decades after, handloom weavers kept working in their cottages \u2014 the trade did not end, it declined slowly, wages falling as machine-spun thread flooded the market and the weavers\u2019 skill lost its scarcity. There is no honest single number for that decline and this lesson will not invent one; the point is the shape. The factory\u2019s victory was not a switch thrown in 1785 but a generation-long squeeze in which the cottage trades starved slowly beside the mill.' },
  { kind: 'callout', tone: 'insight', title: 'The machine is the institution', text: 'When this lesson says \u201cthe factory as machine\u201d, the machine is not the water frame or the steam engine \u2014 those are 7.1\u2019s machines. The machine is the institution: the building that gathers workers, the clock that measures them, the gate, the bell and the fine book that discipline them, the division of labour that slots them into steps. The engines provided the power; the factory provided the form. That is why the factory could be copied to Lowell and to Osaka without anyone copying the River Derwent.' },
]

/* ---- 3. the children's ledger ---- */
const childrenBlocks: Block[] = [
  { kind: 'heading', text: 'The children\u2019s ledger: the Factory Act of 1833' },
  { kind: 'para', text: 'Children were in the mills from the beginning, and the reasons were the machine\u2019s own. The early frames and mules wanted small, quick, obedient hands \u2014 a child could crawl under a working machine to clear a jam, and could be paid a fraction of a man\u2019s wage. Parish apprentices, poor children bound out by their parishes, were marched north in batches to feed the early mills, sleeping in mill-owned barracks under years of unfree indentures. The factory world\u2019s first workforce was substantially a children\u2019s workforce, and Parliament had known it for years: earlier acts had gestured at limits, but none carried means of enforcement, so none carried weight.' },
  { kind: 'para', text: 'The Factory Act of 1833 changed the ledger\u2019s arithmetic. Under-9s were barred from the textile mills altogether. Ages 9 to 13 were capped at 48 hours a week, limited to 8 hours a day \u2014 $48 \\div 8 = 6$, so the week was six working days \u2014 and required to take two hours of schooling each day. Ages 13 to 18 were capped at 12 hours a day, and the young bands were barred from night work. Three bands, three ceilings: the Act did not free the children, it priced their hours, and the figure\u2019s bars make the pricing visible \u2014 8 hours against 12 hours against an empty outline for the smallest.' },
  { kind: 'para', text: 'What made 1833 different was not the ceilings but the teeth. The Act created the first factory inspectorate \u2014 four inspectors, salaried and sworn, with power to enter mills, examine workers and prosecute \u2014 arriving 1833 \u2212 1771 = 62 years after Cromford opened: a full working lifetime between the first factory village and the first law that could reach inside one. Four men for an entire industry was thin enforcement, and the inspectors\u2019 own reports say so \u2014 convictions few, evasion routine, ages misdeclared. But the principle had landed: the state now claimed the right to inspect a private workplace, and every later act inherited that claim from the four.' },
  { kind: 'para', text: 'The honest ledger also writes what the Act did not touch. It was a textile act: mines waited until 1842 for their first real act, home workshops and the non-textile trades waited longer, and the chimneys kept their climbing boys. Its ceilings priced children\u2019s hours in cotton, wool and flax mills and nowhere else \u2014 a mining village\u2019s or a nail workshop\u2019s family income was outside the Act\u2019s reach. Exam answers that call 1833 \u201cthe end of child labour\u201d are marked wrong for exactly this reason: it was the end of unlimited child labour in one industry, and the beginning of the state\u2019s paper trail on all of them.' },
  { kind: 'figure', caption: 'The 1833 Factory Act\u2019s three age bands as bars to scale in daily hours: under-9s barred from the textile mills \u2014 an empty outline; ages 9 to 13 at 8 hours a day, 48 hours a week over six days with two hours of schooling; ages 13 to 18 at 12 hours a day \u2014 enforced by the first factory inspectorate of four inspectors.', svg: wh7BF2() },
  { kind: 'callout', tone: 'warn', title: 'The exam\u2019s two traps on the 1833 Act', text: 'Trap one: the Act is textile-only \u2014 mines, homes and the non-textile trades sit outside it, so \u201cthe 1833 Act ended child labour\u201d is false. Trap two: the bands are three, not one \u2014 under-9s barred; ages 9 to 13 at 48 hours a week and 8 hours a day (48 \u00f7 8 = 6 days, plus two hours of school); ages 13 to 18 at 12 hours a day. An answer that says \u201cchildren were limited to 12 hours\u201d has collapsed two bands into one and lost the marks the bands carry.' },
]

/* ---- 4. the sanitary awakening ---- */
const sanitaryBlocks: Block[] = [
  { kind: 'heading', text: 'The sanitary awakening: the table, the epidemic and the pump' },
  { kind: 'para', text: 'In July 1842, Edwin Chadwick \u2014 secretary to the Poor Law Commission, working with the physician Southwood Smith \u2014 published the Report on the Sanitary Condition of the Labouring Population of Great Britain. Its sharpest weapon was a table: the average age at death, tabulated by rank, town against countryside. For Manchester the table read 38 years for professionals, 20 for tradesmen, 17 for labourers; for Liverpool 35, 22 and 15; for Rutland, a rural county with no factory towns, 52, 41 and 38. One number set \u2014 three cities, three ranks, one control county \u2014 and the table argued without adjectives.' },
  { kind: 'para', text: 'Read the gaps and the argument becomes arithmetic. Rutland\u2019s professionals outlived Manchester\u2019s by 52 \u2212 38 = 14 years \u2014 $52 - 38 = 14$, place against place. Manchester\u2019s professionals outlived Manchester\u2019s own labourers by 38 \u2212 17 = 21 years \u2014 rank against rank inside one town. Liverpool ran the same ladder: 35 \u2212 15 = 20. The table\u2019s claim was that the towns themselves were killing their poorest \u2014 same island, same decades, but the rank you held in a factory town priced the years you got \u2014 and Chadwick drew the sanitary conclusion, drains and sewers and clean water, that made the report the sanitary movement\u2019s founding document.' },
  { kind: 'para', text: 'Cholera gave the argument its emergency. The first cases landed in the autumn of 1831, at Sunderland, and by the summer of 1832 the epidemic had crossed Britain: about 32,000 dead, 6,536 of them in London, where the papers christened the disease \u201cKing Cholera\u201d. The medicine of the day blamed miasma \u2014 bad air rising from the town\u2019s filth \u2014 which happened to point at the same slums the table had priced, even while pointing at the wrong mechanism. The second epidemic came in 1848 to 1849, and in the same year Parliament passed the Public Health Act \u2014 1848 \u2212 1842 = 6 years after Chadwick\u2019s table \u2014 creating the first General Board of Health with Chadwick himself on it.' },
  { kind: 'para', text: 'September 1854 brought the case that turned the argument. More than 500 people died of cholera around the Broad Street pump in Soho within days, and the physician John Snow \u2014 who had already argued that cholera travelled in water \u2014 mapped the deaths and fixed the case on that pump\u2019s water. The pump\u2019s handle was removed on 8 September. And here is the honest clause the exam rewards: the outbreak was already falling before the handle came off, so the removal alone does not prove the case \u2014 Snow\u2019s mapping, the pattern of deaths among those who drank that water, did the proving. The handle became the story\u2019s symbol; the map was its science.' },
  { kind: 'para', text: 'The awakening\u2019s results were slow, expensive and real. The Public Health Act of 1848 made sanitation a statutory, public business \u2014 a General Board, local boards, the beginnings of the pipe-and-sewer city \u2014 though the great sewer works came only later in the century. The sequence is the point: the factory world filled the towns faster than it drained them; the table of 1842 priced the gap; the epidemics of 1832 and 1848 supplied the emergency; Snow\u2019s pump of 1854 supplied the mechanism; and the state, step by step, took over the water and the waste. It is the first time the industrial city was audited and made answerable \u2014 the rehearsal for every public-health act that followed, anywhere in the world.' },
  { kind: 'figure', caption: 'Chadwick\u2019s table of July 1842, average age at death by rank: Manchester 38 professional, 20 tradesmen, 17 labourers; Liverpool 35, 22, 15; Rutland 52, 41, 38 \u2014 with the gaps read out: 52 \u2212 38 = 14 Rutland over Manchester, 38 \u2212 17 = 21 Manchester rank to rank, 35 \u2212 15 = 20 Liverpool rank to rank.', svg: wh7BF3() },
  { kind: 'figure', caption: 'The cholera years on one time axis: autumn 1831 the first cases; the summer 1832 epidemic with Britain 32,000 dead and London 6,536 \u2014 \u201cKing Cholera\u201d; the second epidemic of 1848 to 1849 arriving with the Public Health Act of 1848, six years after Chadwick\u2019s table; and September 1854 \u2014 more than 500 deaths around the Broad Street pump, the handle removed 8 September.', svg: wh7BF4() },
  { kind: 'callout', tone: 'exam', title: 'Where this section is examined', text: 'AP topic 5.9 asks for the social effects of industrialisation: answer with the table (38 against 20 against 17; the gaps 14, 21 and 20), the epidemics (1831 to 1832 and 1848 to 1849) and the acts (1833, 1848) as one causal chain. NCERT class X chapter 4 wants the factory system\u2019s human cost named plainly; UPSC GS-I wants the Industrial Revolution\u2019s effect on society with the sanitary response as the state\u2019s answer. Snow\u2019s pump is the standard evidence question: keep the honest clause \u2014 the handle came off 8 September 1854 and the cases were already falling; the map, not the handle, carried the proof.' },
]

/* ---- 5. the new cities ---- */
const citiesBlocks: Block[] = [
  { kind: 'heading', text: 'The new cities: Manchester\u2019s stair and the census mirror' },
  { kind: 'para', text: 'Manchester is the factory world\u2019s capital, and its growth is a stair. The census of 1801 counted under 75,000 people; by 1851 the count had passed 300,000 \u2014 300000 \u00f7 75000 = 4, a fourfold inside 50 years \u2014 and by 1901 the city held 600,000 and more, another doubling on. Contemporaries called it Cottonopolis, and the name was the economy: the mills peaked at 108 in 1853, spinning and weaving the cotton that the ports and railways of 7.1 fed in. No British town had ever climbed a stair this steep, and Manchester\u2019s was built of brick and fog.' },
  { kind: 'para', text: 'The government of the town lagged the town itself by a generation. Manchester\u2019s municipal borough \u2014 its incorporated corporation, with council, mayor and the powers to pave, light, police and drain \u2014 arrived only in 1838: 1838 \u2212 1801 = 37 years after the first census. For those 37 years the largest new town in Britain was governed by parochial fragments and ad-hoc commissions \u2014 exactly the gap in which sewers went unbuilt and the table of 1842 priced the consequences. The lesson generalises: the industrial city outgrew its institutions, and the century\u2019s municipal politics is the story of catching up, borough by borough and act by act.' },
  { kind: 'para', text: 'The census of 30 March 1851 drew the line under the change. It counted 17,922,768 people in Great Britain \u2014 $17922768 \\div 9000000 \\approx 2.0$, about double the roughly 9,000,000 of 1801 \u2014 and, for the first time, over half of them lived in towns: about 54 percent, the first urban-majority census. Every previous census had found a rural Britain with towns inside it; 1851 found a towned Britain with countryside around it. The line every survey quotes since is simply that 1851 is the year the majority became townspeople.' },
  { kind: 'para', text: 'What the census majority walked into was a built machine of its own. Back-to-back courts and cellar dwellings packed the new arrivals; gas-light and the railway timetables organised the day; the mill bell and the public clock shared the streets. The city is where this lesson\u2019s earlier numbers lived: the Act\u2019s 48-hour week was a mill town\u2019s week, Chadwick\u2019s 17 was a Manchester cellar\u2019s average, the epidemic\u2019s 6,536 was a capital\u2019s count. And the city generated its own government agenda \u2014 water companies, sewer boards, parks, libraries \u2014 because a majority-urban society cannot govern itself as a village. The doubling stair was social before it was architectural.' },
  { kind: 'figure', caption: 'Manchester\u2019s doubling stair drawn to scale: under 75,000 people at the census of 1801, more than 300,000 by 1851 \u2014 300000 \u00f7 75000 = 4, a fourfold in 50 years \u2014 and 600,000 and more by 1901, another doubling on; the mills peaked at 108 in 1853 and the municipal borough came in 1838, 37 years after the first census.', svg: wh7BF5() },
  { kind: 'figure', caption: 'The census of 30 March 1851 as a panel: 17,922,768 counted in Great Britain, about twice the 9,000,000 of 1801 (17922768 \u00f7 9000000 \u2248 2.0), and the urban bar drawn at about 54 percent \u2014 the first census in which over half the population lived in towns.', svg: wh7BF6() },
]

/* ---- 6. the Great Exhibition ---- */
const exhibitionBlocks: Block[] = [
  { kind: 'heading', text: 'The Great Exhibition: the century under one roof' },
  { kind: 'para', text: 'The Great Exhibition opened in Hyde Park on 1 May 1851 and closed on 15 October \u2014 30 + 30 + 31 + 31 + 30 + 15 = 167 days. Its building was the exhibition\u2019s first exhibit: the Crystal Palace, Joseph Paxton\u2019s glass-and-iron prefabrication, about 92,000 m\u00b2 of glass \u2014 about 23 acres at 4,000 m\u00b2 to the acre \u2014 raised by about 5,000 labourers in roughly five months. Nothing that size had ever been built so fast from so few kinds of parts, and the building said what the exhibits would repeat: standard parts, iron frames, glass skins \u2014 the factory\u2019s own methods applied to architecture.' },
  { kind: 'para', text: 'The ledger of the season is the lesson\u2019s last set of pinned numbers. Thirteen thousand exhibits filled the aisles \u2014 machines, raw materials, manufactures, the colonies\u2019 goods among them, the raj\u2019s contributions given their own court. The doors drew 6,039,722 visitors \u2014 $6039722 \\div 17922768 \\approx 0.337$, about one third of the census population of 17,922,768 \u2014 with the reported average day at 42,831 and the peak at 109,915 on 7 October. The average\u2019s honest clause: it implies about 141 counted days, fewer than the 167 the doors stood open, because the counts did not run every day. And the crowd was a shilling crowd \u2014 4.5 million of the admissions were one-shilling days, 4500000 \u00f7 6039722 \u2248 74.5 percent of attendance \u2014 as the works committees and railway excursion trains brought the mill towns\u2019 workers in on the cheap days.' },
  { kind: 'para', text: 'The shilling days are the Exhibition\u2019s most examined fact because they changed what the event was. A season ticketed for princes and manufacturers became, on the cheap days, a pilgrimage of the people who actually made the things on show \u2014 three quarters of all attendance, by the arithmetic above. What the workers saw is the essay question: the products of their own hands displayed as wonders, the machines that had priced their skills, the colonies\u2019 raw materials their own mills consumed. What is not in dispute is the reach \u2014 one third of the counted population through one set of doors in one season, an impossible number by any earlier standard, made possible by the railways of 7.1 and the urban majority of this lesson.' },
  { kind: 'para', text: 'Read the Exhibition honestly and it is the century\u2019s self-portrait, painted by itself. The machinery courts showed the engines of 7.1; the colonies\u2019 courts showed the raw materials and captive markets of 7.1\u2019s second engine; the raj\u2019s contributions showed the empire as display as well as supply. Nothing in the building showed the 17-year average death of a Manchester labourer, or the six-day week of the 9-to-13 band, or the cellar dwellings behind the census\u2019s 54 percent \u2014 the self-portrait left out its own shadows, which is what self-portraits do. An exam answer that treats 1851 as pure triumph is half an answer: the Exhibition is triumph and omission at once, and the omitted half is this lesson\u2019s ledger.' },
  { kind: 'figure', caption: 'The Great Exhibition ledger, 1851, in six counts: 167 days (1 May to 15 October); 13,000 exhibits; 6,039,722 visitors, about one third of the census (33.7 percent); the reported average day 42,831 with the 7 October peak at 109,915; 4.5 million shilling admissions, 74.5 percent of attendance; and 23 acres of glass \u2014 about 92,000 m\u00b2 \u2014 raised by 5,000 labourers in about five months.', svg: wh7BF7() },
  { kind: 'callout', tone: 'exam', title: 'Where this is examined \u2014 and the hand-off forward', text: 'AP 5.9 and 6.4: the Exhibition as the industrial age\u2019s showcase and the empire\u2019s display case \u2014 quote the ledger (167 days, 13,000 exhibits, 6,039,722 about one third of the census, 74.5 percent on the shilling days). NCERT class X chapter 4 pairs the factory system with the empire\u2019s trade; UPSC GS-I asks the social-effects line this whole lesson answers. The hand-off: 7.3 takes the new rich and the new poor this lesson counted \u2014 Smith\u2019s markets against the Chartists\u2019 petitions, Owen\u2019s New Lanark against Ricardo\u2019s iron law \u2014 and stages their debate with its own pinned numbers.' },
]

/* ---- 7. terms + formulas ---- */
const termsBlocks: Block[] = [
  { kind: 'terms', items: [
    { term: 'the shift', def: 'The factory\u2019s unit of supervised, clock-measured work \u2014 the bell opens the gate, the hours are fixed, and time itself is what the employer owns and the fine book polices.' },
    { term: 'the 1833 Factory Act', def: 'The first Factory Act with teeth: under-9s barred from the textile mills, ages 9 to 13 capped at 48 hours a week and 8 hours a day (48 \u00f7 8 = 6 days) with two hours of school, ages 13 to 18 at 12 hours a day \u2014 textile-only.' },
    { term: 'the factory inspectorate', def: 'The 1833 Act\u2019s enforcement arm \u2014 four salaried inspectors with power to enter mills, examine workers and prosecute: thin on the ground, but the state\u2019s first claim to inspect a private workplace.' },
    { term: 'age at death', def: 'The statistic Chadwick\u2019s July 1842 report tabulated by rank \u2014 Manchester 38 professional, 20 tradesmen, 17 labourers; Liverpool 35, 22, 15; Rutland 52, 41, 38 \u2014 the table that priced the towns by class.' },
    { term: '\u201cKing Cholera\u201d', def: 'The press\u2019s name for the first epidemic: autumn 1831\u2019s first cases became the summer 1832 epidemic \u2014 about 32,000 dead in Britain, 6,536 in London \u2014 with a second epidemic in 1848 to 1849.' },
    { term: 'the Broad Street pump', def: 'The Soho water pump around which more than 500 died in September 1854; John Snow mapped the deaths and fixed the case on its water, and the handle was removed on 8 September \u2014 with cases already falling, the honest clause.' },
    { term: 'the Public Health Act (1848)', def: 'The Act that made sanitation statutory \u2014 1848 \u2212 1842 = 6 years after Chadwick\u2019s table \u2014 creating the first General Board of Health and the beginnings of the pipe-and-sewer city.' },
    { term: 'the municipal borough', def: 'Manchester\u2019s incorporated corporation of 1838 \u2014 council, mayor, and the powers to pave, light, police and drain \u2014 arriving 1838 \u2212 1801 = 37 years after the first census counted the town.' },
    { term: 'the urban majority', def: 'The census of 30 March 1851\u2019s headline: 17,922,768 people in Great Britain, about double 1801\u2019s 9,000,000, and for the first time over half \u2014 about 54 percent \u2014 living in towns.' },
    { term: 'the Crystal Palace', def: 'Paxton\u2019s glass-and-iron prefabrication in Hyde Park \u2014 about 92,000 m\u00b2, about 23 acres \u2014 raised by about 5,000 labourers in about five months for the Exhibition of 1851.' },
    { term: 'the shilling days', def: 'The Exhibition\u2019s cheap admission days \u2014 4.5 million of the 6,039,722 admissions, about 74.5 percent \u2014 that turned a princes\u2019 season into the working crowd\u2019s pilgrimage.' },
  ] },
]
const formulaBlocks: Block[] = [
  { kind: 'formula', name: 'the act\u2019s three bands', latex: '\\text{under 9 barred}, \\; 48 = 8 \\times 6 \\; \\text{(ages 9 to 13, plus 2 h school)}, \\; 12 \\; \\text{h/day (ages 13 to 18)}', note: 'the 1833 Factory Act\u2019s ledger: three bands, three ceilings, four inspectors \u2014 textile mills only, a full 62 years after Cromford' },
  { kind: 'formula', name: 'the age-at-death gaps', latex: '52 - 38 = 14, \\; 38 - 17 = 21, \\; 35 - 15 = 20', note: 'Chadwick\u2019s July 1842 table read in its gaps: Rutland over Manchester, Manchester rank to rank, Liverpool rank to rank \u2014 the towns priced by class' },
  { kind: 'formula', name: 'the doubling stair', latex: '300000 \\div 75000 = 4, \\; 17922768 \\div 9000000 \\approx 2.0', note: 'Manchester\u2019s fourfold in the 50 years to 1851 with another doubling on to 1901, and the census count of 30 March 1851 about double 1801' },
  { kind: 'formula', name: 'the one-third census', latex: '6039722 \\div 17922768 \\approx 33.7\\% \\approx \\tfrac{1}{3}', note: 'the Exhibition\u2019s 6,039,722 visitors against the 17,922,768 counted on 30 March 1851 \u2014 one season, one third of the counted island' },
  { kind: 'formula', name: 'the exhibition clock', latex: '167 = 30 + 30 + 31 + 31 + 30 + 15, \\; 6039722 \\div 42831 \\approx 141', note: '1 May to 15 October 1851 is 167 days open, while the reported average day of 42,831 implies about 141 counted days \u2014 the honest clause of the ledger' },
]

/* ---- 8. quiz ---- */
const quizBlocks: Block[] = [
  { kind: 'quiz', title: 'Self-check quiz', items: [
    { q: 'Published in July 1842, the report that tabulated the average age at death by rank \u2014 Manchester 38 for professionals against 17 for labourers \u2014 was the work of \u2026', options: [
      'Edwin Chadwick, whose Report on the Sanitary Condition of the Labouring Population carried the table',
      'John Snow, the physician who later mapped the Broad Street deaths of 1854',
      'Lord Ashley, the parliamentary driver of the Factory Act a decade earlier',
      'Friedrich Engels, whose 1845 account of Manchester shocked its readers',
    ], answer: 0, explain: 'Chadwick\u2019s Report of July 1842 carried the age-at-death table: Manchester 38 professional against 20 tradesmen and 17 labourers, Liverpool 35, 22 and 15, Rutland 52, 41 and 38 \u2014 the gaps 14, 21 and 20. Snow came in September 1854, Ashley drove factory law, and Engels wrote the 1845 book the table\u2019s numbers echo.' },
    { q: 'Under the Factory Act of 1833, a child aged nine to thirteen could be worked at most \u2026', options: [
      '16 hours a day, the old apprentice regime the Act preserved',
      '2 hours a day, the schooling the Act required on top of work',
      '48 hours a week \u2014 8 hours a day for six days, since 48 \u00f7 8 = 6',
      '12 hours a day, the ceiling the Act set for the teenagers\u2019 band',
    ], answer: 2, explain: 'The 9-to-13 band\u2019s maximum was 48 hours a week, limited to 8 hours a day \u2014 48 \u00f7 8 = 6 days \u2014 plus two hours of schooling. The 13-to-18 band got 12 hours a day, under-9s were barred from the mills entirely, and the first factory inspectorate of four inspectors was to enforce all of it.' },
    { q: 'More than 500 deaths clustered around one Soho street pump in September 1854, and the pump\u2019s handle was removed on 8 September. The investigator was \u2026', options: [
      'Edwin Chadwick, still chasing the miasma his Report had blamed',
      'John Snow, who mapped the deaths and fixed the case on the pump\u2019s water',
      'William Farr, the General Register Office\u2019s statistician of deaths',
      'Joseph Bazalgette, the sewers engineer of the following decades',
    ], answer: 1, explain: 'John Snow charted more than 500 Broad Street deaths and traced them to the pump\u2019s water; the handle came off on 8 September 1854 \u2014 with the honest clause that cases were already falling, so the mapping, not the handle, carried the proof. Chadwick blamed smell, Farr counted deaths, Bazalgette built sewers later.' },
    { q: 'Counted on 30 March, the census that found 17,922,768 people in Great Britain and, for the first time, over half of them in towns, is the census of \u2026', options: [
      '1851 \u2014 the first urban-majority count, about double 1801\u2019s 9,000,000',
      '1801 \u2014 the first census, the roughly 9,000,000 baseline',
      '1831 \u2014 the count taken before the Reform Act',
      '1861 \u2014 the census taken after the Exhibition closed',
    ], answer: 0, explain: 'The census of 30 March 1851 counted 17,922,768 people in Great Britain \u2014 17922768 \u00f7 9000000 \u2248 2.0, about double 1801 \u2014 and found over half in towns, about 54 percent: the first urban-majority census. 1801 is the baseline, 1831 precedes the Reform Act, and 1861 merely confirms what 1851 began.' },
    { q: 'Open in Hyde Park from 1 May to 15 October 1851 \u2014 167 days \u2014 under about 92,000 m\u00b2 of glass, drawing 6,039,722 visitors: the event is the \u2026', options: [
      'the Rainhill trials of 1829, the locomotive contest on the new line',
      'the Chartist year of 1848, the petition\u2019s last great meeting',
      'the General Board of Health, the office the 1848 Act created',
      'the Great Exhibition \u2014 13,000 exhibits, six million visitors, one third of the census',
    ], answer: 3, explain: 'The Great Exhibition ran 1 May to 15 October 1851 \u2014 30+30+31+31+30+15 = 167 days \u2014 showed 13,000 exhibits and drew 6,039,722 visitors: 6039722 \u00f7 17922768 \u2248 33.7 percent, about one third of the census population. Rainhill was 1829, Chartism\u2019s last surge was 1848, and the Board of Health was an office, not a show.' },
  ] },
]

/* ---- 9. exercises ---- */
/* solution figures                                                    */

/* S1 — the 48 ÷ 8 = 6 days bar                                        */
const wh7BS1 = (): string => {
  const b: string[] = []
  b.push(wh7BBox(140, 14, 460, 44, c72.panel, c72.ink))
  b.push(wh7BTxt(370, 42, 'The 48 \u00f7 8 = 6 days bar: the week of the 9 to 13 band', 13, c72.ink))
  b.push(wh7BTxt(342, 88, 'six days of eight hours', 12, c72.teal, 'middle', '700'))
  let x = 120
  for (let i = 0; i < 6; i++) {
    b.push(wh7BRect(x, 100, 74, 44, c72.teal, c72.sep, 1.4))
    b.push(wh7BTxt(x + 37, 127, '8 h', 12, c72.white, 'middle', '700'))
    b.push(wh7BTxt(x + 37, 166, String(i + 1), 11.5, c72.ink))
    x += 74
  }
  b.push(wh7BTxt(114, 127, '48 h', 12.5, c72.ink, 'end', '700'))
  b.push(wh7BBox(150, 192, 440, 44, c72.panel2, c72.amber))
  b.push(wh7BTxt(370, 210, '48 \u00f7 8 = 6: the week is six eight-hour days', 12.5, c72.ink, 'middle', '700'))
  b.push(wh7BTxt(370, 228, 'the 13 to 18 band worked 12 hours a day; under 9: barred', 11, c72.tealInk))
  b.push(wh7BTxt(370, 258, 'the bar to scale: each block 8 hours, six blocks make 48', 11.5, c72.mid))
  return wh7BSvg(740, 280, 'The 48 divided by 8 equals 6 days bar: the 1833 Act week for ages 9 to 13 drawn as six blocks of 8 hours making the 48 hour week, with the 13 to 18 band at 12 hours a day and under nines barred entirely', b)
}

/* S2 — the 14-and-21 gap ladder                                       */
const wh7BS2 = (): string => {
  const b: string[] = []
  b.push(wh7BBox(140, 14, 460, 44, c72.panel, c72.ink))
  b.push(wh7BTxt(370, 42, 'The 14 and 21 gap ladder: average age at death, 1842', 13, c72.ink))
  b.push(wh7BRect(100, 84, 312, 36, c72.teal, c72.teal, 1.6))
  b.push(wh7BTxt(424, 106, 'Rutland, professional: 52', 12, c72.teal, 'start', '700'))
  b.push(wh7BRect(100, 150, 228, 36, c72.green, c72.green, 1.6))
  b.push(wh7BTxt(340, 172, 'Manchester, professional: 38', 12, c72.green, 'start', '700'))
  b.push(wh7BRect(100, 216, 102, 36, c72.red, c72.red, 1.6))
  b.push(wh7BTxt(214, 238, 'Manchester, labourer: 17', 12, c72.red, 'start', '700'))
  b.push(wh7BLine(412, 120, 412, 150, c72.amber, 1.4, '4 4'))
  b.push(wh7BLine(328, 120, 328, 150, c72.amber, 1.4, '4 4'))
  b.push(wh7BTxt(430, 140, '52 \u2212 38 = 14', 12, c72.amber, 'start', '700'))
  b.push(wh7BLine(328, 186, 328, 216, c72.amber, 1.4, '4 4'))
  b.push(wh7BLine(202, 186, 202, 216, c72.amber, 1.4, '4 4'))
  b.push(wh7BTxt(346, 206, '38 \u2212 17 = 21', 12, c72.amber, 'start', '700'))
  b.push(wh7BTxt(370, 268, 'bars to scale at 6 px to the year: 52, 38 and 17 laid against each other', 11.5, c72.mid))
  b.push(wh7BBox(110, 286, 520, 56, c72.panel2, c72.sep))
  b.push(wh7BTxt(370, 308, 'Liverpool runs the same ladder: 35 against 15, so 35 \u2212 15 = 20', 12, c72.ink, 'middle', '700'))
  b.push(wh7BTxt(370, 328, 'two cities, one direction: the rank you held priced the years you got', 11.5, c72.tealInk))
  return wh7BSvg(740, 360, 'The 14-and-21 gap ladder as three bars to scale: Rutland professional at 52, Manchester professional at 38 and Manchester labourer at 17 average ages at death, giving 52 minus 38 is 14 and 38 minus 17 is 21, with Liverpool 35 against 15 giving 20 named beneath', b)
}

/* S3 — the one-third bar: visitors against the census                 */
const wh7BS3 = (): string => {
  const b: string[] = []
  b.push(wh7BBox(130, 14, 480, 44, c72.panel, c72.ink))
  b.push(wh7BTxt(370, 42, 'The one-third bar: 6,039,722 against 17,922,768', 13, c72.ink))
  b.push(wh7BRect(100, 100, 560, 48, c72.white, c72.sep, 2))
  b.push(wh7BRect(100, 100, 188.7, 48, c72.amber, c72.amber, 1.6))
  b.push(wh7BTxt(194, 128, 'visitors: 6,039,722', 12, c72.ink, 'middle', '700'))
  b.push(wh7BTxt(300, 128, 'outside the gates: 17,922,768 \u2212 6,039,722 = 11,883,046', 11.5, c72.ink, 'start'))
  b.push(wh7BLine(100, 158, 288.7, 158, c72.amber, 1.6))
  b.push(wh7BLine(100, 158, 100, 164, c72.amber, 1.4))
  b.push(wh7BLine(288.7, 158, 288.7, 164, c72.amber, 1.4))
  b.push(wh7BTxt(194, 180, 'about one third', 11.5, c72.amber, 'middle', '700'))
  b.push(wh7BTxt(370, 212, '6039722 \u00f7 17922768 \u2248 33.7 percent', 12.5, c72.ink, 'middle', '700'))
  b.push(wh7BTxt(370, 234, 'against the 17,922,768 counted on 30 March 1851', 12, c72.ink))
  b.push(wh7BBox(150, 256, 440, 48, c72.panel2, c72.sep))
  b.push(wh7BTxt(370, 274, 'one season, one glass roof, one third of the counted island', 11.5, c72.tealInk))
  b.push(wh7BTxt(370, 292, '6,039,722 visitors, 17,922,768 counted \u2014 the bar to scale', 11.5, c72.ink))
  return wh7BSvg(740, 326, 'The one-third bar drawn to scale: the Exhibition of 1851 drew 6,039,722 visitors against the census population of 17,922,768 counted on 30 March 1851, about 33.7 percent, roughly one third, leaving 11,883,046 of the census outside the gates', b)
}

const exerciseBlocks: Block[] = [
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Price the gap between machine and law: Cromford mill opened in 1771 and the first Factory Act with teeth came in 1833. Show the subtraction and say what the span covers.', solution: [
        'Sol. One subtraction spans the lesson\u2019s whole frame.',
        'Now, the gap: 1833 \u2212 1771 = 62 \u2014 from the first factory village to the first Factory Act with teeth is 62 years.',
        'Then, read the span: a full working lifetime in which the mills multiplied, the clock ruled the day and the children kept the ledger.',
        'So, the 62-year gap is the lesson\u2019s argument \u2014 the engines of 7.1 built the world, and the law answered a lifetime later.',
        'Hence: 62 years (1833 \u2212 1771), Cromford to the Act.',
      ], answer: '1833 \u2212 1771 = 62 years (Cromford 1771 to the first Factory Act with teeth)', figures: [] },
      { q: 'Work the 9 to 13 band\u2019s week: the Act of 1833 capped it at 48 hours, limited to 8 hours a day. How many working days does that imply, and what else did the band owe?', solution: [
        'Sol. One division turns the weekly cap into days.',
        'Now, the cap: 48 hours in the week for ages 9 to 13.',
        'Then, the daily limit: 8 hours a day, so 48 \u00f7 8 = 6 \u2014 the week is six working days, as the 48 \u00f7 8 = 6 days bar in the figure shows.',
        'So, six days of eight hours, with two hours of schooling owed on top under the same Act.',
        'Hence: 48 \u00f7 8 = 6 days \u2014 with 12 hours a day for the 13 to 18 band above it and the under-9s barred outright.',
      ], answer: '48 \u00f7 8 = 6 days (ages 9 to 13: 48 hours a week at 8 hours a day, plus two hours of schooling)', figures: [
        { caption: 'The 48 \u00f7 8 = 6 days bar: the 1833 Act\u2019s week for the 9 to 13 band drawn as six blocks of 8 hours making the 48-hour week, with the 12-hour band and the barred band named beneath.', svg: wh7BS1() },
      ] },
      { q: 'Work Manchester\u2019s first doubling: under 75,000 people in 1801, more than 300,000 by 1851. What multiple is that, over how many years, and what came next?', solution: [
        'Sol. One division and one subtraction price the stair\u2019s first step.',
        'Now, the multiple: 300000 \u00f7 75000 = 4 \u2014 the town grew four times over.',
        'Then, the years: 1851 \u2212 1801 = 50, so the fourfold came inside half a century.',
        'So, the first step of the doubling stair is 4\u00d7 in 50 years, and 600,000 and more by 1901 sets another doubling on top.',
        'Hence: 300000 \u00f7 75000 = 4 over 1851 \u2212 1801 = 50 years \u2014 with the mills peaking at 108 in 1853 along the way.',
      ], answer: '300000 \u00f7 75000 = 4 (under 75,000 to more than 300,000) over 1851 \u2212 1801 = 50 years, another doubling to 600,000 and more by 1901', figures: [] },
    ] },
    { level: 'L2', questions: [
      { q: 'Read Chadwick\u2019s gaps: Rutland\u2019s professionals averaged 52 and Manchester\u2019s 38; Manchester\u2019s labourers averaged 17. Compute both gaps and name what each one measures.', solution: [
        'Sol. Two subtractions read the table\u2019s two gaps.',
        'Now, the gentry gap: 52 \u2212 38 = 14 \u2014 Rutland\u2019s professional men outlived Manchester\u2019s by 14 years, place against place.',
        'Then, the labourer gap: 38 \u2212 17 = 21 \u2014 Manchester\u2019s professionals outlived its own labourers by 21 years, rank against rank in one town.',
        'So, the 14-and-21 gap ladder in the figure reads the table\u2019s whole argument: the same island, ranks 14 and 21 years apart.',
        'Hence: 52 \u2212 38 = 14 and 38 \u2212 17 = 21 \u2014 Chadwick\u2019s July 1842 table in two numbers.',
      ], answer: '52 \u2212 38 = 14 (Rutland 52 against Manchester 38); 38 \u2212 17 = 21 (Manchester 38 against its labourers\u2019 17)', figures: [
        { caption: 'The 14-and-21 gap ladder: Rutland\u2019s 52, Manchester\u2019s 38 and Manchester labourers\u2019 17 as bars to scale \u2014 52 \u2212 38 = 14 across the cities, 38 \u2212 17 = 21 across the ranks.', svg: wh7BS2() },
      ] },
      { q: 'Add Liverpool to the ladder: professionals 35, labourers 15. Compute the Liverpool gap and set it against Manchester\u2019s 21.', solution: [
        'Sol. One subtraction and one comparison close the second city.',
        'Now, the Liverpool gap: 35 \u2212 15 = 20 \u2014 the port\u2019s professionals outlived its labourers by 20 years.',
        'Then, the comparison: Manchester\u2019s gap ran 38 \u2212 17 = 21, so Liverpool\u2019s 20 is one year tighter but reads the same way.',
        'So, two cities, two ladders, one direction: the rank you held priced the years you got.',
        'Hence: 35 \u2212 15 = 20 in Liverpool against 21 in Manchester \u2014 Chadwick\u2019s table doubles the witness.',
      ], answer: '35 \u2212 15 = 20 (Liverpool); against Manchester\u2019s 38 \u2212 17 = 21 \u2014 the port\u2019s gap one year tighter', figures: [] },
      { q: 'Price the sanitary calendar: Chadwick\u2019s Report came in July 1842, the Public Health Act in 1848, and the second cholera epidemic ran 1848 to 1849. Show the gaps.', solution: [
        'Sol. Two subtractions line the calendar up.',
        'Now, Report to Act: 1848 \u2212 1842 = 6 \u2014 the law followed the table by six years.',
        'Then, the epidemic: the second cholera ran 1848 to 1849 (1849 \u2212 1848 = 1), arriving in the very year the Act passed.',
        'So, the crisis and the answer landed together \u2014 the epidemic inside the Act\u2019s first year.',
        'Hence: 1848 \u2212 1842 = 6 from Report to Act, with the second epidemic of 1848 to 1849 sharing the Act\u2019s year.',
      ], answer: '1848 \u2212 1842 = 6 years (Chadwick\u2019s Report to the Public Health Act); the second epidemic ran 1848 to 1849', figures: [] },
    ] },
    { level: 'L3', questions: [
      { q: 'Audit the borough clock: Manchester\u2019s municipal borough came in 1838 and the census baseline is 1801. Show the gap, then name the mills\u2019 peak count and year.', solution: [
        'Sol. One subtraction and one pinned count close the audit.',
        'Now, the gap: 1838 \u2212 1801 = 37 \u2014 the town ran 37 years past the first census before it got a corporation.',
        'Then, the mills: the count peaked at 108 cotton mills in 1853, fifteen years after incorporation.',
        'So, government caught up with growth late: 37 years from the 1801 baseline to the 1838 borough, with the mill census still climbing to its 1853 peak of 108.',
        'Hence: 1838 \u2212 1801 = 37, and the mills peaked at 108 in 1853.',
      ], answer: '1838 \u2212 1801 = 37 years (census baseline to municipal borough); the mills peaked at 108 in 1853', figures: [] },
      { q: 'Work the census doubling: Great Britain counted 17,922,768 on 30 March 1851 against about 9,000,000 in 1801. Show the multiple, and give the date\u2019s other first.', solution: [
        'Sol. One division and one reading carry the census.',
        'Now, the multiple: 17922768 \u00f7 9000000 \u2248 2.0 \u2014 the population had about doubled in the 50 years since 1801.',
        'Then, the other first: this is the first census in which over half lived in towns \u2014 about 54 percent, the first urban-majority count.',
        'So, the doubling and the urban majority arrive together: more people, and most of them now townspeople.',
        'Hence: 17922768 \u00f7 9000000 \u2248 2.0, and 30 March 1851 is the first urban-majority census.',
      ], answer: '17922768 \u00f7 9000000 \u2248 2.0 (about double 1801); the census of 30 March 1851 is the first with over half in towns, about 54 percent', figures: [] },
    ] },
    { level: 'L4', questions: [
      { q: 'Build the one-third bar: the Exhibition drew 6,039,722 visitors and the census counted 17,922,768. What share of the counted population passed through the doors?', solution: [
        'Sol. One division draws the one-third bar.',
        'Now, the share: 6039722 \u00f7 17922768 \u2248 0.337 \u2014 about 33.7 percent.',
        'Then, the reading: roughly one person in three of the census population visited \u2014 the one-third bar in the figure sets 6,039,722 against 17,922,768, leaving 11,883,046 outside the gates.',
        'So, a single season\u2019s exhibition pulled a third of the counted island through one glass door.',
        'Hence: 6039722 \u00f7 17922768 \u2248 33.7 percent \u2014 about one third.',
      ], answer: '6039722 \u00f7 17922768 \u2248 33.7 percent, about one third of the 17,922,768 counted', figures: [
        { caption: 'The one-third bar: the Exhibition\u2019s 6,039,722 visitors drawn against the census population of 17,922,768 counted on 30 March 1851 \u2014 33.7 percent, about one third.', svg: wh7BS3() },
      ] },
      { q: 'Span the Exhibition: it opened 1 May 1851 and closed 15 October. Show the 167-day count, then use the reported average day of 42,831 to say how many days were counted.', solution: [
        'Sol. One month sum and one division carry the two clocks.',
        'Now, the span: 30 + 30 + 31 + 31 + 30 + 15 = 167 days from 1 May to 15 October 1851.',
        'Then, the average: 6039722 \u00f7 42831 \u2248 141 \u2014 the reported average day of 42,831 implies about 141 counted days.',
        'So, the doors stood open 167 calendar days, but the counts behind the average ran over about 141 \u2014 the ledger\u2019s honest clause.',
        'Hence: 167 days open, 42,831 the reported average day, about 141 counted.',
      ], answer: '30 + 30 + 31 + 31 + 30 + 15 = 167 days (1 May to 15 October 1851); 6039722 \u00f7 42831 \u2248 141 counted days at the reported average of 42,831', figures: [] },
    ] },
    { level: 'L5', questions: [
      { q: 'Weigh the shilling days: 4.5 million of the Exhibition\u2019s admissions cost one shilling, against 6,039,722 in all. What share is that, and how many admissions paid more?', solution: [
        'Sol. One division and one subtraction weigh the cheap days.',
        'Now, the share: 4500000 \u00f7 6039722 \u2248 0.745 \u2014 about 74.5 percent of all admissions were shilling days.',
        'Then, the rest: 6039722 \u2212 4500000 = 1539722 tickets above a shilling \u2014 the season tickets and the dear days.',
        'So, the crowd was a shilling crowd: about 74.5 percent came on the cheap days, carried in by the works committees and the railway excursions.',
        'Hence: 4500000 \u00f7 6039722 \u2248 74.5 percent, with 1539722 admissions paying more.',
      ], answer: '4500000 \u00f7 6039722 \u2248 74.5 percent shilling admissions; 6039722 \u2212 4500000 = 1539722 paid above a shilling', figures: [] },
      { q: 'Size the Crystal Palace: about 92,000 m\u00b2 of glass, about 23 acres. Show the conversion, then price the build in labourers and months.', solution: [
        'Sol. One division and one workforce count size the building.',
        'Now, the conversion: 92000 \u00f7 4000 = 23 \u2014 at 4,000 m\u00b2 to the acre, the glass area is about 23 acres.',
        'Then, the build: about 5,000 labourers raised the prefabricated frame and glass in roughly five months.',
        'So, the largest building on earth was an assembly job \u2014 92,000 m\u00b2 of standard parts over Hyde Park inside one season\u2019s run-up.',
        'Hence: 92000 \u00f7 4000 = 23 acres; about 5,000 labourers, about five months.',
      ], answer: '92000 \u00f7 4000 = 23 acres (about 92,000 m\u00b2 of glass); built by about 5,000 labourers in about five months', figures: [] },
      { q: 'Read the peak against the average: the biggest day drew 109,915 visitors on 7 October, and the reported average day was 42,831. What multiple is the peak of the average?', solution: [
        'Sol. One division reads the peak against the average.',
        'Now, the multiple: 109915 \u00f7 42831 \u2248 2.6 \u2014 the peak day ran about 2.6 times the reported average.',
        'Then, the date: 7 October sat inside the closing fortnight \u2014 the season finished with its biggest crowd.',
        'So, the average hides the surge: a season that ended at 2.6 times its daily norm.',
        'Hence: 109915 \u00f7 42831 \u2248 2.6 \u2014 the 7 October peak of 109,915 against the average day of 42,831.',
      ], answer: '109915 \u00f7 42831 \u2248 2.6 (the 7 October peak of 109,915 against the reported average day of 42,831)', figures: [] },
    ] },
    { level: 'L6', questions: [
      { q: 'Argue the factory-world thesis with pinned numbers: 62 years from Cromford to the Act, 48 \u00f7 8 = 6 for the children, 14 and 21 in Chadwick\u2019s table, 4\u00d7 for Manchester, one third of the census at the Exhibition. State the thesis in one sentence.', solution: [
        'Sol. Five pins, one sentence \u2014 assemble first, argue second.',
        'Now, law and children: 1833 \u2212 1771 = 62 years from the first factory village to the first Act with teeth, whose 9-to-13 band ran 48 \u00f7 8 = 6 days a week.',
        'Then, health: Chadwick\u2019s 1842 table gapped 52 \u2212 38 = 14 and 38 \u2212 17 = 21 \u2014 the towns killed by rank.',
        'Then, cities and the show: Manchester grew 300000 \u00f7 75000 = 4 in 50 years, and the Exhibition pulled 6039722 \u00f7 17922768 \u2248 33.7 percent of the census through one door.',
        'So, machine, children, disease, city and spectacle moved on one clock \u2014 a new world of work, counted.',
        'Hence: between 1771 and 1851 Britain built a factory world faster than it learned to govern it \u2014 and the gaps (62 years, 6 days, 14 and 21, 4\u00d7, one third) are the evidence.',
      ], answer: 'Between 1771 and 1851 Britain built a factory world faster than it learned to govern it: 1833 \u2212 1771 = 62, 48 \u00f7 8 = 6 days, 52 \u2212 38 = 14 and 38 \u2212 17 = 21, 300000 \u00f7 75000 = 4, 6039722 \u00f7 17922768 \u2248 33.7 percent', figures: [] },
      { q: 'Build the bridge to 7.3: the census found 17,922,768 with over half in towns, and Chadwick\u2019s table priced a Manchester labourer\u2019s average death at 17. Compute half the census, then argue in one sentence what the new rich and the new poor will debate.', solution: [
        'Sol. One division and one reading build the bridge.',
        'Now, the split: 17922768 \u00f7 2 = 8961384 \u2014 half the counted population, and since the towns held over half, the urban half ran past 8961384.',
        'Then, the stakes: the same census society priced a Manchester labourer\u2019s average death at 17 \u2014 the 38 \u2212 17 = 21 gap below its own professionals.',
        'So, the new rich owned the mills, the new poor worked them, and both sides now hold numbers the other must answer.',
        'Hence: half the census is 17922768 \u00f7 2 = 8961384 and the poor\u2019s ledger reads 17 \u2014 lesson 7.3 is the debate those two numbers set up.',
      ], answer: '17922768 \u00f7 2 = 8961384 (half the census, the towns over half); the debate of 7.3: the new rich against the new poor, with 17 as the labourers\u2019 pinned age at death', figures: [] },
    ] },
  ] },
]

/* ---- 10. the lesson export ---- */
export const lessonWh702: Lesson = {
  id: 'wh-factory-world-and-its-cities',
  number: '7.2',
  title: 'The Factory World and Its Cities',
  concepts: [
    'the factory as machine',
    'the clock and the shift',
    'the children\u2019s ledger',
    'Chadwick\u2019s table',
    'the cholera years',
    'Snow and the pump',
    'Manchester\u2019s doubling stair',
    'the census and the Exhibition',
  ],
  objectives: [
    'Recompute the frame: 1833 \u2212 1771 = 62 years from Cromford, the first factory village, to the first Factory Act with teeth \u2014 and read the factory as machine: power, supervision and the division of labour replacing the season and the task',
    'Recompute the Act of 1833\u2019s three bands: under-9s barred from the textile mills; ages 9 to 13 at 48 hours a week limited to 8 hours a day (48 \u00f7 8 = 6 days) with two hours of schooling; ages 13 to 18 at 12 hours a day; the first factory inspectorate of four inspectors \u2014 and what the textile-only Act did not touch',
    'Recompute Chadwick\u2019s July 1842 table and its gaps: Manchester 38 professional, 20 tradesmen, 17 labourers; Liverpool 35, 22, 15; Rutland 52, 41, 38; the gaps 52 \u2212 38 = 14, 38 \u2212 17 = 21, 35 \u2212 15 = 20',
    'Recompute the cholera ledger: first cases autumn 1831, the summer 1832 epidemic (Britain 32,000 dead, London 6,536, \u201cKing Cholera\u201d), the second epidemic 1848 to 1849, the Public Health Act 1848 (1848 \u2212 1842 = 6), and Snow at the Broad Street pump \u2014 more than 500 deaths, the handle removed 8 September, cases already falling',
    'Recompute the cities: Manchester under 75,000 (1801) to more than 300,000 (1851) to 600,000 and more (1901), 300000 \u00f7 75000 = 4 in 50 years; the mills peaked at 108 in 1853; the municipal borough 1838 (1838 \u2212 1801 = 37); the census of 30 March 1851 counting 17,922,768 in Great Britain (17922768 \u00f7 9000000 \u2248 2.0) \u2014 the first urban-majority census, over half in towns',
    'Recompute the Great Exhibition ledger: 167 days (30 + 30 + 31 + 31 + 30 + 15, 1 May to 15 October 1851); 13,000 exhibits; 6,039,722 visitors (6039722 \u00f7 17922768 \u2248 33.7 percent, one third of the census); the reported average day 42,831 (implying about 141 counted days) and the 7 October peak of 109,915; 4.5 million shilling admissions \u2248 74.5 percent; the Crystal Palace about 92,000 m\u00b2 \u2248 23 acres raised by 5,000 labourers in about five months \u2014 and the honest reading: the century\u2019s self-portrait handing its new rich and new poor to 7.3\u2019s debate',
  ],
  prerequisites: ['wh-why-britain-first'],
  sources: ['wh-web-factories', 'wh-ncert-canon', 'wh-survey-ground'],
  blocks: [
    ...openingBlocks,
    ...machineBlocks,
    ...childrenBlocks,
    ...sanitaryBlocks,
    ...citiesBlocks,
    ...exhibitionBlocks,
    ...termsBlocks,
    ...formulaBlocks,
    ...quizBlocks,
    ...exerciseBlocks,
  ],
}
