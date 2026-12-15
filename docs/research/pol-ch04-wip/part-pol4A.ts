import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* seat A palette — the DLD slate 11-hex set ONLY (pol census law)     */
/* ------------------------------------------------------------------ */
const c4A = {
  ink: '#1e293b',
  mid: '#64748b',
  teal: '#059669',
  tealInk: '#334155',
  amber: '#d97706',
  orange: '#7c3aed',
  red: '#dc2626',
  green: '#2563eb',
  panel: '#e2e8f0',
  panel2: '#e2e8f0',
  sep: '#94a3b8',
  faint: '#94a3b8',
  white: '#ffffff',
  paper: '#ffffff',
}
const f4A = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r4A = (v: number): number => Math.round(v * 10) / 10

const pol4ATxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c4A.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r4A(x)}" y="${r4A(y)}" font-family="${f4A}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const pol4ALine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c4A.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r4A(x1)}" y1="${r4A(y1)}" x2="${r4A(x2)}" y2="${r4A(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const pol4ADot = (x: number, y: number, color = c4A.ink, r = 4): string =>
  `<circle cx="${r4A(x)}" cy="${r4A(y)}" r="${r}" fill="${color}"/>`

const pol4ARrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r4A(x)}" y="${r4A(y)}" width="${r4A(w)}" height="${r4A(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol4ARect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8, rad = 0): string =>
  `<rect x="${r4A(x)}" y="${r4A(y)}" width="${r4A(w)}" height="${r4A(h)}"${rad ? ` rx="${r4A(rad)}"` : ''} fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol4AArrow = (x1: number, y1: number, x2: number, y2: number, color = c4A.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return pol4ALine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r4A(x2)},${r4A(y2)} ${r4A(bx + px * 4.5)},${r4A(by + py * 4.5)} ${r4A(bx - px * 4.5)},${r4A(by - py * 4.5)}" fill="${color}"/>`
}

const pol4ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* F1 — the four models' ladder, 1762 to 1992 */
const pol4AFig1 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol4ARect(6, 6, 688, 426, c4A.paper, c4A.green, 1.6, 12))
  p.push(pol4ATxt(350, 32, 'the democracy ladder: four models, four charters', 13.5, c4A.tealInk, 'middle', '700'))
  const spine = 210
  p.push(pol4ALine(90, spine, 610, spine, c4A.ink, 2.6))
  const nodes: Array<[number, string, string, string]> = [
    [110, '1762', 'direct', 'Rousseau'], [250, '1861', 'representative', 'Mill'],
    [390, '1942', 'the minimalist floor', 'Schumpeter'], [540, '1970', 'participatory', 'Pateman'],
  ]
  nodes.forEach((n) => {
    p.push(`<circle cx="${n[0]}" cy="${spine}" r="17" fill="${c4A.paper}" stroke="${c4A.teal}" stroke-width="2.2"/>`)
    p.push(pol4ATxt(n[0], spine + 3.5, n[1], 10.5, c4A.tealInk, 'middle', '700'))
    p.push(pol4ATxt(n[0], spine - 28, n[2], 10.5, c4A.ink, 'middle', '700'))
    p.push(pol4ATxt(n[0], spine + 30, n[3], 9.5, c4A.mid, 'middle'))
  })
  p.push(pol4ALine(560, spine - 17, 600, 120, c4A.mid, 2.2))
  p.push(`<circle cx="610" cy="108" r="17" fill="${c4A.paper}" stroke="${c4A.red}" stroke-width="2.2"/>`)
  p.push(pol4ATxt(610, 111.5, '1992', 10.5, c4A.red, 'middle', '700'))
  p.push(pol4ATxt(610, 82, 'deliberative', 10.5, c4A.ink, 'middle', '700'))
  p.push(pol4ATxt(610, 66, 'Habermas', 9.5, c4A.mid, 'middle'))
  p.push(pol4ARect(40, 274, 300, 56, c4A.panel, c4A.sep, 1.8, 10))
  p.push(pol4ATxt(190, 296, '1762 → 1861: the scale turn', 11, c4A.ink, 'middle', '700'))
  p.push(pol4ATxt(190, 314, '99 years from the village assembly to the nation-state', 9.5, c4A.mid, 'middle'))
  p.push(pol4ARect(360, 274, 300, 56, c4A.panel, c4A.sep, 1.8, 10))
  p.push(pol4ATxt(510, 296, '1942 → 1970 → 1992: the quality turns', 11, c4A.ink, 'middle', '700'))
  p.push(pol4ATxt(510, 314, 'the floor defended, then the ceiling rebuilt', 9.5, c4A.mid, 'middle'))
  p.push(pol4ARect(40, 356, 620, 60, c4A.panel, c4A.sep, 1.8, 10))
  p.push(pol4ATxt(350, 378, 'the ladder\u2019s law: each model answers ONE question — who acts, and through what instrument', 11, c4A.tealInk, 'middle', '700'))
  p.push(pol4ATxt(350, 400, 'direct = the citizen\u2019s vote itself · representative = the elected proxy · minimalist = the elite race · participatory/deliberative = the citizen\u2019s voice', 9.5, c4A.mid, 'middle'))
  return pol4ASvg(700, 440, aria, p.join(''))
}

/* F2 — Weber's legitimacy triangle */
const pol4AFig2 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol4ARect(6, 6, 688, 406, c4A.paper, c4A.green, 1.6, 12))
  p.push(pol4ATxt(350, 32, 'Weber\u2019s triangle: three wells obedience drinks from', 13, c4A.tealInk, 'middle', '700'))
  p.push(`<circle cx="350" cy="200" r="96" fill="${c4A.panel}" stroke="${c4A.ink}" stroke-width="2.4"/>`)
  p.push(pol4ATxt(350, 196, 'the order', 12, c4A.tealInk, 'middle', '700'))
  p.push(pol4ATxt(350, 214, 'that holds', 12, c4A.tealInk, 'middle', '700'))
  p.push(pol4ARect(64, 76, 180, 52, c4A.paper, c4A.teal, 2, 8))
  p.push(pol4ATxt(154, 96, 'TRADITIONAL', 11, c4A.tealInk, 'middle', '700'))
  p.push(pol4ATxt(154, 114, 'sanctity of age-old rule', 9.5, c4A.mid, 'middle'))
  p.push(pol4AArrow(200, 118, 268, 158, c4A.teal, 2.2))
  p.push(pol4ARect(444, 76, 180, 52, c4A.paper, c4A.amber, 2, 8))
  p.push(pol4ATxt(534, 96, 'CHARISMATIC', 11, c4A.amber, 'middle', '700'))
  p.push(pol4ATxt(534, 114, 'one leader\u2019s gift', 9.5, c4A.mid, 'middle'))
  p.push(pol4AArrow(488, 118, 424, 158, c4A.amber, 2.2))
  p.push(pol4ARect(254, 306, 192, 52, c4A.paper, c4A.red, 2, 8))
  p.push(pol4ATxt(350, 326, 'LEGAL-RATIONAL', 11, c4A.red, 'middle', '700'))
  p.push(pol4ATxt(350, 344, 'the office, not the person', 9.5, c4A.mid, 'middle'))
  p.push(pol4AArrow(350, 300, 350, 268, c4A.red, 2.2))
  p.push(pol4ARect(40, 242, 190, 46, c4A.panel, c4A.sep, 1.6, 8))
  p.push(pol4ATxt(135, 260, 'examples: the court, the sultanate', 9.5, c4A.ink, 'middle'))
  p.push(pol4ATxt(135, 276, 'obedience to the custom', 9, c4A.mid, 'middle'))
  p.push(pol4ARect(470, 242, 190, 46, c4A.panel, c4A.sep, 1.6, 8))
  p.push(pol4ATxt(565, 260, 'examples: the founder, the movement', 9.5, c4A.ink, 'middle'))
  p.push(pol4ATxt(565, 276, 'obedience to the mission', 9, c4A.mid, 'middle'))
  p.push(pol4ARect(296, 368, 400, 0, c4A.paper, c4A.sep, 0))
  p.push(pol4ATxt(540, 386, 'the modern state runs on the third well', 10, c4A.tealInk, 'middle', '700'))
  p.push(pol4ATxt(160, 386, 'Economy and Society, 1922', 9.5, c4A.mid, 'middle'))
  return pol4ASvg(700, 420, aria, p.join(''))
}

