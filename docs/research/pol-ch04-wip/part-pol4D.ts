import type { Lesson } from '../../../src/data/library/types'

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
