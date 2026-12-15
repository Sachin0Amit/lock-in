import type { Chapter, Lesson } from '../../../types'

/**
 * Political Science — chapter 4 "Democracy and Representation"
 * (OPENED + CLOSED COMPLETE by the EXAM-GAP LANE RUN 24 fire, 2026-12-16,
 * the ALL-SUBJECTS rotation slot 6's fourth visit — ch.1 closed COMPLETE in
 * run 6-resume, ch.2 in RUN 15, ch.3 in RUN 20; the hss-lane collision check
 * NEGATIVE at STATE time: the sibling holds world-history ch.8; the two
 * registry-debris titles in the old ch.4 plan leave with the shipped chapter
 * as named leak lines — civil-liberties ground to ch.6, the American
 * foundations glance to ch.5, the RPA's salient features to ch.7 — the HSS
 * run-13 and pol run-20 precedents).
 *
 * THE PIN REGISTER: docs/research/pol-ch04-wip/pin_check_pol4.py
 * (112/112 GREEN, run BEFORE any prose — the four keys probed FREE against
 * the live library census by the orchestrator's key probes before the pin).
 * Engine law held: all four engines green before assembly (A 65/65; B
 * 81/81; C 82/82; D 79/79). The assembler keeps each seat's prefixed
 * helpers (pol4A..pol4D) and its own palette consts (c4A..c4D); the shipped
 * lesson objects are byte-pass-through from the parts. The official ground:
 * the EIU Democracy Index 2024 campaign page, the Freedom House FITW 2025
 * and 2026 releases, the V-Dem Democracy Reports 2025 and 2026, the ECI/PIB
 * 2024 Lok Sabha granular release, the IDEA and India.gov.in 2024 result
 * pages, and the UPSC CDS notice for the registry rider (SOURCE_LOG
 * run-24 block).
 */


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


/* ------------------------------------------------------------------ */
/* seat B palette — the DLD slate 11-hex set ONLY (pol census law)     */
/* ------------------------------------------------------------------ */
const c4B = {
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
const f4B = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r4B = (v: number): number => Math.round(v * 10) / 10

const pol4BTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c4B.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r4B(x)}" y="${r4B(y)}" font-family="${f4B}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const pol4BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c4B.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r4B(x1)}" y1="${r4B(y1)}" x2="${r4B(x2)}" y2="${r4B(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const pol4BDot = (x: number, y: number, color = c4B.ink, r = 4): string =>
  `<circle cx="${r4B(x)}" cy="${r4B(y)}" r="${r}" fill="${color}"/>`

const pol4BRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r4B(x)}" y="${r4B(y)}" width="${r4B(w)}" height="${r4B(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol4BRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8, rad = 0): string =>
  `<rect x="${r4B(x)}" y="${r4B(y)}" width="${r4B(w)}" height="${r4B(h)}"${rad ? ` rx="${r4B(rad)}"` : ''} fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol4BArrow = (x1: number, y1: number, x2: number, y2: number, color = c4B.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return pol4BLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r4B(x2)},${r4B(y2)} ${r4B(bx + px * 4.5)},${r4B(by + py * 4.5)} ${r4B(bx - px * 4.5)},${r4B(by - py * 4.5)}" fill="${color}"/>`
}

const pol4BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* F1 — Huntington's three waves and their reversals */
const pol4BFig1 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol4BRect(6, 6, 688, 426, c4B.paper, c4B.green, 1.6, 12))
  p.push(pol4BTxt(350, 32, 'the democratic tide: three waves, two reversals (Huntington 1991)', 13.5, c4B.tealInk, 'middle', '700'))
  const spine = 190
  p.push(pol4BLine(60, spine, 640, spine, c4B.ink, 2.8))
  const ticks: Array<[number, string]> = [
    [110, '1828'], [230, '1926'], [280, '1943'], [390, '1962'], [490, '1974'], [610, '1991'],
  ]
  ticks.forEach((t) => {
    p.push(pol4BLine(t[0], spine - 5, t[0], spine + 5, c4B.ink, 2.2))
    p.push(pol4BTxt(t[0], spine - 20, t[1], 10, c4B.tealInk, 'middle', '700'))
  })
  p.push(pol4BRrect(90, 118, 140, 40, 8, c4B.panel, c4B.teal, 1.8))
  p.push(pol4BTxt(160, 134, 'wave 1 (98 years)', 10, c4B.tealInk, 'middle', '700'))
  p.push(pol4BTxt(160, 150, '1828–1926: the first tide', 9, c4B.mid, 'middle'))
  p.push(pol4BRrect(262, 118, 128, 40, 8, c4B.panel, c4B.amber, 1.8))
  p.push(pol4BTxt(326, 134, 'wave 2 (19 years)', 10, c4B.amber, 'middle', '700'))
  p.push(pol4BTxt(326, 150, '1943–1962: the postwar tide', 9, c4B.mid, 'middle'))
  p.push(pol4BRrect(470, 118, 170, 40, 8, c4B.panel, c4B.red, 1.8))
  p.push(pol4BTxt(555, 134, 'wave 3: 1974 → open', 10, c4B.red, 'middle', '700'))
  p.push(pol4BTxt(555, 150, 'Portugal first, then the South', 9, c4B.mid, 'middle'))
  p.push(pol4BArrow(230, 108, 262, 108, c4B.red, 2, '4 3'))
  p.push(pol4BLine(230, 128, 262, 128, c4B.red, 2, '4 3'))
  p.push(pol4BTxt(246, 98, 'reverse 1: 1922–42', 8.5, c4B.red, 'middle', '700'))
  p.push(pol4BArrow(390, 108, 470, 108, c4B.red, 2, '4 3'))
  p.push(pol4BLine(390, 128, 470, 128, c4B.red, 2, '4 3'))
  p.push(pol4BTxt(430, 98, 'reverse 2: 1958–75', 8.5, c4B.red, 'middle', '700'))
  p.push(pol4BRect(70, 214, 150, 52, c4B.paper, c4B.teal, 2, 8))
  p.push(pol4BTxt(145, 234, 'the Carnation node', 10.5, c4B.tealInk, 'middle', '700'))
  p.push(pol4BTxt(145, 252, '25 April 1974 — wave 3\u2019s start', 9, c4B.mid, 'middle'))
  p.push(pol4BArrow(145, 214, 440, 172, c4B.teal, 2))
  p.push(pol4BRect(250, 214, 190, 52, c4B.paper, c4B.sep, 2, 8))
  p.push(pol4BTxt(345, 234, 'the book\u2019s anchor', 10.5, c4B.ink, 'middle', '700'))
  p.push(pol4BTxt(345, 252, 'The Third Wave, 1991 = 17 years on', 9, c4B.mid, 'middle'))
  p.push(pol4BRect(458, 214, 190, 52, c4B.paper, c4B.amber, 2, 8))
  p.push(pol4BTxt(553, 234, 'the reverse-wave law', 10.5, c4B.amber, 'middle', '700'))
  p.push(pol4BTxt(553, 252, 'each wave has paid a give-back', 9, c4B.mid, 'middle'))
  p.push(pol4BRect(40, 292, 620, 112, c4B.panel, c4B.sep, 1.8, 10))
  p.push(pol4BTxt(350, 318, 'the arithmetic the census carries: wave 1 = 1926 − 1828 = 98 years; wave 2 = 1962 − 1943 = 19 years', 10.5, c4B.ink, 'middle', '700'))
  p.push(pol4BTxt(350, 340, '1991 − 1974 = 17 years from the Carnation Revolution to the book that named the wave', 10.5, c4B.tealInk, 'middle'))
  p.push(pol4BTxt(350, 364, 'the two reversals overlapped their waves\u2019 ends — the tide never moves in step across regions', 10, c4B.mid, 'middle'))
  p.push(pol4BTxt(350, 388, 'the exam line: name the wave, its dates, its length, and its start event — four marks, four facts', 9.5, c4B.amber, 'middle'))
  return pol4BSvg(700, 440, aria, p.join(''))
}

/* F2 — Linz's authoritarianism against the totalitarian syndrome */
const pol4BFig2 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol4BRect(6, 6, 688, 416, c4B.paper, c4B.green, 1.6, 12))
  p.push(pol4BTxt(350, 32, 'the two dark forms: Linz\u2019s 4 traits against the 6-syndrome total', 13, c4B.tealInk, 'middle', '700'))
  p.push(pol4BRect(40, 56, 300, 300, c4B.panel, c4B.amber, 2, 10))
  p.push(pol4BTxt(190, 82, 'AUTHORITARIANISM (Linz 1975)', 11, c4B.amber, 'middle', '700'))
  const linz: Array<[string, string, string]> = [
    ['1', 'limited pluralism — some contest survives', 'distinct groups act within bounds the regime sets'],
    ['2', 'no elaborate guiding ideology', 'mentalities, not grand theories'],
    ['3', 'no extensive mobilisation', 'the regime asks for apathy, not fervour'],
    ['4', 'a leader or small group, tenure ill-defined', 'power with enforceable limits absent'],
  ]
  linz.forEach((row, i) => {
    const y = 104 + i * 60
    p.push(`<circle cx="72" cy="${y + 12}" r="12" fill="${c4B.paper}" stroke="${c4B.amber}" stroke-width="1.8"/>`)
    p.push(pol4BTxt(72, y + 16, row[0], 11.5, c4B.amber, 'middle', '700'))
    p.push(pol4BTxt(96, y + 4, row[1], 9.5, c4B.ink, 'start', '700'))
    p.push(pol4BTxt(96, y + 22, row[2], 8.5, c4B.mid, 'start'))
  })
  p.push(pol4BRect(368, 56, 280, 300, c4B.panel, c4B.red, 2, 10))
  p.push(pol4BTxt(508, 82, 'TOTALITARIANISM (the 6 syndromes)', 11, c4B.red, 'middle', '700'))
  const tot = ['official ideology binding all classes', 'one mass party under one man', 'terrorist police control', 'the communications monopoly', 'the weapons monopoly', 'the centrally directed economy']
  tot.forEach((t, i) => {
    const y = 108 + i * 40
    p.push(`<circle cx="394" cy="${y - 3}" r="4" fill="${c4B.red}"/>`)
    p.push(pol4BTxt(410, y, t, 9.5, c4B.ink, 'start'))
  })
  p.push(pol4BTxt(508, 344, 'Friedrich and Brzezinski, 1956', 9, c4B.mid, 'middle'))
  p.push(pol4BRect(40, 366, 608, 34, c4B.panel, c4B.sep, 1.6, 8))
  p.push(pol4BTxt(350, 388, 'the diagnostic line: the authoritarian wants obedience without faith; the totalitarian wants the whole soul — pluralism\u2019s residue is the tell', 10, c4B.tealInk, 'middle', '700'))
  return pol4BSvg(700, 430, aria, p.join(''))
}

/* F3 — the 2024-2026 data census */
const pol4BFig3 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol4BRect(6, 6, 688, 406, c4B.paper, c4B.green, 1.6, 12))
  p.push(pol4BTxt(350, 32, 'the 2024–2026 census: three instruments read the world', 13, c4B.tealInk, 'middle', '700'))
  const rows: Array<[string, string, string]> = [
    ['EIU Democracy Index 2024', 'average 5.17 — lowest since the 2006 base (5.52); 5.23 in 2023', '45% of people in a democracy · 15% hybrid · 39% authoritarian'],
    ['Freedom House 2025 (2024 data)', 'the 19th consecutive decline year · 60 countries down, 34 up', '106 of 195 are electoral democracies (down from 110)'],
    ['V-Dem 2025', '72% of the world\u2019s people live in autocracies', '88 democracies vs 91 autocracies — the first inversion in 20+ years'],
  ]
  rows.forEach((row, i) => {
    const y = 58 + i * 88
    p.push(pol4BRect(40, y, 620, 74, c4B.panel, i === 2 ? c4B.red : i === 1 ? c4B.amber : c4B.teal, 1.8, 10))
    p.push(pol4BTxt(60, y + 24, row[0], 11, c4B.tealInk, 'start', '700'))
    p.push(pol4BTxt(60, y + 44, row[1], 9.5, c4B.ink, 'start'))
    p.push(pol4BTxt(60, y + 62, row[2], 9.5, c4B.mid, 'start'))
  })
  p.push(pol4BRect(40, 330, 620, 52, c4B.paper, c4B.sep, 1.8, 10))
  p.push(pol4BTxt(350, 350, 'the 2026 updates: Freedom House counts the 20th decline year with 21% of people in Free countries (from 46% two decades ago)', 9.5, c4B.ink, 'middle'))
  p.push(pol4BTxt(350, 368, 'V-Dem 2026: 74% (6 billion) in autocracies · 92 autocracies vs 87 democracies at end-2025', 9.5, c4B.red, 'middle', '700'))
  return pol4BSvg(700, 420, aria, p.join(''))
}

/* F4 — Linz-Stepan's five arenas */
const pol4BFig4 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol4BRect(6, 6, 688, 406, c4B.paper, c4B.green, 1.6, 12))
  p.push(pol4BTxt(350, 32, 'the five arenas a consolidated democracy needs (Linz and Stepan 1996)', 13, c4B.tealInk, 'middle', '700'))
  const arenas: Array<[string, string]> = [
    ['civil society', 'the free associations — unions, presses, clubs, movements'],
    ['political society', 'the parties and elections that contest for the state\u2019s helm'],
    ['the rule of law', 'courts that bind the rulers as they bind the ruled'],
    ['the state apparatus', 'a bureaucracy and police the winners can command'],
    ['economic society', 'property and markets regulated by political consensus'],
  ]
  arenas.forEach((a, i) => {
    const y = 60 + i * 52
    p.push(pol4BRect(120, y, 460, 40, c4B.panel, i % 2 === 0 ? c4B.teal : c4B.amber, 1.8, 8))
    p.push(pol4BTxt(146, y + 17, a[0], 10.5, c4B.tealInk, 'start', '700'))
    p.push(pol4BTxt(146, y + 32, a[1], 8.5, c4B.mid, 'start'))
    p.push(`<circle cx="98" cy="${y + 20}" r="12" fill="${c4B.paper}" stroke="${i % 2 === 0 ? c4B.teal : c4B.amber}" stroke-width="1.8"/>`)
    p.push(pol4BTxt(98, y + 24, String(i + 1), 11.5, c4B.tealInk, 'middle', '700'))
  })
  p.push(pol4BRect(40, 336, 608, 46, c4B.panel, c4B.sep, 1.6, 8))
  p.push(pol4BTxt(350, 356, 'the consolidation rule: behaviour, attitudes and constitutional acts all run through all five — one arena captured, consolidation stalls', 9.5, c4B.tealInk, 'middle'))
  p.push(pol4BTxt(350, 374, 'the five-arena count = 5; the exam line names each with its one-line job', 9, c4B.mid, 'middle'))
  return pol4BSvg(700, 420, aria, p.join(''))
}

/* S1 — the wave arithmetic ruler */
const pol4BSol1 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol4BRect(6, 6, 588, 176, c4B.paper, c4B.sep, 1.6, 10))
  p.push(pol4BTxt(294, 30, 'the wave arithmetic on one ruler: lengths before labels', 12, c4B.tealInk, 'middle', '700'))
  p.push(pol4BLine(60, 90, 530, 90, c4B.ink, 2.6))
  const marks: Array<[number, string]> = [[90, '1828'], [170, '1926'], [250, '1943'], [330, '1962'], [460, '1974'], [530, '1991']]
  marks.forEach((m) => {
    p.push(pol4BLine(m[0], 85, m[0], 95, c4B.ink, 2))
    p.push(pol4BTxt(m[0], 110, m[1], 9.5, c4B.tealInk, 'middle', '700'))
  })
  p.push(pol4BRect(96, 52, 62, 22, c4B.panel, c4B.teal, 1.6, 6))
  p.push(pol4BTxt(127, 66, '98 yrs', 9.5, c4B.tealInk, 'middle', '700'))
  p.push(pol4BRect(276, 52, 44, 22, c4B.panel, c4B.amber, 1.6, 6))
  p.push(pol4BTxt(298, 66, '19 yrs', 9.5, c4B.amber, 'middle', '700'))
  p.push(pol4BRect(478, 52, 44, 22, c4B.panel, c4B.red, 1.6, 6))
  p.push(pol4BTxt(500, 66, '17 yrs', 9.5, c4B.red, 'middle', '700'))
  p.push(pol4BTxt(294, 142, '1926 − 1828 = 98 · 1962 − 1943 = 19 · 1991 − 1974 = 17 — three subtractions, three facts', 10, c4B.ink, 'middle'))
  p.push(pol4BTxt(294, 160, 'the reversals (1922–42, 1958–75) overlap the waves\u2019 tails — the tide is regional, not planetary', 9, c4B.mid, 'middle'))
  return pol4BSvg(600, 190, aria, p.join(''))
}

/* S2 — the EIU band flowchart */
const pol4BSol2 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol4BRect(6, 6, 588, 236, c4B.paper, c4B.sep, 1.6, 10))
  p.push(pol4BTxt(294, 30, 'classifying a country on the 2024 index: the band ladder', 12, c4B.tealInk, 'middle', '700'))
  const bands: Array<[number, string, string, string]> = [
    [66, 'score above 8', 'FULL DEMOCRACY', c4B.teal],
    [110, '6 to 8', 'FLAWED DEMOCRACY', c4B.amber],
    [154, '4 to 6', 'HYBRID REGIME', c4B.orange],
    [198, 'below 4', 'AUTHORITARIAN', c4B.red],
  ]
  bands.forEach((b) => {
    p.push(pol4BRrect(150, b[0], 300, 34, 8, c4B.panel, b[3], 1.8))
    p.push(pol4BTxt(170, b[0] + 21, b[2], 10.5, b[3], 'start', '700'))
    p.push(pol4BTxt(430, b[0] + 21, b[1], 9.5, c4B.mid, 'start'))
  })
  p.push(pol4BTxt(294, 174, '4 categories, 167 countries scored — the 2024 average 5.17 sits in the flawed band', 9.5, c4B.ink, 'middle'))
  p.push(pol4BTxt(294, 196, 'the population split: 45% democracy · 15% hybrid · 39% authoritarian (99 with rounding)', 9.5, c4B.tealInk, 'middle'))
  p.push(pol4BTxt(294, 216, 'the exam line: score, band, category — then the population share of that band', 9, c4B.mid, 'middle'))
  return pol4BSvg(600, 250, aria, p.join(''))
}

/* S3 — the Emergency slippage timeline */
const pol4BSol3 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol4BRect(6, 6, 588, 196, c4B.paper, c4B.sep, 1.6, 10))
  p.push(pol4BTxt(294, 30, 'the slippage case on the timeline: India\u2019s Emergency, 1975–1977', 12, c4B.tealInk, 'middle', '700'))
  p.push(pol4BLine(80, 84, 520, 84, c4B.ink, 2.6))
  p.push(pol4BLine(80, 79, 80, 89, c4B.red, 2.4))
  p.push(pol4BLine(520, 79, 520, 89, c4B.teal, 2.4))
  p.push(pol4BTxt(80, 106, '25 June 1975', 10, c4B.red, 'middle', '700'))
  p.push(pol4BTxt(80, 122, 'the Emergency declared', 9, c4B.mid, 'middle'))
  p.push(pol4BTxt(520, 106, '21 March 1977', 10, c4B.teal, 'middle', '700'))
  p.push(pol4BTxt(520, 122, 'withdrawn, elections held', 9, c4B.mid, 'middle'))
  p.push(pol4BRect(236, 62, 128, 22, c4B.panel, c4B.red, 1.6, 6))
  p.push(pol4BTxt(300, 76, '21 months', 9.5, c4B.red, 'middle', '700'))
  p.push(pol4BTxt(300, 152, 'the census verdict: a polyarchy that can still suspend itself — the arenas held,', 9.5, c4B.ink, 'middle'))
  p.push(pol4BTxt(300, 170, 'the ballot answered (the 1977 verdict) — and the memory priced itself into the Constitution\u2019s next amendments', 9.5, c4B.ink, 'middle'))
  return pol4BSvg(600, 210, aria, p.join(''))
}

