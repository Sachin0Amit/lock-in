import type { Lesson } from '../../../src/data/library/types'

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
