import type { Lesson, Block } from '../../../src/data/library/types'

/* part-wh802 — seat 8.2 'Unifications: Italy and Germany' (HSS RUN 13, task 13-2F).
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
const openingBlocks: Block[] = [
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
const ledgerBlocks: Block[] = [
  { kind: 'heading', text: 'The ledger and the hand-off' },
  { kind: 'para', text: 'So the exam answer, assembled: state power, diplomacy and war completed what print and schools had begun — the engines of lesson 8.1 aimed and fired by thrones. The cost line is carried honestly. Chapter 7 pinned the Sedan sum at 121,000 — the French army\u2019s collapse of September 1870, carried here as the Franco-Prussian war\u2019s price from a single battle. Italy used that same war to reach Rome in 1870, and Germany used it to be proclaimed in 1871 — 1871 − 1870 = 1 year between the seizure of the capital and the Hall of Mirrors. Wars build states in this chapter; the ledger names what was paid for the building.' },
  { kind: 'para', text: 'The register also carries the failures, because the exam does. The Frankfurt democrats of 1848 asked the national question and were dispersed for asking — 1871 − 1848 = 23 years before Versailles answered it without them. The peasant who thought Italia was the queen\u2019s name measured the gap between proclamation and nation at its widest. Austria measured the kleindeutsch exclusion in its own absence from the empire of 1871. An honest answer names all three: the crowns, the cost, and the ones left out — 1861 and 1871 with their arithmetic, 121,000 at Sedan, and the 9-year Rome gap.' },
  { kind: 'callout', tone: 'exam', title: 'The exam register: the unification questions', text: 'NCERT\u2019s class X chapter turns both unifications into a chain — Young Italy 1831, Cavour\u2019s alliance and Austria 1859, Garibaldi\u2019s Thousand 1860, Victor Emmanuel II 1861, Bismarck\u2019s three wars 1864 to 1871 and Versailles on 18 January 1871 — and asks them back as dates and names. The AP state-expansion frame and the UPSC GS-I register add the honest extras this lesson carried: the kleindeutsch exclusion, the Rome gap of 1870 − 1861 = 9, and the Sedan cost line. Rehearse the intervals, not the adjectives.' },
  { kind: 'para', text: 'The hand-off to the next lesson is the same engine aimed outward. From the proclamation at Versailles on 18 January 1871 to the conference table Bismarck convenes in Berlin in 1884 is 1884 − 1871 = 13 years — the shortest gap in this chapter between a state built and a state hungry. The unification engine that forged Germany at home turns, within thirteen years, to the partition of a continent abroad: lesson 8.3 follows it to Berlin\u2019s table, where the same efficiency that collected 37 years of Zollverein ground and a 7-year military climb now draws the world\u2019s maps with a ruler. Nationalism inside, imperialism outside — one engine, two directions.' },
]

/* ---- 6. terms ---- */
const termsBlocks: Block[] = [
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
const formulaBlocks: Block[] = [
  { kind: 'formula', name: 'the ten-year double proclamation', latex: '1871 - 1861 = 10', note: 'Italy proclaimed in 1861, Germany on 18 January 1871 — the decade between the two proclamations, and the span the whole lesson\u2019s comparison hangs on' },
  { kind: 'formula', name: "Bismarck's three wars", latex: '1866 - 1864 = 2,  1870 - 1866 = 4,  1871 - 1864 = 7', note: 'Denmark 1864, Austria 1866, France 1870 to 1871 — two years from the first war to the second, four to the third, seven in all, with 2 + 4 = 6 war-year steps inside the span' },
  { kind: 'formula', name: "Italy's intervals", latex: '1859 - 1831 = 28,  1861 - 1859 = 2,  1870 - 1861 = 9', note: 'from Young Italy to the defeat of Austria, from the alliance\u2019s victory to the Kingdom, from the Kingdom to Rome — Italy\u2019s clock in three subtractions' },
  { kind: 'formula', name: "from Versailles to Berlin's table", latex: '1884 - 1871 = 13', note: 'the Hall of Mirrors proclamation of 18 January 1871 to the conference table Bismarck convenes in 1884 — the engine turning outward, thirteen years on' },
]

/* ---- 8. quiz ---- */
const quizBlocks: Block[] = [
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
const exerciseBlocks: Block[] = [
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
    ...openingBlocks,
    ...italyBlocks,
    ...germanyBlocks,
    ...roadsBlocks,
    ...ledgerBlocks,
    ...termsBlocks,
    ...formulaBlocks,
    ...quizBlocks,
    ...exerciseBlocks,
  ],
}
