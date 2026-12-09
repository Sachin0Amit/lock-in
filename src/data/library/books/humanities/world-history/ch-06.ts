import type { Chapter, Lesson, Block } from '../../../types'

/**
 * World History — chapter 6 "The Atlantic Revolutions" — COMPLETE (3 of 3).
 *
 * OPENED by HSS RUN 10 (2026-12-08, the 16:35 IST fire): the reference
 * register banked (5 real books + the AP Unit 5 register + 15+ live-web
 * records, SOURCE_LOG hss-wh-web-ground-ch06), pin_check_wh6.py 118 pins
 * ALL GREEN before prose; a mid-run sandbox rollback destroyed the first
 * bank commit AND the wh601 landing — wh602 'America and France' landed
 * ORCHESTRATOR-SOLO (63/63, 6,507w, quiz [3,0,1,2,3]) and was pushed at the
 * moment of landing (0c0f387f).
 * CLOSED by HSS RUN 11 (2026-12-09, the 22:35 IST fire): the honest census
 * at open was 1 of 3 banked (wh601's prose survived no commit and no
 * dangling object — the fsck probe recorded in WORKLOG) — wh601 'The
 * Enlightenment and Its Ideas' RE-AUTHORED from the banked spec-wh601.md
 * (69/69, 8,222w, quiz [1,2,0,3,2]) and wh603 'The Abolition Wave and the
 * Echoes' authored from the banked spec-wh603.md (73/73, 8,615w, quiz
 * [0,1,3,0,1]); both pushed as seat milestones (ae66cf02, b498c306) before
 * this close; the close-shape assembly rode the library-wide DLD slate
 * palette directive (2284c81f) — the three warm-palette parts migrated to
 * the 11-color census at assembly, byte-honest per role.
 *
 * PROVENANCE: ground = the RUN 10 reference-scan-first pass (v9.2 amendment
 * 9): the real books (Bernard Bailyn, The Ideological Origins of the
 * American Revolutions; R.R. Palmer, The Age of the Democratic Revolution;
 * NCERT Themes in World History chs on the American and French revolutions;
 * CLR James, The Black Jacobins; Ada Ferrer's Haiti register), the AP World
 * Unit 5 'Revolutions' register (the chapter title's source) and 15+
 * live-web records — every URL in docs/project/SOURCE_LOG.md under the
 * hss-wh-web-ground-ch06 block. Every ARITHMETIC fact is brute-force pinned
 * in scripts/pin_check_wh6.py (118/118 ALL GREEN before prose) and re-pinned
 * by scripts/verify-wh-ch06.ts against THIS file. STUDY-NEVER-REPRODUCE
 * absolute: every roster, figure, quiz item and exercise below is OUR OWN.
 */
/* ================================================================== */
/* lesson 6.1 — from docs/research/wh-ch06-wip/part-wh601.ts            */
/* ================================================================== */
/* part-wh601 — seat 6.1 'The Enlightenment and Its Ideas' (HSS RUN 11, task 6.1)
 * Staged saves: helpers + figure functions first, then the body sections,
 * then quiz + exercises + the lesson export. The ch.5 hand-off is cashed in
 * at the open: landfall 1492 to the Bastille 1789 = 297 years. */

const c61 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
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

/* ================================================================== */
/* lesson 6.2 — from docs/research/wh-ch06-wip/part-wh602.ts            */
/* ================================================================== */
/* part-wh602 — seat 6.2 'America and France' (HSS RUN 10, task 10-2, orchestrator-solo
 * after three empty agent deaths — the RUN 9 wh504 precedent). Staged saves: helpers +
 * figures first, then the body sections, then quiz + exercises + the lesson export. */