/* F3 — the input/output legitimacy ledger */
const pol4AFig3 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol4ARect(6, 6, 688, 396, c4A.paper, c4A.green, 1.6, 12))
  p.push(pol4ATxt(350, 32, 'the ledger legitimacy runs on: two inflows, one crisis', 13, c4A.tealInk, 'middle', '700'))
  p.push(pol4ARect(40, 60, 290, 128, c4A.panel, c4A.teal, 2, 10))
  p.push(pol4ATxt(185, 86, 'INPUT LEGITIMACY', 11.5, c4A.tealInk, 'middle', '700'))
  p.push(pol4ATxt(185, 108, 'government BY the people', 10.5, c4A.ink, 'middle', '700'))
  p.push(pol4ATxt(185, 128, 'the process asks: were you heard?', 10, c4A.mid, 'middle'))
  p.push(pol4ATxt(185, 148, 'elections · consultations · assemblies', 9.5, c4A.mid, 'middle'))
  p.push(pol4ATxt(185, 168, 'Governing in Europe, Scharpf 1999', 9, c4A.mid, 'middle'))
  p.push(pol4ARect(370, 60, 290, 128, c4A.panel, c4A.amber, 2, 10))
  p.push(pol4ATxt(515, 86, 'OUTPUT LEGITIMACY', 11.5, c4A.amber, 'middle', '700'))
  p.push(pol4ATxt(515, 108, 'government FOR the people', 10.5, c4A.ink, 'middle', '700'))
  p.push(pol4ATxt(515, 128, 'the results ask: did it work for you?', 10, c4A.mid, 'middle'))
  p.push(pol4ATxt(515, 148, 'growth · welfare · security · delivery', 9.5, c4A.mid, 'middle'))
  p.push(pol4ATxt(515, 168, 'Governing in Europe, Scharpf 1999', 9, c4A.mid, 'middle'))
  p.push(pol4AArrow(185, 192, 300, 244, c4A.teal, 2.2))
  p.push(pol4AArrow(515, 192, 400, 244, c4A.amber, 2.2))
  p.push(pol4ARect(150, 248, 400, 66, c4A.paper, c4A.red, 2.2, 10))
  p.push(pol4ATxt(350, 272, 'the performance crisis: one inflow fails, the other is taxed', 11, c4A.red, 'middle', '700'))
  p.push(pol4ATxt(350, 296, 'weak input → results carry the load · weak output → the mandate withers', 10, c4A.ink, 'middle'))
  p.push(pol4ARect(40, 330, 620, 46, c4A.panel, c4A.sep, 1.8, 10))
  p.push(pol4ATxt(350, 350, 'the 2024 anchors: EIU average 5.17 (the 2006 base 5.52), Freedom House\u2019s 19th decline year, V-Dem\u2019s 72%', 10, c4A.ink, 'middle'))
  p.push(pol4ATxt(350, 368, 'both inflows strained at once — the ledger\u2019s line items, priced in 4.2\u2019s census', 9.5, c4A.mid, 'middle'))
  return pol4ASvg(700, 410, aria, p.join(''))
}

/* F4 — the polyarchy map */
const pol4AFig4 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol4ARect(6, 6, 688, 416, c4A.paper, c4A.green, 1.6, 12))
  p.push(pol4ATxt(350, 32, 'the polyarchy map: contestation × participation (Dahl 1971)', 13, c4A.tealInk, 'middle', '700'))
  p.push(pol4ARect(90, 70, 460, 280, c4A.paper, c4A.ink, 2, 0))
  p.push(pol4ALine(90, 210, 550, 210, c4A.sep, 1.6, '6 5'))
  p.push(pol4ALine(320, 70, 320, 350, c4A.sep, 1.6, '6 5'))
  p.push(pol4ATxt(180, 108, 'CLOSED HEGEMONY', 10.5, c4A.red, 'middle', '700'))
  p.push(pol4ATxt(180, 126, 'neither dimension', 9.5, c4A.mid, 'middle'))
  p.push(pol4ATxt(455, 108, 'COMPETITIVE OLIGARCHY', 10.5, c4A.amber, 'middle', '700'))
  p.push(pol4ATxt(455, 126, 'contestation only', 9.5, c4A.mid, 'middle'))
  p.push(pol4ATxt(180, 322, 'INCLUSIVE HEGEMONY', 10.5, c4A.mid, 'middle', '700'))
  p.push(pol4ATxt(180, 340, 'participation only', 9.5, c4A.mid, 'middle'))
  p.push(pol4ATxt(455, 322, 'POLYARCHY', 11.5, c4A.teal, 'middle', '700'))
  p.push(pol4ATxt(455, 340, 'both dimensions high', 9.5, c4A.mid, 'middle'))
  p.push(pol4ADot(110, 150, c4A.red, 6))
  p.push(pol4ADot(490, 140, c4A.amber, 6))
  p.push(pol4ADot(115, 290, c4A.mid, 6))
  p.push(pol4ADot(480, 300, c4A.teal, 7))
  p.push(pol4ATxt(320, 58, '↑ contestation — the openness of the contest', 10, c4A.ink, 'middle'))
  p.push(pol4ATxt(590, 214, 'participation', 10, c4A.ink, 'middle'))
  p.push(pol4ATxt(590, 230, '→ the share who may act', 9, c4A.mid, 'middle'))
  p.push(pol4ARect(50, 358, 600, 46, c4A.panel, c4A.sep, 1.6, 8))
  p.push(pol4ATxt(350, 376, 'the eight requirements live in the top-right cell — elected officials, free elections, inclusive suffrage, the right to run,', 9, c4A.tealInk, 'middle'))
  p.push(pol4ATxt(350, 392, 'expression · alternative information · associational autonomy · and the offices that actually govern are the elected ones', 9, c4A.tealInk, 'middle'))
  return pol4ASvg(700, 430, aria, p.join(''))
}

