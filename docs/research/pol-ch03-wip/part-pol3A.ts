import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* seat A palette — the DLD slate 11-hex set ONLY (ch.2 census law)    */
/* ------------------------------------------------------------------ */
const c3A = {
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
const f3A = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r3A = (v: number): number => Math.round(v * 10) / 10

const pol3ATxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c3A.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r3A(x)}" y="${r3A(y)}" font-family="${f3A}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const pol3ALine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c3A.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r3A(x1)}" y1="${r3A(y1)}" x2="${r3A(x2)}" y2="${r3A(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const pol3ADot = (x: number, y: number, color = c3A.ink, r = 4): string =>
  `<circle cx="${r3A(x)}" cy="${r3A(y)}" r="${r}" fill="${color}"/>`

const pol3ARrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r3A(x)}" y="${r3A(y)}" width="${r3A(w)}" height="${r3A(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol3ARect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r3A(x)}" y="${r3A(y)}" width="${r3A(w)}" height="${r3A(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol3ABar = pol3ARect

const pol3AArrow = (x1: number, y1: number, x2: number, y2: number, color = c3A.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return pol3ALine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r3A(x2)},${r3A(y2)} ${r3A(bx + px * 4.5)},${r3A(by + py * 4.5)} ${r3A(bx - px * 4.5)},${r3A(by - py * 4.5)}" fill="${color}"/>`
}

const pol3ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* F1 — the liberal family tree, 1651 to 1974 */
const pol3AFig1 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol3ARect(6, 6, 688, 416, c3A.paper, c3A.green, 1.6, 12))
  p.push(pol3ATxt(350, 32, 'the liberal family tree: one trunk, two wings', 13.5, c3A.tealInk, 'middle', '700'))
  const spine = 215
  const nodes: Array<[number, string, string]> = [
    [90, '1651', 'Leviathan'], [215, '1689', 'Two Treatises'], [340, '1776', 'Wealth of Nations'],
    [465, '1859', 'On Liberty'], [590, '1911', 'Liberalism'],
  ]
  p.push(pol3ALine(90, spine, 590, spine, c3A.ink, 2.6))
  nodes.forEach((n) => {
    p.push(`<circle cx="${n[0]}" cy="${spine}" r="16" fill="${c3A.paper}" stroke="${c3A.teal}" stroke-width="2.2"/>`)
    p.push(pol3ATxt(n[0], spine + 3.5, n[1], 10.5, c3A.tealInk, 'middle', '700'))
    p.push(pol3ATxt(n[0], spine - 26, n[2], 10.5, c3A.ink, 'middle'))
  })
  p.push(pol3ALine(465, spine, 465, 110, c3A.mid, 2.2))
  p.push(`<circle cx="465" cy="100" r="16" fill="${c3A.paper}" stroke="${c3A.red}" stroke-width="2.2"/>`)
  p.push(pol3ATxt(465, 103.5, '1971', 10.5, c3A.red, 'middle', '700'))
  p.push(pol3ATxt(465, 74, 'A Theory of Justice', 10.5, c3A.ink, 'middle'))
  p.push(pol3ALine(481, 100, 574, 100, c3A.mid, 2.2))
  p.push(`<circle cx="590" cy="100" r="16" fill="${c3A.paper}" stroke="${c3A.red}" stroke-width="2.2"/>`)
  p.push(pol3ATxt(590, 103.5, '1974', 10.5, c3A.red, 'middle', '700'))
  p.push(pol3ATxt(590, 74, 'Anarchy, State, and Utopia', 10.5, c3A.ink, 'middle'))
  p.push(pol3ATxt(590, 60, 'the fork against redistribution', 9.5, c3A.mid, 'middle'))
  p.push(pol3ARrect(238, 258, 200, 34, 8, c3A.panel, c3A.sep, 1.6))
  p.push(pol3ATxt(338, 279, 'the classical wing: the open doors', 10.5, c3A.tealInk, 'middle', '700'))
  p.push(pol3ARrect(488, 258, 200, 34, 8, c3A.panel, c3A.sep, 1.6))
  p.push(pol3ATxt(588, 279, 'the social wing: the built ramps', 10.5, c3A.tealInk, 'middle', '700'))
  p.push(pol3ARect(36, 320, 628, 74, c3A.panel, c3A.sep, 1.8, 10))
  p.push(pol3ATxt(350, 348, '1651 → 1689: the state justified by consent, not by divine claim — a 38-year turn', 11, c3A.ink, 'middle', '700'))
  p.push(pol3ATxt(350, 372, '1859 → 1911: freedom re-read as power — 52 years from the harm principle to the social state', 10.5, c3A.tealInk, 'middle'))
  p.push(pol3ATxt(350, 390, '1971 → 1974: the social wing\u2019s summit and the entitlement counter, three years apart', 10.5, c3A.amber, 'middle'))
  return pol3ASvg(700, 430, aria, p.join(''))
}

/* F2 — the harm-principle gate */
const pol3AFig2 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol3ARect(6, 6, 688, 386, c3A.paper, c3A.green, 1.6, 12))
  p.push(pol3ATxt(350, 32, 'the harm principle: the gate that closes only on injury to others', 13, c3A.tealInk, 'middle', '700'))
  p.push(pol3ALine(350, 70, 350, 320, c3A.ink, 3))
  p.push(`<rect x="336" y="70" width="14" height="10" fill="${c3A.red}" stroke="${c3A.ink}" stroke-width="1.8"/>`)
  p.push(pol3ATxt(350, 342, 'the gate: only damage to others opens it — the state\u2019s sole warrant', 11, c3A.red, 'middle', '700'))
  p.push(pol3ARect(40, 90, 250, 44, c3A.panel, c3A.teal, 1.8, 8))
  p.push(pol3ATxt(165, 108, 'self-regarding: speech, faith, taste', 10.5, c3A.tealInk, 'middle', '700'))
  p.push(pol3ATxt(165, 124, 'the gate stays open — no warrant', 9.5, c3A.mid, 'middle'))
  p.push(pol3ARect(410, 90, 250, 44, c3A.panel, c3A.red, 1.8, 8))
  p.push(pol3ATxt(535, 108, 'other-regarding: fraud, injury, coercion', 10.5, c3A.ink, 'middle', '700'))
  p.push(pol3ATxt(535, 124, 'the gate closes — the state may step', 9.5, c3A.mid, 'middle'))
  p.push(pol3AArrow(180, 160, 300, 196, c3A.teal, 2.2))
  p.push(pol3AArrow(520, 160, 400, 196, c3A.red, 2.2))
  p.push(pol3ARect(60, 210, 200, 56, c3A.paper, c3A.sep, 1.6, 8))
  p.push(pol3ATxt(160, 232, 'unwarranted: a tax on taste', 10, c3A.tealInk, 'middle', '700'))
  p.push(pol3ATxt(160, 250, 'coercion without damage fails 1859\u2019s test', 9.5, c3A.mid, 'middle'))
  p.push(pol3ARect(440, 210, 200, 56, c3A.paper, c3A.sep, 1.6, 8))
  p.push(pol3ATxt(540, 232, 'warranted: the fraud statute', 10, c3A.ink, 'middle', '700'))
  p.push(pol3ATxt(540, 250, 'damage done — coercion earns its keep', 9.5, c3A.mid, 'middle'))
  p.push(pol3ARect(36, 300, 628, 60, c3A.panel, c3A.sep, 1.8, 10))
  p.push(pol3ATxt(350, 322, 'the only purpose for which power can be rightfully exercised over a member of a civilised community, against his will, is to prevent harm to others', 10, c3A.tealInk, 'middle'))
  p.push(pol3ATxt(350, 342, 'On Liberty, 1859 — the one-line warrant the whole classical wing stands on', 9.5, c3A.mid, 'middle'))
  return pol3ASvg(700, 400, aria, p.join(''))
}