const pol4BBlocks: any[] = [
  { kind: 'heading', text: 'The Regime Question' },
  { kind: 'para', text: 'A regime is the form the rules of rule take — who may hold power, through what process, for how long, and subject to what limits. The census this seat audits has three shelves: democratic, authoritarian, hybrid. The shelves are not adjectives but coordinates on 4.1\u2019s map: the democratic shelf sits in polyarchy\u2019s cell, the authoritarian shelf in the closed-hegemony cell, and the hybrid shelf — the census\u2019s most crowded room in the 2020s — between them, holding contests that open and close at the incumbent\u2019s pleasure.' },
  { kind: 'para', text: 'The census\u2019s historical shape was drawn by Samuel Huntington in The Third Wave (1991). His finding: democratisation has moved in waves — clusters of transitions bunched in time — each followed by a reverse wave in which some of the gains give back. The first wave (1828–1926, 98 years long) rode the suffrage expansions of the nineteenth century; the first reverse wave (1922–1942) fed on the interwar collapse. The second wave (1943–1962, 19 years) followed the Axis defeat and decolonisation\u2019s first tide; the second reverse (1958–1975) caught it back. The third wave began in Lisbon on 25 April 1974 — the Carnation Revolution, when Portugal\u2019s army moved against the dictatorship and the dictatorship fell in a day — and ran through Southern Europe, Latin America, East Asia and then the Soviet empire\u2019s collapse of 1989–1991.' },
  { kind: 'figure', caption: 'The three waves and their reversals: the dates, the lengths, and the 25 April 1974 Carnation anchor that opened the third wave.', svg: pol4BFig1({ aria: 'Timeline of Huntington three waves 1828 to 1991 with reversals marked' }) },
  { kind: 'para', text: 'The wave picture\u2019s analytical value is its honesty about reversals. Huntington counted the third wave\u2019s reverse beginning in the late 1980s in some regions, and the modern instruments have since documented a long grind: Freedom House\u2019s Freedom in the World 2025 recorded the 19th consecutive year of decline for 2024 — 60 countries deteriorated against 34 improved — and the 2026 edition counted the 20th, with 21% of the world\u2019s people living in Free countries, down from 46% two decades ago. V-Dem\u2019s Democracy Report 2025 found 88 democracies against 91 autocracies — the first such inversion in over twenty years — with 72% of the world\u2019s population living in autocracies; its 2026 edition pushed the count to 87 against 92 and the population share to 74%, about 6 billion people. The EIU\u2019s Democracy Index 2024 put the global average at 5.17 — the lowest since the index began in 2006, when it stood at 5.52 — with 45% of the world\u2019s people in a democracy, 15% in hybrid regimes and 39% under authoritarian rule.' },
  { kind: 'para', text: 'The authoritarian shelf has two rooms, and telling them apart is a standard examination task. Juan Linz\u2019s Totalitarian and Authoritarian Regimes (1975) characterised the authoritarian form by four traits: limited pluralism — some independent groups act, within limits the regime sets and without legal responsibility to the governed; no elaborate guiding ideology — mentalities and loyalties rather than grand theories; no extensive mobilisation — the regime wants passivity, not fervour; and a leader or small group wielding power within formally ill-defined but actually predictable limits. Friedrich and Brzezinski\u2019s totalitarian syndrome (Totalitarian Dictatorship and Autocracy, 1956) counts six: an official ideology binding all classes, a single mass party typically under one man, terroristic police control, a monopoly of communications, a monopoly of weapons, and a centrally directed economy.' },
  { kind: 'figure', caption: 'The two dark forms side by side: Linz\u2019s four authoritarian traits against Friedrich-Brzezinski\u2019s six-syndrome totalitarian total.', svg: pol4BFig2({ aria: 'Two column board of authoritarian four traits and totalitarian six syndromes' }) },
  { kind: 'callout', tone: 'definition', title: 'The diagnostic line between the two dark forms', text: 'The authoritarian regime wants obedience without faith: it tolerates residue — a church it does not run, a market it does not plan, a newspaper it does not like but can live with — because it asks nothing of the citizen but quiet. The totalitarian regime wants the whole soul: the six syndromes exist precisely to abolish the residue, because a soul left anywhere unoccupied is a risk. The presence of tolerated residue is the tell; the exam question that seems abstract is in practice a question about whether anyone is left alone.' },
  { kind: 'para', text: 'The hybrid shelf is the 2020s\u2019 growth sector. The EIU\u2019s band ladder scores 167 countries each year: above 8 full democracy; 6 to 8 flawed democracy; 4 to 6 hybrid regime; below 4 authoritarian. The hybrid band\u2019s occupants hold elections whose outcomes are not fully free to doubt — opposition media squeezed, courts leaned on, the incumbent\u2019s resources leaked into the contest. Steven Levitsky and Lucan Way\u2019s competitive authoritarianism (their 2002 article and the 2010 book Competitive Authoritarianism) named the form: the field exists, but the referee plays. On Dahl\u2019s map the hybrids sit mid-plane — contestation partial, participation wide or engineered — which is why the census refuses them the democratic shelf despite their ballots.' },
  { kind: 'figure', caption: 'The 2024–2026 census rows: what the three instruments measured, and the 2026 updates each recorded.', svg: pol4BFig3({ aria: 'Three row board of EIU Freedom House and VDem 2024 2025 2026 findings' }) },
  { kind: 'para', text: 'Juan Linz and Alfred Stepan\u2019s Problems of Democratic Transition and Consolidation (1996) supplied the census\u2019s completion test. A democracy is consolidated — safe from the reverse wave in practice, not just in form — when five arenas all work: civil society (the free associations), political society (the parties and elections that contest for government), the rule of law (courts binding rulers as they bind ruled), the state apparatus (a bureaucracy and police the winners can command), and economic society (property and markets regulated by consensus rather than seized by the state or the mob). The five-arena test is the audit the data instruments try to approximate with scores; its virtue is that it names WHERE a slippage lives.' },
  { kind: 'figure', caption: 'The five arenas of democratic consolidation, each with its one-line job — the completion test behind the scores.', svg: pol4BFig4({ aria: 'Five stacked arena boxes civil society through economic society' }) },
  { kind: 'para', text: 'Transition and consolidation must be kept apart — the census’s most consequential distinction. A transition is the event: the dictatorship falls, the election happens, the constitution changes. Consolidation is the condition: the five arenas work, and democracy becomes "the only game in town" — Linz and Stepan’s phrase for the regime whose losers expect to lose again and accept it. Huntington sharpened the event-side into the two-turnover test: a democracy may be considered consolidated when power has changed hands between rivals through elections TWICE — the 1990s Latin American standard. The two tests disagree by design: the two-turnover test is behavioural and fast; the five-arena test is institutional and slow. A country can pass one and fail the other — the exam’s sharpest comparative questions live exactly there.' },
  { kind: 'para', text: 'What drives the waves themselves? Huntington’s own account bundles three families of causes. Legitimacy decay: authoritarian regimes lose their warrant over time, especially at succession — the founder’s death or the founder’s aging opens the question the ideology was built to close. Performance failure: the economy’s promises fail, the war is lost, the services rot — the output line of 4.1’s ledger collapses under the regime that monopolised it. Modernization’s pressure: education, urbanisation, communication and the growth of the middle classes raise the demand for participation faster than the regime’s concession capacity. No single cause suffices — the wave is a conjuncture — but the bundle explains the timing’s clustering: when several regimes’ legitimacy and performance lines fail in the same decade, the transitions bunch.' },
  { kind: 'para', text: 'Wave two’s register deserves its own minute because the Cold War shaped it and the modern census still prices the shape. The 1943–1962 tide rode the Axis defeat (Japan, Germany, Italy), then decolonisation’s first tide — India’s 1952 election at continental scale was the tide’s largest single event — and it stopped early: the superpowers’ competition converted much of the newly independent South’s politics into a sponsored race, and the second reverse wave (1958–1975) rolled most of it back. The lesson the census keeps: external patrons can start a wave and stall one, but the five arenas’ work is local — which is why the third wave’s deeper Southern transitions outlived their patrons’ attention.' },
  { kind: 'para', text: 'The EIU’s methodology is worth one paragraph of precision because the exam prices the instrument as well as the row. The index scores 167 countries on 60 indicators grouped into five categories — the electoral process and pluralism, the functioning of government, political participation, political culture, and civil liberties — each category scored 0 to 10 and averaged to the country’s total. The five categories map onto this chapter’s frameworks cleanly: the first two are Dahl’s contestation axis instrumented, the third and fourth are participation and culture, the fifth is the audit’s expression-and-information lines. The instrument’s limitation is its virtue: it scores proxies, and the proxies move slowly — which is exactly why the 2024 row (5.17) lands as a verdict about a decade, not a season.' },
  { kind: 'para', text: 'The hybrid shelf’s survival trick deserves the seat’s sharpest paragraph, because it is the 2020s’ defining regime-craft. Elections serve the hybrid, not the opposition: they generate legitimacy markers (turnout, observers, the ballot’s existence), they split the opposition’s coordination (the contest absorbs energy the street would otherwise take), and they provide the increment-of-doubt defence — every disputed result lives in a grey zone no single observer can certify. The craft is priced precisely by the EIU’s participation category often scoring HIGH while the electoral-process category scores low: the people turn out, the count bends. Reading the categories separately, rather than the average alone, is the instrument’s real skill — and the reader’s.' },
  { kind: 'table', head: ['Shelf', 'The tell', 'Charter text', 'The instrument\u2019s verdict'], rows: [
    ['Democratic', 'contestation and participation both real', 'Dahl\u2019s Polyarchy (1971) — the eight requirements', 'the EIU full band; FH\u2019s Free'],
    ['Hybrid', 'the field exists, the referee plays', 'Levitsky-Way\u2019s competitive authoritarianism (2002, 2010)', 'the EIU 4–6 band; the FH\u2019s Partly Free'],
    ['Authoritarian', 'obedience without faith; residue tolerated', 'Linz (1975) — the four traits', 'the EIU below 4; FH\u2019s Not Free'],
    ['Totalitarian', 'the whole soul; residue abolished', 'Friedrich-Brzezinski (1956) — the six syndromes', 'the census\u2019s dark limit case'],
  ] },
  { kind: 'para', text: 'The table\u2019s last row is a limit case rather than a shelf in today\u2019s data, and the reason is itself a finding: the six-syndrome total is expensive to run — it demands total mobilisation against the citizen\u2019s own appetite for quiet — and no currently indexed state runs the full syndrome set at strength. The hybrid shelf\u2019s growth is partly the totalitarian shelf\u2019s shrinkage: regimes learned to want less of the soul and more of the ballot\u2019s decoration, which is exactly the competitive-authoritarian move the census\u2019s middle band names.' },
  { kind: 'derivation', title: 'Why the third wave\u2019s reverse is measured in decades', statement: 'From the five-arena test plus the data rows, the reverse wave\u2019s timescale follows.', steps: [
    { label: 'Premise', explanation: 'Consolidation needs five arenas; scores measure proxies (elections, press, courts, association) — four of the five arenas\u2019 proxies, with economic society the least proxied.' },
    { label: 'Observe', explanation: 'Capture is incremental: each arena\u2019s capture is legal-looking — media bought through friendly owners, courts packed through appointment rules, associations throttled through registration law.' },
    { label: 'Infer', explanation: 'Each arena\u2019s capture takes its own election cycle or appointment cycle, and the arenas fall in sequence — the eighth requirement\u2019s breach (4.1\u2019s audit) arrives late because it requires the earlier captures first.' },
    { label: 'Conclude', explanation: 'Hence the reverse wave is a grind measured in years and decades, not an event: the Freedom House count of 19 then 20 consecutive decline years is the grind\u2019s ledger, and the V-Dem inversion (91 vs 88, then 92 vs 87) its scoreboard.' },
  ], result: 'The reverse wave is sequential arena capture, each capture wearing legality — hence decades of slow decline, not sudden falls.' },
  { kind: 'para', text: 'Political culture is the census\u2019s bedrock variable, and it has a founding study. Gabriel Almond and Sidney Verba\u2019s The Civic Culture (1963) surveyed five countries — the United States, the United Kingdom, Germany, Italy and Mexico — and found the stablest democracies carried a mixed culture: participants in elections, subjects who obey the law, parochials who mind their families — a blend, not a purity. Their claim, tested by fifty years of the wave data since, is that regime forms need cultural support: the ballot survives in cultures where citizens both act and expect the rules to bind. The lesson\u2019s data rows price the claim\u2019s modern echo: where the civic blend erodes — trust, association, the expectation of fair play — the instruments read decline before the ballots read fraud.' },
  { kind: 'para', text: 'India\u2019s ground prices the whole census in one polity. The 2024 general election — 97.97 crore electors, a 65.79% certified turnout, 64.64 crore votes polled across seven phases from 19 April to 1 June — is the democratic shelf\u2019s largest single instrument. The Emergency of 1975–1977 is the slippage case: declared on 25 June 1975, it suspended the contest for 21 months, and was answered by the ballot — withdrawn on 21 March 1977 with elections immediately held, the verdict delivered, and the memory written into the constitutional amendments that followed. The two facts together are this book\u2019s standing answer to the census\u2019s deepest question: whether the polyarchy\u2019s self-correction is real — India\u2019s record says the instrument can be suspended AND the suspension can be revoked by the same people it was taken from.' },
  { kind: 'callout', tone: 'historical', title: 'The Carnation Revolution\u2019s one-day lesson', text: 'Portugal, 25 April 1974: the dictatorship that had stood since 1933 fell in a single day because the army declined to defend it — the signal song broadcast on the radio, the officers moving, the regime\u2019s police isolated. Huntington dated his third wave from that morning, and the lesson has never aged: regimes fall not when protest peaks but when the instruments of coercion stop obeying. The wave data\u2019s start event is a loyalty event, not a grievance event.' },
  { kind: 'callout', tone: 'insight', title: 'Reading the three instruments together', text: 'The three data rows disagree by design: the EIU scores institutions on a 10-point scale, Freedom House grades rights in three categories, V-Dem measures regimes on expert-coded indices — and their 2024–2026 rows converge on the same verdict (decline, autocracies ahead, 72–74% of people under autocratic rule) through different methods. Convergent triangulation is the modern census\u2019s strength: when three instruments with different biases agree, the finding is robust — and when they disagree, the disagreement names exactly which proxy each instrument holds dearest.' },
  { kind: 'callout', tone: 'warn', title: 'The ballot is not the boundary', text: 'The census\u2019s recurring trap: treating the presence of elections as proof of the democratic shelf. The hybrid band holds elections that decorate rather than decide — the contest exists, the referee plays, the eighth requirement (the offices that matter actually elected) is quietly unmet. Score the boundary with the audit: contestation\u2019s openness, the franchise\u2019s reach, the expression room, the information pluralism — four checks before the shelf is named.' },
  { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'UPSC CSE GS-II prices the "challenges to Indian democracy" and the Emergency\u2019s constitutional lessons; UGC-NET Political Science prices Huntington\u2019s waves, Linz\u2019s typology, and the consolidation literature (Linz-Stepan\u2019s arenas recur); CUET asks the regime census at definition depth; A/IB-level Global Politics prices the democracy indices\u2019 rows. Exam-style drill: classify a named country on two instruments, name the band, name the failing arena — the four-sentence answer.' },
  { kind: 'heading', text: 'The Census Read: One Country, Two Instruments, One Arena' },
  { kind: 'para', text: 'The method in one worked shape: take a named country, run it on two instruments, and name the failing arena. Score one: the EIU band — say the country scores 5.9 in 2024, hybrid by the 4–6 band, with 15% of the world\u2019s people in the same band. Score two: Freedom House\u2019s category — Partly Free, with press scores falling faster than the aggregate. The arena: the rule of law — the courts\u2019 appointments and the prosecution service\u2019s independence are the moving lines. The verdict: competitive authoritarian drift, the consolidation stalled at arena three, the ballot still real but the referee leaning. Four sentences, two instruments, one arena — the census\u2019s whole craft.' },
  { kind: 'para', text: 'The remaining seats price the census\u2019s machinery. Seat C opens the representative instrument\u2019s inside: how representation is theorised, how voters behave, and how parties assemble into systems — the ground the shelf labels actually stand on. Seat D opens the pressure register: the groups and movements that fill the civil-society arena the five-arena test makes first among equals. The through-line: the census names the shelves; the machinery explains what moves a country between them.' },
  { kind: 'para', text: 'Inside a transition, the actors sort into two camps the literature names precisely. Guillermo O’Donnell and Philippe Schmitter’s Transitions from Authoritarian Rule (1986) split each regime’s coalition into hardliners — who price the risk of losing everything and resist any opening — and softliners — who price stability and would rather bargain a controlled retreat than guard a collapsing fort. The transition’s micro-physics is the softliners’ negotiation with the opposition’s moderates against both camps’ extremes; the Carnation Revolution’s one-day speed and Spain’s 1975–78 negotiated speed are the two poles of the same mechanics. The exam’s comparative value: name the camps, then read the pact — whether the exit was a rupture, a reform, or a reform-rupture hybrid determines the consolidation’s starting deck.' },
  { kind: 'para', text: 'The third wave’s second crest deserves its own markers because the modern reader’s mental picture of it is actually this crest. Poland’s partially free elections of 4 June 1989 — the opposition’s sweep of the contested seats — opened the Soviet bloc’s exit; the Berlin Wall’s fall on 9 November 1989 made the exit irreversible; and the Soviet Union’s own dissolution in December 1991 ended the sponsor of the second reverse wave. The census lesson: the wave’s crest can move faster than the five arenas can build — several 1989 transitions got the event before the arenas, and their consolidation stories diverged exactly along the arenas’ readiness. The event is cheap; the arenas are the work.' },
  { kind: 'para', text: 'The hybrid’s calendar craft is the census’s most practical caution. The incumbent controls the election’s date, the state advertising’s spigot, the transfers’ announcement rhythm, and the prosecution’s pace — four clocks that never run against the incumbent. The opposition fights on a calendar it does not set, with resources it must raise in public view. The instruments partially correct for this: Freedom House scores the level playing field explicitly, V-Dem’s indices code resource abuse, and the EIU’s functioning-of-government category catches the spigot’s bias. The reader’s drill: when a hybrid’s aggregate looks stable, read the four clocks — stability built on calendar advantage is the drift wearing stability’s face.' },
  { kind: 'para', text: 'Index literacy closes the seat, because the exam increasingly prices HOW to read a row, not just what the row says. One-year deltas are noise-prone: a single country’s crisis can move the global average by hundredths — the 2023-to-2024 fall (5.23 to 5.17) is six hundredths, real but small. Decade trends carry the verdict: 5.52 in 2006 to 5.17 in 2024 is a fall of 0.35 points over 18 years, and the fall’s persistence across the three instruments is what makes it a finding. Population shares beat country counts when the question is people: 72% then 74% under autocratic rule says more than 91 against 88 regimes, because the autocracies are the bigger countries. The drill: read the delta, the decade, and the denominator — in that order.' },
  { kind: 'para', text: 'The wave metaphor has critics, and their case sharpens the reader’s judgment. The wave framing compresses heterogeneous transitions into one tide — a military-led opening, a negotiated pact and an electoral revolution are not the same event, and the metaphor’s comfort can hide the difference. It also invites a false rhythm: readers infer a fourth wave or a fixed cycle, when the data show no such clock. The census’s answer is honest: use the waves for timing and grouping — the bunching is real and Huntington’s dates are the field’s shared calendar — but classify each transition by its mechanics (rupture, reform, pact) and each regime by its arenas. The metaphor organises history; it does not classify regimes.' },
  { kind: 'para', text: 'The military’s position in the census deserves its own line, because it is the transition’s hinge in much of the third wave. The praetorian register — armies that see themselves as the state’s final guardian — makes coups the authoritarian shelf’s characteristic entry and exit: the Carnation Revolution was a coup FOR democracy, and dozens of wave transitions were gated by whether the officer corps stood aside, brokered, or resisted. The five-arena test’s state-apparatus arena carries the memory: consolidation includes subordinating the instruments of coercion to the elected civilian authority — the audit line whose breach (4.1’s facade case) most reliably predicts a slide back. The exam’s shorthand: no civilian control of the military, no consolidation — however bright the ballot.' },
  { kind: 'para', text: 'India’s federal design adds a third tier to the census’s ground, and the tier is consolidation’s quiet workshop. The 73rd and 74th Constitutional Amendments (1992) constitutionalised panchayats and municipalities — the Gram Sabha’s mandatory assembly, the state election commissions, the reserved seats — and put a layer of elected offices BELOW the national and state contests whose capture is precisely the facade case’s first move. The census reading: the tier multiplies the offices-that-matter the eighth requirement audits, and each state’s failure or success at running its commissions independently prices the consolidation locally. The chapter’s India ground thus runs three-deep: the national instrument (2024’s census), the slippage case (1975–77), and the tiered ground floor (1992’s amendments).' },
  { kind: 'para', text: 'The seat\u2019s closing ledger binds the census to the book\u2019s craft. Regime = the form of rule; wave = the timing; arena = the location; proxy = the measurement; ballot = the insufficient boundary. Five words, five disciplines — and the exam\u2019s every census question is one of the five applied to a fresh case. The reader who can name the band, the failing arena, the moving proxy and the calendar\u2019s craft in four sentences has the whole seat; the reader who cannot has a vocabulary list. The difference is the drill, and the exercises below run it.' },
  { kind: 'terms', items: [
    { term: 'Regime', def: 'the form the rules of rule take — who may hold power, through what process, for how long, subject to what limits' },
    { term: 'The third wave', def: 'Huntington\u2019s name for the democratisation tide that opened with Portugal\u2019s 25 April 1974 Carnation Revolution' },
    { term: 'Reverse wave', def: 'the give-back that follows each democratisation wave — 1922–1942 and 1958–1975 historically; the present grind counted in consecutive decline years' },
    { term: 'Limited pluralism', def: 'Linz\u2019s first authoritarian trait: some independent contest survives, within bounds the regime sets and without responsibility to the governed' },
    { term: 'The totalitarian syndrome', def: 'Friedrich-Brzezinski\u2019s six: official ideology, one mass party under one man, terroristic police, the communications monopoly, the weapons monopoly, the directed economy' },
    { term: 'Competitive authoritarianism', def: 'Levitsky-Way\u2019s name for the hybrid form: the field exists, the referee plays — contests real enough to appear open, engineered enough to rarely turnover' },
    { term: 'Democratic consolidation', def: 'Linz-Stepan\u2019s condition: democracy as "the only game in town", audited by the five arenas — civil society, political society, rule of law, state apparatus, economic society' },
    { term: 'The two-turnover test', def: 'Huntington\u2019s behavioural completion rule: power changes hands between rivals through elections twice' },
    { term: 'The civic culture', def: 'Almond-Verba\u2019s 1963 finding: stable democracy rests on a MIXED culture — participants, subjects and parochials blended, not purified' },
    { term: 'The residue principle', def: 'the diagnostic between the two dark forms: what a regime leaves alone — authoritarianism tolerates residue, totalitarianism abolishes it' },
  ] },
  { kind: 'example', title: 'Classify a named country on two instruments and name the failing arena', steps: [
    'Take the instrument one: the EIU 2024 score of 5.9 — between 4 and 6, the hybrid band.',
    'Take the instrument two: Freedom House’s Partly Free, with the press-rights sub-score falling faster than the aggregate.',
    'Run the arenas: political society works (the contest is real), civil society works (association survives), but the rule of law shows executive-controlled court appointments and a stacked broadcaster board.',
    'Diagnose: competitive authoritarian drift — consolidation stalled at arena three; the ballot real, the referee leaning.',
    'Hence the craft: two instruments locate the band, the arenas locate the failure — four sentences, a complete census answer.',
  ], answer: 'Hybrid band, Partly Free, arena three captured — competitive authoritarian drift.' },
  { kind: 'quiz', items: [
    { q: 'Huntington\u2019s third wave opened with', options: [
      'the Carnation Revolution in Portugal on 25 April 1974',
      'the fall of the Berlin Wall in November 1989',
      'India\u2019s first general election of 1952',
      'the Meiji restoration\u2019s suffrage reforms',
      'Spain\u2019s 1977 first free election',
    ], answer: 0,
      explain: 'The Third Wave (1991) dates the third wave from Portugal\u2019s 25 April 1974 — the army\u2019s refusal to defend the dictatorship ended it in a day. Option 1 is the wave\u2019s dramatic mid-point in Eastern Europe, not its start; option 2 is wave-2 territory (1943–1962 covers decolonisation\u2019s first tide, and India\u2019s 1952 was its landmark); option 4 is the wave\u2019s second country, not its first; option 3 predates the wave frame by a century. The start event is a loyalty event — the exam\u2019s recurring anchor.' },
    { q: 'Linz\u2019s four traits of authoritarianism include', options: [
      'an official ideology binding all classes',
      'a monopoly of the communications media',
      'terroristic police control as the core instrument',
      'limited pluralism without elaborate ideology or extensive mobilisation',
      'a centrally directed economy',
    ], answer: 3,
      explain: 'Linz\u2019s four: limited pluralism, no elaborate guiding ideology, no extensive mobilisation, power held by a leader or small group with ill-defined but predictable limits. Options 0, 1, 2 and 4 are Friedrich-Brzezinski\u2019s totalitarian syndromes — the very traits the authoritarian form LACKS. The distractor set is the syndrome list itself, which is exactly how the examination separates the two dark forms.' },
    { q: 'The EIU\u2019s 2024 Democracy Index row reads', options: [
      'average 6.85, the best since 2006',
      'average 5.23, unchanged from 2023',
      '45% of countries full democracies, no hybrid band',
      'average 5.52, matching the 2006 base',
      'average 5.17, the lowest since the 2006 base, with 45% of people in a democracy and 39% under authoritarian rule',
    ], answer: 4,
      explain: 'Option 4 is the full pinned row: 5.17 in 2024 (5.23 in 2023; 5.52 was the 2006 base), 45% of the world\u2019s people in a democracy, 15% hybrid, 39% authoritarian. Options 0 and 3 confuse the base year\u2019s value with the current one; option 1 stops at 2023\u2019s number; option 2 confuses countries with the population split. The index\u2019s 167-country scoring and the four bands (above 8 full, 6–8 flawed, 4–6 hybrid, below 4 authoritarian) complete the census row.' },
    { q: 'Friedrich and Brzezinski\u2019s totalitarian syndrome counts', options: [
      'four traits centred on limited pluralism',
      'six syndromes: ideology, one mass party, terror, communications monopoly, weapons monopoly, directed economy',
      'five arenas from civil society to economic society',
      'three waves of total mobilisation',
      'two dark forms distinguished by tenure',
    ], answer: 1,
      explain: 'The 1956 syndrome set runs six: the official ideology, the single mass party under one man, terroristic police control, the communications monopoly, the weapons monopoly, the centrally directed economy. Option 0 is Linz\u2019s authoritarian four (the contrast case); option 3 is Huntington\u2019s wave frame misapplied; option 4 describes the typology\u2019s overall shape, not the syndrome count. Six is the exam\u2019s pinned count.' },
    { q: 'Linz and Stepan\u2019s consolidation test holds a democracy consolidated when', options: [
      'two consecutive elections are held and lost peacefully',
      'the EIU score exceeds 8',
      'the opposition wins one election',
      'the civil-society arena alone is vibrant',
      'all five arenas — civil society, political society, rule of law, state apparatus, economic society — function together',
    ], answer: 4,
      explain: 'The 1996 five-arena test requires behaviour, attitudes and constitutional acts to run through all five; one arena captured, consolidation stalls. Option 0 is the two-turnover test (Huntington\u2019s own phrase) — a different completion rule worth knowing; option 1 is the EIU\u2019s full band, a score not a completion test; option 2 is a single event, not a consolidation; option 3 fails the test\u2019s own logic — civil society alone cannot consolidate. The five-arena count is the pinned answer.' },
  ] },
  { kind: 'exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Name Huntington\u2019s three waves with their dates.', solution: [
        'Take the waves in order.',
        '(1) Wave one: 1828–1926. (2) Wave two: 1943–1962. (3) Wave three: from 25 April 1974 (Portugal\u2019s Carnation Revolution) onward.',
        'Check: the reversals sit between — 1922–1942 and 1958–1975 — and overlap the waves\u2019 tails.',
      ], answer: '1828–1926, 1943–1962, and 1974 onward.' },
      { q: 'State Linz\u2019s four authoritarian traits in one line each.', solution: [
        'The four, in census order.',
        '(1) Limited pluralism — some contest survives within bounds the regime sets. (2) No elaborate guiding ideology — mentalities, not grand theories. (3) No extensive mobilisation — apathy is the ask. (4) A leader or small group with formally ill-defined but predictable limits.',
        'Check: the residue (a tolerated church, market, press) is what the traits buy.',
      ], answer: 'Limited pluralism; no ideology; no mobilisation; ill-defined leadership limits.' },
    ] },
    { level: 'L2', questions: [
      { q: 'Compute the three wave lengths and the Carnation-to-book gap.', solution: [
        'Now, subtract each pair.',
        '1926 − 1828 = 98 years — wave one\u2019s length.',
        '1962 − 1943 = 19 years — wave two\u2019s length.',
        '1991 − 1974 = 17 years — from the Carnation Revolution to The Third Wave\u2019s publication.',
      ], figures: [{ caption: 'The wave arithmetic on one ruler: 98, 19 and 17 years — the three subtractions the census carries.', svg: pol4BSol1({ aria: 'Ruler with marks 1828 1926 1943 1962 1974 1991 and three length badges' }) }], answer: '98, 19 and 17 years.' },
      { q: 'Classify three countries by their EIU bands given scores of 8.4, 5.9 and 3.2.', solution: [
        'Band 1: 8.4 is above 8 — full democracy.',
        'Band 2: 5.9 sits between 4 and 6 — hybrid regime.',
        'Band 3: 3.2 is below 4 — authoritarian.',
        'Check: the 2024 average of 5.17 itself sits in the flawed/hybrid boundary zone — the world\u2019s centre of gravity is mid-ladder.',
      ], answer: 'Full, hybrid, authoritarian respectively.' },
      { q: 'Give the 2024 India election\u2019s four census numbers.', solution: [
        'The roll: 97.97 crore electors (the ECI\u2019s count, up 7.43% from 2019\u2019s 91.20 crore).',
        'The turnout: 65.79% certified; 64.64 crore votes polled.',
        'The scale: 543 seats, seven phases from 19 April to 1 June 2024.',
        'Check: 64.64 crore votes against 97.97 crore electors is the raw ratio; the certified turnout\u2019s rounding is the official figure.',
      ], figures: [{ caption: 'The 2024 census row: 97.97 crore electors, 65.79% turnout, 64.64 crore votes, 543 seats in seven phases.', svg: pol4BSol2({ aria: 'Four number chips of the India 2024 election' }) }], answer: '97.97 crore electors, 65.79% turnout, 64.64 crore votes, 543 seats.' },
    ] },
    { level: 'L3', questions: [
      { q: 'Distinguish Linz\u2019s authoritarianism from the Friedrich-Brzezinski total using the residue principle.', solution: [
        'List what each form tolerates: the authoritarian tolerates residue — a church, a market, a paper it dislikes; the total abolishes residue — the six syndromes occupy every space.',
        'Apply the principle: ask of a named regime what it leaves alone; the answer sorts the form.',
        'Conclude: obedience without faith versus the whole soul — the residue\u2019s presence is the diagnostic.',
      ], answer: 'Residue tolerated = authoritarian; residue abolished = totalitarian.' },
      { q: 'A country\u2019s elections are regular and contested, but courts\u2019 appointments are executive-controlled and the main broadcaster\u2019s board is government-stacked. Diagnose with the arenas.', solution: [
        'Run the five-arena audit: political society works (the contest is real); civil society works (association survives).',
        'Find the failing arena: the rule of law — appointments answer to the executive, the referee leans.',
        'Diagnose: competitive authoritarian drift (Levitsky-Way) — the field exists, the referee plays; consolidation stalls at arena three.',
      ], answer: 'Arena three (rule of law) captured: competitive authoritarian drift.' },
      { q: 'Why does the census treat the ballot as insufficient evidence of the democratic shelf?', solution: [
        'The hybrid band\u2019s regimes hold elections — the ballot is present.',
        'The audit\u2019s boundary checks: contestation\u2019s openness, the franchise\u2019s reach, expression room, information pluralism, and the eighth requirement — the offices that matter actually elected.',
        'Conclude: the ballot decorates or decides; the audit tells which — the shelf is named on the audit, not the ballot.',
      ], figures: [{ caption: 'The Emergency on the timeline: 25 June 1975 to 21 March 1977 — 21 months, then the ballot\u2019s answer.', svg: pol4BSol3({ aria: 'Timeline 1975 to 1977 with 21 month badge and verdict note' }) }], answer: 'Because decorated ballots pass the count and fail the audit — the audit is the boundary.' },
    ] },
    { level: 'L4', questions: [
      { q: 'Derive why the reverse wave is measured in decades, not events.', solution: [
        'Premise: consolidation needs five arenas; capture of each is incremental and legal-looking.',
        'Mechanism: media captured through owners, courts through appointment rules, associations through registration law — each takes an election or appointment cycle.',
        'Sequence: the arenas fall in order; the visible breach (the offices that matter) arrives late.',
        'Conclude: sequential, slow, legal — hence the 19 then 20 consecutive Freedom House decline years and the V-Dem inversion (91 vs 88, then 92 vs 87) read as a grind\u2019s ledger, not an event\u2019s scar.',
      ], answer: 'Sequential arena capture wearing legality — decades, not events.' },
      { q: 'Reconstruct India\u2019s Emergency as a census event: what suspended, what held, what answered.', solution: [
        'Suspended: the contest — the Emergency declared 25 June 1975 stopped the competitive arena for 21 months.',
        'Held: the deep arenas — the bureaucracy, the courts\u2019 institutional form, the federal frame survived the suspension.',
        'Answered: the ballot — withdrawn 21 March 1977, elections immediately held, the verdict delivered against the suspending party.',
        'Census verdict: a polyarchy that can suspend itself AND revoke the suspension by the same instrument — the self-correction is real, and the memory priced itself into the subsequent amendments.',
      ], answer: 'The contest suspended; the arenas held; the ballot answered — self-correction demonstrated.' },
      { q: 'Almond and Verba found democracy resting on a MIXED culture. Show what the mixing buys using the 1963 five-country design.', solution: [
        'The design: five countries (US, UK, Germany, Italy, Mexico) surveyed 1963; culture typed as participant, subject, parochial.',
        'The finding: stable democracies are blends — participants who vote and associate, subjects who obey the law between elections, parochials who mind family and locality.',
        'The purchase: the blend keeps expectations realistic — the participant\u2019s activism is disciplined by the subject\u2019s rule-respect, which is what lets losers accept winners.',
        'Hence the census\u2019s culture line: the ballot needs the blend; purity (all participants, all the time) over-demands and burns out.',
      ], answer: 'The blend buys realistic expectations and loser\u2019s consent — the culture the waves presuppose.' },
    ] },
    { level: 'L5', questions: [
      { q: 'The three instruments\u2019 2024–2026 rows converge on one verdict through different methods. Show the triangulation and name what each instrument uniquely contributes.', solution: [
        'The rows: EIU 5.17 average (the 2006 base 5.52) with the 45/15/39 population split; Freedom House\u2019s 19th decline year (60 down, 34 up; 106 of 195 electoral democracies, from 110); V-Dem\u2019s 72% in autocracies with 91 autocracies against 88 democracies.',
        'The methods: the EIU scores institutional proxies on a 10-point scale; Freedom House grades rights in three categories; V-Dem codes regimes on expert indices across dimensions.',
        'The unique contributions: the EIU prices the world\u2019s centre of gravity (5.17); Freedom House counts the years (19 then 20) and the deltas (60/34); V-Dem counts the regimes (91 vs 88) and the people (72%, then 74% and 6 billion in 2026).',
        'Conclude: three biases, one verdict — the convergence is the finding\u2019s robustness certificate.',
      ], figures: [{ caption: 'The band ladder scored: above 8 full, 6–8 flawed, 4–6 hybrid, below 4 authoritarian — with the 5.17 average marked.', svg: pol4BSol2({ aria: 'Four band ladder with the 2024 average marked in the middle' }) }], answer: 'One verdict through three methods: centre of gravity, year count, regime count.' },
      { q: 'A critic says the five-arena test makes consolidation unfalsifiable — "every failure can be assigned to an arena". Repair the test\u2019s rigour.', solution: [
        'Concede the shape: the test is diagnostic, not predictive — it names WHERE failure lives, not WHEN it will arrive.',
        'Add the falsifiable teeth: each arena carries observable proxies — court appointment rules, registration law\u2019s breadth, election-commission independence, the press-ownership census.',
        'Add the sequence discipline: the arenas fall in order; a claimed arena-capture that jumps the sequence is suspect until the earlier arenas\u2019 proxies move.',
        'Hence the repair: the test is falsifiable at the proxy level and at the sequence level — the diagnosis names the arena, the proxies time-stamp it.',
      ], answer: 'Falsifiable at the proxies and at the sequence — diagnostic teeth, not vibes.' },
    ] },
    { level: 'L6', questions: [
      { q: 'Design a leading indicator set that would flag a hybrid\u2019s slide toward the authoritarian band two cycles before the index score crosses 4.', solution: [
        'Instrument the eighth requirement first: track the share of governing offices actually elected — the breach arrives late but its precursors (appointment-rule changes) arrive early.',
        'Instrument the referee: election-commission independence proxies (budget autonomy, appointment tenure), prosecution-service independence.',
        'Instrument the information space: ownership concentration of broadcast, the registration law\u2019s scope, the state advertising\u2019s allocation pattern.',
        'Instrument association: the registration and dissolution rules\u2019 use against unions and NGOs.',
        'Conclude: the set flags the sequence\u2019s early links (referee, information) two cycles before the aggregate score crosses the band — because the grind is sequential and the aggregates lag.',
      ], answer: 'Track the sequence\u2019s early links — referee, information, association — the aggregates lag by two cycles.' },
      { q: 'Can a state be authoritarian by Linz\u2019s traits yet consolidated by Linz-Stepan\u2019s test? Resolve the apparent paradox carefully.', solution: [
        'Read the test\u2019s scope: the five-arena test defines DEMOCRATIC consolidation — it presupposes polyarchy\u2019s contest.',
        'Resolve: an authoritarian regime can consolidate (stabilise, reproduce itself) but cannot consolidate DEMOCRATICALLY — the test\u2019s first word is doing the work.',
        'Price the lesson: consolidation language without the democratic qualifier conflates stability with regime type — the hybrid band\u2019s stability is exactly the illusion the qualifier prevents.',
        'Hence: no paradox, a scope discipline — stability is available to all forms; democratic consolidation only to polyarchy.',
      ], answer: 'No paradox — stability is type-neutral; democratic consolidation presupposes polyarchy.' },
    ] },
  ],
},
]