/* S1 — the Gettysburg triad */
const pol4ASol1 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol4ARect(6, 6, 588, 196, c4A.paper, c4A.sep, 1.6, 10))
  p.push(pol4ATxt(294, 30, 'the Gettysburg triad, 1863 — three questions, one test', 12, c4A.tealInk, 'middle', '700'))
  const chips: Array<[number, string, string, string]> = [
    [110, 'OF the people', 'the source', 'who owns the authority'],
    [294, 'BY the people', 'the process', 'who acts and how'],
    [478, 'FOR the people', 'the output', 'whose benefit it serves'],
  ]
  chips.forEach((ch) => {
    p.push(pol4ARect(ch[0] - 88, 56, 176, 74, c4A.panel, c4A.teal, 1.8, 8))
    p.push(pol4ATxt(ch[0], 80, ch[1], 11, c4A.tealInk, 'middle', '700'))
    p.push(pol4ATxt(ch[0], 100, ch[2], 9.5, c4A.ink, 'middle'))
    p.push(pol4ATxt(ch[0], 118, ch[3], 8.5, c4A.mid, 'middle'))
  })
  p.push(pol4ATxt(294, 158, 'a regime can pass one leg and fail another — the triad is the chapter\u2019s scoring sheet', 10, c4A.ink, 'middle'))
  p.push(pol4ATxt(294, 178, '87 years after the 1776 Declaration', 9, c4A.mid, 'middle'))
  return pol4ASvg(600, 210, aria, p.join(''))
}

/* S2 — the Citizens' Assembly pipeline */
const pol4ASol2 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol4ARect(6, 6, 588, 210, c4A.paper, c4A.sep, 1.6, 10))
  p.push(pol4ATxt(294, 30, 'the deliberative instrument on the day: Ireland, 2016–2018', 12, c4A.tealInk, 'middle', '700'))
  const stages: Array<[number, string, string]> = [
    [110, 'the sortition', '99 members drawn'],
    [294, 'the hearing year', '2016–18 evidence rounds'],
    [478, 'the vote', '25 May 2018 · 66.4% yes'],
  ]
  stages.forEach((st, i) => {
    p.push(pol4ARect(st[0] - 88, 56, 176, 66, c4A.panel, i === 2 ? c4A.teal : c4A.sep, 1.8, 8))
    p.push(pol4ATxt(st[0], 82, st[1], 10.5, c4A.tealInk, 'middle', '700'))
    p.push(pol4ATxt(st[0], 104, st[2], 9, c4A.ink, 'middle'))
    if (i < 2) p.push(pol4AArrow(st[0] + 88, 88, st[0] + 106, 88, c4A.ink, 2.2))
  })
  p.push(pol4ATxt(294, 152, 'assembly 99 + the chair → the recommendations → the referendum — three months of hearing, one day of deciding', 9.5, c4A.ink, 'middle'))
  p.push(pol4ATxt(294, 172, 'the pipeline\u2019s law: deliberation first, decision second — the reverse is the plebiscite', 9.5, c4A.amber, 'middle'))
  p.push(pol4ATxt(294, 192, 'the 2016–18 window = 2 years, the sortition floor 99 + 1 chair', 9, c4A.mid, 'middle'))
  return pol4ASvg(600, 224, aria, p.join(''))
}

/* S3 — the legitimacy ledger scored on a headline */
const pol4ASol3 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol4ARect(6, 6, 588, 216, c4A.paper, c4A.sep, 1.6, 10))
  p.push(pol4ATxt(294, 30, 'scoring a headline on the ledger: four verdict chips', 12, c4A.tealInk, 'middle', '700'))
  p.push(pol4ARect(40, 48, 508, 44, c4A.panel, c4A.sep, 1.6, 8))
  p.push(pol4ATxt(294, 68, 'headline: "growth holds, but the consultation row was cancelled this year"', 10, c4A.ink, 'middle', '700'))
  p.push(pol4ATxt(294, 84, 'one inflow up, one inflow down — score both before judging', 9, c4A.mid, 'middle'))
  const rows: Array<[number, string, string, string]> = [
    [110, 'output strong', 'results delivered', 'teal'],
    [294, 'input weak', 'the process was skipped', 'red'],
    [478, 'net verdict', 'resilient but hollowing', 'amber'],
  ]
  rows.forEach((rw) => {
    p.push(pol4ARect(rw[0] - 88, 108, 176, 60, c4A.panel, rw[3] === 'teal' ? c4A.teal : rw[3] === 'red' ? c4A.red : c4A.amber, 1.8, 8))
    p.push(pol4ATxt(rw[0], 130, rw[1], 10.5, c4A.tealInk, 'middle', '700'))
    p.push(pol4ATxt(rw[0], 150, rw[2], 8.5, c4A.ink, 'middle'))
  })
  p.push(pol4ATxt(294, 196, 'the scoring law: name the inflow, cite the line item, then the verdict — never the reverse', 9.5, c4A.amber, 'middle'))
  return pol4ASvg(600, 230, aria, p.join(''))
}

