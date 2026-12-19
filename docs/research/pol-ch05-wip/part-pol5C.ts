import type { Lesson } from '../../../src/data/library/types'

// LockIn Library — Political Science, chapter 5, lesson 5.3 (seat C, RUN 36)
// 'Foundations of American Democracy and the Branches of Government' — the book's comparative glance.
// House slate palette only; shared SVG helpers below; engine checks live in v-pol5C.ts.

const c5C = { ink:'#1e293b', mid:'#64748b', teal:'#059669', tealInk:'#334155', amber:'#d97706', orange:'#7c3aed', red:'#dc2626', green:'#2563eb', panel:'#e2e8f0', panel2:'#e2e8f0', sep:'#94a3b8', faint:'#94a3b8', white:'#ffffff', paper:'#ffffff' }
const f5C = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r5C = (n: number) => Math.round(n * 100) / 100

const pol5CTxt = (x: number, y: number, s: string, size = 12.5, color: string = c5C.ink, anchor = 'middle', weight = '600') =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r5C(x)}" y="${r5C(y)}" font-family="${f5C}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const pol5CLine = (x1: number, y1: number, x2: number, y2: number, color: string = c5C.ink, w = 2.4, dash?: string) =>
  `<line x1="${r5C(x1)}" y1="${r5C(y1)}" x2="${r5C(x2)}" y2="${r5C(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const pol5CDot = (x: number, y: number, color: string = c5C.ink, r = 4) =>
  `<circle cx="${r5C(x)}" cy="${r5C(y)}" r="${r}" fill="${color}"/>`

const pol5CRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string = c5C.white, stroke: string = c5C.ink, sw = 1.8) =>
  `<rect x="${r5C(x)}" y="${r5C(y)}" width="${r5C(w)}" height="${r5C(h)}" rx="${r5C(rad)}" ry="${r5C(rad)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol5CRect = (x: number, y: number, w: number, h: number, fill: string = c5C.white, stroke: string = c5C.ink, sw = 1.8, rad = 0) =>
  `<rect x="${r5C(x)}" y="${r5C(y)}" width="${r5C(w)}" height="${r5C(h)}" rx="${r5C(rad)}" ry="${r5C(rad)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol5CArrow = (x1: number, y1: number, x2: number, y2: number, color: string = c5C.ink, w = 2.4) => {
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  const bx = x2 - ux * 10
  const by = y2 - uy * 10
  const px = -uy * 4.6
  const py = ux * 4.6
  return pol5CLine(x1, y1, bx, by, color, w) +
    `<polygon points="${r5C(x2)},${r5C(y2)} ${r5C(bx + px)},${r5C(by + py)} ${r5C(bx - px)},${r5C(by - py)}" fill="${color}"/>`
}

const pol5CBadge = (x: number, y: number, n: string, ring: string) =>
  `<circle cx="${r5C(x)}" cy="${r5C(y)}" r="9.5" fill="${c5C.white}" stroke="${ring}" stroke-width="2.2"/>` +
  pol5CTxt(x, y + 4, n, 11, c5C.ink, 'middle', '700')

const pol5CSvg = (w: number, h: number, label: string, body: string) =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`

// Figure 1 — the Articles to Constitution path on two tracks
const pol5CFig1 = ({ aria }: { aria: string }): string => {
  const P = c5C
  let b = ''
  b += pol5CTxt(400, 24, 'From the first charter to the Constitution', 13.5, P.ink, 'middle', '700')
  b += pol5CTxt(400, 48, 'track one: independence, the Articles, the trigger, the signing', 11, P.mid)
  b += pol5CLine(40, 100, 760, 100, P.ink, 2.4)
  const top = [
    { x: 70, ring: P.teal, name: 'the Declaration', date: '4 July 1776' },
    { x: 210, ring: P.mid, name: 'Articles adopted', date: '15 November 1777' },
    { x: 360, ring: P.mid, name: 'Articles in force', date: '1 March 1781' },
    { x: 510, ring: P.red, name: 'Shays Rebellion', date: '1786 to 1787' },
    { x: 680, ring: P.amber, name: 'Constitution signed', date: '17 September 1787' },
  ]
  top.forEach((n, i) => {
    b += pol5CBadge(n.x, 100, String(i + 1), n.ring)
    b += pol5CTxt(n.x, 78, n.name, 10.5, P.ink, 'middle', '700')
    b += pol5CTxt(n.x, 122, n.date, 10.5, P.mid)
  })
  b += pol5CTxt(285, 140, '1202 days from adoption to force', 10.5, P.mid)
  b += pol5CTxt(595, 140, '115 days from quorum to signature', 10.5, P.mid)
  b += pol5CTxt(400, 190, 'track two: ratification and the 9 of 13 threshold', 11, P.mid)
  b += pol5CLine(40, 250, 760, 250, P.ink, 2.4)
  const bot = [
    { x: 60, ring: P.teal, date: '7 December 1787', name: 'Delaware first' },
    { x: 200, ring: P.amber, date: '21 June 1788', name: 'New Hampshire ninth' },
    { x: 340, ring: P.mid, date: '25 June 1788', name: 'Virginia 89-79' },
    { x: 480, ring: P.mid, date: '26 July 1788', name: 'New York 30-27' },
    { x: 620, ring: P.amber, date: '4 March 1789', name: 'government begins' },
    { x: 740, ring: P.mid, date: 'May 1790', name: 'Rhode Island last' },
  ]
  bot.forEach((n) => {
    b += pol5CDot(n.x, 250, n.ring, 4.5)
    b += pol5CTxt(n.x, 234, n.date, 10.5, P.ink)
    b += pol5CTxt(n.x, 270, n.name, 10.5, P.mid)
  })
  b += pol5CLine(200, 210, 200, 292, P.amber, 1.6, '4 4')
  b += pol5CTxt(200, 306, '9 of 13: the government may begin', 11, P.amber, 'middle', '700')
  b += pol5CTxt(400, 330, 'North Carolina came in November 1789, Rhode Island in May 1790', 10.5, P.mid)
  b += pol5CTxt(400, 350, 'Maryland was the thirteenth state for the Articles on 2 February 1781', 10.5, P.mid)
  return pol5CSvg(800, 370, aria, b)
}