/* ------------------------------------------------------------------ */
/* seat C palette — the DLD slate 11-hex set ONLY (pol census law)     */
/* ------------------------------------------------------------------ */
const c4C = {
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
const f4C = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r4C = (v: number): number => Math.round(v * 10) / 10

const pol4CTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c4C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r4C(x)}" y="${r4C(y)}" font-family="${f4C}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const pol4CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c4C.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r4C(x1)}" y1="${r4C(y1)}" x2="${r4C(x2)}" y2="${r4C(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const pol4CDot = (x: number, y: number, color = c4C.ink, r = 4): string =>
  `<circle cx="${r4C(x)}" cy="${r4C(y)}" r="${r}" fill="${color}"/>`

const pol4CRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r4C(x)}" y="${r4C(y)}" width="${r4C(w)}" height="${r4C(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol4CRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8, rad = 0): string =>
  `<rect x="${r4C(x)}" y="${r4C(y)}" width="${r4C(w)}" height="${r4C(h)}"${rad ? ` rx="${r4C(rad)}"` : ''} fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol4CArrow = (x1: number, y1: number, x2: number, y2: number, color = c4C.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return pol4CLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r4C(x2)},${r4C(y2)} ${r4C(bx + px * 4.5)},${r4C(by + py * 4.5)} ${r4C(bx - px * 4.5)},${r4C(by - py * 4.5)}" fill="${color}"/>`
}

const pol4CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* F1 — the four theories of representation */
const pol4CFig1 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol4CRect(6, 6, 688, 416, c4C.paper, c4C.green, 1.6, 12))
  p.push(pol4CTxt(350, 32, 'what does the elected owe? four theories of the proxy', 13.5, c4C.tealInk, 'middle', '700'))
  const cards: Array<[number, string, string, string, string]> = [
    [110, 'TRUSTEE', 'Burke, Bristol 1774', 'owns his judgement; the voter\u2019s opinion binds only if convinced', c4C.teal],
    [280, 'DELEGATE', 'the instructed agent', 'votes as the constituents direct; the judgement travels with them', c4C.amber],
    [450, 'MANDATE', 'the manifesto doctrine', 'the party\u2019s programme is the warrant; carry it whole', c4C.red],
    [600, 'PARTY PROXY', 'the responsible party', 'the voter chooses a team whose discipline carries the policy', c4C.orange],
  ]
  cards.forEach((card) => {
    p.push(pol4CRrect(card[0] - 78, 62, 156, 128, 10, c4C.panel, card[4], 2))
    p.push(pol4CTxt(card[0], 88, card[1], 11, card[4], 'middle', '700'))
    p.push(pol4CTxt(card[0], 106, card[2], 9, c4C.mid, 'middle'))
    const words = card[3].split(' ')
    const l1 = words.slice(0, 4).join(' ')
    const l2 = words.slice(4, 8).join(' ')
    const l3 = words.slice(8).join(' ')
    p.push(pol4CTxt(card[0], 128, l1, 8.5, c4C.ink, 'middle'))
    if (l2) p.push(pol4CTxt(card[0], 146, l2, 8.5, c4C.ink, 'middle'))
    if (l3) p.push(pol4CTxt(card[0], 164, l3, 8.5, c4C.ink, 'middle'))
  })
  p.push(pol4CLine(110, 206, 600, 206, c4C.sep, 1.6, '6 5'))
  p.push(pol4CRect(60, 224, 290, 76, c4C.paper, c4C.teal, 1.8, 8))
  p.push(pol4CTxt(205, 246, 'Burke\u2019s Bristol line, 1774', 10, c4C.tealInk, 'middle', '700'))
  p.push(pol4CTxt(205, 264, '"your representative owes you... his judgement"', 9, c4C.ink, 'middle'))
  p.push(pol4CTxt(205, 282, 'and he betrays you if he sacrifices it to your opinion', 8.5, c4C.mid, 'middle'))
  p.push(pol4CRect(370, 224, 280, 76, c4C.paper, c4C.amber, 1.8, 8))
  p.push(pol4CTxt(510, 246, 'the trust\u2019s three objects', 10, c4C.amber, 'middle', '700'))
  p.push(pol4CTxt(510, 264, 'local interest · national interest', 9, c4C.ink, 'middle'))
  p.push(pol4CTxt(510, 282, 'and his own mature judgement — the third objects to the first two', 8.5, c4C.mid, 'middle'))
  p.push(pol4CRect(40, 318, 620, 74, c4C.panel, c4C.sep, 1.8, 10))
  p.push(pol4CTxt(350, 342, 'the exam line: name the theory, its charter, and the 16-year pair — 1774\u2019s Bristol speech to 1790\u2019s Reflections', 10.5, c4C.tealInk, 'middle', '700'))
  p.push(pol4CTxt(350, 366, 'the four theories disagree about WHERE the judgement sits: the member, the voters, the manifesto, the party', 10, c4C.mid, 'middle'))
  p.push(pol4CTxt(350, 384, 'every parliamentary crisis is one of the four against the others', 9.5, c4C.mid, 'middle'))
  return pol4CSvg(700, 430, aria, p.join(''))
}

/* F2 — the three voting-behaviour models */
const pol4CFig2 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol4CRect(6, 6, 688, 406, c4C.paper, c4C.green, 1.6, 12))
  p.push(pol4CTxt(350, 32, 'why does the voter vote as she votes? three models, three decades', 13, c4C.tealInk, 'middle', '700'))
  const rows: Array<[string, string, string, string, string]> = [
    ['1944', 'THE SOCIOLOGICAL MODEL', 'The People\u2019s Choice — Lazarsfeld', 'the vote follows the group: class, church, locality decide before the campaign runs', c4C.teal],
    ['1957', 'THE ECONOMIC MODEL', 'An Economic Theory of Democracy — Downs', 'the vote is an investment: parties compete for the median voter on a left–right space', c4C.amber],
    ['1960', 'THE PARTY-IDENTIFICATION MODEL', 'The American Voter — Campbell and colleagues', 'the vote follows the long attachment: the party is the voter\u2019s inherited team', c4C.red],
  ]
  rows.forEach((row, i) => {
    const y = 62 + i * 92
    p.push(pol4CRrect(40, y, 620, 76, 10, c4C.panel, row[4], 1.8))
    p.push(pol4CTxt(64, y + 26, row[0], 12, row[4], 'start', '700'))
    p.push(pol4CTxt(64, y + 48, row[1], 9.5, c4C.tealInk, 'start', '700'))
    p.push(pol4CTxt(64, y + 64, row[2], 8.5, c4C.mid, 'start'))
    const words = row[3].split(' ')
    const l1 = words.slice(0, 9).join(' ')
    const l2 = words.slice(9).join(' ')
    p.push(pol4CTxt(300, y + 26, l1, 9, c4C.ink, 'start'))
    if (l2) p.push(pol4CTxt(300, y + 46, l2, 9, c4C.ink, 'start'))
    p.push(pol4CTxt(640, y + 30, i === 2 ? 'the long run' : i === 1 ? 'the choice' : 'the group', 9.5, row[4], 'end', '700'))
    p.push(pol4CTxt(640, y + 48, 'decides', 9.5, row[4], 'end', '700'))
  })
  p.push(pol4CRect(40, 344, 620, 40, c4C.paper, c4C.sep, 1.8, 8))
  p.push(pol4CTxt(350, 362, 'the exam line: year, book, author, mechanism — four facts per model; the three together are the behaviour census', 9.5, c4C.tealInk, 'middle', '700'))
  p.push(pol4CTxt(350, 376, '1944 → 1957 → 1960: three models in sixteen years, each keeping the others honest', 9, c4C.mid, 'middle'))
  return pol4CSvg(700, 420, aria, p.join(''))
}

