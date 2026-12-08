import type { Lesson, Block } from '../../../src/data/library/types'

/* part-wh602 — seat 6.2 'America and France' (HSS RUN 10, task 10-2, orchestrator-solo
 * after three empty agent deaths — the RUN 9 wh504 precedent). Staged saves: helpers +
 * figures first, then the body sections, then quiz + exercises + the lesson export. */

const c62 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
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
const openingBlocks: Block[] = [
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
const termsBlocks: Block[] = [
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
const formulaBlocks: Block[] = [
  { kind: 'formula', name: 'the treaty ladder', latex: '1776 - 1765 = 11,  1783 - 1776 = 7', note: 'eleven years from the Stamp Act to the Declaration, seven from the Declaration to recognition — the American arc\u2019s spans' },
  { kind: 'formula', name: 'the convention clock', latex: '115 = 6 + 30 + 31 + 31 + 17', note: 'Philadelphia in session May 25 to September 17, 1787 — 55 delegates, 39 signatures, 70.9 percent' },
  { kind: 'formula', name: 'the Terror ledger', latex: '16,594 + ~10,000, ~300,000 arrested, 325 days', note: 'the emergency\u2019s exact cost, September 5, 1793 to Thermidor July 27-28, 1794 — the revolution\u2019s honest bill' },
  { kind: 'formula', name: 'the retreat funnel', latex: '450,000 crossed, ~112,000 returned, ~24.9%', note: 'the Neman on June 24, Moscow 82 days in, the retreat after 35 days in the city — the empire\u2019s overreach priced in men' },
  { kind: 'formula', name: 'the Hundred Days', latex: '110 = 11 + 30 + 31 + 30 + 8', note: 'March 20 to July 8, 1815 — the return, the last campaign, Waterloo nine days after Vienna\u2019s Final Act' },
]

/* ---- 9. quiz ---- */
const quizBlocks: Block[] = [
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

const exerciseBlocks: Block[] = [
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
    ...openingBlocks,
    ...americanBlocks,
    ...constitutionBlocks,
    ...estatesBlocks,
    ...terrorBlocks,
    ...napoleonBlocks,
    ...comparisonBlocks,
    ...termsBlocks,
    ...formulaBlocks,
    ...quizBlocks,
    ...exerciseBlocks,
  ],
}