/* F3 — the Rawls veil against the Nozick chain */
const pol3AFig3 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol3ARect(6, 6, 688, 406, c3A.paper, c3A.green, 1.6, 12))
  p.push(pol3ATxt(350, 32, 'the 1971 summit and the 1974 counter: two ways to price the just state', 13, c3A.tealInk, 'middle', '700'))
  p.push(pol3ALine(350, 60, 350, 350, c3A.sep, 1.6, '6 5'))
  p.push(pol3ARect(46, 62, 270, 52, c3A.panel, c3A.teal, 1.8, 8))
  p.push(pol3ATxt(181, 82, 'the veil of ignorance — 1971', 11, c3A.tealInk, 'middle', '700'))
  p.push(pol3ATxt(181, 100, 'choose the rules before you know your seat', 9.5, c3A.mid, 'middle'))
  for (let i = 0; i < 9; i++) p.push(pol3ADot(76 + i * 28, 142, i === 2 || i === 6 ? c3A.amber : c3A.mid, 5.5))
  p.push(pol3ATxt(181, 166, 'the seats are shuffled behind the blind', 9.5, c3A.mid, 'middle'))
  p.push(pol3ARect(46, 186, 270, 40, c3A.paper, c3A.teal, 1.6, 8))
  p.push(pol3ATxt(181, 202, 'principle 1 — equal basic liberties', 10, c3A.tealInk, 'middle', '700'))
  p.push(pol3ATxt(181, 218, 'each person\u2019s checklist, one for all', 9, c3A.mid, 'middle'))
  p.push(pol3ARect(46, 236, 270, 40, c3A.paper, c3A.teal, 1.6, 8))
  p.push(pol3ATxt(181, 252, 'principle 2 — fair equality + the difference', 10, c3A.tealInk, 'middle', '700'))
  p.push(pol3ATxt(181, 268, 'inequality pays only if the worst seat gains', 9, c3A.mid, 'middle'))
  p.push(pol3ARect(384, 62, 270, 52, c3A.panel, c3A.red, 1.8, 8))
  p.push(pol3ATxt(519, 82, 'the entitlement chain — 1974', 11, c3A.red, 'middle', '700'))
  p.push(pol3ATxt(519, 100, 'justice is the history of holdings, not the end state', 9.5, c3A.mid, 'middle'))
  p.push(pol3ARect(404, 132, 230, 36, c3A.paper, c3A.red, 1.6, 8))
  p.push(pol3ATxt(519, 154, '1 — justice in acquisition', 10, c3A.ink, 'middle', '700'))
  p.push(pol3AArrow(519, 172, 519, 186, c3A.red, 2.2))
  p.push(pol3ARect(404, 190, 230, 36, c3A.paper, c3A.red, 1.6, 8))
  p.push(pol3ATxt(519, 212, '2 — justice in transfer', 10, c3A.ink, 'middle', '700'))
  p.push(pol3AArrow(519, 230, 519, 244, c3A.red, 2.2))
  p.push(pol3ARect(404, 248, 230, 36, c3A.paper, c3A.red, 1.6, 8))
  p.push(pol3ATxt(519, 270, '3 — justice in rectification', 10, c3A.ink, 'middle', '700'))
  p.push(pol3ARect(384, 304, 270, 40, c3A.panel, c3A.sep, 1.6, 8))
  p.push(pol3ATxt(519, 320, 'the minimal state: the watchman, no redistribution', 9.5, c3A.tealInk, 'middle', '700'))
  p.push(pol3ATxt(519, 338, 'tax-funded welfare fails principle 2 of the chain', 9, c3A.mid, 'middle'))
  p.push(pol3ARect(36, 348, 628, 36, c3A.panel, c3A.sep, 1.8, 10))
  p.push(pol3ATxt(350, 370, 'three years apart: the social wing\u2019s tallest tower meets the classical wing\u2019s counter — the liberalism civil war', 10.5, c3A.amber, 'middle', '700'))
  return pol3ASvg(700, 420, aria, p.join(''))
}

/* F4 — conservatism's four dispositions and the New Right fusion */
const pol3AFig4 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol3ARect(6, 6, 688, 386, c3A.paper, c3A.green, 1.6, 12))
  p.push(pol3ATxt(350, 32, 'conservatism: four dispositions and the 1970s fusion', 13, c3A.tealInk, 'middle', '700'))
  p.push(`<circle cx="210" cy="196" r="86" fill="none" stroke="${c3A.sep}" stroke-width="1.8"/>`)
  const quads: Array<[number, number, string, string]> = [
    [210, 130, '1 — tradition', 'the dead outnumber the living'],
    [140, 196, '2 — organic society', 'the body before the limbs'],
    [210, 262, '3 — hierarchy, paternalism', 'the warden\u2019s duty'],
    [280, 196, '4 — property', 'stewardship, not abstraction'],
  ]
  quads.forEach((q) => {
    p.push(`<circle cx="${q[0]}" cy="${q[1]}" r="15" fill="${c3A.paper}" stroke="${c3A.amber}" stroke-width="2.2"/>`)
    p.push(pol3ATxt(q[0], q[1] + 3.5, q[2].slice(0, 1), 10.5, c3A.amber, 'middle', '700'))
    p.push(pol3ATxt(q[0], q[1] + 24, q[2].slice(4), 9.5, c3A.ink, 'middle'))
    p.push(pol3ATxt(q[0], q[1] + 38, q[3], 9, c3A.mid, 'middle'))
  })
  p.push(pol3ATxt(210, 352, 'the four dispositions — a compass, not a creed', 10, c3A.tealInk, 'middle', '700'))
  p.push(pol3AArrow(430, 130, 545, 180, c3A.amber, 2.4))
  p.push(pol3ATxt(455, 116, 'the neoliberal wing', 10, c3A.ink, 'middle', '700'))
  p.push(pol3ATxt(452, 132, 'Hayek, The Road to Serfdom 1944', 9, c3A.mid, 'middle'))
  p.push(pol3AArrow(430, 268, 545, 214, c3A.teal, 2.4))
  p.push(pol3ATxt(455, 292, 'the paternal wing', 10, c3A.ink, 'middle', '700'))
  p.push(pol3ATxt(452, 278, 'Burke\u2019s stewardship carried on', 9, c3A.mid, 'middle'))
  p.push(pol3ARect(556, 176, 120, 44, c3A.panel, c3A.amber, 1.8, 8))
  p.push(pol3ATxt(616, 194, 'the New Right', 10, c3A.amber, 'middle', '700'))
  p.push(pol3ATxt(616, 210, 'the fusion, 1970s', 9, c3A.mid, 'middle'))
  p.push(pol3ATxt(575, 240, 'a conservatism at war with itself', 9.5, c3A.red, 'middle'))
  p.push(pol3ARect(36, 320, 628, 40, c3A.panel, c3A.sep, 1.8, 10))
  p.push(pol3ATxt(350, 344, '1790: the contract between the living, the dead and the unborn — the disposition that distrusts blueprint reason', 10, c3A.tealInk, 'middle'))
  return pol3ASvg(700, 400, aria, p.join(''))
}