/* F3 — Duverger's law: mechanical + psychological effects */
const pol4CFig3 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol4CRect(6, 6, 688, 406, c4C.paper, c4C.green, 1.6, 12))
  p.push(pol4CTxt(350, 32, 'Duverger\u2019s law (1954): one rule, two gears', 13, c4C.tealInk, 'middle', '700'))
  p.push(pol4CRrect(40, 62, 280, 120, 10, c4C.panel, c4C.teal, 2))
  p.push(pol4CTxt(180, 88, 'FPTP — single-seat districts', 10.5, c4C.tealInk, 'middle', '700'))
  p.push(pol4CTxt(180, 108, 'the winner takes the seat', 10, c4C.ink, 'middle'))
  p.push(pol4CTxt(180, 126, 'losers win nothing local', 10, c4C.ink, 'middle'))
  p.push(pol4CTxt(180, 152, 'Political Parties, 1954', 9, c4C.mid, 'middle'))
  p.push(pol4CRect(40, 200, 280, 92, c4C.paper, c4C.sep, 1.8, 10))
  p.push(pol4CTxt(180, 224, 'GEAR 1 — THE MECHANICAL', 10, c4C.teal, 'middle', '700'))
  p.push(pol4CTxt(180, 242, 'seat shares skew toward the winner', 9, c4C.ink, 'middle'))
  p.push(pol4CTxt(180, 260, '45% of votes can buy 74% of seats', 9, c4C.ink, 'middle'))
  p.push(pol4CTxt(180, 278, '(the 1952 Congress case: 364 of 489)', 8.5, c4C.mid, 'middle'))
  p.push(pol4CRect(40, 306, 280, 72, c4C.paper, c4C.sep, 1.8, 10))
  p.push(pol4CTxt(180, 330, 'GEAR 2 — THE PSYCHOLOGICAL', 10, c4C.amber, 'middle', '700'))
  p.push(pol4CTxt(180, 348, 'voters desert hopeless parties', 9, c4C.ink, 'middle'))
  p.push(pol4CTxt(180, 366, 'the ballot rounds the field to two', 9, c4C.ink, 'middle'))
  p.push(pol4CRrect(368, 62, 280, 120, 10, c4C.panel, c4C.amber, 2))
  p.push(pol4CTxt(508, 88, 'PROPORTIONAL REPRESENTATION', 10.5, c4C.amber, 'middle', '700'))
  p.push(pol4CTxt(508, 108, 'seats follow vote shares', 10, c4C.ink, 'middle'))
  p.push(pol4CTxt(508, 126, 'no wasted votes to fear', 10, c4C.ink, 'middle'))
  p.push(pol4CTxt(508, 152, 'the same book, the same year', 9, c4C.mid, 'middle'))
  p.push(pol4CRect(368, 200, 280, 92, c4C.paper, c4C.sep, 1.8, 10))
  p.push(pol4CTxt(508, 224, 'THE EFFECT', 10, c4C.teal, 'middle', '700'))
  p.push(pol4CTxt(508, 242, 'small parties survive their share', 9, c4C.ink, 'middle'))
  p.push(pol4CTxt(508, 260, 'no desertion pressure', 9, c4C.ink, 'middle'))
  p.push(pol4CTxt(508, 278, 'multiparty systems follow', 8.5, c4C.mid, 'middle'))
  p.push(pol4CArrow(320, 122, 368, 122, c4C.ink, 2.2))
  p.push(pol4CRect(368, 306, 280, 72, c4C.panel, c4C.sep, 1.6, 8))
  p.push(pol4CTxt(508, 330, 'the law\u2019s honesty', 10, c4C.tealInk, 'middle', '700'))
  p.push(pol4CTxt(508, 348, 'it is a tendency, not a destiny —', 9, c4C.ink, 'middle'))
  p.push(pol4CTxt(508, 366, 'India kept a multiparty field under FPTP', 9, c4C.ink, 'middle'))
  return pol4CSvg(700, 420, aria, p.join(''))
}

/* F4 — Sartori's seven-system census */
const pol4CFig4 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol4CRect(6, 6, 688, 416, c4C.paper, c4C.green, 1.6, 12))
  p.push(pol4CTxt(350, 32, 'the party-system census: Sartori\u2019s seven shelves (1976)', 13, c4C.tealInk, 'middle', '700'))
  const shelves: Array<[string, string, string]> = [
    ['ONE-PARTY', 'no contest permitted', c4C.red],
    ['HEGEMONIC PARTY', 'other lists exist, none may win', c4C.red],
    ['DOMINANT-PARTY', 'opposition legal, alternation absent', c4C.amber],
    ['TWO-PARTY', 'two poles alternate in office', c4C.teal],
    ['LIMITED MULTIPARTY', 'small coalitions, centripetal drive', c4C.teal],
    ['POLARISED MULTIPARTY', 'anti-system poles at both ends', c4C.amber],
    ['ATOMISED', 'many tiny parties, no centre holds', c4C.red],
  ]
  shelves.forEach((sh, i) => {
    const y = 62 + i * 42
    p.push(pol4CRrect(140, y, 300, 32, 8, c4C.panel, sh[2], 1.6))
    p.push(pol4CTxt(158, y + 20, sh[0], 10, sh[2], 'start', '700'))
    p.push(pol4CTxt(452, y + 20, sh[1], 8.5, c4C.mid, 'start'))
    p.push(pol4CTxt(120, y + 20, String(i + 1), 9.5, c4C.tealInk, 'end', '700'))
  })
  p.push(pol4CRect(140, 364, 300, 34, c4C.paper, c4C.sep, 1.6, 8))
  p.push(pol4CTxt(290, 386, 'the format\u2019s two axes: fragmentation and polarisation', 9.5, c4C.tealInk, 'middle', '700'))
  p.push(pol4CTxt(500, 386, 'Parties and Party Systems, 1976', 9.5, c4C.mid, 'middle'))
  return pol4CSvg(700, 430, aria, p.join(''))
}

/* S1 — the 1952 vs 2024 scale panel */
const pol4CSol1 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol4CRect(6, 6, 588, 216, c4C.paper, c4C.sep, 1.6, 10))
  p.push(pol4CTxt(294, 30, 'the two anchoring elections: 1952 and 2024 side by side', 12, c4C.tealInk, 'middle', '700'))
  p.push(pol4CRect(40, 52, 250, 118, c4C.panel, c4C.teal, 1.8, 10))
  p.push(pol4CTxt(165, 76, '1952 — THE FIRST', 10.5, c4C.tealInk, 'middle', '700'))
  p.push(pol4CTxt(165, 98, '17.3 crore electors', 10, c4C.ink, 'middle'))
  p.push(pol4CTxt(165, 118, '489 seats · Congress 364', 10, c4C.ink, 'middle'))
  p.push(pol4CTxt(165, 140, '45% of votes → 74% of seats', 9.5, c4C.amber, 'middle'))
  p.push(pol4CTxt(165, 158, '(the mechanical gear at work)', 8.5, c4C.mid, 'middle'))
  p.push(pol4CRect(298, 52, 250, 118, c4C.panel, c4C.amber, 1.8, 10))
  p.push(pol4CTxt(423, 76, '2024 — THE LARGEST', 10.5, c4C.amber, 'middle', '700'))
  p.push(pol4CTxt(423, 98, '97.97 crore electors', 10, c4C.ink, 'middle'))
  p.push(pol4CTxt(423, 118, '543 seats · 65.79% turnout', 10, c4C.ink, 'middle'))
  p.push(pol4CTxt(423, 140, '64.64 crore votes in 7 phases', 9.5, c4C.amber, 'middle'))
  p.push(pol4CTxt(423, 158, '19 April to 1 June', 8.5, c4C.mid, 'middle'))
  p.push(pol4CArrow(290, 110, 298, 110, c4C.ink, 2.2))
  p.push(pol4CTxt(294, 192, 'the roll grew 5.7-fold; the scale is the instrument\u2019s own biography', 9.5, c4C.ink, 'middle'))
  return pol4CSvg(600, 230, aria, p.join(''))
}

/* S2 — the party-system phases timeline */
const pol4CSol2 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol4CRect(6, 6, 588, 226, c4C.paper, c4C.sep, 1.6, 10))
  p.push(pol4CTxt(294, 30, 'India\u2019s party-system phases on one ruler', 12, c4C.tealInk, 'middle', '700'))
  p.push(pol4CLine(60, 92, 530, 92, c4C.ink, 2.6))
  const marks: Array<[number, string, string]> = [
    [95, '1952', 'Congress system'], [185, '1967', 'the break'],
    [285, '1977', 'Janata wave'], [380, '1989', 'coalition era'],
    [475, '2014', 'majority renewal'],
  ]
  marks.forEach((m) => {
    p.push(pol4CLine(m[0], 87, m[0], 97, c4C.ink, 2.2))
    p.push(pol4CTxt(m[0], 112, m[1], 9.5, c4C.tealInk, 'middle', '700'))
    p.push(pol4CTxt(m[0], 128, m[2], 8, c4C.mid, 'middle'))
  })
  p.push(pol4CTxt(294, 158, '1967: Congress falls to 283 of 520 — the first non-Congress state governments', 9.5, c4C.ink, 'middle'))
  p.push(pol4CTxt(294, 178, '1977: the Emergency\u2019s verdict — the first non-Congress national government', 9.5, c4C.ink, 'middle'))
  p.push(pol4CTxt(294, 198, '2014: the first single-party majority since 1984 — 282 of 543; 2019 renews it (303)', 9.5, c4C.ink, 'middle'))
  p.push(pol4CTxt(294, 214, 'the exam line: date, event, system-type — three facts per phase', 9, c4C.mid, 'middle'))
  return pol4CSvg(600, 240, aria, p.join(''))
}

/* S3 — the median-voter diagram */
const pol4CSol3 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol4CRect(6, 6, 588, 206, c4C.paper, c4C.sep, 1.6, 10))
  p.push(pol4CTxt(294, 30, 'Downs\u2019s convergence: two parties chase the median voter', 12, c4C.tealInk, 'middle', '700'))
  p.push(pol4CLine(80, 92, 510, 92, c4C.ink, 2.6))
  const voters: Array<[number, number]> = [[100, 2], [140, 3], [180, 4], [230, 6], [260, 7], [300, 9], [340, 8], [400, 6], [440, 4], [480, 2]]
  voters.forEach((v) => p.push(pol4CDot(v[0], 92 - v[1] * 2.4, c4C.mid, 3)))
  p.push(pol4CLine(295, 70, 295, 112, c4C.red, 2.4))
  p.push(pol4CTxt(295, 62, 'the median', 9.5, c4C.red, 'middle', '700'))
  p.push(`<circle cx="230" cy="80" r="10" fill="${c4C.paper}" stroke="${c4C.teal}" stroke-width="2.2"/>`)
  p.push(pol4CTxt(230, 132, 'party L drifts right', 9, c4C.teal, 'middle', '700'))
  p.push(`<circle cx="360" cy="80" r="10" fill="${c4C.paper}" stroke="${c4C.amber}" stroke-width="2.2"/>`)
  p.push(pol4CTxt(360, 132, 'party R drifts left', 9, c4C.amber, 'middle', '700'))
  p.push(pol4CArrow(238, 80, 284, 80, c4C.teal, 1.8, '4 3'))
  p.push(pol4CArrow(352, 80, 306, 80, c4C.amber, 1.8, '4 3'))
  p.push(pol4CTxt(294, 162, 'under FPTP two-pole competition, both parties converge on the median — the platform\u2019s pull', 9.5, c4C.ink, 'middle'))
  p.push(pol4CTxt(294, 182, 'the model\u2019s price: it assumes single-issue voting, honest parties and no valence — the critics\u2019 three doors', 9, c4C.mid, 'middle'))
  return pol4CSvg(600, 220, aria, p.join(''))
}