// Figure 2 — the three branches and the five checks
const pol5CFig2 = ({ aria }: { aria: string }): string => {
  const P = c5C
  let b = ''
  b += pol5CTxt(410, 24, 'Three branches, five checks', 13, P.ink, 'middle', '700')
  b += pol5CRrect(300, 44, 220, 74, 8, P.white, P.teal, 2.2)
  b += pol5CTxt(410, 64, 'Article I: the legislature', 11.5, P.tealInk, 'middle', '700')
  b += pol5CTxt(410, 82, 'House 435 voting, 2-year terms', 10.5, P.mid)
  b += pol5CTxt(410, 98, 'Senate 100, 6-year staggered thirds', 10.5, P.mid)
  b += pol5CRrect(60, 240, 220, 74, 8, P.white, P.amber, 2.2)
  b += pol5CTxt(170, 260, 'Article II: the presidency', 11.5, P.ink, 'middle', '700')
  b += pol5CTxt(170, 278, 'a 4-year term', 10.5, P.mid)
  b += pol5CTxt(170, 294, '538 electors, 270 to win', 10.5, P.mid)
  b += pol5CRrect(540, 292, 220, 74, 8, P.white, P.green, 2.2)
  b += pol5CTxt(650, 312, 'Article III: the courts', 11.5, P.ink, 'middle', '700')
  b += pol5CTxt(650, 330, '9 justices since 1869', 10.5, P.mid)
  b += pol5CTxt(650, 346, 'life tenure, good behaviour', 10.5, P.mid)
  b += pol5CArrow(240, 250, 330, 122, P.amber, 2.2)
  b += pol5CArrow(360, 124, 268, 236, P.teal, 2.2)
  b += pol5CLine(398, 124, 300, 236, P.teal, 2, '5 4')
  b += pol5CArrow(285, 277, 535, 277, P.green, 2.2)
  b += pol5CTxt(410, 268, 'appoints, Senate consents', 10.5, P.green)
  b += pol5CArrow(612, 236, 520, 124, P.orange, 2.2)
  b += pol5CLine(410, 396, 410, 126, P.red, 2, '6 5')
  b += pol5CTxt(410, 412, 'Article V: the amendment route runs over all three', 10.5, P.red)
  b += pol5CRrect(575, 44, 235, 240, 8, P.panel, P.sep, 1.6)
  b += pol5CTxt(692, 66, 'The five checks', 11.5, P.ink, 'middle', '700')
  b += pol5CBadge(595, 88, '1', P.amber)
  b += pol5CTxt(613, 92, 'the veto blocks a bill;', 10.5, P.ink, 'start')
  b += pol5CTxt(613, 106, 'override needs 2/3', 10.5, P.ink, 'start')
  b += pol5CBadge(595, 124, '2', P.green)
  b += pol5CTxt(613, 128, 'advice and consent: treaties', 10.5, P.ink, 'start')
  b += pol5CTxt(613, 142, '2/3, appointments by majority', 10.5, P.ink, 'start')
  b += pol5CBadge(595, 160, '3', P.teal)
  b += pol5CTxt(613, 164, 'impeachment: the House impeaches,', 10.5, P.ink, 'start')
  b += pol5CTxt(613, 178, 'the Senate tries; the Chief Justice', 10.5, P.ink, 'start')
  b += pol5CTxt(613, 192, 'presides over presidential trials', 10.5, P.ink, 'start')
  b += pol5CBadge(595, 210, '4', P.orange)
  b += pol5CTxt(613, 214, 'judicial review: the courts void', 10.5, P.ink, 'start')
  b += pol5CTxt(613, 228, 'acts that breach the Constitution', 10.5, P.ink, 'start')
  b += pol5CBadge(595, 246, '5', P.red)
  b += pol5CTxt(613, 250, 'the Article V route: amendments', 10.5, P.ink, 'start')
  b += pol5CTxt(613, 264, 'move the rules themselves', 10.5, P.ink, 'start')
  return pol5CSvg(820, 420, aria, b)
}

// Figure 3 — the federalism two-sphere with McCulloch and Lopez arrows
const pol5CFig3 = ({ aria }: { aria: string }): string => {
  const P = c5C
  let b = ''
  b += pol5CTxt(390, 26, 'Federalism: two spheres and their boundaries', 13, P.ink, 'middle', '700')
  b += `<circle cx="300" cy="150" r="110" fill="${P.white}" stroke="${P.teal}" stroke-width="2.2"/>`
  b += `<circle cx="480" cy="150" r="110" fill="none" stroke="${P.green}" stroke-width="2.2"/>`
  b += pol5CTxt(300, 88, 'Enumerated powers', 11.5, P.tealInk, 'middle', '700')
  b += pol5CTxt(268, 108, 'listed in Article I, section 8:', 10.5, P.ink, 'middle')
  b += pol5CTxt(268, 124, 'coin money, declare war,', 10.5, P.ink, 'middle')
  b += pol5CTxt(268, 140, 'regulate interstate commerce', 10.5, P.ink, 'middle')
  b += pol5CTxt(512, 88, 'Reserved powers', 11.5, P.ink, 'middle', '700')
  b += pol5CTxt(512, 108, 'the 10th Amendment keeps', 10.5, P.ink, 'middle')
  b += pol5CTxt(512, 124, 'them with the states: police,', 10.5, P.ink, 'middle')
  b += pol5CTxt(512, 140, 'schools, local government', 10.5, P.ink, 'middle')
  b += pol5CTxt(390, 186, 'concurrent: taxes, courts', 10.5, P.mid)
  b += pol5CTxt(390, 204, 'the supremacy clause settles clashes', 10.5, P.mid)
  b += pol5CArrow(220, 292, 272, 206, P.teal, 2.2)
  b += pol5CBadge(202, 298, '1', P.teal)
  b += pol5CTxt(218, 302, 'McCulloch, 1819: implied powers widen the national sphere', 10.5, P.teal, 'start')
  b += pol5CArrow(560, 292, 512, 206, P.red, 2.2)
  b += pol5CBadge(542, 298, '2', P.red)
  b += pol5CTxt(558, 302, 'Lopez, 1995: the first limit in 60 years', 10.5, P.red, 'start')
  b += pol5CTxt(390, 330, 'double security: the national government checks itself, and each sphere checks the other', 10.5, P.mid)
  return pol5CSvg(780, 350, aria, b)
}

// Figure 4 — the electoral college arithmetic bar
const pol5CFig4 = ({ aria }: { aria: string }): string => {
  const P = c5C
  let b = ''
  b += pol5CTxt(400, 26, 'The electoral college: 538 electors', 13, P.ink, 'middle', '700')
  b += pol5CRect(60, 100, 517.5, 70, P.panel, P.teal, 2)
  b += pol5CRect(577.5, 100, 119, 70, P.white, P.amber, 2)
  b += pol5CRect(696.5, 100, 3.5, 70, P.white, P.red, 2)
  b += pol5CTxt(318, 132, '435', 14, P.ink, 'middle', '700')
  b += pol5CTxt(318, 152, 'House electors', 10.5, P.tealInk)
  b += pol5CTxt(637, 132, '100', 12, P.ink, 'middle', '700')
  b += pol5CTxt(637, 152, 'Senate', 10.5, P.ink)
  b += pol5CLine(698, 100, 698, 74, P.mid, 1.4)
  b += pol5CTxt(698, 62, '3 DC electors', 10.5, P.red)
  b += pol5CLine(381.2, 84, 381.2, 196, P.red, 1.8, '4 4')
  b += pol5CTxt(381.2, 216, '270 to win: one more than half of 538', 10.5, P.red, 'middle', '700')
  b += pol5CTxt(400, 252, '435 plus 100 plus 3: the House, the Senate, and the 3 DC electors added by the 23rd Amendment of 1961', 10.5, P.mid)
  b += pol5CTxt(400, 276, 'if no candidate reaches 270, the House of Representatives picks the president', 10.5, P.mid)
  return pol5CSvg(800, 300, aria, b)
}