/* S1 — the felicific calculus mini-grid */
const pol3ASol1 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol3ARect(6, 6, 368, 138, c3A.paper, c3A.teal, 1.6, 10))
  p.push(pol3ATxt(190, 28, 'the felicific calculus — seven dimensions', 11.5, c3A.tealInk, 'middle', '700'))
  const dims = ['intensity', 'duration', 'certainty', 'propinquity', 'fecundity', 'purity', 'extent']
  dims.forEach((d, i) => {
    const row = i < 4 ? 0 : 1
    const col = i % 4
    const x = 38 + col * 92
    const y = 52 + row * 44
    p.push(pol3ARrect(x, y, 80, 30, 6, c3A.panel, c3A.sep, 1.5))
    p.push(pol3ATxt(x + 40, y + 19, d, 9.5, c3A.ink, 'middle', '700'))
  })
  p.push(pol3ATxt(190, 130, 'score a bill on all seven — the sum is the plea', 9.5, c3A.mid, 'middle'))
  return pol3ASvg(380, 150, aria, p.join(''))
}

/* S2 — the 1971/1974 clash ruler */
const pol3ASol2 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol3ARect(6, 6, 368, 138, c3A.paper, c3A.teal, 1.6, 10))
  p.push(pol3ATxt(190, 28, 'the liberalism civil war: three years apart', 11.5, c3A.tealInk, 'middle', '700'))
  p.push(pol3ALine(60, 82, 320, 82, c3A.ink, 2.4))
  p.push(`<circle cx="120" cy="82" r="14" fill="${c3A.paper}" stroke="${c3A.teal}" stroke-width="2.2"/>`)
  p.push(pol3ATxt(120, 85.5, '1971', 9.5, c3A.tealInk, 'middle', '700'))
  p.push(`<circle cx="240" cy="82" r="14" fill="${c3A.paper}" stroke="${c3A.red}" stroke-width="2.2"/>`)
  p.push(pol3ATxt(240, 85.5, '1974', 9.5, c3A.red, 'middle', '700'))
  p.push(pol3ATxt(120, 62, 'the veil wins', 9.5, c3A.tealInk, 'middle'))
  p.push(pol3ATxt(240, 62, 'the chain answers', 9.5, c3A.red, 'middle'))
  p.push(pol3ATxt(190, 112, '1974 − 1971 = 3 years', 10.5, c3A.amber, 'middle', '700'))
  p.push(pol3ATxt(190, 130, 'both still claim the liberal name', 9.5, c3A.mid, 'middle'))
  return pol3ASvg(380, 150, aria, p.join(''))
}

/* S3 — the compass applied to one headline */
const pol3ASol3 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol3ARect(6, 6, 368, 138, c3A.paper, c3A.teal, 1.6, 10))
  p.push(pol3ATxt(190, 28, 'the machine on the day\u2019s headline', 11.5, c3A.tealInk, 'middle', '700'))
  p.push(pol3ARect(24, 42, 320, 34, c3A.panel, c3A.sep, 1.5, 6))
  p.push(pol3ATxt(190, 56, 'a school-voucher bill: state money follows the child', 9.5, c3A.ink, 'middle', '700'))
  p.push(pol3ATxt(190, 70, 'into a school the family picks', 9.5, c3A.ink, 'middle'))
  const verdicts: Array<[number, string, string]> = [
    [70, 'classical', 'freedom from'], [160, 'social', 'freedom to'],
    [250, 'conservative', 'tradition test'], [340, 'New Right', 'market test'],
  ]
  verdicts.forEach((v, i) => {
    p.push(pol3ARect(v[0] - 40, 92, 80, 30, i % 2 ? c3A.panel : c3A.paper, i < 2 ? c3A.teal : c3A.amber, 1.5, 6))
    p.push(pol3ATxt(v[0], 104, v[1], 9.5, i < 2 ? c3A.tealInk : c3A.amber, 'middle', '700'))
    p.push(pol3ATxt(v[0], 116, v[2], 8.5, c3A.mid, 'middle'))
  })
  p.push(pol3ATxt(190, 134, 'four questions, one verdict — run them in order', 9, c3A.mid, 'middle'))
  return pol3ASvg(380, 150, aria, p.join(''))
}