const pol4CBlocks: any[] = [
  { kind: 'heading', text: 'The Representation Question' },
  { kind: 'para', text: 'The representative model won the scale argument in 4.1; this seat prices its interior. The first question is the proxy\u2019s obligation: what does the elected actually owe? Edmund Burke\u2019s speech to the electors of Bristol (1774) is the charter of one answer. Parliament, Burke argued, is a deliberative assembly of ONE nation; the member owes the voters not industry alone but his judgement — "and he betrays, instead of serving you, if he sacrifices it to your opinion". The trustee model carries the argument: the voter chooses a person of judgement and then trusts it, across local interest, national interest and the member\u2019s own mature view — Burke\u2019s three objects of trust, the third expressly against bending to the first two.' },
  { kind: 'para', text: 'The delegate model answers from the other end: the member is an instructed agent who carries the constituents\u2019 will as a courier carries a letter. Its historical force is real — the American colonies\u2019 "no taxation without representation" was a delegate\u2019s claim — and its modern force is the recall question: why should a proxy outlive the instruction that elected him? The mandate model mediates: the VOTERS as a body instruct through the party\u2019s manifesto, and the elected carries the programme whole — the doctrine that makes manifestos binding documents and elections referendums on them. The party-proxy model completes the modern set: the voter chooses a TEAM, and the team\u2019s internal discipline — the whip — is what actually delivers the policy. Four theories, four homes for the judgement: the member, the voters, the manifesto, the party.' },
  { kind: 'figure', caption: 'The four theories of representation as cards: trustee (Burke 1774), delegate, mandate, and the responsible-party proxy — each with the judgement\u2019s home.', svg: pol4CFig1({ aria: 'Four cards of representation theories trustee delegate mandate party proxy' }) },
  { kind: 'callout', tone: 'definition', title: 'Representation — the working definition', text: 'Representation is the standing authorisation by which one body of persons acts, speaks and decides on behalf of another while remaining answerable to it — the authorisation renewable by election. The four theories disagree about the STANDING OF THE JUDGEMENT inside that authorisation: held in trust by the elected (trustee), carried per instruction (delegate), warranted by the programme (mandate), or embedded in the party\u2019s discipline (party proxy). The definition\u2019s answerability clause is what separates representation from mere agency or rulership.' },
  { kind: 'para', text: 'The second question is the voter\u2019s own behaviour, and the twentieth century answered it in three models sixteen years apart. The sociological model — Paul Lazarsfeld and colleagues\u2019 The People\u2019s Choice (1944), the Erie County panel study of the 1940 US election — found the vote following the group: class, church and locality decided before campaigns could move many votes; the campaign\u2019s effect was activation and reinforcement more than conversion. The economic model — Anthony Downs\u2019s An Economic Theory of Democracy (1957) — rebuilt the voter as a rational investor and the parties as competitors on a left–right space, each drifting toward the median voter whose position wins the majority. The party-identification model — Angus Campbell and colleagues\u2019 The American Voter (1960) — found the long attachment: a psychological identification with a party, inherited and stable, that filters perceptions and carries the vote through bad candidates and bad years alike.' },
  { kind: 'figure', caption: 'The three models of voting behaviour in order: 1944\u2019s group, 1957\u2019s calculation, 1960\u2019s attachment — each with its book, author and mechanism.', svg: pol4CFig2({ aria: 'Three row ladder of voting behaviour models 1944 1957 1960' }) },
  { kind: 'para', text: 'The third question is the system\u2019s shape — how electoral mechanics and party organisation build the field the voter walks into. Maurice Duverger\u2019s Political Parties (1954) stated the classic law: the single-member plurality rule (first-past-the-post) tends toward two-party competition, proportional representation tends toward multiparty systems. The law runs on two gears. The mechanical: seats skew toward winners — a party at 45% of votes can buy 74% of seats, exactly the 1952 Congress case (364 of 489). The psychological: voters desert hopeless parties because a wasted vote helps their least-preferred alternative — the ballot rounds the field to two. Both gears together are why the FPTP map fills with two-pole competition and the PR map fills with coalitions.' },
  { kind: 'callout', tone: 'insight', title: 'The law is a tendency — India is the standing counter-example', text: 'Duverger\u2019s law is a tendency, not a destiny, and India is its standing exhibit: under FPTP at national scale, the party system moved from dominant-party to multiparty-coalition without ever settling into two poles. The reason is the geography: cleavages are state-wise, so a party with 15% spread thin across 543 districts wins few seats, while a party with 30% concentrated in a region wins many — the mechanical gear cuts by geography, not just share. The general lesson: electoral mechanics interact with the cleavage structure; the law names the interaction, not the outcome.' },
  { kind: 'para', text: 'Giovanni Sartori\u2019s Parties and Party Systems (1976) gave the systems their census. Two axes do the work: fragmentation (how many relevant parties) and polarisation (how far the poles sit from each other and from the system\u2019s centre). Seven shelves follow: one-party; hegemonic party (other lists exist, none may win); dominant-party (opposition legal, alternation absent); two-party; limited multiparty (small coalitions, centripetal competition); polarised multiparty (anti-system poles at both ends, the centre squeezed); and atomised (many tiny parties, no centre holds). The census\u2019s diagnostic teeth are the anti-system test and the relevance test — a party is relevant by coalition potential or blackmail potential — and the shelves are where the comparative exam questions live.' },
  { kind: 'figure', caption: 'Sartori\u2019s seven shelves in order, each with its one-line tell — the format\u2019s two axes are fragmentation and polarisation.', svg: pol4CFig4({ aria: 'Seven shelf ladder of Sartori party systems one party to atomised' }) },
  { kind: 'derivation', title: 'From the two gears to the two-party prediction', statement: 'The mechanical and psychological gears chain into Duverger\u2019s two-party tendency.', steps: [
    { label: 'Start', explanation: 'Start with the rule: single-seat districts, winner takes the seat, no proportional correction.' },
    { label: 'Gear 1', explanation: 'Mechanical: the seat share overshoots the vote share — the 45%-to-74% skew of 1952\u2019s Congress (364 of 489 seats at 45% of votes).' },
    { label: 'Gear 2', explanation: 'Psychological: the desertion — a voter whose favourite cannot win locally shifts to the better-placed alternative, because a wasted vote empowers the least-preferred winner.' },
    { label: 'Chain', explanation: 'The skew starves third parties of seats; the desertion starves them of votes; each gear feeds the other round after round.' },
    { label: 'Conclude', explanation: 'Hence the tendency to two poles under FPTP — and its reversal under PR, where seats follow shares and no desertion pressure exists.' },
  ], result: 'Skew starves seats, desertion starves votes, each feeds the other — the two-party tendency under FPTP.' },
  { kind: 'para', text: 'India\u2019s party-system evolution prices the whole census in one polity\u2019s history. The Congress system (1952–1967): the 1952 election gave Congress 364 of 489 seats at 45% of votes — dominance by the mechanical gear — while the opposition\u2019s fragmentation inside a federal structure kept the system competitive below the summit; Rajni Kothari\u2019s classic account named it "party of consensus" against "parties of pressure". The 1967 break: Congress fell to 283 of 520, and the first non-Congress governments took office in several states — the dominance\u2019s first crack. The 1977 Janata wave: the Emergency\u2019s verdict produced the first non-Congress national government. The coalition era (1989–2014): no single party reached the majority line, and the national governments were alliances — the multiparty shelves\u2019 Indian edition. The 2014 renewal: the first single-party majority since 1984 (282 of 543), renewed in 2019 (303), and in 2024 the largest election ever run returned a coalition-dependent outcome — the system\u2019s pendulum, still swinging.' },
  { kind: 'figure', caption: 'The two anchoring elections and the five phases of India\u2019s party system — the chapter\u2019s India spine on one ruler.', svg: pol4CSol1({ aria: 'Side by side panels of 1952 and 2024 Indian elections' }) },
  { kind: 'table', head: ['Phase', 'Span', 'System type (Sartori shelf)', 'The anchor event'], rows: [
    ['The Congress system', '1952–1967', 'dominant-party', '364 of 489 at 45% of votes (1952)'],
    ['The break', '1967', 'dominant-party, eroding', '283 of 520; non-Congress state governments'],
    ['The Janata wave', '1977', 'two-pole moment', 'the Emergency\u2019s verdict; first non-Congress centre'],
    ['The coalition era', '1989–2014', 'limited/polarised multiparty', 'no single-party majority; alliances govern'],
    ['The renewal', '2014–', 'dominant-party again', '282 of 543 (2014), 303 (2019); 2024 returns a coalition'],
  ] },
  { kind: 'example', title: 'Price a swing seat\u2019s tactical desertion under FPTP', steps: [
    'Setup: a three-cornered contest — party A leads with 40%, party B holds 35%, party C (the voter\u2019s favourite) polls 25% and is fading.',
    'Apply the psychological gear: the C-voter\u2019s ballot cannot win locally; between A and B the voter prefers B.',
    'Compute the desertion: enough C-voters shifting make B competitive — the wasted-vote pressure is the model\u2019s engine.',
    'Check the boundary: if C is concentrated (a regional strongman\u2019s seat), the desertion pressure fails — the geography override, India\u2019s standing case.',
    'Hence the prediction: desertion follows viability, and viability is local — the law works district by district, not nationally.',
  ], answer: 'Desert where the favourite is locally hopeless; the geography overrides the national share.' },
  { kind: 'para', text: 'The seat\u2019s India spine carries one more institutional note, priced as a leak line: the anti-defection law (the Tenth Schedule, 1985) and the Representation of the People Act\u2019s salient features are the constitutional machinery\u2019s ground, and they live in chapter 7\u2019s register — this seat\u2019s job is the behaviour-and-system census, and the machinery\u2019s depth stays with its chapter. The same discipline sends the Election Commission\u2019s detail to ch.7 while the 2024 instrument\u2019s scale stays here: 97.97 crore electors (up 7.43% from 2019\u2019s 91.20 crore), 65.79% certified turnout, 64.64 crore votes polled across seven phases from 19 April to 1 June — the representative machine\u2019s largest single run, and the chapter\u2019s standing anchor for every system question.' },
  { kind: 'para', text: 'The mandate theory\u2019s modern tension deserves its closing minute. The doctrine asks the manifesto to be binding; the coalition era asks the manifesto to be negotiable — no alliance governs a whole programme, and the pre-electoral common-minimum-programme device is the mandate\u2019s coalition-era mutation. The examination\u2019s comparative value: the trustee who defies the mandate invokes Burke; the delegate who obeys it invokes the voters\u2019 instruction; the party that defends it invokes the whip\u2019s discipline — three defences, three theories, one seat\u2019s worth of practice.' },
  { kind: 'callout', tone: 'historical', title: 'Bristol, 1774 — the speech that still runs every parliamentary crisis', text: 'Burke was addressing electors angry that he had voted against their instructions on a local question. His reply — the parliament is the nation\u2019s deliberative assembly, not a congress of ambassadors — lost nothing of the voters\u2019 dignity: their interest deserved his attention, their opinion his respect, their business his unremitted industry. Sixteen years later the Reflections (1790) completed the conservative frame; the exam\u2019s favourite date-pair (1774 to 1790) brackets the member\u2019s judgement at the centre of both representation and conservatism.' },
  { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'UPSC CSE GS-II prices "salient features of the RPA" (ch.7) and the party-system evolution; UGC-NET Political Science prices Duverger\u2019s law, Sartori\u2019s typology, and the three behaviour models (the 1944/1957/1960 trio recurs); CUET asks representation theories at definition depth; A/IB-level politics prices voting behaviour and party systems comparatively. Exam-style drill: given an election result, name the system shelf, the mechanical gear\u2019s effect, and the behavioural model that best explains the movement.' },
  { kind: 'heading', text: 'The Behaviour Read: Three Models on One Result' },
  { kind: 'para', text: 'The models earn their keep on fresh results. Take a swing-seat swing: the group model reads the shift as the locality\u2019s mood (the factory\u2019s closure moved the ward); the identification model reads it as attachment\u2019s erosion among the young; the economic model reads it as the median\u2019s move on the issue that dominated. Three readings, all partially true — the models are layers, not rivals. The exam\u2019s craft is assigning weights: which layer carries THIS result, and what evidence would settle it — panel data for identification, exit-issue splits for the median, demographic breaks for the group. Three sentences, three layers, one result — the behaviour census\u2019s whole craft.' },
  { kind: 'para', text: 'The chapter\u2019s last seat opens the register the ballot\u2019s rhythm cannot hold: the groups, interests and movements that act daily where elections act once in five years. The civil-society arena that 4.2\u2019s five-arena test placed first among equals is D\u2019s whole ground — the pressure register\u2019s typology, its theories, and its Indian showcase from the chambers to the borders.' },
  { kind: 'para', text: 'Burke\u2019s one-nation passage deserves a second reading because it carries the whole theory\u2019s dignity claim. The parliament, he told Bristol, is not a congress of ambassadors with instructions to defend particular interests — "you choose a member indeed; but when you have chosen him, he is not a member of Bristol, but he is a MEMBER OF PARLIAMENT". The capitalised claim is the trustee\u2019s constitutional ground: the member\u2019s duty runs to the nation through the seat, and the constituency\u2019s interest is one object of the trust among three. The dignity claim has a modern echo in every debate about the whip: when a member rebels, the trustee says conscience; the party says instruction; the court in the anti-defection era says the ticket is not transferable. Three registers, one seat.' },
  { kind: 'para', text: 'Lazarsfeld\u2019s panel design supplied the campaign\u2019s own census, and its three verbs are still the field\u2019s vocabulary. ACTIVATION: the campaign wakes latent predispositions — the union household is moved to vote at all. REINFORCEMENT: the campaign hardens the existing attachment — the partisan hears her own side\u2019s message and stays. CONVERSION: the rarest — actual switching, priced at a few percentage points in 1940 and rarely higher since. The three verbs explain why campaigns cost so much and change so little: they work the margins of a distribution the group structure has already drawn. The exam\u2019s favourite inversion: the campaign\u2019s purpose is not to change minds but to move the activated, reinforce the attached, and convert the few.' },
  { kind: 'para', text: 'Rajni Kothari\u2019s account of the Congress system sharpened the dominant-party shelf\u2019s Indian edition. The system was competitive despite one party\u2019s permanence: the Congress was the "party of consensus" — a coalition of factions absorbing every interest into its tent — while the opposition played "parties of pressure", competing to influence the consensus from outside rather than to replace it. Power flowed through the party\u2019s internal factions to the states\u2019 machines, and the 1967 break came precisely when the internal factions and the external pressures realigned against the centre. The lesson for the census: a dominant-party system can be MORE competitive in effect than a nominal two-party system — dominance and competitiveness are different axes, and Sartori\u2019s shelves keep them distinct.' },
  { kind: 'para', text: 'Volatility is the behaviour census\u2019s dynamic variable — the share of voters switching parties between elections — and India\u2019s 1967–1971 realignment is the textbook case of high volatility under low conversion. The 1967 elections broke the Congress system in the states; the 1969 party split realigned the factions; the 1971 election re-consolidated a new majority under a personalised campaign — the garibi hatao register — while the old attachments never returned whole. The models read the sequence in layers: the group structure loosened (the monolithic Congress coalition fragmented), identification transferred to leaders rather than parties, and the median\u2019s position was redefined by the campaign itself. Volatility is where the three models compete hardest, and the exam\u2019s best essays price it in exactly that order.' },
  { kind: 'para', text: 'The economic model\u2019s critics opened three doors the model\u2019s honesty requires. The single-dimension door: real elections are multi-dimensional — religion, region, language, welfare, identity — and the left–right line is a Western compression that fits India\u2019s field poorly. The honest-party door: convergence predictions assume parties can move freely, but primaries, factions and coalition anchors lock platforms. The valence door: many issues are valence issues — everyone wants growth, honesty, security; the competition is over who delivers, not over the position — and valence competition breaks the median\u2019s pull because positions do not distinguish the parties. The three doors are the exam\u2019s standing critique set, and the model\u2019s defenders answer with the doors\u2019 own tools: dimensions can be folded, anchors are just constraints, and valence can be modelled as position-on-competence.' },
  { kind: 'para', text: 'The PR family\u2019s internal census matters for the comparative paper. List PR: parties rank candidates; the voter chooses the list; proportionality is high and the party\u2019s control high. Single transferable vote (STV): candidates compete within multi-member constituencies; the voter ranks individuals; proportionality is good and the local link strong — Ireland\u2019s system, the same country whose citizens\u2019 assembly priced 4.1\u2019s deliberative ground. Mixed-member proportional (MMP): district seats keep the local link while list seats restore proportionality — Germany\u2019s design, and the reformers\u2019 favourite because it re-tunes Duverger\u2019s gears rather than abolishing them. The family\u2019s lesson: proportionality is a dial, not a switch — the threshold, the district magnitude and the list type are the dials, and every exam question about "PR" is really about the dial settings.' },
  { kind: 'para', text: 'The coalition era\u2019s craft deserves its own register because it governed India for a quarter-century (1989–2014). The devices: the pre-poll alliance\u2019s seat-sharing arithmetic, the common minimum programme\u2019s mandate floor, the coordinating committee\u2019s dispute mechanism, and the coordination failure\u2019s ever-present risk — governments fell when the floor\u2019s sponsors withdrew. The system\u2019s durability surprise: despite the fragility jokes, coalition governments completed terms increasingly often as the era matured — the parties learned the craft, which is the census\u2019s quiet finding: system types are learned behaviours, not just mechanical outputs. The 2014 majority broke the era; the 2024 result restored its arithmetic — the craft\u2019s value repriced in one decade.' },
  { kind: 'para', text: 'The 2024 instrument\u2019s phase-craft is the scale paragraph\u2019s operational note. Seven phases from 19 April to 1 June moved the vote across the country\u2019s climate bands — the Election Commission\u2019s standing answer to deploying over a million polling stations and the security envelope the exercise needs — and the 64.64 crore votes polled were counted on 4 June in a single day. The phases\u2019 exam value is the instrument\u2019s honesty: the phased calendar is a logistics choice, not a fairness choice, and its cost (a six-week campaign) and benefit (every station fully resourced) are both real. The 97.97 crore roll\u2019s 7.43% growth over 2019\u2019s 91.20 crore is the demographic denominator\u2019s own update — the machine\u2019s census inside the election\u2019s census.' },
  { kind: 'para', text: 'The behaviour census closes with the seat\u2019s drill discipline. Four facts per model (year, book, author, mechanism); two gears per law; two axes per system census; four numbers per instrument — the counts are small because the concepts are exact. The exam\u2019s failure mode is the vague middle: "Duverger-ish effects" and "Sartori-like patterns" earn nothing; the gears\u2019 names and the axes\u2019 names earn everything. Drill to the names, then argue in that exact order — the exercises below run the drill, and the exam’s marks follow the discipline.' },
  { kind: 'terms', items: [
    { term: 'The trustee model', def: 'Burke\u2019s Bristol doctrine (1774): the member owns his judgement and owes the voters its honest use — the judgement held in trust' },
    { term: 'The delegate model', def: 'the member as instructed agent: the constituents\u2019 will travels with him, and obedience is the duty' },
    { term: 'The mandate theory', def: 'the manifesto as the voters\u2019 standing instruction: the elected carries the programme whole — in coalition eras, the common minimum programme is its floor' },
    { term: 'The party-proxy model', def: 'the responsible-party view: the voter chooses a team, and the whip\u2019s discipline is what delivers the policy' },
    { term: 'The sociological model', def: 'Lazarsfeld\u2019s 1944 finding: the vote follows the group — class, church, locality — with campaigns activating and reinforcing more than converting' },
    { term: 'The economic model', def: 'Downs\u2019s 1957 construction: parties compete on an issue space and converge on the median voter — the vote as an investment' },
    { term: 'The party-identification model', def: 'Campbell\u2019s 1960 finding: a stable psychological attachment to a party, inherited and filtering, carries the vote through bad years' },
    { term: 'Duverger\u2019s law', def: 'the 1954 tendency: FPTP drives two-pole competition through the mechanical seat-skew and the psychological wasted-vote desertion; PR keeps multiparty fields' },
    { term: 'Sartori\u2019s census', def: 'the 1976 sorting of party systems on fragmentation and polarisation — seven shelves from one-party to atomised' },
    { term: 'The Congress system', def: 'Kothari\u2019s name for 1952–1967 India: a party of consensus against parties of pressure — dominant-party competition without alternation' },
    { term: 'Volatility', def: 'the share of voters switching parties between elections — the dynamic variable the three behaviour models compete to explain' },
    { term: 'Valence issues', def: 'issues where all agree on the goal (growth, honesty, security) and compete over who delivers — the median\u2019s pull\u2019s breaker' },
  ] },
  { kind: 'para', text: 'The discipline machinery behind the party-proxy model is worth its own minute, because the whip is where the theories collide in practice. A three-line whip makes attendance and voting a party matter; defiance risks suspension — the membership\u2019s loss — and, in India\u2019s post-1985 legal frame, the seat\u2019s loss through the anti-defection process. The comparative lesson: the proxy model\u2019s strength (discipline delivers the manifesto) is also its cost (the member\u2019s independent judgement is priced out), and every parliament\u2019s rulebook is a negotiated answer to that trade — the UK\u2019s lenient conscience-day convention, India\u2019s strict Schedule, and the United States\u2019s weaker party grip (where defectors survive) are three answers to one question. The exam prices the comparison: name the rule, the risk, and the theory the rule implicitly favours.' },
  { kind: 'para', text: 'The realignment register\u2019s later beats complete the phase timeline\u2019s behaviour column. 1977: the Emergency\u2019s verdict assembled a coalition of convenience (the Janata wave) whose attachments collapsed as fast as they formed — volatility\u2019s extreme. 1980: the re-split delivered Congress back — the attachment\u2019s residual strength. 1989: the coalition era opened on the cleavage structure\u2019s deeper migration — caste and region becoming the group model\u2019s new axes, with the Mandal-era politics of the 1990s re-drawing the group map entirely. The three beats teach the census\u2019s dynamic lesson: the models persist, but their variables re-draw — the group\u2019s definition changes, the median\u2019s issue-space changes, and the attachments re-attach to new objects. Behaviour theory is a lens kit, not a snapshot.' },
  { kind: 'para', text: 'The measurement honesty note closes the behaviour column. Panel studies (1940\u2019s Erie design) track the same voters — the only design that can price conversion — but they are expensive and small. Exit polls sample at the booth — fast and current, but subject to the day\u2019s mood and the answer\u2019s performance. Aggregate ecological inference reads constituency-level data — cheap at scale, but vulnerable to the ecological fallacy (the group pattern may not hold for the individual). India\u2019s census-scale instruments (the 97.97 crore roll, the 64.64 crore votes) are the aggregate layer\u2019s extreme case. The exam\u2019s craft: match the claim to the design — a conversion claim needs a panel, a mood claim can use an exit poll, a seat-share claim uses the aggregate.' },
  { kind: 'para', text: 'The comparative triad the exam loves — the United Kingdom, Germany, India — prices the systems census across the whole dial. The UK: FPTP with national two-pole habit and third-party pockets (Scotland\u2019s concentrated shares); the mechanical gear at its purest. Germany: MMP with a 5% threshold — proportionality disciplined by a filter, the local link kept by the constituency half; the two-vote ballot is the dial\u2019s most-cited design. India: FPTP over state-wise cleavages — the geography\u2019s multipartyism, the coalition craft\u2019s quarter-century, the 2014 majority\u2019s exception. Three systems, three dial settings, one census — the comparative paper\u2019s standing triangle.' },
  { kind: 'para', text: 'The 1952 anchor deserves its craft note because the first election invented the instrument\u2019s vocabulary. The vote ran from 25 October 1951 to 21 February 1952 — over four months of phased polling — and with roughly 85% of the population unable to read, the ballot was the box: each party\u2019s symbol sat on its own separate box, and the voter dropped the paper into the candidate\u2019s box. The symbols-and-boxes device is the census\u2019s founding answer to a scale-plus-literacy problem, and its descendants (the symbol\u2019s legal protection, the reserved symbols register, the EVM\u2019s symbol panel) run through every later instrument to 2024\u2019s machine panel. The exam\u2019s line: the first election\u2019s craft is the reason the symbol remains the Indian party system\u2019s legal identity — 17.3 crore voters on the roll, 489 seats in the house, and a device the whole republic still carries.' },
  { kind: 'quiz', items: [
    { q: 'Burke\u2019s Bristol position (1774) holds that the member owes his constituents', options: [
      'strict obedience to their instructions on every question',
      'industry alone, with judgement left to the party\u2019s whip',
      'obedience to the manifesto alone',
      'his judgement — and he betrays them if he sacrifices it to their opinion',
      'his vote in exchange for local patronage',
    ], answer: 3,
      explain: 'Option 3 is Burke\u2019s trustee doctrine verbatim — parliament is a deliberative assembly of one nation, and the member\u2019s mature judgement is the trust\u2019s third object. Option 0 is the delegate model Burke argued against; option 1 misstates Burke (industry is owed, but not judgment-free); option 2 is the mandate theory\u2019s charter, a later frame; option 4 is not a theory of representation at all. The judgement\u2019s home is the exam\u2019s discriminator.' },
    { q: 'Duverger\u2019s law (1954) links electoral mechanics to party systems through', options: [
      'proportional representation\u2019s majoritarian drift',
      'the two-turnover test\u2019s consolidation effect',
      'the median voter\u2019s unilateral veto',
      'Sartori\u2019s anti-system relevance test',
      'the mechanical seat-skew plus the psychological wasted-vote desertion, driving FPTP toward two poles',
    ], answer: 4,
      explain: 'Option 4 names both gears: seats skew toward winners (mechanical — 45% of votes buying 74% of seats in 1952), and voters desert hopeless parties (psychological), each feeding the other toward two-pole competition under FPTP. Option 0 inverts the law; option 1 imports Huntington\u2019s consolidation vocabulary; option 2 is Downs\u2019s convergence mechanism, not Duverger\u2019s; option 3 is Sartori\u2019s relevance test. Two gears, one law — the exam\u2019s pinned pair.' },
    { q: 'Sartori\u2019s 1976 census sorts party systems on', options: [
      'fragmentation and polarisation — seven shelves from one-party to atomised',
      'vote shares and seat shares only',
      'the mechanical and psychological effects',
      ' turnout and volatility',
      'input and output legitimacy',
    ], answer: 0,
      explain: 'Option 0 is Sartori\u2019s two axes and seven shelves (one-party, hegemonic, dominant-party, two-party, limited multiparty, polarised multiparty, atomised). Option 2 is Duverger\u2019s gears; option 3 is behavioural measures, not system types; option 4 is Scharpf\u2019s ledger from 4.1; option 1 describes the Garrisonian arithmetic Sartori explicitly refused as sufficient. The axes-first discipline is the census\u2019s craft.' },
    { q: 'India\u2019s 1952 first general election priced Duverger\u2019s mechanical gear because', options: [
      'Congress won 45% of seats on 74% of votes',
      'Congress won 364 of 489 seats on about 45% of votes — the seat share overshooting the vote share',
      'the opposition won a majority of seats on a minority of votes',
      ' turnout exceeded 60% in the first election',
      'the election used proportional representation',
    ], answer: 1,
      explain: 'Option 1 is the pinned case: 17.3 crore electors, 489 seats, Congress at 364 seats — about 74% of seats — on roughly 45% of votes, the mechanical gear\u2019s textbook skew. Option 0 swaps the two numbers; option 3 inverts the result; option 4 is the 2024 figure\u2019s territory (65.79%); option 5 is false — India has used FPTP throughout. The skew\u2019s direction (seats overshoot votes for the winner) is the gear\u2019s signature.' },
    { q: 'Downs\u2019s 1957 model predicts that under two-pole competition both parties converge on', options: [
      'their own bases\u2019 preferred platforms',
      'the ideological poles farthest apart',
      'the incumbent\u2019s last platform',
      'the position of the median voter',
      'the anti-system parties\u2019 position',
    ], answer: 3,
      explain: 'Option 3 is the median-voter theorem\u2019s core: in a one-dimensional issue space with single-peaked preferences, the platform that captures the median wins, so both parties drift toward it — the convergence the diagram prices. Option 0 describes base-first strategy (the divergence result when primaries or identity voting bite); option 1 is polarisation, the model\u2019s opposite; option 2 and option 4 are not Downs\u2019s predictions. The model\u2019s three doors — single issue, honest parties, no valence — are its honest limits.' },
  ] },
  { kind: 'exercises', sets: [
    { level: 'L1', questions: [
      { q: 'State the trustee and delegate models in one line each, with their charter.', solution: [
        'Trustee: the member owns his judgement — the voters choose a person and trust it (Burke, Bristol, 1774).',
        'Delegate: the member carries the constituents\u2019 instructions as an agent — the judgement travels with them.',
        'Check: the models disagree about where the judgement sits, not about election itself.',
      ], answer: 'Trustee = judgement in trust (Burke 1774); delegate = judgement per instruction.' },
      { q: 'Name the three voting-behaviour models with year and book.', solution: [
        'The trio in order.',
        '(1) Sociological — The People\u2019s Choice, 1944 (Lazarsfeld). (2) Economic — An Economic Theory of Democracy, 1957 (Downs). (3) Party identification — The American Voter, 1960 (Campbell and colleagues).',
        'Check: group, calculation, attachment — the three mechanisms in sixteen years.',
      ], answer: '1944 sociological, 1957 economic, 1960 party identification.' },
    ] },
    { level: 'L2', questions: [
      { q: 'Compute the 1952 mechanical skew: seats won against votes polled.', solution: [
        'The numbers: Congress 364 seats of 489 at about 45% of votes.',
        'Compute the seat share: 364 / 489 ≈ 74.4%.',
        'Compute the skew: 74.4 − 45 ≈ 29.4 points of overshoot — the mechanical gear\u2019s signature.',
        'Check: the overshoot is the FPTP rule\u2019s arithmetic, not fraud — single-seat districts convert pluralities into seat majorities.',
      ], figures: [{ caption: 'The 1952 skew on one bar: 45% of votes buying 74% of seats — the mechanical gear\u2019s signature.', svg: pol4CSol1({ aria: 'Bar showing 45 percent votes converting to 74 percent seats 1952' }) }], answer: 'About 74% of seats on 45% of votes — a 29-point overshoot.' },
      { q: 'State Duverger\u2019s law with its two gears, and name the Indian counter-pressure.', solution: [
        'The law: FPTP tends to two-party competition; PR tends to multiparty systems (Political Parties, 1954).',
        'Gear 1 — mechanical: seat shares skew toward winners. Gear 2 — psychological: voters desert locally hopeless parties.',
        'The counter-pressure: India\u2019s cleavages are state-wise, so concentrated regional shares beat thin national ones — the geography overrides the national field\u2019s two-pole pull.',
      ], answer: 'Two gears under FPTP; geography keeps India multiparty.' },
      { q: 'Place three systems on Sartori\u2019s census: 1950s India, 1950s USA, 1970s Chile.', solution: [
        '1950s India: opposition legal, alternation absent — the dominant-party shelf.',
        '1950s USA: two poles alternate — the two-party shelf.',
        '1970s Chile: anti-system poles at both ends, the centre squeezed — the polarised multiparty shelf.',
        'Check: the two axes (fragmentation, polarisation) do the sorting; the shelves name the format.',
      ], answer: 'Dominant-party, two-party, polarised multiparty.' },
    ] },
    { level: 'L3', questions: [
      { q: 'Derive the two-party tendency from the two gears in four moves.', solution: [
        'Gear 1: FPTP\u2019s winner-take-all converts pluralities into seat majorities — 45% of votes to 74% of seats (1952).',
        'Gear 2: the desertion — a locally hopeless favourite\u2019s vote empowers the least-preferred alternative, so voters shift to viable alternatives.',
        'Chain: the skew starves third parties of seats; the desertion starves them of votes; each gear feeds the other.',
        'Conclude: two poles under FPTP; under PR seats follow shares and the desertion pressure fails — multiparty follows.',
      ], figures: [{ caption: 'The two-gear chain: skew starves seats, desertion starves votes, each feeds the other.', svg: pol4CSol3({ aria: 'Diagram of mechanical and psychological gears feeding each other' }) }], answer: 'Skew and desertion chain into the two-pole tendency; PR breaks the chain.' },
      { q: 'A voter\u2019s favourite polls third and fading in a FPTP seat she cares about. What does the economic model predict, and what would override it?', solution: [
        'The prediction: desertion — she shifts to the better-placed of her acceptable alternatives, because a wasted vote helps her least-preferred winner.',
        'Override one: strong local attachment — the identification model\u2019s pull can hold the hopeless vote.',
        'Override two: concentration — if her favourite\u2019s support is geographically dense (a regional stronghold), viability is local and the desertion pressure fails.',
        'Hence: the prediction is the default, the overrides are the interesting case — the exam prices the overrides.',
      ], answer: 'Desertion by default; attachment and geographic concentration override it.' },
      { q: 'Reconstruct the mandate theory\u2019s coalition-era mutation.', solution: [
        'The doctrine\u2019s charter: the manifesto is the voters\u2019 instruction; the elected carries it whole.',
        'The coalition-era problem: no alliance governs a whole programme — the common-minimum-programme device narrows the mandate to its shared floor.',
        'The mutation\u2019s theory: the mandate binds at the floor and floats above it — the trustee\u2019s room returns inside the coalition\u2019s margins.',
        'Conclude: the mandate survives as a floor, not a full programme — the party-proxy and trustee frames re-enter where the manifesto ends.',
      ], answer: 'The mandate binds as the coalition\u2019s floor; above it, trustee and whip rules resume.' },
    ] },
    { level: 'L4', questions: [
      { q: 'Price India\u2019s party-system evolution against Sartori\u2019s shelves, phase by phase.', solution: [
        '1952–1967: dominant-party — opposition legal and active (the parties of pressure), alternation absent (364 of 489).',
        '1967: the dominance erodes — 283 of 520 and non-Congress state governments; still dominant-party, now contested.',
        '1977: a two-pole moment — the Emergency\u2019s verdict gave the first non-Congress national government.',
        '1989–2014: multiparty coalition — limited multiparty\u2019s Indian edition, with polarised episodes.',
        '2014–: the renewal — 282 of 543 (2014), 303 (2019), and 2024\u2019s coalition-dependent return: the shelves remain the sorting grid.',
      ], figures: [{ caption: 'The five phases on one ruler: 1952, 1967, 1977, 1989, 2014 — with each phase\u2019s shelf named.', svg: pol4CSol2({ aria: 'Timeline of India party system phases 1952 to 2014' }) }], answer: 'Dominant-party, eroding dominant, two-pole moment, multiparty coalition, renewal.' },
      { q: 'The 2024 election\u2019s four census numbers anchor the chapter. State them and price the turnout against the roll\u2019s growth.', solution: [
        'The roll: 97.97 crore electors, up 7.43% from 2019\u2019s 91.20 crore.',
        'The turnout: 65.79% certified; the votes polled: 64.64 crore.',
        'The scale: 543 seats, seven phases, 19 April to 1 June 2024.',
        'Price: the raw ratio 64.64 / 97.97 ≈ 65.98% brackets the certified 65.79% — the certified figure is the audited denominator\u2019s answer; the roll\u2019s 5.7-fold growth since 1952\u2019s 17.3 crore is the instrument\u2019s biography.',
      ], answer: '97.97 crore electors, 65.79%, 64.64 crore votes, 543 seats; the roll grew 5.7-fold since 1952.' },
      { q: 'A coalition partner defects mid-term. Which representation theories are invoked by each side of the argument?', solution: [
        'The defector\u2019s defence: the party-proxy theory inverted — the members, not the party, hold the judgement; the mandate\u2019s floor no longer reflects the coalition\u2019s reality.',
        'The government\u2019s charge: the mandate theory — the voters elected the alliance\u2019s floor, and defection breaks the instruction.',
        'The anti-defection frame (the Tenth Schedule, 1985): the law sides with the party against the individual member — a party-proxy ruling with delegate-shaped exceptions.',
        'Conclude: the same event prices three theories at once — the exam\u2019s best comparative set.',
      ], answer: 'Defector invokes the inverted proxy; government invokes the mandate; the law rules for the party.' },
    ] },
    { level: 'L5', questions: [
      { q: 'The three behaviour models are layers, not rivals. Show the layering on a single election result, with the evidence that would settle each layer\u2019s weight.', solution: [
        'The result: a swing seat swings on a factory closure.',
        'Layer 1 (group, 1944): the locality\u2019s mood moved — evidence: demographic breaks (the ward\u2019s workers shifted as a block).',
        'Layer 2 (identification, 1960): attachment eroded among the young — evidence: panel data showing lifetime identifiers breaking ranks for the first time.',
        'Layer 3 (economic, 1957): the median moved on the dominant issue — evidence: exit polls\u2019 issue-splits showing the economy ranking first.',
        'Conclude: the layers assign weights by evidence type; the exam\u2019s craft is matching layer to evidence, not choosing a winner.',
      ], figures: [{ caption: 'The median\u2019s pull: two parties drift toward the median voter under two-pole competition.', svg: pol4CSol3({ aria: 'Median voter convergence diagram with two party dots drifting inward' }) }], answer: 'Three layers, three evidence types — panel, exit-splits, demographic breaks.' },
      { q: 'Repair the claim that "Duverger\u2019s law failed in India because India has many parties under FPTP".', solution: [
        'The law\u2019s claim: a TENDENCY toward two poles, conditional on the cleavage structure — not a mechanical destiny.',
        'The interaction: India\u2019s cleavages are state-wise; concentrated regional shares convert to seats while thin national shares do not — the mechanical gear itself produces regional multipartyism.',
        'The evidence: at the STATE level (the district competition\u2019s real arena), two-pole tendencies repeatedly appear — the law works where its unit (the district) is honoured.',
        'Hence the repair: the law did not fail; its scope was misread — the district, not the nation, is the law\u2019s unit.',
      ], answer: 'The law holds district by district; the nation-level multipartyism is the geography\u2019s aggregation, not a failure.' },
    ] },
    { level: 'L6', questions: [
      { q: 'Design an electoral rule that maximises proportionality WITHOUT Duverger\u2019s multipartyism explosion, and defend it against the two classic objections.', solution: [
        'The design: a mixed-member proportional system with a raised threshold (say 5%) and closed regional lists — PR\u2019s proportionality with a desertion-like filter.',
        'Defence one (against "it entrenches big parties"): the threshold filters dust, not difference — parties with real regional concentration clear it; the filter is the mechanical gear\u2019s honest minimum.',
        'Defence two (against "it breaks the local link"): the mixed-member design keeps constituency seats — the local link survives alongside the list seats that restore proportionality.',
        'Conclude: the rule is Duverger\u2019s two gears re-tuned — the threshold re-creates desertion\u2019s filter at the list level while the district seats keep the geography\u2019s voice.',
      ], answer: 'Mixed-member PR with a 5% threshold: proportionality with an honest filter and a kept local link.' },
      { q: 'Burke\u2019s trustee doctrine and the anti-defection law point in opposite directions. Construct the principled reconciliation a constitutional court might write.', solution: [
        'State the tension: Burke protects the member\u2019s judgement against the voters\u2019 instruction; the Tenth Schedule protects the party\u2019s discipline against the member\u2019s judgement.',
        'Find the distinction: Burke\u2019s trustee answers to CONSCIENCE on national questions; the anti-defection law targets the JUDGEMENT TRADED — the vote sold for office or favour.',
        'Construct the line: conscience is protected (the member may dissent and argue); the trade is not (resign the seat and seek the mandate afresh rather than switch parties holding it).',
        'Conclude: the reconciliation — the judgement stays free, the ticket is not transferable; Burke governs the argument, the Tenth Schedule governs the exchange.',
      ], answer: 'Conscience free, ticket non-transferable — Burke on the argument, the Schedule on the exchange.' },
    ] },
  ],
},
]