const pol4ABlocks: any[] = [
  { kind: 'heading', text: 'The Question of Democracy' },
  { kind: 'para', text: 'Aristotle opened the census with a distinction that has never been retired: rule by the many in the common interest is a constitutional form — the polity — while the same many ruling for their own section alone is its deviant twin, the democracy of the oligarchs\u2019 fears. The distinction carries a claim most readers miss on the first pass: how many rule is not the moral question; in whose interest they rule is. The chapter\u2019s four seats run on exactly that distinction. Democracy is not defined by headcount but by the interest the process serves, and every modern debate about models, legitimacy, parties and pressure is a debate about how to make the process serve the common interest at scale.' },
  { kind: 'para', text: 'Abraham Lincoln compressed the claim into ten words at Gettysburg in 1863 — government of the people, by the people, for the people — and the compression is a test, not a slogan. "Of" fixes the source: authority belongs to the people, not to God\u2019s deputy or the party\u2019s gene. "By" fixes the process: the people must be the actors, directly or through instruments they authorise. "For" fixes the output: the arrangement must serve them, not extract from them. A regime can pass one leg and fail another; scoring all three is the first analytical habit this chapter builds.' },
  { kind: 'para', text: 'The modern problem is scale. Rousseau argued in The Social Contract (1762) that legitimate law can only be made by the whole people assembled — sovereignty cannot be represented, he wrote, for the same reason a will cannot be delegated. That argument is airtight in a canton and unusable in a nation of millions. Mill\u2019s Considerations on Representative Government (1861) — 99 years later — accepted the scale fact and redirected the argument: democracy is compatible with representation if the representative assembly is chosen by the citizens and remains continuously answerable to them. The two texts are the ladder\u2019s first two rungs, and every seat of this chapter stands on one of them.' },
  { kind: 'figure', caption: 'The four democracy models as a ladder of charters: Rousseau\u2019s 1762 assembly, Mill\u2019s 1861 representative turn, Schumpeter\u2019s 1942 minimalist floor, then the participatory and deliberative rebuilds.', svg: pol4AFig1({ aria: 'Timeline from 1762 to 1992 with nodes for direct representative minimalist and participatory democracy models' }) },
  { kind: 'para', text: 'The direct model is not a museum piece: Switzerland runs it continuously at federal scale, and the running reveals its operating requirements. A federal law passes through parliament, but 50,000 citizen signatures gathered within 100 days force a referendum on it — the facultative referendum, in force since 1874; and 100,000 signatures within 18 months launch a constitutional initiative that the people may adopt against the parliament\u2019s own preference — the popular initiative, in force since 1891. The two devices price the model\u2019s true infrastructure: a signature-collection system that works, an electorate with the habit of deciding, and a public sphere where the case for and against has been made before the vote. The register\u2019s lesson generalises: direct instruments are only as good as the deliberation and the machinery beneath them.' },
  { kind: 'para', text: 'The ladder\u2019s third rung is the shock. Joseph Schumpeter, writing Capitalism, Socialism and Democracy in 1942 at age 59, inverted the idealist tradition: democracy is not a method for discovering the common good; it is "that institutional arrangement for arriving at political decisions in which individuals acquire the power to decide by means of a competitive struggle for the people\u2019s vote". The voters do not rule; they choose who rules. Elites compete, the ballot is the market, and the common good is not an input but an output of the race. The definition scandalised democrats and disarmed dictators\u2019 critics at once: it stripped the word "democracy" of perfectionism so it could survive contact with actual politics.' },
  { kind: 'para', text: 'Carole Pateman\u2019s Participation and Democratic Theory (1970) reopened what Schumpeter had closed. She reread Rousseau\u2019s psychological claim — participation educates and integrates the citizen — against the minimalist\u2019s empirical thinness: a citizen who only chooses between teams every five years is not a democratic animal but a spectator with a ticket. The participatory model demands real decision spaces at work and in local government, on the theory that the capacity for self-rule is a muscle that only develops under exercise. Jürgen Habermas\u2019s deliberative turn (Between Facts and Norms, 1992) rebuilt the ceiling in communication terms: legitimate decisions are those all affected could accept in a fair discourse — the quality of the talk, not just the count of the hands, is the democratic variable.' },
  { kind: 'callout', tone: 'definition', title: 'Democracy — the working definition this chapter carries', text: 'Democracy is the institutional arrangement in which public authority derives from, is exercised through, and remains answerable to the citizens\u2019 own judgement — of, by and for the people — with the four models naming the different instruments (assembly, proxy, elite race, deliberative forum) through which the three legs are carried. The definition is deliberately instrument-neutral: the models disagree about the instrument, not about the source or the purpose.' },
  { kind: 'para', text: 'Read the four models as answers to one question — who acts, and through what instrument. The direct model answers: the citizens themselves, in the assembly and the referendum. The representative model: elected proxies, continuously authorised and dismissible. The minimalist model: competing elites, with the citizens\u2019 vote as the selection device. The participatory and deliberative models: the citizens\u2019 own voice and judgement, exercised in workplaces, assemblies and structured talks that feed public decision. Each model trades something — the direct model trades scale, the representative trades presence, the minimalist trades depth, the participatory trades speed — and the trades are the material of the examination question.' },
  { kind: 'terms', items: [
    { term: 'Direct democracy', def: 'the model in which citizens decide policy themselves in the assembly or by referendum, without intermediaries — Rousseau\u2019s 1762 charter and the Swiss and referendum registers' },
    { term: 'Representative democracy', def: 'the model in which citizens elect proxies who legislate and remain answerable between elections — Mill\u2019s 1861 charter' },
    { term: 'The minimalist (competitive-elitist) model', def: 'Schumpeter\u2019s 1942 definition: democracy as elite competition for the people\u2019s vote — the voters choose, they do not rule' },
    { term: 'Participatory democracy', def: 'Pateman\u2019s 1970 rebuild: decision spaces in work and locality so the capacity for self-rule develops through exercise' },
    { term: 'Deliberative democracy', def: 'Habermas\u2019s 1992 rebuild: legitimacy flows from decisions all affected could accept in fair discourse — the quality of talk is the variable' },
    { term: 'Legitimacy', def: 'the belief that an order\u2019s commands deserve obedience — the currency every model spends and every regime hoards' },
    { term: 'Input legitimacy', def: 'Scharpf\u2019s 1999 ledger line: rule is legitimate because those affected were heard in the making — government BY the people' },
    { term: 'Output legitimacy', def: 'Scharpf\u2019s second line: rule is legitimate because it delivers results people accept — government FOR the people' },
    { term: 'Polyarchy', def: 'Dahl\u2019s 1971 operational name for modern democracy: contestation plus participation, carried by eight institutional requirements' },
    { term: 'Sortition', def: 'selection by lot — the citizens\u2019-assembly device that fills a chamber with ordinary members rather than elected or appointed ones' },
  ] },
  { kind: 'heading', text: 'Legitimacy: The Three Wells' },
  { kind: 'para', text: 'A regime can survive without love but not without legitimacy — the belief, held widely enough, that its commands deserve obedience. Max Weber\u2019s typology in Economy and Society (published posthumously in 1922, two years after his death) named three wells obedience drinks from. Traditional authority rests on the sanctity of immemorial custom: the sultanate, the court, the patriarch\u2019s chair. Charismatic authority rests on devotion to one leader\u2019s exceptional gift — the founder, the prophet, the revolutionary — and is structurally unstable because it dies with the leader unless routinised into an office or a party. Legal-rational authority rests on the legality of enacted rules and the right of those elevated to office under them: obedience goes to the office, not the person, and the modern state is built on this well.' },
  { kind: 'para', text: 'The charismatic well deserves one more minute, because its instability is the modern history\u2019s engine. Weber\u2019s term for the only cure is routinisation: the leader\u2019s gift, which by definition cannot be inherited, is converted into something that can — an office with succession rules, a party with a machine, a dynasty with a family name. Every founding generation faces the conversion, and the choice it makes decides whether the regime stabilises or shatters at the first succession. The legal-rational well\u2019s deepest advantage is therefore not moral but structural: it converts authority from a person\u2019s property into an institution\u2019s function, and institutions are the only things in politics that survive their makers.' },
  { kind: 'figure', caption: 'Weber\u2019s three wells of legitimacy — traditional, charismatic and legal-rational — each with its source of obedience and its characteristic fragility.', svg: pol4AFig2({ aria: 'Triangle diagram of Weber three legitimacy types traditional charismatic legal rational' }) },
  { kind: 'para', text: 'The typology\u2019s power is diagnostic. Ask of any command: why did people obey? If the answer is "because it was always thus", the well is traditional. If "because he alone can", the well is charismatic — and the succession question is the regime\u2019s exposed nerve. If "because the rule so provides and the office-holder was duly chosen", the well is legal-rational — and the regime\u2019s health can be audited office by office. Modern representative democracy is the legal-rational case carried to its completion: every authority is an office, every office is filled by a process the citizens authorise, and every occupant is replaceable without disturbing the order. That replaceability is precisely what charismatic systems cannot engineer.' },
  { kind: 'para', text: 'Fritz Scharpf\u2019s Governing in Europe (1999) split the modern ledger into two lines. Input legitimacy asks whether those affected were heard in the making of the decision — government by the people, in the participation register. Output legitimacy asks whether the decision delivered results people can accept — government for the people, in the performance register. The split is not academic: different failures demand different repairs. A government with strong output but hollow input (results delivered, process skipped) drifts toward technocracy — rule by the competent without the consent. A government with strong input but failing output (the mandate honoured, delivery collapsed) drifts toward the performance crisis, where the mandate withers because nothing it promised arrives.' },
  { kind: 'figure', caption: 'The input/output ledger: two inflows of legitimacy, their characteristic failure modes, and the 2024 anchors that price the current crisis.', svg: pol4AFig3({ aria: 'Ledger diagram with input legitimacy and output legitimacy flowing into a crisis box' }) },
  { kind: 'callout', tone: 'insight', title: 'The crisis is a ledger event, not a mood', text: 'The contemporary performance crisis — EIU\u2019s 2024 global average of 5.17, the lowest since the index began in 2006; Freedom House\u2019s 19th consecutive year of decline; V-Dem\u2019s finding that 72% of the world\u2019s people now live in autocracies — is best read as a double-entry problem: the input line thinned (consultation cancelled, opposition squeezed) precisely while the output line was taxed (pandemic, inflation, war). A ledger framework explains why the crisis does not present as one symptom: some regimes fail on input, some on output, and the repairs point in opposite directions.' },
  { kind: 'heading', text: 'The Polyarchy Threshold' },
  { kind: 'para', text: 'Schumpeter\u2019s market analogy is worth pricing because his critics priced it back. In the minimalist frame the politician is the entrepreneur, votes are the currency, and the competitive struggle disciplines the winners exactly as consumer choice disciplines firms: a governing elite that performs badly is beaten by the opposition\u2019s better offer. Dahl\u2019s reply, developed through Polyarchy (1971) and his studies of New Haven, accepts the analogy\u2019s core — contestation does discipline — but refuses its thinness: an election held once is a market day; a democracy is a market town, with the information, association and speech that keep the market honest between market days. That refusal is the eight requirements\u2019 origin story: they are the infrastructure the market day presupposes.' },
  { kind: 'para', text: 'Robert Dahl\u2019s Polyarchy (1971) gave the modern study its operational floor. Two dimensions do all the work: contestation — how open the competition for power is — and participation — how large the share of the population entitled to act is. Crossing both thresholds at once yields polyarchy, his name for what the twentieth century called democracy; crossing one without the other yields the map\u2019s other cells. Closed hegemony: neither. Competitive oligarchy: the contest open but the franchise narrow. Inclusive hegemony: everyone votes, no one contests. The map does the work of dozens of case studies: a regime\u2019s type is its coordinates, and its trajectory is a path across the plane.' },
  { kind: 'figure', caption: 'Dahl\u2019s polyarchy map: contestation against participation, the four regime cells, and the eight institutional requirements that populate the top-right corner.', svg: pol4AFig4({ aria: 'Two by two map of contestation and participation with four regime types' }) },
  { kind: 'para', text: 'The eight requirements are the audit sheet. Elected officials: the officers who matter are chosen by election. Free and fair elections: the contest is genuinely open. Inclusive suffrage: substantially all adults may vote. The right to run for office: substantially all adults may stand. Freedom of expression: citizens may speak without fear of punishment on matters of politics. Alternative information: sources exist and are legally protected. Associational autonomy: citizens may form parties and interest groups. And the offices that actually govern are the ones elected — the requirement most often quietly breached, since it is possible to elect a parliament that governs nothing. The map\u2019s two axes are famous; the eighth requirement is the audit\u2019s sharpest tooth.' },
  { kind: 'derivation', title: 'From the competitive struggle to the minimalist floor', statement: 'From Schumpeter\u2019s 1942 definition, the institutional minimum follows in five moves.', steps: [
    { label: 'Start', explanation: 'Start with the definition: individuals acquire the power to decide by means of a competitive struggle for the people\u2019s vote — Capitalism, Socialism and Democracy, 1942.' },
    { label: 'Extract', explanation: 'Ask what the definition requires institutionally: an open contest (candidates may enter and compete) and a free selection (the voters may reject).' },
    { label: 'Observe', explanation: 'Observe what it does NOT require: no particular level of participation between elections, no deliberative quality, no substantive equality beyond the formal contest.' },
    { label: 'Conclude', explanation: 'Conclude: the minimalist floor is exactly two conditions — contestation among elites plus the people\u2019s capacity to remove them — which is Dahl\u2019s contestation axis with participation reduced to the choosing.' },
    { label: 'Hence', explanation: 'Hence the minimalist model is not an alternative to polyarchy but its floor: Dahl\u2019s eight requirements are the floor plus the ceiling the critics demand.' },
  ], result: 'The minimalist floor = open elite contest + voter-controlled removal; the eight-requirement audit is the floor plus the ceiling.' },
  { kind: 'table', head: ['Model', 'Charter (year)', 'Who acts, through what', 'The trade it pays'], rows: [
    ['Direct', 'Rousseau, The Social Contract (1762)', 'the citizens themselves — assembly, referendum', 'scale: unusable past the canton'],
    ['Representative', 'Mill, Considerations on Representative Government (1861)', 'elected proxies, continuously answerable', 'presence: the citizen\u2019s voice filtered'],
    ['Minimalist', 'Schumpeter, Capitalism, Socialism and Democracy (1942)', 'competing elites; the vote as selection', 'depth: participation reduced to choosing'],
    ['Participatory', 'Pateman, Participation and Democratic Theory (1970)', 'the citizen\u2019s voice in work and locality', 'speed: decision by many hands is slow'],
    ['Deliberative', 'Habermas, Between Facts and Norms (1992)', 'all affected, in fair discourse', 'time: talk before decision, always'],
  ] },
  { kind: 'para', text: 'The table is the seat\u2019s spine in one view. Note the trade column\u2019s honesty: no model escapes paying — each buys its advantage with a real cost, and the examination question is almost always which cost a given reform bill accepts. The modern settlement, as seat D\u2019s groups register will show, is not one model but a portfolio: the representative core carrying the mandate, the participatory and deliberative instruments grafted where scale allows, and the minimalist floor guarding the whole against the drift to closure.' },
  { kind: 'para', text: 'James Madison\u2019s Federalist No. 10 (1787) supplies the representative model\u2019s deepest American argument, and the chapter\u2019s standing comparative glance. Pure democracy, Madison wrote — a society of citizens who assemble and administer government in person — "can admit of no cure for the mischiefs of faction". The republic (representation) does cure it: pass a faction\u2019s passion through a chosen body of citizens whose wisdom may "best discern the true interest of their country". The argument is Burke\u2019s trustee doctrine in institutional dress, and it prices the trade the representative model makes: distance from the voter\u2019s heat, purchased at the cost of the voter\u2019s presence. The Anti-Federalist reply — that distance breeds a class apart — is the participatory critique\u2019s first American voice.' },
  { kind: 'example', title: 'Classify three instruments by the model they carry', steps: [
    'Take the instrument: a national referendum on a constitutional amendment — the citizens decide the question themselves; no proxy intervenes.',
    'Classify: direct democracy in its plebiscitary form — the source and process legs pass, but the output leg depends on whether the deliberation before the vote was real.',
    'Take the second instrument: a citizens\u2019 assembly by sortition — 99 ordinary members, hearing evidence for two years, then recommending; the referendum only confirms.',
    'Classify: the deliberative-participatory hybrid — sortition buys representativeness, the hearing buys the quality of talk, and the confirmatory vote buys legitimacy.',
    'Take the third instrument: a five-yearly parliamentary election between two broad coalitions, campaigns brief, no consultation between.',
    'Classify: the minimalist model\u2019s pure case — contestation strong, participation thin, deliberation near zero; Schumpeter\u2019s floor exactly.',
    'Hence the three instruments are not "more or less democratic" on one scale: they load the three Gettysburg legs differently, and the scoring is per leg.',
  ], answer: 'Referendum = direct (plebiscitary); sortition assembly + confirmatory vote = deliberative-participatory; bare two-coalition election = minimalist.' },
  { kind: 'para', text: 'Ireland\u2019s Citizens\u2019 Assembly is the deliberative model\u2019s showcase instrument and worth pinning precisely. Ninety-nine members were selected by lot from the electoral roll, with a chairperson appointed; over 2016–2018 they heard evidence, cross-examined advocates, and voted recommendations — most famously on the constitutional ban on abortion. The recommendations went to the people in the referendum of 25 May 2018, carried at 66.4% yes. The pipeline — deliberation first, decision second — is the model\u2019s whole point, and its contrast with the plebiscite (decision first, deliberation never) is the sharpest diagnostic in the modern toolkit.' },
  { kind: 'para', text: 'India\u2019s ground carries the same registers at a different scale. The Gram Sabha — the village assembly of all registered voters created as the bedrock of the 73rd Constitutional Amendment (1992) — is the direct-participatory model institutionalised in the panchayat tier; the parliamentary tier is the representative model at continental scale; and the 2024 general election priced both: 97.97 crore electors on the roll, a 65.79% certified turnout, 64.64 crore votes polled across seven phases from 19 April to 1 June — the largest coordinated representative instrument ever run. The deliberative register remains the youngest: standing assemblies by sortition are not yet part of India\u2019s practice, which is exactly the kind of gap this book\u2019s comparative glances exist to name.' },
  { kind: 'para', text: 'India\u2019s participatory register has a showcase of its own. The People\u2019s Plan Campaign of 1996 — Kerala\u2019s experiment in devolving planning to the panchayat and municipal tiers — committed around 35% of the state\u2019s plan funds to local-government planning in its first year, with ward assemblies drafting the projects and the gram sabha auditing them; the share rose in later rounds. The campaign\u2019s lesson for the models census is double-edged: participation scaled to hundreds of assemblies was real, and its deliberative quality varied with the training, facilitation and information each assembly received — the same infrastructure point Switzerland\u2019s signature machinery makes, priced in a development register.' },
  { kind: 'callout', tone: 'historical', title: 'From Aristotle\u2019s census to Lincoln\u2019s triad', text: 'The two oldest and newest texts of this lesson — Aristotle\u2019s Politics (the many ruling for the common interest) and Lincoln\u2019s 1863 address (of, by, for) — bracket the whole tradition. Aristotle names the purpose test; Lincoln names the three legs it splits into. Schumpeter (1942) passes the source and process legs to the elite race; Pateman (1970) and Habermas (1992) rebuild the depth leg. Nothing since 1863 has improved the triad as a scoring sheet.' },
  { kind: 'callout', tone: 'warn', title: 'The plebiscitary drift', text: 'A warning the census teaches: the direct model\u2019s plebiscitary form — decision without deliberation — is the easiest instrument for a strong executive to capture. A referendum staged after the fact, with the option set controlled from above and no fair discourse, passes the "by the people" leg on the count while failing it on the process. The 1930s exhibited the drift at its worst; modern practice guards with the deliberative-first pipeline. Score the instrument by its pipeline, not its turnout.' },
  { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'UPSC CSE GS-II prices the "salient features of representative democracy" and the comparison of direct and representative instruments; UGC-NET Political Science Unit 1 carries the models\u2019 charter texts (Schumpeter\u2019s 1942 definition is a recurring MCQ anchor), Weber\u2019s three legitimacy types, and Dahl\u2019s polyarchy dimensions; CUET political science asks the models at definition depth; A/IB-level politics prices the legitimacy debate and the deliberative turn. Exam-style drill: given a headline, name the model, name the failing leg, name the ledger line — three marks, three sentences.' },
  { kind: 'para', text: 'One terminological discipline before the handoff: the models cut across the institutional forms, and the examination penalises the conflation. Presidential and parliamentary, majoritarian and consociational, unitary and federal — these are cuts about HOW the representative instrument is organised, and they are priced in their own seats (chapters 5 and 7 of this book carry the institutional depth). The models of this lesson are cuts about WHO acts and through what instrument of popular judgement. A country can be parliamentary-minimalist (the pre-war British reading), presidential-delegative, or panchayat-participatory; the pairings are orthogonal. Keeping the two grids apart is the difference between a precise answer and a vague one — the first habit the examiner prices, and the habit the chapter\u2019s remaining three seats will exercise on regimes, on elections and on pressure respectively.' },
  { kind: 'heading', text: 'The Crisis Read: Four Headlines, Four Failures' },
  { kind: 'para', text: 'The performance crisis is best learned by scoring real-shaped headlines on the ledger. One: "the parliament elected with a record 97.97 crore electors on the roll and a 65.79% turnout" — the input line strong, the process leg carried by scale; the output line is open. Two: "the consultative committee\u2019s hearings cancelled for the third year" — the input line failing while output may still hold: the technocratic drift. Three: "growth at the promised rate, the mandate\u2019s delivery audit passes" — output strong; the input line must be checked before congratulating. Four: "the opposition\u2019s candidates barred and the state media\u2019s wall built" — both Dahl\u2019s contestation axis and the expression requirement failing at once: the closed-hegemony drift. Four headlines, four different repairs — the point of the census.' },
  { kind: 'para', text: 'The chapter\u2019s remaining seats price the census\u2019s consequences. Seat B audits the regimes the data classifies — democratic, authoritarian, hybrid — with the third wave\u2019s rise and the reverse wave\u2019s grind. Seat C prices the representative instrument\u2019s machinery: representation theories, voting behaviour, parties and the systems they form. Seat D opens the pressure register: the groups and movements that act where the ballot\u2019s five-year rhythm does not reach. The through-line is Lincoln\u2019s triad: every seat audits one leg more finely.' },
  { kind: 'quiz', items: [
    { q: 'Schumpeter\u2019s 1942 definition makes democracy essentially an arrangement in which', options: [
      'the common good is discovered by deliberation of all citizens',
      'sovereignty is exercised by the assembled people and cannot be represented',
      'legitimate decisions are those all affected could accept in fair discourse',
      'individuals acquire the power to decide by a competitive struggle for the people\u2019s vote',
      'the workplace and the locality are the primary decision spaces',
    ], answer: 3,
      explain: 'Option 3 is the verbatim core of the competitive-elitist definition from Capitalism, Socialism and Democracy. Option 0 is the deliberative model\u2019s promise (Habermas 1992); option 1 is Rousseau\u2019s 1762 direct model — he explicitly denied sovereignty could be represented; option 2 is the discourse-theory formula for legitimacy; option 4 is Pateman\u2019s 1970 participatory charter. The distractors are precisely the other rungs of the ladder.' },
    { q: 'Weber\u2019s three legitimacy types are', options: [
      'legal-rational, traditional and charismatic',
      'input, output and throughput',
      'monarchy, aristocracy and polity',
      'contestation, participation and representation',
      'majoritarian, consociational and plebiscitary',
    ], answer: 0,
      explain: 'Option 0 is Weber\u2019s triad from Economy and Society (posthumous 1922): obedience to enacted rules and offices, to immemorial custom, and to one leader\u2019s exceptional gift. Option 1 is Scharpf\u2019s ledger vocabulary (1999) — a different framework; option 2 is Aristotle\u2019s regime census; option 3 is Dahl\u2019s polyarchy axes; option 4 is a party-system taxonomy. Each distractor is a real framework from a different seat of this chapter — which is exactly how the examination sets the trap.' },
    { q: 'On Dahl\u2019s map, a regime with high participation but negligible contestation is a', options: [
      'competitive oligarchy', 'polyarchy', 'closed hegemony', 'hybrid regime in Linz\u2019s sense', 'inclusive hegemony',
    ], answer: 4,
      explain: 'Inclusive hegemony is everyone entitled to act but no real contest — the vote exists, the choice does not. Option 0 is the reverse cell (contestation without inclusion); option 1 needs BOTH dimensions high; option 2 fails both; option 3 is Linz\u2019s later census vocabulary, not a cell on Dahl\u2019s two-axis map. The cell-swap is the standard error: fix the axes first, then read the cell.' },
    { q: 'Scharpf\u2019s input/output split prices a government that delivers results but skips consultation as', options: [
      'legitimate on both lines', 'failing on output, holding on input', 'holding on output, failing on input — the technocratic drift',
      'charismatic in Weber\u2019s sense', 'an inclusive hegemony',
    ], answer: 2,
      explain: 'Output legitimacy holds because results arrive; input legitimacy fails because the affected were not heard — and the named drift is toward technocracy, rule by the competent without consent. Option 0 ignores the skipped process; option 1 inverts the ledger; option 3 misapplies Weber\u2019s typology, which classifies the source of obedience, not the balance of process and delivery; option 4 misreads Dahl\u2019s map, where participation without contestation is a different pathology. The ledger\u2019s two lines must be scored separately.' },
    { q: 'Ireland\u2019s Citizens\u2019 Assembly pipeline (2016–2018) demonstrates the deliberative model because', options: [
      'sortition produced 99 ordinary members who deliberated before the decision was confirmed by vote',
      'the referendum\u2019s 66.4% yes margin was unusually high',
      'the assembly replaced the parliament for two years',
      'the government adopted the recommendations without any vote',
      'the members were elected on a party list',
    ], answer: 0,
      explain: 'The pipeline is the model: sortition (99 by lot + chair), the 2016–18 evidence process, recommendations, THEN the 25 May 2018 confirmatory referendum — deliberation first, decision second. Option 1 cites a real number but the margin is not the mechanism; option 3 is the plebiscitary drift the pipeline exists to prevent; option 2 and option 4 are false on the design — the assembly complemented parliament and its members were drawn, not elected. The 66.4% result was carried by the process, not the other way round.' },
  ] },
  { kind: 'exercises', sets: [
    { level: 'L1', questions: [
      { q: 'State Lincoln\u2019s triad and name the leg each phrase pins.', solution: [
        'Setup: the Gettysburg Address of 19 November 1863, 87 years after the 1776 Declaration.',
        'State the triad: government OF the people — the source leg (authority belongs to the people); BY the people — the process leg (the people are the actors, directly or through authorised instruments); FOR the people — the output leg (the arrangement serves them).',
        'Check: any regime can be scored per leg — the triad is a scoring sheet, not a slogan.',
      ], answer: 'Of = source, by = process, for = output — the three legs every model loads differently.' },
      { q: 'Name Weber\u2019s three legitimacy types and one example each.', solution: [
        'Take the triad in order.',
        '(1) Traditional — obedience to immemorial custom (the sultanate, the court). (2) Charismatic — obedience to one leader\u2019s exceptional gift (the founder, the revolutionary). (3) Legal-rational — obedience to enacted rules and duly filled offices (the modern state).',
        'Check: the third well is where replaceability lives — the office outlives the officer.',
      ], answer: 'Traditional, charismatic, legal-rational.' },
    ] },
    { level: 'L2', questions: [
      { q: 'Compute the three ladder gaps: Rousseau\u2019s charter to Mill\u2019s, Schumpeter\u2019s to Pateman\u2019s, Pateman\u2019s to Habermas\u2019s.', solution: [
        'Now, subtract each pair of charter years.',
        '1861 − 1762 = 99 years — the scale turn from the assembled people to the representative assembly.',
        '1970 − 1942 = 28 years — from the minimalist floor to the participatory rebuild.',
        '1992 − 1970 = 22 years — from participation to the deliberative ceiling.',
      ], figures: [{ caption: 'The four charters on one ruler: 1762, 1861, 1942, 1970, 1992 — the ladder this chapter climbs.', svg: pol4ASol2({ aria: 'Timeline 1762 1861 1942 1970 1992 with the three computed gaps' }) }], answer: '99, 28 and 22 years.' },
      { q: 'A minister defends skipping the consultative rounds because "the results speak for themselves". Rule on the defence using the ledger.', solution: [
        'Split the claim into its ledger lines: the results claim prices output legitimacy; the skipped rounds price input legitimacy.',
        'Apply Scharpf\u2019s 1999 split: the two lines are independent — strength on one does not pay the other\u2019s deficit.',
        'Conclude: the defence is a category error; results can justify the policy\u2019s content, never the process\u2019s omission — the technocratic drift.',
      ], answer: 'Rejected: output strength never pays input debt — both lines score.' },
      { q: 'State Dahl\u2019s two dimensions and the eight requirements\u2019 shared function.', solution: [
        'The dimensions: contestation — how open the competition is; participation — how inclusive the share entitled to act is.',
        'The eight requirements: elected officials; free and fair elections; inclusive suffrage; the right to run; expression; alternative information; associational autonomy; the governing offices actually elected.',
        'Their shared function: they are the audit sheet for the top-right cell of the map — the operational floor the word "polyarchy" names.',
      ], answer: 'Contestation + participation; the eight requirements are the polyarchy audit.' },
    ] },
    { level: 'L3', questions: [
      { q: 'Derive the minimalist floor from Schumpeter\u2019s definition in four moves.', solution: [
        'Start: the definition — power acquired through a competitive struggle for the people\u2019s vote.',
        'Extract the institutional minimum: an open contest among elites plus a selection device the voters control.',
        'Note the absences: no requirement of inter-election participation, deliberative quality, or substantive equality.',
        'Conclude: the floor is contestation + the people\u2019s removal power — Dahl\u2019s contestation axis with participation reduced to choosing; the eight requirements are the floor plus the demanded ceiling.',
      ], figures: [{ caption: 'The minimalist floor against the polyarchy audit: the floor\u2019s two conditions sit at the base of the eight.', svg: pol4ASol1({ aria: 'Two stacked bars showing the minimalist floor and the eight requirement audit' }) }], answer: 'Two conditions — open elite contest and voter-controlled removal; everything else is ceiling.' },
      { q: 'Why does charismatic legitimacy pose a succession problem the other two wells do not?', solution: [
        'Weber\u2019s typology locates each well\u2019s authority in a different object: custom, the person, the office.',
        'Custom survives its bearers by definition; the office survives its officer because the rule fills it anew.',
        'The charismatic well is the person — when the person dies, falls, or merely ages, the authority has no object to inherit; hence routinisation (into party, dynasty or office) is the only stabiliser, and the succession is the regime\u2019s exposed nerve.',
      ], answer: 'Because charismatic authority inheres in the person; only routinisation stabilises it.' },
      { q: 'Score the 2024 Indian general election on the triad with one line per leg.', solution: [
        'Source leg: 97.97 crore electors on the ECI roll — authority formally of the people.',
        'Process leg: seven phases from 19 April to 1 June 2024, 65.79% certified turnout, 64.64 crore votes — the largest representative instrument ever run, by the people through proxies.',
        'Output leg: not settled by the election itself — the mandate\u2019s delivery is the government\u2019s term-long audit; the election only opens the ledger.',
      ], answer: 'Source and process legs carried at scale; the output leg remains the term\u2019s open audit.' },
    ] },
    { level: 'L4', questions: [
      { q: 'Madison\u2019s Federalist No. 10 and Pateman\u2019s 1970 theory disagree about distance. Reconstruct the disagreement and price both sides.', solution: [
        'Madison (1787): pure democracy admits no cure for faction; representation — the chosen body\u2019s refined view — is the cure; distance is the feature.',
        'Pateman (1970): the capacity for self-rule is a muscle that atrophies without exercise; distance starves the muscle; participation at work and locality is the cure.',
        'Price both: Madison buys stability at the cost of the citizen\u2019s development; Pateman buys development at the cost of speed and scale.',
        'Hence the modern settlement is a hybrid — the representative core with participatory and deliberative instruments grafted where scale allows.',
      ], answer: 'Madison prices distance as the faction-cure; Pateman prices it as the capacity-starver — the hybrid is the settlement.' },
      { q: 'A country scores: elections regular and competitive, suffrage universal, but the elected offices that govern are few and the real power sits in appointed bodies. Diagnose with the audit.', solution: [
        'Run Dahl\u2019s audit: suffrage and competition pass — the first four requirements read green.',
        'Find the breach: the eighth requirement — the offices that actually govern are not the elected ones.',
        'Diagnose: a façade polyarchy — the map\u2019s top-right coordinates with the audit\u2019s sharpest tooth pulled; the diagnosis names the repair (elect the governing offices or subordinate the appointed ones).',
      ], answer: 'Eighth-requirement breach: elected decoration over appointed power — facade polyarchy.' },
      { q: 'Build the deliberative-first pipeline for a divisive constitutional question and identify the two points where plebiscitary capture is possible.', solution: [
        'Stage 1 — sortition: fill the assembly by lot (the Ireland pattern: 99 + chair), so the option-set is not authored by the contest\u2019s winners.',
        'Stage 2 — deliberation: evidence rounds with cross-examination of all sides; recommendations voted by the assembly.',
        'Stage 3 — decision: a confirmatory referendum AFTER the process.',
        'Capture point one: the option-set and the question wording, if authored by the executive before sortition — guard with an independent question commission.',
        'Capture point two: the sequencing, if the vote is held before or during deliberation — guard with a legal rule fixing vote-after-process.',
      ], figures: [{ caption: 'The deliberative-first pipeline scored: sortition, hearing, vote — with the two capture points ringed.', svg: pol4ASol2({ aria: 'Three stage pipeline sortition hearing vote with capture points marked' }) }], answer: 'Sortition → deliberation → confirmatory vote; capture lives at the wording and at the sequencing.' },
    ] },
    { level: 'L5', questions: [
      { q: 'The EIU 2024 rows read: average 5.17 (base 5.52 in 2006), 45% of world population in a democracy, 39% under authoritarian rule, 15% hybrid. Show what this distribution implies for the legitimacy ledger.', solution: [
        'Compute the implied base: 45 + 39 + 15 = 99 — rounding accounts for the residual one point.',
        'Read the trend: 5.17 against the 2006 base of 5.52 is a fall of 0.35 points over 18 years, and against 2023\u2019s 5.23 a fall of 0.06 in one year.',
        'Implication one: the largest population block (39%) is outside polyarchy entirely — the output leg is run by non-democratic instruments.',
        'Implication two: the hybrid band (15%) is where the ledger\u2019s two lines are most likely split — input fails while output is defended — which is precisely the technocratic-performance mixture.',
        'Hence the ledger crisis is structural, not a mood: the distribution\u2019s centre of gravity has moved down the index since the 2006 base.',
      ], figures: [{ caption: 'The three population blocks of 2024 as a single bar: 45 in a democracy, 15 hybrid, 39 authoritarian.', svg: pol4ASol3({ aria: 'Single stacked bar of 45 15 39 population split with ledger verdicts' }) }], answer: '99-point split, a 0.35-point fall from the base, and a hybrid band living the split-ledger pathology.' },
      { q: 'A colleague claims Schumpeter and Habermas are "the same theory with different dates". Repair the claim.', solution: [
        'Locate the disagreement: the two theories disagree about WHERE democratic quality is produced.',
        'Schumpeter (1942): quality lives in the contest — open elite competition and the voters\u2019 removal power; talk is downstream noise.',
        'Habermas (1992): quality lives in the discourse — decisions are legitimate only if all affected could accept them in fair deliberation; the contest is downstream of the talk.',
        'Hence they are counter-frames, not the same frame at different dates: the minimalist prices the market, the deliberative prices the forum — and Pateman\u2019s participation sits between them as the muscle-building register.',
      ], answer: 'Counter-frames: Schumpeter prices the contest, Habermas the discourse — the dates are the least of it.' },
    ] },
    { level: 'L6', questions: [
      { q: 'Design an audit that would catch a facade polyarchy in real time, using at least four of Dahl\u2019s eight requirements, and defend its design against the objection that "elections are the only observable".', solution: [
        'Build the audit on the eighth requirement first: enumerate the offices with real decision power; check each is filled by election or is legally subordinate to an elected office — this is the facade\u2019s tell.',
        'Add expression and alternative information: measure the legal protection and plurality of sources on political matters — the precondition of an informed choosing.',
        'Add associational autonomy: check the registration and dissolution rules for parties and groups — the facade\u2019s usual soft control point.',
        'Defend against the objection: elections alone are observable but insufficient by the definition — Schumpeter\u2019s floor needs contestation AND removal, and the audit\u2019s four lines are exactly what makes removal real; an observable that cannot detect facade democracy is measuring the wrong variable.',
      ], answer: 'Audit the eighth requirement plus expression, information and association; elections alone cannot see the facade.' },
      { q: 'Can a regime be legitimate on Scharpf\u2019s ledger while failing Dahl\u2019s audit? Construct the case honestly, then price its stability.', solution: [
        'Construct: a caretaker technocracy — no competitive elections (audit fails at contestation and the eighth requirement) but strong output: inflation low, services delivered, courts honest (output line strong).',
        'Check the input line: with the process closed, input legitimacy is near zero; the regime\u2019s legitimacy rests on performance alone.',
        'Price the stability: output-based legitimacy is hostage to shocks — a recession, a war, a pandemic — because the ledger has no second line to fall back on; the 2008 and 2020 shocks are the natural experiments.',
        'Hence: possible in the short run, unstable in the long run — the ledger\u2019s two lines are risk-hedges, and single-line legitimacy is unhedged.',
      ], answer: 'Yes, short-run; no, stable long-run — single-line legitimacy is unhedged against shocks.' },
    ] },
  ],
},
]

export const lessonPol4A: Lesson = {
  id: 'pol-democracy-models-legitimacy',
  number: '4.1',
  title: 'Democracy\u2019s Models and Legitimacy',
  concepts: ['direct democracy', 'representative democracy', 'the minimalist model', 'participatory democracy', 'deliberative democracy', 'Weber\u2019s legitimacy types', 'input and output legitimacy', 'polyarchy'],
  objectives: [
    'reconstruct the four democracy models from their charter texts (1762, 1861, 1942, 1970, 1992)',
    'state Schumpeter\u2019s 1942 definition and derive the minimalist floor\u2019s two conditions',
    'run Weber\u2019s three-well typology as a diagnostic on any command\u2019s obedience',
    'score any headline on Scharpf\u2019s input/output ledger and name the failure mode',
    'apply Dahl\u2019s two dimensions and eight requirements as a working audit',
    'price the 2024 democracy-data rows (EIU, Freedom House, V-Dem) on the ledger',
  ],
  prerequisites: ['pol-authority-and-legitimacy', 'pol-power-and-its-faces'],
  sources: ['pol-ch04-ground'],
  blocks: pol4ABlocks,
}
