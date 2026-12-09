import type { Lesson, Block } from '../../../src/data/library/types'

/* part-wh603 — seat 6.3 'The Abolition Wave and the Echoes' (HSS RUN 11, task 6.3R,
 * solo relaunch after the RUN-10 rollback). Staged saves: helpers + figures first,
 * then the body sections, then quiz + exercises + the lesson export. */

const c63 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f63 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const wh6CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const wh6CTxt = (x: number, y: number, s: string, size = 13, color = c63.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f63}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const wh6CLine = (x1: number, y1: number, x2: number, y2: number, color = c63.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const wh6CBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const wh6CRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.6, r = 5): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
const wh6CDot = (x: number, y: number, color = c63.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const wh6CPoly = (pts: string, fill: string, stroke: string, sw = 1.6, dash = ''): string =>
  `<polygon points="${pts}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const wh6CArrow = (x1: number, y1: number, x2: number, y2: number, color = c63.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}

/* wh6C figure functions                                               */

/* F1 — the lesson arc, 1789 to 1848                                   */
const wh6CF1 = (): string => {
  const b: string[] = []
  b.push(wh6CBox(170, 14, 400, 44, c63.panel, c63.ink))
  b.push(wh6CTxt(370, 42, 'The lesson arc, 1789 to 1848', 13.5, c63.ink))
  const x0 = 80, span = 570, y1 = 1789, y2 = 1848
  const px = (yr: number): number => x0 + ((yr - y1) * span) / (y2 - y1)
  b.push(wh6CLine(80, 190, 650, 190, c63.ink, 2.5))
  b.push(wh6CArrow(650, 190, 685, 190, c63.ink, 2))
  const above: Array<[number, string, string, string]> = [
    [1791, 'Haiti rises', '1791', c63.orange],
    [1810, 'the juntas meet', '1810', c63.amber],
    [1833, 'slavery abolished', '1833', c63.tealInk],
  ]
  for (const [yr, name, yl, col] of above) {
    b.push(wh6CLine(px(yr), 178, px(yr), 190, col, 1.4, '4 4'))
    b.push(wh6CDot(px(yr), 190, col, 6))
    b.push(wh6CTxt(px(yr), 118, name, 11.5, col))
    b.push(wh6CTxt(px(yr), 136, yl, 12, c63.ink))
  }
  const below: Array<[number, string, string, string]> = [
    [1789, 'the Bastille falls', '1789', c63.ink],
    [1804, 'Haiti is born free', '1804', c63.green],
    [1824, 'Ayacucho', '1824', c63.teal],
    [1848, 'the echoes spread', '1848', c63.mid],
  ]
  for (const [yr, name, yl, col] of below) {
    b.push(wh6CLine(px(yr), 190, px(yr), 202, col, 1.4, '4 4'))
    b.push(wh6CDot(px(yr), 190, col, 6))
    b.push(wh6CTxt(px(yr), 208, yl, 12, c63.ink))
    b.push(wh6CTxt(px(yr), 226, name, 11.5, col))
  }
  b.push(wh6CBox(90, 258, 560, 62, c63.panel2, c63.amber))
  b.push(wh6CTxt(370, 284, '1791 \u2212 1789 = 2: Haiti\u2019s uprising lands two years after the Bastille', 12, c63.ink))
  b.push(wh6CTxt(370, 306, '1804, 1824, 1833: three emancipations this lesson follows to their arithmetic', 12, c63.ink))
  return wh6CSvg(740, 340, 'The lesson arc 1789 to 1848: the Bastille falls in 1789, Haiti rises two years later in 1791, Haiti is born free in 1804, the juntas meet in 1810, Ayacucho falls in 1824, slavery is abolished in 1833, and the echoes spread to 1848', b)
}

/* F2 — the colony ledger panel, drawn to scale                        */
const wh6CF2 = (): string => {
  const b: string[] = []
  b.push(wh6CBox(170, 14, 400, 44, c63.panel, c63.ink))
  b.push(wh6CTxt(370, 42, 'The colony ledger panel, drawn to scale', 13.5, c63.ink))
  b.push(wh6CTxt(370, 78, 'the per-cent bars, drawn against a 480 px whole', 11.5, c63.tealInk))
  b.push(wh6CLine(150, 82, 150, 280, c63.ink, 1.4))
  b.push(wh6CLine(630, 82, 630, 280, c63.mid, 1.4, '4 4'))
  b.push(wh6CTxt(630, 74, '100 per cent', 11.5, c63.mid))
  b.push(wh6CTxt(140, 109, 'sugar', 12, c63.tealInk, 'end'))
  b.push(wh6CRect(150, 88, 192, 34, c63.green, c63.ink))
  b.push(wh6CTxt(246, 109, '40 per cent of the sugar', 12, c63.white))
  b.push(wh6CTxt(140, 159, 'coffee', 12, c63.tealInk, 'end'))
  b.push(wh6CRect(150, 138, 288, 34, c63.amber, c63.ink))
  b.push(wh6CTxt(294, 159, '60 per cent of the coffee', 12, c63.white))
  b.push(wh6CTxt(140, 209, 'goods', 12, c63.tealInk, 'end'))
  b.push(wh6CRect(150, 188, 144, 34, c63.teal, c63.tealInk))
  b.push(wh6CTxt(222, 209, '30 per cent', 12, c63.white))
  b.push(wh6CTxt(302, 209, 'of French colonial trade', 11.5, c63.ink, 'start'))
  b.push(wh6CTxt(140, 259, 'the census', 12, c63.tealInk, 'end'))
  b.push(wh6CRect(150, 238, 392.2, 34, c63.red, c63.red))
  b.push(wh6CTxt(346, 259, '425000 of 520000 people', 12, c63.white))
  b.push(wh6CBox(90, 296, 560, 96, c63.paper, c63.tealInk))
  b.push(wh6CTxt(370, 320, 'the 1790 census: 520000 people, of whom 425000 enslaved', 12, c63.ink))
  b.push(wh6CTxt(370, 344, '800000 Africans brought across 1697 to 1804: the trade replaced the population', 11.5, c63.ink))
  b.push(wh6CTxt(370, 368, '425000 + 95000 = 520000 and 425000 \u00f7 520000 \u2248 0.817', 12, c63.tealInk))
  return wh6CSvg(740, 410, 'The colony ledger panel drawn to scale: 40 per cent of the sugar and 60 per cent of the coffee consumed in Europe, 30 per cent of French colonial trade in goods, and the 1790 census of 520000 people with 425000 enslaved', b)
}

/* F3 — the Haiti arc, 1791 to 1804: the event chain                   */
const wh6CF3 = (): string => {
  const b: string[] = []
  b.push(wh6CBox(170, 14, 400, 44, c63.panel, c63.ink))
  b.push(wh6CTxt(370, 42, 'The Haiti arc, 1791 to 1804', 13.5, c63.ink))
  const row1: Array<[number, string, string, string, string]> = [
    [25, 'Bois Ca\u00efman', '14 Aug 1791', 'the ceremony', c63.tealInk],
    [205, 'the uprising', '22 Aug 1791', '8 days on', c63.orange],
    [385, 'the constitution', '1801', 'slavery ends for good', c63.amber],
    [565, 'Leclerc lands', 'Feb 1802', 'tens of thousands', c63.red],
  ]
  for (const [x, name, date, note, col] of row1) {
    b.push(wh6CBox(x, 110, 150, 78, c63.paper, col))
    b.push(wh6CTxt(x + 75, 132, name, 12.5, col, 'middle', '700'))
    b.push(wh6CTxt(x + 75, 152, date, 12, c63.ink))
    b.push(wh6CTxt(x + 75, 172, note, 11.5, c63.ink))
  }
  b.push(wh6CArrow(178, 149, 202, 149, c63.amber))
  b.push(wh6CArrow(358, 149, 382, 149, c63.amber))
  b.push(wh6CArrow(538, 149, 562, 149, c63.amber))
  b.push(wh6CArrow(640, 190, 640, 204, c63.mid, 2))
  b.push(wh6CArrow(636, 206, 104, 206, c63.mid, 2))
  b.push(wh6CArrow(100, 209, 100, 217, c63.mid, 2))
  const row2: Array<[number, string, string, string, string]> = [
    [25, 'Fort de Joux', '7 Apr 1803', 'Toussaint dies', c63.tealInk],
    [205, 'Verti\u00e8res', '18 Nov 1803', 'Rochambeau beaten', c63.orange],
    [385, 'independence', '1 Jan 1804', 'Gona\u00efves; Haiti', c63.green],
  ]
  for (const [x, name, date, note, col] of row2) {
    b.push(wh6CBox(x, 220, 150, 78, c63.paper, col))
    b.push(wh6CTxt(x + 75, 242, name, 12.5, col, 'middle', '700'))
    b.push(wh6CTxt(x + 75, 262, date, 12, c63.ink))
    b.push(wh6CTxt(x + 75, 282, note, 11.5, c63.ink))
  }
  b.push(wh6CArrow(178, 259, 202, 259, c63.amber))
  b.push(wh6CArrow(358, 259, 382, 259, c63.amber))
  b.push(wh6CBox(25, 318, 690, 84, c63.panel2, c63.amber))
  b.push(wh6CTxt(370, 344, '1804 \u2212 1791 = 13: thirteen years from the ceremony to independence', 12, c63.ink))
  b.push(wh6CTxt(370, 368, '18 Nov 1803 + 44 days = 1 Jan 1804: Verti\u00e8res to Gona\u00efves', 12, c63.ink))
  b.push(wh6CTxt(370, 392, '1804 \u2212 1697 = 107: the colony born at Ryswick dies at 107', 12, c63.tealInk))
  return wh6CSvg(740, 410, 'The Haiti arc 1791 to 1804: Bois Caiman on 14 Aug 1791, the uprising 8 days on, the constitution of 1801 ending slavery, Leclerc landing in Feb 1802, Fort de Joux on 7 Apr 1803, Vertieres on 18 Nov 1803, independence at Gonavies on 1 Jan 1804', b)
}

/* F4 — the indemnity timeline, 1804 to 1947                           */
const wh6CF4 = (): string => {
  const b: string[] = []
  b.push(wh6CBox(170, 14, 400, 44, c63.panel, c63.ink))
  b.push(wh6CTxt(370, 42, 'The indemnity timeline, 1804 to 1947', 13.5, c63.ink))
  const x0 = 80, span = 570, y1 = 1804, y2 = 1947
  const px = (yr: number): number => x0 + ((yr - y1) * span) / (y2 - y1)
  b.push(wh6CLine(80, 170, 650, 170, c63.ink, 2.5))
  b.push(wh6CArrow(650, 170, 685, 170, c63.ink, 2))
  b.push(wh6CLine(px(1804), 170, px(1804), 190, c63.green, 1.4, '4 4'))
  b.push(wh6CDot(px(1804), 170, c63.green, 6))
  b.push(wh6CTxt(px(1804), 208, '1804', 12, c63.ink))
  b.push(wh6CTxt(px(1804), 226, 'independence', 11.5, c63.green))
  b.push(wh6CLine(px(1825), 146, px(1825), 170, c63.red, 1.4, '4 4'))
  b.push(wh6CDot(px(1825), 170, c63.red, 6))
  b.push(wh6CTxt(px(1825), 104, 'the ordinance: 150 million', 11.5, c63.red))
  b.push(wh6CTxt(px(1825), 120, 'five payments of 30 million', 11.5, c63.red))
  b.push(wh6CTxt(px(1825), 138, '1825', 12, c63.ink))
  b.push(wh6CLine(px(1838), 170, px(1838), 190, c63.amber, 1.4, '4 4'))
  b.push(wh6CDot(px(1838), 170, c63.amber, 6))
  b.push(wh6CTxt(px(1838), 208, '1838', 12, c63.ink))
  b.push(wh6CTxt(px(1838), 226, 'the accord cuts the balance', 11.5, c63.amber))
  b.push(wh6CLine(px(1883), 146, px(1883), 170, c63.orange, 1.4, '4 4'))
  b.push(wh6CDot(px(1883), 170, c63.orange, 6))
  b.push(wh6CTxt(px(1883), 118, 'the debt\u2019s long middle', 11.5, c63.orange))
  b.push(wh6CTxt(px(1883), 138, '1883', 12, c63.ink))
  b.push(wh6CLine(px(1947), 170, px(1947), 190, c63.red, 1.4, '4 4'))
  b.push(wh6CDot(px(1947), 170, c63.red, 6))
  b.push(wh6CTxt(px(1947), 208, '1947', 12, c63.ink))
  b.push(wh6CTxt(px(1947), 226, 'the last loan payment', 11.5, c63.red))
  b.push(wh6CBox(80, 262, 580, 100, c63.panel2, c63.red))
  b.push(wh6CTxt(370, 288, '30 \u00d7 5 = 150: five payments of 30 million francs, delivered by French warships', 12, c63.ink))
  b.push(wh6CTxt(370, 312, '1825 \u2212 1804 = 21 years after independence; 1838 \u2212 1825 = 13 to the accord', 12, c63.ink))
  b.push(wh6CTxt(370, 336, 'about 112 million francs actually paid; 1947 \u2212 1825 = 122 years to the last payment', 12, c63.tealInk))
  return wh6CSvg(740, 380, 'The indemnity timeline 1804 to 1947: independence in 1804, the ordinance of 1825 demanding 150 million francs in five payments of 30 million delivered by French warships, the accord of 1838 cutting the balance, the long middle of the debt, and the last loan payment in 1947', b)
}

/* F5 — the Latin American arc, 1808 to 1830: the phase board          */
const wh6CF5 = (): string => {
  const b: string[] = []
  b.push(wh6CBox(170, 14, 400, 44, c63.panel, c63.ink))
  b.push(wh6CTxt(370, 42, 'The Latin American arc, 1808 to 1830', 13.5, c63.ink))
  b.push(wh6CBox(25, 96, 220, 200, c63.paper, c63.orange))
  b.push(wh6CTxt(135, 120, 'the trigger and the juntas', 12.5, c63.orange, 'middle', '700'))
  const col1 = ['1808: Napoleon takes Spain', '19 Apr Caracas', '25 May Buenos Aires', '20 Jul Bogot\u00e1; 16 Sept Dolores', '18 Sept Santiago: five in 1810', '5 Jul 1811: Venezuela declares']
  col1.forEach((line, i) => b.push(wh6CTxt(135, 146 + i * 20, line, 11.5, c63.ink)))
  b.push(wh6CBox(255, 96, 220, 200, c63.paper, c63.tealInk))
  b.push(wh6CTxt(365, 120, 'the campaigns, 1815 to 1822', 12.5, c63.tealInk, 'middle', '700'))
  const col2 = ['6 Sept 1815: the Jamaica letter', '7 Aug 1819: Boyac\u00e1', '17 Dec 1819: Colombia proclaimed', '24 June 1821: Carabobo', '28 July 1821: Peru declares', '24 May 1822: Pichincha', '26 to 27 July 1822: Guayaquil']
  col2.forEach((line, i) => b.push(wh6CTxt(365, 146 + i * 20, line, 11.5, c63.ink)))
  b.push(wh6CBox(485, 96, 230, 200, c63.paper, c63.green))
  b.push(wh6CTxt(600, 120, 'the close, 1824 to 1830', 12.5, c63.green, 'middle', '700'))
  const col3 = ['9 Dec 1824: Ayacucho ends it', 'Sucre takes viceroy La Serna', '6 Aug 1825: Bolivia is born', '7 Sept 1822: Brazil\u2019s path', 'by 1830: about 15 states', '17 Dec 1830: Bol\u00edvar dies']
  col3.forEach((line, i) => b.push(wh6CTxt(600, 146 + i * 20, line, 11.5, c63.ink)))
  b.push(wh6CBox(25, 316, 690, 68, c63.panel2, c63.amber))
  b.push(wh6CTxt(370, 342, '1824 \u2212 1810 = 14: junta to Ayacucho; 1822 \u2212 1808 = 14: trigger to Brazil\u2019s independence', 12, c63.ink))
  b.push(wh6CTxt(370, 366, '7 Aug 1819 + 132 days = 17 Dec 1819: Boyac\u00e1 to Colombia\u2019s proclamation at Angostura', 12, c63.tealInk))
  return wh6CSvg(740, 400, 'The Latin American arc 1808 to 1830 in three phases: Napoleon takes Spain in 1808 and the five juntas of 1810 form at Caracas, Buenos Aires, Bogota, Dolores and Santiago with Venezuela declaring in 1811; the campaigns from the Jamaica letter of 1815 through Boyaca, Carabobo, Peru, Pichincha and Guayaquil; the close at Ayacucho in 1824, Bolivia in 1825, Brazil in 1822 and about 15 states by 1830', b)
}

/* F6 — the abolition ladder, 1758 to 1834                             */
const wh6CF6 = (): string => {
  const b: string[] = []
  b.push(wh6CBox(170, 14, 400, 44, c63.panel, c63.ink))
  b.push(wh6CTxt(370, 42, 'The abolition ladder, 1758 to 1834', 13.5, c63.ink))
  const steps: Array<[number, number, string, string, string, string]> = [
    [40, 368, '1758', 'Quakers begin', '', c63.tealInk],
    [132, 328, '1772', 'Somersett', 'June 22', c63.tealInk],
    [224, 288, '1781', 'the Zong', 'trial in 1783', c63.orange],
    [316, 248, '1787', 'the society', 'Dolben in 1788', c63.amber],
    [408, 208, '1794', 'France frees', 'undone 1802', c63.orange],
    [500, 168, '1807', 'trade acts', 'US from 1808', c63.red],
    [592, 128, '1833', 'slavery ends', '1 Aug 1834', c63.green],
  ]
  for (let i = 0; i < steps.length; i++) {
    const [x, y, yr, l1, l2, col] = steps[i]
    b.push(wh6CBox(x, y, 88, 50, c63.paper, col))
    b.push(wh6CTxt(x + 44, y + 20, yr, 12.5, col, 'middle', '700'))
    b.push(wh6CTxt(x + 44, y + 33, l1, 11, c63.ink))
    if (l2) b.push(wh6CTxt(x + 44, y + 45, l2, 11, c63.ink))
    if (i < steps.length - 1) {
      const [nx, ny] = [steps[i + 1][0], steps[i + 1][1]]
      b.push(wh6CLine(x + 88, y + 25, nx, ny + 25, c63.mid, 1.4))
    }
  }
  b.push(wh6CLine(600, 96, 600, 128, c63.ink, 1.4))
  b.push(wh6CPoly('600,96 648,112 600,128', c63.green, c63.ink, 1.6))
  b.push(wh6CBox(40, 150, 200, 90, c63.panel, c63.tealInk))
  b.push(wh6CTxt(140, 172, 'the long climb', 12.5, c63.tealInk, 'middle', '700'))
  b.push(wh6CTxt(140, 194, '1807 \u2212 1787 = 20', 12, c63.ink))
  b.push(wh6CTxt(140, 216, '1833 \u2212 1787 = 46', 12, c63.ink))
  b.push(wh6CBox(40, 432, 680, 56, c63.panel2, c63.amber))
  b.push(wh6CTxt(380, 454, '1807 \u2212 1787 = 20 years of campaigning to the trade act; 1833 \u2212 1807 = 26 more to slavery itself', 12, c63.ink))
  b.push(wh6CTxt(380, 476, '20 + 26 = 46 (1833 \u2212 1787 = 46); the compensation loan ran 182 years, to 2015', 12, c63.tealInk))
  return wh6CSvg(740, 496, 'The abolition ladder 1758 to 1834: Quakers begin in 1758, Somersett rules in June 1772, the Zong and its trial of 1783, the abolition society of 1787 with the Dolben Act of 1788, France freeing the enslaved in 1794 and Napoleon undoing it in 1802, the trade acts of 1807 with the United States from 1808, and slavery abolished from 1 Aug 1834', b)
}

/* F7 — the sovereignty census, by 1830                                */
const wh6CF7 = (): string => {
  const b: string[] = []
  b.push(wh6CBox(170, 14, 400, 44, c63.panel, c63.ink))
  b.push(wh6CTxt(370, 42, 'The sovereignty census, by 1830', 13.5, c63.ink))
  const cards: Array<[number, string, string, string, string]> = [
    [25, 'the USA', '1776', 'a republic declared', c63.tealInk],
    [203, 'Haiti', '1804', 'freedom by revolt', c63.green],
    [381, 'Brazil', '1822', 'an empire declares', c63.amber],
    [559, 'about 15 states', 'by 1830', 'Spanish America remade', c63.orange],
  ]
  for (const [x, name, yr, note, col] of cards) {
    b.push(wh6CBox(x, 88, 158, 96, c63.paper, col))
    b.push(wh6CTxt(x + 79, 114, name, 13, col, 'middle', '700'))
    b.push(wh6CTxt(x + 79, 140, yr, 14, c63.ink))
    b.push(wh6CTxt(x + 79, 164, note, 11.5, c63.ink))
  }
  b.push(wh6CBox(25, 204, 335, 96, c63.paper, c63.tealInk))
  b.push(wh6CTxt(192, 228, 'the claim', 12.5, c63.tealInk, 'middle', '700'))
  b.push(wh6CTxt(192, 250, 'sovereignty lives in the people', 11.5, c63.ink))
  b.push(wh6CTxt(192, 272, 'written into constitutions', 11.5, c63.ink))
  b.push(wh6CTxt(192, 292, 'carried by the print sphere', 11.5, c63.ink))
  b.push(wh6CBox(380, 204, 335, 96, c63.paper, c63.red))
  b.push(wh6CTxt(547, 228, 'the practice', 12.5, c63.red, 'middle', '700'))
  b.push(wh6CTxt(547, 250, 'the vote still fenced by property', 11.5, c63.ink))
  b.push(wh6CTxt(547, 272, 'slavery alive in the US and Brazil', 11.5, c63.ink))
  b.push(wh6CTxt(547, 292, 'most colonies still colonised', 11.5, c63.ink))
  b.push(wh6CBox(25, 320, 692, 92, c63.panel2, c63.amber))
  b.push(wh6CTxt(371, 346, '1791 \u2212 1787 = 4: Poland follows Philadelphia; erased 1795 to 1918 \u2014 123 years', 12, c63.ink))
  b.push(wh6CTxt(371, 370, '1821 \u2212 1804 = 17 to Greece; 1823 \u2212 1804 = 19 to the Monroe Doctrine', 12, c63.ink))
  b.push(wh6CTxt(371, 394, '1848 \u2212 1789 = 59: the next wave gathers; ch.7 grows the machine inside these markets', 12, c63.tealInk))
  return wh6CSvg(740, 430, 'The sovereignty census by 1830: the USA of 1776, Haiti of 1804, Brazil of 1822 and about 15 Spanish American states; the claim of sovereignty in the people against the practice of fenced votes and surviving slavery; Poland erased 123 years, the Greek revolt 17 years after 1804, the Monroe Doctrine 19 years after, and the 1848 wave 59 years after 1789', b)
}

/* S1 — solution figure: the 13-years-of-revolution bar                */
const wh6CS1 = (): string => {
  const b: string[] = []
  b.push(wh6CBox(230, 14, 280, 44, c63.panel, c63.ink))
  b.push(wh6CTxt(370, 42, 'The 13-years-of-revolution bar', 13.5, c63.ink))
  b.push(wh6CLine(150, 80, 150, 200, c63.ink, 1.4))
  b.push(wh6CTxt(140, 112, 'the colony', 12, c63.tealInk, 'end'))
  b.push(wh6CRect(150, 88, 480, 40, c63.mid, c63.ink))
  b.push(wh6CTxt(390, 112, '1697 to 1804: 107 years', 12, c63.white))
  b.push(wh6CTxt(140, 172, 'the revolution', 12, c63.tealInk, 'end'))
  b.push(wh6CRect(571.7, 148, 58.3, 40, c63.red, c63.red))
  b.push(wh6CTxt(600.8, 210, '1791 to 1804: 13 years', 11.5, c63.red))
  b.push(wh6CBox(150, 232, 480, 56, c63.panel2, c63.amber))
  b.push(wh6CTxt(390, 256, '107 \u00d7 4.486 = 480 px; 13 \u00d7 4.486 = 58.3 px', 12, c63.ink))
  b.push(wh6CTxt(390, 278, 'both bars end at 1804: the war is the colony\u2019s final chapter', 11.5, c63.tealInk))
  return wh6CSvg(740, 300, 'The 13-years-of-revolution bar drawn to scale: the colony bar of 480 px for 107 years from 1697 to 1804 against the revolution bar of 58.3 px for 13 years from 1791 to 1804, both ending at independence', b)
}

/* S2 — solution figure: the 14-years junta-to-Ayacucho bar            */
const wh6CS2 = (): string => {
  const b: string[] = []
  b.push(wh6CBox(230, 14, 280, 44, c63.panel, c63.ink))
  b.push(wh6CTxt(370, 42, 'The 14-years junta-to-Ayacucho bar', 13.5, c63.ink))
  b.push(wh6CLine(150, 80, 150, 200, c63.ink, 1.4))
  b.push(wh6CTxt(140, 112, 'juntas to Ayacucho', 12, c63.tealInk, 'end'))
  b.push(wh6CRect(150, 88, 280, 40, c63.teal, c63.tealInk))
  b.push(wh6CTxt(290, 112, '1810 to 1824', 12, c63.white))
  b.push(wh6CTxt(140, 172, 'Brazil', 12, c63.tealInk, 'end'))
  b.push(wh6CRect(150, 148, 280, 40, c63.amber, c63.ink))
  b.push(wh6CTxt(290, 172, '1808 to 1822', 12, c63.white))
  b.push(wh6CTxt(370, 224, 'both bars 280 px: 14 years at 20 px per year', 12, c63.ink))
  b.push(wh6CTxt(370, 248, '1824 \u2212 1810 = 14 and 1822 \u2212 1808 = 14', 12, c63.tealInk))
  return wh6CSvg(740, 260, 'The 14-years junta-to-Ayacucho bar: the Spanish American span 1810 to 1824 and the Brazilian span 1808 to 1822 drawn as two equal 280 px bars at 20 px per year', b)
}

/* S3 — solution figure: the 46-years society-to-slavery ladder        */
const wh6CS3 = (): string => {
  const b: string[] = []
  b.push(wh6CBox(230, 14, 280, 44, c63.panel, c63.ink))
  b.push(wh6CTxt(370, 42, 'The 46-years society-to-slavery ladder', 13.5, c63.ink))
  b.push(wh6CLine(150, 88, 150, 236, c63.ink, 1.4))
  b.push(wh6CTxt(140, 122, 'the two fights', 12, c63.tealInk, 'end'))
  b.push(wh6CRect(150, 96, 200, 44, c63.teal, c63.tealInk))
  b.push(wh6CTxt(250, 122, '20 years: against the trade', 11.5, c63.white))
  b.push(wh6CRect(350, 96, 260, 44, c63.amber, c63.ink))
  b.push(wh6CTxt(480, 122, '26 years: against slavery', 11.5, c63.white))
  b.push(wh6CTxt(140, 205, 'the full climb', 12, c63.tealInk, 'end'))
  b.push(wh6CRect(150, 186, 460, 30, c63.red, c63.red))
  b.push(wh6CTxt(380, 205, '46 years: 1833 \u2212 1787 = 46', 12, c63.white))
  b.push(wh6CTxt(150, 262, '1787', 12, c63.ink))
  b.push(wh6CTxt(350, 262, '1807', 12, c63.ink))
  b.push(wh6CTxt(610, 262, '1833', 12, c63.ink))
  b.push(wh6CTxt(380, 288, '20 + 26 = 46: the ladder of two fights, at 10 px per year', 12, c63.ink))
  return wh6CSvg(740, 300, 'The 46-years society-to-slavery ladder: 1787 to 1807 as the 200 px trade fight and 1807 to 1833 as the 260 px slavery fight, stacking into the full 460 px climb of 46 years at 10 px per year', b)
}

/* ==== SECTIONS ==== */

/* --- 0. the opening frame --- */
const openingBlocks: Block[] = [
  { kind: 'heading', text: 'The frame: the excluded take the documents at their word' },
  { kind: 'para', text: 'Lesson 6.2 ended with sovereignty written down: a Declaration in Philadelphia, a Rights of Man in Paris, a constitution in Philadelphia\u2019s second convention and a Bill of Rights ratified in 1791. This lesson carries those documents to the people they did not name — the half a million enslaved of Saint-Domingue who turned the richest colony on earth into the first state founded by a successful slave revolt; the colonised of Spanish America who governed themselves when their king disappeared; and the publics of the abolition wave, Quakers and freed writers and ordinary petitioners, who forced the issue of slavery onto the floors of parliaments. The pattern from 6.1 holds to the end of the chapter: a universal idea in narrow hands is a fuse waiting to be relit by the excluded, and here the fuse burns.' },
  { kind: 'para', text: 'Date the frame first, because the dates carry the argument. The Bastille fell on 14 July 1789; the ceremony called Bois Ca\u00efman met on 14 August 1791 — 1791 \u2212 1789 = 2, two years after Paris. Two years is the honest measure of how fast the century\u2019s new vocabulary reached the colony that financed France, and it is the arithmetic this lesson pins: the uprising that Bois Ca\u00efman opened, thirteen years of war to independence on 1 January 1804 (1804 \u2212 1791 = 13), the Spanish empire\u2019s fourteen-year fall from the juntas of 1810 to Ayacucho on 9 December 1824 (1824 \u2212 1810 = 14), and the abolition ladder\u2019s forty-six-year climb from the society of 1787 to the Slavery Abolition Act of 1833 (1833 \u2212 1787 = 46).' },
  { kind: 'para', text: 'The stakes are the exam\u2019s stakes as much as history\u2019s. AP World History: Modern puts this lesson\u2019s material inside Unit 5, topic 5.2, where the Haitian and Latin American revolutions sit beside nationalism as the era\u2019s second register of revolution — the one that asks what the Atlantic documents meant for the enslaved and the colonised. NCERT\u2019s class IX French Revolution chapter closes with the slavery question: the Convention freed the colonies\u2019 slaves in 1794, Napoleon reintroduced slavery in 1802, and French colonial slavery was finally abolished in 1848 — dates this lesson pins in section 4. UPSC GS-I\u2019s redrawal-of-boundaries line is, for this period, precisely the story of the Spanish empire coming apart into about fifteen states by 1830 and of Haiti\u2019s 1825 indemnity shaping a new nation\u2019s finances for more than a century.' },
  { kind: 'para', text: 'Read the seven figures as arguments, not as decoration. The lesson arc puts the whole span from 1789 to 1848 on one true-scale axis so you can see how tightly the events cluster. The colony ledger panel prices Saint-Domingue\u2019s sugar, coffee and census; the Haiti arc walks the seven stations from Bois Ca\u00efman to Gona\u00efves; the indemnity timeline stretches the debt from 1804 to 1947. The Latin American arc sorts the Spanish collapse into three phases; the abolition ladder climbs from 1758 to 1834; the sovereignty census takes stock of the Atlantic\u2019s map in 1830. The pinned arithmetic to carry out of this lesson: 1791 \u2212 1789 = 2, 1804 \u2212 1791 = 13, 1824 \u2212 1810 = 14, 1833 \u2212 1787 = 46, 425000 + 95000 = 520000, 30 \u00d7 5 = 150, and 1947 \u2212 1825 = 122.' },
  { kind: 'figure', caption: 'The lesson arc, 1789 to 1848, on one true-scale axis: the Bastille in 1789, Haiti\u2019s rise two years on, Haitian independence in 1804, the juntas of 1810, Ayacucho in 1824, the Slavery Abolition Act of 1833, and the echoes spreading to the wave of 1848 — with the pinned subtraction 1791 \u2212 1789 = 2 beneath the axis.', svg: wh6CF1() },
]

/* --- 1. The richest colony on earth --- */
const colonyBlocks: Block[] = [
  { kind: 'heading', text: 'The richest colony on earth' },
  { kind: 'para', text: 'Begin with the ledger, because the revolution that follows is a ledger answering a ledger. The Treaty of Ryswick in 1697 gave France legal possession of the western third of Hispaniola, and the colony it built there — Saint-Domingue — held that third until independence came in 1804: 1804 \u2212 1697 = 107, one hundred and seven years of uninterrupted colonial rule. By the 1780s the ledger\u2019s headline items were the largest in the Atlantic: the colony supplied about 40 per cent of the sugar and about 60 per cent of the coffee consumed in Europe, its goods accounted for 30 per cent of French colonial trade, and its demand for labour took in roughly 40 per cent of the Atlantic slave trade itself. Paris ate sugar sweetened by Saint-Domingue and drank coffee cooled by Saint-Domingue while the colony\u2019s docks took delivery of more African captives than any other port in the ocean.' },
  { kind: 'para', text: 'The human ledger underneath was more extreme than the trade ledger, and it must be read with the same precision. The census of 1790 counted 520000 people in the colony, of whom 425000 were enslaved — 425000 + 95000 = 520000, so the enslaved made up about 81.7 per cent of the population (425000 \u00f7 520000 \u2248 0.817). The remaining 95000 split between the white minority and the free people of colour, a middle caste that owned land and slaves of its own and was still denied the political rights its property would have earned a white man. And the traffic kept the majority in place: across the colonial era, about 800000 enslaved Africans were brought into Saint-Domingue between 1697 and 1804 — far more than the 425000 the census found, because the plantation\u2019s death rate outran its birth rate and the trade continuously replaced the dead. A society maintained by import was a society held together by force at every seam.' },
  { kind: 'para', text: 'The three-caste order organised the inequality into law and daily terror. At the top, the grands blancs — plantation owners, colonial officials, great merchants — and below them the petit blancs, the artisans and overseers whose whiteness was their only property. Between them and the enslaved stood the gens de couleur, the free people of colour: thousands strong by the 1780s, often wealthier than the petits blancs, educated in Paris, and barred from office, from the best professions and from the public markers of rank precisely because their rise threatened the order\u2019s logic. At the bottom, the enslaved majority worked the cane under a regime of violence whose legal frame, the Code Noir, regulated punishment, labour and religion while founding the whole structure on property in human beings. Every caste lived in fear of a different enemy, and the colony\u2019s politics in the 1790s would be the working out of all those fears at once.' },
  { kind: 'para', text: 'Hold the ledger\u2019s two sides together, because the contradiction is the point. The richest colony on earth was also the most denied: 40 per cent of Europe\u2019s sugar and 60 per cent of its coffee produced by a majority legally defined as chattels, a trade in humans so intense it had to replace the population every generation, and a caste order that banned the very people whose labour produced the wealth from any share in it. When the Enlightenment\u2019s vocabulary of natural rights crossed the Atlantic — the vocabulary of 6.1 — it arrived in a colony where the arithmetic of 425000 \u00f7 520000 \u2248 0.817 made a mockery of universality. The revolution that follows in section 2 is not an eruption from nowhere; it is the richest colony on earth turning the metropole\u2019s own newest ideas into a claim, and then into an army.' },
  { kind: 'callout', tone: 'warn', title: 'Read the ledger as a contradiction, not a boast', text: 'The 40, 60 and 30 per cent figures are usually quoted as proof of Saint-Domingue\u2019s wealth, and they are — but every one of them is also an indictment, because the wealth was produced by an enslaved majority of about 81.7 per cent that the law counted as property. In an exam answer, pair the two sides: quote the 1790 census split (425000 + 95000 = 520000) next to the consumption shares, and the colony stops being a success story and becomes the system\u2019s sharpest contradiction.' },
  { kind: 'figure', caption: 'The colony ledger panel, drawn to scale: 40 per cent of Europe\u2019s sugar and 60 per cent of its coffee came from Saint-Domingue by the 1780s, goods carried 30 per cent of French colonial trade, and the 1790 census counted 425000 enslaved of 520000 people — 425000 + 95000 = 520000, with 800000 brought across the colonial era.', svg: wh6CF2() },
]

/* --- 2. The only successful slave revolution --- */
const haitiBlocks: Block[] = [
  { kind: 'heading', text: 'The only successful slave revolution' },
  { kind: 'para', text: 'The revolution begins in a ceremony and ends in a proclamation, with thirteen years of war between them. On the night of 14 August 1791, at a gathering near the northern plain that history remembers as Bois Ca\u00efman, enslaved leaders sworn to secrecy took the oaths that committed them to rising against the colony — a ritual of oath and animal sacrifice that bound the plot across plantation lines. Eight days later, on 22 August 1791, the northern plain exploded: cane fields burned, the plantation system\u2019s machinery was wrecked, and a rising of thousands became a war that no colonial power would extinguish for thirteen years (1804 \u2212 1791 = 13). Keep the eight-day gap — 14 to 22 August — because it shows the rising was organised, planned and coordinated, not a spontaneous riot; the ceremony was its general staff.' },
  { kind: 'para', text: 'The war produced a leader, and the leader produced a state in miniature. Toussaint Louverture, formerly an enslaved coachman and herbalist on the northern plain, rose through the 1790s from rebel officer to the revolution\u2019s indispensable commander — by 1794 the leader whose armies controlled the colony\u2019s fate, having fought for Spain and then switched to France in that year, when the revolutionary Convention abolished slavery in the colonies on 4 February 1794. By 1801 Toussaint had defeated his rivals and the foreign armies, and his constitution of 1801 declared slavery permanently abolished in Saint-Domingue and named him governor for life: 1801 \u2212 1791 = 10, a decade of war from ceremony to constitution. The 1801 document is the revolution\u2019s hinge — the first time in the Atlantic world that a former colony of enslaved people wrote sovereignty into law for itself.' },
  { kind: 'para', text: 'Napoleon answered the constitution with an armada. In February 1802 General Charles Leclerc\u2019s expedition landed — tens of thousands of soldiers and sailors, the largest trans-Atlantic force Europe had yet sent — with orders to restore the colony and, behind the flag, slavery itself, which Napoleon\u2019s law of 20 May 1802 formally reinstated in the French colonies. Toussaint was arrested in June 1802 and deported to France, where he died imprisoned at Fort de Joux on 7 April 1803; but the restoration of slavery re-armed the resistance, because every person of African descent in the colony now knew what defeat meant. Leadership passed to Jean-Jacques Dessalines, and the war turned: the French army was bled by disease and by battle, its commander Rochambeau answered atrocity with atrocity, and the expedition collapsed into the surrender that Vertières sealed.' },
  { kind: 'para', text: 'Vertières and the proclamation close the military arc, and their arithmetic is the lesson\u2019s tightest. On 18 November 1803, at Vertières near Cap-Fran\u00e7ois, Dessalines\u2019 forces defeated Rochambeau\u2019s in the battle that broke the expedition for good; the French capitulated days later. Forty-four days after Vertières — 18 November plus 12 days of November, 31 of December and 1 of January — independence was proclaimed at Gonaïves on 1 January 1804, and the former colony took the Taino name Haiti, erasing the colonial toponym in the act. Count the same victory three ways: 1804 \u2212 1791 = 13 from ceremony to nation, 1804 \u2212 1697 = 107 from Ryswick to the end of the colony, and 44 days from the last battle to the birth. Dessalines crowned himself emperor in 1804 — 6 October 1804 — and was assassinated on 17 October 1806, two years into the state he had founded; Haiti\u2019s freedom, like its founder\u2019s, was never safe from the politics it created.' },
  { kind: 'para', text: 'And then came the price, which the honest reader must count in francs. In 1825 — 1825 \u2212 1804 = 21, twenty-one years after independence — French warships appeared off Haiti\u2019s coast carrying an ordinance: France would recognise Haiti\u2019s independence in exchange for 150 million francs in compensation to the former colonists, payable in five annual instalments of 30 million (30 \u00d7 5 = 150), delivered under the guns of the fleet. An accord of 1838 — 1838 \u2212 1825 = 13 — cut the remaining balance, but the total actually paid ran to about 112 million francs, and to service the debt Haiti borrowed in France, so that the loan tail ran to 1947: 1947 \u2212 1825 = 122, one hundred and twenty-two years between the ordinance and the last payment. Historians call the mechanism a ransom; this lesson calls it the second front of the war, fought in banks instead of trenches, and it is why the first state founded by a successful slave revolt began its independent life already in debt to the empire it had beaten.' },
  { kind: 'example', title: 'Working the Haiti arc from ceremony to ransom', steps: [
    'Sol. Take the seven stations of the arc and recompute each pinned gap in order.',
    'Now, the opening: Bois Ca\u00efman on 14 Aug 1791 and the uprising on 22 Aug 1791 give the 8-day gap that proves the plot was organised, and 1791 \u2212 1789 = 2 gives its distance from the Bastille.',
    'Then, the middle: the 1801 constitution closes a decade of war (1801 \u2212 1791 = 10); Leclerc\u2019s fleet lands in Feb 1802 and Toussaint dies at Fort de Joux on 7 Apr 1803 before the turn under Dessalines.',
    'So, the close: Verti\u00e8res on 18 Nov 1803, then 12 + 31 + 1 = 44 days to the proclamation at Gonaïves on 1 Jan 1804 — 1804 \u2212 1791 = 13 years of revolution and 1804 \u2212 1697 = 107 years of colony, both ending together.',
    'Hence the ransom: 1825 \u2212 1804 = 21 to the ordinance, 30 \u00d7 5 = 150 million demanded, about 112 million actually paid, 1838 \u2212 1825 = 13 to the accord, and 1947 \u2212 1825 = 122 years to the last payment — freedom billed and paid for a century and a quarter.',
  ] },
  { kind: 'callout', tone: 'insight', title: 'What \u201conly successful\u201d buys \u2014 and costs', text: 'Haiti is the only successful slave revolution in Atlantic history: the enslaved of Saint-Domingue defeated three European armies in thirteen years and founded a state. The success earned the sovereignty census its boldest entry and terrified every slaveholding society in the hemisphere — but the cost register matters too: a crushed economy, an indemnity of 150 million francs, about 112 million actually paid, and a loan tail to 1947. Teach the revolution and the ransom together, or you teach neither honestly.' },
  { kind: 'figure', caption: 'The Haiti arc, 1791 to 1804, in seven stations: Bois Ca\u00efman on 14 Aug 1791, the northern-plain uprising eight days on, the constitution of 1801 abolishing slavery, Leclerc\u2019s landing in Feb 1802, Toussaint\u2019s death at Fort de Joux on 7 Apr 1803, Verti\u00e8res on 18 Nov 1803, and independence at Gonaïves on 1 Jan 1804 — 1804 \u2212 1791 = 13, with 44 days from Verti\u00e8res and 1804 \u2212 1697 = 107 years of colony.', svg: wh6CF3() },
  { kind: 'figure', caption: 'The indemnity timeline, 1804 to 1947: the ordinance of 1825 — 21 years after independence — demanding 150 million francs in five payments of 30 million delivered by French warships, the accord of 1838 cutting the balance, about 112 million francs actually paid, and the loan tail running 122 years to the last payment in 1947.', svg: wh6CF4() },
]

/* --- 3. Latin America: the empire that fell apart --- */
const latinBlocks: Block[] = [
  { kind: 'heading', text: 'Latin America: the empire that fell apart' },
  { kind: 'para', text: 'Spanish America did not rebel first; it inherited a power vacuum. In 1808 Napoleon\u2019s takeover of Spain — the abdications of Bayonne and the installation of his brother on the Spanish throne — severed the empire from its king, and the question that had been unspeakable became administrative: who governs here now? The answer arrived in 1810, when local elites formed juntas, governing committees claiming to rule on behalf of the captive king and, in practice, on behalf of themselves. Five of them anchor the year: Caracas on 19 April, Buenos Aires on 25 May, Bogot\u00e1 on 20 July, Dolores on 16 September and Santiago on 18 September — five juntas, from April to September, replacing royal authority from the Caribbean to the R\u00edo de la Plata. The junta is the era\u2019s distinctive institution: a revolution disguised as a loyalty committee, which is why the first year of Spanish American independence is 1810 everywhere the syllabus looks.' },
  { kind: 'para', text: 'The first declarations were made and broken quickly, and the breakthroughs took soldiers. Venezuela declared on 5 July 1811 — the first republic of Spanish America — and was broken by 1812, its founder Bol\u00edvar exiled; his Jamaica letter of 6 September 1815, written from another exile, set out the case for independence as a continental argument and made him the cause\u2019s theorist as well as its general. The campaigns then turned: Boyac\u00e1 on 7 Aug 1819 freed New Granada, and 132 days later — 24 + 30 + 31 + 30 + 17 = 132 — the Republic of Colombia was proclaimed at Angostura on 17 Dec 1819, knitting Venezuela and New Granada into one state. Carabobo on 24 June 1821 secured Venezuela; Pichincha on 24 May 1822, under Antonio Jos\u00e9 de Sucre, carried independence to Ecuador; Peru\u2019s declaration came on 28 July 1821; and the Guayaquil meeting of 26 to 27 July 1822 between Bol\u00edvar and San Mart\u00edn settled, in conversation rather than in battle, who would finish the liberation of the south.' },
  { kind: 'para', text: 'The empire\u2019s last battle and the map\u2019s final shapes close the arc, and the arithmetic is the section\u2019s spine. Ayacucho, on 9 Dec 1824, was Sucre\u2019s last great battle: the royalist army destroyed and viceroy La Serna captured on the field — the battle that ended Spanish rule in South America, fourteen years after the juntas (1824 \u2212 1810 = 14). Bolivia was created on 6 Aug 1825, named for Bol\u00edvar; and Brazil had already taken its quieter path — the Portuguese prince regent declaring independence on 7 Sept 1822, a separation from Lisbon that cost one country fourteen years from its own trigger (1822 \u2212 1808 = 14) and almost none of the blood Spain\u2019s cost. By 1830, by most counts, about 15 Spanish American states stood where one viceroyalty system had been; Gran Colombia had already begun splitting; and Bol\u00edvar died on 17 Dec 1830, a year after the republic he named had come apart. The empire fell apart in fourteen years and fell apart into fragments — both facts belong in any honest answer.' },
  { kind: 'para', text: 'Read the Latin American arc against the Haitian one and the chapter\u2019s pattern snaps into focus. Both arcs begin in a metropole\u2019s crisis — Napoleon\u2019s takeover severed the imperial wire in 1808 just as 1789 had loosened France\u2019s grip on Saint-Domingue — and both end in sovereign states claiming the vocabulary of the Atlantic documents. The differences are the exam\u2019s favourite questions: Haiti\u2019s revolution was a slave revolution, fought against the enslaved\u2019s own owners, while Spanish America\u2019s was largely a settler and creole revolution fought over who would inherit the empire\u2019s land and labour; Haiti\u2019s 1804 abolished slavery by the act of victory itself, while the new Spanish American states abolished the trade and then slavery through long legislative fights, with Brazil holding out to 1888. Sovereignty, in both arcs, was a claim carried by armies — and the sovereignty census in section 5 counts them together.' },
  { kind: 'callout', tone: 'exam', title: 'How this arc is examined', text: 'AP Unit 5 topic 5.2 asks for the Haitian and Latin American revolutions side by side: date the trigger (1808, Napoleon\u2019s takeover of Spain), name the five juntas of 1810, and anchor the campaigns with Boyac\u00e1 1819 and Ayacucho 1824 — 1824 \u2212 1810 = 14 as the span. NCERT\u2019s register adds Brazil\u2019s quieter path of 1822; UPSC GS-I wants the cause (the 1808 vacuum), the leaders (Bol\u00edvar, San Mart\u00edn, Sucre) and the outcome (about 15 states by 1830). Carry the 132-day Boyac\u00e1-to-Colombia gap as evidence the consolidation was fast, and the Guayaquil meeting as evidence the liberators divided the work.' },
  { kind: 'figure', caption: 'The Latin American arc, 1808 to 1830, in three phases: the trigger of 1808 and the five juntas of 1810 (Caracas 19 April, Buenos Aires 25 May, Bogot\u00e1 20 July, Dolores 16 September, Santiago 18 September) with Venezuela\u2019s first republic of 1811; the campaigns from the Jamaica letter of 1815 through Boyac\u00e1 1819, Colombia 132 days later, Carabobo 1821, Peru 1821, Pichincha 1822 and Guayaquil 1822; and the close — Ayacucho 1824, Bolivia 1825, Brazil 1822, about 15 states by 1830.', svg: wh6CF5() },
]

/* --- 4. The abolition wave --- */
const abolitionBlocks: Block[] = [
  { kind: 'heading', text: 'The abolition wave' },
  { kind: 'para', text: 'The third wave of this lesson ran not in armies but in committees, courts and pamphlets — and it began in religion. Quaker yearly meetings on both sides of the Atlantic, from 1758, began disciplining members who bought or held enslaved people, turning a theological premise — every human carries the same light — into a policy of dissent. The courts sharpened it: the Somersett ruling of 22 June 1772 held that slavery had no basis in English common law, so that any enslaved person who reached English soil could claim freedom. The atrocity that mobilised the public was the Zong: in 1781 a slave ship\u2019s crew threw more than a hundred captives into the sea to claim insurance on their \u201clost cargo,\u201d and the ensuing trial of 1783 turned the trade\u2019s bookkeeping into a public scandal — the moment, Granville Sharp and Olaudah Equiano among them argued, when the nation had to choose what its commerce was.' },
  { kind: 'para', text: 'Organisation followed scandal, and the machinery is worth naming because it became the model for every later reform movement. The Society for Effecting the Abolition of the Slave Trade was founded on 22 May 1787 — a committee of Quakers and Anglicans that pioneered petitions, pamphlets, testimony and the famous diagram of the brookes ship packed with chained bodies. The Dolben Act of 1788 regulated the trade\u2019s crowding as a first parliamentary beachhead, and Equiano\u2019s Narrative, published in 1789 — the Bastille year — gave the cause its best-selling voice: an African, in his own words, describing the middle passage from inside it. This is the campaign\u2019s method: evidence, petition, parliament, publicity — the print network of 6.1 re-aimed at a single moral target, and it would run for twenty years before its first full victory (1807 \u2212 1787 = 20).' },
  { kind: 'para', text: 'The wave\u2019s French register came straight out of the revolution and out of Haiti, and it moved twice. The National Convention abolished slavery in the French colonies on 4 Feb 1794 — following the Haitian uprising\u2019s collapse of the plantation system — and Napoleon restored it on 20 May 1802, 1794 to 1802 being just eight years of freedom, as part of the Leclerc expedition\u2019s plan to reconquer Saint-Domingue. The final French abolition would wait for 1848, but the 1794 and 1802 pair proves the wave\u2019s central point: abolition was reversible wherever it rested on a parliament rather than on the enslaved\u2019s own victory — which is precisely why Haiti\u2019s 1804, the abolition achieved by revolt, stood immune to Napoleon\u2019s pen. Meanwhile the trade acts moved: Britain\u2019s Slave Trade Act received royal assent on 25 Mar 1807, and the United States\u2019 constitutional ban took effect on 1 Jan 1808 — the trade criminalised across the Atlantic\u2019s two largest flags within a year, with Britain\u2019s West Africa Squadron, from 1808, patrolling the coast to enforce it.' },
  { kind: 'para', text: 'Ending the trade did not end slavery, and the second fight took another generation. The Slavery Abolition Act received royal assent on 28 Aug 1833 and took effect on 1 Aug 1834 — 338 days from assent to effect, and 1833 \u2212 1807 = 26 years from the trade act to the slavery act, 1833 \u2212 1787 = 46 from the society to the slavery act. The act freed about 800000 enslaved people across the empire and paid their owners 20 million pounds in compensation — about 40 per cent of the government\u2019s annual budget — a sum financed by a loan that British taxpayers, descendants of the formerly enslaved included, were still servicing until 2015: 2015 \u2212 1833 = 182 years. Set the ladder against Haiti\u2019s date and the wave\u2019s structure is plain: Haiti\u2019s abolition by revolt came in 1804, three years before the British trade act (1807 \u2212 1804 = 3) and three decades before the British slavery act — the enslaved\u2019s own revolution led the law\u2019s by a full generation.' },
  { kind: 'callout', tone: 'warn', title: 'Compensation went to the owners', text: 'The 1833 settlement\u2019s most examined detail is its direction of payment: 20 million pounds — about 40 per cent of the annual budget, financed by a loan paid off only in 2015 — went to the slave owners, not to the 800000 people whose freedom it purchased. Nothing comparable was paid to the freed. When an exam asks you to evaluate the Slavery Abolition Act, pair its achievement (assent 28 Aug 1833, effect 1 Aug 1834, the empire\u2019s largest emancipation) with that transfer, and quote the 182 years of loan repayment as the ledger\u2019s own commentary.' },
  { kind: 'figure', caption: 'The abolition ladder, 1758 to 1834: Quaker discipline from 1758, the Somersett ruling of 22 June 1772, the Zong and its 1783 trial, the abolition society of 22 May 1787 with the Dolben Act of 1788 and Equiano\u2019s Narrative of 1789, France\u2019s abolition of 4 Feb 1794 undone by Napoleon on 20 May 1802, the trade acts of 1807 and 1808, and the Slavery Abolition Act of 28 Aug 1833 in effect from 1 Aug 1834 — 1807 \u2212 1787 = 20 and 1833 \u2212 1787 = 46.', svg: wh6CF6() },
]

/* --- 5. The echoes and the honest close --- */
const echoesBlocks: Block[] = [
  { kind: 'heading', text: 'The echoes and the honest close' },
  { kind: 'para', text: 'Take the census the way an auditor would, because by 1830 the Atlantic\u2019s map had been redrawn faster than any map since 1492. The United States, sovereign since 1776; Haiti, sovereign since 1804 — the first state founded by a successful slave revolt; Brazil, sovereign since 1822; and about 15 Spanish American states, by most counts, where one empire had ruled. Every entry on that list claims the same source of legitimacy — sovereignty living in the people — and the claim is the census\u2019s real unit, because whatever each state\u2019s practice, the idea that governments must rest on the governed had become the only currency in which Atlantic power could be argued. The documents of 1787 and 1789 had said it narrowly; Haiti\u2019s 1804, the juntas\u2019 1810 and the acts of 1833 said it, each in their own register, to the people the documents had skipped.' },
  { kind: 'para', text: 'The echoes east of the Atlantic carried the same vocabulary and met harder fates. Poland\u2019s constitution of 3 May 1791 — four years after Philadelphia (1791 \u2212 1787 = 4), Europe\u2019s boldest written settlement of the decade — was erased by the partitions that swallowed the country from 1795, and Poland did not return to the map until 1918: 1918 \u2212 1795 = 123, one hundred and twenty-three years between the constitution and its state. The writers kept the flag flying: Thomas Paine, whose Common Sense of January 1776 had made American independence thinkable and whose Rights of Man of 1791 to 1792 defended the French revolution against its critics; Mary Wollstonecraft, whose Vindication of the Rights of Woman of September 1792 aimed the same kit at the excluded half of humanity — the audit of 6.1 still running. An idea can outlive the state that adopts it; Poland\u2019s 123 years are the proof.' },
  { kind: 'para', text: 'The vocabulary then travelled south and east, dated from Haiti\u2019s independence as much as from Paris. The Greek revolt of 1821 — 1821 \u2212 1804 = 17 — against Ottoman rule recast independence in the language of the nation and drew Philhellene volunteers from across Europe. The Monroe Doctrine of 1823 — 1823 \u2212 1804 = 19 — warned the European powers off the hemisphere\u2019s new states, an American guarantee (as Washington saw it) that the census of sovereignty would not be rolled back by reconquest. And in 1848 the wave crested again across Europe: 1848 \u2212 1789 = 59, fifty-nine years after the Bastille, republics and national assemblies rose from Paris to the Danube and, in France, abolished colonial slavery for good. A revolution\u2019s echo is measurable: count the years between the original and the next wave, and the numbers 17, 19 and 59 are the echo\u2019s arithmetic.' },
  { kind: 'para', text: 'And the honest close, which the exam rewards and the sentimentalist skips: the gap between the idea and its practice did not close in this lesson\u2019s lifetime. The vote remained fenced by property and sex in nearly every state of the census, including the republics; slavery survived in the United States until 1865 and in Brazil until 1888; most of the world\u2019s colonies stayed colonised for another century; and Haiti paid its ransom into the 1940s for the crime of its own freedom. What the wave achieved was not perfection but precedent: sovereignty as a claim on behalf of everyone, made by documents, defended by armies and extended by the excluded — the enslaved of Saint-Domingue, the creoles of 1810, the petitioners of 1787 to 1833. The bridge to ch.7 is industrial: the machines of the industrial revolution grow inside exactly these revolutions\u2019 markets and states, inside the same 50-year frame 1765 to 1815 that opened 6.2 and now closes the chapter — the Atlantic\u2019s political transformation clearing the ground for its economic one.' },
  { kind: 'callout', tone: 'exam', title: 'Where this is examined \u2014 and the hand-off to ch.7', text: 'Examiners pair the three waves: Haiti (1804, the indemnity of 1825, the tail to 1947), Spanish America (the juntas of 1810, Boyac\u00e1 1819, Ayacucho 1824, about 15 states by 1830) and the abolition ladder (1787 to 1807 to 1833). Then the echoes: Poland 1791 and its 123-year erasure, the Greek revolt of 1821, the Monroe Doctrine of 1823, the wave of 1848. The honest close \u2014 claim versus practice \u2014 is the essay\u2019s high mark. Ch.7 picks up the ledger: industrialisation grows inside these revolutions\u2019 markets, and the same 1765 to 1815 frame that opened 6.2 closes the chapter\u2019s arc.' },
  { kind: 'figure', caption: 'The sovereignty census, by 1830: the USA of 1776, Haiti of 1804, Brazil of 1822 and about 15 Spanish American states — sovereignty as a claim written into constitutions and carried by print, against the practice of fenced votes, surviving slavery and colonised majorities; Poland\u2019s 1791 constitution erased for 123 years, the Greek revolt 17 years after Haiti, the Monroe Doctrine 19 years after, and the 1848 wave 59 years after the Bastille.', svg: wh6CF7() },
]

/* --- 6. terms --- */
const termsBlocks: Block[] = [
  { kind: 'terms', items: [
    { term: 'Saint-Domingue', def: 'France\u2019s colony on the western third of Hispaniola from the 1697 Treaty of Ryswick to 1804 — 107 years — the richest colony on earth by the 1780s and the site of the only successful slave revolution.' },
    { term: 'Bois Ca\u00efman', def: 'The oath-bound ceremony of 14 August 1791 that opened the Saint-Domingue rising; eight days before the northern-plain uprising of 22 August, the plot\u2019s proving that the war was organised from the start.' },
    { term: 'Toussaint Louverture', def: 'The revolution\u2019s indispensable commander from 1794 and author of the 1801 constitution that abolished slavery permanently in Saint-Domingue; arrested in June 1802, deported, dead at Fort de Joux on 7 April 1803.' },
    { term: 'Verti\u00e8res', def: 'The battle of 18 November 1803 in which Dessalines\u2019 forces broke Rochambeau\u2019s expedition — the last battle of the war, 44 days before the proclamation of independence at Gona\u00efves.' },
    { term: 'the indemnity', def: 'The 1825 ordinance that billed Haiti 150 million francs in five payments of 30 million, delivered by French warships, 21 years after independence; renegotiated by the 1838 accord, about 112 million actually paid, with the loan tail running to 1947.' },
    { term: 'the junta', def: 'The governing committee of 1810 — Caracas 19 April, Buenos Aires 25 May, Bogot\u00e1 20 July, Dolores 16 September, Santiago 18 September — claiming loyalty to the captive king while replacing royal rule.' },
    { term: 'Gran Colombia', def: 'The republic proclaimed at Angostura on 17 December 1819, 132 days after Boyac\u00e1, under Bol\u00edvar — Venezuela, New Granada and later Ecuador in one state, already splitting before his death in 1830.' },
    { term: 'Ayacucho', def: 'The battle of 9 December 1824, Sucre\u2019s last great battle, in which viceroy La Serna was captured — the close of Spanish rule in South America, 14 years after the juntas of 1810.' },
    { term: 'the Somersett ruling', def: 'The judgment of 22 June 1772 that slavery had no basis in English common law — the abolition wave\u2019s first legal beachhead, turning English soil into freedom\u2019s border.' },
    { term: 'the Slavery Abolition Act', def: 'The British act of 28 August 1833, in effect from 1 August 1834, freeing about 800000 enslaved people across the empire while paying their owners 20 million pounds — about 40 per cent of the annual budget, financed by a loan paid off in 2015.' },
    { term: 'Dessalines', def: 'Jean-Jacques Dessalines, the general who turned the war after Toussaint\u2019s capture, won Verti\u00e8res and proclaimed independence on 1 January 1804; crowned emperor on 6 October 1804, assassinated 17 October 1806.' },
    { term: 'the sovereignty census', def: 'This lesson\u2019s closing count of the Atlantic\u2019s map by 1830 — the USA of 1776, Haiti of 1804, Brazil of 1822 and about 15 Spanish American states — read as sovereignty\u2019s claim against its practice.' },
  ] },
]

/* --- 7. formula cards --- */
const formulaBlocks: Block[] = [
  { kind: 'formula', name: 'The colony ledger', latex: '425000 + 95000 = 520000', note: 'the 1790 census of Saint-Domingue: 425000 enslaved of 520000 people, a share of 425000 \u00f7 520000 \u2248 0.817 — about 81.7 per cent, with 800000 brought across 1697 to 1804' },
  { kind: 'formula', name: 'The 13-year revolution', latex: '1804 - 1791 = 13', note: 'from the Bois Ca\u00efman ceremony to the proclamation at Gona\u00efves — with 44 days from Verti\u00e8res and 1804 \u2212 1697 = 107 as the colony frame' },
  { kind: 'formula', name: 'The junta-to-Ayacucho span', latex: '1824 - 1810 = 14', note: 'the Spanish empire falls in fourteen years; Brazil matches at 1822 \u2212 1808 = 14, and Boyac\u00e1 to Colombia\u2019s proclamation is 132 days' },
  { kind: 'formula', name: 'The abolition ladder', latex: '1833 - 1787 = 46', note: 'from the society of 22 May 1787 to the Slavery Abolition Act: 20 years to the trade act (1807 \u2212 1787 = 20) plus 26 more to slavery (1833 \u2212 1807 = 26)' },
  { kind: 'formula', name: 'The indemnity tail', latex: '1947 - 1825 = 122', note: 'the 1825 ordinance demanded 30 \u00d7 5 = 150 million francs, 21 years after independence (1825 \u2212 1804 = 21); about 112 million actually paid and the loans ran 122 years' },
]

/* --- 8. quiz --- */
const quizBlocks: Block[] = [
  { kind: 'quiz', title: 'Self-check quiz', items: [
    { q: 'The ceremony that opened the revolution in Saint-Domingue \u2014 the one whose oath bound the plot eight days before the northern plain rose \u2014 was \u2026', options: ['Bois Ca\u00efman, the ceremony of 14 August 1791', 'the Tennis Court Oath of 20 June 1789, in Versailles', 'the storming of the Bastille on 14 July 1789', 'the Women\u2019s March on Versailles of 5 October 1789'], answer: 0, explain: 'Bois Ca\u00efman met on the night of 14 August 1791, and its oaths committed the plot that erupted on the northern plain on 22 August 1791 — 1791 \u2212 1789 = 2 years after the Bastille. The Tennis Court Oath, the Bastille and the Women\u2019s March all belong to the French arc of 1789, not to Saint-Domingue; the Haitian revolution\u2019s opening ceremony is its own event, and the eight-day gap proves the rising was planned.' },
    { q: 'Sucre\u2019s last great battle \u2014 fought on 9 December 1824, where viceroy La Serna was captured and Spanish rule in South America ended \u2014 was \u2026', options: ['Boyac\u00e1, fought on 7 August 1819', 'Ayacucho, on 9 December 1824 \u2014 La Serna captured, 14 years after the juntas', 'Carabobo, fought on 24 June 1821', 'Pichincha, fought on 24 May 1822'], answer: 1, explain: 'Ayacucho, 9 December 1824, was the last great battle of the Spanish American wars: Sucre destroyed the royalist army and captured viceroy La Serna on the field, 14 years after the juntas of 1810 (1824 \u2212 1810 = 14). Boyac\u00e1 in 1819 freed New Granada and made Colombia possible 132 days later; Carabobo in 1821 secured Venezuela; Pichincha in 1822 carried independence to Ecuador \u2014 all earlier stations, none of them the close.' },
    { q: 'The ruling that held slavery had no basis in English common law \u2014 the abolition wave\u2019s first legal beachhead \u2014 was \u2026', options: ['the Dolben Act of 1788, on the trade\u2019s crowding', 'the Zong trial of 1783, on the insurance claim', 'Equiano\u2019s Narrative of 1789, the best-selling account', 'the Somersett ruling of 22 June 1772'], answer: 3, explain: 'The Somersett ruling of 22 June 1772 held that slavery had no basis in English common law, so an enslaved person on English soil could claim freedom \u2014 the legal beachhead before the movement organised. The Dolben Act regulated crowding in 1788; the Zong trial of 1783 turned the trade\u2019s bookkeeping into a scandal; and Equiano\u2019s Narrative of 1789 supplied the cause\u2019s best-selling voice \u2014 all later or different instruments of the wave.' },
    { q: 'The Slavery Abolition Act \u2014 the act that freed about 800000 enslaved people across the British empire \u2014 received royal assent in \u2026', options: ['1833, on 28 August, taking effect on 1 August 1834', '1807, when the Slave Trade Act received its assent', '1794, when the French Convention abolished colonial slavery', '1838, the year of the Haitian accord'], answer: 0, explain: 'The Slavery Abolition Act received royal assent on 28 August 1833 and took effect on 1 August 1834 \u2014 338 days from assent to effect, 1833 \u2212 1807 = 26 years after the trade act and 1833 \u2212 1787 = 46 after the abolition society. The 1807 date belongs to the Slave Trade Act, which ended the trade but not slavery; 1794 is the French Convention\u2019s first abolition; and 1838 is the accord that renegotiated Haiti\u2019s indemnity.' },
    { q: 'The debt that shaped Haiti\u2019s independent finances for more than a century \u2014 the price the former colonists extracted in 1825 \u2014 was \u2026', options: ['the asiento contracts, licensing the Spanish trade', 'the indemnity \u2014 150 million francs in five payments of 30 million, its loan tail running to 1947', 'the 20 million pounds paid under the 1833 act', 'the Dolben register\u2019s licence fees'], answer: 1, explain: 'The indemnity of 1825 \u2014 21 years after independence \u2014 demanded 150 million francs in five payments of 30 million, delivered under French warships\u2019 guns; the 1838 accord cut the balance, about 112 million francs were actually paid, and the loan tail ran 122 years to 1947 (1947 \u2212 1825 = 122). The asiento belongs to the 18th-century Spanish trade; the 20 million pounds of 1833 was paid to slave owners in the British empire; the Dolben Act regulated crowding \u2014 none of them Haiti\u2019s ransom.' },
  ] },
]

/* --- 9. exercises (LAST block) --- */
const exerciseBlocks: Block[] = [
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Recompute the 1790 census split of Saint-Domingue: 425000 enslaved and 95000 everyone else. What was the total, and what share of it was enslaved?', solution: [
        'Sol. One sum, then one division from the pinned census.',
        'Now, the total: 425000 + 95000 = 520000 \u2014 the colony held 520000 people in 1790.',
        'Then, the share: 425000 \u00f7 520000 \u2248 0.817, so about 81.7 per cent of the population was enslaved.',
        'So, the sense of it: a five-in-six enslaved majority, maintained by a trade that had brought about 800000 Africans across 1697 to 1804.',
        'Hence the census: 520000 people in all, 425000 of them enslaved \u2014 about 81.7 per cent, the arithmetic beneath the richest colony\u2019s wealth.',
      ], answer: '520000 people in all (425000 + 95000 = 520000); 425000 enslaved, about 81.7 per cent' },
      { q: 'How many years did French colonial rule last in Saint-Domingue, from the Treaty of Ryswick of 1697 to independence in 1804?', solution: [
        'Sol. One subtraction across the colony\u2019s whole life.',
        'Now, the subtraction: 1804 \u2212 1697 = 107 \u2014 the colony lasted 107 years, from Ryswick to independence.',
        'Then, the frame: those 107 years built the 40 per cent sugar and 60 per cent coffee shares that made Saint-Domingue the richest colony on earth.',
        'So, the reading: the revolution of 1791 to 1804 was the colony\u2019s final chapter, thirteen years against a 107-year rule.',
        'Hence 1804 \u2212 1697 = 107: French Saint-Domingue lived a century and seven, and died at its natural revolutionary age.',
      ], answer: '107 years (1804 \u2212 1697 = 107)' },
      { q: 'Compute the length of the Haitian revolution (1791 to 1804) and its distance from the Bastille (1789).', solution: [
        'Sol. Two subtractions from the pinned years.',
        'Now, the revolution\u2019s length: 1804 \u2212 1791 = 13 \u2014 thirteen years from the Bois Ca\u00efman ceremony to the proclamation at Gona\u00efves.',
        'Then, the distance from Paris: 1791 \u2212 1789 = 2 \u2014 the uprising in Saint-Domingue came two years after the fall of the Bastille.',
        'So, the chain: 1789 the Bastille, 1791 the ceremony, 1804 independence \u2014 two years, then thirteen, the revolution\u2019s full arithmetic.',
        'Hence 1804 \u2212 1791 = 13 and 1791 \u2212 1789 = 2: the war took thirteen years and began two years after Paris.',
      ], answer: '13 years (1804 \u2212 1791 = 13), beginning two years after the Bastille (1791 \u2212 1789 = 2)' },
    ] },
    { level: 'L2', questions: [
      { q: 'Show that independence on 1 January 1804 fell 44 days after Verti\u00e8res (18 November 1803), by adding the calendar days.', solution: [
        'Sol. Walk the calendar from the battle to the proclamation.',
        'Now, the first leg: from 18 November to 30 November is 12 days of November.',
        'Then, the second leg: December adds 31, taking the count to 43 \u2014 12 + 31 = 43.',
        'So, the arrival: 1 January adds 1, and 12 + 31 + 1 = 44 days from Verti\u00e8res to the proclamation at Gona\u00efves.',
        'Hence 44 days: the last battle of 18 November 1803 and the birth of Haiti on 1 January 1804 are a month and a half apart.',
      ], answer: '44 days (12 + 31 + 1 = 44)' },
      { q: 'Draw the 13-years-of-revolution bar to scale against the 107-year colony: at 480 px for 107 years, how wide is the revolution\u2019s bar?', solution: [
        'Sol. Compute the scale, then apply it to the short span.',
        'Now, the scale: 480 px \u00f7 107 years \u2248 4.49 px per year \u2014 the exact value is 4.486.',
        'Then, the revolution\u2019s bar: 13 \u00d7 4.486 \u2248 58.3 px \u2014 the 13-years-of-revolution bar below.',
        'So, the check: 107 \u00d7 4.486 = 480 px and 13 \u00d7 4.486 = 58.3 px \u2014 both bars end at 1804, and 58.3 is a sliver of 480.',
        'Hence the scale reading: about 4.49 px per year, and the thirteen-year war is 58.3 px on the colony\u2019s 480 px \u2014 the war was the colony\u2019s brief, violent last chapter.',
      ], answer: 'about 4.49 px per year (480 \u00f7 107 = 4.486); the 13-year bar about 58.3 px against 480 px', figures: [
        { caption: 'The 13-years-of-revolution bar: 13 years of war (1791 to 1804) drawn to scale against the 107-year colony (1697 to 1804) \u2014 a 58.3 px red bar on a 480 px green one, both ending at independence.', svg: wh6CS1() },
      ] },
      { q: 'State the 1825 indemnity\u2019s terms: the total, the payment schedule, and how long after independence the ordinance came.', solution: [
        'Sol. Read the ordinance\u2019s three numbers off the pinned ledger.',
        'Now, the schedule: five payments of 30 million francs, and 30 \u00d7 5 = 150 \u2014 150 million francs in all.',
        'Then, the timing: 1825 \u2212 1804 = 21 \u2014 the ordinance came 21 years after independence, delivered by French warships.',
        'So, the tail: about 112 million francs were actually paid, the 1838 accord cut the balance, and the loans ran to 1947.',
        'Hence the terms: 150 million francs in five payments of 30 million, 21 years after independence \u2014 the ransom whose loans outlived the century.',
      ], answer: '150 million francs in five payments of 30 million (30 \u00d7 5 = 150), 21 years after independence (1825 \u2212 1804 = 21)' },
    ] },
    { level: 'L3', questions: [
      { q: 'Name the five juntas of 1810 in date order, with each city\u2019s date.', solution: [
        'Sol. Order the five committees by their calendar dates.',
        'Now, the spring: Caracas on 19 April, then Buenos Aires on 25 May.',
        'Then, the midsummer: Bogot\u00e1 on 20 July.',
        'So, the late season: Dolores on 16 September and Santiago on 18 September \u2014 five juntas from April to September 1810.',
        'Hence the order: Caracas 19 April, Buenos Aires 25 May, Bogot\u00e1 20 July, Dolores 16 September, Santiago 18 September \u2014 the five juntas that replaced royal authority in 1810.',
      ], answer: 'Caracas 19 April, Buenos Aires 25 May, Bogot\u00e1 20 July, Dolores 16 September, Santiago 18 September \u2014 five juntas of 1810' },
      { q: 'Compute the junta-to-Ayacucho span and show that Brazil\u2019s path matches it: from the juntas of 1810 to the battle of 9 December 1824, and from 1808 to Brazil\u2019s declaration of 1822.', solution: [
        'Sol. Two subtractions, one from each arc, then the comparison.',
        'Now, the Spanish arc: 1824 \u2212 1810 = 14 \u2014 from the five juntas to Ayacucho, where La Serna was captured, the empire took fourteen years to fall.',
        'Then, the Brazilian arc: 1822 \u2212 1808 = 14 \u2014 from Napoleon\u2019s takeover of Spain to the prince regent\u2019s declaration, the same fourteen years.',
        'So, the comparison: both arcs are 14-year spans, drawn as equal bars in the 14-years junta-to-Ayacucho bar below.',
        'Hence the twin spans: 1824 \u2212 1810 = 14 and 1822 \u2212 1808 = 14 \u2014 one empire fell in battle, the other slipped away in peace, on the same clock.',
      ], answer: '14 years (1824 \u2212 1810 = 14); Brazil matches at 14 (1822 \u2212 1808 = 14)', figures: [
        { caption: 'The 14-years junta-to-Ayacucho bar: the Spanish American span 1810 to 1824 and the Brazilian span 1808 to 1822 drawn as two equal 280 px bars, 14 years each at 20 px per year.', svg: wh6CS2() },
      ] },
      { q: 'Verify the 132-day gap: Boyac\u00e1 was won on 7 August 1819 and the Republic of Colombia was proclaimed on 17 December 1819. Add the calendar days.', solution: [
        'Sol. Walk the calendar from the battle to the proclamation.',
        'Now, the first leg: from 7 August to 31 August is 24 days.',
        'Then, the months: September 30, October 31, November 30 \u2014 24 + 30 + 31 + 30 = 115.',
        'So, the arrival: 17 days of December, and 24 + 30 + 31 + 30 + 17 = 132 days from Boyac\u00e1 to the proclamation at Angostura.',
        'Hence 132 days: victory on 7 August 1819, the Republic of Colombia proclaimed on 17 December 1819 \u2014 consolidation in a single season.',
      ], answer: '132 days (24 + 30 + 31 + 30 + 17 = 132)' },
    ] },
    { level: 'L4', questions: [
      { q: 'Climb the abolition ladder\u2019s arithmetic: from the society of 22 May 1787 to the Slave Trade Act of 1807, from the trade act to the Slavery Abolition Act of 1833, and the whole climb from 1787 to 1833. Show the parts add to the whole.', solution: [
        'Sol. Two subtractions, one sum, one whole.',
        'Now, the first fight: 1807 \u2212 1787 = 20 \u2014 twenty years of petitions, pamphlets and testimony from the society to the trade act.',
        'Then, the second fight: 1833 \u2212 1807 = 26 \u2014 twenty-six more years from trading in people to owning them.',
        'So, the whole: 20 + 26 = 46, and the 46-years society-to-slavery ladder below draws the two fights stacking into one climb of 1833 \u2212 1787 = 46.',
        'Hence the ladder: 20 years against the trade plus 26 against slavery \u2014 46 years from the committee room of 1787 to the statute of 1833.',
      ], answer: '20 years to the trade act (1807 \u2212 1787 = 20), then 26 more to slavery (1833 \u2212 1807 = 26); 20 + 26 = 46 (1833 \u2212 1787 = 46)', figures: [
        { caption: 'The 46-years society-to-slavery ladder: 1787 to 1807 as the 200 px fight against the trade and 1807 to 1833 as the 260 px fight against slavery, stacking into the full 460 px climb of 46 years at 10 px per year.', svg: wh6CS3() },
      ] },
      { q: 'Verify the 338 days between the Slavery Abolition Act\u2019s assent (28 August 1833) and its effect (1 August 1834), by adding the calendar days.', solution: [
        'Sol. Walk the calendar from assent to effect.',
        'Now, the first leg: from 28 August to 31 August is 3 days.',
        'Then, the autumn and winter: September 30, October 31, November 30, December 31 \u2014 running total 125.',
        'So, the spring and summer: January 31, February 28, March 31, April 30, May 31, June 30, July 31 add 243, and 1 August adds 1 \u2014 3 + 30 + 31 + 30 + 31 + 31 + 28 + 31 + 30 + 31 + 30 + 31 + 1 = 338 days.',
        'Hence 338 days: the act of 28 August 1833 freed nobody until 1 August 1834 \u2014 the law\u2019s own waiting period.',
      ], answer: '338 days (3 + 30 + 31 + 30 + 31 + 31 + 28 + 31 + 30 + 31 + 30 + 31 + 1 = 338)' },
    ] },
    { level: 'L5', questions: [
      { q: 'Assemble the indemnity\u2019s full timeline: independence to the ordinance, the ordinance to the accord, the accord\u2019s cut, the sum actually paid, and the loan tail\u2019s end. Give every span.', solution: [
        'Sol. Four dates, three spans, one honest ledger.',
        'Now, the first span: 1825 \u2212 1804 = 21 \u2014 the ordinance came 21 years after independence, demanding 30 \u00d7 5 = 150 million francs.',
        'Then, the renegotiation: 1838 \u2212 1825 = 13 \u2014 the accord cut the balance thirteen years on, after about 112 million francs had already been paid.',
        'So, the tail: the servicing loans ran to 1947, and 1947 \u2212 1825 = 122 \u2014 one hundred and twenty-two years between ordinance and last payment.',
        'Hence the timeline: 21 years to the bill, 13 to the cut, 122 to the end \u2014 the ransom of 1825 outlived everyone who signed it.',
      ], answer: '21 years to the ordinance (1825 \u2212 1804 = 21), 13 to the accord (1838 \u2212 1825 = 13), 122 years to the last payment (1947 \u2212 1825 = 122)' },
      { q: 'Close the 1833 ledger: the compensation\u2019s size and budget share, the people freed, and how long the compensation loan ran. Give the payoff arithmetic.', solution: [
        'Sol. Three numbers and one long loan, from the 1833 settlement.',
        'Now, the compensation: 20 million pounds, about 40 per cent of the government\u2019s annual budget \u2014 paid to the slave owners, not to the enslaved.',
        'Then, the emancipation: about 800000 people freed across the empire from 1 August 1834, 338 days after assent.',
        'So, the loan: the compensation was borrowed, and British taxpayers serviced it until 2015 \u2014 2015 \u2212 1833 = 182 years of repayment.',
        'Hence the ledger: 20 million pounds to the owners, about 800000 freed, and 182 years of loan \u2014 the abolition act\u2019s bill, paid by everyone but the enslavers.',
      ], answer: '182 years (2015 \u2212 1833 = 182); about 800000 freed; 20 million pounds, about 40 per cent of the 1833 budget' },
    ] },
    { level: 'L6', questions: [
      { q: 'Write Poland\u2019s echo arithmetic: how long after Philadelphia\u2019s convention (1787) did the constitution of 3 May 1791 arrive, and how many years passed between the partitions\u2019 erasure (from 1795) and Poland\u2019s return in 1918?', solution: [
        'Sol. Two subtractions, one of inspiration and one of erasure.',
        'Now, the inspiration: 1791 \u2212 1787 = 4 \u2014 Poland\u2019s constitution came four years after Philadelphia, Europe\u2019s boldest written settlement of the decade.',
        'Then, the erasure: the partitions swallowed the state from 1795, and Poland did not return to the map until 1918.',
        'So, the span: 1918 \u2212 1795 = 123 \u2014 one hundred and twenty-three years between the constitution\u2019s state and its restoration.',
        'Hence the echo: four years after Philadelphia to write, 123 years erased \u2014 the idea of 1791 outlived the country that wrote it down.',
      ], answer: '4 years after Philadelphia (1791 \u2212 1787 = 4); erased 123 years (1918 \u2212 1795 = 123)' },
      { q: 'Write the sovereignty census\u2019s four entries with their years and the honest clause: what was sovereign by 1830, and what claim did each entry share?', solution: [
        'Sol. Four entries, one shared claim, one honest clause.',
        'Now, the entries: the USA sovereign since 1776, Haiti since 1804 \u2014 the first state founded by a successful slave revolt \u2014 Brazil since 1822, and about 15 Spanish American states by 1830.',
        'Then, the claim: each entry rests on sovereignty living in the people, the vocabulary written down in 1787 and 1789 and carried to the excluded.',
        'So, the honest clause: the vote was fenced by property and sex, slavery survived in the United States and Brazil, the colonies stayed colonised \u2014 the practice trailed the claim.',
        'Hence the census: 1776, 1804, 1822 and about 15 states by 1830 \u2014 sovereignty as a claim on behalf of everyone, extended by the excluded, waiting on its practice.',
      ], answer: 'the USA 1776, Haiti 1804, Brazil 1822, about 15 Spanish American states by 1830' },
    ] },
  ] },
]

/* ==== END SECTIONS ==== */

export const lessonWh603: Lesson = {
  id: 'wh-abolition-wave-and-the-echoes',
  number: '6.3',
  title: 'The Abolition Wave and the Echoes',
  concepts: [
    'the richest colony',
    'the Haitian Revolution',
    'Toussaint and Dessalines',
    'the independence indemnity',
    'the juntas of 1810',
    'Bol\u00edvar and Ayacucho',
    'the abolition wave',
    'the sovereignty census',
  ],
  objectives: [
    'Date the richest colony: France holds the western third from Ryswick 1697 to 1804 (107 years); by the 1780s it sells about 40 per cent of Europe\u2019s sugar and 60 per cent of its coffee; the 1790 census counts 520000 people, 425000 of them enslaved (425000 + 95000 = 520000; 425000 \u00f7 520000 \u2248 0.817)',
    'Recompute the only successful slave revolution: Bois Ca\u00efman on 14 Aug 1791, the uprising eight days on, Toussaint\u2019s constitution of 1801 (1801 \u2212 1791 = 10), Verti\u00e8res on 18 Nov 1803, independence on 1 Jan 1804 (1804 \u2212 1791 = 13; 44 days after Verti\u00e8res; 1804 \u2212 1697 = 107)',
    'Price the independence indemnity: 150 million francs in five payments of 30 million (30 \u00d7 5 = 150) imposed 21 years after independence (1825 \u2212 1804 = 21); the accord of 1838 (1838 \u2212 1825 = 13); about 112 million actually paid; the loan tail to 1947 (1947 \u2212 1825 = 122)',
    'Trace the empire that fell apart: the five juntas of 1810 to Ayacucho on 9 Dec 1824 (1824 \u2212 1810 = 14); Boyac\u00e1 to Colombia\u2019s proclamation 132 days on; Brazil\u2019s quieter path (1822 \u2212 1808 = 14); about 15 Spanish American states by 1830',
    'Climb the abolition ladder: the society of 22 May 1787 to the trade act of 25 Mar 1807 (1807 \u2212 1787 = 20) to the Slavery Abolition Act of 28 Aug 1833 (1833 \u2212 1787 = 46; 1833 \u2212 1807 = 26; 338 days to effect); 20 million pounds, about 40 per cent of the budget, paid off 182 years later (2015 \u2212 1833 = 182)',
    'Close the sovereignty census honestly: the USA 1776, Haiti 1804, Brazil 1822 and about 15 states by 1830 \u2014 sovereignty as claim versus practice, with the echoes (Poland 1791 and 123 years erased, Greece 1821, the Monroe Doctrine 1823, the wave of 1848) and the bridge to ch.7',
  ],
  prerequisites: ['wh-enlightenment-and-its-ideas', 'wh-america-and-france'],
  sources: ['wh-web-abolition', 'wh-ncert-canon', 'wh-survey-ground'],
  blocks: [
    ...openingBlocks,
    ...colonyBlocks,
    ...haitiBlocks,
    ...latinBlocks,
    ...abolitionBlocks,
    ...echoesBlocks,
    ...termsBlocks,
    ...formulaBlocks,
    ...quizBlocks,
    ...exerciseBlocks,
  ],
}