/* ------------------------------------------------------------------ */
/* seat D palette — the DLD slate 11-hex set ONLY (pol census law)     */
/* ------------------------------------------------------------------ */
const c4D = {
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
const f4D = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r4D = (v: number): number => Math.round(v * 10) / 10

const pol4DTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c4D.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r4D(x)}" y="${r4D(y)}" font-family="${f4D}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const pol4DLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c4D.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r4D(x1)}" y1="${r4D(y1)}" x2="${r4D(x2)}" y2="${r4D(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const pol4DDot = (x: number, y: number, color = c4D.ink, r = 4): string =>
  `<circle cx="${r4D(x)}" cy="${r4D(y)}" r="${r}" fill="${color}"/>`

const pol4DRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r4D(x)}" y="${r4D(y)}" width="${r4D(w)}" height="${r4D(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol4DRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8, rad = 0): string =>
  `<rect x="${r4D(x)}" y="${r4D(y)}" width="${r4D(w)}" height="${r4D(h)}"${rad ? ` rx="${r4D(rad)}"` : ''} fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol4DArrow = (x1: number, y1: number, x2: number, y2: number, color = c4D.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return pol4DLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r4D(x2)},${r4D(y2)} ${r4D(bx + px * 4.5)},${r4D(by + py * 4.5)} ${r4D(bx - px * 4.5)},${r4D(by - py * 4.5)}" fill="${color}"/>`
}

const pol4DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* F1 — the two families of organised interests */
const pol4DFig1 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol4DRect(6, 6, 688, 396, c4D.paper, c4D.green, 1.6, 12))
  p.push(pol4DTxt(350, 32, 'the two families: who the group defends decides how it works', 13.5, c4D.tealInk, 'middle', '700'))
  p.push(pol4DRect(40, 60, 300, 286, c4D.panel, c4D.teal, 2, 10))
  p.push(pol4DTxt(190, 88, 'PROTECTIVE (SECTIONAL)', 11, c4D.teal, 'middle', '700'))
  p.push(pol4DTxt(190, 106, 'defends the members\u2019 own interest', 9.5, c4D.ink, 'middle'))
  const prot: Array<[string, string]> = [
    ['the trade union', 'wages, safety, the closed shop'],
    ['the business chamber', 'tax, licence, the trade\u2019s rules'],
    ['the professional body', 'the licence, the standards'],
    ['the farmers\u2019 union', 'price, procurement, insurance'],
  ]
  prot.forEach((row, i) => {
    const y = 130 + i * 48
    p.push(`<circle cx="66" cy="${y - 3}" r="4" fill="${c4D.teal}"/>`)
    p.push(pol4DTxt(82, y, row[0], 10, c4D.ink, 'start', '700'))
    p.push(pol4DTxt(82, y + 17, row[1], 8.5, c4D.mid, 'start'))
  })
  p.push(pol4DTxt(190, 330, 'membership: the workers, the firms', 9, c4D.mid, 'middle'))
  p.push(pol4DRect(368, 60, 280, 286, c4D.panel, c4D.amber, 2, 10))
  p.push(pol4DTxt(508, 88, 'PROMOTIONAL (CAUSE)', 11, c4D.amber, 'middle', '700'))
  p.push(pol4DTxt(508, 106, 'advances a cause beyond membership', 9.5, c4D.ink, 'middle'))
  const prom: Array<[string, string]> = [
    ['the environment group', 'the forest, the river, the air'],
    ['the civil-liberties body', 'the rights of others'],
    ['the consumer council', 'the buyer\u2019s protection'],
    ['the relief society', 'the disaster\u2019s victims'],
  ]
  prom.forEach((row, i) => {
    const y = 130 + i * 48
    p.push(`<circle cx="394" cy="${y - 3}" r="4" fill="${c4D.amber}"/>`)
    p.push(pol4DTxt(410, y, row[0], 10, c4D.ink, 'start', '700'))
    p.push(pol4DTxt(410, y + 17, row[1], 8.5, c4D.mid, 'start'))
  })
  p.push(pol4DTxt(508, 330, 'membership: whoever the cause recruits', 9, c4D.mid, 'middle'))
  p.push(pol4DRect(40, 356, 608, 28, c4D.panel, c4D.sep, 1.6, 8))
  p.push(pol4DTxt(350, 374, 'the exam line: name the family, the interest defended, and the membership base — three marks', 9.5, c4D.tealInk, 'middle', '700'))
  return pol4DSvg(700, 410, aria, p.join(''))
}

/* F2 — pluralism, corporatism, the Olson critique */
const pol4DFig2 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol4DRect(6, 6, 688, 406, c4D.paper, c4D.green, 1.6, 12))
  p.push(pol4DTxt(350, 32, 'how interests meet the state: three theories, one century', 13, c4D.tealInk, 'middle', '700'))
  const cols: Array<[string, string, Array<string>, string]> = [
    ['PLURALISM', 'Dahl, Who Governs? (1961)', ['many groups, open entry', 'no group monopolies a field', 'the state is the arena, not a player', 'policy is the balance of pressure'], c4D.teal],
    ['CORPORATISM', 'Schmitter, 1974', ['few peak bodies per sector', 'compulsory, non-competitive', 'state-licensed, hierarchic', 'bargaining is tripartite'], c4D.amber],
    ['THE OLSON CRITIQUE', 'The Logic of Collective Action (1965)', ['big groups fail their own members', 'the free rider: 1/n of benefit, full cost', 'selective incentives do the work', 'small groups organise, big ones stall'], c4D.red],
  ]
  cols.forEach((col, i) => {
    const x = 40 + i * 212
    p.push(pol4DRect(x, 60, 196, 296, c4D.panel, col[3], 2, 10))
    p.push(pol4DTxt(x + 98, 86, col[0], 10.5, col[3], 'middle', '700'))
    p.push(pol4DTxt(x + 98, 104, col[1], 8, c4D.mid, 'middle'))
    col[2].forEach((line, j) => {
      const words = line.split(' ')
      const l1 = words.slice(0, 3).join(' ')
      const l2 = words.slice(3).join(' ')
      p.push(pol4DTxt(x + 98, 130 + j * 54, l1, 8.5, c4D.ink, 'middle'))
      if (l2) p.push(pol4DTxt(x + 98, 146 + j * 54, l2, 8.5, c4D.ink, 'middle'))
    })
  })
  p.push(pol4DRect(40, 366, 608, 28, c4D.panel, c4D.sep, 1.6, 8))
  p.push(pol4DTxt(350, 384, 'the three theories price the SAME field differently: who may enter, how the peak is built, whether the group can even act', 9.5, c4D.tealInk, 'middle', '700'))
  return pol4DSvg(700, 420, aria, p.join(''))
}

/* F3 — the insider/outsider spectrum */
const pol4DFig3 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol4DRect(6, 6, 688, 356, c4D.paper, c4D.green, 1.6, 12))
  p.push(pol4DTxt(350, 32, 'where the group stands: the insider–outsider spectrum', 13, c4D.tealInk, 'middle', '700'))
  p.push(pol4DLine(60, 130, 630, 130, c4D.ink, 2.8))
  p.push(pol4DArrow(60, 130, 630, 130, c4D.ink, 2.4))
  const stops: Array<[number, string, string, string]> = [
    [110, 'CORE INSIDER', 'routine consultation; the standing committee\u2019s seat', c4D.teal],
    [265, 'PERIPHERAL INSIDER', 'consulted when convenient; low-conflict causes only', c4D.teal],
    [420, 'PERIPHERAL OUTSIDER', 'outside by choice or novelty; petitions and media', c4D.amber],
    [565, 'IDEOL OGICAL OUTSIDER', 'outside by refusal — the system itself is the target', c4D.red],
  ]
  stops.forEach((st) => {
    p.push(pol4DLine(st[0], 122, st[0], 138, st[3], 2.4))
    p.push(pol4DTxt(st[0], 110, st[1], 9.5, st[3], 'middle', '700'))
    const words = st[2].split(' ')
    p.push(pol4DTxt(st[0], 158, words.slice(0, 3).join(' '), 8, c4D.mid, 'middle'))
    p.push(pol4DTxt(st[0], 172, words.slice(3).join(' '), 8, c4D.mid, 'middle'))
  })
  p.push(pol4DTxt(60, 96, 'inside the tent', 9.5, c4D.teal, 'start', '700'))
  p.push(pol4DTxt(630, 96, 'outside the gate', 9.5, c4D.red, 'end', '700'))
  p.push(pol4DRect(40, 208, 608, 106, c4D.panel, c4D.sep, 1.8, 10))
  p.push(pol4DTxt(350, 234, 'the spectrum\u2019s law: position is a resource the group can SPEND — insiders trade voice for restraint; outsiders trade reach for voice', 10, c4D.ink, 'middle', '700'))
  p.push(pol4DTxt(350, 258, 'the move inward costs the cause\u2019s edge; the move outward costs the consultation\u2019s seat', 9.5, c4D.tealInk, 'middle'))
  p.push(pol4DTxt(350, 282, 'the farm unions\u2019 2020–21 move: from peripheral outsider to the table by the borders\u2019 arithmetic', 9.5, c4D.amber, 'middle'))
  p.push(pol4DTxt(350, 300, 'the exam line: name the position, the resource spent, and the tactic it buys', 9, c4D.mid, 'middle'))
  return pol4DSvg(700, 370, aria, p.join(''))
}

/* F4 — the Indian pressure register timeline */
const pol4DFig4 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol4DRect(6, 6, 688, 426, c4D.paper, c4D.green, 1.6, 12))
  p.push(pol4DTxt(350, 32, 'the Indian pressure register: chambers, unions and movements on one ruler', 13, c4D.tealInk, 'middle', '700'))
  const spine = 200
  p.push(pol4DLine(60, spine, 640, spine, c4D.ink, 2.8))
  const nodes: Array<[number, string, string, string]> = [
    [110, '1895', 'the CII lineage begins', c4D.teal],
    [235, '1926', 'the Trade Unions Act', c4D.teal],
    [360, '1927', 'FICCI founded', c4D.amber],
    [485, '2011', 'the anti-corruption movement', c4D.amber],
    [610, '2020–21', 'the farm laws\u2019 borders', c4D.red],
  ]
  nodes.forEach((n) => {
    p.push(`<circle cx="${n[0]}" cy="${spine}" r="17" fill="${c4D.paper}" stroke="${n[3]}" stroke-width="2.2"/>`)
    p.push(pol4DTxt(n[0], spine + 3.5, n[1], 11, n[3], 'middle', '700'))
    const words = n[2].split(' ')
    p.push(pol4DTxt(n[0], spine - 24, words.slice(0, 3).join(' '), 8.5, c4D.ink, 'middle'))
    if (words.length > 3) p.push(pol4DTxt(n[0], spine - 11, words.slice(3).join(' '), 8.5, c4D.ink, 'middle'))
  })
  p.push(pol4DLine(485, spine - 15, 545, 108, c4D.mid, 2.2))
  p.push(`<circle cx="560" cy="96" r="17" fill="${c4D.paper}" stroke="${c4D.orange}" stroke-width="2.2"/>`)
  p.push(pol4DTxt(560, 100, '2012', 11.5, c4D.orange, 'middle', '700'))
  p.push(pol4DTxt(560, 70, 'AAP: 26 November 2012', 8.5, c4D.ink, 'middle'))
  p.push(pol4DLine(235, spine + 15, 235, 268, c4D.sep, 1.6))
  p.push(pol4DRrect(120, 272, 240, 40, 8, c4D.panel, c4D.sep, 1.6))
  p.push(pol4DTxt(240, 290, '1974: the JP movement; Chipko 1973', 9, c4D.ink, 'middle'))
  p.push(pol4DTxt(240, 305, '(the movement register\u2019s first modern crest)', 8, c4D.mid, 'middle'))
  p.push(pol4DRrect(390, 272, 258, 40, 8, c4D.panel, c4D.sep, 1.6))
  p.push(pol4DTxt(520, 290, '26 Nov 2020 → 19 Nov 2021', 9, c4D.red, 'middle', '700'))
  p.push(pol4DTxt(520, 305, 'the borders to the repeal announcement', 8, c4D.mid, 'middle'))
  p.push(pol4DRect(40, 340, 608, 66, c4D.panel, c4D.sep, 1.8, 10))
  p.push(pol4DTxt(350, 364, 'the register\u2019s exam census: the chambers (CII 1895 lineage, FICCI 1927), the unions (the 1926 Act\u2019s frame), the movements (1973–74, 2011, 2020–21)', 10, c4D.tealInk, 'middle', '700'))
  p.push(pol4DTxt(350, 390, 'the career line: 2011\u2019s movement became 26 November 2012\u2019s party — the pressure register\u2019s rarest conversion', 9.5, c4D.amber, 'middle'))
  return pol4DSvg(700, 440, aria, p.join(''))
}

/* S1 — the free-rider ledger */
const pol4DSol1 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol4DRect(6, 6, 588, 236, c4D.paper, c4D.sep, 1.6, 10))
  p.push(pol4DTxt(294, 30, 'the free-rider ledger: a worked group of 10,000', 12, c4D.tealInk, 'middle', '700'))
  const rows: Array<[string, string, string]> = [
    ['the good', 'worth 10,000 to the group', 'each member\u2019s share = 1'],
    ['the action', 'one member lobbies alone: cost 50', '1 < 50 — no one moves'],
    ['the fix', 'a selective incentive worth 20', '20 + 1 > 50 for enough members? still short'],
    ['the second fix', 'the incentive at 55', '55 > 50 — action becomes rational'],
  ]
  rows.forEach((row, i) => {
    const y = 54 + i * 40
    p.push(pol4DRrect(40, y, 508, 32, 8, c4D.panel, i >= 2 ? c4D.amber : c4D.sep, 1.6))
    p.push(pol4DTxt(64, y + 20, row[0], 9.5, c4D.tealInk, 'start', '700'))
    p.push(pol4DTxt(210, y + 20, row[1], 9, c4D.ink, 'start'))
    p.push(pol4DTxt(530, y + 20, row[2], 9, i >= 3 ? c4D.teal : c4D.red, 'end', '700'))
  })
  p.push(pol4DTxt(294, 218, 'the ledger\u2019s law: the bigger the group, the smaller the share — and the share must beat the cost or no one acts', 9.5, c4D.ink, 'middle'))
  return pol4DSvg(600, 250, aria, p.join(''))
}

/* S2 — the movement-to-party career pipeline */
const pol4DSol2 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol4DRect(6, 6, 588, 216, c4D.paper, c4D.sep, 1.6, 10))
  p.push(pol4DTxt(294, 30, 'the movement\u2019s rarest career: pressure into party (India, 2011–2014)', 12, c4D.tealInk, 'middle', '700'))
  const stages: Array<[number, string, string]> = [
    [110, '2011', 'the movement\u2019s crest: the demand for the Lokpal'],
    [294, '26 Nov 2012', 'the party founded: Aam Aadmi Party'],
    [478, 'Dec 2013', 'Delhi\u2019s 49-day first government'],
  ]
  stages.forEach((st, i) => {
    p.push(pol4DRrect(st[0] - 88, 56, 176, 70, 8, c4D.panel, i === 2 ? c4D.teal : c4D.sep, 1.8))
    p.push(pol4DTxt(st[0], 82, st[1], 10.5, c4D.tealInk, 'middle', '700'))
    const words = st[2].split(' ')
    p.push(pol4DTxt(st[0], 102, words.slice(0, 4).join(' '), 8.5, c4D.ink, 'middle'))
    p.push(pol4DTxt(st[0], 118, words.slice(4).join(' '), 8.5, c4D.ink, 'middle'))
    if (i < 2) p.push(pol4DArrow(st[0] + 88, 90, st[0] + 106, 90, c4D.ink, 2.2))
  })
  p.push(pol4DTxt(294, 156, 'the pipeline\u2019s honesty: most movements never take this road — office is bought with the street\u2019s energy', 9.5, c4D.ink, 'middle'))
  p.push(pol4DTxt(294, 176, 'the exam line: date, conversion, cost — the movement\u2019s career priced in three facts', 9.5, c4D.amber, 'middle'))
  p.push(pol4DTxt(294, 196, 'the 2014 national debut (4 seats) and the 2015 Delhi sweep are the career\u2019s later beats', 9, c4D.mid, 'middle'))
  return pol4DSvg(600, 230, aria, p.join(''))
}

/* S3 — the consultation ladder */
const pol4DSol3 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol4DRect(6, 6, 588, 206, c4D.paper, c4D.sep, 1.6, 10))
  p.push(pol4DTxt(294, 30, 'the influence map: how a group meets a policy file', 12, c4D.tealInk, 'middle', '700'))
  const steps: Array<[number, string, string]> = [
    [110, 'the draft stage', 'the core insider\u2019s comments shape the file'],
    [294, 'the consultation', 'the standing committee hears the field'],
    [478, 'the floor', 'the outsider\u2019s campaign prices the vote'],
  ]
  steps.forEach((st, i) => {
    p.push(pol4DRrect(st[0] - 84, 52, 168, 62, 8, c4D.panel, i === 0 ? c4D.teal : i === 1 ? c4D.amber : c4D.red, 1.8))
    p.push(pol4DTxt(st[0], 76, st[1], 10, c4D.tealInk, 'middle', '700'))
    const words = st[2].split(' ')
    p.push(pol4DTxt(st[0], 94, words.slice(0, 3).join(' '), 8, c4D.ink, 'middle'))
    p.push(pol4DTxt(st[0], 108, words.slice(3).join(' '), 8, c4D.ink, 'middle'))
    if (i < 2) p.push(pol4DArrow(st[0] + 84, 84, st[0] + 100, 84, c4D.ink, 2))
  })
  p.push(pol4DTxt(294, 146, 'the map\u2019s law: influence is stage-specific — the insider owns the draft, the field owns the hearing, the street owns the vote', 9.5, c4D.ink, 'middle'))
  p.push(pol4DTxt(294, 168, 'the drill: place three named groups on the ladder and name the tactic each stage buys', 9.5, c4D.amber, 'middle'))
  p.push(pol4DTxt(294, 188, 'the exam line: stage, group, tactic — three marks, one ladder', 9, c4D.mid, 'middle'))
  return pol4DSvg(600, 220, aria, p.join(''))
}

