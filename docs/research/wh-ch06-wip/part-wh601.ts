import type { Lesson, Block } from '../../../src/data/library/types'

/* part-wh601 — seat 6.1 'The Enlightenment and Its Ideas' (HSS RUN 11, task 6.1)
 * Staged saves: helpers + figure functions first, then the body sections,
 * then quiz + exercises + the lesson export. The ch.5 hand-off is cashed in
 * at the open: landfall 1492 to the Bastille 1789 = 297 years. */

const c61 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f61 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const wh6ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const wh6ATxt = (x: number, y: number, s: string, size = 13, color = c61.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f61}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const wh6ALine = (x1: number, y1: number, x2: number, y2: number, color = c61.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const wh6ABox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const wh6ARect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.6): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const wh6ADot = (x: number, y: number, color = c61.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const wh6APoly = (pts: string, fill: string, stroke: string, sw = 1.6, dash = ''): string =>
  `<polygon points="${pts}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const wh6AArrow = (x1: number, y1: number, x2: number, y2: number, color = c61.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
/* amendment-16 step badge: light disc, dark ink, the colour on the ring */
const wh6ABadge = (x: number, y: number, n: string, ring: string): string =>
  `<circle cx="${x}" cy="${y}" r="11" fill="${c61.panel}" stroke="${ring}" stroke-width="2"/>` +
  `<text x="${x}" y="${y + 4}" font-family="${f61}" font-size="11.5" fill="${c61.ink}" text-anchor="middle" font-weight="700">${n}</text>`

/* wh6A figure functions                                               */

/* F1 — the hand-off span: 1492 to 1789, 297 years                     */
const wh6AF1 = (): string => {
  const b: string[] = []
  const x0 = 80, span = 580, y1 = 1492, y2 = 1789
  const px = (yr: number): number => x0 + ((yr - y1) * span) / (y2 - y1)
  b.push(wh6ABox(190, 14, 360, 44, c61.panel, c61.ink))
  b.push(wh6ATxt(370, 42, 'The hand-off span, 1492 to 1789', 13.5, c61.ink))
  b.push(wh6ALine(80, 170, 660, 170, c61.ink, 2.5))
  b.push(wh6ADot(px(1492), 170, c61.tealInk, 6))
  b.push(wh6ADot(px(1689), 170, c61.amber, 6))
  b.push(wh6ADot(px(1751), 170, c61.amber, 5.5))
  b.push(wh6ADot(px(1776), 170, c61.orange, 6))
  b.push(wh6ADot(px(1789), 170, c61.red, 7))
  b.push(wh6ATxt(px(1492), 150, 'Columbus lands', 11.5, c61.tealInk))
  b.push(wh6ATxt(px(1689), 128, 'Locke’s Two Treatises', 11.5, c61.amber))
  b.push(wh6ATxt(px(1776), 128, 'the Declaration', 11.5, c61.orange))
  b.push(wh6ATxt(px(1789), 150, 'the Bastille falls', 11.5, c61.red))
  b.push(wh6ATxt(px(1751), 196, 'the Encyclopédie begins', 11.5, c61.amber))
  b.push(wh6ATxt(px(1492), 214, '1492', 12, c61.ink))
  b.push(wh6ATxt(px(1689), 214, '1689', 12, c61.ink))
  b.push(wh6ATxt(px(1751), 214, '1751', 12, c61.ink))
  b.push(wh6ALine(px(1776), 178, px(1776), 222, c61.ink, 1.2))
  b.push(wh6ATxt(px(1776), 236, '1776', 12, c61.ink))
  b.push(wh6ATxt(px(1789), 214, '1789', 12, c61.ink))
  b.push(wh6ALine(80, 252, 660, 252, c61.ink, 1.6))
  b.push(wh6ALine(80, 246, 80, 258, c61.ink, 1.6))
  b.push(wh6ALine(660, 246, 660, 258, c61.ink, 1.6))
  b.push(wh6ATxt(370, 274, '297 years end to end: 1789 − 1492 = 297', 12.5, c61.ink))
  b.push(wh6ABox(150, 288, 440, 28, c61.panel2, c61.orange))
  b.push(wh6ATxt(370, 307, 'the ideas ride in the span’s last third — and fire in 6.2', 11.5, c61.orange))
  return wh6ASvg(740, 324, 'The hand-off span: Columbus lands in 1492, Locke’s Two Treatises in 1689, the Encyclopédie begins in 1751, the Declaration in 1776, the Bastille falls in 1789 — 297 years end to end', b)
}

/* F2 — the century-of-ideas timeline: eight books, 1689 to 1792       */
const wh6AF2 = (): string => {
  const b: string[] = []
  const rows: Array<{ yr: number; label: string; w: number; col: string }> = [
    { yr: 1689, label: 'Locke: life, liberty, property', w: 220, col: c61.tealInk },
    { yr: 1748, label: 'Montesquieu: powers separated', w: 215, col: c61.amber },
    { yr: 1751, label: 'Diderot and d’Alembert: the Encyclopédie begins', w: 330, col: c61.mid },
    { yr: 1762, label: 'Rousseau: the general will', w: 190, col: c61.orange },
    { yr: 1764, label: 'Beccaria: against torture', w: 185, col: c61.red },
    { yr: 1776, label: 'Smith: the market self-orders', w: 215, col: c61.green },
    { yr: 1784, label: 'Kant: Sapere aude', w: 140, col: c61.teal },
    { yr: 1792, label: 'Wollstonecraft: the rights of woman', w: 250, col: c61.amber },
  ]
  b.push(wh6ABox(170, 14, 400, 44, c61.panel, c61.ink))
  b.push(wh6ATxt(370, 42, 'The century of ideas, 1689 to 1792', 13.5, c61.ink))
  b.push(wh6ALine(180, 78, 180, 354, c61.ink, 2.5))
  rows.forEach((r, i) => {
    const y = 90 + i * 36
    b.push(wh6ATxt(168, y + 4, String(r.yr), 12, c61.ink, 'end'))
    b.push(wh6ADot(180, y, r.col, 6))
    b.push(wh6ABox(200, y - 15, r.w, 26, c61.paper, r.col))
    b.push(wh6ATxt(212, y + 4, r.label, 11.5, c61.ink, 'start'))
  })
  b.push(wh6ABox(170, 368, 400, 28, c61.panel2, c61.orange))
  b.push(wh6ATxt(370, 387, 'eight books, 103 years: 1792 − 1689 = 103', 12, c61.orange))
  return wh6ASvg(740, 404, 'The century of ideas timeline: 1689 Locke natural rights, 1748 Montesquieu separation of powers, 1751 the Encyclopédie begins, 1762 Rousseau the general will, 1764 Beccaria against torture, 1776 Smith the market, 1784 Kant Sapere aude, 1792 Wollstonecraft the rights of woman', b)
}

/* F3 — the idea-to-document map: each idea, the paper that carries it */
const wh6AF3 = (): string => {
  const b: string[] = []
  b.push(wh6ABox(170, 14, 400, 44, c61.panel, c61.ink))
  b.push(wh6ATxt(370, 42, 'The idea-to-document map', 13.5, c61.ink))
  const left = [
    { y: 90, label: 'natural rights (Locke, 1689)', col: c61.tealInk },
    { y: 170, label: 'separation of powers (Montesquieu, 1748)', col: c61.amber },
    { y: 250, label: 'the general will (Rousseau, 1762)', col: c61.orange },
    { y: 330, label: 'toleration (Voltaire)', col: c61.teal },
  ]
  const right = [
    { y: 70, label: 'the Declaration of Independence, 1776', col: c61.orange },
    { y: 120, label: 'the Rights of Man, 1789: 17 articles', col: c61.red },
    { y: 170, label: 'the Philadelphia Convention, 1787', col: c61.amber },
    { y: 230, label: 'Poland’s constitution, 3 May 1791', col: c61.tealInk },
    { y: 285, label: 'Haiti’s constitutions, 1801 and 1805', col: c61.tealInk },
    { y: 330, label: 'the First Amendment, 15 Dec 1791', col: c61.green },
  ]
  left.forEach((p) => {
    b.push(wh6ABox(40, p.y - 15, 280, 30, c61.paper, p.col))
    b.push(wh6ATxt(52, p.y + 4, p.label, 11.5, c61.ink, 'start'))
  })
  right.forEach((p) => {
    b.push(wh6ABox(430, p.y - 15, 270, 30, c61.paper, p.col))
    b.push(wh6ATxt(442, p.y + 4, p.label, 11.5, c61.ink, 'start'))
  })
  b.push(wh6AArrow(322, 90, 426, 70, c61.amber, 2))
  b.push(wh6AArrow(322, 90, 426, 120, c61.amber, 2))
  b.push(wh6AArrow(322, 170, 426, 170, c61.amber, 2))
  b.push(wh6AArrow(322, 250, 426, 230, c61.amber, 2))
  b.push(wh6AArrow(322, 250, 426, 285, c61.amber, 2))
  b.push(wh6AArrow(322, 330, 426, 330, c61.amber, 2))
  b.push(wh6ABox(150, 368, 440, 28, c61.panel2, c61.orange))
  b.push(wh6ATxt(370, 387, 'the documents are downstream of the ideas — the fuse fires in 6.2', 11.5, c61.orange))
  return wh6ASvg(740, 404, 'The idea-to-document map: natural rights to the Declaration 1776 and the Rights of Man 1789 with 17 articles; separation of powers to the Philadelphia Convention 1787; the general will to Poland 1791 and Haiti 1801 and 1805; toleration to the First Amendment 1791', b)
}

/* F4 — the Encyclopédie ledger: 28 volumes and 25,000 sets            */
const wh6AF4 = (): string => {
  const b: string[] = []
  b.push(wh6ABox(170, 14, 400, 44, c61.panel, c61.ink))
  b.push(wh6ATxt(370, 42, 'The Encyclopédie ledger', 13.5, c61.ink))
  b.push(wh6ABox(50, 84, 300, 250, c61.paper, c61.tealInk))
  b.push(wh6ATxt(200, 108, 'the 28 volumes', 12.5, c61.tealInk, 'middle', '700'))
  for (let i = 0; i < 28; i++) {
    const col = i % 7, row = Math.floor(i / 7)
    const x = 75 + col * 34, y = 124 + row * 34
    b.push(wh6ARect(x, y, 28, 28, i < 17 ? c61.faint : c61.sep, i < 17 ? c61.tealInk : c61.amber))
  }
  b.push(wh6ARect(75, 266, 16, 16, c61.faint, c61.tealInk))
  b.push(wh6ATxt(99, 279, '17 text volumes, 1751 to 1765', 11.5, c61.ink, 'start'))
  b.push(wh6ARect(75, 292, 16, 16, c61.sep, c61.amber))
  b.push(wh6ATxt(99, 305, '11 plates, by 1772', 11.5, c61.ink, 'start'))
  b.push(wh6ABox(370, 84, 320, 250, c61.paper, c61.orange))
  b.push(wh6ATxt(530, 108, 'the sales ledger', 12.5, c61.orange, 'middle', '700'))
  b.push(wh6ARect(400, 140, 260, 40, c61.sep, c61.amber))
  b.push(wh6ATxt(530, 165, 'about 25,000 sets', 12.5, c61.ink))
  for (let k = 0; k <= 5; k++) {
    const x = 400 + k * 52
    b.push(wh6ALine(x, 184, x, 192, c61.ink, 1.2))
    b.push(wh6ATxt(x, 206, String(k * 5000).replace(/\B(?=(\d{3})+(?!\d))/g, ','), 11, c61.ink))
  }
  b.push(wh6ATxt(530, 232, 'sold by the revolution year, 1789', 11.5, c61.amber))
  b.push(wh6ATxt(530, 256, '38 years after volume one: 1789 − 1751 = 38', 11.5, c61.ink))
  b.push(wh6ATxt(530, 280, 'subscriptions paid the bill as it ran', 11.5, c61.ink))
  b.push(wh6ABox(140, 344, 460, 26, c61.panel2, c61.orange))
  b.push(wh6ATxt(370, 362, '17 + 11 = 28 volumes, about 25,000 sets by 1789', 12, c61.orange))
  return wh6ASvg(740, 372, 'The Encyclopédie ledger: 17 text volumes 1751 to 1765 plus 11 plates by 1772 make 28 volumes, and about 25,000 sets sold by 1789, 38 years after volume one', b)
}

/* F5 — the exclusions panel: who the men born free did not include    */
const wh6AF5 = (): string => {
  const b: string[] = []
  b.push(wh6ABox(170, 14, 400, 44, c61.panel, c61.ink))
  b.push(wh6ATxt(370, 42, 'The exclusions panel, 1789', 13.5, c61.ink))
  b.push(wh6ABox(190, 72, 360, 30, c61.panel, c61.ink))
  b.push(wh6ATxt(370, 92, 'the “men born free” of 26 Aug 1789', 12.5, c61.ink))
  b.push(wh6ABox(235, 112, 270, 26, c61.faint, c61.tealInk))
  b.push(wh6ATxt(370, 130, 'Kant, 1784: Sapere aude — dare to know', 11.5, c61.tealInk))
  const card = (x: number, stroke: string, title: string, l1: string, l2: string, l3: string): void => {
    b.push(wh6ABox(x, 150, 200, 120, c61.paper, stroke))
    b.push(wh6ATxt(x + 100, 176, title, 12.5, stroke, 'middle', '700'))
    b.push(wh6ATxt(x + 100, 202, l1, 11.5, c61.ink))
    b.push(wh6ATxt(x + 100, 226, l2, 11.5, c61.tealInk))
    b.push(wh6ATxt(x + 100, 248, l3, 11.5, c61.tealInk))
  }
  card(50, c61.red, 'enslaved people', 'the rights pass them by', 'the Quakers, from 1758', 'the first abolitionists')
  card(270, c61.amber, 'women', 'the word man reads narrow', 'Wollstonecraft, 1792', '8 years after Kant')
  card(490, c61.orange, 'the colonised', 'rule without consent', 'Diderot’s Two Indes', 'the anti-colonial register')
  b.push(wh6ABox(110, 288, 520, 60, c61.panel2, c61.orange))
  b.push(wh6ATxt(370, 314, 'the same kit arms the excluded: every gap breeds its author', 12.5, c61.orange))
  b.push(wh6ATxt(370, 336, 'Wollstonecraft answers in 1792; the wave lands in 6.3', 11.5, c61.ink))
  return wh6ASvg(740, 364, 'The exclusions panel: the men born free of 26 Aug 1789 did not yet include enslaved people, women or the colonised; the Quakers answer from 1758, Wollstonecraft in 1792, Diderot’s anti-colonial register throughout', b)
}

/* F6 — the fuse diagram: ideas × taxes × crisis = revolution          */
const wh6AF6 = (): string => {
  const b: string[] = []
  b.push(wh6ABox(170, 14, 400, 44, c61.panel, c61.ink))
  b.push(wh6ATxt(370, 42, 'The fuse: ideas × taxes × crisis', 13.5, c61.ink))
  b.push(wh6ABox(60, 90, 180, 70, c61.paper, c61.tealInk))
  b.push(wh6ATxt(150, 116, 'ideas', 12.5, c61.tealInk, 'middle', '700'))
  b.push(wh6ATxt(150, 140, 'the kit, printed', 11.5, c61.ink))
  b.push(wh6ABox(60, 185, 180, 70, c61.paper, c61.amber))
  b.push(wh6ATxt(150, 211, 'taxes', 12.5, c61.amber, 'middle', '700'))
  b.push(wh6ATxt(150, 235, 'the rows land in 6.2', 11.5, c61.ink))
  b.push(wh6ABox(60, 280, 180, 70, c61.paper, c61.orange))
  b.push(wh6ATxt(150, 306, 'crisis', 12.5, c61.orange, 'middle', '700'))
  b.push(wh6ATxt(150, 330, 'debt, bread, distrust', 11.5, c61.ink))
  b.push(wh6ABadge(78, 105, '1', c61.tealInk))
  b.push(wh6ABadge(78, 200, '2', c61.amber))
  b.push(wh6ABadge(78, 295, '3', c61.orange))
  b.push(wh6AArrow(240, 125, 326, 205, c61.amber, 2.2))
  b.push(wh6AArrow(240, 220, 326, 220, c61.amber, 2.2))
  b.push(wh6AArrow(240, 315, 326, 235, c61.amber, 2.2))
  b.push(wh6ABox(330, 185, 140, 70, c61.panel, c61.ink))
  b.push(wh6ATxt(400, 212, 'revolution', 13, c61.ink, 'middle', '700'))
  b.push(wh6ATxt(400, 236, '1776 and 1789', 11.5, c61.orange))
  b.push(wh6ATxt(400, 300, 'ideas × taxes × crisis = revolution', 12.5, c61.orange))
  b.push(wh6AArrow(470, 220, 544, 220, c61.amber, 2.2))
  b.push(wh6ABox(550, 185, 150, 70, c61.panel2, c61.red))
  b.push(wh6ATxt(625, 212, 'the fuse fires', 12.5, c61.red, 'middle', '700'))
  b.push(wh6ATxt(625, 236, '6.2 and 6.3', 11.5, c61.ink))
  b.push(wh6ABox(140, 362, 460, 26, c61.panel2, c61.orange))
  b.push(wh6ATxt(370, 380, 'the powder — taxes and deficits — arrives in 6.2', 11.5, c61.orange))
  return wh6ASvg(740, 394, 'The fuse diagram: ideas, taxes and crisis feed a central revolution node dated 1776 and 1789; the law reads ideas times taxes times crisis equals revolution, and the tax and deficit rows arrive in lesson 6.2', b)
}

/* S1 — the 28-volume stack bar (solution figure)                      */
const wh6AS1 = (): string => {
  const b: string[] = []
  b.push(wh6ABox(190, 14, 360, 44, c61.panel, c61.ink))
  b.push(wh6ATxt(370, 42, 'The 28-volume stack bar', 13.5, c61.ink))
  for (let i = 0; i < 28; i++) {
    const x = 90 + i * 20
    b.push(wh6ARect(x, 110, 18, 36, i < 17 ? c61.faint : c61.sep, i < 17 ? c61.tealInk : c61.amber))
  }
  b.push(wh6ATxt(260, 100, '17 text volumes', 11.5, c61.tealInk))
  b.push(wh6ATxt(540, 100, '11 plates', 11.5, c61.amber))
  b.push(wh6ALine(90, 150, 90, 156, c61.ink, 1.2))
  b.push(wh6ALine(430, 150, 430, 156, c61.ink, 1.2))
  b.push(wh6ALine(648, 150, 648, 156, c61.ink, 1.2))
  b.push(wh6ATxt(90, 170, '1751', 11.5, c61.tealInk))
  b.push(wh6ATxt(430, 170, '1765', 11.5, c61.ink))
  b.push(wh6ATxt(648, 170, '1772', 11.5, c61.amber))
  b.push(wh6ATxt(370, 198, '17 + 11 = 28 volumes', 13, c61.ink))
  b.push(wh6ABox(120, 214, 500, 40, c61.panel2, c61.orange))
  b.push(wh6ATxt(370, 236, 'one block is one volume — the text volumes ran 1751 to 1765', 11.5, c61.ink))
  b.push(wh6ATxt(370, 252, 'the plates followed by 1772: 1772 − 1751 = 21 years', 11.5, c61.orange))
  return wh6ASvg(740, 266, 'The 28-volume stack bar: 17 text volumes then 11 plates, one block per volume, from 1751 through 1765 to 1772 — 17 plus 11 equals 28', b)
}

/* S2 — the gaps-between ladder: 59, 14, 2, 12, 8, 8 to one scale      */
const wh6AS2 = (): string => {
  const b: string[] = []
  const x0 = 180, years = 59, w = 460
  const g = (d: number): number => (d * w) / years
  const rows = [
    { label: 'Locke to Montesquieu', gap: 59, col: c61.tealInk },
    { label: 'Montesquieu to Rousseau', gap: 14, col: c61.amber },
    { label: 'Rousseau to Beccaria', gap: 2, col: c61.orange },
    { label: 'Beccaria to Smith', gap: 12, col: c61.green },
    { label: 'Smith to Kant', gap: 8, col: c61.teal },
    { label: 'Kant to Wollstonecraft', gap: 8, col: c61.red },
  ]
  b.push(wh6ABox(170, 14, 400, 44, c61.panel, c61.ink))
  b.push(wh6ATxt(370, 42, 'The gaps-between ladder', 13.5, c61.ink))
  rows.forEach((r, i) => {
    const y = 100 + i * 32
    b.push(wh6ATxt(170, y + 4, r.label, 11.5, c61.ink, 'end'))
    b.push(wh6ARect(x0, y - 11, g(r.gap), 22, i % 2 === 0 ? c61.faint : c61.sep, r.col))
    b.push(wh6ATxt(x0 + g(r.gap) + 10, y + 4, String(r.gap), 12, r.col, 'start'))
  })
  b.push(wh6ALine(x0, 286, x0 + w, 286, c61.ink, 1.6))
  for (let m = 0; m <= 6; m++) {
    const x = x0 + (m * 10 * w) / years
    b.push(wh6ALine(x, 282, x, 290, c61.ink, 1.2))
    b.push(wh6ATxt(x, 306, String(m * 10), 11, c61.ink))
  }
  b.push(wh6ABox(120, 318, 500, 30, c61.panel2, c61.orange))
  b.push(wh6ATxt(370, 338, 'the six gaps sum to the span: 59 + 14 + 2 + 12 + 8 + 8 = 103', 12, c61.orange))
  return wh6ASvg(740, 360, 'The gaps-between ladder to a common scale: Locke to Montesquieu 59 years, Montesquieu to Rousseau 14, Rousseau to Beccaria 2, Beccaria to Smith 12, Smith to Kant 8, Kant to Wollstonecraft 8 — the six gaps sum to 103', b)
}

/* S3 — the 25,000-sets bar: the subscription run, 1751 to 1789        */
const wh6AS3 = (): string => {
  const b: string[] = []
  b.push(wh6ABox(190, 14, 360, 44, c61.panel, c61.ink))
  b.push(wh6ATxt(370, 42, 'The 25,000-sets bar', 13.5, c61.ink))
  b.push(wh6ATxt(370, 100, 'one bar is the whole print run to 1789', 11.5, c61.tealInk))
  b.push(wh6ARect(90, 120, 560, 36, c61.faint, c61.tealInk))
  b.push(wh6ATxt(370, 143, 'about 25,000 sets sold by 1789', 12.5, c61.ink))
  for (let k = 0; k <= 5; k++) {
    const x = 90 + k * 112
    b.push(wh6ALine(x, 160, x, 168, c61.ink, 1.2))
    b.push(wh6ATxt(x, 184, String(k * 5000).replace(/\B(?=(\d{3})+(?!\d))/g, ','), 11, c61.ink))
  }
  b.push(wh6ALine(90, 208, 650, 208, c61.ink, 1.6))
  b.push(wh6ALine(90, 202, 90, 214, c61.ink, 1.6))
  b.push(wh6ALine(650, 202, 650, 214, c61.ink, 1.6))
  b.push(wh6ATxt(370, 232, 'the run lasted 38 years: 1789 − 1751 = 38', 11.5, c61.ink))
  b.push(wh6ABox(140, 252, 460, 26, c61.panel2, c61.orange))
  b.push(wh6ATxt(370, 270, 'subscriptions paid as the volumes appeared', 11.5, c61.orange))
  return wh6ASvg(740, 288, 'The 25,000-sets bar: one bar for the whole print run, ruled from zero to 25,000 in steps of 5,000, with the run lasting 38 years from 1751 to 1789', b)
}

/* ==== SECTIONS ==== */

/* --- 0. opening --- */
const openingBlocks: Block[] = [
  { kind: 'heading', text: 'From silver to ideas' },
  { kind: 'para', text: 'Chapter 5 handed this lesson its opening dates and now the hand-off is cashed in: Columbus’s landfall in October 1492 stands 297 years from the fall of the Bastille on 14 July 1789 (1789 − 1492 = 297), and the first global silver economy that ch.5 priced was the money side of everything this lesson studies. In those 297 years the thin routes of the early voyages thickened into a system — commodity loops, silver drains, the slave trade — and the system’s profits banked themselves into port cities, counting houses and printing shops. This lesson is about what the printing shops produced. The ideas examined here are not a story bolted alongside the trade; they are the same Atlantic machine’s fourth return cargo. Goods, bullion and captives had already crossed the ocean; now arguments crossed it too, in the holds of the same ships that carried the ledgers.' },
  { kind: 'para', text: 'The lesson runs in five stops, and it pays to hold the map in your head. First the century of ideas: the Enlightenment as the Atlantic world’s fourth network, with the republic of letters as its shipping system and the eighteenth-century reading public as its market. Second the kit of ideas: six books between 1689 and 1784 that supplied the natural rights, the separated powers, the general will, the case against torture and the market’s self-order. Third the machine of print: the Encyclopédie’s 28 volumes and the salons and coffeehouses that relayed them. Fourth the gaps the Enlightenment ran — the enslaved, the women, the colonised whom the era’s own authors had to name. Fifth the fuse: how the kit reached for documents, and why documents alone do not make revolutions.' },
  { kind: 'para', text: 'The stakes are the exam’s stakes as much as history’s. AP World History: Modern opens Unit 5, titled Revolutions, with topic 5.1 — literally The Enlightenment — and asks you to connect individual thinkers to the revolutions that carried their ideas; NCERT’s class IX book begins India and the Contemporary World I with the French Revolution and expects you to arrive already knowing what the philosophes argued; the UPSC GS-I world-history line lists the Enlightenment by name. Every one of those syllabuses rewards the same move this lesson drills: attach each idea to its author, its date and the document that later carried it — Locke 1689, Montesquieu 1748, the Encyclopédie 1751, Rousseau 1762, Beccaria 1764, Smith 1776, Kant 1784, Wollstonecraft 1792.' },
  { kind: 'para', text: 'Read the six figures as arguments, not as decoration. The hand-off span puts the 297 years on a true scale so you can see that the great books cluster in the last third of the Atlantic world’s first three centuries. The century-of-ideas timeline orders the eight books; the idea-to-document map shows each idea landing on later paper; the Encyclopédie ledger prices the print machine in volumes and sets; the exclusions panel keeps the story honest about who was left out; and the fuse diagram wires the ideas to the gunpowder — the taxes and the crises that arrive in 6.2. The pinned arithmetic to carry out of this lesson: 1748 − 1689 = 59, 1776 − 1689 = 87, 17 + 11 = 28, 1772 − 1751 = 21, 1789 − 1751 = 38, and about 25,000 sets sold by 1789.' },
  { kind: 'figure', caption: 'The hand-off span, 1492 to 1789: Columbus’s landfall, Locke’s Two Treatises, the Encyclopédie’s first volume, the Declaration and the Bastille — 297 years end to end, with the books clustered in the last third of the span.', svg: wh6AF1() },
]

/* --- 1. the century of ideas --- */
const centuryBlocks: Block[] = [
  { kind: 'heading', text: 'The century of ideas: the fourth network' },
  { kind: 'para', text: 'The Enlightenment is easiest to hold in the head as the Atlantic world’s fourth network. Chapter 5 traced three networks already at work: the commodity loops that hauled sugar, tobacco and furs west and manufactures east; the silver loop that drained American bullion through Cadiz, Seville and the Manila galleon as far as Canton; and the slave trade that carried captives west and capital everywhere. The fourth network carried almost nothing you could weigh at the customs house: print. Pamphlets, newspapers, review journals, letters and books moved through the same ports, rode the same ships, and were financed by the same profits as the molasses and the piece goods. That is the first claim of this lesson: the Enlightenment was not a shower of thoughts from nowhere; it was traffic, with routes, vehicles, freight charges and a market, running on infrastructure the first three networks had paid for.' },
  { kind: 'para', text: 'The network’s own name for itself was the republic of letters — République des Lettres — and the name is worth unpacking because every word does work. Republic: the participants understood themselves as citizens of a commonwealth that no king governed and no church policed, with membership earned by writing and reading rather than by birth. Letters: its currency was correspondence and print in the vernacular — French became the polite lingua franca of the salons, English and German ran close behind — instead of the Latin that had fenced scholarship off from merchants and officers’ wives for two centuries. Its institutions were ordinary rooms: the Paris salon where conversation was curated like an edition; the London coffeehouse where a penny bought a seat, a dish and the day’s papers; the book fair at Leipzig; the postal routes that made all of it one conversation. Nobody elected a government, and yet everyone acted as if the republic had laws: politeness, citation, response.' },
  { kind: 'para', text: 'The eighteenth century expanded the reading public enough to make all this traffic worth running. Literacy, already high among Protestant clergy and merchants, spread through Atlantic port cities; print got cheaper; booksellers multiplied, reading clubs pooled subscriptions, and circulating libraries put expensive sets within reach of people who could never have bought them. Censorship, far from strangling the trade, taught it tricks: works printed with false imprints that named a tolerant Swiss town, forbidden titles smuggled in bales of calico, manuscripts recopied by hand when the presses were watched. The result was what historians call a public sphere — private people gathering to argue about public matters in print — and it is precisely the audience the kit of ideas needed. An argument about rights that would have died in a monastery cell in 1500 could, by 1760, be sold as a pamphlet in three ports in a month and be quoted in a coffeehouse debate the week after.' },
  { kind: 'callout', tone: 'definition', title: 'The republic of letters', text: 'The self-declaring commonwealth of eighteenth-century writers and readers who traded correspondence, reviews and books across borders in the vernacular, bound by politeness, citation and print rather than by any state, church or court. Its rooms were salons and coffeehouses, its highways the post, and its constitution a shared conviction that argument, addressed to the public, was legitimate.' },
  { kind: 'figure', caption: 'The century of ideas, 1689 to 1792: eight books in order — Locke’s Two Treatises, Montesquieu’s Spirit of the Laws, the Encyclopédie’s first volume, Rousseau’s Social Contract, Beccaria’s Crimes and Punishments, Smith’s Wealth of Nations, Kant’s What is Enlightenment?, Wollstonecraft’s Vindication.', svg: wh6AF2() },
]

/* --- 2. the kit of ideas --- */
const kitBlocks: Block[] = [
  { kind: 'heading', text: 'The kit of ideas: six books and a motto' },
  { kind: 'para', text: 'Begin with the oldest tool in the kit, because every later one leans on it. John Locke’s Two Treatises of Government, published in 1689, argued that people hold natural rights — to life, liberty and property — before and against any government, that legitimate government exists only by their consent to protect those rights, and that a government which violates the trust may be replaced. The date is not an accident of publishing: 1689 was the year of England’s Glorious Revolution settlement, when Parliament had just swapped a king and written the point into constitutional practice. Locke gave the era’s political argument its floor plan: rights first, government second, government as trustee rather than owner. Everything the rest of this chapter does — two declarations, a constitution, a bill of rights — is furniture arranged on that floor plan, 87 years in the making from 1689 to 1776 (1776 − 1689 = 87).' },
  { kind: 'para', text: 'Montesquieu answered the next question: even a consented-to government can turn despotic, so where should liberty live in its architecture? His De l’esprit des lois — The Spirit of the Laws — appeared in 1748, 59 years after the Two Treatises (1748 − 1689 = 59), and its famous answer was the separation of powers: the legislative, executive and judicial functions must be held by different hands, checking and balancing one another, because liberty dies wherever law-making, enforcement and judgement pool in a single will. He read England as his working example and misread it generously, but the misread version proved more useful than the accurate one would have been: the Americans of 1787 built a machine out of his categories almost clause by clause. Between the two works sits Voltaire, the era’s loudest pamphleteer, whose crusade for toleration — sharpened by the judicial murder of the Protestant merchant Jean Calas in Toulouse in 1762 — turned religious persecution from a policy into a scandal.' },
  { kind: 'para', text: 'The kit’s radical edge came in the 1760s, in two books two years apart. Rousseau’s Du contrat social (1762) moved sovereignty itself: it does not live in a king, nor even in a parliament of representatives, but in the people as a whole, and legitimate law must express the general will — the common interest of the community, to which even majorities answer. Fourteen years after Montesquieu (1762 − 1748 = 14), Rousseau supplied what Locke had not: a theory of who the sovereign is, not merely what a sovereign may not do. Beccaria’s Dei delitti e delle pene — On Crimes and Punishments — followed in 1764 (1764 − 1762 = 2) and pointed the same logic at the gallows and the torture chamber: punishment is justified by deterrence and proportion, not by revenge; torture tortures the innocent with the guilty; the death penalty is a war of the nation against one citizen. Its readers included the reforming chancellories of Milan and Tuscany — and, soon after, the drafters of American bills of rights.' },
  { kind: 'para', text: 'The kit closed with two works that look sideways at politics and down at the self. Adam Smith’s An Inquiry into the Nature and Causes of the Wealth of Nations appeared in 1776 — the Declaration’s year, 12 years after Beccaria (1776 − 1764 = 12) — and argued that a market of self-interested exchanges self-organises into order: prices, specialisation and competition coordinate millions of strangers better than any official plan. Whatever the revolutionaries were declaring, the bookstalls were declaring the same year that commerce, too, ran on laws no monarch had to write. And in 1784, eight years later still (1784 − 1776 = 8), Immanuel Kant answered the question a Berlin magazine had posed to its readers — What is Enlightenment? — with a slogan that became the age’s motto: Sapere aude, dare to know; have the courage to use your own understanding. The kit was now complete: rights, architecture, sovereignty, mercy, market and permission to think.' },
  { kind: 'callout', tone: 'definition', title: 'The general will', text: 'Rousseau’s claim in the Social Contract of 1762 that sovereignty lives in the people as a body and that legitimate law expresses the general will — the common interest, not the sum of private wants. It supplied the era’s most radical standard: any government that fails the general will has already dissolved its own authority.' },
  { kind: 'callout', tone: 'historical', title: '1776, a double publication year', text: 'The Wealth of Nations and the Declaration of Independence share 1776, and the sharing is not coincidence but climate: the same print network carried both, the same merchants and planters read both, and the same argument — that old arrangements must justify themselves before the tribunal of reason — runs through the market book and the rights document alike.' },
  { kind: 'figure', caption: 'The idea-to-document map: natural rights to the Declaration of 1776 and the Rights of Man of 1789; the separation of powers to Philadelphia in 1787; the general will to Poland’s constitution of 3 May 1791 and Haiti’s of 1801 and 1805; toleration to the First Amendment of 15 December 1791.', svg: wh6AF3() },
]

/* --- 3. the Encyclopédie and the machine of print --- */
const printBlocks: Block[] = [
  { kind: 'heading', text: 'The Encyclopédie and the machine of print' },
  { kind: 'para', text: 'If the kit of ideas was the cargo, the Encyclopédie was the fleet. The project — edited by Denis Diderot with Jean le Rond d’Alembert as co-editor until 1758 — set out to map every art, trade, science and superstition of the age into one ordered work, and it grew into the eighteenth century’s most consequential publishing venture: 17 text volumes issued between 1751 and 1765, then 11 volumes of plates completed by 1772 — 17 + 11 = 28 in all, a run of 21 years from first volume to last (1772 − 1751 = 21). The plates are the part modern readers underestimate: diagrams of printing presses, looms, mine works, glassworks and anatomical theatres, an engineering museum in engraved form, treating the labour of craftsmen as knowledge worth an archbishop’s shelf. The text did the same for concepts — abbés and artisans, kings and tools, filed as entries that could be cross-referenced, compared and criticised.' },
  { kind: 'para', text: 'The machine’s economics were as novel as its contents. The Encyclopédie was sold by subscription — buyers paid as the volumes appeared, which financed the printing as it ran — and the market it found was remarkable: about 25,000 sets by 1789, 38 years after volume one (1789 − 1751 = 38), a print run that put one set into a fair slice of the literate households of western Europe and far beyond Paris. The crown banned it — the licence was revoked in 1752, privileges were withdrawn again in 1759, and the book landed on Rome’s index — and the bans failed twice over. First, demand rose: a forbidden encyclopedia was the best-advised purchase in France. Second, protection worked: Diderot’s subscribers included the well-connected, work continued under borrowed imprints, and enough officials decided the tax money was better collected than the argument suppressed. Censorship in the eighteenth century was a leaky dam, and this was the leak that mattered.' },
  { kind: 'para', text: 'Around the volumes ran the relay stations. Salons — hosted in Paris most famously by women such as Marie Thérèse Geoffrin, whose dinner table could place a philosophe beside a financier beside a foreign visitor — selected, rehearsed and spread the arguments; Voltaire and Rousseau were read aloud there before they were quoted anywhere else. Coffeehouses did the same work louder in London and the colonial ports, where a penny admitted a man to the newspapers and the arguments about them. Reading clubs and subscription libraries pooled money for sets no member could have afforded alone, and the correspondence networks — d’Alembert answering Berlin, Diderot answering St Petersburg — stitched the rooms together. This is the print culture that let one argument reach three continents: a page debated in a Paris salon could be quoted in a Philadelphia coffeehouse within the shipping season, and reprinted in a Calcutta press within the decade. The revolution that arrives in 6.2 will be argued in exactly these rooms.' },
  { kind: 'callout', tone: 'insight', title: 'Why the bans failed', text: 'The Encyclopédie’s suppression is the era’s best lesson in the limits of censorship once print becomes an industry: subscriptions had been collected, the elite itself was the customer base, enforcement depended on officials who shared the reading habits, and every raid advertised the goods. By 1789 the arguments were on the market — about 25,000 sets — and markets, once supplied, are hard to un-supply.' },
  { kind: 'callout', tone: 'historical', title: 'The salon as relay station', text: 'The salon looks like etiquette and worked like infrastructure. Hostesses curated the guest list, scheduled the readings, banked reputations and fed the correspondence network; the room turned a manuscript into a talking point and a talking point into a demand for the printed edition. Salons were also among the few public rooms of the age run by women — a fact the exclusions panel below will pick up.' },
  { kind: 'figure', caption: 'The Encyclopédie ledger: 17 text volumes plus 11 plates make 28, one block per volume, 1751 to 1772; beside it the sales bar — about 25,000 sets sold by 1789, 38 years after volume one, subscriptions paying as the volumes appeared.', svg: wh6AF4() },
]

/* --- 4. the gaps the Enlightenment ran --- */
const gapsBlocks: Block[] = [
  { kind: 'heading', text: 'The gaps the Enlightenment ran' },
  { kind: 'para', text: 'The kit came with an instruction manual written in 1784. Kant’s answer to the question What is Enlightenment? defined the movement as humanity’s emergence from self-incurred immaturity, and its motto — Sapere aude, dare to know — put the burden on the reader: have the courage to use your own understanding. But Kant, careful Prussian professor that he was, drew a line between the public use of reason, which he welcomed, and the private duties of one’s post, which he told readers to obey — an obedience the coming revolutions were about to refuse. Eight years after Kant (1792 − 1784 = 8), Mary Wollstonecraft published A Vindication of the Rights of Woman (1792), and pointed the exact same kit — rights, reason, consent, the courage to think — at the half of humanity the age’s own declarations had quietly skipped: if men demand liberty only because they are men, on what ground do they refuse it to women? The Vindication is the Enlightenment auditing itself, and the audit found the books unbalanced.' },
  { kind: 'para', text: 'The audit’s findings were structural. The rights of man that 1789 would declare were written, read and applied by a narrow public: property-owning men, most of them white, most of them European. Enslaved people — hundreds of thousands of them working the very sugar islands whose profits had financed the print — were named in the era’s ledgers as property, not as bearers of natural rights; women were schooled for obedience and barred from the salons’ authority as well as the parliaments’; the colonised lived under empire without the consent that Locke made the test of legitimacy. None of these exclusions was an oversight nobody noticed. They were argued over in the republic of letters itself, which is the honest way to teach this lesson: the same kit that armed the revolutionaries armed their critics first.' },
  { kind: 'para', text: 'The anti-colonial register is the clearest case. The Histoire des deux Indes — the great atlas of European empire published by the abbé Raynal from 1770, with Diderot among the hands that wrote its fiercest pages — condemned the colonial enterprise in the Enlightenment’s own vocabulary: conquest without consent, plantations built on slavery, a trade in human beings that made European sugar a moral indictment. Diderot, the Encyclopédie’s own editor, wrote against empire while selling it knowledge; the machine of print carried the criticism in the same volumes as the plates of the sugar press. And the first abolitionist uses of the rights kit came from within the Quaker communities on both sides of the Atlantic: from 1758, Philadelphia and London yearly meetings began disciplining members who bought or held enslaved people, on the ground that every human being carries the same light — a theological phrasing of the same premise Locke had made legal. The wave that 6.3 will trace — Somersett, the Zong, the abolition societies — starts here, in the kit’s first re-aiming.' },
  { kind: 'para', text: 'Keep the ledger of gaps open as you read 6.2, because the revolutions themselves run on the tension. When the Declaration of Independence reads that all men are created equal, the authors mean a class of men narrower than the sentence sounds, and the history of the next eighty years — abolition, woman’s rights, decolonisation — is largely the history of excluded readers taking the sentence more seriously than its authors did. That is not a reason to dismiss the kit; it is the kit’s second life. Ideas that claim universality become tools for everyone who reads them, and the eighteenth century left a great many readers holding the tool.' },
  { kind: 'callout', tone: 'warn', title: 'Read “man” narrowly and you misread the century', text: 'A common exam error is to quote the rights of man as if 1789 meant 1789 for everyone. It did not: the declarations’ own framers restricted political rights to propertied men, the colonies’ slavery continued, and Olympe de Gouges would answer the Rights of Man with a Declaration of the Rights of Woman in 1791 and lose her head for it. Treat the exclusions as data about who held power — not as a footnote of regret.' },
  { kind: 'callout', tone: 'insight', title: 'The kit arms its critics', text: 'Every gap in the Enlightenment produced an author: the Quakers from 1758 turned the rights premise against the slave trade, Diderot and Raynal’s Histoire des deux Indes turned it against empire, Wollstonecraft in 1792 turned it against the subjection of women. This is the pattern to carry forward: a universal idea in narrow hands is a fuse waiting to be relit by the excluded.' },
  { kind: 'figure', caption: 'The exclusions panel: the men born free of 26 August 1789 did not yet include enslaved people, women or the colonised — and the same kit answered from within: the Quakers from 1758, Wollstonecraft’s Vindication in 1792, Diderot’s anti-colonial register in the Histoire des deux Indes.', svg: wh6AF5() },
]

/* --- 5. the fuse --- */
const fuseBlocks: Block[] = [
  { kind: 'heading', text: 'The fuse: from ideas to documents' },
  { kind: 'para', text: 'Ideas became revolutions only after they became documents, so the fuse’s first length is paper. Natural rights — Locke’s, 87 years in transit (1776 − 1689 = 87) — surface in the Declaration of Independence on 4 July 1776 as self-evident truths about life, liberty and the pursuit of happiness, and again, harder-edged, in the Declaration of the Rights of Man and of the Citizen, adopted on 26 August 1789 in 17 articles. These are not echoes by accident: Jefferson drafted in a print world soaked in Locke, and Lafayette, who had fought at Yorktown and corresponded with Jefferson, carried the same vocabulary back to Versailles. The kit of ideas had always claimed to describe how legitimacy works; the declarations are the moment the claim was signed, printed and aimed at actual thrones.' },
  { kind: 'para', text: 'The other ideas landed on the same parchment. The separation of powers became the architecture of the Philadelphia Convention of 1787, which wrote Montesquieu’s categories into a constitution that has run for more than two centuries. The general will became the standard by which the people themselves could be sovereign: Poland’s constitution of 3 May 1791 — the boldest written settlement in Europe that year — and Haiti’s constitutions of 1801 under Toussaint Louverture and 1805 under Dessalines applied it to communities the philosophes had mostly discussed rather than represented, with Haiti’s 1805 document written by a state of formerly enslaved citizens. Toleration became law in the First Amendment, ratified on 15 December 1791 as part of the Bill of Rights — 10 of the 12 proposed amendments approved, four years after Philadelphia (1791 − 1787 = 4) — where Congress was barred from establishing religion or stopping its free exercise. Kit to statute: that is the fuse’s second length.' },
  { kind: 'para', text: 'But documents do not detonate, and the honest way to teach the fuse is as a diagram, not a slogan. Ideas are the charge — they make the claim that the old order is unjust and give its critics a vocabulary. Taxes are the powder — the Stamp Act rows of 1765 and the French deficit rows of the 1780s gave millions of ordinary households a ledger grievance they could feel weekly. Crisis is the spark — war debt, bread prices, a bankrupt treasury, a palace miscalculation. The fuse law reads ideas × taxes × crisis = revolution: multiply, don’t add. Ideas without taxes produced the salons’ conversation and little statute; taxes without ideas had produced centuries of revolt that asked for a better king; crisis without either produced bread riots that burned out locally. What was new in the 1770s and 1780s was the multiplication — a principled claim about rights, a tax row that touched everyone, and a fiscal collapse, arriving together, wired by print.' },
  { kind: 'para', text: 'The tax rows and the deficit rows are not this lesson’s cargo: they arrive in 6.2, where the American arc runs from the Stamp Act of 1765 through the Declaration of 1776 to Yorktown and the treaty of 1783, and the French arc runs from the Estates-General of May 1789 through the Bastille into the Terror. What 6.1 banks for that lesson is the wiring: which idea went into which document, which rooms relayed the argument, and which people the documents did not yet name — because 6.3’s story, Haiti above all, is the excluded taking the documents at their word. Read the fuse diagram one more time before you move on: the ideas box is this lesson; the taxes and crisis boxes are 6.2; the output, from Philadelphia to Cap-François, is the rest of the chapter.' },
  { kind: 'example', title: 'Working the fuse law backwards from 14 July 1789', steps: [
    'Sol. Take the Bastille as the output and reconstruct the three inputs the fuse law requires.',
    'Now, the crisis: the French treasury was insolvent after the war spending of the 1780s, bread prices were brutal in the spring and summer of 1789, and the court had just signalled it would overrule the Estates — the spark was live.',
    'Then, the taxes: the fiscal rows that landed on commoners while nobles and clergy sheltered were the standing grievance that made the Estates-General’s arithmetic a street argument; the powder was dry.',
    'So, the ideas: the Rights of Man would be adopted on 26 August 1789 in 17 articles — six weeks after the Bastille — but the vocabulary was already in the rooms: rights, consent, sovereignty of the people, the courage to use one’s own understanding, sold in the Encyclopédie’s 28 volumes and argued in every salon and coffeehouse the relay network could reach.',
    'Hence the reconstruction: crisis supplied the spark, taxes the powder, ideas the charge and the words — the fuse law satisfied on every input, which is why 1789 is a revolution and 1775’s tax riots were only its rehearsal.',
  ] },
  { kind: 'callout', tone: 'definition', title: 'The fuse law', text: 'Ideas × taxes × crisis = revolution: the wiring diagram this lesson hands to 6.2. Ideas are the charge — a principled claim that the order is unjust; taxes are the powder — a grievance every household can feel; crisis is the spark — a fiscal or political collapse. Any single input alone burns out; multiplied, they detonate.' },
  { kind: 'callout', tone: 'exam', title: 'Where this is examined — and the hand-off forward', text: 'AP Unit 5 topic 5.1 asks you to pair each thinker with the revolution that carried the idea: Locke and Jefferson, Montesquieu and the Philadelphia drafters, Rousseau and the Rights of Man, Beccaria and the reform codes, the Encyclopédie’s print culture behind all of it. NCERT class IX expects the same pairings in its French Revolution chapter; UPSC GS-I asks them comparatively. 6.2 runs the two arcs — America 1765 to 1783, France 1789 to 1799 — with the tax and deficit rows this lesson deliberately left unwired.' },
  { kind: 'figure', caption: 'The fuse diagram: ideas, taxes and crisis feed the revolution node — dated 1776 and 1789 — under the law ideas × taxes × crisis = revolution; the tax rows and deficit rows that complete the circuit arrive in 6.2, and the excluded who relight the fuse arrive in 6.3.', svg: wh6AF6() },
]

/* --- 6. terms --- */
const termsBlocks: Block[] = [
  { kind: 'terms', items: [
    { term: 'the republic of letters', def: 'The self-declaring commonwealth of eighteenth-century writers and readers who traded correspondence, reviews and books across borders in the vernacular — bound by politeness, citation and print rather than by any state or church; the Enlightenment’s shipping system.' },
    { term: 'natural rights', def: 'Locke’s claim in the Two Treatises of 1689 that people hold rights to life, liberty and property before and against any government, so legitimate government rests on consent and may be replaced when it breaks the trust.' },
    { term: 'the separation of powers', def: 'Montesquieu’s doctrine of 1748 that legislative, executive and judicial power must be held by different hands so each checks the others — the architecture the Philadelphia Convention of 1787 wrote into a constitution.' },
    { term: 'the general will', def: 'Rousseau’s claim of 1762 that sovereignty lives in the people as a body and legitimate law expresses the common interest — the standard by which any government that fails the people has already dissolved its own authority.' },
    { term: 'Sapere aude', def: 'Kant’s motto of 1784 — dare to know, have the courage to use your own understanding — his one-line definition of Enlightenment as emergence from self-incurred immaturity.' },
    { term: 'the Encyclopédie', def: 'Diderot and d’Alembert’s project: 17 text volumes between 1751 and 1765 plus 11 plates by 1772 — 17 + 11 = 28 — mapping the arts, trades and sciences, and selling about 25,000 sets by 1789 despite the bans.' },
    { term: 'salon', def: 'The hosted drawing-room conversation — in Paris most famously under women such as Madame Geoffrin — that curated guests, rehearsed manuscripts and relayed arguments between the presses and the public; one of the relay stations of the republic of letters.' },
    { term: 'toleration', def: 'The case, pressed hardest by Voltaire after the Calas affair of 1762, that the state has no business persecuting conscience — settled into law by documents such as the First Amendment of 15 December 1791.' },
    { term: 'the reading public', def: 'The expanded eighteenth-century audience for print — literate townsmen and women, professionals, artisans, club members — whose penny coffeehouses, reading clubs and circulating libraries made argument a market.' },
    { term: 'subscription publishing', def: 'Financing a work by collecting buyers’ payments as the volumes appear — the Encyclopédie’s model, which made censorship leaky because the elite itself had already paid for the book it was banning.' },
    { term: 'the fuse law', def: 'Ideas × taxes × crisis = revolution: the wiring diagram by which this chapter connects the kit of ideas to 6.2’s tax rows, deficits and collapses — multiplied inputs, not added ones.' },
  ] },
]

/* --- 7. formula cards --- */
const formulaBlocks: Block[] = [
  { kind: 'formula', name: 'The hand-off span', latex: '1789 - 1492 = 297', note: 'Columbus’s landfall to the Bastille — the Atlantic world grew for 297 years before its ideas demanded constitutions, and the books cluster in the span’s last third' },
  { kind: 'formula', name: 'The gaps-between ladder', latex: '1748 - 1689 = 59,\\;\\; 1762 - 1748 = 14,\\;\\; 1764 - 1762 = 2,\\;\\; 1776 - 1764 = 12,\\;\\; 1784 - 1776 = 8,\\;\\; 1792 - 1784 = 8', note: 'six gaps between the eight books, and they sum to the century’s span: 59 + 14 + 2 + 12 + 8 + 8 = 103 years, 1689 to 1792' },
  { kind: 'formula', name: 'Locke to the Declaration', latex: '1776 - 1689 = 87', note: 'natural rights needed 87 years to travel from the Two Treatises to the self-evident truths of 4 July 1776 — and 13 more to the Rights of Man (1789 − 1776 = 13)' },
  { kind: 'formula', name: 'The Encyclopédie ledger', latex: '17 + 11 = 28,\\;\\; \\text{about } 25{,}000 \\text{ sets by } 1789', note: '17 text volumes 1751 to 1765 plus 11 plates by 1772 — print as industry, financed by subscription and banned in vain' },
  { kind: 'formula', name: 'The Encyclopédie span', latex: '1772 - 1751 = 21,\\;\\; 1789 - 1751 = 38', note: '21 years from first volume to last plate; 38 years from volume one to the revolution that would quote it' },
  { kind: 'formula', name: 'The fuse law', latex: '\\text{ideas} \\times \\text{taxes} \\times \\text{crisis} = \\text{revolution}', note: 'the wiring diagram 6.1 hands to 6.2: the charge, the powder and the spark must multiply — 6.2 supplies the tax rows and the deficit rows' },
]

/* --- 8. quiz --- */
const quizBlocks: Block[] = [
  { kind: 'quiz', title: 'Self-check quiz', items: [
    { q: 'People hold rights to life, liberty and property before any government exists; legitimate government is their trustee, and a trustee that breaks the trust may be replaced. The Two Treatises of 1689 that argued this were written by …', options: [
      'Hobbes, whose Leviathan had made the sovereign nearly unjudgeable',
      'Locke, whose natural rights made government conditional on consent',
      'Rousseau, whose general will placed sovereignty in the people as a whole',
      'Beccaria, whose 1764 pamphlet attacked torture and the death penalty',
    ], answer: 1, explain: 'Locke’s Two Treatises of 1689 supply the kit’s floor plan — natural rights, government by consent, the right of replacement — and 87 years later (1776 − 1689 = 87) the Declaration echoed them. Hobbes argued the opposite direction, Rousseau wrote in 1762, and Beccaria in 1764 addressed crimes, not rights.' },
    { q: 'Liberty survives only where the legislative, executive and judicial functions are held by different hands, each checking the others. The 1748 work that made the separation of powers the century’s architectural doctrine was …', options: [
      'Voltaire’s crusade for toleration after the Calas affair',
      'Smith’s Wealth of Nations, which self-ordered the market in 1776',
      'Montesquieu’s The Spirit of the Laws, which separated the powers',
      'the Encyclopédie, whose 28 volumes mapped the arts and sciences',
    ], answer: 2, explain: 'The separation of powers is Montesquieu’s, from The Spirit of the Laws of 1748 — 59 years after Locke (1748 − 1689 = 59) — and the Philadelphia Convention of 1787 built on it almost clause by clause. Voltaire’s crusade was toleration, Smith’s book came in 1776, and the Encyclopédie was a reference work, not a constitutional doctrine.' },
    { q: 'Sovereignty lives in the people as a whole, and legitimate law must express the general will — the common interest to which even majorities answer. The Social Contract of 1762 argued this, and its author is …', options: [
      'Rousseau, whose general will made the people the sovereign',
      'Locke, whose rights made government a conditional trustee',
      'Montesquieu, whose powers were to be held by different hands',
      'Kant, whose 1784 essay demanded the courage to use one’s own understanding',
    ], answer: 0, explain: 'Rousseau’s Social Contract of 1762 — 14 years after Montesquieu (1762 − 1748 = 14) — moved sovereignty into the people and made the general will the test of legitimate law. Locke defined what government may not do; Montesquieu designed its architecture; Kant’s 1784 essay defined the attitude, not the sovereign.' },
    { q: 'Seventeen text volumes between 1751 and 1765, eleven plates by 1772, about 25,000 sets sold by 1789, and bans that only advertised the goods. The project described is …', options: [
      'Leipzig’s book fair catalogue, the trade’s annual tally',
      'a salon’s guest list, circulating in manuscript among hostesses',
      'Smith’s Wealth of Nations, the market’s self-ordering account',
      'the Encyclopédie, Diderot and d’Alembert’s 28-volume project',
    ], answer: 3, explain: 'The Encyclopédie is the ledger’s owner: 17 text volumes plus 11 plates equals 28, the run taking 21 years (1772 − 1751 = 21), about 25,000 sets by 1789 (1789 − 1751 = 38), subscriptions financing the work while the bans failed. The fair catalogue, the guest list and Smith’s 1776 treatise are none of them the banned encyclopedia.' },
    { q: '“Sapere aude — dare to know: have the courage to use your own understanding.” The 1784 essay that gave the Enlightenment its motto was the answer to What is Enlightenment? by …', options: [
      'Wollstonecraft, whose Vindication followed in 1792',
      'Beccaria, whose Crimes and Punishments had come in 1764',
      'Kant, whose 1784 reply coined Sapere aude — dare to know',
      'd’Alembert, author of the Encyclopédie’s preliminary discourse',
    ], answer: 2, explain: 'Kant’s 1784 answer — Sapere aude — defined Enlightenment as emergence from self-incurred immaturity, eight years after Smith (1784 − 1776 = 8); Wollstonecraft’s Vindication of 1792 came eight years after Kant and aimed the kit at its exclusions. Beccaria wrote on crimes in 1764; d’Alembert’s discourse introduced the Encyclopédie in 1751.' },
  ] },
]

/* --- 9. exercises (LAST block) --- */
const exerciseBlocks: Block[] = [
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Count the Encyclopédie’s volumes: how many text volumes, how many plates, and how many in all? State the addition and the completion year.', solution: [
        'Sol. Two counts and one addition close the ledger.',
        'Now, the text volumes: 17 of them, issued between 1751 and 1765.',
        'Then, the plates: 11 further volumes, completed by 1772 — diagrams of presses, looms, mine works and glassworks.',
        'So, the addition: 17 + 11 = 28 volumes in all, and the 28-volume stack bar shows it block by block — one block per volume, the text teal, the plates amber.',
        'Hence the ledger: 28 volumes, the last of them by 1772, so 1772 − 1751 = 21 years from volume one to the last plate.',
      ], answer: '17 text volumes + 11 plates = 28 volumes, completed by 1772 (1772 − 1751 = 21 years)', figures: [
        { caption: 'The 28-volume stack bar: 17 text volumes then 11 plates, one block per volume, from 1751 through 1765 to 1772 — 17 + 11 = 28.', svg: wh6AS1() },
      ] },
      { q: 'Recompute the hand-off span: the landfall in October 1492 and the fall of the Bastille on 14 July 1789. Give the subtraction and the span in years.', solution: [
        'Sol. One subtraction between two pinned dates.',
        'Now, the anchors: the landfall in 1492 and the Bastille in 1789.',
        'Then, the subtraction: 1789 − 1492 = 297 — the Atlantic world ran for 297 years before this lesson’s ideas demanded constitutions.',
        'So, the reading: the great books cluster in the last third of the span; Locke in 1689 lands at year 197 of the 297.',
        'Hence the span: 297 years, the hand-off ch.5 promised, cashed in.',
      ], answer: '1789 − 1492 = 297 years from the landfall to the Bastille' },
      { q: 'Kant answered What is Enlightenment? in 1784; Wollstonecraft published A Vindication of the Rights of Woman in 1792. How many years separate the motto from the audit of the kit?', solution: [
        'Sol. One subtraction, one meaning.',
        'Now, the dates: Kant in 1784, Wollstonecraft in 1792.',
        'Then, the gap: 1792 − 1784 = 8 years.',
        'So, the meaning: in those 8 years the kit was turned on its own exclusions — the same rights vocabulary pointed at the half of humanity the declarations skipped.',
        'Hence the count: 8 years from Sapere aude to the Vindication.',
      ], answer: '1792 − 1784 = 8 years from Kant’s motto to Wollstonecraft’s Vindication' },
    ] },
    { level: 'L2', questions: [
      { q: 'Build the gaps-between ladder: for each pair of books in the century-of-ideas timeline give the gap in years — Locke to Montesquieu, Montesquieu to Rousseau, Rousseau to Beccaria, Beccaria to Smith, Smith to Kant, Kant to Wollstonecraft — and check that the gaps sum to the whole span.', solution: [
        'Sol. Six subtractions down the timeline, then the sum.',
        'Now, the pairs: 1748 − 1689 = 59; 1762 − 1748 = 14; 1764 − 1762 = 2; 1776 − 1764 = 12; 1784 − 1776 = 8; 1792 − 1784 = 8.',
        'Then, the check: 59 + 14 + 2 + 12 + 8 + 8 = 103, and 1792 − 1689 = 103 — the six gaps reconstruct the whole span.',
        'So, the scale reading: drawn to a common scale the 59-year bar dominates the ladder, and the gaps-between ladder keeps every bar honest.',
        'Hence the ladder: 59, 14, 2, 12, 8, 8 — six gaps summing to 103 years, order preserved, scale true.',
      ], answer: '59, 14, 2, 12, 8, 8 — six gaps summing to 103 (1792 − 1689 = 103)', figures: [
        { caption: 'The gaps-between ladder to a common scale: 59, 14, 2, 12, 8 and 8 years between the eight books — the six gaps sum to the 103-year span from 1689 to 1792.', svg: wh6AS2() },
      ] },
      { q: 'Price the transit of natural rights: Locke’s Two Treatises appeared in 1689 and the Declaration of Independence on 4 July 1776. Give the subtraction and the number of years.', solution: [
        'Sol. Two dates, one subtraction.',
        'Now, the dates: 1689 for the Two Treatises, 1776 for the Declaration.',
        'Then, the subtraction: 1776 − 1689 = 87 — 87 years from rights theorised to rights declared.',
        'So, the reading: the drafting committee worked in a print world soaked in Locke; the claim was never novel, only newly signed.',
        'Hence the price: 87 years of transit, natural rights from Treatise to parchment.',
      ], answer: '1776 − 1689 = 87 years from Locke’s Two Treatises to the Declaration' },
      { q: 'How long did the Encyclopédie take to complete — first volume to last plate — and how many years stood between volume one and the revolution year?', solution: [
        'Sol. Two spans from the print ledger.',
        'Now, the completion span: volume one in 1751, the last of the 11 plate volumes by 1772, so 1772 − 1751 = 21 years to complete the 28.',
        'Then, the revolution span: the Bastille falls in 1789, so 1789 − 1751 = 38 years from volume one to the revolution.',
        'So, the reading: 21 years of printing and selling, then 17 more years (1789 − 1772 = 17) of the set working in every serious library.',
        'Hence the two spans: 21 years to finish, 38 years to the revolution.',
      ], answer: '21 years to complete (1772 − 1751); 38 years from volume one to 1789 (1789 − 1751)' },
    ] },
    { level: 'L3', questions: [
      { q: 'Price the Encyclopédie’s market: about how many sets were sold by 1789, what scale does the sales bar use, and why did subscription economics make the bans unenforceable?', solution: [
        'Sol. Read the sales bar, then argue the mechanism.',
        'Now, the number: about 25,000 sets sold by 1789, and the 25,000-sets bar rules the run from zero to 25,000 in steps of 5,000 — the whole run fills the bar.',
        'Then, the span: 1789 − 1751 = 38 years of subscriptions paying as the volumes appeared.',
        'So, the mechanism: buyers had paid before the censors objected; subscribers included the elite that ran the censorship; and each raid advertised the forbidden goods.',
        'Hence the pricing: roughly 25,000 sets by 1789 — a market too supplied, too respectable and too distributed to un-supply.',
      ], answer: 'about 25,000 sets by 1789 over a 38-year run (1789 − 1751 = 38); subscription economics made the bans unenforceable', figures: [
        { caption: 'The 25,000-sets bar: the whole print run ruled from zero to 25,000 in steps of 5,000 — about 25,000 sets by 1789, 38 years after volume one.', svg: wh6AS3() },
      ] },
      { q: 'Measure the kit’s rhythm in the 1760s: how many years separate Montesquieu’s Spirit of the Laws (1748) from Rousseau’s Social Contract (1762), and Rousseau from Beccaria (1764)?', solution: [
        'Sol. Two subtractions across the radical decade.',
        'Now, the first gap: 1762 − 1748 = 14 — Montesquieu’s architecture had 14 years to circulate before Rousseau moved sovereignty into the people.',
        'Then, the second gap: 1764 − 1762 = 2 — Beccaria pointed the same logic at torture and the gallows only two years after the Social Contract.',
        'So, the rhythm: the kit thickened from architecture to sovereignty to mercy across 14 years and then 2 — the print machine accelerating its own cargo.',
        'Hence the measures: 14 years, then 2.',
      ], answer: '1762 − 1748 = 14 years, then 1764 − 1762 = 2 years' },
      { q: 'The First Amendment was ratified on 15 December 1791 as part of the Bill of Rights. How many years after the Philadelphia Convention of 1787 did it arrive, and how many of the 12 proposed amendments made it into the ratified ten?', solution: [
        'Sol. One subtraction and one ratio from the fuse’s paper trail.',
        'Now, the gap: 1791 − 1787 = 4 years from the Convention to the ratified amendments.',
        'Then, the count: 10 of the 12 proposed amendments won ratification — the two that failed concerned apportionment and congressional pay.',
        'So, the reading: toleration entered law where Congress was barred from establishing religion and from stopping its free exercise.',
        'Hence the answer: 4 years after Philadelphia; 10 of 12 amendments ratified on 15 December 1791.',
      ], answer: '4 years after the 1787 Convention; 10 of 12 amendments ratified 15 December 1791' },
    ] },
    { level: 'L4', questions: [
      { q: 'Compute the gap from Beccaria’s Crimes and Punishments (1764) to Smith’s Wealth of Nations (1776), and explain why both books belong to one kit.', solution: [
        'Sol. One subtraction, then the kit argument.',
        'Now, the gap: 1776 − 1764 = 12 — twelve years from the pamphlet against torture to the treatise on the wealth of nations.',
        'Then, the shared premise: both books retire an older authority — Beccaria replaces revenge with deterrence and proportion; Smith replaces the official plan with prices, specialisation and competition.',
        'So, the year carries the pairing: while the Declaration declared rights, the bookstalls declared that commerce, too, runs on laws no monarch must write.',
        'Hence the reading: 12 years apart, one kit — mercy in the courts, self-order in the market, both aimed at arbitrary power.',
      ], answer: '1776 − 1764 = 12 years — one kit: deterrence against revenge, the market’s self-order against the official plan' },
      { q: 'Run the idea-to-document audit: for each of the four ideas — natural rights, separation of powers, general will, toleration — name the document that carried it and the year, following the map’s arrows.', solution: [
        'Sol. Four ideas, their documents, dates from the map.',
        'Now, natural rights: to the Declaration of Independence, 1776, and again to the Rights of Man of 26 August 1789 with its 17 articles.',
        'Then, separation of powers: to the Philadelphia Convention of 1787; and the general will: to Poland’s constitution of 3 May 1791 and Haiti’s constitutions of 1801 and 1805.',
        'So, toleration: to the First Amendment, ratified 15 December 1791 with 10 of 12 amendments approved.',
        'Hence the audit: every idea reached paper — 1776, 1789, 1787, 1791, 1801 and 1805 — the fuse’s first two lengths, idea to document to law.',
      ], answer: 'rights → the Declaration 1776 and the Rights of Man 1789; powers → Philadelphia 1787; general will → Poland 1791 and Haiti 1801 and 1805; toleration → the First Amendment 1791' },
    ] },
    { level: 'L5', questions: [
      { q: 'Plan the print machine: using the Encyclopédie’s numbers — 17 text volumes, 11 plates, about 25,000 sets by 1789 — explain why the project survived the bans, and name the relay stations that carried its arguments.', solution: [
        'Sol. Build the machine from its ledger, then route the cargo.',
        'Now, the scale: 17 + 11 = 28 volumes across a 21-year run (1772 − 1751 = 21), financed by subscription, reaching about 25,000 sets by 1789 — 38 years after volume one (1789 − 1751 = 38).',
        'Then, the survival mechanism: buyers paid as the volumes appeared, so the censors moved against a market already supplied; subscribers included the well-connected; and every raid advertised the goods.',
        'So, the relay stations: salons rehearsed and spread the arguments, coffeehouses debated them, reading clubs pooled subscriptions, and the correspondence network stitched the rooms into one conversation across three continents.',
        'Hence the plan: a 28-volume set, a 25,000-set market and a relay network of salons and coffeehouses — print as infrastructure, bans as advertising.',
      ], answer: '17 + 11 = 28 volumes over 21 years (1772 − 1751); about 25,000 sets by 1789 (1789 − 1751 = 38); subscriptions plus salons, coffeehouses and clubs made the bans unenforceable' },
      { q: 'Argue the kit’s second life: using the Quakers from 1758, the Histoire des deux Indes and Wollstonecraft’s Vindication of 1792, defend the claim that the Enlightenment armed its own critics.', solution: [
        'Sol. Three counter-voices, one premise, dated.',
        'Now, the first re-aiming: from 1758 the Quaker yearly meetings in Philadelphia and London disciplined members who bought or held enslaved people — the rights premise aimed at the slave trade first.',
        'Then, the anti-colonial register: the Histoire des deux Indes, with Diderot among its fiercest hands, condemned conquest without consent and plantations built on slavery, in the kit’s own vocabulary.',
        'So, the audit: Wollstonecraft in 1792 — 8 years after Kant’s 1784 motto — asked by what ground men who demand liberty refuse it to women.',
        'Hence the claim: a universal idea in narrow hands is a fuse waiting to be relit — 1758, 1770 and 1792 are the kit arming its critics against the slave trade, empire and the subjection of women.',
      ], answer: 'the Quakers from 1758; the Histoire des deux Indes against empire; Wollstonecraft in 1792, 8 years after Kant’s 1784 motto — one premise arming its own critics' },
    ] },
    { level: 'L6', questions: [
      { q: 'Write the lesson’s thesis in one paragraph using every pinned number: 1492, 1789, 297, 1689, 1748, 1751, 1762, 1764, 1776, 1784, 1792, 59, 14, 2, 12, 8, 87, 17, 11, 28, 21, 38, 25,000.', solution: [
        'Sol. Assemble the thesis in the lesson’s order: the span, the books, the print machine, the fuse.',
        'Now, the span: the Atlantic world ran 297 years from the 1492 landfall to 1789 (1789 − 1492 = 297), and the books cluster in its last third — Locke 1689, Montesquieu 1748 (59 years after Locke), the Encyclopédie 1751, Rousseau 1762 (14 after Montesquieu), Beccaria 1764 (2 after Rousseau), Smith 1776 (12 after Beccaria), Kant 1784 (8 after Smith), Wollstonecraft 1792 (8 after Kant).',
        'Then, the transit and the machine: natural rights needed 87 years from 1689 to the Declaration of 1776; the press printed 17 text volumes and 11 plates — 28 in all — across 21 years (1772 − 1751 = 21) and sold about 25,000 sets by 1789, 38 years after volume one (1789 − 1751 = 38).',
        'So, the fuse: the kit became documents — the Declaration of 1776, the Rights of Man of 26 August 1789 in 17 articles, Philadelphia 1787, Poland 1791, Haiti 1801 and 1805, the First Amendment 1791 — and 6.2 supplies the tax rows and deficit rows.',
        'Hence the thesis: ideas × taxes × crisis = revolution — a 297-year hand-off from silver to arguments, and from arguments to statutes.',
      ], answer: '1492 to 1789 = 297; 1689, 1748 (59), 1751, 1762 (14), 1764 (2), 1776 (12, 87 after Locke), 1784 (8), 1792 (8); 17 + 11 = 28 volumes, 21 years to complete, about 25,000 sets by 1789, 38 years after volume one' },
      { q: 'Apply the fuse law: ideas × taxes × crisis = revolution. Using the two arcs named in this lesson — the American tax rows after 1765 and the French deficit rows of the 1780s — argue why the same ideas that filled salons in 1751 produced constitutions in 1787 and 1791.', solution: [
        'Sol. Run the multiplication on both arcs, then answer with the fuse law’s logic.',
        'Now, the charge alone: in 1751 the Encyclopédie began selling the vocabulary — 28 volumes over 21 years — and for a generation it produced conversation in salons and coffeehouses, not statutes.',
        'Then, the powder and the spark: the American tax rows after 1765 gave the rights vocabulary a grievance every household could feel, and the results were the Declaration of 1776 and the Philadelphia Convention of 1787; the French deficit rows of the 1780s did the same work on the other shore, and the result was 1789.',
        'So, the completion: the same charge reached further paper — Poland’s 3 May 1791 constitution and the First Amendment of 15 December 1791, 10 of 12 amendments ratified — because ideas, taxes and crisis multiplied together in each arc.',
        'Hence the argument: 1751 sold the charge, the tax and deficit rows supplied the powder, the crises supplied the spark — and constitutions are what multiplication yields where conversation is all an idea alone can yield.',
      ], answer: 'ideas alone = salons (1751); ideas × taxes = the Declaration of 1776 and Philadelphia 1787; ideas × taxes × crisis = 1789, Poland 1791 and the First Amendment 1791 (10 of 12 ratified)' },
    ] },
  ] },
]

/* ==== END SECTIONS ==== */

export const lessonWh601: Lesson = {
  id: 'wh-enlightenment-and-its-ideas',
  number: '6.1',
  title: 'The Enlightenment and Its Ideas',
  concepts: [
    'the republic of letters',
    'Locke’s natural rights',
    'the separation of powers',
    'Rousseau’s general will',
    'the Encyclopédie',
    'Beccaria’s reforms',
    'the gaps and the exclusions',
    'the fuse into the revolutions',
  ],
  objectives: [
    'Recompute the hand-off and the century: 1789 − 1492 = 297, and the eight books in order — Locke 1689, Montesquieu 1748 (1748 − 1689 = 59), the Encyclopédie 1751, Rousseau 1762 (1762 − 1748 = 14), Beccaria 1764 (1764 − 1762 = 2), Smith 1776 (1776 − 1764 = 12), Kant 1784 (1784 − 1776 = 8), Wollstonecraft 1792 (1792 − 1784 = 8)',
    'Assemble the kit of ideas: Locke’s natural rights, Montesquieu’s separation of powers, Voltaire’s toleration, Rousseau’s general will, Beccaria’s reforms against torture, Smith’s self-ordering market — each with author, date and claim',
    'Price the machine of print: 17 + 11 = 28 volumes, 1772 − 1751 = 21 years, about 25,000 sets by 1789 (1789 − 1751 = 38), subscription economics and the salons and coffeehouses that beat the bans',
    'Map ideas to documents: rights to the Declaration (1776 − 1689 = 87) and the Rights of Man (17 articles, 26 Aug 1789), powers to Philadelphia 1787, sovereignty to Poland 3 May 1791 and Haiti 1801 and 1805, toleration to the First Amendment (15 Dec 1791, 10 of 12)',
    'Audit the gaps: Kant’s Sapere aude (1784), Wollstonecraft’s Vindication (1792), the Quakers from 1758, Diderot’s anti-colonial register — who the men born free of 1789 did not yet include',
    'Wire the fuse law: ideas × taxes × crisis = revolution — the charge, the powder and the spark, with the tax rows and deficit rows left to 6.2',
  ],
  prerequisites: ['wh-first-global-silver-economy'],
  sources: ['wh-web-enlightenment', 'wh-ncert-canon', 'wh-survey-ground'],
  blocks: [
    ...openingBlocks,
    ...centuryBlocks,
    ...kitBlocks,
    ...printBlocks,
    ...gapsBlocks,
    ...fuseBlocks,
    ...termsBlocks,
    ...formulaBlocks,
    ...quizBlocks,
    ...exerciseBlocks,
  ],
}