// Solution figure 1 — the checks-and-balances matrix
const pol5CSol1 = ({ aria }: { aria: string }): string => {
  const P = c5C
  let b = ''
  b += pol5CRrect(20, 40, 760, 250, 6, P.white, P.ink, 1.8)
  b += pol5CLine(200, 40, 200, 290, P.sep, 1.4)
  b += pol5CLine(400, 40, 400, 290, P.sep, 1.4)
  b += pol5CLine(600, 40, 600, 290, P.sep, 1.4)
  b += pol5CLine(20, 80, 780, 80, P.sep, 1.4)
  b += pol5CLine(20, 150, 780, 150, P.sep, 1.4)
  b += pol5CLine(20, 220, 780, 220, P.sep, 1.4)
  b += pol5CTxt(110, 64, 'holds this check', 10.5, P.mid)
  b += pol5CTxt(300, 64, 'against Congress', 11.5, P.teal, 'middle', '700')
  b += pol5CTxt(500, 64, 'against the President', 11.5, P.amber, 'middle', '700')
  b += pol5CTxt(690, 64, 'against the Courts', 11.5, P.green, 'middle', '700')
  b += pol5CTxt(110, 118, 'Congress', 11.5, P.ink, 'middle', '700')
  b += pol5CTxt(300, 108, 'override by 2/3:', 10.5, P.ink, 'middle')
  b += pol5CTxt(300, 124, '290 House plus 67 Senate', 10.5, P.ink, 'middle')
  b += pol5CTxt(300, 140, 'impeachment, consent', 10.5, P.mid, 'middle')
  b += pol5CTxt(500, 108, 'the veto blocks a bill', 10.5, P.ink, 'middle')
  b += pol5CTxt(500, 124, 'until overridden', 10.5, P.ink, 'middle')
  b += pol5CTxt(500, 140, 'can convene the legislature', 10.5, P.mid, 'middle')
  b += pol5CTxt(690, 108, 'creates the lower courts', 10.5, P.ink, 'middle')
  b += pol5CTxt(690, 124, 'and can resize them', 10.5, P.ink, 'middle')
  b += pol5CTxt(690, 140, 'Senate confirms justices', 10.5, P.mid, 'middle')
  b += pol5CTxt(110, 188, 'President', 11.5, P.ink, 'middle', '700')
  b += pol5CTxt(300, 178, 'executes the statutes', 10.5, P.ink, 'middle')
  b += pol5CTxt(300, 194, 'Congress passes', 10.5, P.ink, 'middle')
  b += pol5CTxt(300, 210, 'wields the appointment power', 10.5, P.mid, 'middle')
  b += pol5CTxt(500, 178, 'self: commander of the', 10.5, P.ink, 'middle')
  b += pol5CTxt(500, 194, 'executive, a 4-year term', 10.5, P.ink, 'middle')
  b += pol5CTxt(500, 210, 'held to the election clock', 10.5, P.mid, 'middle')
  b += pol5CTxt(690, 178, 'nominates all judges', 10.5, P.ink, 'middle')
  b += pol5CTxt(690, 194, 'with Senate consent', 10.5, P.ink, 'middle')
  b += pol5CTxt(690, 210, 'vacancies are the lever', 10.5, P.mid, 'middle')
  b += pol5CTxt(110, 258, 'Courts', 11.5, P.ink, 'middle', '700')
  b += pol5CTxt(300, 248, 'judicial review of statutes', 10.5, P.ink, 'middle')
  b += pol5CTxt(300, 264, 'since Marbury, 1803', 10.5, P.ink, 'middle')
  b += pol5CTxt(300, 280, 'statutes must fit the text', 10.5, P.mid, 'middle')
  b += pol5CTxt(500, 248, 'judicial review of', 10.5, P.ink, 'middle')
  b += pol5CTxt(500, 264, 'executive action', 10.5, P.ink, 'middle')
  b += pol5CTxt(500, 280, 'no FORCE nor WILL, but judgment', 10.5, P.mid, 'middle')
  b += pol5CTxt(690, 248, 'self: decides cases', 10.5, P.ink, 'middle')
  b += pol5CTxt(690, 264, 'under life tenure', 10.5, P.ink, 'middle')
  b += pol5CTxt(690, 280, 'no purse, no sword', 10.5, P.mid, 'middle')
  b += pol5CTxt(390, 318, 'each cell names the check the row branch holds against the column branch', 10.5, P.mid)
  return pol5CSvg(780, 332, aria, b)
}

// Solution figure 2 — the Federalist 10 faction cure
const pol5CSol2 = ({ aria }: { aria: string }): string => {
  const P = c5C
  let b = ''
  b += pol5CRrect(30, 70, 300, 150, 10, P.white, P.red, 2)
  b += pol5CTxt(180, 94, 'A pure democracy', 12, P.red, 'middle', '700')
  b += pol5CTxt(180, 116, 'small territory, direct votes', 10.5, P.ink)
  b += pol5CTxt(180, 132, 'a faction can be the majority', 10.5, P.ink)
  b += pol5CTxt(180, 148, 'and sacrifice the rest', 10.5, P.ink)
  b += pol5CTxt(180, 164, 'nothing cures it but virtue', 10.5, P.mid)
  b += pol5CArrow(345, 145, 425, 145, P.ink, 2.4)
  b += pol5CRrect(440, 50, 310, 190, 10, P.white, P.teal, 2.2)
  b += pol5CTxt(595, 74, 'The republic: two cures', 12, P.tealInk, 'middle', '700')
  b += pol5CBadge(462, 94, '1', P.teal)
  b += pol5CTxt(478, 98, 'representation: delegates refine', 10.5, P.ink, 'start')
  b += pol5CTxt(478, 114, 'the views of the nation', 10.5, P.ink, 'start')
  b += pol5CBadge(462, 138, '2', P.green)
  b += pol5CTxt(478, 142, 'the extent of territory: a faction', 10.5, P.ink, 'start')
  b += pol5CTxt(478, 158, 'must grow too large to dominate', 10.5, P.ink, 'start')
  b += pol5CTxt(478, 174, 'the whole society', 10.5, P.ink, 'start')
  b += pol5CTxt(595, 204, 'factions are cured by scale, not by virtue', 10.5, P.mid)
  b += pol5CTxt(390, 278, 'Federalist 10: the danger most to be dreaded is faction, and the republic is the cure', 10.5, P.ink)
  return pol5CSvg(780, 300, aria, b)
}

// Solution figure 3 — the ratification timeline with the 9-of-13 threshold
const pol5CSol3 = ({ aria }: { aria: string }): string => {
  const P = c5C
  let b = ''
  b += pol5CLine(40, 150, 760, 150, P.ink, 2.4)
  b += pol5CDot(60, 150, P.teal, 4.5)
  b += pol5CDot(203, 150, P.amber, 5.5)
  b += pol5CDot(216, 150, P.mid, 4)
  b += pol5CDot(238, 150, P.mid, 4)
  b += pol5CDot(390, 150, P.amber, 5.5)
  b += pol5CDot(566, 150, P.mid, 4)
  b += pol5CDot(698, 150, P.mid, 4)
  b += pol5CLine(203, 66, 203, 150, P.amber, 1.8, '4 4')
  b += pol5CTxt(203, 56, '9 of 13: the government may begin', 11, P.amber, 'middle', '700')
  b += pol5CTxt(203, 76, 'New Hampshire ninth, 21 June 1788', 10.5, P.ink, 'middle', '700')
  b += pol5CLine(390, 66, 390, 150, P.amber, 1.8, '4 4')
  b += pol5CTxt(410, 96, '4 March 1789: government under the Constitution', 10.5, P.amber, 'middle', '700')
  b += pol5CTxt(238, 118, 'New York 30-27, 26 July 1788', 10.5, P.ink)
  b += pol5CTxt(60, 176, 'Delaware first', 10.5, P.tealInk, 'middle', '700')
  b += pol5CTxt(60, 192, '7 December 1787', 10.5, P.mid)
  b += pol5CTxt(216, 176, 'Virginia 89-79, 25 June 1788', 10.5, P.mid)
  b += pol5CTxt(566, 176, 'North Carolina, November 1789', 10.5, P.mid)
  b += pol5CTxt(698, 196, 'Rhode Island last, May 1790', 10.5, P.mid)
  b += pol5CTxt(400, 250, 'the ninth state crossed the Article VII threshold; the last two joined after the government already ran', 10.5, P.mid)
  return pol5CSvg(800, 280, aria, b)
}