const pol4DBlocks: any[] = [
  { kind: 'heading', text: 'The Pressure Question' },
  { kind: 'para', text: 'Elections price power once in years; groups price it daily. The chapter\u2019s last seat opens the register that acts between the ballots — the organised interests, the pressure groups, and the movements that fill the civil-society arena 4.2\u2019s five-arena test placed first. James Madison named the register\u2019s problem in Federalist No. 10 (1787): faction — "a number of citizens... united and actuated by some common impulse of passion, or of interest, adverse to the rights of other citizens" — is sown in the nature of man and can be removed only by removing liberty. The cure he proposed was control of its EFFECTS, not its cause: a republic wide enough that no single faction captures the whole. The group register\u2019s whole theory is the two-century working-out of Madison\u2019s ledger: how factions organise, whom they serve, and what keeps their sum from swallowing the commons.' },
  { kind: 'para', text: 'Arthur Bentley\u2019s The Process of Government (1908) made the group the unit of political analysis: government, he argued, is not institutions acting but groups pressing — "the picture of the process is the picture of groups in relation". David Truman\u2019s The Governmental Process (1951) systematised the view and added the concept that saves it from cynicism: the POTENTIAL group — the unorganised interest that would organise if pressed hard enough, and whose latent presence disciplines the organised ones. The pluralist bargain: interests compete, access is open, no group\u2019s win is permanent — and the process\u2019s fairness is the potential groups\u2019 shadow, not the organised groups\u2019 virtue.' },
  { kind: 'para', text: 'Robert Dahl\u2019s Who Governs? (1961) tested the bargain on New Haven\u2019s politics and found mayors, parties, and shifting issue-specific elites — no fixed ruling class, the different issues pulling different coalitions. The finding made pluralism the field\u2019s empirical landmark and named the system polyarchy — the same word 4.1\u2019s map carries — because Dahl\u2019s two studies are one project: polyarchy names the CONTEST\u2019s openness at the regime level, and Who Governs? names the PRESSURE\u2019s openness at the city level. The pluralist critique\u2019s reply (that some interests are organised into the rules while others must break in) is the seat\u2019s next theory\u2019s ground.' },
  { kind: 'para', text: 'Phillipe Schmitter\u2019s 1974 essay ("Still the Century of Corporatism?") defined the rival frame: corporatism is "a system of interest representation in which the constituent units are organised into a limited number of singular, compulsory, noncompetitive, hierarchically ordered and functionally differentiated categories, licensed (if not created) by the state". The five adjectives do the work — singular, compulsory, noncompetitive, hierarchic, differentiated — and the state\u2019s licence is the price: the peak body speaks for its sector because the state made it so, and tripartite bargaining (labour, capital, the state) replaces open competition. Social corporatism (the Nordic register) and state corporatism (the authoritarian register) share the frame and differ on who holds the licence\u2019s pen.' },
  { kind: 'figure', caption: 'The three theories of how interests meet the state: pluralism\u2019s open arena, corporatism\u2019s licensed peaks, and Olson\u2019s collective-action critique of both.', svg: pol4DFig2({ aria: 'Three column board pluralism corporatism Olson critique' }) },
  { kind: 'para', text: 'Mancur Olson\u2019s The Logic of Collective Action (1965) attacked the pluralist premise from inside: the group itself may be unable to act. His arithmetic: in a large group each member bears 1/n of any shared benefit but the full cost of his own contribution — so the rational member free-rides, and the big group\u2019s common goal is never provided by voluntary contribution. Worked: a group of 10,000 faces a good worth 10,000 in total; each member\u2019s share is 1; one member acting alone costs 50; 1 is less than 50, so no one moves — the good dies while every member wants it. The escapes Olson named are selective incentives (benefits for members only — the union card, the professional\u2019s licence) and coercion — which is why real organisations are built on dues-backed privilege, and why the small group (whose members feel their share) organises while the large stalls.' },
  { kind: 'para', text: 'Theodore Lowi\u2019s The End of Liberalism (1969) attacked the pluralist practice from above: interest-group liberalism — government by the organised, policy as the dealt balance — had, he argued, handed public law to the strongest lobbies and emptied the public interest of content. The critique\u2019s modern echo runs through every capture scandal: the regulator written by the regulated. The two attacks bracket the pluralist middle from arithmetic (Olson) and from principle (Lowi), and the field\u2019s modern position is the honest remainder: groups organise where incentives and rules allow, and the design task is keeping the UNORGANISED — consumers, the unborn, the diffuse — inside Madison\u2019s effects-control.' },
  { kind: 'table', head: ['Theory', 'Charter', 'Who organises', 'The state\u2019s role'], rows: [
    ['Pluralism', 'Bentley 1908; Truman 1951; Dahl 1961', 'many groups, open entry, potential groups\u2019 shadow', 'the neutral arena'],
    ['Corporatism', 'Schmitter 1974 (the five-adjective definition)', 'few licensed peaks per sector', 'the licence\u2019s pen; the tripartite chair'],
    ['Collective action', 'Olson 1965', 'small groups and incentive-backed ones', 'the rule-writer whose rules decide the field'],
    ['The capture critique', 'Lowi 1969', 'the strongest organised interests', 'the player that must not become the prize'],
  ] },
  { kind: 'para', text: 'The practitioner\u2019s census sorts groups by two cuts. The interest cut: protective (sectional) groups defend the members\u2019 own interest — unions, chambers, professional bodies, farmers\u2019 unions; promotional (cause) groups advance a cause beyond membership — environment and civil-liberties bodies, consumer councils. The access cut: insiders hold routine consultation (the core insider\u2019s standing-committee seat; the peripheral insider\u2019s convenience-only calls), while outsiders work the gate — the peripheral outsider\u2019s petitions and media, the ideological outsider\u2019s refusal of the system itself. Position is a spendable resource: moving inward buys voice at the cause\u2019s edge; moving outward buys reach at the consultation\u2019s seat.' },
  { kind: 'figure', caption: 'The two families of organised interests: protective (sectional) groups defending members\u2019 interests against promotional (cause) groups advancing a public good.', svg: pol4DFig1({ aria: 'Two column board protective sectional versus promotional cause groups' }) },
  { kind: 'figure', caption: 'The insider–outsider spectrum with its four stops and the resource each position spends.', svg: pol4DFig3({ aria: 'Spectrum from core insider to ideological outsider with four stops' }) },
  { kind: 'para', text: 'The movements register is the pressure field\u2019s street wing — and its theory is newer. The new social movements (NSM) register — Alain Touraine\u2019s work on post-industrial struggles, Alberto Melucci\u2019s Nomads of the Present (1989), Jürgen Habermas\u2019s 1980s essays — priced the difference: industrial-era movements pressed for shares (wages, land, the vote); the newer movements press for IDENTITY and meaning — environment, gender, language, peace — acting through symbol and occupation more than through negotiation. Melucci\u2019s contribution is the sharpest: collective identity is CONSTRUCTED — the movement is an effort to make "we" out of difference, and its tactical gift is visibility rather than veto. The NSM trio (Touraine, Melucci, Habermas) is the exam\u2019s pinned set.' },
  { kind: 'para', text: 'India\u2019s register runs the whole census at full scale. The chambers: CII\u2019s lineage reaches 1895 and FICCI was founded in 1927 — the protective family\u2019s apex bodies, consulted since before the republic. The unions: the Trade Unions Act (1926) built the registration frame the organised labour register still runs on. The movements: the Chipko embrace (1973, priced in ch.3\u2019s ecologism seat), the JP movement\u2019s 1974 crest, the 2011 anti-corruption mobilisation, and the farm laws\u2019 borders — 26 November 2020 to 19 November 2021, about one year of occupation until the repeal\u2019s announcement — the movement register\u2019s largest recent showcase, and its outcome proves the pressure register\u2019s reach: the statutes were withdrawn (29 November 2021) and the tactic\u2019s arithmetic re-entered every later farm-policy file.' },
  { kind: 'figure', caption: 'The Indian pressure register on one ruler: the chambers\u2019 lineages, the unions\u2019 frame, and the movements\u2019 crests from 1973–74 to 2020–21.', svg: pol4DFig4({ aria: 'Timeline 1895 to 2021 of Indian pressure groups chambers unions movements' }) },
  { kind: 'derivation', title: 'From Madison\u2019s faction to Olson\u2019s free rider', statement: 'The group register\u2019s two anchors chain into one design problem.', steps: [
    { label: 'Start', explanation: 'Madison (1787): faction is sown in human nature; the cure is controlling its effects in a republic too large for one faction to dominate.' },
    { label: 'Bentley-Truman', explanation: 'The pluralist century: groups are the process\u2019s units; the potential group\u2019s shadow keeps the organised honest.' },
    { label: 'Olson', explanation: 'The arithmetic turn (1965): a large group cannot organise itself — 1/n of benefit against full cost makes the rational member a free rider; selective incentives or coercion must carry the load.' },
    { label: 'The chain', explanation: 'So the effects-control Madison wanted is NOT automatic: the field self-sorts toward organised, incentive-backed interests, and the diffuse (consumers, the unborn, the un-mobilised poor) stay latent.' },
    { label: 'Conclude', explanation: 'The design task the modern state inherits: build the rules (transparency, standing, representation devices) that keep potential groups real — Madison\u2019s effects-control, Olson\u2019s incentive-craft, Lowi\u2019s anti-capture discipline.' },
  ], result: 'Faction organises only where incentives and rules allow; the design task is keeping the unorganised real — the register\u2019s standing brief.' },
  { kind: 'example', title: 'Run the free-rider ledger on a 100-member union facing a 10,000-value good', steps: [
    'Setup: the good is worth 10,000 to the group of 100 — each member\u2019s share is 100.',
    'The cost: one member\u2019s organising effort alone is 50.',
    'Compare: 100 is more than 50 — in this small group the share beats the cost, and organising is rational even for one member.',
    'Scale check: the same good across 10,000 members gives each a share of 1 — now 1 is less than 50 and no one moves.',
    'Hence Olson\u2019s law: the good is the same, the group size decides the outcome — selective incentives (the card worth 20 or 55) are what flip the big group\u2019s ledger.',
  ], answer: 'Small groups organise on shared benefit; big groups need selective incentives — the size, not the cause, decides.' },
  { kind: 'para', text: 'The movement\u2019s political career is the register\u2019s rarest and most-examined event. The standard road: pressure succeeds and the movement dissolves (the demand conceded); or pressure institutionalises (the NGO register); or — rarest — the movement converts into a PARTY. India\u2019s 2011–2014 sequence is the showcase: the anti-corruption mobilisation\u2019s crest (the Lokpal demand), the Aam Aadmi Party\u2019s founding on 26 November 2012, Delhi\u2019s 49-day first government (December 2013), the 2014 national debut, and the 2015 Delhi sweep. The career\u2019s cost is the exam\u2019s sharpened point: the party wins the office and the street\u2019s energy — the movement\u2019s own asset — is spent buying it; most movements decline the trade, which is why the conversion\u2019s rarity is the theory\u2019s finding and not its failure.' },
  { kind: 'figure', caption: 'The movement-to-party career priced: 2011\u2019s crest, 26 November 2012\u2019s founding, 2013\u2019s 49-day government — with the trade named.', svg: pol4DSol2({ aria: 'Three stage pipeline movement to party to government 2011 2012 2013' }) },
  { kind: 'callout', tone: 'definition', title: 'Pressure group — the working definition and the party line', text: 'A pressure group is an organised association that seeks to influence public policy WITHOUT seeking office itself — the line that separates it from a party is the office-seeking, and the line that separates it from a faction is organisation. The two cuts (protective versus promotional; insider versus outsider) classify the field; the movement is the extra-parliamentary form whose currency is visibility; and the career question (does it become a party?) is the field\u2019s boundary event. Every exam question on "pressure groups versus political parties" is answered by the office test plus the organisation test.' },
  { kind: 'para', text: 'The influence map closes the practitioner\u2019s kit: a policy file moves through the draft stage (the core insider\u2019s comments), the consultation (the standing committee\u2019s hearings, the field\u2019s submissions), and the floor (the outsider\u2019s campaign pricing the vote). Influence is stage-specific — the insider owns the draft, the field owns the hearing, the street owns the vote — and a group\u2019s strategy is the stages it can actually reach. The exam drill: place three named groups on the ladder, name the tactic each stage buys, and price the trade each position pays.' },
  { kind: 'callout', tone: 'insight', title: 'The farm-laws case reads on every register at once', text: 'The 2020–21 borders campaign is the chapter\u2019s single best worked case: protective groups (the farmers\u2019 unions) moved from peripheral outsider to the table through a year of occupation (26 November 2020 to 19 November 2021\u2019s repeal announcement); the movement register\u2019s street wing supplied the visibility; the NSM frame\u2019s identity-plus-livelihood blend held the coalition across regions; and the outcome (the statutes withdrawn on 29 November 2021) reset the consultation ladder for every later file. Name the registers, date the moves, price the trade — the complete answer in one case.' },
  { kind: 'callout', tone: 'warn', title: 'The capture trap and the representation gap', text: 'Two warnings run the seat\u2019s floor. Capture: the strongest organised interests write the rules that govern them — Lowi\u2019s critique is the standing alarm, and transparency rules are the modern answer, not virtue. The representation gap: the diffuse interests Olson showed cannot organise (consumers, future generations, the un-mobilised) depend on design — standing rules, representation devices, public-interest bodies — because no street movement arrives to speak for them. Both warnings price the same lesson: the pressure register\u2019s fairness is built, not natural.' },
  { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'UPSC CSE GS-II prices "the role of pressure groups and formal/informal associations and their role in the polity"; UGC-NET Political Science prices pluralism-corporatism and the collective-action frame (Olson\u2019s free rider recurs); CUET asks the group-versus-party distinction at definition depth; A/IB-level politics prices the insider-outsider taxonomy and the NSM register. Exam-style drill: classify a named group on both cuts, place it on the spectrum, and name the tactic its position buys — then run the same three steps on a second group from the opposite family, and then price the two trades side by side in one honest closing sentence of your own.' },
  { kind: 'heading', text: 'The Pressure Read: One Case, Three Registers' },
  { kind: 'para', text: 'The seat\u2019s method in one pass: take one case, run three registers. The chambers\u2019 lineages (1895\u2019s CII ancestry, 1927\u2019s FICCI) show the protective family\u2019s insider craft — decades of standing consultation exchanged for the cause\u2019s quiet. The unions\u2019 1926 frame shows the incentive-craft: the card, the dues, the closed benefit. The movements\u2019 crests (1973–74, 2011, 2020–21) show the outsider\u2019s reach and the career question\u2019s edge. Three registers, one polity, one ladder, one year of borders arithmetic — and the reader who can price the trade at each rung has the whole seat: the pressure register is the five-arena test\u2019s first arena, run at street speed with a year of borders arithmetic behind it.' },
  { kind: 'para', text: 'The chapter\u2019s close: the four seats are one argument. 4.1 fixed the models and the legitimacy ledger; 4.2 audited the regimes the data classify; 4.3 priced the representative machinery\u2019s theories and systems; 4.4 opened the pressure register that acts between the ballots. Lincoln\u2019s triad holds them: of the people (the legitimacy\u2019s source), by the people (the machinery\u2019s processes), for the people (the ledger\u2019s outputs) — and every exam question in the chapter is one leg audited by one seat\u2019s instruments.' },
  { kind: 'para', text: 'The Indian textbook census adds a third cut the comparative paper prices: institutional, associational and anomic groups. Institutional groups exist inside the state itself — the civil-service associations, the military\u2019s welfare bodies — and their pressure runs through the corridors rather than the streets. Associational groups are the organised, voluntary, named organisations the seat has priced — the chambers, the unions, the cause bodies. Anomic groups are the spontaneous, ephemeral crowd forms — the riot, the sudden hartal — pressure without organisation, Madison\u2019s faction at its least governed. The cut\u2019s exam value is the normative line: the associational register is the one Madison\u2019s design and Olson\u2019s incentives can discipline; the anomic form is what the register\u2019s failure looks like — unorganised demand exploding where organised channels are blocked.' },
  { kind: 'para', text: 'The iron-triangle register — the American policy-school\u2019s classic — prices capture\u2019s geometry: the congressional committee, the bureaucratic agency, and the interest group form a stable triangle that writes, funds and polices its own policy field; each corner serves the other two, and the public\u2019s diffuse interest is the triangle\u2019s excluded fourth. The register\u2019s Indian reading is direct: the file\u2019s draft stage, its administrative steward, and the consulted chamber can harden into the same closed geometry — the licence-to-regulate becoming the regulated\u2019s property. The remedy set (Lowi\u2019s arm) is the same in both polities: open the comment record, publish the meetings, give standing to the excluded fourth.' },
  { kind: 'para', text: 'The movements\u2019 lifecycle deserves the field\u2019s honest anatomy: germination (the grievance finds a frame and an early network), crest (the tactic\u2019s visibility peak — the occupation, the march, the embrace), routinisation (the demand institutionalises — the committee, the NGO, the statute) or dissolution (the crest passes and the network scatters). The exam\u2019s craft is naming the stage and pricing the choice: the crest\u2019s visibility is spendable once, the routinisation\u2019s durability trades the street for the file, and the dissolution\u2019s memory is the grievance\u2019s next germination. The farm-laws case ran germination (the 2020 statutes\u2019 passage), crest (the borders\u2019 year), routinisation (the repeal plus the guaranteed-price debate\u2019s committee) — the full anatomy in three years.' },
  { kind: 'para', text: 'The apex chambers\u2019 craft note completes the protective family\u2019s India register. CII\u2019s lineage (from 1895, the oldest organisational ancestry in the register) and FICCI\u2019s 1927 founding bracket the republic\u2019s industrial voice; both run the core-insider craft — the pre-budget consultations, the standing committees\u2019 seats, the delegated panels — and both price the trade the insider pays: the cause\u2019s public edge exchanged for the file\u2019s private access. The exam\u2019s comparative line: the chambers\u2019 longevity is the insider bargain\u2019s durability — a century of access built on restraint\u2019s reputation, the spectrum\u2019s teal end run at scale.' },
  { kind: 'para', text: 'The notice-and-comment design is the modern file\u2019s transparency instrument, and it is worth the seat\u2019s design note: the draft\u2019s publication, the open comment window, the reasoned response requirement — three rules that convert the draft stage\u2019s private monopoly into a public record. The design\u2019s exam value is its precise fit to Olson\u2019s problem: the diffuse interest cannot organise to demand a hearing, but a PUBLISHED window with a REASONED response obligation gives the unorganised a free channel — the state paying the transaction cost the group cannot. The Indian implementations (the pre-legislative consultation policy\u2019s window, the sector regulators\u2019 open hearings) are the design\u2019s local editions, and their patchiness is the exam\u2019s honest critique line.' },
  { kind: 'para', text: 'The seat\u2019s closing discipline is the same drill-to-the-names craft the chapter has run throughout: two cuts per group (the family, the position), five adjectives per corporatism, one arithmetic per free rider, three stages per file, three registers per case. The vague middle ("influence", "lobbies") earns nothing; the named cut and the dated case earn everything. The exercises below run the drill to the exam\u2019s shape, and the chapter\u2019s close follows it.' },
  { kind: 'terms', items: [
    { term: 'Pressure group', def: 'an organised association seeking to influence public policy without seeking office itself — the office test separates it from a party' },
    { term: 'Protective (sectional) group', def: 'defends the members\u2019 own interest — unions, chambers, professional bodies, farmers\u2019 unions' },
    { term: 'Promotional (cause) group', def: 'advances a cause beyond membership — environment and civil-liberties bodies, consumer councils' },
    { term: 'Pluralism', def: 'the Bentley-Truman-Dahl frame: many groups, open entry, the state as neutral arena, the potential group\u2019s shadow disciplining the organised' },
    { term: 'The potential group', def: 'Truman\u2019s concept: the unorganised interest that would organise if pressed — its latent presence keeps the organised honest' },
    { term: 'Corporatism', def: 'Schmitter\u2019s 1974 frame: singular, compulsory, noncompetitive, hierarchically ordered, functionally differentiated peaks, licensed by the state; tripartite bargaining' },
    { term: 'The free rider', def: 'Olson\u2019s 1965 arithmetic: in a large group each member\u2019s share (1/n) falls below the cost of acting, so the shared good dies without selective incentives or coercion' },
    { term: 'Selective incentive', def: 'the dues-backed, members-only benefit (the card, the licence) that makes contribution rational — Olson\u2019s escape from the free rider' },
    { term: 'Interest-group liberalism', def: 'Lowi\u2019s 1969 target: government by the organised, policy as the dealt balance — the capture trap\u2019s classic name' },
    { term: 'Core insider', def: 'the spectrum\u2019s teal end: routine consultation, the standing seat — voice bought with restraint' },
    { term: 'The new social movements (NSM)', def: 'the Touraine-Melucci-Habermas register: movements of identity and meaning acting through symbol and visibility — collective identity as constructed' },
    { term: 'Anomic group', def: 'the spontaneous, unorganised crowd form — pressure without organisation, the register\u2019s failure mode' },
    { term: 'Notice-and-comment', def: 'the transparency design: published draft, open window, reasoned response — the state paying the diffuse interest\u2019s transaction cost' },
  ] },
  { kind: 'para', text: 'The movement\u2019s tactical toolkit prices the NSM register\u2019s currency. The occupation (the borders\u2019 year), the march (the 2011 city cascades), the fast (the register\u2019s oldest and most distinctively Indian device — the hunger strike\u2019s moral theatre of self-sacrifice), the mass pledge (the crowd as witness) — each tactic buys VISIBILITY at a known cost: the occupation buys duration but taxes the participants\u2019 lives; the march buys scale but decays in days; the fast buys moral clarity but risks the body; the pledge buys breadth but thins the commitment. The craft is matching tactic to demand: a statute\u2019s withdrawal (2021) took a year-long occupation; an ombudsman\u2019s creation (2011) took cascading marches; a commission\u2019s birth took the fast\u2019s theatre. Tactic-to-demand fit is the movement register\u2019s version of the insider\u2019s stage-fit.' },
  { kind: 'para', text: 'Corporatism\u2019s two variants deserve their contrast because the exam\u2019s comparative questions run on it. Social corporatism (the Nordic register): the peaks bargain with a SOCIAL-democratic state, labour\u2019s density is high, the bargains are national wage settlements, and the licence\u2019s pen is held jointly. State corporatism (the authoritarian register): the state holds the pen alone, the peaks are instruments of transmission rather than bargaining, and the frame becomes control\u2019s vocabulary — Linz\u2019s limited pluralism with an institutional face. The diagnostic is the same five adjectives read against WHO licenses: joint licence with real bargaining = social; state monopoly with commanded compliance = state. The same words, two polities — the five adjectives are the exam\u2019s discriminator, the licence\u2019s holder the verdict.' },
  { kind: 'para', text: 'The digital turn re-prices Olson\u2019s cost curve and the seat\u2019s honesty requires the re-price. The petition platform, the hashtag cascade, the funded campaign mail — the transaction costs of organising have fallen by orders of magnitude, and movements now germinate in days. But the re-price cuts both ways: cheap organising is also cheap ABANDONMENT (the cascade\u2019s decay is measured in weeks), and the visibility the tools buy is algorithm-dependent — the platform\u2019s curation is the new gatekeeper the spectrum never named. Olson\u2019s arithmetic still governs the deep game: the shared good\u2019s provision still needs incentives and rules — the tools lower the cost of the SIGNAL, not of the ORGANISATION. The exam\u2019s honest line: the digital turn changes the tactics\u2019 prices, not the ledger\u2019s law.' },
  { kind: 'para', text: 'The chapter\u2019s leak lines close the seat and the unit\u2019s housekeeping, per the debris-title law this book\u2019s runs have used: the old ch.4 plan carried two registry-debris titles — "Civil Liberties, Civil Rights and American Political Culture" and "The RPA and the Elections" — and their ground belongs to their owning seats: the civil-liberties and rights ground to ch.6\u2019s "Rights, Duties and the Directive Principles"; the American foundations comparative glance to ch.5\u2019s planned "Foundations of American Democracy and the Branches of Government"; and the RPA\u2019s salient features to ch.7\u2019s "The Indian State at Work" (the RPA named in that chapter\u2019s summary). This seat\u2019s four lessons carry the democracy-and-representation spine honestly, and the debris titles leave with the shipped chapter named — the HSS run-13 and pol run-20 precedents held.' },
  { kind: 'para', text: 'The binding paragraph closes the register to 4.2\u2019s arena test. The five-arena audit named civil society first among equals, and this seat has priced what "first" means in practice: the arena\u2019s health is not the NUMBER of groups but the field\u2019s structure — the entry rules (registration law), the voice rules (notice-and-comment), the funding rules (the capture\u2019s exposure), and the exit rules (the movement\u2019s career). Each rule is auditable, each audit prices a consolidation risk, and the arena\u2019s capture is the regime census\u2019s earliest reliable tell — the registration law\u2019s scope moves before the ballot\u2019s integrity does. The reader\u2019s binding line: 4.2\u2019s arenas name the location, this seat\u2019s cuts and ledgers price the structure — the civil-society arena is the census\u2019s first-mover indicator, and the pressure register is the instrument panel that keeps the whole census honest, auditable and comparable across every regime type and every season of the wave’s grind.' },
  { kind: 'quiz', items: [
    { q: 'The two families of pressure groups are distinguished by', options: [
      'their size and their budget',
      'whether they seek office directly',
      'whose interest they defend — the members\u2019 own (protective/sectional) or a cause beyond membership (promotional)',
      'their legal registration status',
      'their location on the left–right spectrum',
    ], answer: 2,
      explain: 'Option 2 is the interest cut: protective (sectional) groups defend the members\u2019 own interest — unions, chambers, professional bodies; promotional (cause) groups advance a good beyond membership — environment and civil-liberties bodies. Option 1 is the PARTY line (the office test separates parties from groups, not families within groups); options 0, 3 and 4 are descriptive traits, not the taxonomy\u2019s axis. The interest defended decides the family — the exam\u2019s pinned cut.' },
    { q: 'Olson\u2019s free-rider logic (1965) holds that a large group', options: [
      'cannot provide its own shared good by voluntary contribution, because each member\u2019s share (1/n) falls below the cost of acting — so selective incentives or coercion must carry the load',
      'always organises faster because many hands share the work',
      'is exempt from collective-action problems by its scale',
      'organises only through ideological commitment',
      'needs proportional representation to act',
    ], answer: 0,
      explain: 'Option 0 is the logic and its escape: the worked ledger (10,000 members, a 10,000-value good, share 1 against an acting cost of 50) shows the rational member free-rides; selective incentives (the dues-backed card) or coercion flip the ledger. Option 1 inverts the finding; option 2 is the pluralist premise Olson attacked; option 3 confuses the NSM register; option 4 imports 4.3\u2019s electoral machinery. The 1/n arithmetic is the exam\u2019s pinned engine.' },
    { q: 'Schmitter\u2019s 1974 definition of corporatism turns on', options: [
      'open entry and shifting coalitions',
      'a limited number of singular, compulsory, noncompetitive, hierarchically ordered, functionally differentiated peak bodies, licensed by the state',
      'the potential group\u2019s disciplinary shadow',
      'the median voter\u2019s position',
      'the free rider\u2019s arithmetic',
    ], answer: 1,
      explain: 'Option 1 is the five-adjective definition from "Still the Century of Corporatism?" — the state-licensed peaks replace open competition, and tripartite bargaining follows. Option 0 is pluralism\u2019s field; option 2 is Truman\u2019s concept; option 3 is Downs\u2019s engine from 4.3; option 4 is Olson\u2019s ledger. The five adjectives (singular, compulsory, noncompetitive, hierarchic, differentiated) are the exam\u2019s pinned list.' },
    { q: 'The new social movements register is pinned by', options: [
      'Bentley, Truman and Dahl\u2019s pluralist line',
      'Huntington\u2019s three waves',
      'Linz\u2019s four traits',
      'Duverger\u2019s two gears',
      'Touraine, Melucci and Habermas — movements of identity and meaning acting through symbol and visibility',
    ], answer: 4,
      explain: 'Option 4 is the NSM trio: Touraine\u2019s post-industrial struggles, Melucci\u2019s Nomads of the Present (1989) with collective identity as constructed, Habermas\u2019s 1980s essays — the newer movements press identity and meaning rather than shares. Options 0, 2 and 3 belong to 4.2\u2019s and this seat\u2019s other registers; option 1 is 4.2\u2019s regime timing. The trio\u2019s pinned names are the exam\u2019s anchor.' },
    { q: 'The 2020–21 farm-laws campaign prices the pressure registers because', options: [
      'it converted into a political party within a year',
      'the laws were upheld by referendum',
      'it was a purely protective insider negotiation from the start',
      'it lasted exactly one month before concession',
      'protective unions moved from outsider to the table through a year of occupation (26 November 2020 to 19 November 2021), ending in the statutes\u2019 withdrawal',
    ], answer: 4,
      explain: 'Option 4 is the pinned case: the borders occupation (26 November 2020) through the repeal announcement (19 November 2021) moved the farmers\u2019 unions from peripheral outsider to the consultation\u2019s centre, and the statutes were withdrawn (29 November 2021). Option 0 is the 2011–12 AAP career, a different register; option 1 is false (no referendum device); option 2 inverts the access cut; option 3 misprices the span — about a year, not a month. Date the moves, price the trade — the exam\u2019s complete answer.' },
  ] },
  { kind: 'exercises', sets: [
    { level: 'L1', questions: [
      { q: 'State the office test that separates a pressure group from a political party.', solution: [
        'The test: a pressure group seeks to influence public policy WITHOUT seeking office; a party seeks office to carry its programme.',
        'The boundary event: a movement that converts into a party crosses the line — the 2011–12 sequence is India\u2019s showcase.',
        'Check: organisation is shared by both — the office test is the discriminator, not size.',
      ], answer: 'Influence without office-seeking = pressure group; office-seeking = party.' },
      { q: 'Name the two cuts used to classify pressure groups.', solution: [
        'Cut one — the interest: protective (sectional) defends the members\u2019 own interest; promotional (cause) advances a good beyond membership.',
        'Cut two — the access: insider (core or peripheral) holds routine consultation; outsider (peripheral or ideological) works the gate.',
        'Check: every named group is placed by both cuts — the family says what it wants, the position says how it works.',
      ], answer: 'Protective/promotional; insider/outsider.' },
    ] },
    { level: 'L2', questions: [
      { q: 'Run the free-rider ledger: a 10,000-member group, a good worth 10,000, one member\u2019s acting cost 50.', solution: [
        'Compute the share: 10,000 / 10,000 = 1 per member.',
        'Compare: share 1 against cost 50 — 1 is less than 50, so no one moves; the good dies while all want it.',
        'Name the escapes: selective incentives (a dues-backed card worth more than 50 to enough members) or coercion — Olson\u2019s two organisational answers.',
      ], figures: [{ caption: 'The free-rider ledger on one table: share 1 against cost 50 — and the incentive that flips it.', svg: pol4DSol1({ aria: 'Four row ledger of the free rider worked example with fixes' }) }], answer: 'Share 1 < cost 50 — inaction, flipped only by selective incentives or coercion.' },
      { q: 'Place three named groups on the insider–outsider spectrum.', solution: [
        'The apex chamber with a standing-committee seat: core insider — routine consultation, voice bought with restraint.',
        'A new environment campaign: peripheral outsider — petitions and media, reach bought at the consultation\u2019s cost.',
        'A revolutionary cell refusing the system: ideological outsider — outside by refusal, the system itself the target.',
        'Check: position is a resource; each placement implies the tactic.',
      ], answer: 'Core insider, peripheral outsider, ideological outsider respectively.' },
      { q: 'State Schmitter\u2019s five adjectives and the frame they build.', solution: [
        'The five: singular, compulsory, noncompetitive, hierarchically ordered, functionally differentiated.',
        'The frame: a limited number of licensed peak bodies per sector — the state\u2019s licence replaces open competition.',
        'The practice: tripartite bargaining — labour, capital, the state at one table.',
      ], answer: 'The five adjectives; state-licensed peaks; tripartite bargaining.' },
    ] },
    { level: 'L3', questions: [
      { q: 'Derive the design brief from Madison\u2019s faction to Olson\u2019s free rider in five moves.', solution: [
        'Madison (1787): faction is natural; control its effects in a republic too large for one faction to rule.',
        'Bentley-Truman: groups are the process\u2019s units; the potential group\u2019s shadow disciplines the organised.',
        'Olson (1965): large groups cannot self-organise — 1/n of benefit against full cost makes free-riding rational.',
        'The chain: the field self-sorts toward incentive-backed organised interests; the diffuse stay latent.',
        'Conclude: the state inherits a design brief — rules (transparency, standing, representation devices) that keep potential groups real and the capture risk priced.',
      ], figures: [{ caption: 'The consultation ladder: the draft, the hearing, the floor — influence is stage-specific.', svg: pol4DSol3({ aria: 'Three stage ladder draft consultation floor with group tactics' }) }], answer: 'Effects-control is not automatic; the rules must build it — Madison\u2019s brief priced by Olson.' },
      { q: 'Why does the movement\u2019s conversion into a party cost the movement its own asset?', solution: [
        'The asset: the street\u2019s visibility and the demand\u2019s independence — the movement\u2019s currency.',
        'The conversion: the party takes the demand into office-seeking — positions harden, allies are priced, and the street\u2019s energy is spent buying votes.',
        'The evidence: the 2011–12 sequence — the Lokpal demand became 26 November 2012\u2019s party, and the movement\u2019s independence was the price.',
        'Hence the rarity is a finding: most movements decline the trade because the trade spends the movement\u2019s own capital.',
      ], answer: 'The party spends the street\u2019s energy on office — the movement\u2019s independence is the price.' },
      { q: 'Distinguish the industrial-era movements from the NSM register with one example each.', solution: [
        'Industrial-era: the movements press for SHARES — wages, land, the vote; the union wage campaign is the type case.',
        'NSM: the movements press for IDENTITY and meaning — environment, gender, language; Chipko\u2019s 1973 embrace is the type case (priced in ch.3\u2019s ecologism seat).',
        'The tactical difference: negotiation over shares; symbol and occupation over meaning — visibility rather than veto.',
      ], answer: 'Shares versus identity; negotiation versus symbol — Melucci\u2019s constructed "we".' },
    ] },
    { level: 'L4', questions: [
      { q: 'Price the 2020–21 farm-laws campaign on every register at once.', solution: [
        'The access cut: protective unions (the farmers\u2019 organisations) moved from peripheral outsider to the table — position as a resource, spent through occupation.',
        'The movement register: the street wing\u2019s visibility held the pressure; the borders (26 November 2020) to the repeal announcement (19 November 2021) is the span — about a year.',
        'The NSM frame: the identity-plus-livelihood blend held a multi-region coalition — meaning and shares fused.',
        'The outcome: the statutes withdrawn (29 November 2021); the consultation ladder reset for later files.',
        'Conclude: one case, all registers priced — the seat\u2019s best worked answer.',
      ], figures: [{ caption: 'The pressure timeline\u2019s last node: 26 November 2020 to 19 November 2021 — the borders to the repeal.', svg: pol4DSol2({ aria: 'Timeline of the farm laws movement 2020 to 2021' }) }], answer: 'Access move, movement visibility, NSM fusion, statutes withdrawn — four registers, one case.' },
      { q: 'A consumer body has no dues base and diffuse beneficiaries. Diagnose its collective-action position and design its survival.', solution: [
        'Diagnose: Olson\u2019s worst case — the beneficiaries\u2019 shares are tiny, no selective incentive exists, voluntary organisation stalls.',
        'The design answers: external funding (the foundation-backed council), institutional standing (statutory consumer bodies), and the litigation route (public-interest standing) — three ways to build the missing incentive.',
        'Price honestly: each answer trades independence for resources — the capture warning applies to the funder.',
        'Conclude: the diffuse interest survives by design, not by demand — the representation gap\u2019s whole lesson.',
      ], answer: 'Olson\u2019s worst case; survival is built — funding, standing, litigation — each with a capture price.' },
      { q: 'Reconstruct Lowi\u2019s critique and name its modern remedy set.', solution: [
        'The critique (1969): interest-group liberalism hands public law to the strongest organised interests — policy becomes the dealt balance, the public interest empties.',
        'The mechanism: the regulated write the rules (the capture register).',
        'The remedy set: transparency registers for lobbying, open-comment rulemaking, public-interest standing, and sunset clauses — each re-opens the field the deal closed.',
        'Conclude: Lowi\u2019s alarm is the design brief\u2019s enforcement arm — the rules that keep Madison\u2019s effects-control real.',
      ], answer: 'Capture named; the remedy set re-opens the field — transparency, standing, sunsets.' },
    ] },
    { level: 'L5', questions: [
      { q: 'Pluralism and corporatism price the same field differently. Show the disagreement on entry, peak-building, and the state\u2019s role.', solution: [
        'Entry: pluralism — open, many groups, no licence; corporatism — closed, singular peaks, compulsory membership.',
        'Peak-building: pluralism — coalitions shift issue by issue (Dahl\u2019s New Haven); corporatism — hierarchic, functionally differentiated, noncompetitive by design (Schmitter\u2019s five adjectives).',
        'The state\u2019s role: pluralism — the neutral arena; corporatism — the licence\u2019s pen and the tripartite chair.',
        'Hence the two theories are not competitors on one scale but different answers to the SAME design question: who may speak for the sector.',
      ], answer: 'Open entry versus licensed peaks; the neutral arena versus the licence\u2019s pen.' },
      { q: 'Repair the claim "Madison solved the faction problem with the large republic".', solution: [
        'What Madison solved: the SINGLE-faction capture — a republic\u2019s extent makes one faction ruling the whole harder.',
        'What he left open: the effects of MANY factions — Olson\u2019s arithmetic shows the field self-sorts toward the incentive-backed, and Lowi\u2019s critique shows the strongest writing the rules.',
        'The repair: Madison\u2019s solution is a starting condition, not an equilibrium — the effects-control he demanded needs the modern rules (transparency, standing, incentives\u2019 design) to stay real.',
        'Hence the two-century chain: Madison\u2019s premise, the pluralists\u2019 field, Olson\u2019s arithmetic, Lowi\u2019s alarm — one brief, progressively priced.',
      ], answer: 'Madison prevented one-faction rule; keeping the field honest is the modern rules\u2019 work.' },
    ] },
    { level: 'L6', questions: [
      { q: 'Design a representation device that gives a diffuse interest (future generations) a standing voice, and defend it against the trustee\u2019s objection.', solution: [
        'The device: an ombudsman-for-the-future with statutory standing — the right to be heard in rulemakings with long horizons (climate, debt, water), and a published audit of each file\u2019s future-effects line.',
        'The Olson fit: the device manufactures the missing selective incentive — the state supplies the voice the diffuse cannot fund.',
        'The trustee objection: it duplicates the elected\u2019s judgement — the member already owes the unborn (Burke\u2019s trust runs to posterity).',
        'The defence: duplication is the point — Madison\u2019s effects-control needs a CHECK inside the process, not a sentiment inside the member; the trustee\u2019s duty is real but unenforceable, and the device makes it justiciable.',
      ], answer: 'A standing ombudsman makes the trustee\u2019s unenforceable duty justiciable — the diffuse interest\u2019s manufactured voice.' },
      { q: 'Can a movement hold the street and take the office at once? Construct the honest answer with the register\u2019s evidence.', solution: [
        'The tension: the street\u2019s power is independence — the demand held above every negotiation; the office\u2019s power is decision — coalition, compromise, the mandate\u2019s floor.',
        'The attempted hybrid: the movement keeps an external wing while the party negotiates — the evidence shows the wing\u2019s discipline decays as the office\u2019s needs price the positions.',
        'The honest answer: briefly, and at a price — the 2011–12 sequence kept the street through the party\u2019s founding year, then the street\u2019s independence was spent; the register\u2019s finding is the trade, not the impossibility.',
        'Conclude: the movement\u2019s asset and the office\u2019s asset draw on the same energy — holding both is a depleting strategy, priced in years, not months.',
      ], answer: 'Briefly yes, at the street\u2019s expense — one energy, two ledgers, depleting in years.' },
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

export const lessonPol4B: Lesson = {
  id: 'pol-regimes-census',
  number: '4.2',
  title: 'Regimes: The Census',
  concepts: ['the three waves', 'authoritarianism\u2019s four traits', 'the totalitarian syndrome', 'competitive authoritarianism', 'the five arenas', 'the civic culture', 'the democracy indices'],
  objectives: [
    'date Huntington\u2019s three waves and their reversals, and compute each wave\u2019s length',
    'distinguish Linz\u2019s authoritarian four from the Friedrich-Brzezinski six-syndrome total by the residue principle',
    'run the EIU band ladder and the 2024–2026 data rows (EIU, Freedom House, V-Dem) as a classification drill',
    'audit any country with Linz-Stepan\u2019s five arenas and name the failing one',
    'price India\u2019s 2024 election and the 1975–1977 Emergency as the census\u2019s largest instrument and its slippage case',
    'state why the ballot alone cannot boundary the democratic shelf',
  ],
  prerequisites: ['pol-authority-and-legitimacy', 'pol-democracy-models-legitimacy'],
  sources: ['pol-ch04-ground'],
  blocks: pol4BBlocks,
}

export const lessonPol4C: Lesson = {
  id: 'pol-voting-parties-systems',
  number: '4.3',
  title: 'Voting, Parties and Party Systems',
  concepts: ['the trustee against the delegate', 'the mandate theory', 'voting behaviour\u2019s three models', 'Duverger\u2019s law', 'Sartori\u2019s seven-system census', 'the Congress system', 'the coalition era'],
  objectives: [
    'state the four representation theories with their charters (1774 and after) and the judgement\u2019s home',
    'run the three behaviour models (1944, 1957, 1960) as layers on a fresh result',
    'derive Duverger\u2019s two-party tendency from the mechanical and psychological gears',
    'sort party systems on Sartori\u2019s two axes and seven shelves',
    'price India\u2019s party-system phases (1952, 1967, 1977, 1989, 2014, 2024) with the census numbers',
    'name where the mandate theory lives in a coalition era',
  ],
  prerequisites: ['pol-democracy-models-legitimacy', 'pol-regimes-census'],
  sources: ['pol-ch04-ground'],
  blocks: pol4CBlocks,
}

export const lessonPol4D: Lesson = {
  id: 'pol-groups-interests-movements',
  number: '4.4',
  title: 'Groups, Interests and Movements',
  concepts: ['protective and promotional groups', 'pluralism', 'corporatism', 'the free rider', 'insider and outsider tactics', 'the new social movements', 'the movement-to-party career'],
  objectives: [
    'classify any named group on both cuts (protective/promotional; insider/outsider)',
    'run Olson\u2019s free-rider ledger on a fresh group size and name the escapes',
    'state Schmitter\u2019s five-adjective corporatism definition and the pluralist alternative',
    'price the movement-to-party career with India\u2019s 2011–2014 sequence',
    'map a policy file\u2019s three influence stages and the tactics each stage buys',
    'apply the 2020–21 farm-laws case across every register of the seat',
  ],
  prerequisites: ['pol-voting-parties-systems', 'pol-state-and-sovereignty'],
  sources: ['pol-ch04-ground'],
  blocks: pol4DBlocks,
}


export const chapter4: Chapter = {
  number: 4,
  slug: 'democracy-and-representation',
  title: 'Democracy and Representation',
  summary:
    'The representation register taught as four live audits: democracy’s models and legitimacy (Rousseau’s 1762 assembly, Mill’s 1861 representative turn, Schumpeter’s 1942 minimalist floor, Pateman’s 1970 participation and Habermas’s 1992 deliberation; Weber’s three wells of obedience, Scharpf’s input/output ledger, Dahl’s polyarchy map with its eight requirements; the 2024 data rows — EIU 5.17, Freedom House’s 19th decline year, V-Dem’s 72% — and the Citizens’ Assembly’s 99+1 pipeline); the regimes census (Huntington’s three waves 1828–1926, 1943–1962, 1974→ with the Carnation start and the reverse waves, Linz’s four authoritarian traits against Friedrich-Brzezinski’s six-syndrome total, Levitsky-Way’s competitive authoritarianism, Linz-Stepan’s five arenas, Almond-Verba’s 1963 civic culture, India’s 1975–77 Emergency as the slippage case); voting, parties and party systems (Burke’s 1774 trustee, the delegate, the mandate and the party proxy; the 1944/1957/1960 behaviour trio; Duverger’s two gears, Sartori’s seven-shelf census, the Congress system’s 1952 anchor — 17.3 crore electors, 489 seats, 364 at 45% — through 1967’s 283 of 520, 1977’s Janata verdict, the 1989–2014 coalition era to 2014’s 282 and 2024’s 97.97 crore electors at 65.79%); and the groups register (Madison’s 1787 factions, Bentley 1908 and Truman 1951, Dahl’s 1961 New Haven, Schmitter’s five-adjective corporatism, Olson’s 1965 free rider with the worked 10,000-member ledger, Lowi’s 1969 capture critique, the insider–outsider spectrum, the NSM trio, India’s chambers 1895/1927, the 1926 unions frame, the 2011→26 November 2012 movement-to-party career, and the farm-laws borders 26 November 2020 – 19 November 2021).',
  status: 'complete',
  lessons: [lessonPol4A, lessonPol4B, lessonPol4C, lessonPol4D],
}
