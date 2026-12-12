import type { Lesson, Block } from '../../../src/data/library/types'

/* part-wh804 — seat 8.4 'The Colonised World Responds' (HSS RUN 13, task 13-4).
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
const openingBlocks: Block[] = [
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
const termsBlocks: Block[] = [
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
const formulaBlocks: Block[] = [
  { kind: 'formula', name: 'the 72-year response span', latex: '1900 - 1828 = 72', note: 'from the Brahmo Sabha\u2019s first assembly of 20 August 1828 to the Boxer Rebellion of 1900 — the span that holds every response this lesson counts, with swadeshi just past it at 1905 − 1828 = 77' },
  { kind: 'formula', name: 'the 55-day siege', latex: '10 + 31 + 14 = 55,  473 + 409 = 882', note: 'the Legation Quarter besieged from 20 June to 14 August 1900: 10 June days, 31 July days, 14 August days, and 473 foreign civilians plus 409 soldiers — 882 — inside' },
  { kind: 'formula', name: 'the Meiji intervals', latex: '1868 - 1853 = 15,  1872 - 1868 = 4,  1889 - 1868 = 21', note: 'Perry to the Restoration in 15 years, to compulsory schooling and the Tokyo to Yokohama railway in 4 more, to the restricted-franchise Constitution in 21 — with 1905 − 1894 = 11 between the two victories' },
  { kind: 'formula', name: 'the Opium humiliation clock', latex: '1842 - 1839 = 3,  1860 - 1839 = 21', note: 'the first Opium War in 3 years, the two Opium Wars row in 21 — the forced opening that undermined the Qing, with Sun Yat-sen born 1866 − 1842 = 24 years after the first war\u2019s end' },
  { kind: 'formula', name: 'the threshold bar', latex: '1914 - 1901 = 13,  1914 - 1828 = 86', note: 'from the Boxer Protocol of 7 September 1901 to Sarajevo in 13 years, and from the Brahmo Sabha to the same threshold in 86 — the tension this chapter accumulated, about to break' },
]

/* ---- 8. quiz ---- */
const quizBlocks: Block[] = [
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
const exerciseBlocks: Block[] = [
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
    ...openingBlocks,
    ...chinaBlocks,
    ...japanBlocks,
    ...indiaBlocks,
    ...closeBlocks,
    ...termsBlocks,
    ...formulaBlocks,
    ...quizBlocks,
    ...exerciseBlocks,
  ],
}