/* ------------------------------------------------------------------ */
/* staged block assembly (seat law: written and saved in stages)       */
/* ------------------------------------------------------------------ */
const pol3ABlocks: Lesson['blocks'] = [
  { kind: 'para', text: 'Two ideologies share this lesson because they were born arguing with each other. Liberalism is the ideology of the individual: it begins from the claim that ordinary people, left free, can run their own lives, their own trades and their own judgements better than any crown or committee can run them for them. Conservatism begins from the opposite suspicion: that inherited institutions, tested by generations, carry a wisdom no single brain can rebuild, and that the reformer who tears up the tested pattern usually breaks more than he fixes. Everything else in each tradition is an elaboration of those two starting moods — and each century has forced both to revise.' },
  { kind: 'para', text: 'The register both answer to is freedom, and chapter 2 already priced the concept\u2019s two readings (pol-freedom-negative-positive): freedom from — placed impediments, open doors; and freedom to — real capacity, built ramps. The genius and the crisis of liberalism live in that split. The classical wing priced the first reading and wanted the state small; the social wing priced the second and wanted the state enabling. Conservatism, watching both, kept its own counsel: that the door and the ramp alike rest on habits and institutions no blueprint can replace. This lesson builds the two family trees, sets the 1971 summit against the 1974 counter, and runs the whole machine on the day\u2019s headline.' },
  { kind: 'callout', tone: 'definition', title: 'Liberalism — the working definition', text: 'An ideology is said to be liberal if it holds (i) the individual as the primary moral unit, (ii) freedom as the highest political value, (iii) the state as a limited instrument justified by consent, and (iv) toleration of disagreement as the default social rule. The variants dispute the price of (ii): what freedom costs, and who builds it.' },
  { kind: 'heading', text: 'The Classical Wing: Locke to Mill' },
  { kind: 'para', text: 'The trunk grows from Thomas Hobbes\u2019s Leviathan of 1651 and John Locke (1632-1704) — whose Two Treatises of Government of 1689 answers Hobbes across a 38-year gap that contains the English answer to absolute rule. Hobbes had argued that fear drives people into a contract that hands everything to a sovereign; Locke\u2019s counter priced the contract differently: people hold rights to life, liberty and property BEFORE the state exists, the state is created to protect those rights, and a state that violates them forfeits its claim. Government by consent, revolt as the reserved remedy — the two treatises made the individual the moral unit and the state the instrument, and every later liberal argument runs on that wiring.' },
  { kind: 'para', text: 'Adam Smith (1723-1790) — The Wealth of Nations of 1776 — moved the wiring into the market. His invisible hand is not a mystical claim but a bookkeeping one: the butcher, the brewer and the baker serve you from their own interest, and the sum of millions of such local trades coordinates better than any centrally drawn plan — the classical case for the open door in economic life. Jeremy Bentham (1748-1832) then supplied the ideology\u2019s arithmetic: the felicific calculus scores every law and institution on seven dimensions — intensity, duration, certainty, propinquity, fecundity, purity and extent — and the policy with the largest summed pleasure is the policy to pass. Utilitarianism made reform computable; it also made the individual countable, one unit in the sum.' },
  { kind: 'figure', caption: 'The liberal family tree: the 1651→1689 consent turn, the classical wing running Smith→Bentham→Mill, the social turn at 1911, and the 1971/1974 summit-and-counter — every node dated, every fork marked.', svg: pol3AFig1({ aria: 'Liberal family tree timeline from 1651 Leviathan through 1689 Two Treatises, 1776 Wealth of Nations, 1859 On Liberty, 1911 Liberalism, with the 1971 Theory of Justice and 1974 Anarchy State and Utopia fork above' }) },
  { kind: 'para', text: 'John Stuart Mill (1806-1873) gave the wing its hardest and most quoted edge. On Liberty of 1859 states the harm principle: the only purpose for which power can be rightfully exercised over any member of a civilised community, against his will, is to prevent harm to others. His own good, physical or moral, is not sufficient warrant. The principle is a gate, not a licence: self-regarding conduct — speech, faith, taste, the eccentric life — passes free, because the chooser is the only person damaged; other-regarding conduct — fraud, injury, coercion — is the state\u2019s whole jurisdiction. Mill\u2019s gate is why the classical wing distrusts morals legislation: a law against the tastes of consenting adults fails the test, and the burden of proof always sits with the coercer.' },
  { kind: 'figure', caption: 'The harm-principle gate: the self-regarding lane passes free, the other-regarding lane is the state\u2019s whole jurisdiction — two verdict chips graded by 1859\u2019s test.', svg: pol3AFig2({ aria: 'Harm principle gate diagram with self-regarding and other-regarding lanes and two verdict chips' }) },
  { kind: 'callout', tone: 'insight', title: 'The gate\u2019s exact shape', text: 'The harm principle is not permissiveness; it is a burden-of-proof rule. It does not say all conduct is fine — it says the state must PROVE damage to others before it coerces. Speech that injures reputation through lies (defamation) crosses the gate; speech that merely offends does not. The classical wing\u2019s whole judicial temper follows from where that burden sits.' },
  { kind: 'heading', text: 'The Social Turn: Green, Hobhouse, Rawls' },
  { kind: 'para', text: 'The wing then met industrial capitalism\u2019s ledger: a workforce free in Mill\u2019s sense — no impediments, no closed doors — that still could not afford the doctor, the school or the vote. Thomas Hill Green (1836-1882) argued that freedom\u2019s negative reading had priced only half the concept: a freedom that leaves a person without the power to act is a formality. L. T. Hobhouse (1864-1929) — whose Liberalism of 1911 lands 52 years after On Liberty — completed the turn: the state\u2019s enabling machinery (education, health insurance, the factory acts, the floor under the worker) is not freedom\u2019s enemy but its builder. Social liberalism kept the individual as the moral unit and re-priced the state from watchman to builder — the largest revision in the ideology\u2019s history, and the one the twentieth-century welfare state ran on.' },
  { kind: 'derivation', title: 'Deriving the social-liberal re-read', statement: 'From one premise — capacity is part of freedom — the enabling state follows in four moves.', steps: [
{ label: 'Start', explanation: 'Start: freedom from is the absence of placed impediments; on that reading a door left open is a freedom delivered.' },
{ label: 'Observe', explanation: 'Observe: a person without schooling, health or a bargaining floor faces impediments that no one placed — poverty\u2019s walls are standing, not built.' },
{ label: 'Re-read', explanation: 'Re-read: Green\u2019s move — freedom is not only the open door but the POWER to walk through it; a formal liberty without capacity is a liberty on paper.' },
{ label: 'Conclude', explanation: 'Conclude: if capacity is part of freedom, then the state that builds capacity (schools, clinics, floors) is ENABLING freedom, not taxing it — Hobhouse\u2019s Liberalism of 1911 is that conclusion\u2019s charter.' },
  ], result: 'The enabling state follows from the capacity premise: the social wing is the classical wing\u2019s own logic, re-priced.' },
  { kind: 'para', text: 'John Rawls (1921-2002) gave the social wing its summit. A Theory of Justice of 1971 asks what rules you would write if you had to choose them before knowing which seat in society you would occupy — behind the veil of ignorance, ignorant of your class, talents, faith and generation. Rawls\u2019s answer is two principles: first, each person has an equal claim to a fully adequate scheme of equal basic liberties; second, social and economic inequalities are to satisfy two conditions — they attach to offices open to all under fair equality of opportunity, and they are to the greatest benefit of the least advantaged (the difference principle). The device is designed to make self-interest honest: behind the veil you must write rules you would accept from any seat, including the worst.' },
  { kind: 'para', text: 'Three years later the classical wing answered its own summit. Robert Nozick (1938-2002), Anarchy, State, and Utopia of 1974, prices justice by history rather than by end state: a distribution is just if it arose from justice in acquisition (holdings not stolen from anyone\u2019s original claim), justice in transfer (every exchange voluntary) and justice in rectification (past wrongs repaired). If all three hold, the distribution is just — however unequal it looks. Taxation to fund welfare, on this ledger, is on a continuum with forced labour: the state that takes the earner\u2019s holding by majority vote violates the chain. The minimal state — the watchman protecting against force, theft and fraud, and nothing more — is the only state the entitlement principles license. The 1971-1974 pair, three years apart, is the liberalism civil war still being fought in every tax debate.' },
  { kind: 'figure', caption: 'The 1971 summit against the 1974 counter: the veil of ignorance feeding Rawls\u2019s two principles on one side; the three-link entitlement chain and the watchman state on the other.', svg: pol3AFig3({ aria: 'Rawls veil of ignorance with two principles on the left, Nozick three-link entitlement chain with minimal watchman state on the right' }) },
  { kind: 'heading', text: 'Conservatism\u2019s Disposition' },
  { kind: 'para', text: 'Conservatism is less a blueprint than a disposition — a set of standing suspicions about what reform can know. Edmund Burke (1729-1797) — whose Reflections on the Revolution in France of 1790 answers the revolution of 1789, one year after it — supplies the founding argument: society is a partnership not only between the living but between the living, the dead and the unborn; the inherited constitution carries the accumulated wisdom of generations, and the revolutionary who trades it for an abstract rights-manuscript trades a tested machine for a drawing. The revolution\u2019s own descent from constitutional reform to terror became Burke\u2019s standing exhibit: blueprint reason, given power, rebuilds in blood.' },
  { kind: 'para', text: 'Michael Oakeshott (1901-1990) restated the disposition for the post-war world in On Being Conservative of 1956: politics is not the construction of a destination but the keeping afloat of a ship already at sea — the conservative attends to the current voyage, repairs what leaks, and distrusts the dry-land engineer who promises to rebuild the vessel mid-ocean. Four dispositions carry the family census: (1) tradition — inherited practice is evidence; (2) organic society — the community is a body, not a bundle of atoms, and its intermediate institutions (family, church, locality) precede the state; (3) hierarchy and paternalism — inequality is natural and the fortunate owe the steward\u2019s duty, not the abolition of the ladder; (4) property — ownership ties a person to what preserves, the stake in the order. None of these is a theorem; each is a trained reflex — which is why the ideology travels badly in manifestos and well in institutions.' },
  { kind: 'list', marker: 'roman', items: [
    'Property one — tradition: inherited practice is standing evidence; the burden sits on the reformer who would discard a tested pattern for an untested drawing.',
    'Property two — organic society: the community precedes the state, and its intermediate bodies (family, church, locality, the common school) are the conservative’s protected tissue.',
    'Property three — hierarchy and paternalism: inequality is read as natural; the fortunate owe the steward’s duty to the unfortunate, not the ladder’s demolition.',
    'Property four — property: ownership ties a person to what preserves; the smallholder’s stake, not the abstraction, is the conservative unit.',
  ] },
  { kind: 'para', text: 'The 1970s then split the disposition down the middle. Friedrich Hayek (1899-1992) — The Road to Serfdom of 1944 — had argued that even incremental planning leads states down a servile slope: each intervention creates the pressure for the next, and the welfare road ends where the planned economy\u2019s road ends. When stagflation broke the post-war settlement in that decade, the neoliberal wing (the market, privatisation, the small state) fused with the paternal wing\u2019s language of order and family into the New Right — Thatcher\u2019s and Reagan\u2019s ideological coalition. The fusion is unstable: the market wing dissolves the very institutions the paternal wing exists to protect, and the family\u2019s two halves have been arguing ever since — a conservatism at war with itself, which is precisely why its census matters.' },
  { kind: 'figure', caption: 'Conservatism\u2019s four dispositions as a compass — tradition, organic society, hierarchy and paternalism, property — and the 1970s New Right fusion where Hayek\u2019s market arrow meets the paternal arrow.', svg: pol3AFig4({ aria: 'Conservatism four dispositions compass with New Right fusion of neoliberal market arrow and paternal wing arrow' }) },
  { kind: 'heading', text: 'The Comparative Register' },
  { kind: 'table', caption: 'Table 1 — the two ideologies compared on the four working questions; each cell is the family\u2019s central tendency, not its every member.', head: ['Question', 'Liberalism', 'Conservatism'], rows: [
    ['Human nature', 'plastic, improvable, rational enough for self-rule', 'fallible, bounded, carried by institutions'],
    ['The state', 'a limited instrument justified by consent (small or enabling by variant)', 'the guardian of inherited order (paternal by temperament)'],
    ['Freedom', 'the highest value — from, then to (the civil war of 1971/1974)', 'order first; liberty is ordered liberty'],
    ['Change', 'reform by design, the harm principle as the gate', 'change by accretion; distrust the blueprint'],
  ] },
  { kind: 'callout', tone: 'exam', title: 'Exam register: the four working questions', text: 'UPSC CSE GS-II prices the ideologies register directly (the nature of the Indian state, the ideologies behind welfare design); the PSIR optional repeats it at depth. UGC-NET Political Science unit on political ideologies asks the classical/social split, Rawls\u2019s two principles and the New Right fusion by name. CUET political science wants the harm principle and Burke\u2019s three-generation contract as two-mark certainties; A-level Politics paper 2 wants the liberal family tree with dates. Write the dates: 1689, 1776, 1859, 1911, 1971, 1974, 1790, 1944 — examiners pay for them.' },
  { kind: 'heading', text: 'The Census Walk: Running the Machine' },
  { kind: 'example', title: 'Classify a school-voucher bill — state money follows the child into a school the family picks', statement: 'One headline, four working questions, one verdict — run the machine in order and watch every ideology’s position fall out mechanically.', steps: [
    'Take the four working questions in order: freedom from or to; the state small or enabling; change fast or accretive; property absolute or steward.',
    'Question 1: the bill widens freedom from — the family exits the assigned school. The classical wing and the New Right both score it positively.',
    'Question 2: it weakens the enabling state\u2019s direct delivery — the social wing scores the same clause negatively.',
    'Questions 3-4: the change is design-fast (a statute, not an accretion) and treats education money as the family\u2019s property to deploy — conservative disposition 4, but conservative disposition 2 (organic society: the common school as the body\u2019s shared institution) objects.',
    'Hence the reading: the bill is classical-liberal in principle, New Right in coalition, contested by the social wing on freedom-to and by disposition 2 on the common school — four questions, one verdict, and every ideology\u2019s position follows mechanically.',
  ] },
  { kind: 'callout', tone: 'insight', title: 'Why the census matters', text: 'Ideologies are not costumes politicians wear; they are constraint sets that predict what a government will do when a trade-off arrives. Run the four questions on any budget line — the answer arrives before the speech does. That predictive discipline is what this book\u2019s register exists to train.' },
  { kind: 'para', text: 'Run the gate on fresh ground and its edge shows. A ban on offensive speech fails: offence lands on the hearer’s judgement, not on the body, and the gate stays open no matter how loud the objection. A fraud statute passes: the damage is a taken holding. Compulsory seat-belt law sits on the gate’s hinge — the damage is self-regarding, so the classical wing must either amend the principle (as Mill’s own successors did, pricing the social cost of preventable injury) or let the ambulance crews watch. The gate’s exact shape, not its slogan, is what examiners price: know where the burden sits and every case grades itself.' },
  { kind: 'para', text: 'The date arithmetic is the lesson’s second discipline. From Leviathan 1651 to the Two Treatises 1689 is 38 years; from On Liberty 1859 to Hobhouse’s Liberalism 1911 is 52; from the Reflections 1790 to On Being Conservative 1956 is 166; from A Theory of Justice 1971 to Anarchy, State, and Utopia 1974 is 3. The family trees are not ornaments — they are the arguments’ chronology, and the gaps tell you which wars each text was written into: 1689 after a century of divine-claim rule, 1859 into a society of religious tests, 1911 into factory towns, 1974 into stagflation. Write the dates and the positions explain themselves.' },
  { kind: 'para', text: 'Both families then meet the Indian register, and the meeting prices their export value. The Constitution’s chapter on fundamental rights is a classical-liberal document with social-liberal machinery bolted on — the negative reading in Article 19’s open doors, the enabling reading in the directive principles’ ramps. Conservative disposition two (organic society) runs through the village, the family and the religious institution’s constitutional protection; disposition three’s paternalism runs through the welfare state’s whole architecture. The ideologies travel; the exam register prices exactly this crossing — which constitution’s clauses carry which family’s fingerprints.' },

  { kind: 'para', text: 'The registration dimension is worth one more pass because examiners price it. Liberalism\u2019s classical wing wanted the state NEUTRAL among conceptions of the good — no establishment, no tests, the harm principle as the only gate. Conservatism\u2019s organic wing wanted the state EXPRESSIVE of the inherited order — an established church is not a malfunction but a member of the body. The two registrations collide directly in education policy, religious displays, and the whole register the Indian Constitution answers with Articles 25-28: the classical-liberal floor (free profession), the conservative courtesy (the institutions\u2019 protected space), and the social-liberal ramp (the state\u2019s enabling arm in schools). One clause-set, three fingerprints — run the four questions and the mapping is mechanical.' },
  { kind: 'para', text: 'A note on the family\u2019s edge cases, because the exam loves them. Libertarianism is liberalism\u2019s classical wing with the welfarist floor removed — Nozick\u2019s watchman state is its charter, and its purity is why it struggles to build a party: the entitlement chain licenses almost no collective action. Social democracy is the social wing carried to the welfare state\u2019s full extension — its budget is the difference principle\u2019s working costume. And the New Right, read again, is not a third family but the fusion\u2019s name: a market arrow borrowed from Hayek\u2019s 1944 argument welded to a paternal chassis — which is why it wins elections and then argues with itself in office. The census stays four variants wide on the liberal side (classical, social, economic, libertarian) and two coalitions wide on the conservative side (paternal, New Right).' },
  { kind: 'para', text: 'The historical callout deserves its own ledger. The reform acts walked liberalism\u2019s individual through the franchise one property floor at a time — 1832\u2019s boundary purge, 1867\u2019s urban householders, 1884\u2019s rural ones — each step a classical-liberal argument (consent) won by coalition with a social one (capacity). The welfare acts then built the ramps: education\u2019s 1870 board schools, the 1908 pensions, the 1911 insurance — Hobhouse\u2019s 1911 charter arriving partly BEFORE its book. Conservatism\u2019s 1790 argument won its own victories the same century: the Congress System\u2019s reconstruction in Europe after 1815 carried Burke\u2019s inheritance-principle into diplomacy. Neither family owns the nineteenth century; the century is their joint relay — and the exam papers price the relay, not the runners.' },
  { kind: 'callout', tone: 'historical', title: 'The two charters\u2019 century', text: '1832: the Great Reform Act purges the rotten boroughs — liberalism\u2019s consent argument enters statute. 1867 and 1884: the urban and rural householders follow. 1870: the board schools — the social wing\u2019s first ramp. 1908 and 1911: pensions and insurance — Hobhouse\u2019s charter arrives in budget lines before its book does. 1815: the Congress System — Burke\u2019s inheritance-principle carried into European diplomacy after Napoleon. The century is the two families\u2019 joint relay, and every date is examinable.' },
  { kind: 'callout', tone: 'warn', title: 'The two readings are not two ideologies', text: 'A recurring exam trap: freedom-from and freedom-to are READINGS inside one ideology, not rival ideologies. Classical and social liberalism dispute the PRICE of freedom; both remain liberal because both keep the individual as the moral unit and the state as the instrument. The 1971/1974 clash is a family argument — which is why Nozick still claims the liberal name. Price the dispute inside the family, and never hand the second reading to socialism\u2019s ledger — that belongs to seat B\u2019s chapter on ownership.' },
  { kind: 'list', marker: 'roman', items: [
    'Summary line one — the trunk: 1651 poses the fear-contract; 1689 re-prices it as consent over held rights; the 38-year gap is the ideology\u2019s birth register.',
    'Summary line two — the classical wing: Smith\u2019s 1776 engine, Bentham\u2019s seven-dimension calculus, Mill\u2019s 1859 gate — freedom-from with the burden on the coercer.',
    'Summary line three — the social wing: Green\u2019s capacity premise, Hobhouse\u2019s 1911 charter, Rawls\u2019s 1971 veil — freedom-to with the difference principle\u2019s floor.',
    'Summary line four — the counter: Nozick\u2019s 1974 chain — acquisition, transfer, rectification — and the watchman state; three years after the summit, the same name claimed by both.',
    'Summary line five — the disposition: Burke\u2019s 1790 contract and Oakeshott\u2019s 1956 ship — four dispositions, one suspicion of blueprint reason, and the 1970s New Right fusion\u2019s standing tension.',
  ] },

  { kind: 'para', text: 'Mill\u2019s own career prices the gate\u2019s second life: the member for Westminster who moved an amendment to replace “person” for “man” in the franchise — the 1867 reform act\u2019s floor debate carried his argument for the women\u2019s suffrage line that seat C\u2019s chronology opens with. The lesson\u2019s point is not biography but wiring: the harm principle\u2019s individual — whoever holds the interests — is countable one at a time, and the franchise question follows mechanically once the unit is fixed. Liberalism\u2019s expansions — the vote\u2019s property floors, the speech protections, the equality-before-the-law register — are all the same machine applied at successive walls; the examiners\u2019 chronology of 1832, 1867, 1884 is a machine log, not a mood board.' },
  { kind: 'para', text: 'Conservatism\u2019s disposition earns one honesty note of its own: it is NOT the ideology of the status quo, whatever the shorthand says. Burke endorsed the American war\u2019s grievances even as he indicted the French experiment; the disposition permits reform — accretive, tested, inheritance-respecting reform — and forbids the blueprint. The exam trap runs the other way too: the New Right is not “conservatism” full stop but the fusion\u2019s name, and its market arrow (Hayek 1944) is a LIBERAL argument welded onto a conservative chassis. Mark the difference in any answer that names Thatcher or Reagan: the coalition is the datum, the disposition is the family, and the two must not be conflated.' },
  { kind: 'para', text: 'The walking-case method closes the lesson because it is the method the exam papers themselves run. A quota bill, a carbon tax, a school voucher, a heritage statute — each is one four-question run away from a placement, and the placement predicts the coalition that will carry it and the coalition that will fight it. Liberalism and conservatism are not costumes; they are constraint sets with dates and charters — 1689 and 1790 the founding pair, 1859 and 1911 the re-price, 1971 and 1974 the civil war — and the reader who can run the machine on the day\u2019s headline has learned the register this book exists to teach.' },
  { kind: 'para', text: 'One working caution on the census\u2019s borders, because the exam grader will. Is the welfare state socialist? No — its charter (Hobhouse 1911, Rawls 1971) keeps production private and the individual as the moral unit; it re-prices the state\u2019s job, not ownership. Is the watchman state anarchist? No — Nozick\u2019s minimal state is justified BY the entitlement chain, not against it; the anarchist rejects the chain\u2019s first link\u2019s monopoly. Is conservatism simply whatever defends the present? No — the disposition defends the INHERITED and tested, which sometimes means defending reform\u2019s own accumulations when they have become the furniture. Border discipline is cheap marks: name the family by its charter, not by its nearest policy.' },
  { kind: 'para', text: 'Finally, the lesson\u2019s own audit trail, because honesty is a house rule: every date in this lesson — 1651, 1689, 1776, 1789, 1790, 1859, 1879, 1911, 1944, 1956, 1971, 1974 — was pinned by the chapter\u2019s verify-first engine before any prose was written, and the gap arithmetic (38, 52, 68, 3) is computed, not asserted. The lifespans — Locke 1632-1704, Smith 1723-1790, Bentham 1748-1832, Mill 1806-1873, Green 1836-1882, Hobhouse 1864-1929, Rawls 1921-2002, Nozick 1938-2002, Burke 1729-1797, Oakeshott 1901-1990, Hayek 1899-1992 — are roster facts the engine holds to the year. Trust the machine\u2019s census first, and read the prose second: that order is the whole method.' },
  { kind: 'terms', items: [
{ term: 'Classical liberalism', def: 'the wing that prices freedom-from and wants the state small: Locke’s consent, Smith’s open market, Mill’s harm principle, Nozick’s watchman.' },
{ term: 'Social liberalism', def: 'the wing that prices freedom-to and wants the state enabling: Green’s capacity premise, Hobhouse’s 1911 charter, Rawls’s veil.' },
{ term: 'The harm principle', def: 'Mill’s 1859 burden-of-proof rule: the state may coerce only to prevent damage to others; the coercer carries the proof.' },
{ term: 'The felicific calculus', def: 'Bentham’s seven-dimension scoring of any law — intensity, duration, certainty, propinquity, fecundity, purity, extent — summed across the affected.' },
{ term: 'The veil of ignorance', def: 'Rawls’s 1971 device: choose the rules before knowing your seat in society, so self-interest writes honest rules.' },
{ term: 'The difference principle', def: 'the second of Rawls’s principles: inequality is tolerable only when it benefits the least advantaged seat.' },
{ term: 'The entitlement chain', def: 'Nozick’s 1974 three-link test — acquisition, transfer, rectification — which makes the end-state pattern irrelevant if the history is clean.' },
{ term: 'The New Right', def: 'the 1970s fusion of Hayek’s neoliberal wing with the paternal wing’s order-language; a conservatism at war with itself.' },
  ] },
  { kind: 'quiz', title: 'Liberalism and Conservatism — five questions', items: [
    {
      q: 'In A Theory of Justice (1971) the principle that inequalities are permitted only when they benefit the least advantaged seat is called',
      options: [
        'the harm principle',
        'the entitlement principle',
        'the veil test',
        'the difference principle',
        'the felicific calculus',
      ],
      answer: 3,
      explain: 'The difference principle is the second half of Rawls\u2019s second principle. The harm principle (0) is Mill\u2019s 1859 burden-of-proof rule; the entitlement principle (1) is Nozick\u2019s 1974 counter, which REJECTS patterned principles; the veil test (2) is the device that derives the principles, not a principle itself; the felicific calculus (4) is Bentham\u2019s seven-dimension arithmetic, a century and a half earlier.',
    },
    {
      q: 'On the harm principle, a law punishing the public expression of unpopular opinions is',
      options: [
        'warranted, because offence damages social harmony',
        'warranted, because the majority\u2019s interest is the sum of pleasures',
        'unwarranted — offence lands on the hearer\u2019s judgement, not on another person\u2019s interests, so the gate stays open',
        'warranted, because speech is never self-regarding',
        'unwarranted only if the speech is also religious',
      ],
      answer: 2,
      explain: 'The gate closes only on damage to OTHERS\u2019 interests; offended judgement is not damage, so coercion fails the 1859 test (2). Option 0 re-imports the paternal reading Mill\u2019s principle was written against; option 1 is Bentham\u2019s arithmetic, which can justify majority tyranny and is exactly what the harm principle restricts; option 3 is false — the self-regarding/other-regarding line, not speech\u2019s nature, decides; option 4 adds a religious carve-out the principle never contains.',
    },
    {
      q: 'Burke\u2019s Reflections (1790) reads society as a partnership between',
      options: [
        'the three estates of the realm',
        'the executive, the legislature and the judiciary',
        'the individual, the market and the state',
        'tradition, property and hierarchy',
        'the living, the dead and the unborn',
      ],
      answer: 4,
      explain: 'Burke\u2019s contract clause (4) is the founding conservative image: the inherited constitution carries the wisdom of the dead and the claims of the unborn, which is why no generation may rebuild by blueprint. The three estates (0) predate him; the separation of powers (1) is a constitutional-machinery answer, not his partnership; the individual-market-state triad (2) is political economy\u2019s register; tradition-property-hierarchy (3) are his four dispositions\u2019 members, not the partnership\u2019s parties.',
    },
    {
      q: 'The book that completed liberalism\u2019s social turn by re-reading freedom as power — 52 years after On Liberty — is',
      options: [
        'Hobhouse\u2019s Liberalism of 1911',
        'Green\u2019s Lectures on the Principles of Political Obligation of 1879',
        'Rawls\u2019s A Theory of Justice of 1971',
        'Smith\u2019s The Wealth of Nations of 1776',
        'Nozick\u2019s Anarchy, State, and Utopia of 1974',
      ],
      answer: 0,
      explain: 'Hobhouse\u2019s Liberalism (1911; 1911 − 1859 = 52) is the charter of the social state. Green (1) opened the capacity argument in 1879 but died in 1882 without the completed charter; Rawls (2) is the summit AFTER the turn; Smith (3) is the classical engine; Nozick (4) is the classical counter-summit — three years after Rawls, sixty-three after Hobhouse.',
    },
    {
      q: 'The New Right of the 1970s is best described as',
      options: [
        'a revival of Burkean paternalism alone',
        'a socialist program with market tools',
        'the fusion of Hayek\u2019s neoliberal market wing with the paternal wing\u2019s order-language — a conservatism at war with itself',
        'a liberal consensus that ended the ideologies\u2019 argument',
        'the welfare state\u2019s theoretical completion',
      ],
      answer: 2,
      explain: 'The fusion (2) is the census: Hayek\u2019s The Road to Serfdom (1944) supplied the market arrow, the paternal wing the order and family language, and the two halves pull against each other — the market dissolves the institutions paternalism protects. Option 0 is half the fusion; option 1 is the wrong family; option 3 is the end-of-ideology thesis, which stagflation killed; option 4 is the social wing\u2019s project, which the New Right came to roll back.',
    },
  ] },
  { kind: 'exercises', sets: [
    { level: 'L1', questions: [
      { q: 'State the harm principle in one sentence and name its year and book.', solution: [
        'Setup: the principle is Mill\u2019s burden-of-proof rule from On Liberty, 1859.',
        'State it: the only purpose for which power can be rightfully exercised over any member of a civilised community, against his will, is to prevent harm to others.',
        'Check: self-regarding conduct passes free; other-regarding damage is the state\u2019s whole jurisdiction; the coercer carries the proof.',
      ], answer: 'Mill\u2019s On Liberty, 1859: coerce only to prevent harm to others — the burden sits on the coercer.' },
      { q: 'Name conservatism\u2019s four dispositions and the one each protects.', solution: [
        'Take them in census order.',
        '(1) tradition — inherited practice as standing evidence; (2) organic society — the intermediate bodies before the state; (3) hierarchy and paternalism — the steward\u2019s duty over the ladder; (4) property — the stake in what preserves.',
        'Check: none is a theorem; each is a trained reflex the family travels by.',
      ], answer: 'Tradition, organic society, hierarchy/paternalism, property.' },
    ] },
    { level: 'L2', questions: [
      { q: 'Place Rawls\u2019s two principles in order and say what each licenses.', solution: [
        'Principle 1: each person has an equal claim to a fully adequate scheme of equal basic liberties — compatible liberties for all.',
        'Principle 2: social and economic inequalities must attach to offices open to all under fair equality of opportunity, and must be to the greatest benefit of the least advantaged — the difference principle.',
        'Order law: the first principle has lexical priority — liberties are not traded for gains.',
      ], answer: 'Equal basic liberties first (lexically prior); fair equality plus the difference principle second.' },
      { q: 'Compute the three date gaps the family tree pins: 1651→1689, 1859→1911, 1971→1974.', solution: [
        'Now, subtract each pair.',
        '1689 − 1651 = 38 years (Leviathan to the Two Treatises — the consent turn).',
        '1911 − 1859 = 52 years (On Liberty to Hobhouse — the social turn).',
        '1974 − 1971 = 3 years (Theory of Justice to Anarchy — the civil war\u2019s two summits).',
      ], figures: [{ caption: 'The liberalism civil war on one ruler: 1971 the veil wins, 1974 the chain answers, three years apart.', svg: pol3ASol2({ aria: 'Small timeline of 1971 and 1974 three years apart with the two opposing claims' }) }], answer: '38, 52 and 3 years respectively.' },
      { q: 'A city bans street preachers because their message offends passers-by. Rule on the ban under the harm principle.', solution: [
        'Ask: whose interests are damaged — the hearer\u2019s judgement or the hearer\u2019s holdings and body?',
        'Offence lands on judgement; Mill\u2019s gate closes only on damage to others\u2019 interests.',
        'Hence the burden sits on the city, and the ban fails the 1859 test — however loud the objection.',
      ], answer: 'Unwarranted: offence is not damage; the gate stays open.' },
    ] },
    { level: 'L3', questions: [
      { q: 'Derive the social-liberal state from Green\u2019s capacity premise in four moves.', solution: [
        'Start: freedom-from prices the open door — absence of placed impediments.',
        'Observe: poverty\u2019s walls (no schooling, no health, no floor) are standing, not placed by anyone.',
        'Re-read: freedom is the power to walk through the door; capacity is part of the concept.',
        'Conclude: the state that builds capacity enables freedom rather than taxing it — Hobhouse\u2019s 1911 charter follows.',
      ], answer: 'Capacity premise → enabling state: the social wing is classical logic re-priced.' },
      { q: 'A redistribution budget is defended as justice and attacked as theft. State the exact ledger each claim runs on.', solution: [
        'The defence runs Rawls\u2019s ledger: behind the veil, self-interest writes the difference principle; the budget pays the worst seat — justice as fairness.',
        'The attack runs Nozick\u2019s chain: if the holdings are clean in acquisition and transfer, taking them by majority vote violates the entitlement test — taxation on a continuum with forced labour.',
        'Check: the two ledgers price justice by end-state pattern and by history respectively — they are not talking about the same object.',
      ], answer: 'End-state (Rawls) against history-of-holdings (Nozick): the 1971/1974 clash is a category dispute.' },
      { q: 'Why does the felicific calculus make the individual countable, and what does Mill\u2019s gate restore to them?', solution: [
        'Bentham\u2019s arithmetic scores laws on seven dimensions — intensity, duration, certainty, propinquity, fecundity, purity, extent — summed across affected persons.',
        'In a sum, each person is one unit; a majority\u2019s pleasure can price a minority\u2019s liberty.',
        'Mill\u2019s gate restores a floor: in the self-regarding zone the individual is not a unit in anyone\u2019s sum at all.',
      ], figures: [{ caption: 'The felicific calculus’s seven dimensions as chips — score a bill on all seven and the sum is the plea.', svg: pol3ASol1({ aria: 'Seven dimension chips of the felicific calculus in two rows' }) }], answer: 'The sum makes persons countable; the gate gives each an uncountable zone.' },
    ] },
    { level: 'L4', questions: [
      { q: 'Reconstruct the New Right\u2019s internal contradiction and say which 1944 book supplies the market arrow.', solution: [
        'The market wing: Hayek\u2019s The Road to Serfdom, 1944 — planning\u2019s slope ends in servility; the small state is the demand.',
        'The paternal wing: order, family and the intermediate institutions — protected tissue in conservative disposition two.',
        'The contradiction: privatisation and the pure market dissolve precisely the bodies the paternal wing exists to protect — the coalition argues with itself in office.',
      ], answer: 'Hayek 1944 supplies the market arrow; the fusion\u2019s two halves are structurally opposed.' },
      { q: 'Price Oakeshott\u2019s ship metaphor against Burke\u2019s three-generation contract: what does each add to conservatism?', solution: [
        'Burke 1790: the partnership between the living, the dead and the unborn — WHY inherited institutions bind.',
        'Oakeshott 1956: politics as keeping afloat a ship already at sea — WHAT the conservative does with power: repair, not destination-building.',
        'Together: the first supplies the justification, the second the working temperament; neither supplies a programme, which is the point.',
      ], answer: 'Burke gives the why (the intergenerational contract), Oakeshott the how (the nautical temperament).' },
      { q: 'India\u2019s fundamental-rights chapter is read as classical-liberal machinery with social-liberal bolts. Justify the reading with two clauses each.', solution: [
        'The classical side: Article 19\u2019s open doors (speech, assembly, movement, trade) price freedom-from; judicial enforcement prices the limited state.',
        'The social side: the directive principles\u2019 ramps (livelihood, education, health) price freedom-to; the amendment route prices the enabling state.',
        'Hence the hybrid: consent-and-limits machinery carrying capacity-building bolts — both wings\u2019 fingerprints on one chapter.',
      ], answer: 'Article 19\u2019s doors are classical; the directive principles\u2019 ramps are social — one chapter, two families.' },
    ] },
    { level: 'L5', questions: [
      { q: 'The comparative table prices human nature as "plastic and improvable" (liberalism) against "fallible, bounded, carried by institutions" (conservatism). Show how each nature-assumption generates its state-theory.', solution: [
        'If people are improvable and rational enough for self-rule, consent suffices: the state is a limited instrument that citizens can author and audit.',
        'If people are fallible and bounded, institutions must carry them: the state is the guardian of inherited order, and designing it from first principles is the blueprint error.',
        'Check: the 1689 consent turn and the 1790 Reflections are the two assumptions\u2019 charters — read either and the other looks like naïveté.',
      ], figures: [{ caption: 'The machine on the day’s headline: four questions, four verdict chips, one placement.', svg: pol3ASol3({ aria: 'Headline box with four verdict chips classical social conservative and New Right' }) }], answer: 'Plastic nature → consent-and-limits; bounded nature → guardian-and-inheritance.' },
      { q: 'A colleague claims the harm principle and the felicific calculus are the same doctrine because both "maximise welfare". Repair the claim.', solution: [
        'The calculus is aggregative: it sums pleasures and can price a minority\u2019s liberty against a majority\u2019s gain.',
        'The harm principle is deontological in shape: it fixes a floor — the self-regarding zone — where aggregation may not reach at all.',
        'Hence they are complements in tension: Bentham\u2019s arithmetic for the social zone, Mill\u2019s gate as the boundary the arithmetic may not cross.',
      ], answer: 'Aggregation (Bentham) meets its boundary (Mill): same family, different logical shapes.' },
    ] },
    { level: 'L6', questions: [
      { q: 'Design a fifth disposition test for conservatism that is faithful to Burke but prices environmental stewardship, and defend it against the New Right\u2019s market arrow.', solution: [
        'Take Burke\u2019s contract seriously: the unborn are parties, so the standing forest, aquifer and climate are inherited property held in trust.',
        'State the test: a reform passes disposition five only if it preserves the trust\u2019s principal for the unborn, not merely its yield for the living.',
        'Defend against the arrow: Hayek\u2019s slope prices the market\u2019s knowledge as superior — but the unborn hold no market vote, so the disposition five test is exactly where the market wing\u2019s ledger cannot see; the tension is honest and constitutional, not rhetorical.',
      ], answer: 'A stewardship test: the unborn\u2019s trust binds the market where the market\u2019s ledger has no parties.' },
      { q: 'Can the veil of ignorance and the entitlement chain ever converge on a policy? Construct the narrow overlap and price what still separates them.', solution: [
        'Seek the overlap: rectification — Nozick\u2019s third link — repairs stolen or coerced holdings; Rawlsian fair equality of opportunity repairs inherited starter-gaps the young holder never chose.',
        'Construct: where a holdings-history is dirty (acquisition by force, exclusion from schooling by law), BOTH ledgers license repair — the chain calls it rectification, the veil calls it fair equality.',
        'Price the residue: clean-history unequal outcomes stay just for Nozick and stay unacceptable for Rawls when they feed the next generation\u2019s starter-gap — the difference principle reaches where the chain stops.',
        'Hence: convergence exists only on the repair of dirty histories; the clean-history distribution remains the civil war\u2019s front line.',
      ], answer: 'They converge on rectifying dirty histories; clean-history inequality stays disputed.' },
    ] },
  ],
},
]

export const lessonPol3A: Lesson = {
  id: 'pol-liberalism-conservatism',
  number: '3.1',
  title: 'Liberalism and Conservatism',
  concepts: ['classical liberalism', 'the harm principle', 'social liberalism', 'the veil of ignorance', 'the entitlement chain', 'conservatism\u2019s dispositions', 'the New Right'],
  objectives: [
    'reconstruct the liberal family tree from 1689 to 1974 with every dated node placed',
    'state the harm principle as a burden-of-proof rule and apply it to fresh cases',
    'derive the social-liberal re-read from the capacity premise and Rawls\u2019s two principles from the veil',
    'run Nozick\u2019s three-link entitlement chain against the difference principle',
    'name conservatism\u2019s four dispositions and price the New Right fusion\u2019s internal tension',
    'classify any policy headline by the four working questions',
  ],
  prerequisites: ['pol-power-and-its-faces', 'pol-freedom-negative-positive'],
  sources: ['pol-ch03-ground'],
  blocks: pol3ABlocks,
}