const pol5CBlocks: any[] = [
  { kind: 'heading', text: 'A Republic Built Against Itself' },
  { kind: 'para', text: 'The American founding is the clearest case in this chapter of a constitution written against a fear. The framers feared the crowd, feared the king, feared the legislature and feared their own creation; nearly every clause of the text is a lock on one of those doors. Political science reads the founding not as a shrine but as a set of design choices made under pressure: a separation thesis borrowed from France, a failed first charter, a convention that sat through one hot Philadelphia summer, and a ratification fight fought in essays. Each choice is reconstructible, and this lesson reconstructs it.' },
  { kind: 'para', text: 'A comparative thread runs through the whole lesson, because the Indian story of 5.1 keeps answering the American one. India\u2019s Constituent Assembly sat for 2 years 11 months 18 days with 299 members and produced a 395-article text; Philadelphia sat 115 days with 55 delegates and produced seven. India polices its executive by the 15% cabinet cap and the confidence vote; the American design polices conduct by the impeachment route and leaves the cabinet\u2019s size to the president. Hold those two registers side by side and both constitutions teach better than either alone.' },
  { kind: 'callout', tone: 'definition', title: 'Separation of powers and checks and balances', text: 'Separation of powers assigns lawmaking, execution and adjudication to distinct branches held by distinct persons, so that power cannot concentrate in one set of hands. Checks and balances is the correction that follows: each branch also receives specific legal weapons against the others, so the separation is enforced by interest rather than by hope. The American text is the classic built example; Montesquieu supplied the theory, and the Federalist papers supplied the defence.' },
  { kind: 'heading', text: 'The Separation Thesis: Montesquieu to Marbury' },
  { kind: 'para', text: 'Charles-Louis de Secondat, the Baron de Montesquieu, lived sixty-six years, from 1689 to 1755, and published De l\u2019esprit des lois in 1748 at the age of fifty-nine. Its eleventh book contains the sentence the founders quoted back at themselves: when the legislative and executive powers are united in the same person, or in the same body, there can be no liberty. Montesquieu read English politics through the eyes of an admiring foreigner, saw the crown, parliament and courts as three natural kinds of power, and argued that only their separation keeps a state from sliding into tyranny. The thesis crossed the Atlantic faster than most philosophy: it was in every colonial pamphlet worth quoting.' },
  { kind: 'para', text: 'The lineage has five stops, and each one matters. First, Montesquieu\u2019s 1748 statement of the thesis. Second, the early state constitutions of 1776 to 1780, Virginia first, which tried the thesis in miniature and separated powers in their declarations of rights. Third, the Philadelphia Convention of 1787, which built the thesis into the federal frame. Fourth, Federalist 51, where Madison admitted that none of the departments would keep its place by paper alone and proposed ambition to counteract ambition. Fifth, Marbury v. Madison in 1803, which gave the courts their own stake in the arrangement by adding judicial review to the toolkit. A thesis that runs five stops in twenty-two years is not theory; it is infrastructure.' },
  { kind: 'para', text: 'One refinement matters politically. Montesquieu wanted separation; the framers wanted separation plus connection, because branches with no leverage over each other cannot defend themselves. The result was the hybrid this lesson calls checks and balances: powers are separated by function but laced together by appointment, veto, override and trial. Students who know only the tidy phrase misread the design. The American system is not three sealed boxes; it is three boxes with legal keys into each other\u2019s locks.' },
  { kind: 'heading', text: 'The Failed First Charter: the Articles of Confederation' },
  { kind: 'para', text: 'Independence came first, and with it a national charter drafted in a hurry. The Declaration of Independence was adopted on 4 July 1776, announcing the principles: unalienable rights, consent of the governed, the right to alter or abolish. The working constitution followed slower. Congress adopted the Articles of Confederation on 15 November 1777, but the Articles could not take force until every state ratified, and that took until Maryland, the thirteenth state, signed on 2 February 1781, with the government under the Articles running from 1 March 1781. The adoption-to-force gap is 1202 days, an early lesson in what unanimity costs.' },
  { kind: 'para', text: 'The Articles\u2019 weaknesses were four, and they compounded each other. Congress had no direct taxation, so it could requisition the states but not collect; the requisitions went unpaid. There was no executive arm, so the laws Congress passed had no officer to execute them and no-one to administer a national moment. There was no federal judiciary, so disputes between states and between citizens of different states had no national umpire. And amendment required unanimous consent, so reform of any single defect needed every state\u2019s agreement, which the 1202-day ratification had already shown was nearly impossible. A charter with no money, no hands, no referee and no door for repair could not survive its own peace.' },
  { kind: 'para', text: 'The trigger came in western Massachusetts. Shays\u2019 Rebellion of 1786 to 1787, led by Daniel Shays, a former army captain, saw indebted farmers shut courts and march on an arsenal while the Confederation Congress watched without money or an army to answer with. Its danger was less military than instructional: the proved inability of the national government to keep order under its own charter broke the argument for patching the Articles. Congress called a convention to revise them; the states sent delegates; and revision quietly turned into replacement.' },
  { kind: 'heading', text: 'The Convention and Ratification' },
  { kind: 'para', text: 'The convention that would replace the Articles assembled in Philadelphia in the summer of 1787, and its census is worth holding exactly. It was called to meet on 14 May 1787, but the quorum only gathered on 25 May, and the delegates sat through the summer to 17 September 1787, 115 days in all. Fifty-five delegates came from twelve states; Rhode Island, distrusting any gathering that might tighten the central government, sent none. Thirty-nine signed the finished text. Washington presided, and the oldest man in the room, Benjamin Franklin at eighty-one, lent the undertaking its one touch of comedy and gravity at once.' },
  { kind: 'para', text: 'The fight then moved to the states, and to the newspapers. Article VII fixed the threshold: ratification by nine of thirteen states would put the new constitution into force among those that accepted it, dispensing with the unanimity that had crippled the Articles. Delaware went first on 7 December 1787; New Hampshire, the ninth, crossed the line on 21 June 1788; Virginia ratified on 25 June 1788 by 89-79, and New York on 26 July 1788 by 30-27, both narrow and both decisive. Government under the Constitution began on 4 March 1789. North Carolina held out until November 1789 and Rhode Island, the lone holdout of 1787, until May 1790, the last of the thirteen.' },
  { kind: 'figure', caption: 'The path from the Articles to the Constitution: the charter gap, Shays, the 115-day convention and the 9-of-13 threshold', svg: pol5CFig1({ aria: 'Two-track timeline from the Declaration and Articles of Confederation through Shays and the convention to ratification' }) },
  { kind: 'para', text: 'The figure above compresses the whole path into two tracks, and reading it teaches the sequence better than any single date. Track one runs from the Declaration through the Articles\u2019 1202-day charter gap to Shays and the 115-day convention. Track two runs the ratification ladder against the 9-of-13 threshold, from Delaware first through New Hampshire ninth to the government of 4 March 1789. The two tracks share one lesson: the design moved because the old charter visibly failed, and it stuck because nine states, not thirteen, were enough to begin.' },
  { kind: 'para', text: 'The defence of the new text came as eighty-five essays under the name Publius, written between October 1787 and May 1788: Hamilton 51, Madison 29 and Jay 5, the count skewed by Jay\u2019s illness. The Federalist was newspaper persuasion, not a treatise, which is exactly why it survives: it answers the objections real readers raised. Alongside it ran the opposition, and its best case was Brutus No. 1, attributed to Robert Yates in 1787. Brutus read the necessary-and-proper clause together with the supremacy clause and drew the honest conclusion: those two clauses make the national government\u2019s powers elastic and its laws supreme, which is consolidated government by another name. The anti-federalist case lost the vote, but it wrote the Bill of Rights.' },
  { kind: 'callout', tone: 'historical', title: 'Publius was three men and a deadline', text: 'The Federalist ran as eighty-five essays from October 1787 to May 1788, published under the single pseudonym Publius to sound like one reasonable citizen rather than three campaigning lawyers. The tally was Hamilton 51 essays, Madison 29 and Jay 5, with illness and deadlock over New York accounting for the gaps. It persuaded contemporaries narrowly and has instructed constitutional lawyers ever since: three of its essays, Numbers 10, 51 and 78, now carry more doctrinal weight than most statutes.' },
  { kind: 'heading', text: 'The Bill of Rights and the Amendment Census' },
  { kind: 'para', text: 'The ratification bargain produced the first amendment wave. Twelve amendments were proposed on 25 September 1789 by Madison, steering the 1st Congress; ten were ratified on 15 December 1791 and stand as the Bill of Rights, with two falling by the wayside, one on apportionment and one on congressional pay. Virginia was the deciding state, the eleventh of the required three-fourths. The span from proposal to ratification is 811 days, and the anti-federalist demand that had nearly blocked the text became the text\u2019s most quoted part. The founding closed by admitting its critics into the document.' },
  { kind: 'para', text: 'The amendment census across the whole life of the text is the best single index of American rigidity. 27 amendments have been ratified in all, so 17 have followed the Bill of Rights. The slowest was the 27th Amendment, on congressional pay, proposed on 25 September 1789 with the original twelve and ratified on 7 May 1992: 74003 days, the standard 202 years, 225 days, most of it spent dormant at the states. Since 1789, more than 11,000 amendments have been proposed; 33 passed Congress, 27 were ratified, and 6 fell at the states. The gate is heavy by design, and the 5.1 comparison holds: India\u2019s Article 368 amended its text often and early; the American Article V makes each amendment a national event.' },
  { kind: 'derivation', title: 'Counting the 27th Amendment: 25 September 1789 to 7 May 1992', statement: 'The standard figure for the longest ratification is 202 years, 225 days. Derive it, and check the total of 74003 days.', steps: [
    { label: 'State the span', explanation: 'Take the two endpoints first: proposed 25 September 1789, ratified 7 May 1992, and count the run exclusive of the first day.' },
    { label: 'Take the years', explanation: 'Now, 202 years carry the span from 25 September 1789 to 25 September 1991: 202 × 365 = 73730 days, plus 48 leap days in the span, the leap years from 1792 to 1988 excepting 1800 and 1900, for 73778 days.' },
    { label: 'Take the residue', explanation: 'So, add the stretch from 25 September 1991 to 7 May 1992: 5 days of September, 31 October, 30 November, 31 December, 31 January, 29 February in the leap year, 31 March, 30 April and 7 May, which sums to 225 days.' },
    { label: 'Conclude', explanation: 'Check the sum: 73778 + 225 = 74003 days, which is the canonical 202 years, 225 days from proposal to ratification.' },
  ], result: '202 years, 225 days: 74003 days from proposal on 25 September 1789 to ratification on 7 May 1992.' },
  { kind: 'callout', tone: 'warn', title: 'Rigidity has a shadow', text: 'The census cuts both ways, and a careful reader keeps both halves. Rigidity protects the text from majorities and fashions, but it also means the constitution changes less than the country: more than 11,000 proposals have died for every 27 that passed, and 6 fell at the states even after clearing Congress. Reform energy therefore migrates into the courts and into interpretation, which is why a lesson on amendment arithmetic must end in a lesson on judicial review. The rules you cannot change by vote get changed by argument.' },
  { kind: 'heading', text: 'The Three Branches and the Five Checks' },
  { kind: 'para', text: 'The text distributes the separated powers across three articles, each with its own census. Article I creates the legislature in two halves: a House of 435 voting members, a number fixed by statute since the 1929 Reapportionment Act, elected for 2-year terms; and a Senate of 100, two per state, with 6-year terms staggered so that a third of the chamber stands for election at a time. Article II creates the presidency on a 4-year term, chosen through the electoral college. Article III creates the judiciary, and the puzzle is that it creates only the Supreme Court, leaving Congress to build every other court; the Court has had 9 justices since the Judiciary Act of 1869, eighty years after 1789, and judges hold office during good behaviour, which in practice means life tenure. The figure below draws the three boxes and the checks that lace them.' },
  { kind: 'figure', caption: 'The three branches by article, with the five checks numbered against the triangle', svg: pol5CFig2({ aria: 'Triangle of the three branches with five numbered checks and a legend of each check' }) },
  { kind: 'para', text: 'Five checks do the enforcement, and each has arithmetic attached. The president\u2019s veto stops a bill; Congress can override it by 2/3 of both chambers, 290 of the 435 House votes and 67 of the 100 Senate votes. The Senate\u2019s advice and consent shapes both branches: treaties need 2/3 of the Senate, appointments a majority. Impeachment is the removal route the comparative glance of 5.2 traced: the House impeaches, the Senate tries, and the Chief Justice presides over presidential trials, with none of four impeached presidents removed. Judicial review lets the courts void acts of the other two branches. And the Article V route lets the people move the rules themselves, the one check that outranks all the others. The comparative thread closes here: India caps its ministry at 15% of the Lok Sabha and dismisses it by confidence; the United States polices conduct through impeachment and accepts the cabinet\u2019s size as the president\u2019s affair.' },
  { kind: 'para', text: 'The two-house design is itself a check before any branch-versus-branch weapon fires. A House elected for 2-year terms answers the moment; a Senate seated in 6-year staggered thirds answers the span, so no single election can swing either chamber wholesale, let alone both. The Convention expected the Senate to cool the lower house, which is why treaties and confirmations were lodged there rather than in the larger room. Bicameralism doubles the price of any ordinary statute, and the American word for that price is deliberation. India kept the pattern for a different reason: its upper house, never dissolved, keeps continuity where the Lok Sabha keeps confidence.' },
  { kind: 'para', text: 'The electoral college deserves its own arithmetic because it decides the presidency. Its 538 electors are the sum of the two houses, 435 plus 100, plus the 3 electors the District of Columbia received through the 23rd Amendment of 1961. A majority of 270 electors wins. The figure below draws the bar, and the example beneath it works the sum.' },
  { kind: 'figure', caption: 'The electoral college arithmetic bar: 538 equals 435 plus 100 plus 3, with the 270 majority line', svg: pol5CFig4({ aria: 'Stacked bar of the electoral college showing 435 House, 100 Senate and 3 DC electors against the 270 majority line' }) },
  { kind: 'example', title: 'The electoral college by the numbers', steps: [
    'Take the components first: the House contributes 435 electors, the Senate 100, and the 23rd Amendment of 1961 gave the District of Columbia 3.',
    'Now, sum them: 435 + 100 + 3 = 538 electors in all.',
    'Check the majority rule: half of 538 is 269, and a tie or a lower count sends the choice to the House, so a candidate needs 270.',
    'Hence the working census: 538 electors, 270 to win, with every state\u2019s share equal to its whole congressional delegation.',
  ], answer: '538 electors; 270 to win, one more than half of the 435 plus 100 plus 3 total.' },
  { kind: 'heading', text: 'Judicial Review, Federalism and the Foundational Documents' },
  { kind: 'para', text: 'Judicial review is the American system\u2019s fifth stop on the Montesquieu lineage, and its story runs through Marbury v. Madison of 1803. The background was the midnight judges: the Judiciary Act of 1801 had packed the circuit courts with last-minute appointments of the outgoing administration, and one commission, Marbury\u2019s, had not been delivered. Chief Justice John Marshall ruled that Marbury had a right to his commission but that the section 13 of the Judiciary Act of 1789, on which Marbury relied, exceeded the constitution and was void. Federalist 78 had promised the judiciary would be neither FORCE nor WILL, but merely judgment; Marbury made judgment itself a branch-level power. The comparative glance from 5.1 applies exactly: India wrote judicial review into Articles 13, 32 and 226; America improvised it into the text.' },
  { kind: 'para', text: 'What made Marbury durable was Marshall\u2019s restraint. The court refused to give Marbury his commission, so Jefferson got the political outcome he wanted, and in the same breath the court claimed the power to void statutes, so the judiciary got the constitutional outcome it needed. A decision that had granted the commission would have invited defiance it had no force to answer; a decision that had granted nothing and claimed nothing would have been forgotten. The holding is remembered precisely because it traded a small remedy for a large doctrine, the classic exchange of a weak branch playing the long game.' },
  { kind: 'para', text: 'The Federalist essays do the constitutional theory. Federalist 10 names faction as the danger most to be dreaded and offers two cures: representation, which refines and enlarges the public views, and the extent of territory, which makes any single faction too large to dominate the whole. Federalist 51 turns from the people to the government itself: If men were angels, no government would be necessary, so the branches must be made to check each other, and the federal structure adds the double security of two levels each policing the other. Federalist 70 argues for energy in the executive: unity, duration and competent powers make a presidency that can act. Federalist 78 ranks the judiciary as the least dangerous branch, holding neither purse nor sword, whose judgments depend on their reasons. Four essays, one architecture.' },
  { kind: 'para', text: 'Federalism is the second axis of the design, and the 10th Amendment states it plainly: powers not delegated to the United States nor prohibited to the states are reserved to the states or to the people. The enumerated and reserved spheres have never sat still, and three cases trace their movement. McCulloch v. Maryland in 1819 upheld Congress\u2019s implied powers under the necessary-and-proper clause, barred a state from taxing the national bank, and left the sentence every student quotes: the power to tax involves the power to destroy. Gibbons v. Ogden in 1824, five years later, read the commerce clause broadly enough to reach navigation between states. United States v. Lopez in 1995 drew the first commerce-clause limit in sixty years, 171 years after Gibbons, striking a school-zone gun statute. The figure below draws the two spheres and the two arrows of drift.' },
  { kind: 'figure', caption: 'The federalism two-sphere: enumerated against reserved powers, with the McCulloch widening and the Lopez limit', svg: pol5CFig3({ aria: 'Two overlapping spheres of enumerated and reserved powers with McCulloch and Lopez arrows' }) },
  { kind: 'callout', tone: 'theorem', title: 'Marbury\u2019s holding, stated once', text: 'The holding of Marbury v. Madison has three clauses worth memorising as a theorem. Marbury had a legal right to his commission, because the signature made it complete. He had a remedy, because where there is a right there is a remedy. But the court could not grant it, because the section of the Judiciary Act of 1789 that gave the Supreme Court original jurisdiction over such requests exceeded the constitutional grant, and an act of Congress inconsistent with the constitution is void. Judicial review is not an attack on law; it is the claim that the higher law outranks it.' },
  { kind: 'table', caption: 'The nine required foundational documents of the AP course and what each contributes', head: ['Document', 'Year', 'What it contributes'], rows: [
    ['The Declaration of Independence', '4 July 1776', 'the principles: unalienable rights and consent'],
    ['The Articles of Confederation', '15 November 1777', 'the first charter and its lesson in weakness'],
    ['The Constitution with the Bill of Rights', '1787 and 1791', 'the architecture: separation, federalism, rights'],
    ['Federalist 10', '1787', 'factions and the extended republic'],
    ['Federalist 51', '1788', 'checks, ambition against ambition, double security'],
    ['Federalist 70', '1788', 'energy in the executive: unity and duration'],
    ['Federalist 78', '1788', 'the judiciary as the least dangerous branch'],
    ['Brutus No. 1', '1787', 'the anti-federalist case against consolidation'],
    ['Letter from Birmingham Jail', '16 April 1963', 'the just-law test carried into the streets'],
  ] },
  { kind: 'para', text: 'The table above is the course census, nine documents from 1776 to 1963, and the last entry matters most politically. The Letter from Birmingham Jail, written on 16 April 1963, 176 years after 1787, takes the founding\u2019s own vocabulary and turns it on the founding\u2019s failures. King\u2019s just-law line runs through Augustine and Aquinas: an unjust law is no law at all, a law that degrades personhood is out of harmony with the moral law. The civil-rights movement argued the Declaration against the statutes, which is the founding working as designed, a century and three-quarters late. Every document in the census is an argument, and arguments remain open.' },
  { kind: 'callout', tone: 'insight', title: 'One architecture, four essays', text: 'Read Federalist 10, 51, 70 and 78 as a single design document with four clauses. Federalist 10 defends the frame against the people: an extended republic cures faction. Federalist 51 defends the frame against itself: ambition counteracts ambition, and federalism doubles the security. Federalist 70 defends the frame against weakness: energy in the executive comes from unity, duration and competent powers. Federalist 78 defends the frame against its judges: the weakest branch, armed with judgment alone. Brutus No. 1 then answers all four at once, and the Bill of Rights was the compromise the exchange produced.' },
  { kind: 'callout', tone: 'exam', title: 'Where this appears in examinations', text: 'Exam-style: AP US Government Unit 1 rests directly on the nine required foundational documents in the table, so quote If men were angels and the neither FORCE nor WILL line accurately. UPSC GS2 asks the comparative-polity angle, usually against India: separation with checks against the 15% cap and confidence removal, and the making registers of 115 days against 2 years 11 months 18 days. CUET political science and UGC-NET Political Science test the Articles\u2019 four weaknesses and the McCulloch to Lopez arc. A-Level and IB Global Politics use the founding as the standard case of a constitution designed against fear.' },
  { kind: 'para', text: 'Put the lesson back together. A thesis crossed from Paris in 1748 and became a constitution in Philadelphia in 115 days; a failed charter with no money, no hands, no referee and no door for repair provided the motive; nine of thirteen states provided the consent; and eighty-five essays under one pseudonym provided the defence. The three branches that emerged check each other through a veto, a 2/3 override, advice and consent, impeachment and judicial review, and the federalism beneath them swings between McCulloch\u2019s implied powers and Lopez\u2019s limits. The census numbers are the handrails: 55 delegates, 39 signed, 9 of 13, 12 amendments proposed, 10 ratified, 27 in all, 538 electors, 270 to win. Learn the numbers and the design explains itself.' },
  { kind: 'terms', items: [
    { term: 'Separation of powers', def: 'The assignment of lawmaking, execution and adjudication to distinct branches, on Montesquieu\u2019s ground that united powers leave no liberty.' },
    { term: 'Checks and balances', def: 'The legal weapons each branch holds against the others: veto, override, advice and consent, impeachment, judicial review and the Article V route.' },
    { term: 'Articles of Confederation', def: 'The first charter, adopted 15 November 1777 and in force from 1 March 1781, lacking direct taxation, an executive, a federal judiciary and any workable amendment route.' },
    { term: 'Ratification threshold', def: 'Article VII\u2019s rule that nine of thirteen states suffice to put the Constitution in force among those ratifying, first crossed by New Hampshire on 21 June 1788.' },
    { term: 'Advice and consent', def: 'The Senate\u2019s role in appointments, by majority vote, and treaties, by 2/3 of the senators present and voting.' },
    { term: 'Electoral college', def: 'The 538 electors drawn from the two houses plus 3 for the District of Columbia under the 23rd Amendment, with 270 required to win.' },
    { term: 'Judicial review', def: 'The power established in Marbury v. Madison of 1803 to void statutes and executive acts inconsistent with the Constitution.' },
    { term: 'Enumerated powers', def: 'The federal government\u2019s powers listed in Article I, section 8, widened by the necessary-and-proper clause in McCulloch in 1819.' },
    { term: 'Reserved powers', def: 'The powers the 10th Amendment keeps with the states or the people: police, schools, local government.' },
    { term: 'Faction', def: 'Federalist 10\u2019s target: a group united by interest adverse to the rights of others, cured by representation and the extent of territory.' },
  ] },
  { kind: 'list', marker: 'roman', items: [
    'Ask what each article creates: Article I the two houses, Article II the presidency, Article III the courts.',
    'Run the census: 55 delegates from 12 states, 115 days, 39 signed, 9 of 13 to begin.',
    'Trace the checks: veto, advice and consent, impeachment, judicial review, Article V.',
    'Do the arithmetic: 538 equals 435 plus 100 plus 3, and 270 to win.',
    'Read the cases in order: Marbury 1803, McCulloch 1819, Gibbons 1824, Lopez 1995.',
    'Hold the nine documents: from the Declaration of 1776 to the Letter from Birmingham Jail of 1963.',
  ] },
  { kind: 'quiz', title: 'Quiz: the founding in five questions', items: [
    { q: 'Why did the Articles of Confederation fail, in the convention generation\u2019s own account?', options: [
      'They crowned a king with far too much power',
      'They gave Congress direct taxation, which the states refused to fund',
      'They lacked direct taxation, an executive arm, a federal judiciary and any amendment route short of unanimity',
      'They created a federal judiciary stronger than Congress',
      'They separated powers too sharply among three new branches',
    ], answer: 2, explain: 'The Articles had four compounding defects: no direct taxation, no executive arm, no federal judiciary, and amendment only by unanimous consent, a bar the 1202-day ratification had already proved nearly impossible. Shays\u2019 Rebellion of 1786 to 1787 then made the failure visible, and the convention called to revise the charter replaced it instead.' },
    { q: 'The convention sat 115 days in 1787. Which census matches the convention and its personnel?', options: [
      '55 delegates from 13 states, 39 signed, Hamilton presided',
      '74 delegates from 12 states, 39 signed, Franklin presided',
      '55 delegates from 12 states, 42 signed, Washington presided',
      '55 delegates from 12 states, 39 signed, Madison presided',
      '55 delegates from 12 states, 39 signed, Washington presided, Franklin the oldest at 81',
    ], answer: 4, explain: 'The convention met to 17 September 1787 after a quorum on 25 May, 115 days in all: 55 delegates from 12 states, since Rhode Island sent none; 39 signed; Washington presided throughout; and Franklin, 81, was the oldest delegate. The presiding officer and the state count are the classic traps.' },
    { q: 'The electoral college arithmetic is:', options: [
      '435 plus 100 plus 2, with 269 to win',
      '538 electors appointed for life, 269 to win',
      '435 plus 100 plus 5, with 272 to win',
      '435 plus 100 plus 3, with 270 to win',
      '438 electors plus 100 senators, with 270 to win',
    ], answer: 3, explain: 'The 538 electors are the House\u2019s 435, the Senate\u2019s 100, and the 3 the District of Columbia gained through the 23rd Amendment of 1961. Half of 538 is 269, so a candidate needs 270; a shortfall sends the choice to the House. Every wrong option here swaps one of the three components or the majority figure.' },
    { q: 'McCulloch v. Maryland (1819) established:', options: [
      'That the commerce clause reaches every economic activity',
      'That states may tax federal agencies they dislike',
      'That the 10th Amendment blocks all implied powers',
      'That the necessary-and-proper clause implies federal powers, and states cannot destroy them by taxation',
      'That judicial review of state statutes is unconstitutional',
    ], answer: 3, explain: 'Marshall read the necessary-and-proper clause as a grant of implied powers, let Congress charter the national bank, and barred Maryland from taxing it, because the power to tax involves the power to destroy. The broad commerce reading belongs to Gibbons v. Ogden of 1824, and the first limit to Lopez in 1995.' },
    { q: 'Federalist 78 says the judiciary holds:', options: [
      'Neither FORCE nor WILL, but merely judgment',
      'The force of the sword and the purse',
      'FORCE without WILL',
      'WILL without FORCE',
      'Neither judgment nor any independent position',
    ], answer: 0, explain: 'Hamilton\u2019s essay ranks the judiciary as the least dangerous branch: it commands neither the sword nor the purse, and depends on judgment alone, which Marbury in 1803 turned into judicial review. The phrase is canonical, public domain, and regularly tested word for word.' },
  ] },
  { kind: 'exercises', title: 'Fifteen questions on the American founding and its branches', sets: [
    { level: 'L1', questions: [
      { q: 'State Montesquieu\u2019s separation thesis and name the book and year in which it appeared.', solution: [
        'Split the thesis into its claim and its ground: when the legislative and executive powers are united in the same person or body, there can be no liberty.',
        'Take the source: De l\u2019esprit des lois, published in 1748 by Montesquieu, who lived from 1689 to 1755.',
        'Hence the thesis is that liberty survives only where lawmaking, execution and adjudication sit in separated hands.',
      ], answer: 'united legislative and executive powers leave no liberty; De l\u2019esprit des lois, 1748' },
      { q: 'List the four weaknesses of the Articles of Confederation.', solution: [
        'Split the weaknesses by function: money, hands, umpire and repair.',
        'Take them in order: no direct taxation, no executive arm, no federal judiciary, and amendment only by unanimous consent.',
        'Check how they compounded: without money the laws went unfunded, without an executive unenforced, without a judiciary unadjudicated, and without consent of all states unrepaired.',
        'Hence the Articles failed structurally, not by accident, which is why Shays\u2019 Rebellion could turn a disturbance into a trigger.',
      ], answer: 'no direct taxation, no executive, no federal judiciary, unanimous amendment' },
    ] },
    { level: 'L2', questions: [
      { q: 'Recount the convention census: length, delegates, states, signatures and the presiding officer.', solution: [
        'Split the census into its calendar and its personnel.',
        'Take the calendar: quorum 25 May 1787, adjournment 17 September 1787, 115 days in all.',
        'Take the personnel: 55 delegates from 12 states, since Rhode Island sent none; 39 signed; Washington presided; Franklin, at 81, was the oldest.',
        'Hence the whole design was written in 115 days by 55 people and accepted for signature by 39 of them.',
      ], answer: '115 days, 55 delegates from 12 states, 39 signed, Washington presiding' },
      { q: 'Give the authorship census of the Federalist papers and the name they were written under.', solution: [
        'Split the count from the pseudonym: the essays ran under the single name Publius.',
        'Take the tally: Hamilton 51 essays, Madison 29 and Jay 5.',
        'Check the total: 51 + 29 + 5 = 85 essays, published from October 1787 to May 1788.',
        'Hence eighty-five essays by three men defending one constitution have become three documents a course requires by themselves.',
      ], answer: '85 essays as Publius: Hamilton 51, Madison 29, Jay 5' },
      { q: 'Tell the story of the Bill of Rights: how many were proposed, how many ratified, when, and by how many days.', solution: [
        'Split the story into proposal and ratification.',
        'Take the proposal: 12 amendments proposed on 25 September 1789 by Madison in the 1st Congress.',
        'Check the ratification: 10 were ratified on 15 December 1791, two fell away, and Virginia was the deciding state.',
        'Hence the proposal-to-ratification span is 811 days, and the anti-federalists\u2019 price for joining the union became the text\u2019s most quoted part.',
      ], answer: '12 proposed 25 September 1789; 10 ratified 15 December 1791; 811 days' },
    ] },
    { level: 'L3', questions: [
      { q: 'Compute the 1202-day charter gap: from the adoption of the Articles on 15 November 1777 to their taking force on 1 March 1781.', solution: [
        'Take the endpoints: adopted 15 November 1777, in force 1 March 1781 after Maryland, the thirteenth state, on 2 February 1781.',
        'Now, count 15 November 1777 to 15 November 1780 as three yearly runs containing two ordinary years and one leap-year stretch: 365 + 365 + 366 = 1096 days.',
        'So, add the residue to 1 March 1781: 15 days of November, 31 December, 31 January, 28 February and 1 day of March = 106 days.',
        'Hence 1096 + 106 = 1202 days, the cost of requiring unanimous consent before the charter could even begin.',
      ], answer: '1202 days from adoption to force' },
      { q: 'Compute the override thresholds: 2/3 of the House and of the Senate.', solution: [
        'Take the rule first: a veto dies only if 2/3 of each chamber votes to override.',
        'Now, compute the House: 435 × 2/3 = 290 exactly.',
        'Check the Senate: 100 × 2/3 = 66.67, and a fraction of a senator cannot vote, so 67 senators are needed.',
        'Hence an override requires 290 House votes plus 67 Senate votes, which is why vetoes usually stand.',
      ], answer: '290 House votes and 67 Senate votes' },
      { q: 'Explain the 9-of-13 rule and place the ninth state in time.', solution: [
        'Split the rule from its use: Article VII let the new constitution take effect among the states ratifying once nine of thirteen had done so.',
        'Take the sequence: Delaware first on 7 December 1787; New Hampshire, the ninth, on 21 June 1788.',
        'Check the consequence: Virginia by 89-79 and New York by 30-27 followed within weeks, and government under the Constitution began 4 March 1789, before North Carolina in November 1789 and Rhode Island in May 1790.',
        'Hence the threshold replaced the unanimity that had stranded the Articles for 1202 days, and the union could run while its laggards considered.',
      ], answer: 'nine of thirteen states; New Hampshire ninth on 21 June 1788' },
    ] },
    { level: 'L4', questions: [
      { q: 'Fill the checks-and-balances matrix: name the specific check each branch holds against each other branch.', solution: [
        'Split the matrix by row: what Congress, the President and the Courts can each do to the other two.',
        'Take Congress\u2019s row: override by 2/3, impeachment, Senate consent against the president; creation of the lower courts and confirmation of justices against the courts.',
        'Take the other two rows: the veto and appointments against Congress and the courts; judicial review of statutes and executive action from the courts.',
        'Check the figure, which lays the cells out against all three columns: each weapon is legal, specific and owned by the row branch alone.',
        'Hence the separation is enforced by interest: no branch need trust another to restrain itself, because the weapons are written down.',
      ], answer: 'override 2/3, impeachment, consent; veto, appointments; judicial review both directions',
        figures: [{ caption: 'The checks-and-balances matrix with each branch\u2019s specific check against each column', svg: pol5CSol1({ aria: 'Matrix of checks and balances between Congress, the President and the Courts' }) }] },
      { q: 'Explain the two cures Federalist 10 offers for faction, and why a pure democracy has neither.', solution: [
        'Split the problem from the cure: a faction is a group united by an interest adverse to others\u2019 rights or the public good.',
        'Take the first cure: representation, because delegates refine and enlarge the public views beyond the local passion of the moment.',
        'Take the second cure against the figure\u2019s two panels: the extent of territory, because in an extended republic any faction must grow too large to dominate the whole.',
        'Hence a pure democracy, small and direct, lets a majority faction act unchecked, while the republic cures faction by scale rather than by virtue.',
      ], answer: 'representation plus the extent of territory cure faction; pure democracy cannot',
        figures: [{ caption: 'The Federalist 10 faction cure: pure democracy against the extended republic', svg: pol5CSol2({ aria: 'Diagram of the pure democracy and the republic with the two cures for faction' }) }] },
      { q: 'Reconstruct Marbury v. Madison: the midnight judges, the commission, the section struck, and the doctrine born.', solution: [
        'Split the case into setting, grievance and holding.',
        'Take the setting: the Judiciary Act of 1801 packed the courts with last-minute appointments, the midnight judges, as an administration left office.',
        'Take the grievance and the holding: Marbury\u2019s undelivered commission gave him a right and a remedy, but section 13 of the Judiciary Act of 1789, under which he sued, exceeded the constitution and was void.',
        'Hence the doctrine of judicial review was born in refusing relief: the court claimed the power to void statutes as the price of its modesty.',
      ], answer: 'midnight judges; section 13 of the 1789 Act struck; judicial review born' },
    ] },
    { level: 'L5', questions: [
      { q: 'Evaluate Brutus No. 1\u2019s case that the necessary-and-proper clause plus the supremacy clause mean consolidated government.', solution: [
        'Split the case into its two texts and its inference: Brutus, attributed to Robert Yates in 1787, read the necessary-and-proper clause with the supremacy clause.',
        'Take the inference: powers elastic enough to mean anything, backed by laws that override every state law, amount to consolidated government however federal the frame looks.',
        'Check the reply and the history: Publius answered that enumerated powers still bound the centre, and the Bill of Rights of 15 December 1791 was the concession the case won.',
        'Hence the anti-federalist case lost the vote and shaped the text: two centuries of McCulloch-style implied powers show Brutus read the clause better than his opponents admitted.',
      ], answer: 'the case lost the vote but won the Bill of Rights and anticipated McCulloch' },
      { q: 'Evaluate the federalism arc from McCulloch 1819 through Gibbons 1824 to Lopez 1995: which way has the boundary drifted, and what checked it?', solution: [
        'Split the arc into its three stations: implied powers, broad commerce, and the first limit.',
        'Take the first two: McCulloch in 1819 implied powers from the necessary-and-proper clause and barred state taxation of the bank, since the power to tax involves the power to destroy; Gibbons in 1824, five years later, read the commerce clause broadly.',
        'Check the limit: Lopez in 1995, 171 years after Gibbons, struck a school-zone gun statute as the first commerce-clause limit in sixty years, showing the reserved sphere of the 10th Amendment can still bite.',
        'Hence the drift has run national for most of two centuries, with the judiciary now acting as the boundary\u2019s only active maintenance crew.',
      ], answer: 'drift ran national; Lopez 1995 checked it after 171 years of Gibbons-era breadth' },
    ] },
    { level: 'L6', questions: [
      { q: 'Trace the five-stop lineage of the separation thesis and say what each stop added.', solution: [
        'Split the lineage by contribution rather than by date alone.',
        'Take the first two stops: Montesquieu\u2019s 1748 statement supplied the thesis; the state constitutions of 1776 to 1780 tried it in miniature.',
        'Take the next three: the Convention of 1787 built it into the frame; Federalist 51 added the enforcement logic that ambition must counteract ambition; Marbury in 1803 added the courts\u2019 own weapon.',
        'Hence the thesis became an enforcement architecture in twenty-two years, and every stop was necessary: without the last one, the separation depends on paper promises.',
      ], answer: 'Montesquieu, the states, the Convention, Federalist 51, Marbury' },
      { q: 'Reconstruct the ratification path against the 9-of-13 threshold and say what the laggards\u2019 delay teaches.', solution: [
        'Split the path by the threshold: before it, at it and after it.',
        'Take the before and the crossing: Delaware first on 7 December 1787, and New Hampshire, the ninth, on 21 June 1788, crossing the Article VII line drawn in the figure.',
        'Check the aftermath: Virginia by 89-79 and New York by 30-27 followed within weeks, government under the Constitution began on 4 March 1789, and North Carolina and Rhode Island joined only in November 1789 and May 1790.',
        'Hence the threshold taught the founding\u2019s last lesson: a union may run before it is complete, and laggards can be incorporated without waiting for unanimity, the very rule that stranded the Articles for 1202 days.',
      ], answer: 'Delaware first, New Hampshire ninth, government from 4 March 1789; the last two followed',
        figures: [{ caption: 'The ratification timeline with the 9-of-13 threshold line and the laggards', svg: pol5CSol3({ aria: 'Ratification timeline from Delaware through New Hampshire to Rhode Island with the threshold line' }) }] },
    ] },
  ] },
]

export const lessonPol5C: Lesson = {
  id: 'pol-american-democracy-branches',
  number: '5.3',
  title: 'Foundations of American Democracy and the Branches of Government',
  concepts: [
    'separation of powers',
    'Articles of Confederation',
    'ratification and Publius',
    'the Bill of Rights',
    'checks and balances',
    'electoral college',
    'judicial review',
    'federalism',
  ],
  objectives: [
    'State the separation thesis and follow its five-stop lineage from Montesquieu to Marbury.',
    'Reconstruct the Articles of Confederation, their four weaknesses and the 1202-day charter gap.',
    'Recount the convention and ratification census, including the 9-of-13 threshold and the anti-federalist case.',
    'Run the amendment census from the Bill of Rights to the 27th Amendment and the Article V arithmetic.',
    'Map the three branches onto their articles and compute the five checks between them.',
    'Explain judicial review and federalism through Marbury, McCulloch, Gibbons, Lopez and the foundational documents.',
  ],
  prerequisites: ['pol-state-and-sovereignty', 'pol-regimes-census'],
  sources: ['pol-ch05-ground'],
  blocks: pol5CBlocks,
}