const c62 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const f62 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const wh6BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const wh6BTxt = (x: number, y: number, s: string, size = 13, color = c62.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f62}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const wh6BLine = (x1: number, y1: number, x2: number, y2: number, color = c62.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const wh6BBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const wh6BRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.6): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const wh6BDot = (x: number, y: number, color = c62.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const wh6BPoly = (pts: string, fill: string, stroke: string, sw = 1.6, dash = ''): string =>
  `<polygon points="${pts}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const wh6BArrow = (x1: number, y1: number, x2: number, y2: number, color = c62.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}

/* wh6B figure functions                                               */

/* F1 — the twin-revolution timeline: 1765 to 1815, two lanes          */
const wh6BF1 = (): string => {
  const b: string[] = []
  const x0 = 100, span = 560, y1 = 1765, y2 = 1815
  const px = (yr: number): number => x0 + ((yr - y1) * span) / (y2 - y1)
  b.push(wh6BBox(160, 14, 420, 44, c62.panel, c62.ink))
  b.push(wh6BTxt(370, 42, 'The twin-revolution timeline, 1765 to 1815', 13.5, c62.ink))
  b.push(wh6BLine(80, 220, 680, 220, c62.ink, 2.5))
  const amEvents: Array<[number, string, number, string]> = [
    [1765, 'Stamp Act', 170, c62.tealInk],
    [1776, 'the Declaration', 100, c62.tealInk],
    [1783, 'the Treaty of Paris', 170, c62.tealInk],
    [1787, 'Philadelphia', 100, c62.tealInk],
  ]
  for (const [yr, name, ly, col] of amEvents) {
    b.push(wh6BLine(px(yr), 220, px(yr), 150, col, 1.4, '4 4'))
    b.push(wh6BDot(px(yr), 150, col, 6))
    b.push(wh6BTxt(px(yr), ly, name, 11.5, col))
  }
  b.push(wh6BTxt(90, 108, 'the American lane', 12.5, c62.tealInk, 'start', '700'))
  const frEvents: Array<[number, string, number, string]> = [
    [1789, 'the Bastille', 262, c62.amber],
    [1793, 'the Terror', 288, c62.orange],
    [1804, 'the Emperor crowned', 262, c62.orange],
    [1815, 'Waterloo', 288, c62.red],
  ]
  for (const [yr, name, ly, col] of frEvents) {
    b.push(wh6BLine(px(yr), 220, px(yr), ly - 12, col, 1.4, '4 4'))
    b.push(wh6BDot(px(yr), ly - 12 === 250 ? 250 : ly - 12, col, 6))
    b.push(wh6BTxt(px(yr), ly, name, 11.5, col))
  }
  b.push(wh6BTxt(640, 108, 'the French lane', 12.5, c62.amber, 'end', '700'))
  for (const yr of [1765, 1789, 1815]) b.push(wh6BTxt(px(yr), 240, String(yr), 12, c62.ink))
  b.push(wh6BTxt(px(1776), 240, '1776', 12, c62.ink))
  b.push(wh6BTxt(px(1804), 240, '1804', 12, c62.ink))
  b.push(wh6BBox(150, 320, 440, 40, c62.panel2, c62.orange))
  b.push(wh6BTxt(370, 346, 'thirteen years from one revolution to the next', 12, c62.orange))
  return wh6BSvg(740, 380, 'The twin-revolution timeline from 1765 to 1815: the American lane with the Stamp Act 1765, the Declaration 1776, the Treaty of Paris 1783 and Philadelphia 1787 above the axis; the French lane with the Bastille 1789, the Terror 1793, the Emperor crowned 1804 and Waterloo 1815 below it; thirteen years between the two revolutions', b)
}

/* F2 — the Philadelphia panel: 115 days, 55 delegates, 39 signed      */
const wh6BF2 = (): string => {
  const b: string[] = []
  b.push(wh6BBox(170, 14, 400, 44, c62.panel, c62.ink))
  b.push(wh6BTxt(370, 42, 'The Philadelphia panel: the invention in three counts', 13, c62.ink))
  const cols: Array<[number, string, string, string]> = [
    [130, '115', 'days in session', c62.tealInk],
    [370, '55', 'delegates', c62.amber],
    [610, '39', 'signed on Sept 17', c62.orange],
  ]
  for (const [cx, num, name, col] of cols) {
    b.push(wh6BBox(cx - 90, 80, 180, 130, c62.paper, col))
    b.push(wh6BTxt(cx, 145, num, 14.5, col, 'middle', '700'))
    b.push(wh6BTxt(cx, 175, name, 11.5, c62.ink))
  }
  b.push(wh6BLine(130, 235, 610, 235, c62.ink, 1.4))
  b.push(wh6BTxt(370, 258, 'May 25 to September 17, 1787 — one continuous summer', 12, c62.ink))
  b.push(wh6BTxt(370, 282, '39 of 55 signed: 70.9 percent', 12.5, c62.tealInk, 'middle', '700'))
  b.push(wh6BBox(150, 304, 440, 44, c62.panel2, c62.amber))
  b.push(wh6BTxt(370, 322, 'a constitution written in peace, ratified by convention, amendable by rule', 11.5, c62.amber))
  b.push(wh6BTxt(370, 340, 'the machine the French revolution never had time to build', 11.5, c62.amber))
  return wh6BSvg(740, 368, 'The Philadelphia panel: three counts of the constitutional convention of 1787 — 115 days in session from May 25 to September 17, 55 delegates, and 39 who signed, which is 70.9 percent', b)
}

/* F3 — the Bastille-to-Terror ledger: 1789 to 1794                    */
const wh6BF3 = (): string => {
  const b: string[] = []
  b.push(wh6BBox(150, 14, 440, 44, c62.panel, c62.ink))
  b.push(wh6BTxt(370, 42, 'The Bastille-to-Terror ledger, 1789 to 1794', 13.5, c62.ink))
  const steps: Array<[number, number, string, string]> = [
    [100, 110, 'July 14, 1789', 'the Bastille falls'],
    [240, 110, 'August 26, 1789', 'the Rights of Man'],
    [380, 110, 'September 1792', 'the republic declared'],
    [520, 110, 'January 1793', 'the king executed'],
    [520, 250, 'September 1793 to July 1794', 'the Terror: 325 days'],
  ]
  b.push(wh6BLine(100, 170, 520, 170, c62.ink, 2.5))
  for (const [sx, sy, d1, d2] of steps) {
    b.push(wh6BDot(sx, sy === 110 ? 170 : sy, c62.amber, 6))
    b.push(wh6BTxt(sx, sy - 14, d1, 11, c62.ink))
    b.push(wh6BTxt(sx, sy + 8, d2, 11, c62.tealInk))
  }
  b.push(wh6BLine(100, 170, 520, 170, c62.amber, 2))
  b.push(wh6BLine(520, 250, 520, 170, c62.red, 1.4))
  b.push(wh6BTxt(370, 214, 'Thermidor, July 27 to 28, 1794 — Robespierre falls', 11.5, c62.red))
  b.push(wh6BBox(110, 300, 520, 60, c62.panel2, c62.red))
  b.push(wh6BTxt(370, 322, 'the Terror\u2019s ledger: 16,594 death sentences, ~10,000 dead in prison', 12, c62.red))
  b.push(wh6BTxt(370, 344, '~300,000 arrested suspects — the revolution eating its own', 12, c62.red))
  return wh6BSvg(740, 380, 'The Bastille to Terror ledger: the Bastille falls July 14 1789, the Rights of Man August 26, the republic declared September 1792, the king executed January 1793, then the Terror of 325 days ending at Thermidor July 1794; its ledger carries 16,594 death sentences, about 10,000 prison dead and 300,000 arrested suspects', b)
}

/* F4 — the Russia retreat funnel: 1812                                */
const wh6BF4 = (): string => {
  const b: string[] = []
  b.push(wh6BBox(150, 14, 440, 44, c62.panel, c62.ink))
  b.push(wh6BTxt(370, 42, 'The Russia retreat funnel, 1812', 13.5, c62.ink))
  b.push(wh6BPoly('170,90 570,90 500,170 240,170', c62.panel2, c62.amber))
  b.push(wh6BTxt(370, 122, 'crossed the Neman, June 24: over 450,000 men', 12.5, c62.amber, 'middle', '700'))
  b.push(wh6BPoly('240,190 500,190 430,270 310,270', c62.paper, c62.orange))
  b.push(wh6BTxt(370, 224, 'Moscow, September 14: 82 days in', 12, c62.orange))
  b.push(wh6BTxt(370, 246, 'the retreat begins October 19: 35 days in Moscow', 11.5, c62.ink))
  b.push(wh6BPoly('310,290 430,290 395,360 345,360', c62.paper, c62.red))
  b.push(wh6BTxt(370, 330, '~112,000 back to the frontier', 12.5, c62.red, 'middle', '700'))
  b.push(wh6BTxt(370, 392, 'about 24.9 percent of the army that crossed came home', 12, c62.ink))
  b.push(wh6BBox(150, 410, 440, 40, c62.panel, c62.ink))
  b.push(wh6BTxt(370, 436, 'winter, hunger and the Cossacks finished what the battles started', 11.5, c62.ink))
  return wh6BSvg(740, 470, 'The Russia retreat funnel of 1812: over 450,000 men cross the Neman on June 24, Moscow is reached September 14 after 82 days, the retreat begins October 19 after 35 days in Moscow, and about 112,000 return to the frontier, roughly 24.9 percent', b)
}

/* F5 — the Dec-2-to-Dec-2 bar: coronation and Austerlitz              */
const wh6BF5 = (): string => {
  const b: string[] = []
  b.push(wh6BBox(150, 14, 440, 44, c62.panel, c62.ink))
  b.push(wh6BTxt(370, 42, 'The December 2 pair: crowned and victorious one year apart', 13, c62.ink))
  b.push(wh6BLine(120, 240, 640, 240, c62.ink, 2.5))
  b.push(wh6BDot(180, 240, c62.amber, 7))
  b.push(wh6BTxt(180, 214, 'Dec 2, 1804', 12, c62.amber))
  b.push(wh6BTxt(180, 196, 'crowned Emperor', 11.5, c62.ink))
  b.push(wh6BTxt(180, 268, 'Notre-Dame', 11, c62.ink))
  b.push(wh6BDot(560, 240, c62.orange, 7))
  b.push(wh6BTxt(560, 214, 'Dec 2, 1805', 12, c62.orange))
  b.push(wh6BTxt(560, 196, 'Austerlitz won', 11.5, c62.ink))
  b.push(wh6BTxt(560, 268, 'the masterpiece battle', 11, c62.ink))
  b.push(wh6BLine(180, 240, 560, 240, c62.amber, 2, '8 6'))
  b.push(wh6BTxt(370, 172, 'exactly 365 days: the anniversary he chose for the battle', 11.5, c62.tealInk))
  b.push(wh6BDot(420, 240, c62.red, 6))
  b.push(wh6BTxt(420, 268, 'Trafalgar, Oct 21, 1805', 11, c62.red))
  b.push(wh6BTxt(420, 288, 'the naval loss before the land win', 11, c62.red))
  b.push(wh6BBox(150, 330, 440, 56, c62.panel2, c62.orange))
  b.push(wh6BTxt(370, 352, 'emperor at 35, a 20-year-old spectator at the Bastille storming', 11.5, c62.orange))
  b.push(wh6BTxt(370, 372, 'the revolution\u2019s heir who re-crowned its gains as an empire', 11.5, c62.orange))
  return wh6BSvg(740, 406, 'The December 2 pair: Napoleon crowned Emperor at Notre-Dame on December 2, 1804, and his Austerlitz victory exactly 365 days later on December 2, 1805, with the Trafalgar naval loss of October 21, 1805 marked between them', b)
}

/* F6 — the endgame timeline: Leipzig to St Helena                     */
const wh6BF6 = (): string => {
  const b: string[] = []
  b.push(wh6BBox(140, 14, 460, 44, c62.panel, c62.ink))
  b.push(wh6BTxt(370, 42, 'The endgame: Leipzig to St Helena', 13.5, c62.ink))
  const evs: Array<[number, number, string, string, string]> = [
    [110, 120, 'Oct 1813', 'Leipzig', 'the nations\u2019 battle'],
    [230, 120, 'Apr 6, 1814', 'the abdication', 'Elba next'],
    [350, 120, 'Mar 20, 1815', 'Paris again', 'the Hundred Days'],
    [490, 120, 'June 18, 1815', 'Waterloo', '110 days after return'],
    [610, 120, 'May 5, 1821', 'St Helena', 'dies at 51'],
  ]
  b.push(wh6BLine(90, 160, 650, 160, c62.ink, 2.5))
  for (const [ex, ey, d1, d2, d3] of evs) {
    b.push(wh6BDot(ex, 160, c62.orange, 6))
    b.push(wh6BTxt(ex, ey - 6, d1, 11, c62.ink))
    b.push(wh6BTxt(ex, ey + 14, d2, 11, c62.amber))
    b.push(wh6BTxt(ex, ey + 32, d3, 11, c62.ink))
  }
  b.push(wh6BLine(350, 210, 490, 210, c62.red, 1.6, '6 5'))
  b.push(wh6BTxt(420, 228, '110 days: Mar 20 to Jul 8', 11, c62.red))
  b.push(wh6BLine(556, 120, 590, 120, c62.tealInk, 1.6))
  b.push(wh6BTxt(573, 96, 'Vienna\u2019s Final Act,', 11, c62.tealInk))
  b.push(wh6BTxt(573, 78, 'June 9: nine days', 11, c62.tealInk))
  b.push(wh6BTxt(573, 60, 'before Waterloo', 11, c62.tealInk))
  b.push(wh6BBox(130, 260, 480, 56, c62.panel2, c62.ink))
  b.push(wh6BTxt(370, 282, 'the order rebuilt at Vienna held a century of balance', 11.5, c62.ink))
  b.push(wh6BTxt(370, 302, 'the idea it could not stuff back: sovereignty lives in the people', 11.5, c62.tealInk))
  return wh6BSvg(740, 336, 'The endgame timeline from Leipzig October 1813 through the abdication of April 6 1814, the return of March 20 1815, Waterloo on June 18 1815 a hundred and ten days after the return and nine days after Vienna\u2019s Final Act of June 9, to the death on St Helena on May 5 1821 at age 51', b)
}

/* ==== END STAGE 1 ==== */

/* ---- 1. the opening ---- */
const openingBlocksB: Block[] = [
  { kind: 'heading', text: 'Fifty years that remade the Atlantic' },
  { kind: 'para', text: 'Chapter 5 ended with silver moving through one connected ocean; this chapter is what that connected world did with a new kind of cargo — ideas. The frame is fifty years wide: from the Stamp Act of 1765 to Waterloo in 1815 is 1815 − 1765 = 50 years, and inside that half-century two republics were born, one monarchy beheaded its king, one general crowned himself emperor, and the claim that sovereignty lives in the people crossed every ocean the ch.5 lanes had opened. From the American Declaration to the fall of the Bastille is 1789 − 1776 = 13 years; from the 1492 landfall to the Bastille is 297 — the ideas of 6.1 needed three centuries of connection, and then thirteen years to combust.' },
  { kind: 'para', text: 'The lesson runs two arcs and one verdict. The American arc: taxes to independence (1765 to 1776), Saratoga and the French alliance (1777 to 1778), Yorktown and the treaty (1781 to 1783), and the constitutional invention of Philadelphia (1787). The French arc: the Estates to the Bastille (May to July 1789), the Rights of Man, the republic, the Terror, the Directory, and Napoleon\u2019s rise from Brumaire 1799 to the empire of 1804. The verdict is the comparison: the same Enlightenment kit landed in two very different institutions, and the difference — a constitution written in peace versus a revolution consumed by war — is the chapter\u2019s most examined question.' },
  { kind: 'para', text: 'The stakes are the exam\u2019s stakes. AP World\u2019s Unit 5 pairs the Atlantic revolutions explicitly and asks for both causes and effects — Enlightenment ideas, imperial crisis, fiscal collapse, and the consequences from abolition to Napoleonic law; the NCERT class IX register runs the French arc as its opening chapter; the UPSC GS-I register wants the American and French revolutions compared and Napoleon accounted. Every one of those prompts rewards dates, counts and named documents over adjectives, which is why this lesson pins every figure it uses.' },
  { kind: 'para', text: 'Read the six figures as arguments. The twin timeline lays the two arcs side by side so thirteen years and fifty years can be held together; the Philadelphia panel prices the constitutional invention in days, delegates and signatures; the Bastille-to-Terror ledger carries the French arc\u2019s descent in dates and its cost in sentences; the Russia funnel prices the empire\u2019s overreach in men; the December 2 pair shows the revolution\u2019s heir crowning himself and winning one year to the day; the endgame timeline closes the story at Vienna, Waterloo and St Helena. The numbers are recomputable everywhere — hold the ladder and you hold the lesson.' },
  { kind: 'figure', caption: 'The twin-revolution timeline: the American lane (the Stamp Act 1765, the Declaration 1776, the Treaty of Paris 1783, Philadelphia 1787) above the axis; the French lane (the Bastille 1789, the Terror 1793, the Emperor crowned 1804, Waterloo 1815) below — thirteen years separate the two declarations of the people.', svg: wh6BF1() },
]

/* ---- 2. the American arc ---- */
const americanBlocks: Block[] = [
  { kind: 'heading', text: 'The American arc: taxes to independence' },
  { kind: 'para', text: 'The revolution began as a tax dispute and became a claim about who rules. The Stamp Act of 1765 — Parliament\u2019s levy on paper across thirteen colonies that had never sent a member to Westminster — started the arithmetic that the whole arc runs on: from the Stamp Act to the Declaration is 1776 − 1765 = 11 years of escalating protest, boycotts and committees. The Boston Tea Party of December 16, 1773 answered a customs regime with a cargo dumped into the harbour; the Coercive Acts of 1774 closed the port in reply and united the colonies against Parliament instead of each other. Lexington and Concord on April 19, 1775 turned the dispute into shooting, and Paine\u2019s Common Sense in January 1776 turned it into a demand — that a continent be governed by its own consent.' },
  { kind: 'para', text: 'The Declaration of Independence, adopted July 4, 1776 with 56 signers, is the Enlightenment cashed in as a state document. Jefferson\u2019s draft carries Locke\u2019s rights — life, liberty, property — re-worded to life, liberty and the pursuit of happiness, and grounds government in the consent of the governed, with the power to alter or abolish it: 87 years after the Two Treatises (1776 − 1689 = 87), the philosophy of 6.1 became the first article of a new state. The war the Declaration announced went badly until Saratoga, on October 17, 1777, where a whole British army surrendered; the victory convinced France to sign the alliance of February 6, 1778 — one year, 1778 − 1777 = 1, from battlefield to treaty — turning a colonial rebellion into a world war that Britain could not afford.' },
  { kind: 'para', text: 'The endgame took three more steps. Yorktown, on October 19, 1781, trapped a second British army between a French fleet and Washington\u2019s and Rochambeau\u2019s armies — five years after the Declaration (1781 − 1776 = 5). The Treaty of Paris, signed September 3, 1783, recognised the independence of the United States — seven years after 1776 (1783 − 1776 = 7). Hold the ladder: 11 years of dispute, 1 year from Saratoga to the alliance, 5 years of war to Yorktown, 7 years in all to recognition — and the treaty\u2019s largest creditor, France, spent itself into the deficit that would light its own revolution.' },
  { kind: 'callout', tone: 'historical', title: 'The war\u2019s bill helped light France\u2019s fuse', text: 'The French alliance was a decisive American win and a decisive French loss. The navy and army France sent to the Chesapeake made Yorktown possible, but the loans and fleets that did it added to a debt book already strained by the ch.5 wars; by the late 1780s the French treasury was locked in a fiscal trap it could only escape by calling the Estates-General. The American revolution thus fed its own sequel: the first revolution\u2019s ally became the second revolution\u2019s debtor. It is the exam\u2019s favourite causal chain — trace it from Saratoga through the alliance to the Estates of May 1789.' },
  { kind: 'callout', tone: 'warn', title: 'The founding\u2019s own unfinished claim', text: 'Honesty requires the American revolution\u2019s blind spot on the record: the Declaration\u2019s signers included enslavers, the new republic\u2019s 1787 convention counted enslaved people as three-fifths for representation while giving them nothing, and the Bill of Rights of 1791 said nothing against the plantation system. The 11-year dispute decade (1776 \u2212 1765 = 11) was fought by people who could quote Locke\u2019s natural rights and hold other human beings as property in the same breath — the revolution\u2019s promise and its hypocrisy shared one document. This is not a footnote: the next lesson\u2019s whole subject is who forced the rights language to mean what it said, and the first state to make the rights universal in law was not Philadelphia but Saint-Domingue, by the enslaved themselves, in 1804. Carry the gap forward — it is 6.3\u2019s opening question.' },
]

/* ---- 3. the constitutional invention ---- */
const constitutionBlocks: Block[] = [
  { kind: 'heading', text: 'The constitutional invention of Philadelphia' },
  { kind: 'para', text: 'Winning independence left the new United States governing under the Articles of Confederation — a league of states with no power to tax, no executive and no way to pay its own war debts — and by 1786 the league was failing. The answer was not another declaration but a machine. The Constitutional Convention met in Philadelphia from May 25 to September 17, 1787: 115 days in continuous session (6 + 30 + 31 + 31 + 17 = 115), 55 delegates behind closed doors, and 39 of them — 39 of 55, which is 70.9 percent — willing to sign the result. The Philadelphia panel draws the invention in exactly those three counts, because the invention\u2019s point is that it happened by procedure rather than by fire.' },
  { kind: 'para', text: 'The machine the convention built has four moving parts the exam expects you to name. Federalism splits power between a national government and the states. The separation of powers — Montesquieu\u2019s theory of 1748 made structural — divides legislature, executive and judiciary. Checks and balances let each branch limit the others, so no election, no majority and no hero can simply take over. And the amendment rule — Article V — makes the constitution correctable by law instead of replaceable by revolution: the idea written down so that the next generation\u2019s quarrels would not need another war. Ratification went to special conventions in the states, with New Hampshire\u2019s vote on June 21, 1788 making nine — the threshold set by the document itself.' },
  { kind: 'para', text: 'The first test came fast and was passed by procedure again. The Constitution took effect with Washington\u2019s inauguration in 1789; the first Congress proposed twelve amendments in September 1789; and on December 15, 1791, ten of the twelve were ratified as the Bill of Rights — 1791 − 1787 = 4 years from convention to guaranteed rights. The anti-federalists who had demanded the Bill got it by amendment, not by coup; the revolution\u2019s winners accepted losing a vote. That is the American invention\u2019s real novelty, and it is the honest baseline for the French comparison the rest of this lesson runs: a revolution that ended in a machine both limited and preserved itself.' },
  { kind: 'figure', caption: 'The Philadelphia panel: 115 days in session (May 25 to September 17, 1787), 55 delegates, 39 signatures — 70.9 percent — with the ratification and amendment route that turned a summer\u2019s drafting into a working machine.', svg: wh6BF2() },
]

/* ---- 4. the French arc ---- */
const estatesBlocks: Block[] = [
  { kind: 'heading', text: 'The French arc: the Estates to the republic' },
  { kind: 'para', text: 'France in 1789 was the strongest state in Europe and the most fiscally trapped. The American war\u2019s loans, the court\u2019s costs and an exempt nobility\u2019s tax shield had locked the treasury in deficit; the parlements refused the reforms; and the king\u2019s only exit was to summon the Estates-General — the three-chamber assembly of clergy, nobility and everyone else — for the first time since 1614. The gap is the point: 1789 − 1614 = 175 years. An institution that had met when the world was ch.3\u2019s was asked to solve the ch.5 world\u2019s deficit, and the Third Estate — the commons, the 97-plus percent — arrived with pamphlets from 6.1\u2019s print culture in their bags.' },
  { kind: 'para', text: 'The arc from summons to republic took three years and five steps. The Estates met May 5, 1789; on June 17 the Third Estate declared itself the National Assembly, and on June 20 — three days later — took the Tennis Court Oath not to disperse until France had a constitution. On July 14 the Paris crowd stormed the Bastille, a royal fortress-prison holding 7 prisoners, and the symbol fell along with the walls. On August 4 the Assembly abolished feudal privilege in one night, and on August 26 it adopted the Declaration of the Rights of Man and of the Citizen — 17 articles, the Enlightenment\u2019s kit as state law. On October 5 and 6 the women of Paris marched to Versailles and brought the king back to Paris — 83 days after the Bastille (17 + 31 + 30 + 5 = 83), the crowd now inside the state\u2019s walls.' },
  { kind: 'para', text: 'Then the arc radicalised, and the sequence matters more than any single event. Varennes, June 1791 — the king\u2019s flight stopped at the border town — killed public trust two years into the revolution (1791 − 1789 = 2). The war declared on Austria and Prussia on April 20, 1792 turned a quarrel over church lands into an existential siege. The Tuileries fell to an insurrection on August 10, 1792; the Convention abolished the monarchy and proclaimed the republic on September 21 and 22, 1792 — 1792 − 1789 = 3 years from Bastille to republic; and Louis XVI went to the guillotine on January 21, 1793 — 1793 − 1789 = 4 years from summons to regicide. Each step answered the last; the war\u2019s emergencies, the priests\u2019 revolt and the king\u2019s treason trial marched France down a staircase no one had planned.' },
]

/* ---- 5. the Terror and the Directory ---- */
const terrorBlocks: Block[] = [
  { kind: 'heading', text: 'The Terror and the Directory' },
  { kind: 'para', text: 'The Terror is the French revolution\u2019s honest bill, and it has exact dates and exact counts. From September 5, 1793 to July 27 and 28, 1794 — the fall of Robespierre on 9 and 10 Thermidor — the Committee of Public Safety ruled by exception: 325 days, about ten months. The ledger reads: roughly 16,594 death sentences from the revolutionary tribunals, about 10,000 more dead in prison or without trial, and around 300,000 arrested as suspects. A revolution built on the Rights of Man executed tens of thousands under emergency law; the Vend\u00e9e\u2019s civil war, the federalist revolts and the foreign siege were its context, not its excuse — the exam wants the numbers carried honestly, with the debate left open.' },
  { kind: 'para', text: 'Thermidor broke the machine the Terror had become: Robespierre and his circle went to the guillotine the same July, and the Convention spent 1795 writing a constitution designed so that no single man could ever again command the state. The Directory that ran under it, from 1795 to 1799, survived by cancelling elections when they lost them — the republic\u2019s guardians became its manipulators. By 1799 France had had a constitutional monarchy, a republic, a terror and a five-man executive in one decade; the army, battle-tested and unpaid, was the only institution still working. That is the door Napoleon walked through on 18 Brumaire — November 9 and 10, 1799.' },
  { kind: 'figure', caption: 'The Bastille-to-Terror ledger: July 14, 1789, the Rights of Man on August 26, the republic declared in September 1792, the king executed January 21, 1793, then the Terror\u2019s 325 days ending at Thermidor — with its ledger of 16,594 sentences, ~10,000 prison dead and ~300,000 arrests.', svg: wh6BF3() },
]

/* ---- 6. Napoleon ---- */
const napoleonBlocks: Block[] = [
  { kind: 'heading', text: 'Napoleon: the heir and the gravedigger' },
  { kind: 'para', text: 'Napoleon Bonaparte was 20 at the Bastille — 1789 − 1769 = 20 — an artillery officer of Corsican minor nobility whose rise ran through the revolution\u2019s wars: Toulon in 1793, Italy in 1796-97, Egypt in 1798. The coup of 18 Brumaire made him First Consul in November 1799; the Code civil — the civil law rewrite of 1804 — codified equality before the law, property and secular marriage for the modern state; and on December 2, 1804, five years after the coup (1804 − 1799 = 5), he crowned himself Emperor of the French in Notre-Dame. He was 35 — 1804 − 1769 = 35 — and the age arithmetic is the point: the revolution\u2019s promise of careers open to talent made an emperor of a 20-year-old\u2019s junior officer in fifteen years.' },
  { kind: 'para', text: 'The empire exported the revolution by bayonet — the Code, merit, schools and abolition\u2019s laws travelled with the Grande Arm\u00e9e — while Napoleon won on land what he lost at sea. Trafalgar, October 21, 1805, destroyed the fleet and with it the invasion of Britain; Austerlitz, December 2, 1805 — exactly 365 days after the coronation, the anniversary he chose — shattered a Russo-Austrian army and made him master of Central Europe. The December 2 pair draws the two dates on one line: crowned and victorious a year apart, with the naval loss marked between them. Then the backfires: the Continental System of 1806 tried to blockade Britain into peace and strangled Europe\u2019s ports instead; the Spanish ulcer of 1808 bled the army for six years; and in 1812 the empire\u2019s machine met Russia.' },
  { kind: 'para', text: 'Russia is the retreat-funnel lesson in one campaign. The Grande Arm\u00e9e crossed the Neman on June 24, 1812 with over 450,000 men; Moscow was reached on September 14 — 82 days in (6 + 31 + 31 + 14 = 82); the retreat began October 19 after 35 days in a burning city; and about 112,000 effectives came back to the frontier — roughly 24.9 percent of the army that crossed. Winter, hunger, desertion and the Cossacks finished what Borodino started. Leipzig, the \u201cbattle of the nations\u201d, broke the empire in Germany on October 16-19, 1813; the abdication came on April 6, 1814; and Elba held the emperor for under a year before the return of March 20, 1815 opened the Hundred Days — March 20 to July 8, 1815 is 110 days (11 + 30 + 31 + 30 + 8 = 110). Waterloo fell on June 18, 1815 — nine days after the Congress of Vienna signed its Final Act on June 9 — and St Helena held him until his death on May 5, 1821, at 51.' },
  { kind: 'figure', caption: 'The Russia retreat funnel: over 450,000 cross the Neman on June 24, 1812; Moscow on September 14 after 82 days; the retreat from October 19 after 35 days in the city; about 112,000 return — 24.9 percent — winter, hunger and the Cossacks doing what the battles began.', svg: wh6BF4() },
  { kind: 'figure', caption: 'The December 2 pair: crowned at Notre-Dame on December 2, 1804 and victorious at Austerlitz on December 2, 1805 — exactly 365 days later — with Trafalgar\u2019s naval loss of October 21, 1805 marked between: the land empire\u2019s peak and the sea power it never matched.', svg: wh6BF5() },
  { kind: 'figure', caption: 'The endgame: Leipzig in October 1813, the abdication of April 6, 1814, the return of March 20, 1815, Waterloo on June 18 — 110 days after the return and nine days after Vienna\u2019s Final Act of June 9 — and St Helena, where he died May 5, 1821, aged 51.', svg: wh6BF6() },
]

/* ---- 7. the comparison ---- */
const comparisonBlocks: Block[] = [
  { kind: 'heading', text: 'The honest comparison: same kit, different institutions' },
  { kind: 'para', text: 'Set the two arcs side by side and the difference is not the ideas but the institutional ground they landed on. Both revolutions quoted the same kit of 6.1 — rights, consent, sovereignty, the separation of powers. The American revolution fought a conventional war against an ocean away, then spent 115 days in Philadelphia writing the machine; the French revolution fought a coalition on its own soil, with a court and a church in arms against it, and wrote constitutions the war kept burning. A constitution written in peace (Philadelphia) made compromise cheap; a revolution consumed by war (the Terror) made emergency permanent. That is the comparison the exam asks for, and it is honest: not courage versus cowardice, but sequence versus sequence — the same words landing on different institutional ground.' },
  { kind: 'para', text: 'The comparison also has a shared blind spot the next lesson carries, and it is the chapter\u2019s honest hinge. Neither 1776 nor 1789 abolished slavery — the Declaration\u2019s signers kept their enslaved laborers, the Rights of Man\u2019s \u201cmen born free\u201d excluded the colonies\u2019 plantations, and Napoleon would restore the colonial slavery France\u2019s Convention had abolished in 1794. The claim that sovereignty lives in the people was universal in words and partial in practice; who forced the claim to mean what it said — the enslaved of Saint-Domingue, the juntas of Spanish America, the abolition societies — is lesson 6.3\u2019s whole subject. The revolutions\u2019 echoes went further than their authors intended: that is where the chapter goes next.' },
  { kind: 'callout', tone: 'exam', title: 'Where this is examined — and the hand-off forward', text: 'AP World Unit 5 pairs the Atlantic revolutions and wants the mechanisms: Enlightenment causes (5.1\u2019s kit), the American constitutional experiment, the French radicalisation from fiscal crisis to Terror, and Napoleon as both exporter and gravedigger. The NCERT class IX register runs the French arc as its opening chapter — the Estates, the Bastille, the Rights of Man, the Terror, the Directory and Napoleon in sequence. UPSC GS-I wants the causes-and-consequences line: trace the American war\u2019s bill into the French deficit, the war\u2019s emergency into the Terror, and the Code\u2019s export into Europe\u2019s law. Everything this lesson left unfinished — slavery, the colonised world, the abolition wave — is 6.3\u2019s ledger.' },
]

/* ==== END STAGE 2 ==== */

/* ---- 8. terms + formulas ---- */
const termsBlocksB: Block[] = [
  { kind: 'terms', items: [
    { term: 'the Stamp Act (1765)', def: 'Parliament\u2019s direct tax on printed paper across the thirteen colonies — the dispute\u2019s opening, eleven years before the Declaration.' },
    { term: 'the Declaration of Independence', def: 'The document of July 4, 1776, with 56 signers, grounding a new state in consent and natural rights — Locke\u2019s kit re-worded by Jefferson.' },
    { term: 'the Treaty of Paris (1783)', def: 'The peace that recognised American independence seven years after 1776 — and left France\u2019s war bill unpaid in more than money.' },
    { term: 'the Tennis Court Oath', def: 'The Third Estate\u2019s vow of June 20, 1789, three days after declaring itself the National Assembly, not to disperse until France had a constitution.' },
    { term: 'the Rights of Man', def: 'The Declaration of the Rights of Man and of the Citizen, 17 articles adopted August 26, 1789 — the Enlightenment\u2019s kit as state law.' },
    { term: 'the Terror', def: 'The 325-day emergency rule of September 1793 to July 1794: 16,594 death sentences, ~10,000 prison dead, ~300,000 arrested suspects.' },
    { term: 'Thermidor', def: 'The fall of Robespierre on 9 and 10 Thermidor (July 27-28, 1794) — the Terror\u2019s machine turned on its operator.' },
    { term: 'the Code civil (1804)', def: 'Napoleon\u2019s civil-law rewrite — equality before the law, property, secular marriage — the revolution\u2019s gains codified and exported.' },
    { term: 'the Hundred Days', def: 'The return and second reign of March 20 to July 8, 1815 — 110 days — ending at Waterloo and St Helena.' },
  ] },
]
const formulaBlocksB: Block[] = [
  { kind: 'formula', name: 'the treaty ladder', latex: '1776 - 1765 = 11,  1783 - 1776 = 7', note: 'eleven years from the Stamp Act to the Declaration, seven from the Declaration to recognition — the American arc\u2019s spans' },
  { kind: 'formula', name: 'the convention clock', latex: '115 = 6 + 30 + 31 + 31 + 17', note: 'Philadelphia in session May 25 to September 17, 1787 — 55 delegates, 39 signatures, 70.9 percent' },
  { kind: 'formula', name: 'the Terror ledger', latex: '16,594 + ~10,000, ~300,000 arrested, 325 days', note: 'the emergency\u2019s exact cost, September 5, 1793 to Thermidor July 27-28, 1794 — the revolution\u2019s honest bill' },
  { kind: 'formula', name: 'the retreat funnel', latex: '450,000 crossed, ~112,000 returned, ~24.9%', note: 'the Neman on June 24, Moscow 82 days in, the retreat after 35 days in the city — the empire\u2019s overreach priced in men' },
  { kind: 'formula', name: 'the Hundred Days', latex: '110 = 11 + 30 + 31 + 30 + 8', note: 'March 20 to July 8, 1815 — the return, the last campaign, Waterloo nine days after Vienna\u2019s Final Act' },
]

/* ---- 9. quiz ---- */
const quizBlocksB: Block[] = [
  { kind: 'quiz', title: 'Self-check quiz', items: [
    { q: 'Adopted on July 4, 1776 with 56 signers, grounding government in consent and natural rights — the Enlightenment\u2019s kit cashed in as a state document is the …', options: [
      'Stamp Act resolution of 1765, the tax dispute\u2019s opening round',
      'Treaty of Paris of 1783, the peace that recognised the war\u2019s end',
      'Articles of Confederation, the league of states it replaced',
      'Declaration of Independence, Jefferson\u2019s draft carrying Locke\u2019s rights into law',
    ], answer: 3, explain: 'The Declaration of Independence, adopted July 4, 1776 with 56 signers, re-words Locke\u2019s life-liberty-property into life, liberty and the pursuit of happiness and grounds the new state in consent — 87 years after the Two Treatises. The Stamp Act is the dispute\u2019s opening tax, the Treaty of Paris is the war\u2019s end, and the Articles are the league the Constitution replaced.' },
    { q: 'A royal fortress-prison holding 7 prisoners fell to a Paris crowd on July 14, 1789, and the event became the revolution\u2019s symbol. That event is the …', options: [
      'storming of the Bastille, the July morning the symbol fell',
      'Women\u2019s March on Versailles of October 5 and 6',
      'Tennis Court Oath of June 20',
      'flight to Varennes of June 1791',
    ], answer: 0, explain: 'The Bastille fell on July 14, 1789 — a royal fortress-prison with 7 prisoners inside, so its fall was symbolic power, not a jailbreak. The Women\u2019s March came 83 days later, the Oath came before it in June, and Varennes is the king\u2019s failed flight of 1791, two years after the Bastille.' },
    { q: 'From September 1793 to July 1794 the revolutionary tribunals ran the state by exception — 16,594 death sentences, ~10,000 dead in prison, ~300,000 arrested. That emergency is the …', options: [
      'the Directory\u2019s election cancellations of 1795 to 1799',
      'the Terror — 325 days ending at Thermidor',
      'the Vend\u00e9e\u2019s peasant war alone',
      'the September Massacres of 1792',
    ], answer: 1, explain: 'The Terror, September 5, 1793 to Thermidor July 27-28, 1794 — 325 days — carries the ledger of 16,594 tribunal sentences, about 10,000 prison dead and 300,000 arrested suspects. The September Massacres preceded it, the Vend\u00e9e was one theatre within it, and the Directory was the post-Terror regime.' },
    { q: 'Crowned Emperor of the French on December 2, 1804 — five years after his coup, at 35, in Notre-Dame — the revolution\u2019s heir was …', options: [
      'Robespierre, the Incorruptible of the Committee',
      'Lafayette, the two-revolution general',
      'Napoleon Bonaparte, the artillery officer the wars had raised',
      'Louis XVIII, the restored Bourbon brother',
    ], answer: 2, explain: 'Napoleon crowned himself Emperor on December 2, 1804 — 1804 − 1799 = 5 years after 18 Brumaire, at 35 (1804 − 1769 = 35), twenty years after being a 20-year-old at the Bastille\u2019s storming. Robespierre died in 1794, Lafayette stayed a constitutionalist, and Louis XVIII came only in 1814.' },
    { q: 'The battle that ended the Hundred Days fell on June 18, 1815 — nine days after the Congress of Vienna signed its Final Act. That battle is …', options: [
      'Leipzig, the battle of the nations of October 1813',
      'Austerlitz, the December 2 masterpiece of 1805',
      'Borodino, the bloody gate before Moscow',
      'Waterloo, the 110-day reign\u2019s end',
    ], answer: 3, explain: 'Waterloo, June 18, 1815, ended the Hundred Days — March 20 to July 8 is 110 days — and fell nine days after Vienna\u2019s Final Act of June 9. Leipzig broke the empire two years earlier, Austerlitz was its 1805 peak, and Borodino was the 1812 Russia campaign\u2019s bloodiest day.' },
  ] },
]

/* ---- 10. exercises ---- */
/* solution figures                                                    */

/* S1 — the 55 of 55 signed bar                                        */
const wh6BS1 = (): string => {
  const b: string[] = []
  b.push(wh6BBox(150, 14, 440, 44, c62.panel, c62.ink))
  b.push(wh6BTxt(370, 42, 'The 55 of 55 signed bar: the convention\u2019s signature count', 13, c62.ink))
  b.push(wh6BRect(100, 90, 540, 46, c62.paper, c62.tealInk, 2))
  b.push(wh6BTxt(370, 118, '55 delegates: the convention\u2019s full room', 12.5, c62.tealInk))
  b.push(wh6BRect(100, 156, 540 * 39 / 55, 46, c62.amber, c62.amber, 2))
  b.push(wh6BTxt(100 + 540 * 39 / 55 / 2, 184, '39 signed on September 17', 12, c62.ink))
  b.push(wh6BTxt(100 + 540 * 39 / 55 + 12, 184, '16 withheld', 11.5, c62.orange, 'start'))
  b.push(wh6BLine(100, 230, 640, 230, c62.ink, 1.4))
  b.push(wh6BTxt(370, 254, '39 of 55 = 70.9 percent — a supermajority by procedure', 12.5, c62.ink, 'middle', '700'))
  b.push(wh6BBox(150, 284, 440, 44, c62.panel2, c62.amber))
  b.push(wh6BTxt(370, 306, 'ratified by nine state conventions from June 21, 1788', 11.5, c62.ink))
  b.push(wh6BTxt(370, 324, 'amended by ten of twelve proposals on December 15, 1791', 11.5, c62.ink))
  return wh6BSvg(740, 348, 'The 55 of 55 signed bar: 39 of the 55 Philadelphia delegates signed the Constitution on September 17, 1787, which is 70.9 percent; 16 withheld, and the document was ratified by nine state conventions and amended in 1791', b)
}

/* S2 — the Terror ledger bars                                         */
const wh6BS2 = (): string => {
  const b: string[] = []
  b.push(wh6BBox(150, 14, 440, 44, c62.panel, c62.ink))
  b.push(wh6BTxt(370, 42, 'The Terror ledger in bars, 1793 to 1794', 13, c62.ink))
  const bars: Array<[string, number, string, string]> = [
    ['sentences', 16594, c62.red, '16,594'],
    ['prison dead', 10000, c62.orange, '~10,000'],
    ['arrested', 300000, c62.amber, '~300,000'],
  ]
  const max = 300000
  let y = 90
  for (const [name, val, col, lab] of bars) {
    const w = Math.max(30, 460 * val / max)
    b.push(wh6BTxt(92, y + 22, name, 11.5, c62.ink, 'end'))
    b.push(wh6BRect(100, y, w, 34, col, col, 1.6))
    b.push(wh6BTxt(100 + w + 10, y + 22, lab, 12, col, 'start', '700'))
    y += 56
  }
  b.push(wh6BTxt(370, 274, 'bars to scale: the arrests column dwarfs the tribunal\u2019s sentences', 11.5, c62.ink))
  b.push(wh6BBox(150, 296, 440, 44, c62.panel2, c62.red))
  b.push(wh6BTxt(370, 318, '325 days of exception: September 5, 1793 to July 27, 1794', 11.5, c62.red))
  b.push(wh6BTxt(370, 336, 'Thermidor turned the machine on its operator', 11.5, c62.red))
  return wh6BSvg(740, 360, 'The Terror ledger in bars to scale: 16,594 tribunal death sentences, about 10,000 dead in prison, and about 300,000 arrested suspects across the 325 days from September 5, 1793 to Thermidor', b)
}

/* S3 — the 450-to-112 retreat funnel bars                             */
const wh6BS3 = (): string => {
  const b: string[] = []
  b.push(wh6BBox(150, 14, 440, 44, c62.panel, c62.ink))
  b.push(wh6BTxt(370, 42, 'The retreat funnel in bars, 1812', 13, c62.ink))
  b.push(wh6BTxt(92, 106, 'crossed', 11.5, c62.ink, 'end'))
  b.push(wh6BRect(100, 84, 460, 40, c62.amber, c62.amber, 1.6))
  b.push(wh6BTxt(330, 108, 'over 450,000 men, June 24, 1812', 12, c62.ink))
  b.push(wh6BTxt(92, 190, 'returned', 11.5, c62.ink, 'end'))
  b.push(wh6BRect(100, 168, 460 * 112000 / 450000, 40, c62.red, c62.red, 1.6))
  b.push(wh6BTxt(100 + 460 * 112000 / 450000 + 10, 192, '~112,000', 12, c62.red, 'start', '700'))
  b.push(wh6BLine(100, 232, 560, 232, c62.ink, 1.4))
  b.push(wh6BTxt(370, 256, '112,000 of 450,000 = about 24.9 percent came home', 12.5, c62.ink, 'middle', '700'))
  b.push(wh6BTxt(370, 284, 'Moscow 82 days in, the retreat after 35 days in the city', 11.5, c62.ink))
  b.push(wh6BBox(150, 304, 440, 44, c62.panel2, c62.orange))
  b.push(wh6BTxt(370, 326, 'winter, hunger, desertion and the Cossacks finished the army', 11.5, c62.orange))
  b.push(wh6BTxt(370, 344, 'the funnel is the empire\u2019s overreach drawn to scale', 11.5, c62.orange))
  return wh6BSvg(740, 368, 'The 450 to 112 retreat funnel in bars to scale: over 450,000 men crossed the Neman on June 24, 1812 and about 112,000 returned, roughly 24.9 percent, with Moscow reached after 82 days and the retreat begun after 35 days in the city', b)
}

const exerciseBlocksB: Block[] = [
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Price the American arc\u2019s spans: Stamp Act 1765 to the Declaration 1776, and Declaration 1776 to the Treaty of Paris 1783. Show both gaps.', solution: [
        'Sol. Two subtractions carry the arc\u2019s ladder.',
        'Now, the dispute decade: 1776 − 1765 = 11 years from the Stamp Act to the Declaration.',
        'Then, the war span: 1783 − 1776 = 7 years from the Declaration to recognition.',
        'So, the whole ladder runs 11 years of dispute plus 7 years of war to the treaty.',
        'Hence: 11 years to independence declared, 7 to it recognised — the treaty ladder\u2019s two gaps.',
      ], answer: '1776 − 1765 = 11 years (Stamp Act to Declaration); 1783 − 1776 = 7 years (Declaration to Treaty of Paris)', figures: [] },
      { q: 'Work the convention clock: Philadelphia met May 25 and signed September 17, 1787. Show the 115-day count.', solution: [
        'Sol. Count the calendar month by month, as the convention itself sat.',
        'Now, May\u2019s remainder after the opening day: 6 days (May 25 to May 31).',
        'Then, the full months: June 30, July 31, August 31, and September\u2019s 17 signing days — 6 + 30 + 31 + 31 + 17 = 115.',
        'So, the convention sat 115 continuous days behind closed doors.',
        'Hence: 115 days, 55 delegates, 39 signatures — the Philadelphia panel\u2019s three counts.',
      ], answer: '6 + 30 + 31 + 31 + 17 = 115 days (May 25 to September 17, 1787)', figures: [
        { caption: 'The 55 of 55 signed bar: 39 of the convention\u2019s 55 delegates signed on September 17, 1787 — 70.9 percent — with the 16 who withheld named beside the bar.', svg: wh6BS1() },
      ] },
      { q: 'Compute the signature share: 39 of the 55 Philadelphia delegates signed the Constitution. What percent signed, and what percent withheld?', solution: [
        'Sol. One division and one complement close the count.',
        'Now, the signed share: 39 ÷ 55 = 0.70909…, which is 70.9 percent to one decimal.',
        'Then, the withholding share: 55 − 39 = 16 delegates, and 16 ÷ 55 = 29.1 percent.',
        'So, 70.9 percent signed and 29.1 percent withheld — 16 names short of unanimity.',
        'Hence: the Constitution left Philadelphia with a 70.9 percent supermajority, not a consensus.',
      ], answer: '39 ÷ 55 ≈ 70.9 percent signed; 16 withheld ≈ 29.1 percent', figures: [] },
    ] },
    { level: 'L2', questions: [
      { q: 'Lay out the Bastille-to-Versailles span: the Bastille fell July 14, 1789 and the women\u2019s march arrived October 5. Show the 83-day count.', solution: [
        'Sol. Walk the calendar from the July morning to the October march.',
        'Now, July\u2019s remainder: 17 days (July 14 to July 31).',
        'Then, August 31 and September 30 full months, plus October\u2019s 5 to the march — 17 + 31 + 30 + 5 = 83.',
        'So, 83 days separate the fortress-prison\u2019s fall from the king\u2019s return to Paris under escort.',
        'Hence: 83 days — the crowd moved from outside the walls to inside the palace in one summer.',
      ], answer: '17 + 31 + 30 + 5 = 83 days (July 14 to October 5, 1789)', figures: [] },
      { q: 'Draw the Terror\u2019s ledger to scale: 16,594 tribunal sentences, ~10,000 prison dead, ~300,000 arrested suspects. Order the three counts and name the window.', solution: [
        'Sol. Three counts and one window organise the ledger.',
        'Now, the order by size: ~300,000 arrested dwarfs 16,594 sentences, which exceeds the ~10,000 prison dead.',
        'Then, the window: September 5, 1793 to July 27, 1794 — 325 days, about ten months.',
        'So, the tribunal\u2019s sentences are the middle count; the arrests column shows how wide the exception ran.',
        'Hence: 325 days, 16,594 sentences, ~10,000 prison dead, ~300,000 arrests — the Terror\u2019s honest bill.',
      ], answer: '~300,000 arrested > 16,594 sentences > ~10,000 prison dead; the window is 325 days (Sept 5, 1793 to July 27, 1794)', figures: [
        { caption: 'The 16,594-plus-10,000 Terror ledger: the three counts in bars to scale — sentences, prison dead and arrests — with the 325-day window named beneath.', svg: wh6BS2() },
      ] },
      { q: 'Price the Russia campaign\u2019s clocks: the Neman crossed June 24, Moscow entered September 14, the retreat began October 19, 1812. Compute both spans.', solution: [
        'Sol. Two calendar counts price the campaign\u2019s pace.',
        'Now, the advance: June 24 to September 14 is 6 + 31 + 31 + 14 = 82 days.',
        'Then, the occupation: September 14 to October 19 is 16 + 19 = 35 days in Moscow before the retreat.',
        'So, 82 days in and 35 days in the city — the empire spent a season reaching a city it could not hold.',
        'Hence: 82 days to Moscow, 35 days inside it — the funnel\u2019s two clocks.',
      ], answer: '82 days (June 24 to September 14); 35 days in Moscow (September 14 to October 19)', figures: [] },
    ] },
    { level: 'L3', questions: [
      { q: 'Compute the retreat funnel\u2019s survival share: about 112,000 effectives returned of the 450,000-plus who crossed the Neman. What fraction and percent came home?', solution: [
        'Sol. One division prices the empire\u2019s overreach.',
        'Now, the share: 112,000 ÷ 450,000 = 0.24888…, about 24.9 percent.',
        'Then, the loss side: 450,000 − 112,000 = 338,000 men not counted among the returned — dead, captured, deserted or straggling.',
        'So, roughly a quarter returned and three quarters were lost to the funnel\u2019s three agents: winter, hunger and the Cossacks.',
        'Hence: about 24.9 percent came home — the 450-to-112 funnel that broke the 1812 campaign.',
      ], answer: '112,000 ÷ 450,000 ≈ 24.9 percent returned; ~338,000 lost', figures: [
        { caption: 'The 450-to-112 retreat funnel: the crossed and returned columns drawn to scale, with the 24.9 percent share and the campaign\u2019s two clocks named beneath.', svg: wh6BS3() },
      ] },
      { q: 'The December 2 pair: the coronation fell on December 2, 1804 and Austerlitz on December 2, 1805. How many days apart, and why did the date matter to Napoleon?', solution: [
        'Sol. One date arithmetic and one reading of intent answer the pair.',
        'Now, the span: December 2, 1804 to December 2, 1805 is exactly 365 days — one year to the day.',
        'Then, the intent: the empire\u2019s first great battle was fought deliberately on the coronation\u2019s first anniversary.',
        'So, crowned and victorious on the same calendar date a year apart — the pair drew the empire\u2019s power and its theatre together.',
        'Hence: 365 days apart, the anniversary chosen — with Trafalgar\u2019s naval loss of October 21, 1805 marked between the pair.',
      ], answer: 'Exactly 365 days apart (December 2, 1804 to December 2, 1805); the battle was fought on the coronation\u2019s first anniversary', figures: [] },
      { q: 'Name and count the French arc\u2019s five steps from the Estates to the republic: May 5, 1789; June 17; June 20; July 14; September 21-22, 1792. What is the span in years?', solution: [
        'Sol. Five dated steps and one subtraction close the arc.',
        'Now, the steps: the Estates convene May 5; the National Assembly is declared June 17; the Tennis Court Oath follows June 20 (3 days later); the Bastille falls July 14; the republic is proclaimed September 21-22, 1792.',
        'Then, the span: 1792 − 1789 = 3 years from the Bastille to the republic; the full arc from the Estates runs the same three years.',
        'So, five steps in three years — summons, assembly, oath, fortress, republic.',
        'Hence: 3 years from May 1789 to September 1792, the arc that carried a fiscal quarrel to regicide.',
      ], answer: 'Five steps (Estates May 5; Assembly June 17; Oath June 20; Bastille July 14; republic Sept 21-22, 1792) spanning 1792 − 1789 = 3 years', figures: [] },
    ] },
    { level: 'L4', questions: [
      { q: 'Compare the two constitutions\u2019 clocks: Philadelphia wrote and ratified in 115 days plus one ratification year (1788), while France cycled constitutions from 1791 through 1795. Argue which sequence institutionalised better, with one date from each side.', solution: [
        'Sol. Set the two clocks side by side and read the outcomes.',
        'Now, the American clock: 115 days in Philadelphia (May 25 to September 17, 1787), ratified June 21, 1788, amended December 15, 1791 — one machine, three dates, all by procedure.',
        'Then, the French clock: the 1791 constitution fell with Varennes and the war; the 1793 constitution never took effect in the Terror; the 1795 Directory charter was built to be gamed — three texts in four years, none holding.',
        'So, the American sequence institutionalised because it was written in peace and amendable by rule; the French sequence radicalised because war made every text emergency-tested.',
        'Hence: same kit, different institutions — Philadelphia\u2019s 115 days versus Paris\u2019s three constitutions in four years is the honest comparison\u2019s core.',
      ], answer: 'Philadelphia: 115 days, ratified June 21, 1788, amended December 15, 1791 — one machine held; France: constitutions of 1791, 1793 and 1795, none holding under war', figures: [] },
      { q: 'Trace the causal chain the exam loves: Saratoga (October 17, 1777) to the French alliance (February 6, 1778) to the French deficit to the Estates-General (May 5, 1789). Price each link with a span.', solution: [
        'Sol. Three links, each with a span, make the chain auditable.',
        'Now, link one: Saratoga to the alliance — 1778 − 1777 = 1 year from battlefield victory to treaty.',
        'Then, link two: the alliance\u2019s fleets and loans funded Yorktown (October 19, 1781 — 1781 − 1776 = 5 years after the Declaration) and added to a debt book already strained.',
        'Then, link three: the deficit to the Estates — the treasury\u2019s only lawful exit was the assembly not called since 1614: 1789 − 1614 = 175 years between meetings.',
        'So, one battlefield victory prices into another revolution\u2019s fiscal trigger within eleven years (1789 − 1778 = 11).',
        'Hence: the chain runs 1 year, 5 years and 175 years — and 11 years from the alliance to the Estates it helped summon.',
      ], answer: '1778 − 1777 = 1 (Saratoga to alliance); 1781 − 1776 = 5 (alliance-funded Yorktown); 1789 − 1614 = 175 (the Estates\u2019 gap); 1789 − 1778 = 11 (alliance to Estates)', figures: [] },
    ] },
    { level: 'L5', questions: [
      { q: 'The endgame ladder: Leipzig (October 16-19, 1813), abdication (April 6, 1814), return (March 20, 1815), Waterloo (June 18, 1815), St Helena (May 5, 1821). Compute the Hundred Days and the Waterloo-to-Vienna gap, and name why the 110-day count ends July 8.', solution: [
        'Sol. Two date counts and one definition close the ladder.',
        'Now, the Hundred Days: March 20, 1815 to July 8, 1815 — 11 + 30 + 31 + 30 + 8 = 110 days, running from the Paris return to Louis XVIII\u2019s second restoration.',
        'Then, the Waterloo gap: the Congress of Vienna signed its Final Act June 9, 1815; Waterloo fell June 18 — 18 − 9 = 9 days later.',
        'Then, the ladder\u2019s spans: Leipzig to the abdication runs about six months; the return to Waterloo runs 90 days (March 20 to June 18).',
        'So, the \u201chundred days\u201d is the restored reign\u2019s full span — 110 by the calendar — not a rounded slogan; the name stuck because the calendar was close.',
        'Hence: 110 days to July 8, 9 days from Vienna\u2019s Final Act to Waterloo, and the ladder closes at St Helena, May 5, 1821, aged 51.',
      ], answer: '110 days (March 20 to July 8, 1815); Waterloo 9 days after Vienna\u2019s Final Act (June 9 to June 18); the count runs to July 8 because the Hundred Days measures the reign, not the campaign', figures: [] },
      { q: 'Napoleon\u2019s age ladder: born August 15, 1769; at the Bastille\u2019s storming July 14, 1789; First Consul November 1799; Emperor December 2, 1804; died May 5, 1821. Compute his age at each node.', solution: [
        'Sol. Four subtractions, with the birthday rule applied, close the ladder.',
        'Now, at the Bastille: 1789 − 1769 = 20 — he turned 20 the next month, so 20 at the storming.',
        'Then, at Brumaire: 1799 − 1769 = 30 — First Consul at 30.',
        'Then, at the coronation: 1804 − 1769 = 35 — Emperor at 35, past the August birthday.',
        'Then, at death: 1821 − 1769 = 52 minus the un-reached August birthday — 51 on May 5, 1821.',
        'So, the ladder reads 20, 30, 35, 51: the revolution\u2019s promise of careers open to talent, priced in one life.',
        'Hence: 20 at the Bastille, 30 at Brumaire, 35 crowned, 51 at St Helena.',
      ], answer: '20 at the Bastille (1789 − 1769 = 20); 30 at Brumaire (1799 − 1769); 35 at the coronation (1804 − 1769); 51 at death (May 5, 1821, birthday unreached)', figures: [] },
    ] },
    { level: 'L6', questions: [
      { q: 'Argue the comparison thesis with numbers: \u201cthe same Enlightenment kit landed in different institutions.\u201d Use the 115-day convention, the 325-day Terror and the 17-article Declaration on one side, and the 11-year dispute-plus-war ladder on the other, then state the institutional difference in one sentence.', solution: [
        'Sol. Assemble the pinned counts into one argument.',
        'Now, the shared kit: both arcs quote rights (the Declaration\u2019s life-liberty-pursuit, 87 years after Locke; the Rights of Man\u2019s 17 articles of August 26, 1789).',
        'Then, the American ground: 11 years of dispute, a conventional war, then 115 days of constitution-writing ratified by June 21, 1788 and amended December 15, 1791 — procedure all the way down.',
        'Then, the French ground: a 175-year-stale Estates, a fiscal trap, a war from April 20, 1792, and the Terror\u2019s 325 days of exception — emergency all the way down.',
        'So, the difference is not the ideas but the sequence: peace let the kit be written into a machine; war kept burning the drafts.',
        'Hence: the institutional difference in one sentence — a constitution written in peace makes compromise cheap, a revolution consumed by war makes emergency permanent.',
      ], answer: 'Same kit (87 years after Locke; 17 articles); American ground: 11 years of dispute, 115 days, ratified 1788, amended 1791; French ground: 175-year-stale Estates, war from 1792, the Terror\u2019s 325 days — peace wrote a machine, war burned the drafts', figures: [] },
      { q: 'Napoleon is called both heir and gravedigger of the revolution. Defend both titles with four pinned facts (one legal, one institutional, one military-export, one military-loss), and close with what the endgame left standing at Vienna.', solution: [
        'Sol. Four facts earn the two titles; one sentence closes the ledger.',
        'Now, the heir\u2019s legal fact: the Code civil of March 21, 1804 codified equality before the law, property and secular marriage — the revolution\u2019s gains made portable.',
        'Then, the heir\u2019s institutional fact: careers open to talent carried a 20-year-old\u2019s junior officer to Emperor at 35 (1804 − 1769 = 35).',
        'Then, the export fact: the Code, merit and schools travelled with the Grande Arm\u00e9e — the revolution spread by bayonet across Europe.',
        'Then, the gravedigger\u2019s fact: the 1812 funnel sent over 450,000 across the Neman and brought ~112,000 back (about 24.9 percent), burning the empire\u2019s core.',
        'So, heir by law and ladders, gravedigger by the wars that spent the nation\u2019s men and rebuilt its crowns — brothers on thrones.',
        'Hence: the endgame left standing at Vienna a rebuilt balance (Final Act June 9, 1815, nine days before Waterloo) — but the sovereignty idea the balance could not stuff back.',
      ], answer: 'Heir: the Code civil (March 21, 1804) and the talent ladder (Emperor at 35); export: the Code and schools travelled with the Grande Armée; gravedigger: the 1812 funnel (450,000 crossed, ~112,000 back, ~24.9 percent); Vienna\u2019s Final Act (June 9, 1815) rebuilt the balance nine days before Waterloo', figures: [] },
    ] },
  ] },
]

/* ---- 11. the lesson export ---- */
export const lessonWh602: Lesson = {
  id: 'wh-america-and-france',
  number: '6.2',
  title: 'America and France',
  concepts: [
    'the Stamp Act decade',
    'the Declaration of 1776',
    'the Philadelphia invention',
    'the Bastille summer',
    'the Rights of Man',
    'the Terror\u2019s ledger',
    'Napoleon the heir and gravedigger',
    'the Waterloo endgame',
  ],
  objectives: [
    'Recompute the American arc: 1776 − 1765 = 11 (Stamp Act to Declaration), 1783 − 1776 = 7 (to the Treaty of Paris), Saratoga 1777 to the French alliance 1778, Yorktown 1781',
    'Recompute the Philadelphia invention: May 25 to September 17, 1787 = 115 days (6 + 30 + 31 + 31 + 17), 55 delegates, 39 signatures = 70.9 percent, ratified 1788, the Bill of Rights December 15, 1791 (10 of 12)',
    'Recompute the French arc: the Estates May 5, 1789 first since 1614 (175 years), the Bastille July 14 with 7 prisoners, the Rights of Man August 26 with 17 articles, the women\u2019s march 83 days later, the republic 1792, the king executed 1793',
    'Price the Terror honestly: September 5, 1793 to Thermidor July 27-28, 1794 = 325 days, 16,594 sentences, ~10,000 prison dead, ~300,000 arrested — and the Directory that followed',
    'Price Napoleon\u2019s ledger: Brumaire 1799, the Code civil March 21, 1804, Emperor December 2, 1804 (at 35, a 20-year-old at the Bastille), Austerlitz one year to the day, Trafalgar October 21, 1805, the 1812 funnel (over 450,000 crossed, ~112,000 back, ~24.9 percent), Leipzig 1813, the 110 Hundred Days, Waterloo June 18, 1815 nine days after Vienna\u2019s Final Act',
    'Argue the honest comparison: the same Enlightenment kit (87 years after Locke) landing in a 115-day peace-written machine versus a war-consumed revolution — and carry the unfinished claim to 6.3',
  ],
  prerequisites: ['wh-enlightenment-and-its-ideas'],
  sources: ['wh-web-revolutions', 'wh-ncert-canon', 'wh-survey-ground'],
  blocks: [
    ...openingBlocksB,
    ...americanBlocks,
    ...constitutionBlocks,
    ...estatesBlocks,
    ...terrorBlocks,
    ...napoleonBlocks,
    ...comparisonBlocks,
    ...termsBlocksB,
    ...formulaBlocksB,
    ...quizBlocksB,
    ...exerciseBlocksB,
  ],
}

/* ================================================================== */
/* lesson 6.3 — from docs/research/wh-ch06-wip/part-wh603.ts            */
/* ================================================================== */
/* part-wh603 — seat 6.3 'The Abolition Wave and the Echoes' (HSS RUN 11, task 6.3R,
 * solo relaunch after the RUN-10 rollback). Staged saves: helpers + figures first,
 * then the body sections, then quiz + exercises + the lesson export. */

const c63 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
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
const openingBlocksC: Block[] = [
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
const termsBlocksC: Block[] = [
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
const formulaBlocksC: Block[] = [
  { kind: 'formula', name: 'The colony ledger', latex: '425000 + 95000 = 520000', note: 'the 1790 census of Saint-Domingue: 425000 enslaved of 520000 people, a share of 425000 \u00f7 520000 \u2248 0.817 — about 81.7 per cent, with 800000 brought across 1697 to 1804' },
  { kind: 'formula', name: 'The 13-year revolution', latex: '1804 - 1791 = 13', note: 'from the Bois Ca\u00efman ceremony to the proclamation at Gona\u00efves — with 44 days from Verti\u00e8res and 1804 \u2212 1697 = 107 as the colony frame' },
  { kind: 'formula', name: 'The junta-to-Ayacucho span', latex: '1824 - 1810 = 14', note: 'the Spanish empire falls in fourteen years; Brazil matches at 1822 \u2212 1808 = 14, and Boyac\u00e1 to Colombia\u2019s proclamation is 132 days' },
  { kind: 'formula', name: 'The abolition ladder', latex: '1833 - 1787 = 46', note: 'from the society of 22 May 1787 to the Slavery Abolition Act: 20 years to the trade act (1807 \u2212 1787 = 20) plus 26 more to slavery (1833 \u2212 1807 = 26)' },
  { kind: 'formula', name: 'The indemnity tail', latex: '1947 - 1825 = 122', note: 'the 1825 ordinance demanded 30 \u00d7 5 = 150 million francs, 21 years after independence (1825 \u2212 1804 = 21); about 112 million actually paid and the loans ran 122 years' },
]

/* --- 8. quiz --- */
const quizBlocksC: Block[] = [
  { kind: 'quiz', title: 'Self-check quiz', items: [
    { q: 'The ceremony that opened the revolution in Saint-Domingue \u2014 the one whose oath bound the plot eight days before the northern plain rose \u2014 was \u2026', options: ['Bois Ca\u00efman, the ceremony of 14 August 1791', 'the Tennis Court Oath of 20 June 1789, in Versailles', 'the storming of the Bastille on 14 July 1789', 'the Women\u2019s March on Versailles of 5 October 1789'], answer: 0, explain: 'Bois Ca\u00efman met on the night of 14 August 1791, and its oaths committed the plot that erupted on the northern plain on 22 August 1791 — 1791 \u2212 1789 = 2 years after the Bastille. The Tennis Court Oath, the Bastille and the Women\u2019s March all belong to the French arc of 1789, not to Saint-Domingue; the Haitian revolution\u2019s opening ceremony is its own event, and the eight-day gap proves the rising was planned.' },
    { q: 'Sucre\u2019s last great battle \u2014 fought on 9 December 1824, where viceroy La Serna was captured and Spanish rule in South America ended \u2014 was \u2026', options: ['Boyac\u00e1, fought on 7 August 1819', 'Ayacucho, on 9 December 1824 \u2014 La Serna captured, 14 years after the juntas', 'Carabobo, fought on 24 June 1821', 'Pichincha, fought on 24 May 1822'], answer: 1, explain: 'Ayacucho, 9 December 1824, was the last great battle of the Spanish American wars: Sucre destroyed the royalist army and captured viceroy La Serna on the field, 14 years after the juntas of 1810 (1824 \u2212 1810 = 14). Boyac\u00e1 in 1819 freed New Granada and made Colombia possible 132 days later; Carabobo in 1821 secured Venezuela; Pichincha in 1822 carried independence to Ecuador \u2014 all earlier stations, none of them the close.' },
    { q: 'The ruling that held slavery had no basis in English common law \u2014 the abolition wave\u2019s first legal beachhead \u2014 was \u2026', options: ['the Dolben Act of 1788, on the trade\u2019s crowding', 'the Zong trial of 1783, on the insurance claim', 'Equiano\u2019s Narrative of 1789, the best-selling account', 'the Somersett ruling of 22 June 1772'], answer: 3, explain: 'The Somersett ruling of 22 June 1772 held that slavery had no basis in English common law, so an enslaved person on English soil could claim freedom \u2014 the legal beachhead before the movement organised. The Dolben Act regulated crowding in 1788; the Zong trial of 1783 turned the trade\u2019s bookkeeping into a scandal; and Equiano\u2019s Narrative of 1789 supplied the cause\u2019s best-selling voice \u2014 all later or different instruments of the wave.' },
    { q: 'The Slavery Abolition Act \u2014 the act that freed about 800000 enslaved people across the British empire \u2014 received royal assent in \u2026', options: ['1833, on 28 August, taking effect on 1 August 1834', '1807, when the Slave Trade Act received its assent', '1794, when the French Convention abolished colonial slavery', '1838, the year of the Haitian accord'], answer: 0, explain: 'The Slavery Abolition Act received royal assent on 28 August 1833 and took effect on 1 August 1834 \u2014 338 days from assent to effect, 1833 \u2212 1807 = 26 years after the trade act and 1833 \u2212 1787 = 46 after the abolition society. The 1807 date belongs to the Slave Trade Act, which ended the trade but not slavery; 1794 is the French Convention\u2019s first abolition; and 1838 is the accord that renegotiated Haiti\u2019s indemnity.' },
    { q: 'The debt that shaped Haiti\u2019s independent finances for more than a century \u2014 the price the former colonists extracted in 1825 \u2014 was \u2026', options: ['the asiento contracts, licensing the Spanish trade', 'the indemnity \u2014 150 million francs in five payments of 30 million, its loan tail running to 1947', 'the 20 million pounds paid under the 1833 act', 'the Dolben register\u2019s licence fees'], answer: 1, explain: 'The indemnity of 1825 \u2014 21 years after independence \u2014 demanded 150 million francs in five payments of 30 million, delivered under French warships\u2019 guns; the 1838 accord cut the balance, about 112 million francs were actually paid, and the loan tail ran 122 years to 1947 (1947 \u2212 1825 = 122). The asiento belongs to the 18th-century Spanish trade; the 20 million pounds of 1833 was paid to slave owners in the British empire; the Dolben Act regulated crowding \u2014 none of them Haiti\u2019s ransom.' },
  ] },
]

/* --- 9. exercises (LAST block) --- */
const exerciseBlocksC: Block[] = [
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
    ...openingBlocksC,
    ...colonyBlocks,
    ...haitiBlocks,
    ...latinBlocks,
    ...abolitionBlocks,
    ...echoesBlocks,
    ...termsBlocksC,
    ...formulaBlocksC,
    ...quizBlocksC,
    ...exerciseBlocksC,
  ],
}

export const chapter6: Chapter = {
  number: 6,
  slug: 'the-atlantic-revolutions',
  title: 'The Atlantic Revolutions',
  summary:
    'The Enlightenment\u2019s ideas and their combustions: the American revolution and its constitutional invention; the French Revolution from the Estates to the Terror, Napoleon and its impact; the Haitian revolution as the only successful slave revolt; the Latin American independence wars under Bolivar and San Martin; the abolition movement\u2019s first wave; and the revolutions\u2019 global echoes — the idea that sovereignty lives in the people crosses the world.',
  status: 'complete',
  lessons: [lessonWh601, lessonWh602, lessonWh603],
  plannedLessons: [],
}
