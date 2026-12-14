import type { Chapter, Lesson } from '../../../types'

/**
 * Political Science — chapter 3 "Ideologies and the Political Economy"
 * (OPENED + CLOSED COMPLETE by the EXAM-GAP LANE RUN 20 fire, 2026-12-14,
 * the ALL-SUBJECTS rotation slot 6's third visit — ch.1 closed COMPLETE in
 * run 6-resume, ch.2 in RUN 15; the hss-lane collision check NEGATIVE at
 * STATE time: the sibling holds world-history, political-science is
 * third in their registry and untouched; the two registry-debris titles in
 * the old ch.3 plan leave with the shipped chapter, the HSS run-13
 * precedent).
 *
 * The four seats: 3.1 'Liberalism and Conservatism' (pol3A — 68/68,
 * the liberal family tree 1651->1974, Rawls's two principles behind the
 * veil, Nozick's three-link entitlement chain, Burke's four dispositions,
 * the New Right fusion, key [3,2,4,0,2]); 3.2 'Socialism and Its Variants'
 * (pol3B — 131/131, 7,889 words, the utopian trio, surplus value derived
 * at 8−4=4 hours and the 4/8=0.5 share, the 13-day October slip, the
 * 68-year Erfurt->Godesberg landing, Clause IV's 77-year revision, the
 * five-variant compass, key [4,0,2,1,4]); 3.3 'Feminism, Ecologism, the
 * Newer Currents' (pol3C — 77/77, the 72-year suffrage brace 1848->1920,
 * the three waves' census 3, the climate regime ladder with the 8-year
 * Kyoto lag and the 328-day Paris lag, the 17/169 SDG census, shallow vs
 * deep on Naess's 1973 split, Chipko 1973 / Reni 26 March 1974, key
 * [2,3,4,1,2]); 3.4 'The Political Economy: Capitalism, the Welfare State
 * and Globalisation' (pol3D — 103/103, Ricardo's 1817 opportunity-cost
 * grid, the welfare ladder 1936->1952 with Beveridge's five giants and
 * Bretton Woods's 44 nations, the 3-to-12-dollar quadruple, the Washington
 * Consensus's 10 instruments, the poverty census 35.6%->10.0% with the
 * 1.16-billion fall and the 3.00-dollar rebase honesty, key [1,4,0,2,0]).
 *
 * THE PIN REGISTER: docs/research/pol-ch03-wip/pin_check_pol3.py
 * (131/131 GREEN, run BEFORE any prose — the four keys probed FREE against
 * the live library census by scripts/pol3_key_probe.ts before the pin).
 * Engine law held: all four engines green before assembly (A 68/68; B
 * 131/131; C 77/77; D 103/103). The assembler keeps each seat's prefixed
 * helpers (pol3A..pol3D) and its own palette consts (c3A..c3D); the shipped
 * lesson objects are byte-pass-through from the parts. The official ground:
 * the GATT/WTO and Bretton Woods records, the Beveridge Report text, the
 * World Bank poverty census and its 2026 $3.00 rebase note, the UNFCCC
 * status pages for Kyoto and Paris, the WTO membership page (166), the
 * suffrage chronology (NZ 1893, the 19th Amendment), the ClimateWatch/
 * UNFCCC SDG adoption records, and the LPG-1991 devaluation record
 * (SOURCE_LOG run-20 block).
 */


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

const pol3ARect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8, rad = 0): string =>
  `<rect x="${r3A(x)}" y="${r3A(y)}" width="${r3A(w)}" height="${r3A(h)}"${rad ? ` rx="${r3A(rad)}"` : ''} fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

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
  p.push(pol3ALine(465, spine - 16, 465, 110, c3A.mid, 2.2))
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
  p.push(pol3ALine(350, 70, 350, 270, c3A.ink, 3))
  p.push(`<rect x="336" y="70" width="14" height="10" fill="${c3A.red}" stroke="${c3A.ink}" stroke-width="1.8"/>`)
  p.push(pol3ATxt(350, 285, 'the gate: only damage to others opens it — the state\u2019s sole warrant', 11, c3A.red, 'middle', '700'))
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
    p.push(pol3ATxt(q[0], q[1] + 24, q[2].slice(4), 10.5, c3A.ink, 'middle'))
    p.push(pol3ATxt(q[0], q[1] + 38, q[3], 10.5, c3A.mid, 'middle'))
  })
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
  { kind: 'example', title: 'Classify a school-voucher bill — state money follows the child into a school the family picks', steps: [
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


/* ------------------------------------------------------------------ */
/* seat B palette — the DLD slate 11-hex set ONLY (ch.2 census law)    */
/* ------------------------------------------------------------------ */
const c3B = {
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
const f3B = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r3B = (v: number): number => Math.round(v * 10) / 10

const pol3BTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c3B.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r3B(x)}" y="${r3B(y)}" font-family="${f3B}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const pol3BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c3B.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r3B(x1)}" y1="${r3B(y1)}" x2="${r3B(x2)}" y2="${r3B(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const pol3BDot = (x: number, y: number, color = c3B.ink, r = 4): string =>
  `<circle cx="${r3B(x)}" cy="${r3B(y)}" r="${r}" fill="${color}"/>`

const pol3BRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r3B(x)}" y="${r3B(y)}" width="${r3B(w)}" height="${r3B(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol3BRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r3B(x)}" y="${r3B(y)}" width="${r3B(w)}" height="${r3B(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol3BBar = pol3BRect

const pol3BArrow = (x1: number, y1: number, x2: number, y2: number, color = c3B.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return pol3BLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r3B(x2)},${r3B(y2)} ${r3B(bx + px * 4.5)},${r3B(by + py * 4.5)} ${r3B(bx - px * 4.5)},${r3B(by - py * 4.5)}" fill="${color}"/>`
}

const pol3BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* F1 — the socialist timeline: one trunk, two forks, two heirs */
const pol3BFig1 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol3BRrect(6, 6, 688, 418, 12, c3B.paper, c3B.green, 1.6))
  p.push(pol3BTxt(350, 30, 'the socialist timeline: one trunk, two forks, two heirs', 13.5, c3B.tealInk, 'middle', '700'))
  p.push(pol3BTxt(350, 48, '1813 to 1995 — the blueprint years, the engine, the fork, and the two heirs\u2019 landing points', 9.5, c3B.mid, 'middle'))
  p.push(pol3BLine(70, 170, 635, 170, c3B.ink, 2.6))
  const nodes: Array<[number, number, string, string]> = [
    [70, 1813, c3B.teal, c3B.ink],
    [125, 1821, c3B.teal, c3B.ink],
    [180, 1848, c3B.teal, c3B.ink],
    [238, 1867, c3B.teal, c3B.ink],
    [295, 1875, c3B.teal, c3B.ink],
    [352, 1884, c3B.teal, c3B.ink],
    [409, 1889, c3B.teal, c3B.ink],
    [466, 1899, c3B.amber, c3B.amber],
    [523, 1917, c3B.red, c3B.red],
    [580, 1959, c3B.amber, c3B.amber],
    [635, 1995, c3B.amber, c3B.amber],
  ]
  nodes.forEach((n) => {
    p.push(`<circle cx="${n[0]}" cy="170" r="13" fill="${c3B.paper}" stroke="${n[2]}" stroke-width="2.2"/>`)
    p.push(pol3BTxt(n[0], 173.5, String(n[1]), 10.5, n[3], 'middle', '700'))
  })
  const labels: Array<[number, number, string, string]> = [
    [70, 122, 'A New View', c3B.ink],
    [70, 136, 'of Society', c3B.ink],
    [125, 212, 'the Industrial', c3B.ink],
    [125, 226, 'System', c3B.ink],
    [180, 122, 'the Manifesto', c3B.ink],
    [238, 212, 'Capital, vol. I', c3B.ink],
    [295, 122, 'the Gotha', c3B.ink],
    [295, 136, 'Programme', c3B.ink],
    [352, 212, 'the Fabian', c3B.ink],
    [352, 226, 'Society', c3B.ink],
    [409, 122, 'the Second', c3B.ink],
    [409, 136, 'International', c3B.ink],
    [466, 92, 'Evolutionary', c3B.amber],
    [466, 106, 'Socialism', c3B.amber],
    [523, 122, 'the October', c3B.red],
    [523, 136, 'Revolution', c3B.red],
    [580, 92, 'Bad Godesberg', c3B.amber],
    [635, 212, 'Clause IV', c3B.ink],
    [635, 226, 'revised', c3B.ink],
  ]
  labels.forEach((lb) => {
    p.push(pol3BTxt(lb[0], lb[1], lb[2], 9.5, lb[3], 'middle'))
  })
  p.push(pol3BArrow(466, 184, 330, 294, c3B.amber, 2.4))
  p.push(pol3BArrow(523, 184, 560, 294, c3B.red, 2.4))
  p.push(pol3BTxt(400, 272, 'the revisionist fork', 9.5, c3B.amber, 'middle', '700'))
  p.push(pol3BTxt(520, 272, 'the vanguard fork', 9.5, c3B.red, 'middle', '700'))
  p.push(pol3BRrect(240, 298, 180, 40, 8, c3B.panel, c3B.amber, 1.8))
  p.push(pol3BTxt(330, 314, 'social democracy', 10, c3B.ink, 'middle', '700'))
  p.push(pol3BTxt(330, 330, 'the electoral road', 9, c3B.mid, 'middle'))
  p.push(pol3BRrect(470, 298, 180, 40, 8, c3B.panel, c3B.red, 1.8))
  p.push(pol3BTxt(560, 314, 'communism', 10, c3B.ink, 'middle', '700'))
  p.push(pol3BTxt(560, 330, 'the vanguard road', 9, c3B.mid, 'middle'))
  p.push(pol3BRect(36, 352, 628, 64, c3B.panel, c3B.sep, 1.8))
  p.push(pol3BTxt(350, 370, '1848 → 1867: 19 years from the trumpet to the engine — 1899: 51 years to the revisionist fork', 10, c3B.ink, 'middle', '700'))
  p.push(pol3BTxt(350, 388, '1891 → 1959: 68 years from Erfurt to Bad Godesberg — 1918 → 1995: 77 years of Clause IV', 10, c3B.tealInk, 'middle'))
  p.push(pol3BTxt(350, 406, '1848 → 2026: 178 years; 1867 → 2026: 159 years — the pinned arithmetic of this lesson', 10, c3B.amber, 'middle'))
  return pol3BSvg(700, 430, aria, p.join(''))
}

/* F2 — the surplus-value machine */
const pol3BFig2 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol3BRrect(6, 6, 688, 388, 12, c3B.paper, c3B.green, 1.6))
  p.push(pol3BTxt(350, 30, 'the surplus-value machine: where profit comes from', 13.5, c3B.tealInk, 'middle', '700'))
  p.push(pol3BTxt(350, 48, 'one working day, eight hours — the wage pays for four of them', 9.5, c3B.mid, 'middle'))
  p.push(pol3BTxt(450, 76, 'the working day: 8 hours', 10.5, c3B.ink, 'middle', '700'))
  p.push(pol3BRrect(24, 88, 160, 64, 8, c3B.panel, c3B.sep, 1.8))
  p.push(pol3BTxt(104, 110, 'labour-power', 10.5, c3B.ink, 'middle', '700'))
  p.push(pol3BTxt(104, 126, 'the one commodity whose', 8.5, c3B.mid, 'middle'))
  p.push(pol3BTxt(104, 140, 'use creates new value', 8.5, c3B.mid, 'middle'))
  p.push(pol3BArrow(188, 120, 238, 120, c3B.teal, 2.4))
  p.push(pol3BRect(240, 88, 210, 64, c3B.panel, c3B.teal, 2.2))
  p.push(pol3BRect(450, 88, 210, 64, c3B.panel, c3B.red, 2.2))
  p.push(pol3BLine(460, 148, 515, 92, c3B.red, 1.4))
  p.push(pol3BLine(530, 148, 585, 92, c3B.red, 1.4))
  p.push(pol3BLine(600, 148, 655, 92, c3B.red, 1.4))
  p.push(pol3BTxt(345, 110, '4 hours: necessary labour', 10.5, c3B.ink, 'middle', '700'))
  p.push(pol3BTxt(345, 126, 'the wage buys this part', 9, c3B.mid, 'middle'))
  p.push(pol3BTxt(345, 140, 'pays the worker\u2019s keep', 9, c3B.mid, 'middle'))
  p.push(pol3BTxt(555, 110, '4 hours: surplus labour', 10.5, c3B.ink, 'middle', '700'))
  p.push(pol3BTxt(555, 126, 'unpaid — the worker works', 9, c3B.mid, 'middle'))
  p.push(pol3BTxt(555, 140, 'beyond the wage\u2019s worth', 9, c3B.mid, 'middle'))
  p.push(pol3BArrow(300, 156, 240, 192, c3B.teal, 2.2))
  p.push(pol3BArrow(530, 156, 470, 192, c3B.red, 2.2))
  p.push(pol3BRrect(120, 196, 220, 64, 8, c3B.paper, c3B.teal, 2.2))
  p.push(pol3BTxt(230, 216, 'the wage', 10.5, c3B.tealInk, 'middle', '700'))
  p.push(pol3BTxt(230, 232, 'the value of labour-power:', 9, c3B.mid, 'middle'))
  p.push(pol3BTxt(230, 246, 'what 4 hours of product sells for', 9, c3B.mid, 'middle'))
  p.push(pol3BRrect(360, 196, 220, 64, 8, c3B.paper, c3B.red, 2.2))
  p.push(pol3BTxt(470, 216, 'the surplus', 10.5, c3B.ink, 'middle', '700'))
  p.push(pol3BTxt(470, 232, 'the value the 8 hours add', 9, c3B.mid, 'middle'))
  p.push(pol3BTxt(470, 246, 'beyond the wage — free labour-time', 9, c3B.mid, 'middle'))
  p.push(pol3BTxt(350, 290, 'the unpaid share of the day: 4/8 = 0.5 — half the working day goes unpaid', 12, c3B.ink, 'middle', '700'))
  p.push(pol3BTxt(350, 308, '8 − 4 = 4 surplus hours; 4/8 = 50% of the day', 10.5, c3B.amber, 'middle', '700'))
  p.push(pol3BRect(36, 326, 628, 52, c3B.panel, c3B.sep, 1.8))
  p.push(pol3BTxt(350, 344, 'Capital, vol. I (1867): the wage can be a fair day\u2019s pay and the day still yield surplus —', 10, c3B.ink, 'middle', '700'))
  p.push(pol3BTxt(350, 360, 'exploitation here is a bookkeeping fact, not a slander: the arithmetic is the argument', 10, c3B.tealInk, 'middle'))
  return pol3BSvg(700, 400, aria, p.join(''))
}

/* F3 — the base and the superstructure */
const pol3BFig3 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol3BRrect(6, 6, 688, 408, 12, c3B.paper, c3B.green, 1.6))
  p.push(pol3BTxt(350, 30, 'the base and the superstructure', 13.5, c3B.tealInk, 'middle', '700'))
  p.push(pol3BTxt(350, 48, 'the economic base carries the superstructure — determination rises, feedback descends', 9.5, c3B.mid, 'middle'))
  p.push(pol3BTxt(350, 66, 'the superstructure: law, state, ideology', 10, c3B.ink, 'middle', '700'))
  p.push(pol3BRrect(60, 78, 190, 84, 8, c3B.panel, c3B.sep, 1.8))
  p.push(pol3BTxt(155, 98, 'the legal form', 10, c3B.ink, 'middle', '700'))
  p.push(pol3BTxt(155, 114, 'property law, contract', 8.5, c3B.mid, 'middle'))
  p.push(pol3BTxt(155, 128, 'the rules ownership runs on', 8.5, c3B.mid, 'middle'))
  p.push(pol3BRrect(255, 78, 190, 84, 8, c3B.panel, c3B.sep, 1.8))
  p.push(pol3BTxt(350, 98, 'the political form', 10, c3B.ink, 'middle', '700'))
  p.push(pol3BTxt(350, 114, 'the state, the parties', 8.5, c3B.mid, 'middle'))
  p.push(pol3BTxt(350, 128, 'the apparatus of class rule', 8.5, c3B.mid, 'middle'))
  p.push(pol3BRrect(450, 78, 190, 84, 8, c3B.panel, c3B.sep, 1.8))
  p.push(pol3BTxt(545, 98, 'the ideological forms', 10, c3B.ink, 'middle', '700'))
  p.push(pol3BTxt(545, 114, 'religion, school, press', 8.5, c3B.mid, 'middle'))
  p.push(pol3BTxt(545, 128, 'the ruling ideas of the age', 8.5, c3B.mid, 'middle'))
  p.push(pol3BArrow(320, 222, 320, 172, c3B.ink, 2.6))
  p.push(pol3BTxt(308, 196, 'determination in the last instance', 9.5, c3B.ink, 'end', '700'))
  p.push(pol3BArrow(410, 172, 410, 222, c3B.mid, 2.6, '5 4'))
  p.push(pol3BTxt(422, 196, 'feedback: legitimacy, law, ideology', 9.5, c3B.mid, 'start', '600'))
  p.push(pol3BRrect(60, 232, 580, 100, 10, c3B.panel, c3B.ink, 2.2))
  p.push(pol3BTxt(350, 250, 'the economic base', 10, c3B.ink, 'middle', '700'))
  p.push(pol3BRrect(80, 258, 260, 56, 8, c3B.paper, c3B.teal, 2))
  p.push(pol3BTxt(210, 276, 'the productive forces', 10, c3B.ink, 'middle', '700'))
  p.push(pol3BTxt(210, 292, 'tools, technique, labour-power', 8.5, c3B.mid, 'middle'))
  p.push(pol3BTxt(210, 304, 'what a society can make', 8.5, c3B.mid, 'middle'))
  p.push(pol3BRrect(360, 258, 260, 56, 8, c3B.paper, c3B.amber, 2))
  p.push(pol3BTxt(490, 276, 'the relations of production', 10, c3B.ink, 'middle', '700'))
  p.push(pol3BTxt(490, 292, 'who owns, who works, who commands', 8.5, c3B.mid, 'middle'))
  p.push(pol3BTxt(490, 304, 'the property line the law enforces', 8.5, c3B.mid, 'middle'))
  p.push(pol3BRect(36, 344, 628, 60, c3B.panel, c3B.sep, 1.8))
  p.push(pol3BTxt(350, 362, 'the stage ladder of historical materialism', 10, c3B.ink, 'middle', '700'))
  p.push(pol3BTxt(350, 378, 'primitive communal → ancient → feudal → capitalist → the socialist prospect', 10, c3B.tealInk, 'middle'))
  p.push(pol3BTxt(350, 394, 'each stage breaks when the relations become fetters on the forces', 9.5, c3B.mid, 'middle'))
  return pol3BSvg(700, 420, aria, p.join(''))
}

/* F4 — the variants compass */
const pol3BFig4 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol3BRrect(6, 6, 688, 388, 12, c3B.paper, c3B.green, 1.6))
  p.push(pol3BTxt(350, 30, 'the variants compass: ownership against route', 13.5, c3B.tealInk, 'middle', '700'))
  p.push(pol3BTxt(350, 46, 'two axes sort the family — the fifth variant steps off both', 9.5, c3B.mid, 'middle'))
  p.push(pol3BLine(350, 66, 350, 296, c3B.ink, 2.6))
  p.push(pol3BLine(90, 210, 610, 210, c3B.ink, 2.6))
  p.push(pol3BTxt(350, 62, 'social ownership', 9.5, c3B.ink, 'middle', '700'))
  p.push(pol3BTxt(350, 312, 'private / mixed ownership', 9.5, c3B.ink, 'middle', '700'))
  p.push(pol3BTxt(86, 226, 'electoral', 9.5, c3B.ink, 'start', '700'))
  p.push(pol3BTxt(614, 226, 'revolutionary', 9.5, c3B.ink, 'end', '700'))
  const chips: Array<[number, number, string, string]> = [
    [150, 84, 'utopian socialism', c3B.teal],
    [555, 84, 'Leninism (vanguard)', c3B.red],
    [215, 130, 'social democracy', c3B.teal],
    [490, 130, 'Marxian communism', c3B.amber],
  ]
  chips.forEach((ch) => {
    const w = Math.round(ch[2].length * 6.0 + 22)
    p.push(pol3BRrect(ch[0] - w / 2, ch[1] - 13, w, 26, 13, c3B.paper, ch[3], 1.8))
    p.push(pol3BTxt(ch[0], ch[1] + 3.5, ch[2], 9.5, c3B.ink, 'middle', '700'))
  })
  p.push(`<rect x="411" y="197" width="118" height="26" rx="13" fill="${c3B.paper}" stroke="${c3B.amber}" stroke-width="1.8" stroke-dasharray="6 4"/>`)
  p.push(pol3BTxt(470, 213.5, 'market socialism', 9.5, c3B.ink, 'middle', '700'))
  p.push(pol3BTxt(382, 244, 'cooperative ownership through markets — off both axes', 9, c3B.mid, 'start'))
  p.push(pol3BRect(36, 324, 628, 58, c3B.panel, c3B.sep, 1.8))
  p.push(pol3BTxt(350, 342, 'read the compass: the whole family shares social ownership; the argument is the route', 10, c3B.ink, 'middle', '700'))
  p.push(pol3BTxt(350, 358, 'utopian — exhortation; Marxian — rupture; social democracy — the ballot; Leninism — the vanguard', 10, c3B.tealInk, 'middle'))
  p.push(pol3BTxt(350, 374, 'market socialism splits the question: ownership social, allocation market, route undecided', 9.5, c3B.mid, 'middle'))
  return pol3BSvg(700, 400, aria, p.join(''))
}

/* S1 — the Manifesto to Capital 19-year gap ruler */
const pol3BSol1 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol3BRrect(6, 6, 368, 138, 10, c3B.paper, c3B.teal, 1.6))
  p.push(pol3BTxt(190, 26, 'the trumpet and the engine: 19 years apart', 11.5, c3B.tealInk, 'middle', '700'))
  p.push(pol3BLine(60, 80, 320, 80, c3B.ink, 2.4))
  p.push(`<circle cx="120" cy="80" r="13" fill="${c3B.paper}" stroke="${c3B.teal}" stroke-width="2.2"/>`)
  p.push(pol3BTxt(120, 83.5, '1848', 10.5, c3B.ink, 'middle', '700'))
  p.push(`<circle cx="260" cy="80" r="13" fill="${c3B.paper}" stroke="${c3B.red}" stroke-width="2.2"/>`)
  p.push(pol3BTxt(260, 83.5, '1867', 10.5, c3B.ink, 'middle', '700'))
  p.push(pol3BTxt(120, 56, 'the Manifesto', 9.5, c3B.ink, 'middle'))
  p.push(pol3BTxt(260, 56, 'Capital, vol. I', 9.5, c3B.ink, 'middle'))
  p.push(pol3BTxt(195, 83.5, '19 years', 9.5, c3B.amber, 'middle', '700'))
  p.push(pol3BTxt(120, 102, 'February 1848', 8.5, c3B.mid, 'middle'))
  p.push(pol3BTxt(260, 102, 'the machinery of value', 8.5, c3B.mid, 'middle'))
  p.push(pol3BTxt(190, 124, '1867 − 1848 = 19 years', 10.5, c3B.amber, 'middle', '700'))
  return pol3BSvg(380, 150, aria, p.join(''))
}

/* S2 — the 10-hour day recomputed at the same 4-hour wage */
const pol3BSol2 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol3BRrect(6, 6, 368, 138, 10, c3B.paper, c3B.teal, 1.6))
  p.push(pol3BTxt(190, 26, 'the same wage, a longer day: the rate moves', 11.5, c3B.tealInk, 'middle', '700'))
  p.push(pol3BTxt(190, 50, 'the working day: 10 hours — the wage still buys 4', 10, c3B.ink, 'middle', '700'))
  p.push(pol3BRect(40, 60, 120, 32, c3B.panel, c3B.teal, 2))
  p.push(pol3BRect(160, 60, 180, 32, c3B.panel, c3B.red, 2))
  p.push(pol3BLine(175, 92, 215, 60, c3B.red, 1.3))
  p.push(pol3BLine(245, 92, 285, 60, c3B.red, 1.3))
  p.push(pol3BTxt(100, 80, '4 paid', 9.5, c3B.ink, 'middle', '700'))
  p.push(pol3BTxt(250, 80, '6 surplus', 9.5, c3B.ink, 'middle', '700'))
  p.push(pol3BTxt(100, 104, 'wage: 4 hours of product', 8.5, c3B.mid, 'middle'))
  p.push(pol3BTxt(250, 104, 'surplus: 6 hours unpaid', 8.5, c3B.mid, 'middle'))
  p.push(pol3BTxt(190, 124, '10 − 4 = 6; 6/10 = 60% — the rate rose from 50%', 10.5, c3B.amber, 'middle', '700'))
  return pol3BSvg(380, 150, aria, p.join(''))
}

/* S3 — Clause IV 1918 to 1995 on a 77-year line */
const pol3BSol3 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol3BRrect(6, 6, 368, 138, 10, c3B.paper, c3B.teal, 1.6))
  p.push(pol3BTxt(190, 26, 'Clause IV: one sentence, two texts, 77 years', 11.5, c3B.tealInk, 'middle', '700'))
  p.push(pol3BLine(50, 80, 330, 80, c3B.ink, 2.4))
  p.push(`<circle cx="110" cy="80" r="13" fill="${c3B.paper}" stroke="${c3B.teal}" stroke-width="2.2"/>`)
  p.push(pol3BTxt(110, 83.5, '1918', 10.5, c3B.ink, 'middle', '700'))
  p.push(`<circle cx="280" cy="80" r="13" fill="${c3B.paper}" stroke="${c3B.amber}" stroke-width="2.2"/>`)
  p.push(pol3BTxt(280, 83.5, '1995', 10.5, c3B.amber, 'middle', '700'))
  p.push(pol3BTxt(110, 56, 'Clause IV written', 9.5, c3B.ink, 'middle'))
  p.push(pol3BTxt(280, 56, 'Clause IV revised', 9.5, c3B.ink, 'middle'))
  p.push(pol3BTxt(195, 83.5, '77 years', 9.5, c3B.amber, 'middle', '700'))
  p.push(pol3BTxt(110, 102, 'public ownership, 1918 text', 8.5, c3B.mid, 'middle'))
  p.push(pol3BTxt(280, 102, 'the market economy, 1995 text', 8.5, c3B.mid, 'middle'))
  p.push(pol3BTxt(190, 124, '1995 − 1918 = 77 years between the two texts', 10.5, c3B.amber, 'middle', '700'))
  return pol3BSvg(380, 150, aria, p.join(''))
}

/* ------------------------------------------------------------------ */
/* staged block assembly (seat law: written and saved in stages)       */
/* ------------------------------------------------------------------ */
const pol3BBlocks: Lesson['blocks'] = [
  { kind: 'para', text: 'Socialism is said to be the ideology of social ownership and substantive equality: the position that the decisive instruments of production — the land, the mills, the railways, in our own decade the platforms and data centres — should be owned and governed by the community that works them, and that a distributive order letting a minority own the means of every other person\u2019s livelihood is a form of domination no formal liberty can excuse. Where liberalism begins from the individual and asks the state to keep out of the way, socialism begins from the class relation and asks who owns the machinery the individual must enter in order to live. That single re-ordering of the primary question — from interference to ownership — generates every variant this lesson follows: the blueprints of the utopians, the engine of Marx, the ballot road of social democracy, the vanguard road of Leninism, and the cooperative markets of the fifth variant.' },
  { kind: 'para', text: 'The lineage has three hinge dates, and the lesson walks them all. In 1813 Robert Owen published A New View of Society and the blueprint decade opens; in February 1848 the Communist Manifesto gave the family its trumpet; in 1917 the vanguard gave it a state. Against liberalism\u2019s freedom-from — the open door whose economics chapter 3.1 priced — socialism presses the freedom-requires-means argument: a door is only freedom to the person with the legs, the schooling and the standing to walk through it, and the person without property has none of the three. Chapter 2\u2019s two readings of freedom (pol-freedom-negative-positive) reach a different verdict here than Hobhouse\u2019s: where the social liberal builds ramps and leaves ownership private, the socialist answers that ramps are never enough while the ground itself is owned. Hold that difference — it is the whole distance between the social wing of liberalism and this family.' },
  { kind: 'callout', tone: 'definition', title: 'Socialism — the working definition', text: 'An ideology is said to be socialist if it holds (i) that the productive property of a society — not its consumer goods — is the decisive political question; (ii) that social ownership of that property, by the community, the state or the cooperatives that work it, is the remedy for class domination; (iii) that equality is a substantive condition rather than a formal one, so equal rights before the law mean little where the means of life are privately held; and (iv) that the route to social ownership — exhortation, ballot or rupture — is each variant\u2019s defining choice. Every family member keeps (i)-(iii); the variants part company on (iv).' },
  { kind: 'para', text: 'The chronology is best carried as one picture before any detail. The blueprint years (1813, 1821, 1848) run along the left of the spine to the engine (1867) and the programme (1875); the organising decades (1884, 1889) follow; and then the fork — the revisionist arrow at 1899 and the vanguard arrow at 1917 — splits the trunk into the two heirs, social democracy and communism, whose landing points at 1959 and 1995 the middle sections price. Every date on that spine is pinned and every gap computed: 1848 to 1867 is 19 years, 1884 to 1889 is 5, 1891 to 1959 is 68, 1918 to 1995 is 77. Read the picture once now and the sections become labels on what you already hold.' },
  { kind: 'figure', caption: 'The socialist timeline on one spine: the blueprint years to the 1848 trumpet, the 1867 engine, the 1875 programme, the organising decades, and the two forks — the 1899 revisionist arrow and the 1917 vanguard arrow — landing as social democracy and communism.', svg: pol3BFig1({ aria: 'Socialist timeline 1813 to 1995 with fork arrows at 1899 revisionism and 1917 vanguardism landing at social democracy and communism chips' }) },
  { kind: 'heading', text: 'The Utopian Trio: the Blueprint Decades' },
  { kind: 'para', text: 'Henri de Saint-Simon (1760-1825) — courtier\u2019s son, soldier, ruined speculator, and in his last years the first theorist of the industrial age — drew the family\u2019s founding inference: the French Revolution had abolished feudal rule only to leave society governed by those who contributed nothing to production, so the future belonged to the producers, the industrialists, the engineers and the scientists, organised rationally for the improvement of everyone\u2019s condition. His charter, the Industrial System of 1821, proposed that the administration of things should replace the government of persons: politics becomes a planning problem, credit and public works the instruments, poverty the anomaly to be engineered away. Charles Fourier (1772-1837) approached from the opposite pole — not planning but desire. His Theory of the Four Movements of 1808 read human passions as a divine social code which, correctly arranged, would make labour attractive; the arrangement was the phalanstery, a self-contained cooperative community of some sixteen hundred people where cultivation, craft and cuisine rotate so that no one does one thing all day. Neither man built a party; both built plans and waited for patrons.' },
  { kind: 'para', text: 'Robert Owen (1771-1858) was the trio\u2019s practitioner, and the only one who owned the machinery he criticised. A New View of Society of 1813 argued that character is made by circumstances, so make the circumstances: at New Lanark, the Scottish mill village he managed and part-owned, he built decent housing, schooling for the children, the ten-hour day when fourteen was the norm, a company store at fair prices — and showed profits that did not fall. New Lanark worked; New Harmony, the full cooperative village he attempted in America from 1825, did not, and the failure taught the family its first hard lesson: a model community inside a market society either spreads or starves. Marx\u2019s later verdict on all three — utopian — is a technical charge, not a sneer: the trio diagnosed the evil and drew the destination, but located no engine inside the system itself, no class whose interest drives the change and no mechanism that makes it happen; they asked the rich and the rulers to be reasonable. The engine is the next section\u2019s subject.' },
  { kind: 'callout', tone: 'historical', title: 'The trio\u2019s afterlife', text: 'The blueprints outlived their patrons. Saint-Simon\u2019s secretaries built the first socialist school in Europe and measured their decade in railway and canal schemes; Fourier\u2019s phalansteries were attempted in dozens across Europe and America, most expiring within a few years of their founders\u2019 enthusiasm; Owen\u2019s union-building of 1834 and the cooperative shops raised in his tradition — the Rochdale Pioneers of 1844 are the standard date — fed British labourism directly. Utopianism failed as a mechanism and survived as a vocabulary: every later variant still argues in its nouns — association, planning, the attractive life.' },
  { kind: 'terms', items: [
    { term: 'Utopian socialism', def: 'the pre-1848 wing — Saint-Simon, Fourier, Owen: diagnosis plus blueprint, change by exhortation and example, no mechanism; a census of three names.' },
    { term: 'The phalanstery', def: 'Fourier\u2019s cooperative dwelling of some sixteen hundred people, designed so passion and labour rotate and work stays attractive.' },
    { term: 'New Lanark', def: 'Owen\u2019s demonstration mill village: reformed circumstances, reformed character, and profits that did not fall — the 1813 argument built in brick.' },
    { term: 'The Industrial System', def: 'Saint-Simon\u2019s 1821 charter: the administration of things replacing the government of persons — politics as engineering.' },
    { term: 'The blueprint without the engine', def: 'Marx\u2019s technical charge against the trio: a destination drawn and a mechanism missing — no class interest, no process, only appeals to reason.' },
  ] },
  { kind: 'heading', text: 'Marx\u2019s Machinery: the Engine and the Formula' },
  { kind: 'para', text: 'The engine arrives in February 1848 — 178 years before the year this page is dated — in a pamphlet written at speed by Karl Marx (1818-1883) and Friedrich Engels (1820-1895) for the Communist League: the Communist Manifesto. Its opening makes class struggle the motor of all recorded history — \u201CThe history of all hitherto existing society is the history of class struggles\u201D — and its portrait of the bourgeoisie describes, with something like admiration, a class that cannot exist without constantly revolutionising the instruments of production. A decade earlier the family\u2019s first print quarrel had set its register: Pierre-Joseph Proudhon (1809-1865), whose What Is Property? of 1840 answered \u201CProperty is theft!\u201D and who first claimed the word anarchist, proposed mutual credit and small holding as the remedy; Marx\u2019s reply, the Poverty of Philosophy of 1847, insisted that property is a relation, not a pile, and that relations are changed by power, not by banks. 1848 put the family in the streets; the next twenty years put it in the library.' },
  { kind: 'para', text: 'The machinery under the trumpet is historical materialism, and its load-bearing picture is the base and the superstructure. The base is economic — the productive forces (tools, technique, labour-power) plus the relations of production (who owns, who works, who commands); the superstructure is everything built on it — law, the state, religion, school, press — and in the last instance it is the base that determines what the superstructure can stably be. Engels spent his last decades correcting the mechanical reading: determination operates in the last instance, and the superstructure reacts back, with its own inertia and its own history. The stage ladder rides on that base: primitive communal, ancient slave, feudal, capitalist — each stage breaks when the relations of production become fetters on the forces, which is why capitalism, on Marx\u2019s ledger, is itself transitional: the engine that created the world market has also created, in the proletariat, the class whose interest lies in taking the engine over.' },
  { kind: 'figure', caption: 'The base and the superstructure: productive forces plus relations of production carrying the legal, political and ideological forms — determination rising from the base, feedback descending from above — with the stage ladder of historical materialism underneath.', svg: pol3BFig3({ aria: 'Base and superstructure diagram with determination arrow rising from the economic base to the legal political ideological forms and feedback arrow descending' }) },
  { kind: 'para', text: 'Twenty years later the library produced the engine\u2019s full blueprint. Das Kapital, volume one, 1867 — 19 years after the Manifesto and 159 years before the year this page is dated — opens from the labour theory of value: commodities exchange according to the socially necessary labour-time embodied in them, and among the commodities stands one with the odd property of creating more value than it costs. That commodity is labour-power, the worker\u2019s capacity to work, bought by the day and used by the hour; the wage is the price of reproducing the worker, the day is the time the buyer owns, and the difference between what the day produces and what the worker costs is the whole mechanism. Where Ricardo priced and Smith praised, Marx bookkeeps — and the bookkeeping converts a moral complaint into a measurable one.' },
  { kind: 'callout', tone: 'definition', title: 'Surplus value — the formal definition', text: 'The surplus value of a working day is said to be the difference between the new value the worker\u2019s labour-power creates during that day and the value of the labour-power itself — the wage that reproduces the worker. If the day is 8 hours and the wage covers the product of 4, the surplus is the remaining 4 hours: read as a share of the day, 4/8 = 0.5 — half the working day is unpaid labour-time — and Marx\u2019s rate of surplus value, surplus over paid, is 4/4 = 100%, the ratio his shorthand calls the rate of exploitation. Profit, rent and interest are the forms the surplus takes once it leaves the workshop; the workshop is where it is made.' },
  { kind: 'derivation', title: 'Deriving surplus value in four moves', statement: 'From the pinned day — 8 hours worked, 4 paid — the machine derives the surplus, its share and its rate.', steps: [
    { label: 'Start', explanation: 'Start: by the labour theory of value, commodities exchange according to the socially necessary labour-time embodied in them — and labour-power is itself a commodity.' },
    { label: 'Observe', explanation: 'Observe: the value of labour-power is the labour-time needed to reproduce the worker — food, shelter, skill — call it 4 hours of product a day; the wage pays for exactly that.' },
    { label: 'Re-read', explanation: 'Re-read: the buyer of labour-power purchases the whole day — 8 hours — and every hour the worker runs creates new value, whether the wage covers it or not.' },
    { label: 'Conclude', explanation: 'Conclude: the gap is the surplus — 8 − 4 = 4 unpaid hours — a 4/8 = 0.5 share of the day (50%); Marx\u2019s rate of surplus value, surplus over paid, is 4/4 = 100%, and unpaid labour-time has been made measurable.' },
  ], result: 'Surplus value is the value created minus the value of labour-power; on the pinned numbers 8 − 4 = 4 hours — a 4/8 = 0.5 share of the day, a 4/4 = 100% rate of surplus value — the bookkeeping fact the whole family stands on.' },
  { kind: 'example', title: 'One worker, one day, two levers', steps: [
    'Take the pinned numbers: the working day is 8 hours and the wage covers the product of 4; nothing else about the worker, the mill or the market changes.',
    'Compute the surplus hours: 8 − 4 = 4 — the unpaid portion of the day.',
    'Price it two ways: as a share of the day, 4/8 = 0.5 — half the day unpaid, 50%; as Marx\u2019s rate of surplus value, surplus over paid, 4/4 = 100% — the measure of exploitation.',
    'Now pull the first lever, absolute surplus value: hold the wage at 4 and stretch the day to 10 — the surplus is 6, the unpaid share 6/10 = 60% and the rate 6/4 = 150%. This is what the fourteen-hour day was, and why the factory acts fought it hour by hour.',
    'Then the second lever, relative surplus value: hold the day at 8 and cheapen subsistence until the wage covers only 3 — the surplus is 5, the unpaid share 5/8 = 62.5% and the rate 5/3, about 167%. This is what productivity gains do when they reach the wage-basket.',
    'Hence the two levers price the century: lengthen the day or cheapen the basket — and the history of trade unions, factory acts and real wages is the record of those levers being pulled and pushed back.',
  ] },
  { kind: 'figure', caption: 'The surplus-value machine: labour-power enters, the 8-hour day splits into 4 paid hours and 4 surplus with the 50% band hatched, the wage block and the surplus block below, and the unpaid share 4/8 = 0.5 stated.', svg: pol3BFig2({ aria: 'Surplus value machine with eight hour bar split into four paid and four surplus hours, wage and surplus blocks below, rate line' }) },
  { kind: 'para', text: 'The family\u2019s distributive formula arrives with its first united party. In 1875 the German workers\u2019 movement — Marx\u2019s faction and Lassalle\u2019s — merged at Gotha and adopted a programme mixing both schools\u2019 language; Marx answered in the same year with the Critique of the Gotha Programme, whose final pages carry the two-phase account every exam still quotes. In the first, lower phase of socialism — fresh from capitalism and still marked by it — each producer receives back, after the social deductions, according to his work: contribution is the measure, and unequal workers are rewarded unequally. In the higher phase, when labour has become life\u2019s first need and the springs of common wealth flow fuller, the formula widens: From each according to his ability, to each according to his needs. The census counts two phases; the sentence that crowns the second is the most quoted line in the family\u2019s literature, and it is a distribution rule, not a production rule — the engine must run before it can be shared.' },
  { kind: 'heading', text: 'The Revisionist Fork: the Ballot against the Rupture' },
  { kind: 'para', text: 'The fork\u2019s blade was forged by Eduard Bernstein (1850-1932) — Engels\u2019s literary executor, the German Social Democrats\u2019 resident theorist, exiled in London where he could watch British unionism and the widening franchise at work. Evolutionary Socialism of 1899 — 51 years after the Manifesto — priced the evidence against the script: capitalism was not collapsing, it was adapting. Cartels managed the crises, credit stretched them, the middle strata multiplied instead of vanishing, and each extension of the vote moved power without a barricade. Bernstein\u2019s conclusion inverts the orthodox priority: the movement is everything, the final aim is nothing — meaning not that the destination was abandoned but that a promised society postponed to a distant rupture empties the present of politics, and the reforms themselves are the socialism.' },
  { kind: 'para', text: 'The fork has a landing track, and the track is dated. The SPD\u2019s Erfurt Programme of 1891 kept a Marxist theoretical part bolted to a practice of electoral and trade-union work; forty-one years of holding that tension — through war, republic and defeat — ended at Bad Godesberg in 1959, a 68-year run from Erfurt, when the party dropped the class-struggle charter, accepted the market economy as given, and re-committed to the social state: revisionism landing in the party\u2019s own constitution. Britain ran the same arc in gentler time signatures. The Fabian Society, founded in 1884, researched socialism by permeation — briefs for ministers, not barricades; the Second International, founded in 1889 — 5 years after the Fabians — coordinated the family across borders until 1914 broke it. And the Labour Party\u2019s Clause IV, written into its constitution in 1918 with Webb\u2019s draft promising common ownership of the means of production, was rewritten in 1995 — 77 years between the texts — into a dynamic market economy with strong public services: the longest revision in the family\u2019s literature, measured from public ownership to the market itself.' },
  { kind: 'list', marker: 'roman', items: [
    'Claim one — the economy adapts rather than collapses: cartels manage the crises, credit stretches them and the middle strata grow, so the breakdown script fails and the route must change.',
    'Claim two — democracy is double-edged: unions, cooperatives, councils and elections are both the means and part of the end; socialism that prices democracy as a mere instrument has already lost the argument.',
    'Claim three — the movement is everything, the final aim nothing: the reforms are the socialism, and the promised society may never need the rupture the orthodoxy scheduled.',
    'Claim four — the heirs divide exactly here: the ballot road names itself social democracy, the vanguard road names the ballot road betrayal, and the 1899 fork widens at 1917.',
  ] },
  { kind: 'example', title: 'Price the fork: Bernstein\u2019s case run in four moves', steps: [
    'Take the premise both sides shared: capitalism generates the class that will end it, and the destination is social ownership.',
    'Observe the ledger Bernstein kept from London: no collapse — cartels manage the crises, credit stretches them, the middle strata multiply, and the franchise keeps widening.',
    'Re-read the mechanism: if the breakdown does not arrive, the rupture has nothing to rupture into; the transition must be built from the reforms already in hand — unions, councils, the ballot.',
    'Conclude: socialism becomes democracy\u2019s completion, achieved gradually — the position the German party practised from Erfurt 1891 and wrote into charter at Bad Godesberg 1959, a 68-year landing, with Britain\u2019s Clause IV revision of 1995 the same arc run over 77 years.',
  ] },
  { kind: 'heading', text: 'The Leninist Register: the Vanguard against the Wait' },
  { kind: 'para', text: 'The other arrow leaves at 1917. Vladimir Lenin (1870-1924) wrote State and Revolution in the months between Russia\u2019s February and October revolutions of that year — 50 years after Capital — and its argument is the state itself: the state is not a neutral instrument above classes but the organised power of the class that owns, so the working class cannot simply take the machinery over and drive it; it must smash the old machinery and build a new one. The model is the Paris Commune of 1871 — the brief Parisian council-republic Marx had praised — working, paid officials, recallable at any time; the instrument is the dictatorship of the proletariat, Marx\u2019s own phrase, which Lenin reads as the transitional rule between capital\u2019s state and the free association of the Gotha higher phase. Where the revisionist stretches the timeline into generations, the Leninist compresses it into months — the window is open only while it is open.' },
  { kind: 'para', text: 'The instrument that waits inside that window is the vanguard party, sketched in What Is To Be Done? of 1902: left to itself, the working class arrives at trade-union consciousness — wages, hours, the shop floor — and not at the theory of the whole system, so the party must carry the theory to the class as a disciplined core of professional revolutionaries. Its internal rule is democratic centralism: free discussion inside the congress, iron unity of action outside it — debate at the top, one fist at the bottom. That rule carried the October Revolution, dated 25 October Old Style and 7 November New Style 1917 — Russia still ran the Julian calendar, thirteen days behind the Gregorian West, so the revolution\u2019s anniversary is a two-date fact and the 13-day slip is examinable arithmetic. And the question the revolution forced — can the family rule through the ballot or only through the vanguard? — split it permanently: social democracy and communism are not wings of one party any more; they are the two heirs of the fork, and each spent the century calling the other the betrayal.' },
  { kind: 'callout', tone: 'warn', title: 'Pricing the ledger honestly', text: 'This lesson prices the THEORY — the arguments, the formulas, the dated forks. The twentieth century\u2019s human ledger under the one-party states — the famines, the purges, the camps, the lives — belongs to the history books, and it is not priced here because it cannot be priced in a paragraph. Keep the two ledgers apart without letting either erase the other: a theory must be judged both by what it promised and by what was done in its name, and an exam answer that quotes the Gotha formula as if the ledger did not exist is as dishonest as one that reduces the theory to the ledger. The honest position is the harder one: know the engine, and know what ran on it.' },
  { kind: 'para', text: 'Five variants now stand on the table, and one picture sorts them. The compass plots the family on two axes — ownership (social against private and mixed) and route (electoral against revolutionary) — and every member lives above the private pole, because social ownership is the family\u2019s entry fee; the arguments are about the route, and the fifth variant walks off both axes entirely, running cooperative ownership through markets with the route left open. Read the compass once, then let the table fix each cell in prose: the census\u2019s three working questions are who owns, by what route, and with what state — and every examinable placement follows mechanically from them.' },
  { kind: 'figure', caption: 'The variants compass: ownership against route, the four quadrants occupied by utopian socialism, social democracy, Marxian communism and Leninism, and market socialism straddling the route axis off both poles with the dashed chip.', svg: pol3BFig4({ aria: 'Variants compass with ownership axis and route axis, chips for utopian socialism, social democracy, Marxian communism, Leninism and market socialism off-axis' }) },
  { kind: 'table', caption: 'The five variants on the three working questions — ownership, route, state; each cell the variant\u2019s central tendency, not its every member.', head: ['Variant', 'Ownership', 'The route', 'The state'], rows: [
    ['Utopian', 'model communities first — the mill village, the phalanstery', 'exhortation and demonstration; no mechanism', 'none designed: the plan waits on the patron'],
    ['Marxian', 'social ownership of the means, founded on the class relation', 'revolution when the relations become fetters on the forces', 'the dictatorship of the proletariat, transitional'],
    ['Revisionist / social-democratic', 'socialisation by degrees; ownership pluralises', 'the ballot, unions, cooperatives — the Erfurt-to-Godesberg road', 'the parliamentary social state'],
    ['Leninist', 'state ownership under the vanguard\u2019s plan', 'the vanguard party and the seizure — 25 October Old Style', 'the one-party state under democratic centralism'],
    ['Market socialism', 'cooperative ownership run through markets', 'open: reform, charter or revolution by preference', 'the regulatory state with a cooperative sector'],
  ] },
  { kind: 'callout', tone: 'exam', title: 'Exam register: the family\u2019s dates and forks', text: 'UPSC CSE GS-II prices the ideologies register directly — socialism\u2019s variants, the democratic-socialism versus Marxism distinction, and the welfare-state design lines — and the PSIR optional repeats it at depth: surplus value, revisionism and Lenin\u2019s theory of the state are standard 10/15-mark items. UGC-NET Political Science unit 2 lists political ideologies with socialism\u2019s internal history — utopian against scientific, the Gotha two phases, the October calendar slip — as direct two-mark certainties. CUET political science wants the Manifesto\u2019s date and the two-phase formula; A-level Politics paper 2 wants the family tree with dates and the Clause IV story. Write the dates: 1813, 1848, 1867, 1875, 1884, 1891, 1899, 1917, 1918, 1959, 1995 — examiners pay for them.' },
  { kind: 'example', title: 'The census walk: classify three programme lines', steps: [
    'Take the table\u2019s three questions in order: who owns, by what route, with what state.',
    'Line one — a universal basic income paid from general taxation: ownership stays largely private, the route is electoral, the state is redistributive. The table prices it social-democratic in mechanism and closer to the social-liberal wing than to any variant\u2019s charter — a floor under the worker, not a takeover of the mill.',
    'Line two — a cooperative buyout, with the state lending the workers the capital to purchase the plant that employs them: ownership turns social in the cooperative\u2019s hands, the route is electoral and gradual, the state is regulatory and enabling. The table prices it market socialism — the variant that splits the question.',
    'Line three — a one-party plan that nationalises the banks and the mills by decree: ownership turns state-social, the route is the vanguard\u2019s, the state is the centralised one. The table prices it Leninist — and the warn callout\u2019s ledger rides with the placement.',
    'Hence the walk\u2019s discipline: name the variant by the charter — ownership, route, state — and never by the label the programme pins on itself; labels are cheap, charters are checkable.',
  ] },
  { kind: 'heading', text: 'The Census and the Borders' },
  { kind: 'callout', tone: 'insight', title: 'Why the census matters', text: 'Variants are not costumes parties wear; they are constraint sets that predict what a government will do when a trade-off arrives. A social-democratic government facing a deficit raises taxes on the top bracket before it cuts the cooperative sector; a Leninist one plans before it borrows; a market-socialist municipality buys the plant for the workers before it courts the multinational. Run the three questions on any programme line — ownership, route, state — and the placement arrives before the speech does. That predictive discipline is what this chapter\u2019s register exists to train, and the census walk above is its working form.' },
  { kind: 'para', text: 'Border discipline earns cheap marks, and the exam grader will test every edge. Is the welfare state socialist? No — its charter keeps production private and the individual the moral unit; it re-prices the state\u2019s job, not ownership\u2019s, which is why it belongs to the social-liberal wing of chapter 3.1 and not to this family. Is every nationalisation socialist? Not automatically — a capitalist state also nationalises, for rescue or for strategy, and the variant is fixed by the route and the end-state charter, not by one decree. Is market socialism socialism? Yes, by charter: ownership is social — the cooperative\u2019s — whatever the allocation mechanism happens to be. And is the utopian label an insult? On this lesson\u2019s reading it is a mechanism verdict, not a moral one: the trio\u2019s diagnosis stands, and only the missing engine convicts them. Name every case by its charter — ownership, route, state.' },
  { kind: 'para', text: 'One staging event between the fork\u2019s arrow and 1917 deserves its own line. In August 1914 the Second International — the family\u2019s coordinating parliament since 1889 — collapsed when its German section voted for the war credits: the class international broke on the nation, and every member learned at once that the solidarity clause was weaker than the national party. Lenin\u2019s whole register — the vanguard, the small disciplined core, the compressible window — is written against that collapse: a movement that votes for its own rulers\u2019 war is, on his ledger, a movement the ballot has already captured. The two heirs\u2019 dispute is therefore not merely about means; it is about what the 1914 vote proved about means.' },
  { kind: 'para', text: 'The Indian register prices the family\u2019s export, and the crossing is examinable clause by clause. The Preamble\u2019s word socialist arrived by the 42nd Amendment in 1976 — democratic socialism, not the vanguard\u2019s: the Constituent Assembly had debated and declined the label in 1947, preferring to build the settlement rather than declare it. The settlement\u2019s fingerprints are the mixed economy (private consumer goods beside state heavy industry), the planning machinery (the Planning Commission, 1950), the cooperative sector\u2019s pride of place in the directive principles, and the land reforms the states ran — a hybrid the variants table prices exactly: the cooperative charter and the ballot route with the regulatory state, nationalisation as an instrument, never a common-ownership charter. Know which cell each finger of the settlement falls in, and the India question becomes a census walk.' },
  { kind: 'para', text: 'The century\u2019s end re-priced both heirs. The Godesberg arc completed across European social democracy — parties of the market economy with strong public services, competing for the centre with the managerial right. The vanguard states fell between 1989 and 1991, and the planned economies they ran returned to the market with the ownership question reopened rather than settled; the parties that survived regrouped as parliamentary socialists of one kind or another. What revived was the fifth variant: cooperatives — Mondrag\u00F3n\u2019s federation in the Basque country, founded in 1956, is the standard exhibit — returned to the syllabus as market socialism\u2019s living case. The lesson\u2019s census holds across the re-pricing because the census prices charters, not regimes.' },
  { kind: 'para', text: 'The lesson\u2019s audit trail, because honesty is a house rule: every date here — 1808, 1813, 1821, 1840, 1848, 1867, 1875, 1884, 1889, 1891, 1899, 1917, 1918, 1959, 1995 — was pinned by the chapter\u2019s verify-first engine before any prose was written, and the gap arithmetic — 19 years, 5 years, 51 years, 68 years, 77 years, the 13-day calendar slip, the 4/8 = 0.5 share — is computed, not asserted. The lifespans — Marx 1818-1883, Engels 1820-1895, Saint-Simon 1760-1825, Fourier 1772-1837, Owen 1771-1858, Proudhon 1809-1865, Bernstein 1850-1932, Lenin 1870-1924 — are roster facts the engine holds to the year. Trust the machine\u2019s census first and read the prose second: that order is the whole method.' },
  { kind: 'para', text: 'The census walk closes the lesson because it is the method the papers themselves run. A universal basic income, a cooperative buyout, a one-party decree, the Preamble\u2019s own word — each is one three-question run away from a placement, and the placement predicts the coalition that will carry the line and the coalition that will fight it. Socialism is not a mood; it is a family of charters with dates and engines — 1848 the trumpet, 1867 the engine, 1899 and 1917 the fork, 1959 and 1995 the revisions — and the reader who can run ownership-route-state on the day\u2019s programme line has learned the register this book exists to teach.' },
  { kind: 'list', marker: 'roman', items: [
    'Summary line one — the trio: 1813 opens the blueprint decade; Saint-Simon\u2019s 1821 system, Fourier\u2019s 1808 passions and Owen\u2019s 1813 practice draw the destination; a census of three names carries no engine, and that is Marx\u2019s charge.',
    'Summary line two — the engine: 1848 the trumpet, 1867 the machinery — labour-power the commodity, surplus the gap, 8 − 4 = 4 — a 4/8 = 0.5 share of the day — and 1875 the Gotha two phases, from work to needs.',
    'Summary line three — the fork: Bernstein\u2019s 1899 evolution against the rupture; Erfurt 1891 to Bad Godesberg 1959, a 68-year landing; Fabians 1884, Second International 1889, Clause IV 1918 to 1995, 77 years.',
    'Summary line four — the vanguard: 1902 the party, 1917 State and Revolution and the October dated twice — 25 October Old Style, 7 November New Style, 13 days apart — democratic centralism the rule, the two heirs the result.',
    'Summary line five — the census: five variants on ownership, route, state; the compass and the table one machine; the placement follows the charter, not the label.',
  ] },
  { kind: 'terms', items: [
    { term: 'Scientific socialism', def: 'the Marxian variant\u2019s self-description: a mechanism — surplus value, class struggle, the fetters thesis — instead of the blueprint; socialism claiming to be a science of the transition.' },
    { term: 'Surplus value', def: 'the value the working day adds beyond the value of labour-power: 8 − 4 = 4 on the pinned numbers, a 4/8 = 0.5 share of the day — the family\u2019s central quantity.' },
    { term: 'Class struggle', def: 'the Manifesto\u2019s motor: the history of all hitherto existing society is the history of struggles between owning and working classes.' },
    { term: 'Historical materialism', def: 'the base — productive forces plus relations of production — determines the superstructure in the last instance, and the stage ladder runs on it.' },
    { term: 'The Gotha formula', def: 'the Critique\u2019s two-phase distribution: to each according to his work in the lower phase; From each according to his ability, to each according to his needs in the higher.' },
    { term: 'Revisionism', def: 'Bernstein\u2019s 1899 verdict that capitalism adapts and the rupture is unnecessary — the movement everything, the final aim nothing; the ballot road\u2019s charter.' },
    { term: 'Social democracy', def: 'the fork\u2019s first heir: socialism through unions, cooperatives and elections inside the parliamentary state; the Erfurt-to-Godesberg arc is its biography.' },
    { term: 'Democratic centralism', def: 'the vanguard party\u2019s rule: free discussion at the congress, iron unity of action outside it — the discipline that carried the October seizure.' },
    { term: 'The vanguard party', def: 'Lenin\u2019s 1902 instrument: professional revolutionaries carrying the theory to a class otherwise stuck at trade-union consciousness.' },
    { term: 'Market socialism', def: 'the fifth variant: cooperative ownership run through markets with the route open — Mondrag\u00F3n, founded 1956, the standard exhibit.' },
  ] },
  { kind: 'quiz', title: 'Socialism and Its Variants — five questions', items: [
    {
      q: 'The Critique of the Gotha Programme (1875) crowns the higher phase of socialism with the sentence',
      options: [
        'From each according to his work, to each according to his needs',
        'To each according to his ability, from each according to his needs',
        'The movement is everything, the final aim nothing',
        'Property is theft!',
        'From each according to his ability, to each according to his needs',
      ],
      answer: 4,
      explain: 'The higher phase widens the measure from contribution to need: the exact sentence pairs ability on the giving side with needs on the taking side (4). Option (0) mispairs the LOWER phase\u2019s rule — according to work — with need; (1) reverses the two clauses; (2) is Bernstein\u2019s 1899 slogan from the revisionist fork, not the Critique\u2019s; (3) is Proudhon\u2019s 1840 answer, written thirty-five years before Gotha and owned by a different wing of the family.',
    },
    {
      q: 'A working day is 8 hours and the wage covers the product of 4 of them. As a share of the day, the surplus — unpaid — portion is',
      options: [
        '4/8 = 0.5 — half the day, 50%',
        '4/4 = 1 — the surplus equals the whole day',
        '8/4 = 2 — the day is twice the wage',
        '4/12 — the surplus over an extended day',
        '0% — the wage covers everything the worker produces',
      ],
      answer: 0,
      explain: 'The surplus hours are 8 − 4 = 4, and as a share of the DAY that is 4/8 = 0.5, or 50% (0). Option (1) is Marx\u2019s rate of surplus value — surplus over PAID, 4/4 — a different ratio, not the day-share; (2) inverts the share the question asks for; (3) invents a 12-hour day the numbers never gave; (4) is the paid-labour illusion the whole machinery was built to dispel — the wage buys labour-power\u2019s reproduction, not the day\u2019s product.',
    },
    {
      q: 'The German party wrote a Marxist theoretical charter into practice at Erfurt in 1891 and dropped it in its own constitution at',
      options: [
        'the Gotha congress of 1875',
        'the Second International\u2019s founding of 1889',
        'Bad Godesberg in 1959 — 68 years after Erfurt',
        'Evolutionary Socialism of 1899',
        'the Labour Party\u2019s Clause IV of 1918',
      ],
      answer: 2,
      explain: 'Erfurt 1891 to Bad Godesberg 1959 is the pinned 68-year run (2): the revisionist fork landing in the party\u2019s charter — the market economy accepted, the class-struggle clause dropped. Option (0) is the merger congress whose programme Marx critiqued the same year, not the landing; (1) is the family\u2019s coordinating body, founded 5 years after the Fabians and broken in 1914; (3) is Bernstein\u2019s book — the argument, not the landing; (4) is Britain\u2019s charter line, revised in 1995 after 77 years, not the SPD\u2019s.',
    },
    {
      q: 'The October Revolution is dated 25 October Old Style and 7 November New Style 1917 because',
      options: [
        'the revolution took thirteen days to spread from Petrograd to the provinces',
        'Russia ran the Julian calendar, 13 days behind the Gregorian West',
        'the provisional government had reformed the calendar in October',
        'the Old Style counts from the February revolution of the same year',
        'the Soviet Union renamed the months after 1917',
      ],
      answer: 1,
      explain: 'The two dates are one event read on two calendars (1): Russia\u2019s Julian reckoning ran 13 days behind the Gregorian West, so 25 October Old Style lands on 7 November New Style — a calendar slip, examinable as arithmetic. Option (0) confuses the calendar gap with a spreading delay; (2) invents a reform that did not happen; (3) invents a February-anchored count the dates never use; (4) mistakes the calendar for the nomenclature — the months were not renamed.',
    },
    {
      q: 'Marx\u2019s charge of utopianism against Saint-Simon, Fourier and Owen is best read as',
      options: [
        'a dismissal of their diagnoses of industrial poverty',
        'the claim that their communities failed because workers were irrational',
        'a moral objection to the scale of their blueprints',
        'the accusation that they refused to build anything at all',
        'a mechanism verdict: the trio drew the destination but located no class and no engine',
      ],
      answer: 4,
      explain: 'The charge is technical (4): a census of three names whose diagnosis stands and whose blueprint lacks an engine — no class whose interest drives the change, no mechanism that makes it happen, only appeals to reason. Option (0) is wrong because Marx kept the diagnosis; (1) is false — Owen\u2019s whole 1813 thesis is that circumstances, not nature, make character; (2) mistakes scale for mechanism; (3) is refuted by New Lanark itself, which worked and paid.',
    },
  ] },
  { kind: 'exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Define surplus value in one sentence and compute it on the pinned numbers.', solution: [
        'State the definition: surplus value is the new value the working day creates beyond the value of labour-power — the wage that reproduces the worker.',
        'Compute: the day is 8 hours and the wage covers 4, so 8 − 4 = 4 surplus hours — a 4/8 = 0.5 share of the day (50%), and Marx\u2019s rate of surplus value, surplus over paid, 4/4 = 100%.',
        'Check: profit, rent and interest are downstream forms; the workshop is where the surplus is made.',
      ], answer: 'Value created minus the value of labour-power: 8 − 4 = 4 hours — a 4/8 = 0.5 share of the day, a 4/4 = 100% rate.' },
      { q: 'Define revisionism and name its charter book with its year and its gap from the Manifesto.', solution: [
        'State the definition: revisionism is Bernstein\u2019s verdict that capitalism adapts rather than collapses, so socialism should be built by reform — democracy\u2019s completion — not by rupture.',
        'Name the charter: Evolutionary Socialism, 1899 — 51 years after the Manifesto of 1848.',
        'Check: the movement is everything, the final aim nothing — the slogan prices a priority, not an abandonment.',
      ], answer: 'Capitalism adapts; build by reform — Bernstein, Evolutionary Socialism, 1899, 51 years after 1848.' },
    ] },
    { level: 'L2', questions: [
      { q: 'Place each on the variants table: (a) a phalanstery subscribed by patrons; (b) a one-party plan nationalising the mills by decree; (c) a party charter promising a dynamic market economy with strong public services.', solution: [
        'Sort each by the three questions: ownership, route, state.',
        '(a) model community, patron route, no state design — utopian: the census of three carries no engine by definition.',
        '(b) state ownership, vanguard route, centralised one-party state — Leninist.',
        '(c) plural ownership, ballot route, parliamentary social state — social democracy at its Godesberg landing, 68 years after Erfurt.',
      ], answer: '(a) utopian; (b) Leninist; (c) social-democratic.' },
      { q: 'Compute the three gap pins on the timeline: 1848 to 1867, 1848 to 1899, 1891 to 1959.', solution: [
        'Now subtract each pair in turn.',
        '1867 − 1848 = 19 years — the trumpet to the engine.',
        '1899 − 1848 = 51 years — the Manifesto to Evolutionary Socialism.',
        '1959 − 1891 = 68 years — Erfurt to Bad Godesberg, the revisionist landing.',
      ], figures: [{ caption: 'The trumpet and the engine on one ruler: the Manifesto of 1848 to Capital of 1867, 19 years apart.', svg: pol3BSol1({ aria: 'Small ruler of the 1848 Manifesto and the 1867 Capital nineteen years apart' }) }], answer: '19 years, 51 years, 68 years.' },
      { q: 'A municipal programme lends workers\u2019 cooperatives the capital to buy the plant that employs them and leaves the rest of the market untouched. Place it and defend the placement.', solution: [
        'Ask the three questions: ownership, route, state.',
        'Ownership turns social where the programme bites — the cooperative\u2019s; the route is electoral and gradual; the state is regulatory and enabling, the market itself untouched.',
        'Hence the table prices it market socialism — the fifth variant that splits the question, off both axes of the compass.',
      ], answer: 'Market socialism: cooperative ownership through markets, route open.' },
    ] },
    { level: 'L3', questions: [
      { q: 'A mill holds the wage-basket constant and stretches the day from 8 to 10 hours; the wage still covers 4 hours of product. Compute the surplus, the unpaid share and Marx\u2019s rate, and name the lever.', solution: [
        'Compute the surplus: 10 − 4 = 6 unpaid hours.',
        'Price the share: 6/10 = 0.6 — 60% of the day unpaid; price Marx\u2019s rate: surplus over paid, 6/4 = 150%.',
        'Name the lever: absolute surplus value — the day lengthened while the wage-basket stood still.',
      ], figures: [{ caption: 'The 10-hour day recomputed at the same 4-hour wage: 6 surplus hours, a 60% unpaid share — the rate rose from 50%.', svg: pol3BSol2({ aria: 'Ten hour day split into four paid and six surplus hours with sixty percent unpaid share' }) }], answer: '6 surplus hours; 6/10 = 60% share; 6/4 = 150% rate — absolute surplus value.' },
      { q: 'Productivity gains cheapen subsistence until the 8-hour wage covers only 3 hours of product. Compute and name the lever, and say which lever the factory acts answer.', solution: [
        'Compute: 8 − 3 = 5 surplus hours; share 5/8 = 0.625, that is 62.5%; rate 5/3, about 167%.',
        'Name the lever: relative surplus value — the day held, the wage-basket cheapened.',
        'The factory acts cap the DAY — the first lever\u2019s target; a basket cheapened through the whole economy\u2019s productivity needs unions and the social state instead.',
      ], answer: '5 surplus hours; 5/8 = 62.5% share; 5/3, about 167% rate — relative surplus value.' },
      { q: 'A party\u2019s draft programme says every worker is to receive the full product of his or her labour, with no deduction. Price the draft against the Critique of the Gotha Programme.', solution: [
        'Rule by the Critique\u2019s census: it counts two phases, and even the lower one — fresh from capitalism — already makes deductions.',
        'Name the deductions: replacement of the means of production used up, reserve funds, administration, schools and health, funds for those unable to work — the full product is never distributable as such.',
        'Hence the draft confuses the labour of the individual with the labour of society: the lower phase pays according to work after deductions, and only the higher phase crowns the formula with needs.',
      ], answer: 'The draft fails on the deductions: even the lower phase pays according to work after social deductions; the full product is a category error.' },
    ] },
    { level: 'L4', questions: [
      { q: 'Reconstruct Bernstein\u2019s case against Marx\u2019s rupture in three moves and give the date pair the case stands on.', solution: [
        'State Marx\u2019s script: the relations become fetters on the forces, the breakdown arrives, the class takes the engine — rupture.',
        'Observe Bernstein\u2019s ledger: cartels manage the crises, credit stretches them, the middle strata grow, the franchise widens — 1899 prices the evidence, 51 years after 1848.',
        'Conclude: the movement is everything, the final aim nothing — the reforms are the socialism, and the Erfurt-to-Godesberg arc of 1891 to 1959 is the case landing in charter.',
      ], answer: 'No collapse, no rupture needed: Evolutionary Socialism, 1899 — 51 years on — landing 68 years after Erfurt.' },
      { q: 'Clause IV exists in two texts. State what each promises and compute the years between.', solution: [
        'Take text one, 1918: common ownership of the means of production, drafted by Webb into Labour\u2019s new constitution — the family\u2019s charter language inside a party\u2019s constitution.',
        'Take text two, 1995: a dynamic market economy with strong public services — the Godesberg arc written into Britain\u2019s charter.',
        'Compute: 1995 − 1918 = 77 years — the longest revision in the family\u2019s literature, measured from public ownership to the market itself.',
      ], figures: [{ caption: 'Clause IV on one line: written 1918, revised 1995 — 77 years between the two texts.', svg: pol3BSol3({ aria: 'Clause IV line from 1918 written to 1995 revised seventy seven years apart' }) }], answer: '1918 common ownership; 1995 the market economy; 77 years between the texts.' },
      { q: 'What does Bad Godesberg mean on this lesson\u2019s census — and why is it revisionism landing rather than revisionism beginning?', solution: [
        'Read the 1959 text: the class-struggle charter dropped, the market economy accepted, the social state re-committed — the census\u2019s three questions answered at charter level.',
        'Price the beginning: the practice was revisionist from Erfurt 1891 — ballots, unions, the incremental demands bolted to the Marxist theory part.',
        'Hence Godesberg is the landing: 1959 − 1891 = 68 years of holding the tension before the charter caught up with the practice.',
      ], answer: 'Revisionism landing: the 1959 charter wrote the 1891 practice into the constitution, 68 years on.' },
    ] },
    { level: 'L5', questions: [
      { q: 'A parliament passes a media law that licenses newspapers to a state board. Read the law on the base/superstructure diagram: which side does it harden, and what does the reading predict?', solution: [
        'Place the law: licensing belongs to the superstructure\u2019s political-legal forms; the base question — who owns the presses, the paper and the distribution — is what the law hardens or loosens.',
        'Read the direction: a licensing board concentrates command of publicity, reinforcing the relations of production — the feedback arrow working downward, the superstructure reinforcing the base.',
        'Predict: on the Marxian ledger the law is class rule\u2019s machinery; on the liberal ledger it is a speech question — the two readings disagree exactly because the diagram puts ownership under law, not beside it.',
      ], answer: 'A superstructure move hardening base command of publicity: Marxian machinery, liberal speech question — the diagram decides the reading.' },
      { q: 'Do the calendar arithmetic the exam asks: the revolution is dated 25 October Old Style and 7 November New Style. Show the 13-day slip and say which date the West\u2019s anniversary keeps.', solution: [
        'Compute the slip: October has 31 days, so 31 − 25 = 6 days remain in October; 6 + 7 = 13 days from 25 October to 7 November.',
        'State the cause: Russia ran the Julian calendar, thirteen days behind the Gregorian West, until 1918 — one event, two dates.',
        'Check: the West\u2019s anniversary keeps the New Style date, 7 November; 25 October is the same day on Russia\u2019s calendar.',
      ], answer: '31 − 25 = 6; 6 + 7 = 13 days — one event, two calendars; the West keeps 7 November.' },
    ] },
    { level: 'L6', questions: [
      { q: 'Design a market-socialism hybrid for one industry: fix ownership, route and state, and defend the design against both the Leninist and the social-democratic objection.', solution: [
        'Design: a machine-parts sector of worker cooperatives owning their plants, a public development bank lending the capital, the state regulating safety and competition but not planning output — ownership social at firm level, allocation by market, route by charter and election.',
        'Answer the Leninist objection: firm-level social ownership leaves capital markets standing, so the class relation survives between firms — the vanguard answer is planning, and the design prices that cost as one the century\u2019s ledger already paid.',
        'Answer the social-democratic objection: cooperative capital is thin and risk-averse, so the design needs the public bank and the directive-style support — the ballot road\u2019s machinery is what makes the fifth variant viable at all.',
        'Hence the hybrid\u2019s honest census: market socialism with social-democratic scaffolding — off both axes of the compass, and saying so.',
      ], answer: 'Cooperative ownership, market allocation, charter route, public bank: market socialism carrying social-democratic scaffolding.' },
      { q: 'Price the utopian/scientific distinction\u2019s fairness: what does the Marxian charge legitimately price, and what does it unfairly refuse?', solution: [
        'Price the legitimate half: the trio had no mechanism — no class interest and no process that turns a model village into a system — and Owen\u2019s New Harmony priced that truth in its own failure: a model inside a market society either spreads or starves.',
        'Price the unfair half: the charge refuses what the trio KNEW — the attractive life (Fourier), character made by circumstances (Owen\u2019s 1813), the producers\u2019 administration (Saint-Simon\u2019s 1821) — knowledge the scientific wing itself re-uses.',
        'Together: the distinction is fair as bookkeeping — destination versus mechanism — and unfair as history, because the blueprint decade built the vocabulary the engine ran on; a full answer keeps both halves.',
      ], answer: 'Fair on mechanism, unfair on inheritance: the trio lacked the engine but built the vocabulary the engine ran on.' },
    ] },
  ] },
]


/* ------------------------------------------------------------------ */
/* seat C palette — the DLD slate 11-hex set ONLY (ch.2 census law)    */
/* ------------------------------------------------------------------ */
const c3C = {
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
const f3C = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r3C = (v: number): number => Math.round(v * 10) / 10

const pol3CTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c3C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r3C(x)}" y="${r3C(y)}" font-family="${f3C}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const pol3CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c3C.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r3C(x1)}" y1="${r3C(y1)}" x2="${r3C(x2)}" y2="${r3C(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const pol3CDot = (x: number, y: number, color = c3C.ink, r = 4): string =>
  `<circle cx="${r3C(x)}" cy="${r3C(y)}" r="${r}" fill="${color}"/>`

const pol3CRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r3C(x)}" y="${r3C(y)}" width="${r3C(w)}" height="${r3C(h)}" rx="${r3C(rad)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol3CRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r3C(x)}" y="${r3C(y)}" width="${r3C(w)}" height="${r3C(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol3CBar = pol3CRect

const pol3CArrow = (x1: number, y1: number, x2: number, y2: number, color = c3C.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return pol3CLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r3C(x2)},${r3C(y2)} ${r3C(bx + px * 4.5)},${r3C(by + py * 4.5)} ${r3C(bx - px * 4.5)},${r3C(by - py * 4.5)}" fill="${color}"/>`
}

const pol3CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* F1 — the suffrage chronology ladder, 1848 to 1928 */
const pol3CFig1 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol3CRrect(6, 6, 688, 416, 12, c3C.paper, c3C.teal, 1.6))
  p.push(pol3CTxt(350, 30, 'the suffrage ladder: five rungs from Seneca Falls to equal franchise', 13.5, c3C.tealInk, 'middle', '700'))
  const spine = 200
  p.push(pol3CLine(80, spine, 620, spine, c3C.ink, 2.6))
  const rungs: Array<[number, string, string, string]> = [
    [80, '1848', 'Seneca Falls', 'the Declaration of Sentiments'],
    [215, '1893', 'New Zealand', 'first self-governing nation'],
    [350, '1918', 'United Kingdom', 'partial franchise (25 after 1893)'],
    [485, '1920', 'United States', 'the 19th Amendment'],
    [620, '1928', 'United Kingdom', 'equal franchise (10 after 1918)'],
  ]
  rungs.forEach((n) => {
    p.push(`<circle cx="${n[0]}" cy="${spine}" r="17" fill="${c3C.paper}" stroke="${c3C.teal}" stroke-width="2.2"/>`)
    p.push(pol3CTxt(n[0], spine + 4, n[1], 11, c3C.tealInk, 'middle', '700'))
    p.push(pol3CTxt(n[0], spine - 30, n[2], 11, c3C.ink, 'middle', '700'))
    p.push(pol3CTxt(n[0], spine + 40, n[3], 9.5, c3C.mid, 'middle'))
  })
  /* the 72-year brace from Seneca Falls to the 19th Amendment */
  p.push(pol3CLine(80, 320, 485, 320, c3C.amber, 2.4))
  p.push(pol3CLine(80, 312, 80, 328, c3C.amber, 2.4))
  p.push(pol3CLine(485, 312, 485, 328, c3C.amber, 2.4))
  p.push(pol3CRrect(232, 306, 104, 28, 6, c3C.paper, c3C.amber, 2))
  p.push(pol3CTxt(284, 324, '72 years', 11.5, c3C.amber, 'middle', '700'))
  /* the 25-year and 10-year sub-gaps */
  p.push(pol3CLine(215, 148, 350, 148, c3C.mid, 2))
  p.push(pol3CLine(215, 141, 215, 155, c3C.mid, 2))
  p.push(pol3CLine(350, 141, 350, 155, c3C.mid, 2))
  p.push(pol3CTxt(282, 138, '25 years', 10.5, c3C.mid, 'middle', '700'))
  p.push(pol3CLine(485, 148, 620, 148, c3C.mid, 2))
  p.push(pol3CLine(485, 141, 485, 155, c3C.mid, 2))
  p.push(pol3CLine(620, 141, 620, 155, c3C.mid, 2))
  p.push(pol3CTxt(552, 138, '10 years', 10.5, c3C.mid, 'middle', '700'))
  p.push(pol3CTxt(350, 388, 'one ladder, five rungs: the first wave\u2019s whole chronology in five dates', 11, c3C.mid, 'middle'))
  return pol3CSvg(700, 430, aria, p.join(''))
}

/* F2 — the three waves, 1792 to the present */
const pol3CFig2 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol3CRrect(6, 6, 688, 386, 12, c3C.paper, c3C.amber, 1.6))
  p.push(pol3CTxt(350, 30, 'the three waves: each crest politicises a new axis', 13.5, c3C.tealInk, 'middle', '700'))
  const spine = 210
  p.push(pol3CLine(70, spine, 630, spine, c3C.ink, 2.6))
  const crest = (cx: number, r: number, color: string, year: string, label: string) => {
    p.push(`<circle cx="${cx}" cy="${spine}" r="${r}" fill="${c3C.paper}" stroke="${color}" stroke-width="2.4"/>`)
    p.push(pol3CTxt(cx, spine + 4, year, 11, color, 'middle', '700'))
    p.push(pol3CTxt(cx, spine - r - 12, label, 11, c3C.ink, 'middle', '700'))
  }
  crest(120, 20, c3C.teal, '1792', 'wave one opens')
  crest(330, 20, c3C.amber, '1963', 'wave two opens')
  crest(540, 20, c3C.red, '1989', 'wave three opens')
  p.push(pol3CTxt(120, spine + 42, 'suffrage and legal equality', 10, c3C.mid, 'middle'))
  p.push(pol3CTxt(330, spine + 42, 'the personal is the political', 10, c3C.mid, 'middle'))
  p.push(pol3CTxt(540, spine + 42, 'intersectionality', 10, c3C.mid, 'middle'))
  /* wave bands */
  p.push(pol3CRrect(90, 60, 200, 34, 8, c3C.panel, c3C.teal, 1.8))
  p.push(pol3CTxt(190, 82, '1792 -> 1920: the vote era', 10.5, c3C.tealInk, 'middle', '700'))
  p.push(pol3CRrect(300, 60, 190, 34, 8, c3C.panel, c3C.amber, 1.8))
  p.push(pol3CTxt(395, 82, '1963 -> 1989: liberation', 10.5, c3C.tealInk, 'middle', '700'))
  p.push(pol3CRrect(510, 60, 140, 34, 8, c3C.panel, c3C.red, 1.8))
  p.push(pol3CTxt(580, 82, '1989 -> today', 10.5, c3C.tealInk, 'middle', '700'))
  /* the intersectionality handoff 1989 -> 1990 */
  p.push(pol3CArrow(553, 226, 610, 252, c3C.orange, 2.2))
  p.push(pol3CTxt(620, 270, 'Butler', 10, c3C.orange, 'start', '700'))
  p.push(pol3CTxt(620, 284, '1990', 10, c3C.orange, 'start'))
  p.push(pol3CTxt(350, 370, 'the waves census = 3: suffrage, liberation, intersectional', 11, c3C.mid, 'middle'))
  return pol3CSvg(700, 400, aria, p.join(''))
}

/* F3 — the climate regime ladder, 1962 to 2016 */
const pol3CFig3 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol3CRrect(6, 6, 688, 406, 12, c3C.paper, c3C.green, 1.6))
  p.push(pol3CTxt(350, 30, 'the climate regime ladder: from warning to treaty to force', 13.5, c3C.tealInk, 'middle', '700'))
  const spine = 205
  p.push(pol3CLine(75, spine, 625, spine, c3C.ink, 2.6))
  const rungs: Array<[number, string, string]> = [
    [75, '1962', 'Silent Spring'],
    [180, '1972', 'Limits to Growth + Stockholm'],
    [285, '1987', 'Brundtland'],
    [390, '1992', 'Rio Earth Summit'],
    [495, '1997', 'Kyoto adopted'],
    [625, '2015', 'Paris adopted'],
  ]
  rungs.forEach((n) => {
    p.push(`<circle cx="${n[0]}" cy="${spine}" r="16" fill="${c3C.paper}" stroke="${c3C.green}" stroke-width="2.2"/>`)
    p.push(pol3CTxt(n[0], spine + 4, n[1], 10.5, c3C.tealInk, 'middle', '700'))
    p.push(pol3CTxt(n[0], spine - 28, n[2], 9.5, c3C.ink, 'middle'))
  })
  p.push(`<circle cx="560" cy="118" r="15" fill="${c3C.paper}" stroke="${c3C.amber}" stroke-width="2.2"/>`)
  p.push(pol3CTxt(560, 122, '2005', 10.5, c3C.amber, 'middle', '700'))
  p.push(pol3CTxt(560, 92, 'Kyoto in force', 9.5, c3C.ink, 'middle'))
  p.push(pol3CLine(495, 130, 545, 122, c3C.mid, 1.8))
  /* the 8-year Kyoto gap */
  p.push(pol3CLine(495, 250, 560, 250, c3C.mid, 2))
  p.push(pol3CLine(495, 243, 495, 257, c3C.mid, 2))
  p.push(pol3CLine(560, 243, 560, 257, c3C.mid, 2))
  p.push(pol3CTxt(527, 268, '8 years to force', 10, c3C.mid, 'middle', '700'))
  /* the 328-day Paris gap */
  p.push(pol3CLine(590, 330, 660, 288, c3C.amber, 2.2))
  p.push(pol3CRrect(452, 330, 148, 30, 6, c3C.paper, c3C.amber, 2))
  p.push(pol3CTxt(526, 349, 'Paris force: 328 days', 10.5, c3C.amber, 'middle', '700'))
  /* the threshold chips */
  p.push(pol3CRrect(70, 300, 200, 44, 8, c3C.panel, c3C.red, 1.8))
  p.push(pol3CTxt(170, 318, 'hold warming well below 2 \u00b0C', 10.5, c3C.tealInk, 'middle', '700'))
  p.push(pol3CTxt(170, 335, 'and pursue efforts toward 1.5 \u00b0C', 10.5, c3C.tealInk, 'middle'))
  p.push(pol3CTxt(350, 388, 'adoption and entry into force are different rungs — the lag is the lesson', 11, c3C.mid, 'middle'))
  return pol3CSvg(700, 420, aria, p.join(''))
}

/* F4 — shallow vs deep ecology, with the Indian rail */
const pol3CFig4 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol3CRrect(6, 6, 688, 386, 12, c3C.paper, c3C.orange, 1.6))
  p.push(pol3CTxt(350, 30, 'shallow vs deep ecology: what the biosphere is FOR', 13.5, c3C.tealInk, 'middle', '700'))
  /* the shallow column */
  p.push(pol3CRrect(50, 60, 250, 150, 10, c3C.panel, c3C.teal, 2))
  p.push(pol3CTxt(175, 88, 'SHALLOW (instrumental)', 12, c3C.tealInk, 'middle', '700'))
  p.push(pol3CTxt(175, 116, 'nature matters as human welfare\u2019s source', 10, c3C.ink, 'middle'))
  p.push(pol3CTxt(175, 138, 'pollution and resources framing', 10, c3C.ink, 'middle'))
  p.push(pol3CTxt(175, 160, 'the fight against degradation', 10, c3C.ink, 'middle'))
  p.push(pol3CTxt(175, 182, 'for the sake of the affluent West', 10, c3C.mid, 'middle'))
  /* the deep column */
  p.push(pol3CRrect(390, 60, 250, 150, 10, c3C.panel, c3C.green, 2))
  p.push(pol3CTxt(515, 88, 'DEEP (intrinsic)', 12, c3C.tealInk, 'middle', '700'))
  p.push(pol3CTxt(515, 116, 'biospheric egalitarianism', 10, c3C.ink, 'middle'))
  p.push(pol3CTxt(515, 138, 'value does not need a human user', 10, c3C.ink, 'middle'))
  p.push(pol3CTxt(515, 160, 'redefinition of the affluent lifestyle', 10, c3C.ink, 'middle'))
  p.push(pol3CTxt(515, 182, 'Naess 1973: the long-range movement', 10, c3C.mid, 'middle'))
  /* the Brundtland middle band */
  p.push(pol3CRrect(150, 228, 400, 40, 8, c3C.paper, c3C.amber, 2))
  p.push(pol3CTxt(350, 245, 'the Brundtland bridge (1987): sustainable development', 10.5, c3C.amber, 'middle', '700'))
  p.push(pol3CTxt(350, 261, 'needs of the present, without compromising future generations', 10, c3C.ink, 'middle'))
  /* the Indian rail */
  p.push(pol3CLine(110, 330, 330, 330, c3C.red, 2.2))
  p.push(pol3CLine(110, 323, 110, 337, c3C.red, 2))
  p.push(pol3CLine(330, 323, 330, 337, c3C.red, 2))
  p.push(pol3CDot(110, 330, c3C.red, 5))
  p.push(pol3CDot(330, 330, c3C.red, 5))
  p.push(pol3CTxt(110, 348, 'Chipko 1973', 10, c3C.red, 'middle', '700'))
  p.push(pol3CTxt(330, 348, 'Reni 26 March 1974', 10, c3C.red, 'middle', '700'))
  p.push(pol3CTxt(220, 312, 'one year apart', 9.5, c3C.mid, 'middle'))
  p.push(pol3CTxt(350, 376, 'the Indian rail: the forest as livelihood politics, not scenery', 11, c3C.mid, 'middle'))
  return pol3CSvg(700, 400, aria, p.join(''))
}

/* S1 — the 72-year brace recomputed */
const pol3CSol1 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol3CRrect(6, 6, 518, 210, 10, c3C.paper, c3C.amber, 1.8))
  p.push(pol3CTxt(265, 30, 'the brace recomputed: 1848 + 72 = 1920', 12.5, c3C.tealInk, 'middle', '700'))
  p.push(pol3CLine(60, 120, 460, 120, c3C.ink, 2.6))
  p.push(`<circle cx="60" cy="120" r="15" fill="${c3C.paper}" stroke="${c3C.teal}" stroke-width="2.2"/>`)
  p.push(pol3CTxt(60, 124, '1848', 10.5, c3C.tealInk, 'middle', '700'))
  p.push(pol3CTxt(60, 96, 'Seneca Falls', 10, c3C.ink, 'middle'))
  p.push(`<circle cx="460" cy="120" r="15" fill="${c3C.paper}" stroke="${c3C.red}" stroke-width="2.2"/>`)
  p.push(pol3CTxt(460, 124, '1920', 10.5, c3C.red, 'middle', '700'))
  p.push(pol3CTxt(460, 96, '19th Amendment', 10, c3C.ink, 'middle'))
  p.push(pol3CLine(60, 168, 460, 168, c3C.amber, 2.2))
  p.push(pol3CLine(60, 161, 60, 175, c3C.amber, 2))
  p.push(pol3CLine(460, 161, 460, 175, c3C.amber, 2))
  p.push(pol3CTxt(260, 158, '1920 − 1848 = 72 years', 11, c3C.amber, 'middle', '700'))
  return pol3CSvg(530, 220, aria, p.join(''))
}

/* S2 — the waves census as a three-row graph */
const pol3CSol2 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol3CRrect(6, 6, 518, 230, 10, c3C.paper, c3C.teal, 1.8))
  p.push(pol3CTxt(265, 30, 'the waves census: three rows, three axes', 12.5, c3C.tealInk, 'middle', '700'))
  const rows: Array<[number, string, string, string]> = [
    [80, 'wave one', '1792 -> 1920', 'the vote and the law'],
    [140, 'wave two', '1963 -> 1989', 'the private sphere'],
    [200, 'wave three', '1989 -> today', 'the intersecting axes'],
  ]
  rows.forEach((rw, k) => {
    p.push(pol3CRrect(40, rw[0], 440, 44, 8, k === 1 ? c3C.panel : c3C.paper, c3C.teal, 1.8))
    p.push(pol3CTxt(100, rw[0] + 26, rw[1], 11, c3C.tealInk, 'middle', '700'))
    p.push(pol3CTxt(230, rw[0] + 26, rw[2], 11, c3C.ink, 'middle', '700'))
    p.push(pol3CTxt(390, rw[0] + 26, rw[3], 10, c3C.mid, 'middle'))
  })
  p.push(pol3CTxt(265, 218, 'census = 3 — the reader walks the rows, not a fourth', 10, c3C.mid, 'middle'))
  return pol3CSvg(530, 240, aria, p.join(''))
}

/* S3 — the Paris 328-day ruler */
const pol3CSol3 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol3CRrect(6, 6, 518, 210, 10, c3C.paper, c3C.green, 1.8))
  p.push(pol3CTxt(265, 30, 'Paris adoption to force: 12 Dec 2015 -> 4 Nov 2016', 12, c3C.tealInk, 'middle', '700'))
  p.push(pol3CLine(70, 115, 450, 115, c3C.ink, 2.6))
  p.push(`<circle cx="70" cy="115" r="15" fill="${c3C.paper}" stroke="${c3C.green}" stroke-width="2.2"/>`)
  p.push(pol3CTxt(70, 119, 'adopted', 9.5, c3C.tealInk, 'middle', '700'))
  p.push(pol3CTxt(70, 91, '12 Dec 2015', 10, c3C.ink, 'middle'))
  p.push(`<circle cx="450" cy="115" r="15" fill="${c3C.paper}" stroke="${c3C.amber}" stroke-width="2.2"/>`)
  p.push(pol3CTxt(450, 119, 'in force', 9.5, c3C.amber, 'middle', '700'))
  p.push(pol3CTxt(450, 91, '4 Nov 2016', 10, c3C.ink, 'middle'))
  p.push(pol3CLine(70, 165, 450, 165, c3C.amber, 2.2))
  p.push(pol3CLine(70, 158, 70, 172, c3C.amber, 2))
  p.push(pol3CLine(450, 158, 450, 172, c3C.amber, 2))
  p.push(pol3CTxt(260, 155, 'under a year: 328 days', 11, c3C.amber, 'middle', '700'))
  p.push(pol3CTxt(265, 192, 'compare Kyoto: adopted 1997, in force 2005 — 8 years', 10, c3C.mid, 'middle'))
  return pol3CSvg(530, 220, aria, p.join(''))
}

const pol3CBlocks: any[] = [
  { kind: 'para', text: 'Every ideology so far in this chapter answered a question the classical canon had already posed: who should rule, how much freedom, what equality. The ideologies of this lesson pose a different kind of question — they politicise an axis the classics had priced as private or as backdrop. Feminism politicises the gendered body and the household the classics called the natural economy; ecologism politicises the biosphere the classics treated as free resource. The move is structural: what one generation files under "not politics" becomes the next generation\u2019s central demand, and the curriculum\u2019s "newer currents" are simply the axes still waiting for their turn.' },
  { kind: 'para', text: 'The arc runs from Mary Wollstonecraft\u2019s A Vindication of the Rights of Woman (1792 — 234 years before 2026) to Rachel Carson\u2019s Silent Spring (1962) to the climate treaties of 2015, and every station on it carries the same logic: first a book names a harm the vocabulary cannot see, then a movement organises the named, then a regime codifies the organised. A reader who can walk that three-step ladder on one axis can walk it on all of them, and the examinations price exactly this transfer — UPSC\u2019s GS1 asks the suffrage movements while GS3 asks the climate regime, and the method is one machine run twice.' },
  { kind: 'heading', text: 'Feminism\u2019s Three Waves' },
  { kind: 'para', text: 'Feminism is said to be the ideology of gendered power if it holds one thesis: the subordination of women is not a natural fact but a political arrangement, and arrangements can be renegotiated. The historian\u2019s census of its waves is 3, and the wave metaphor itself teaches the method — each wave rose on the chalk of the last, carried a new axis into politics, and left a settlement the next wave found insufficient.' },
  { kind: 'para', text: 'The first wave\u2019s charter text is Wollstonecraft\u2019s Vindication: reason has no sex, so a polity built on consent cannot half-consent — education and the franchise must reach women or the social contract is a contract among half the signatories. John Stuart Mill\u2019s The Subjection of Women (1869, written with Harriet Taylor Mill\u2019s arguments behind it — her The Enfranchisement of Women of 1851 is the earlier statement) carries the liberal register into Parliament: a restriction on women is a restriction on the marketplace of capacity itself. The liberal first wave thus argues from liberty, which is why its landmarks are legal: property, contract, the vote.' },
  { kind: 'para', text: 'The chronology is the exam\u2019s favourite census, and every gap on it is computable. Seneca Falls, New York, July 1848 — the same summer, note, that issued the Communist Manifesto — opens the organised movement with the Declaration of Sentiments. New Zealand grants women the vote in 1893, the first self-governing nation to do so. The United Kingdom follows with a partial franchise in 1918, 25 years after New Zealand; the United States ratifies the 19th Amendment in 1920; the United Kingdom equalises the franchise in 1928, 10 years after its own partial grant. The full brace runs from Seneca Falls 1848 to the 19th Amendment 1920: 72 years from declaration to constitutional guarantee — three generations from claim to charter.' },
  { kind: 'figure', caption: 'The suffrage ladder from Seneca Falls to equal franchise, with the 72-year brace and the 25- and 10-year sub-gaps computed on the rungs.', svg: pol3CFig1({ aria: 'Suffrage ladder 1848 Seneca Falls 1893 New Zealand 1918 UK partial 1920 US 19th Amendment 1928 UK equal franchise with 72 year brace' }) },
  { kind: 'para', text: 'The second wave re-opens what the first had closed. Betty Friedan\u2019s The Feminine Mystique (1963 — 70 years after the New Zealand grant) named the quiet unhappiness of the suburban household as a political problem, and the slogan of the register — "the personal is the political", Carol Hanisch\u2019s phrase, cited here as a slogan not a quotation — moved the boundary of politics itself: wages, housework, childcare, reproduction, violence inside the home, all became demandable. Where the first wave fought for entry into the public square, the second wave asked why the square\u2019s edges were drawn where they were.' },
  { kind: 'figure', caption: 'The three waves on one timeline — suffrage, liberation, intersectional — with the 1989-to-1990 handoff from Crenshaw\u2019s paper to Butler\u2019s book marked.', svg: pol3CFig2({ aria: 'Three waves timeline 1792 wave one 1963 wave two 1989 wave three intersectionality handoff to Butler 1990' }) },
  { kind: 'para', text: 'The third wave is the register of inside-differences. Kimberlé Crenshaw\u2019s 1989 paper on intersectionality showed that a woman who is also working-class, or racialised, or migrant, is not oppressed "as a woman plus something else" but at the intersection the single-axis categories jointly miss; Judith Butler\u2019s Gender Trouble (1990 — one year after the paper) unsettled the category "woman" that the previous waves had taken as their subject. The third wave\u2019s practical register is therefore coalitional and self-critical at once: it polices the movement\u2019s own blind spots as firmly as the patriarchy\u2019s.' },
  { kind: 'para', text: 'Inside the waves, four working families persist, and the comparative table below prices them properly. Liberal feminism works the existing institutions — law, party, market — toward equal treatment; radical feminism names the deepest structure (patriarchy as the oldest power relation) and targets the private sphere itself; socialist feminism fuses the gender axis with the class axis, reading women\u2019s unpaid household labour into the economy of exploitation; postmodern feminism, Butler\u2019s register, questions the fixed categories on which all the others legislated. The census is a quadrant, not a queue: a single activist may hold two rows at once.' },
  { kind: 'callout', tone: 'definition', title: 'The waves, formally defined', text: 'First wave (roughly 1848-1920): the struggle for suffrage and legal equality — property, contract, the franchise — arguing from liberal premises. Second wave (roughly 1963-1989): the liberation register that politicises the private sphere under "the personal is the political". Third wave (from 1989): the intersectional register that prices overlapping axes and unsettles fixed categories. The census is 3; the dates on the boundaries are book-and-event dates (the Vindication, the Mystique, the Crenshaw paper), not wall-clock periods.' },
  { kind: 'example', title: 'Classify three demands on the wave ladder', steps: [
    '(i) A petition for equal property rights in marriage: legal-instrument, public-square — first-wave machinery, whatever year it is filed in.',
    '(ii) A campaign to value unpaid housework in the national accounts: the household itself politicised — second-wave machinery.',
    '(iii) A demand that a quota policy count caste, class and gender jointly: intersectional accounting — third-wave machinery.',
    '(iv) Check the boundary dates against the content, not the year: a 2020 petition for the franchise would still be first-wave machinery filed late; a 1900 demand to pay for housework would be second-wave argument filed early.',
    'Hence the ladder classifies demands by the axis politicised, and the census stays 3 even when the calendar blurs.',
  ], answer: 'Property petition: wave one; housework valuation: wave two; joint-axis quota: wave three.' },
  { kind: 'terms', items: [
    { term: 'First wave', def: 'The suffrage-and-legal-equality register of feminism, chartered by Wollstonecraft\u2019s 1792 Vindication and closed by the interwar franchise settlements.' },
    { term: 'The personal is the political', def: 'The second wave\u2019s slogan (Carol Hanisch\u2019s phrase): household and bodily relations are power relations, hence demandable.' },
    { term: 'Intersectionality', def: 'Crenshaw\u2019s 1989 concept: overlapping axes of oppression (gender, race, class) produce harms the single-axis categories jointly miss.' },
    { term: 'Suffrage', def: 'The right to vote in public elections; the first wave\u2019s central legal demand.' },
    { term: 'Patriarchy', def: 'Radical feminism\u2019s name for the rule-of-the-father structure that predates and underlies other power arrangements.' },
    { term: 'Postmodern feminism', def: 'Butler\u2019s register: the categories "woman" and "gender" are themselves politically produced and therefore contestable.' },
  ] },
  { kind: 'heading', text: 'Ecologism: The Politicised Biosphere' },
  { kind: 'para', text: 'Ecologism politicises the second axis the classics left out: the biosphere. Its opening book is Rachel Carson\u2019s Silent Spring (1962, Carson 1907-1964), whose pesticide chain — the poison that travels from crop to bird to eggshell — showed that harms are interdependent and that no property line stops them. Within ten years the axis had a research arm (The Limits to Growth, 1972) and a diplomacy arm (the Stockholm Conference, the same 1972), and within fifteen it had a definition the whole treaty system still quotes.' },
  { kind: 'para', text: 'The movement\u2019s deepest split was drawn by Arne Naess (1912-2009) in "The Shallow and the Deep, Long-Range Ecology Movement" (1973 — 11 years after Carson). Shallow ecology is instrumental: the environment matters because human welfare depends on it — the fight against pollution and resource depletion is the fight for our own kitchen. Deep ecology is intrinsic: biospheric egalitarianism, the claim that a living world\u2019s value does not need a human user to certify it, and that the affluent lifestyle itself — not merely its effluent — is the object of redesign. The census of currents is 2, and the pair prices every later dispute: a cleanup bill is shallow machinery; a constitutional right of the forest is deep machinery.' },
  { kind: 'derivation', title: 'From instrument to intrinsic worth: the ecologist\u2019s syllogism', statement: 'Why does the environmental axis, once politicised, tend to move from cleanup bills to rights-of-nature clauses? The argument runs in four steps.', steps: [
    { label: 'Harms are interdependent', explanation: 'Carson\u2019s chain shows the harm crosses every boundary the property system draws: field, hedgerow, river, aquifer, eggshell.' },
    { label: 'Interdependent harms defeat private pricing', explanation: 'An externality that lands everywhere can be neither priced nor enjoined by the single landowner; the market\u2019s remedy assumes separable victims.' },
    { label: 'Public authority must therefore own the axis', explanation: 'Regulation, treaties and constitutional clauses are the public instruments that reach what private law cannot — the precautionary principle is their operating rule.' },
    { label: 'Public ownership of the axis invites the worth question', explanation: 'Once the polity must value the biosphere to regulate it, it must answer "valued for whom?" — and the instrumental answer (shallow) is challenged by the intrinsic answer (deep).' },
  ], result: 'The shallow-to-deep gradient is not temperament but logic: politicising the biosphere forces the worth question, and the worth question splits the movement into its two currents.' },
  { kind: 'para', text: 'The treaty ladder descends from the two 1972 arms. The Brundtland Report, Our Common Future (1987 — 15 years after Stockholm), supplies the canonical definition: sustainable development is development that meets the needs of the present without compromising the ability of future generations to meet their own needs — the shallow-deep compromise written as a sentence. The Rio Earth Summit (1992 — 20 years after Stockholm) turns the definition into agenda; the Kyoto Protocol (adopted 1997) becomes the first binding emission architecture, entering into force in 2005 — an 8-year adoption-to-force lag that is the regime\u2019s first honesty lesson; the Paris Agreement (adopted 12 December 2015) enters into force on 4 November 2016 — 328 days, the fastest major treaty on record — and fixes the double threshold: hold warming well below 2 °C while pursuing efforts toward 1.5 °C. The 0.5-degree gap between the two lines is exactly where the shallow and deep currents still fight.' },
  { kind: 'callout', tone: 'warn', title: 'Adoption is not force: the treaty-lag trap', text: 'The commonest examination error is to read "adopted" as "in force". Kyoto: adopted 1997, in force 2005 — 8 years of ratification arithmetic. Paris: adopted 12 December 2015, in force 4 November 2016 — 328 days. The lag measures the politics (how many states, how much domestic ratification), not the science; quoting either date for the other is the classic mark-down.' },
  { kind: 'para', text: 'The two 1972 arms deserve the contrast spelled out, because the exam pairs them. The Limits to Growth ran the research arm: a systems model of population, capital, food, industry and pollution whose headline was overshoot \u2014 the finding that exponential curves on a finite planet meet walls, whatever the values of the people running them. Stockholm ran the diplomacy arm: the first world environment conference, the declaration that gave states a shared vocabulary, and the environment programmes the vocabulary institutionalised. One arm measured the planet; the other organised its governments \u2014 and every treaty on the ladder below carries both: the measurement that says hurry and the assembly that says who signs.' },
  { kind: 'figure', caption: 'The climate regime ladder from Silent Spring to Paris, with the 8-year Kyoto lag and the 328-day Paris lag annotated and the two temperature thresholds chipped.', svg: pol3CFig3({ aria: 'Climate regime ladder 1962 1972 1987 1992 1997 2005 2015 with 8 year Kyoto gap and 328 day Paris gap and 2 and 1.5 degree thresholds' }) },
  { kind: 'para', text: 'The 2015 season also re-censused the development agenda itself: the Sustainable Development Goals, adopted 25 September 2015, number 17 goals carrying 169 targets — the successor census to the millennium pair. The SDGs matter ideologically because they write the Brundtland compromise into an instrument: poverty eradication (a shallow, human-welfare goal) and life below water and on land (the intrinsic registers) sit in the same numbered family, and the fight over their sequencing is the shallow-deep dispute by other means.' },
  { kind: 'para', text: 'The Indian register is the exam\u2019s home ground and it prices the deep current from below. Chipko begins in 1973 in the Chamoli forests; on 26 March 1974 the women of Reni village hold the trees by physical embrace — one year apart, the two dates book the movement. Chipko\u2019s lesson for ideology is that the forest there is not scenery but livelihood — fuel, fodder, water, slope-stability — so the villagers\u2019 "shallow" defence of use-values carried a "deep" moral: the forest stands for itself as well. Gandhi\u2019s Hind Swaraj (1909) — whose restraint-of-consumption argument predates the whole register by half a century — is the eco-precursor the syllabus names; his full thought-register is ch.9\u2019s business and is cross-referenced, not re-taught, here.' },
  { kind: 'figure', caption: 'Shallow versus deep ecology as two columns, the Brundtland bridge between them, and the Indian rail — Chipko 1973 to Reni 26 March 1974 — priced as livelihood politics.', svg: pol3CFig4({ aria: 'Shallow vs deep ecology columns with Brundtland bridge and Chipko 1973 Reni 1974 Indian rail' }) },
  { kind: 'para', text: 'Two contrasts sharpen the ecologist register before the recognition family arrives. Against socialism, ecologism accepts the critique of accumulation but refuses the productivist answer: growth re-divided is still growth on a finite planet, which is why the green parties sat in no one\u2019s camp. Against liberalism, ecologism accepts the market\u2019s information but refuses its pricing completeness: a wetland\u2019s flood-buffering and a species\u2019 existence value resist the price tag, which is exactly the derivation\u2019s third step re-run \u2014 public authority must own the axis precisely where the market\u2019s ledger stops. The reader should carry both contrasts into the next lesson, whose whole economy is the market\u2019s ledger and its political corrections.' },
  { kind: 'heading', text: 'The Newer Currents: Recognition and Its Kin' },
  { kind: 'para', text: 'The remaining currents share one structural signature: they politicise recognition — who counts, whose identity is honoured, whose absence from the syllabus is itself a political fact. Multiculturalism argues that the state\u2019s neutrality is often a majority\u2019s culture wearing neutral clothes, and that equal citizenship sometimes requires unequal, group-conscious measures. The postcolonial register argues that the world\u2019s political categories themselves carry the imprint of empire — Edward Said\u2019s Orientalism (1978) is the one-line pointer: the "Orient" was produced as an object of knowledge by the powers that ruled it, and decolonising politics includes decolonising the categories. Both arguments extend the personal-is-political move to the library itself.' },
  { kind: 'para', text: 'Religious fundamentalism, in the ideological register, is the counter-current: where liberalism split public from private and religion from state, fundamentalism denies the split and re-subordinates the polity to a total religious law — the anti-Enlightenment position precisely because the Enlightenment\u2019s settlement is what it rejects. The animal-rights and eco-feminist hybrids complete the family: each extends the politicisation of an axis (the species line; the gender-nature linkage) the classics had priced as outside politics. Why "new"? The post-material thesis supplies the sociology — the affluence of the 1970s allowed a generation to move up Abraham Maslow\u2019s ladder from survival demands to identity and quality-of-life demands; the new politics is what a fed society argues about.' },
  { kind: 'terms', items: [
    { term: 'Multiculturalism', def: 'The politics of group-differentiated citizenship: equal respect sometimes requires unequal, culture-conscious measures.' },
    { term: 'The politics of recognition', def: 'The demand that identities be honoured in public institutions, not merely tolerated in private.' },
    { term: 'Orientalism', def: 'Said\u2019s 1978 term for the way imperial knowledge produced its subject; the postcolonial register\u2019s founding pointer.' },
    { term: 'Fundamentalism (as ideology)', def: 'The re-subordination of politics to a total religious law — defined by its rejection of the public-private split.' },
    { term: 'Post-material thesis', def: 'The affluence-sociology claim that generations raised past scarcity politicise identity and quality-of-life axes.' },
    { term: 'Ecocentrism', def: 'The deep-ecology standpoint: value resides in the biosphere itself, independently of human use.' },
  ] },
  { kind: 'table', head: ['Current', 'The axis politicised', 'The classic target', 'The characteristic demand'], rows: [
    ['Feminism', 'gender and the household', 'the public-private split', 'equal voice from the franchise to the household ledger'],
    ['Ecologism', 'the human-nature relation', 'extractivism and the free-resource premise', 'sustainability, then intrinsic worth'],
    ['Fundamentalism', 'the secular public square', 'the Enlightenment\u2019s division of labour', 'religious law as the polity\u2019s ground'],
    ['Multiculturalism', 'culture and minority identity', 'assimilation dressed as neutrality', 'recognition and group-conscious representation'],
  ] },
  { kind: 'para', text: 'Read the table as one machine across four rows: each current names the axis the classics priced as private or natural, aims at the institution that priced it, and makes a demand the old vocabulary cannot file. That is the exam\u2019s comparative question in a sentence — and the machine runs on the reader\u2019s own headlines, which is the census walk below.' },
  { kind: 'example', title: 'The four-questions machine on a climate bill and a quota debate', steps: [
    '(i) The climate bill: is it shallow or deep? A carbon price with rebates is shallow machinery — human welfare instrumentally priced; a clause that grants a river legal standing is deep machinery — intrinsic worth written into law.',
    '(ii) Whose axis does it politicise? The human-nature relation; the target is the free-resource premise; the demand is the Brundtland sentence made binding.',
    '(iii) The quota debate: which wave\u2019s instrument is a reserved-seat quota? First-wave machinery (entry into the public square) — but if the quota is intersectionally designed by caste and class as well as gender, it is third-wave machinery wearing a first-wave coat.',
    '(iv) Hence the machine prices both headlines: the bill by its worth-claim, the quota by its axes counted — and the two answers never depend on the year.',
  ], answer: 'Carbon price: shallow; river standing: deep; plain quota: first-wave; intersectional quota: third-wave.' },
  { kind: 'callout', tone: 'insight', title: 'Why the newer currents are not footnotes', text: 'The classics built the polity\u2019s vocabulary; the newer currents built the vocabulary\u2019s blind-spot detector. Every institution the classics designed — the household\u2019s privacy, the market\u2019s free resources, the syllabus\u2019s canon — is now a contestable settlement, and the exam system prices the detector: the GS papers ask the suffrage chronology and the climate regime because both prove the same transferable method.' },
  { kind: 'para', text: 'One honesty note sits beside the machine before the reader runs it on headlines. The waves and the ladders are teaching instruments, not straitjackets: activists argued across them, dates blur at the edges, and the census numbers (3 waves, 2 currents) are conventions the syllabus adopts for their explanatory power — the reader applies the machine with the dates, never instead of the dates.' },
  { kind: 'para', text: 'The first wave\u2019s machinery deserves its own pricing, because the exam asks the movement as often as the dates. The suffragists worked a double instrument: persuasion inside the public square (the conventions, the petitions, the newspapers the movement printed itself) and disruption at its edges (the pickets, the hunger strikes, the mass processions). The lesson for ideology is that the liberal register carried both: Wollstonecraft\u2019s argument is consent-theory, yet the movement\u2019s practice forced the state to answer what argument alone had left unanswered for decades. The franchise, when it came, arrived as statute — New Zealand\u2019s 1893 Act, the UK\u2019s Representation of the People Acts, the Amendment\u2019s ratification — which is why the wave\u2019s landmarks are all datable laws and not moods.' },
  { kind: 'callout', tone: 'insight', title: 'What the wave metaphor costs', text: 'The metaphor organises a century at the price of flattening it: activists who worked across the waves (the abolition-to-suffrage handoff, the union women of the 1910s whose demands sound second-wave a half-century early) vanish under a crest-shaped timeline. Keep the census of 3 for the exam, but read it as three crests on one sea — the water between them was never still.' },
  { kind: 'para', text: 'Ecologism\u2019s party-system footprint completes the political picture. Where the older ideologies built mass parties around one axis, the green parties of the 1970s-80s built them around the new one — and their organisation carried the ideology\u2019s mark: the rotation of offices, the floor-limits on tenure, the attempt to practise the anti-hierarchy the deep current preached. The register never captured a major state on its own, but it permanently re-priced the others: every mainstream manifesto since the 1990s carries a sustainability clause the 1962 syllabus would not have recognised. That is the newer currents\u2019 real electoral ledger — small vote shares, large agenda control.' },
  { kind: 'callout', tone: 'historical', title: 'A word\u2019s career: from oikos to agenda', text: 'Ecology names the study of the household — the Greek oikos — turned planetary: the home extended to the biosphere. The word\u2019s political career runs from Carson\u2019s 1962 chain to the 1972 twin (research and diplomacy) to the 1987 definition; when the syllabus says "environmentalism became ecologism", it marks the shift from a concern to an ideology — from cleaning up to contesting the worth-question.' },
  { kind: 'para', text: 'The Indian register after independence extends Chipko\u2019s lesson, and the syllabus pairs the two. The women\u2019s movement\u2019s post-1947 register worked through the constitutional instruments — the franchise from the first general election, the Hindu Code Bills\u2019 re-negotiation of family law, the commission reports that kept the household on the state\u2019s agenda — while the grassroots register ran the personal-is-political argument in Indian terms: the anti-liquor movements, the self-help federations, the forest sit-ins. The quota debate that closes the century (the 73rd-74th Amendments\u2019 one-third reservation in panchayats and municipalities, and the later legislative-queue debate) is the first-wave instrument re-filed at every level of the federation — this book\u2019s ch.8 carries the full register and this lesson supplies only the ideological frame.' },
  { kind: 'para', text: 'The hybrids earn their paragraph. Eco-feminism reads the domination of nature and the domination of women as one structure — the same vocabulary of mastery applied to both — and finds its mass base exactly where Chipko\u2019s rail ran: communities where the division of labour assigns women the forest\u2019s daily yield. The animal-rights current extends the intrinsic-worth argument across the species line (sentience, not use, as the boundary of moral standing), which is why its legal victories look like deep ecology\u2019s: standing granted to beings the law had priced as property. Both currents prove the machine of this lesson: politicise the axis, and the worth-question follows.' },
  { kind: 'example', title: 'Run the machine on three fresh headlines', steps: [
    '(i) A biofuel mandate that diverts grain to ethanol: shallow machinery by intent (energy security priced in welfare) — but its food-price ledger fails even the shallow test, which is why the machine\u2019s first question is not "green or not" but "worth for whom".',
    '(ii) A museum row over renaming a colonial-era gallery: the politics of recognition — the postcolonial register on the culture axis, demanding the syllabus of the state\u2019s own memory be decolonised.',
    '(iii) A mother-tongue instruction policy in schools: multicultural machinery on the language axis — recognition written into the classroom; price it against assimilation\u2019s classic target from the table.',
    '(iv) Hence one machine, three axes, three currents — and none of the three answers depends on whether the year is 1990 or 2026.',
  ], answer: 'Biofuel mandate: shallow (and failing); gallery renaming: postcolonial recognition; mother-tongue schooling: multicultural machinery.' },
  { kind: 'list', marker: 'roman', items: [
    '(i) The newer currents politicise axes the classics priced as private or backdrop — the method, stated once.',
    '(ii) Feminism\u2019s census is 3 waves with the 72-year brace as its first-wave spine.',
    '(iii) Ecologism\u2019s census is 2 currents, bridged by the Brundtland sentence and laddered by the treaty dates.',
    '(iv) The recognition family (multiculturalism, the postcolonial register, fundamentalism\u2019s counter-turn) extends the method to identity itself.',
    '(v) The Indian rail — Chipko 1973, Reni 26 March 1974 — prices both ecologist registers from one village stand-off.',
  ] },
  { kind: 'para', text: 'A second honesty note belongs here because the exam invites the error. The waves and the ladders are teaching instruments, not straitjackets: activists argued across them, dates blur at the edges, and the census numbers (3 waves, 2 currents) are conventions the syllabus adopts for their explanatory power. What is not conventional are the dates this lesson pins — 1792, 1848, 1893, 1918, 1920, 1928, 1962, 1963, 1972, 1973, 1974, 1987, 1989, 1992, 1997, 2005, 2015, 2016 — each verifiable, each computable, each a rung the reader can now place and price.' },
  { kind: 'para', text: 'How does one answer the comparative question in an examination hall? State the machine first (axis, target, demand), place the two currents on it in one sentence each, then run ONE concrete case through both rows to show the difference is structural, not rhetorical. For feminism against ecologism, the household-bill case does it: a carbon tax is ecologism\u2019s instrument on the nature axis; a care-work grant is feminism\u2019s on the household axis; a state that prices both in one budget has run the machine twice — and the answer that shows the machine, not just the labels, is the one the examiner rewards.' },
  { kind: 'callout', tone: 'exam', title: 'The examination register', text: 'UPSC CSE GS1: the women\u2019s movement and the suffrage chronology (post-independence India\u2019s register joins it at ch.8\u2019s quota debate). GS2/GS3: the climate regime — Brundtland\u2019s definition verbatim, Kyoto-Paris lags, the SDGs\u2019 17/169 census, Chipko as an environmental movement\u2019s politics. UGC-NET Political Science unit 1: the waves, intersectionality, fundamentalism as ideology. CUET political science: the comparative table as objective items. IB/A-Level Global Politics: the SDGs and the shallow-deep dispute as evaluation essays.' },
  { kind: 'para', text: 'The method-transfer drill ends the teaching. Take the reader\u2019s own newspaper and run the machine once per section: the sports page\u2019s pay-gap story is the household axis (feminism\u2019s row), the monsoon-forecast row is the nature axis (ecologism\u2019s), the language-policy column is recognition\u2019s. What the drill teaches is that ideology is not a museum of dead labels but a live lens \u2014 and the reader who has priced one headline per axis on an ordinary Tuesday owns the comparative question the examination asks on any day of the year.' },
  { kind: 'quiz', title: 'Self-check: the newer currents', items: [
    { q: 'The full brace of the first wave runs from Seneca Falls (1848) to the US 19th Amendment (1920). How many years does the brace span?', options: ['60 years', '68 years', '72 years', '70 years', '82 years'], answer: 2,
      explain: '1920 − 1848 = 72. The 68-year figure confuses the Erfurt-to-Godesberg ladder of lesson 3.2; 70 and 82 have no rung on this ladder (70 is the NZ-1893-to-1963 count); 60 stops short of the constitutional guarantee.' },
    { q: 'Which register holds that the biosphere\u2019s value does not need a human user to certify it?', options: ['shallow ecology', 'the Brundtland formula', 'The Limits to Growth', 'deep ecology', 'the post-material thesis'], answer: 3,
      explain: 'Deep ecology (Naess 1973) is the intrinsic-worth register — biospheric egalitarianism. Shallow ecology is its instrumental opposite; the Brundtland formula is the compromise definition; Limits to Growth is the 1972 research arm; the post-material thesis explains why such currents rise, not what they hold.' },
    { q: 'The Brundtland Report, Our Common Future, was published in —', options: ['1972', '1982', '1992', '1987', '1989'], answer: 4,
      explain: '1987 — 15 years after Stockholm 1972 and 20 before Rio\u2019s agenda. 1972 is the Limits-to-Stockholm year; 1992 is Rio; 1982 has no rung on the ladder; 1989 is Williamson\u2019s consensus year of lesson 3.4.' },
    { q: 'The historian\u2019s census of feminism\u2019s waves counts —', options: ['two', 'three', 'four', 'five', 'six'], answer: 1,
      explain: 'Three: suffrage (1848-1920), liberation (1963-1989), intersectional (from 1989). The four families inside the waves (liberal, radical, socialist, postmodern) are a different census — rows, not waves.' },
    { q: 'The Reni village forest holding-in — Chipko\u2019s booked date — happened on', options: ['26 March 1973', '26 March 1975', '26 March 1974', '12 March 1930', '26 March 1984'], answer: 2,
      explain: '26 March 1974 — one year after Chipko began in 1973. 1973 is the movement\u2019s opening year, not Reni\u2019s; 12 March 1930 is the Dandi walk\u2019s start (lesson 2.1\u2019s register); the other years have no rung.' },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Define shallow ecology and deep ecology in one sentence each, and name the 1973 text that drew the split.', solution: [
        'Shallow ecology is the instrumental register: the environment matters because human welfare depends on it.',
        'Deep ecology is the intrinsic register: biospheric value does not need a human user — Naess\u2019s "The Shallow and the Deep, Long-Range Ecology Movement" drew the split, 11 years after Silent Spring.',
      ], answer: 'Instrumental welfare-use vs biospheric intrinsic worth; Naess 1973.' },
      { q: 'Name the three waves and give one boundary event for each.', solution: [
        'Wave one: suffrage and legal equality — chartered by Wollstonecraft\u2019s 1792 Vindication, closed by the franchise settlements (Seneca Falls 1848 to the 19th Amendment 1920).',
        'Wave two: liberation — Friedan\u2019s The Feminine Mystique 1963 opens the personal-is-political register; wave three: intersectional — Crenshaw\u2019s 1989 paper opens it.',
      ], answer: 'Suffrage wave (1792/1848-1920), liberation wave (1963-1989), intersectional wave (1989-).' },
    ] },
    { level: 'L2', questions: [
      { q: 'Place each demand on the wave ladder: (a) equal pay legislation; (b) a campaign against domestic violence; (c) a syllabus reform that counts caste and gender jointly.', solution: [
        '(a) Equal pay is a legal-instrument, public-square demand — first-wave machinery (the market re-entered, not the household).',
        '(b) Domestic violence politicises the household itself — second-wave machinery: the personal is the political.',
        '(c) Joint-axis counting is intersectionality\u2019s signature — third-wave machinery.',
      ], answer: '(a) wave one; (b) wave two; (c) wave three.' },
      { q: 'Fill the suffrage chronology with its gaps: Seneca Falls 1848 -> New Zealand ? -> UK partial 1918 -> US 19th Amendment ? -> UK equal 1928.', solution: [
        'Take the two blanks: New Zealand\u2019s grant is 1893 (the first self-governing nation), the US 19th Amendment is 1920.',
        'Check the computable gaps: 1918 is 25 years after 1893; 1928 is 10 years after 1918; the full brace 1848 -> 1920 is 72 years.',
      ], figures: [{ caption: 'The suffrage ladder with all five rungs and the 72-year brace computed.', svg: pol3CSol2({ aria: 'Suffrage chronology five rungs 1848 1893 1918 1920 1928' }) }], answer: '1893; 1920 — with gaps of 25, 10 and the 72-year brace.' },
      { q: 'Arrange the climate regime in order and attach one sentence to each rung: Rio, Kyoto adoption, Stockholm, Brundtland, Silent Spring, Paris adoption.', solution: [
        'Order the ladder: Silent Spring 1962 (the warning) -> Stockholm 1972 (the diplomacy opens) -> Brundtland 1987 (the definition) -> Rio 1992 (the agenda) -> Kyoto adopted 1997 (the first binding architecture) -> Paris adopted 2015 (the threshold treaty).',
        'Attach the lags: Kyoto reaches force in 2005 (8 years); Paris in 2016 (328 days).',
      ], answer: '1962 -> 1972 -> 1987 -> 1992 -> 1997 -> 2015, with the 8-year and 328-day entry-into-force lags.' },
    ] },
    { level: 'L3', questions: [
      { q: 'Compute the first wave\u2019s full brace: from Seneca Falls July 1848 to the ratification of the 19th Amendment in 1920. Show the arithmetic and interpret the span.', solution: [
        'Subtract: 1920 − 1848 = 72 years.',
        'Interpret: three generations from the Declaration of Sentiments to the constitutional guarantee — the vote is won by organisation across a lifetime\u2019s length, not by a single campaign.',
        'Cross-check the sub-gaps: New Zealand\u2019s 1893 grant sits 45 years after Seneca Falls and 27 before the US guarantee.',
      ], figures: [{ caption: 'The 72-year brace recomputed from the two rungs.', svg: pol3CSol1({ aria: '72 year brace 1848 to 1920 recomputed' }) }], answer: '72 years — Seneca Falls 1848 to the 19th Amendment 1920.' },
      { q: 'The Kyoto Protocol was adopted in 1997 and entered into force in 2005; the Paris Agreement was adopted 12 December 2015 and entered into force 4 November 2016. Compute both lags and state what each measures.', solution: [
        'Kyoto: 2005 − 1997 = 8 years from adoption to force.',
        'Paris: 12 Dec 2015 to 4 Nov 2016 = 328 days — under a year.',
        'Hence the lags measure ratification politics (how many states, how much domestic assent), not scientific certainty; the 15-fold speed-up is the regime\u2019s institutional learning.',
      ], figures: [{ caption: 'The Paris 328-day ruler against the Kyoto 8-year lag.', svg: pol3CSol3({ aria: 'Paris adoption to force 328 days against Kyoto 8 years' }) }], answer: 'Kyoto 8 years; Paris 328 days — ratification politics, not science.' },
      { q: 'Crenshaw\u2019s intersectionality paper (1989) and Butler\u2019s Gender Trouble (1990) are one year apart but do different work. Separate the work.', solution: [
        'Crenshaw\u2019s work is additive within the subject: the axes (race, class, gender) intersect IN a person, so single-axis categories jointly miss the harm.',
        'Butler\u2019s work is constitutive about the subject itself: "woman" and "gender" are politically produced categories, so the subject of the earlier waves is unsettled.',
        'Hence one year apart, two layers apart: intersectionality corrects the census; Gender Trouble questions the counting unit.',
      ], answer: '1989 corrects the categories\u2019 joint blindness; 1990 questions the categories themselves.' },
    ] },
    { level: 'L4', questions: [
      { q: 'A state builds a large dam and justifies it by national power supply, offering displaced communities cash compensation. Price the project from the Brundtland definition AND from deep ecology, and state what each framework demands.', solution: [
        'Brundtland\u2019s definition: development that meets the needs of the present without compromising future generations\u2019 ability to meet theirs — the dam passes the power-supply test but fails the future-generations test (siltation, flood-plain loss, aquifer change), so the compensation ledger must extend in time, not just in cash.',
        'Deep ecology: the drowned forest and river hold intrinsic worth beyond use — the framework demands the project itself be re-scoped, not merely compensated.',
        'Hence the two frameworks disagree about the remedy: Brundtland rebalances the ledger; deep ecology questions the ledger\u2019s right to price the river at all.',
      ], answer: 'Brundtland extends the ledger across generations; deep ecology questions pricing the river at all.' },
      { q: 'A legislature debates reserved seats for women. One member proposes plain reserved seats; another demands the quota be designed jointly with caste and class. Assign each proposal to its wave and defend the assignment.', solution: [
        'Plain reserved seats are first-wave machinery: entry into the public square, the franchise logic extended from voting to sitting.',
        'The joint-axis design is third-wave machinery: Crenshaw\u2019s intersectionality applied to representation — a Dalit woman\u2019s exclusion is not filed under "gender" alone.',
        'Defence: the assignments rest on the axis politicised, not the year — a plain quota filed in 2020 remains first-wave machinery; the joint design in 1990 would already have been third-wave.',
      ], figures: [{ caption: 'The waves census as three rows — the quota proposals placed on the rows.', svg: pol3CSol2({ aria: 'Three wave rows with quota proposals placed' }) }], answer: 'Plain quota: wave one; joint-axis quota: wave three.' },
      { q: 'Chipko is often filed under "environmental movement". Re-file it through this lesson\u2019s ideological lens and state the two registers its defence carried.', solution: [
        'Re-file: Chipko is ecologism\u2019s Indian rail — the forest politicised as an axis of power (who may fell, who decides, whose livelihood counts).',
        'The shallow register: the defence of use-values — fuel, fodder, water, slope-stability — a livelihood argument priced in human welfare.',
        'The deep register: the trees and the watershed held worth beyond the contractors\u2019 ledger — the embrace itself is a worth-claim, and Gandhi\u2019s Hind Swaraj (1909) restraint-ethic stands behind it.',
      ], answer: 'Chipko ran both registers at once: livelihood (shallow) and intrinsic worth (deep).' },
    ] },
    { level: 'L5', questions: [
      { q: 'Use the comparative table to explain why fundamentalism, though it rejects liberalism, is structurally an ideology of the same kind as feminism.', solution: [
        'The table\u2019s machine: each current names an axis the classics priced as private or natural, aims at the institution that priced it, and makes a demand the old vocabulary cannot file.',
        'Feminism politicises the household the classics called private; fundamentalism politicises the secular public square the Enlightenment created — both reject a classic\u2019s boundary-drawing.',
        'The structural kinship: both are boundary-politics; the moral difference is the direction — feminism widens the circle of voices, fundamentalism re-subordinates it to one law.',
      ], answer: 'Both politicise a boundary the classics fixed; they differ in the direction the boundary is moved.' },
      { q: 'Price the post-material thesis as an explanation of the newer currents: what it explains well, and what it cannot explain.', solution: [
        'It explains well: why the currents rise in the affluent 1970s — survival secured, a generation politicises identity and quality-of-life axes (the Maslow ladder).',
        'It cannot explain: the Chipko case — a subsistence community defending a forest in 1973-74, the least post-material population imaginable — nor the earlier Wollstonecraft (1792), which precedes affluence by 180 years.',
        'Hence the thesis is a sociology of the currents\u2019 mid-century crest, not a theory of the currents themselves; need and recognition interleave all along the ladder.',
      ], answer: 'Good as mid-century sociology; falsified as a general law by Chipko and Wollstonecraft.' },
    ] },
    { level: 'L6', questions: [
      { q: 'Design a "fourth wave" test: what would a genuinely new feminist wave have to politicise that the three waves\u2019 axes do not already cover, and what evidence would admit it to the census?', solution: [
        'State the test: a new wave earns its number only by politicising an axis all three existing waves priced as private, natural or background — not by a new instrument on an old axis.',
        'Candidate axes: the digital and data sphere (algorithmic harm as gendered harm), climate displacement\u2019s gender ledger — each crosses the household body the second wave politicised, so the test is whether the NEW axis has its own boundary-rejection, not a second campaign.',
        'Evidence standard: a charter text (the Vindication\u2019s role), a movement (Seneca Falls\u2019 role), and a settlement the next wave finds insufficient — three items, all present for every accepted wave so far.',
        'Hence the census stays 3 until the three-part evidence exists; renaming a third-wave campaign "fourth" is the census error the test exists to catch.',
      ], answer: 'A fourth wave needs its own axis + charter + movement + settlement; absent all three, the census stays 3.' },
      { q: 'Reconcile ecocentrism with development: construct the position that honours intrinsic worth while still building for the poor, and price its cost.', solution: [
        'Construct the middle: keep the Brundtland sentence as the operating rule (needs of the present, future generations uncompromised) but write the deep clause beside it — a small set of irreplaceable wholes (old-growth forest, free rivers, keystone habitat) held beyond pricing, as a constitutional trust.',
        'The reconciliation: development proceeds on the priced ledger; the trust\u2019s items are refused pricing — the shallow engine with a deep boundary.',
        'Price the cost: the trust binds infrastructure at its hardest cases (the dam re-scoped, the highway re-routed), so growth foregone is the honest price of intrinsic worth — and the position is exactly what rights-of-nature clauses and the SDGs\u2019 sequencing fights institutionalise.',
      ], answer: 'Brundtland engine + a deep-ecology trust of unpriced wholes; the cost is growth foregone at the boundary.' },
    ] },
  ] },
]


/* ------------------------------------------------------------------ */
/* seat D palette — the DLD slate 11-hex set ONLY (ch.2 census law)    */
/* ------------------------------------------------------------------ */
const c3D = {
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
const f3D = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r3D = (v: number): number => Math.round(v * 10) / 10

const pol3DTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c3D.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r3D(x)}" y="${r3D(y)}" font-family="${f3D}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const pol3DLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c3D.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r3D(x1)}" y1="${r3D(y1)}" x2="${r3D(x2)}" y2="${r3D(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const pol3DDot = (x: number, y: number, color = c3D.ink, r = 4): string =>
  `<circle cx="${r3D(x)}" cy="${r3D(y)}" r="${r}" fill="${color}"/>`

const pol3DRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r3D(x)}" y="${r3D(y)}" width="${r3D(w)}" height="${r3D(h)}" rx="${r3D(rad)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol3DRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r3D(x)}" y="${r3D(y)}" width="${r3D(w)}" height="${r3D(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol3DBar = pol3DRect

const pol3DArrow = (x1: number, y1: number, x2: number, y2: number, color = c3D.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return pol3DLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r3D(x2)},${r3D(y2)} ${r3D(bx + px * 4.5)},${r3D(by + py * 4.5)} ${r3D(bx - px * 4.5)},${r3D(by - py * 4.5)}" fill="${color}"/>`
}

const pol3DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* F1 — the welfare-state timeline, 1936 to 1952 */
const pol3DFig1 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol3DRrect(6, 6, 688, 406, 12, c3D.paper, c3D.teal, 1.6))
  p.push(pol3DTxt(350, 30, 'the welfare-state ladder: theory, report, money, trade, health', 13.5, c3D.tealInk, 'middle', '700'))
  const spine = 200
  p.push(pol3DLine(75, spine, 625, spine, c3D.ink, 2.6))
  const rungs: Array<[number, string, string]> = [
    [75, '1936', 'the General Theory'],
    [190, '1942', 'Beveridge: five giants'],
    [305, '1944', 'Bretton Woods: 44 nations'],
    [420, '1947', 'GATT signed'],
    [535, '1948', 'the NHS launch'],
    [625, '1952', 'Marshall Plan ends'],
  ]
  rungs.forEach((n) => {
    p.push(`<circle cx="${n[0]}" cy="${spine}" r="16" fill="${c3D.paper}" stroke="${c3D.teal}" stroke-width="2.2"/>`)
    p.push(pol3DTxt(n[0], spine + 4, n[1], 10.5, c3D.tealInk, 'middle', '700'))
    p.push(pol3DTxt(n[0], spine - 28, n[2], 9.5, c3D.ink, 'middle'))
  })
  /* the 6-year Beveridge -> NHS brace */
  p.push(pol3DLine(190, 320, 535, 320, c3D.amber, 2.4))
  p.push(pol3DLine(190, 312, 190, 328, c3D.amber, 2.4))
  p.push(pol3DLine(535, 312, 535, 328, c3D.amber, 2.4))
  p.push(pol3DRrect(320, 306, 100, 28, 6, c3D.paper, c3D.amber, 2))
  p.push(pol3DTxt(370, 324, '6 years', 11.5, c3D.amber, 'middle', '700'))
  /* the 44-nation chip */
  p.push(pol3DRrect(430, 88, 230, 46, 8, c3D.panel, c3D.green, 1.8))
  p.push(pol3DTxt(545, 108, 'Bretton Woods, July 1944', 10.5, c3D.tealInk, 'middle', '700'))
  p.push(pol3DTxt(545, 126, '44 nations; IMF + IBRD founded', 10, c3D.ink, 'middle'))
  p.push(pol3DTxt(350, 388, 'from diagnosis (1936) to delivery (1948): one settlement, six rungs', 11, c3D.mid, 'middle'))
  return pol3DSvg(700, 420, aria, p.join(''))
}

/* F2 — the stagflation turn, 1973 to 1989 */
const pol3DFig2 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol3DRrect(6, 6, 688, 386, 12, c3D.paper, c3D.amber, 1.6))
  p.push(pol3DTxt(350, 30, 'the crisis of the settlement: embargo, quadruple, turn', 13.5, c3D.tealInk, 'middle', '700'))
  /* the oil step bars */
  p.push(pol3DLine(90, 320, 380, 320, c3D.ink, 2.4))
  p.push(pol3DRect(110, 250, 80, 70, c3D.panel, c3D.mid, 1.8))
  p.push(pol3DTxt(150, 238, '3 dollars', 11, c3D.ink, 'middle', '700'))
  p.push(pol3DTxt(150, 336, 'Oct 1973', 10, c3D.mid, 'middle'))
  p.push(pol3DRect(260, 120, 80, 200, c3D.panel, c3D.red, 1.8))
  p.push(pol3DTxt(300, 108, '12 dollars', 11, c3D.red, 'middle', '700'))
  p.push(pol3DTxt(300, 336, 'Jan 1974', 10, c3D.mid, 'middle'))
  p.push(pol3DArrow(200, 210, 250, 180, c3D.red, 2.2))
  p.push(pol3DRrect(390, 100, 120, 30, 6, c3D.paper, c3D.red, 2))
  p.push(pol3DTxt(450, 119, 'roughly x4', 11, c3D.red, 'middle', '700'))
  /* the Phillips knot */
  p.push(pol3DRrect(540, 210, 130, 90, 8, c3D.panel, c3D.orange, 1.8))
  p.push(pol3DTxt(605, 236, 'stagflation', 11.5, c3D.tealInk, 'middle', '700'))
  p.push(pol3DTxt(605, 256, 'high inflation AND', 9.5, c3D.ink, 'middle'))
  p.push(pol3DTxt(605, 272, 'high unemployment', 9.5, c3D.ink, 'middle'))
  p.push(pol3DTxt(605, 288, 'the curve unmoored', 9.5, c3D.mid, 'middle'))
  p.push(pol3DLine(380, 255, 530, 255, c3D.mid, 2))
  /* the turn arrows */
  p.push(pol3DArrow(240, 350, 240, 372, c3D.green, 2.2))
  p.push(pol3DTxt(250, 368, 'Thatcher 1979 -> 1990 (11.5 yrs)', 9.5, c3D.tealInk, 'start'))
  p.push(pol3DArrow(440, 350, 440, 372, c3D.orange, 2.2))
  p.push(pol3DTxt(450, 368, 'Reagan Jan 1981 -> Jan 1989 (8 yrs)', 9.5, c3D.tealInk, 'start'))
  p.push(pol3DTxt(350, 388, 'the Phillips trade-off breaks; the neoliberal turn answers it', 11, c3D.mid, 'middle'))
  return pol3DSvg(700, 400, aria, p.join(''))
}

/* F3 — the poverty ladder and the rebase honesty */
const pol3DFig3 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol3DRrect(6, 6, 688, 406, 12, c3D.paper, c3D.green, 1.6))
  p.push(pol3DTxt(350, 30, 'the poverty census: the fall at 1.90 dollars, and the rebase honesty', 13.5, c3D.tealInk, 'middle', '700'))
  /* the two proportion bars */
  p.push(pol3DLine(80, 330, 400, 330, c3D.ink, 2.4))
  p.push(pol3DRect(100, 160, 240, 170, c3D.panel, c3D.mid, 1.8))
  p.push(pol3DTxt(220, 150, '1990: 35.6 percent below', 11.5, c3D.ink, 'middle', '700'))
  p.push(pol3DTxt(220, 168, '1.90 dollars a day', 10.5, c3D.ink, 'middle'))
  p.push(pol3DTxt(220, 200, '5.32B people x 0.356', 10.5, c3D.mid, 'middle'))
  p.push(pol3DTxt(220, 218, '= 1.89 billion', 11, c3D.tealInk, 'middle', '700'))
  p.push(pol3DRect(340, 160, 68, 170, c3D.paper, c3D.teal, 1.8))
  p.push(pol3DTxt(374, 150, '2015: 10.0 percent', 11.5, c3D.tealInk, 'middle', '700'))
  p.push(pol3DTxt(374, 168, '7.35B x 0.100', 10.5, c3D.mid, 'middle'))
  p.push(pol3DTxt(374, 200, '= 0.74 billion', 11, c3D.tealInk, 'middle', '700'))
  /* the annotations */
  p.push(pol3DArrow(340, 110, 408, 110, c3D.red, 2.2))
  p.push(pol3DTxt(374, 98, '−25.6 points', 10.5, c3D.red, 'middle', '700'))
  p.push(pol3DArrow(100, 360, 340, 360, c3D.red, 2.2))
  p.push(pol3DTxt(220, 376, '−1.16 billion people', 11, c3D.red, 'middle', '700'))
  /* the rebased chip */
  p.push(pol3DRrect(470, 80, 200, 130, 10, c3D.panel, c3D.amber, 2))
  p.push(pol3DTxt(570, 104, 'THE 2026 UPDATE', 10.5, c3D.amber, 'middle', '700'))
  p.push(pol3DTxt(570, 124, 'a DIFFERENT line: 3.00 dollars', 10, c3D.ink, 'middle'))
  p.push(pol3DTxt(570, 144, '811 million ≈ 1 in 10', 10.5, c3D.tealInk, 'middle', '700'))
  p.push(pol3DTxt(570, 162, 'unchanged since 2019', 10, c3D.ink, 'middle'))
  p.push(pol3DTxt(570, 182, 'not the same series', 10, c3D.red, 'middle'))
  p.push(pol3DLine(400, 240, 470, 180, c3D.mid, 1.8, '4 4'))
  p.push(pol3DTxt(350, 400, 'two lines, two censuses: never read one as the other', 11, c3D.mid, 'middle'))
  return pol3DSvg(700, 420, aria, p.join(''))
}

/* F4 — the four variants map */
const pol3DFig4 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol3DRrect(6, 6, 688, 386, 12, c3D.paper, c3D.orange, 1.6))
  p.push(pol3DTxt(350, 30, 'the four variants: state role x who the welfare targets', 13.5, c3D.tealInk, 'middle', '700'))
  /* axes */
  p.push(pol3DLine(90, 210, 620, 210, c3D.ink, 2.4))
  p.push(pol3DLine(355, 70, 355, 340, c3D.ink, 2.4))
  p.push(pol3DTxt(355, 62, 'who: universalist -> targeted', 10.5, c3D.mid, 'middle'))
  p.push(pol3DTxt(90, 226, 'state role: market -> state', 10.5, c3D.mid, 'start'))
  /* quadrant chips */
  p.push(pol3DRrect(110, 90, 220, 52, 8, c3D.panel, c3D.teal, 1.8))
  p.push(pol3DTxt(220, 112, 'Nordic social-democratic', 11, c3D.tealInk, 'middle', '700'))
  p.push(pol3DTxt(220, 130, 'universal, state-led; parental leave', 9.5, c3D.ink, 'middle'))
  p.push(pol3DRrect(420, 90, 200, 52, 8, c3D.panel, c3D.green, 1.8))
  p.push(pol3DTxt(520, 112, 'Rhine coordinated', 11, c3D.tealInk, 'middle', '700'))
  p.push(pol3DTxt(520, 130, 'insurance funds; employers + unions', 9.5, c3D.ink, 'middle'))
  p.push(pol3DRrect(110, 240, 220, 52, 8, c3D.panel, c3D.red, 1.8))
  p.push(pol3DTxt(220, 262, 'East Asian state-guided', 11, c3D.tealInk, 'middle', '700'))
  p.push(pol3DTxt(220, 280, 'development-first; welfare follows growth', 9.5, c3D.ink, 'middle'))
  p.push(pol3DRrect(420, 240, 200, 52, 8, c3D.panel, c3D.amber, 1.8))
  p.push(pol3DTxt(520, 262, 'Anglo-American liberal', 11, c3D.tealInk, 'middle', '700'))
  p.push(pol3DTxt(520, 280, 'targeted, market-led; means tests', 9.5, c3D.ink, 'middle'))
  /* the spending chips */
  p.push(pol3DRrect(90, 350, 250, 30, 6, c3D.paper, c3D.mid, 1.8))
  p.push(pol3DTxt(215, 369, 'France: about 31-32 percent of GDP', 9.5, c3D.ink, 'middle'))
  p.push(pol3DRrect(430, 350, 250, 30, 6, c3D.paper, c3D.mid, 1.8))
  p.push(pol3DTxt(555, 369, 'US: about 18-19 percent of GDP', 9.5, c3D.ink, 'middle'))
  return pol3DSvg(700, 400, aria, p.join(''))
}

/* S1 — the comparative-advantage grid */
const pol3DSol1 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol3DRrect(6, 6, 518, 236, 10, c3D.paper, c3D.teal, 1.8))
  p.push(pol3DTxt(265, 28, 'the two-country grid: output per unit of labour', 12, c3D.tealInk, 'middle', '700'))
  p.push(pol3DRect(70, 46, 190, 34, c3D.panel, c3D.mid, 1.6))
  p.push(pol3DTxt(165, 68, 'England', 11, c3D.tealInk, 'middle', '700'))
  p.push(pol3DRect(270, 46, 190, 34, c3D.panel, c3D.mid, 1.6))
  p.push(pol3DTxt(365, 68, 'Portugal', 11, c3D.tealInk, 'middle', '700'))
  p.push(pol3DRect(70, 90, 190, 40, c3D.paper, c3D.mid, 1.6))
  p.push(pol3DTxt(165, 114, '100 cloth', 11, c3D.ink, 'middle', '700'))
  p.push(pol3DRect(270, 90, 190, 40, c3D.paper, c3D.mid, 1.6))
  p.push(pol3DTxt(365, 114, '90 cloth', 11, c3D.ink, 'middle', '700'))
  p.push(pol3DRect(70, 140, 190, 40, c3D.paper, c3D.mid, 1.6))
  p.push(pol3DTxt(165, 164, '120 wine', 11, c3D.ink, 'middle', '700'))
  p.push(pol3DRect(270, 140, 190, 40, c3D.paper, c3D.mid, 1.6))
  p.push(pol3DTxt(365, 164, '80 wine', 11, c3D.ink, 'middle', '700'))
  p.push(pol3DTxt(265, 204, 'opportunity cost of wine: England 100/120 = 0.83 cloth', 10.5, c3D.ink, 'middle'))
  p.push(pol3DTxt(265, 222, 'Portugal 90/80 = 1.13 cloth — Portugal makes wine cheaper', 10.5, c3D.tealInk, 'middle', '700'))
  return pol3DSvg(530, 240, aria, p.join(''))
}

/* S2 — the Beveridge five giants roster */
const pol3DSol2 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol3DRrect(6, 6, 518, 226, 10, c3D.paper, c3D.amber, 1.8))
  p.push(pol3DTxt(265, 28, 'the five giants of the Beveridge Report (1 Dec 1942)', 12, c3D.tealInk, 'middle', '700'))
  const giants: Array<[string, string, string]> = [
    ['Want', 'social insurance', 'the 5-chip row'],
    ['Disease', 'a health service', 'the NHS answers'],
    ['Ignorance', 'education', 'the school ladder'],
    ['Squalor', 'housing', 'the rebuild'],
    ['Idleness', 'full employment', 'the job ledger'],
  ]
  giants.forEach((g, k) => {
    const y = 52 + k * 32
    p.push(pol3DRrect(50, y, 130, 24, 5, c3D.panel, c3D.amber, 1.6))
    p.push(pol3DTxt(115, y + 16, g[0], 10.5, c3D.tealInk, 'middle', '700'))
    p.push(pol3DTxt(200, y + 16, '-> ' + g[1], 10, c3D.ink, 'start'))
    p.push(pol3DTxt(430, y + 16, g[2], 9.5, c3D.mid, 'start'))
  })
  p.push(pol3DTxt(265, 220, 'census = 5: every giant gets an instrument in the settlement', 10, c3D.mid, 'middle'))
  return pol3DSvg(530, 230, aria, p.join(''))
}

/* S3 — the GATT to WTO ruler */
const pol3DSol3 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol3DRrect(6, 6, 518, 210, 10, c3D.paper, c3D.green, 1.8))
  p.push(pol3DTxt(265, 28, 'the trade ladder: GATT 1947 -> WTO 1 Jan 1995', 12, c3D.tealInk, 'middle', '700'))
  p.push(pol3DLine(70, 115, 450, 115, c3D.ink, 2.6))
  p.push(`<circle cx="70" cy="115" r="15" fill="${c3D.paper}" stroke="${c3D.teal}" stroke-width="2.2"/>`)
  p.push(pol3DTxt(70, 119, 'GATT', 10, c3D.tealInk, 'middle', '700'))
  p.push(pol3DTxt(70, 91, '1947', 10.5, c3D.ink, 'middle', '700'))
  p.push(`<circle cx="450" cy="115" r="15" fill="${c3D.paper}" stroke="${c3D.amber}" stroke-width="2.2"/>`)
  p.push(pol3DTxt(450, 119, 'WTO', 10, c3D.amber, 'middle', '700'))
  p.push(pol3DTxt(450, 91, '1 Jan 1995', 10.5, c3D.ink, 'middle', '700'))
  p.push(pol3DLine(70, 165, 450, 165, c3D.amber, 2.2))
  p.push(pol3DLine(70, 158, 70, 172, c3D.amber, 2))
  p.push(pol3DLine(450, 158, 450, 172, c3D.amber, 2))
  p.push(pol3DTxt(260, 155, '48 years', 11, c3D.amber, 'middle', '700'))
  p.push(pol3DTxt(265, 192, 'the WTO\u2019s census: 166 members since 30 Aug 2024', 10, c3D.mid, 'middle'))
  return pol3DSvg(530, 215, aria, p.join(''))
}

const pol3DBlocks: any[] = [
  { kind: 'para', text: 'Political economy is the discipline where markets meet states — where the price system and the public power set each other\u2019s boundaries. This lesson runs the chapter\u2019s argument to its third movement: 3.1 and 3.2 asked what the state should do (the liberal\u2019s limits, the socialist\u2019s ownership); 3.3 asked who had been left out of the asking. Here the machinery itself is the subject: the market engine\u2019s logic, the welfare compromise that tamed it, the crisis that shook the compromise, and the globalisation debate that prices the whole arrangement\u2019s export.' },
  { kind: 'para', text: 'The reader should hold one thread through every section: each settlement in this lesson is a bargain between efficiency and protection, and each crisis is the bargain\u2019s arithmetic showing through. Smith\u2019s engine (1776 — lesson 3.1\u2019s register, not re-taught here) promised wealth by division of labour; Ricardo\u2019s refinement promised wealth even BETWEEN nations; Keynes promised rescue when the engine stalled; Bretton Woods promised the engine\u2019s international plumbing; and the globalisation debate prices the promise\u2019s export to every shore.' },
  { kind: 'heading', text: 'The Market Engine: Ricardo\u2019s Refinement' },
  { kind: 'callout', tone: 'definition', title: 'Comparative advantage, formally', text: 'A country is said to have a comparative advantage in a good if it can produce that good at a lower OPPORTUNITY COST than its trading partner — in other goods forgone per unit made — even when the partner is absolutely more productive at everything. Specialise where the sacrifice is smallest; trade for the rest; the total rises for both. The advantage is comparative, never merely absolute: the doctrine\u2019s whole surprise lives in that word.' },
  { kind: 'derivation', title: 'Deriving the trade line from the two-country grid', statement: 'Two countries, two goods, one unit of labour each: England makes 100 cloth or 120 wine; Portugal makes 90 cloth or 80 wine. Portugal is worse at both in absolute terms — yet trade still pays. The derivation computes why.', steps: [
    { label: 'Compute England\u2019s opportunity costs', explanation: 'One unit of wine costs England 100/120 = 0.83 cloth (the cloth forgone); one unit of cloth costs England 120/100 = 1.2 wine.' },
    { label: 'Compute Portugal\u2019s opportunity costs', explanation: 'One unit of wine costs Portugal 90/80 = 1.13 cloth; one unit of cloth costs Portugal 80/90 = 0.89 wine.' },
    { label: 'Compare like with like', explanation: 'Wine is cheaper (in cloth forgone) for England: 0.83 against Portugal\u2019s 1.13. Cloth is cheaper for Portugal: 0.89 against England\u2019s 1.2 — even though England makes more of both absolutely.' },
    { label: 'State the specialisation and the trade line', explanation: 'England specialises in wine, Portugal in cloth, and any price of wine between 0.83 and 1.13 cloth benefits BOTH sides — the trade line is the gap between the two opportunity costs, and the gap, not the absolute totals, is the surplus.' },
  ], result: 'The constructed grid prices Ricardo\u2019s law (On the Principles of Political Economy and Taxation, 1817 — 41 years after the Wealth of Nations): trade pays where opportunity costs differ, regardless of absolute advantage; the reader should price the numbers as ours, built to teach the law.' },
  { kind: 'para', text: 'The engine\u2019s first cloud gathered inside its own school. Thomas Malthus (1766-1834), whose Essay on the Principle of Population (1798) armed the classical age with its grimmest arithmetic — population growing where food grows linearly — argued that saving without consumption could collapse demand: the general glut, the possibility Ricardo dismissed and Keynes two centuries later resurrected by name. The reader prices the genealogy: the welfare settlement\u2019s founding crisis is Malthus\u2019s question, asked again at the 1930s\u2019 scale.' },
  { kind: 'example', title: 'Price the trade line: where must the wine-for-cloth price sit?', steps: [
    '(i) England\u2019s no-trade price of wine is 0.83 cloth; Portugal\u2019s is 1.13 cloth.',
    '(ii) Any price BELOW 0.83 cloth makes England refuse to sell wine (it sacrifices more than it gains); any price ABOVE 1.13 makes Portugal refuse to buy.',
    '(iii) Hence the deal lives strictly between 0.83 and 1.13 cloth per wine — both opportunity costs bracket the trade line.',
    '(iv) Check the surplus intuition: at 1.0 cloth per wine, England gains (sells what costs it 0.83 for 1.0) and Portugal gains (buys what would cost it 1.13 for 1.0).',
    'Hence the treaty politics of trade agreements is the fight over WHERE in the gap the price settles — the gap is physics, the point in it is politics.',
  ], answer: 'Between 0.83 and 1.13 cloth per unit of wine — the opportunity-cost gap is the trade line.' },
  { kind: 'terms', items: [
    { term: 'Comparative advantage', def: 'Lower opportunity cost, not higher absolute productivity; the ground of the trade line.' },
    { term: 'Opportunity cost', def: 'What is forgone per unit made — the ratio that decides specialisation.' },
    { term: 'The general glut', def: 'Malthus\u2019s possibility that saving without demand collapses the market; Keynes\u2019s 1936 resurrection.' },
    { term: 'The trade line', def: 'The price band between the partners\u2019 opportunity costs inside which both gain.' },
    { term: 'Laissez-faire', def: 'The doctrine that the engine runs best unregulated — the settlement\u2019s pre-Keynes faith.' },
  ] },
  { kind: 'heading', text: 'The Welfare Compromise: Keynes, Beveridge, Bretton Woods' },
  { kind: 'para', text: 'The Great Depression broke laissez-faire\u2019s faith, and John Maynard Keynes (1883-1946) wrote the settlement\u2019s theory: The General Theory of Employment, Interest and Money (1936) held that aggregate demand, not supply, governs employment — the engine can idle with willing workers standing at the crank, and only public demand can turn it over. Keynes died in 1946 \u2014 10 years after the book \u2014 long enough to see his arithmetic become the war\u2019s peace-planning grammar. The political claim is modest and revolutionary at once: the market is kept, but the state becomes its demand-manager of last resort.' },
  { kind: 'para', text: 'Britain\u2019s post-war blueprint priced the promise socially. The Beveridge Report, published 1 December 1942, identified FIVE giants on the road to reconstruction — Want, Disease, Ignorance, Squalor, Idleness — and the welfare state is simply the instrument-list against them: social insurance for Want, a national health service for Disease, schooling for Ignorance, housing for Squalor, full-employment policy for Idleness. The census is 5, and the NHS launch (5 July 1948, six years after Beveridge) is the settlement\u2019s best-loved delivery.' },
  { kind: 'callout', tone: 'historical', title: 'The settlement\u2019s six-rung ladder', text: '1936: the General Theory gives the rescue-logic. 1942: Beveridge names the five giants. July 1944: Bretton Woods — 44 nations found the IMF and the IBRD, the engine\u2019s international plumbing. 1947: GATT signs the trade rules. 5 July 1948: the NHS delivers Disease\u2019s answer. 1952: the Marshall Plan (1948-1952, about 13.3 billion dollars over four years) lands the American money that makes the whole European rebuild solvent. One settlement, six rungs, each datable — the exam pays for the dates.' },
  { kind: 'figure', caption: 'The welfare-state ladder from the General Theory to the Marshall Plan\u2019s end, with the six-year Beveridge-to-NHS brace and the 44-nation Bretton Woods chip.', svg: pol3DFig1({ aria: 'Welfare state timeline 1936 1942 1944 1947 1948 1952 with 6 year brace and 44 nations chip' }) },
  { kind: 'para', text: 'The plumbing deserves its own reading, because the globalisation debate stands on it. Bretton Woods\u2019s two institutions divided the work: the IMF guards the payments system (the lender when a country\u2019s balance threatens the whole), the IBRD — the World Bank\u2019s core — lends for reconstruction then development. The trade arm grew separately: GATT (1947) ran the tariff rounds as a provisional treaty for 48 years until the WTO opened on 1 January 1995 — and the WTO\u2019s own census counts 166 members since 30 August 2024, the trade system\u2019s widest membership ever. The reader should hold the ladder\u2019s shape: money, then trade, then the disputes that follow the trade.' },
  { kind: 'example', title: 'Run the five-giants census on one policy bundle', steps: [
    '(i) A post-war budget funds: unemployment insurance, a hospital network, free secondary schooling, a housing corporation, and public-works employment.',
    '(ii) Map the bundle: insurance answers Want; the hospitals answer Disease; the schools answer Ignorance; the housing corporation answers Squalor; the works answer Idleness — the census is complete at 5.',
    '(iii) Test the bundle\u2019s theory: every line is DEMAND-side (it pays people and builds capacity) — the Keynesian signature; none allocates by need-test alone.',
    '(iv) Hence the bundle is textbook welfare settlement: the five giants priced in one budget, each with its own instrument, all standing on the General Theory\u2019s demand floor.',
  ], answer: 'Insurance/hospitals/schools/housing/works = Want/Disease/Ignorance/Squalor/Idleness — the five-giants census at 5.' },
  { kind: 'heading', text: 'The Crisis and the Turn: Stagflation to the Washington Consensus' },
  { kind: 'para', text: 'The settlement\u2019s crisis came from the oil well. In October 1973 the OPEC embargo bit, and the crude price roughly quadrupled — from about 3 dollars to about 12 dollars a barrel by January 1974. Stagflation followed: inflation AND unemployment rising together, the pairing the Phillips-curve trade-off had declared nearly impossible, and demand-management\u2019s toolkit answered each with the other\u2019s poison. The Keynesian settlement did not fall at once; it spent the 1970s losing credibility at every miss, and the turn, when it came, came as two elections.' },
  { kind: 'callout', tone: 'warn', title: 'What stagflation actually broke', text: 'The common confusion: the oil shock did not disprove deficits forever; it broke the SPECIFIC trade-off (spend to buy employment at the price of inflation) by delivering both ills at once. The turn\u2019s policy package — Thatcher from May 1979 to November 1990 (11.5 years), Reagan from January 1981 to January 1989 (8 years) — monetarism, privatisation, deregulation — is the answer to THAT break, and Williamson\u2019s Washington Consensus (1989, 10 instruments) is its export edition. Price the sequence: shock, broken trade-off, election, doctrine, export.' },
  { kind: 'figure', caption: 'The crisis of the settlement: the 3-to-12-dollar oil step (roughly fourfold), the unmoored Phillips pairing, and the two election arrows that carried the turn.', svg: pol3DFig2({ aria: 'Stagflation turn oil 3 to 12 dollars x4 Phillips knot Thatcher 1979 to 1990 Reagan 1981 to 1989' }) },
  { kind: 'para', text: 'The turn\u2019s flagship export was the ten-instrument package John Williamson tabulated in 1989 as the Washington Consensus: fiscal discipline, re-ordered public spending, tax reform, liberal interest rates, a competitive exchange rate, trade liberalisation, open foreign investment, privatisation, deregulation, property rights. The census is 10, and the exam prices the list because it became the developing world\u2019s policy menu for a generation — the reform receipts of the 1990s, praised and protested in equal measure.' },
  { kind: 'para', text: 'Yet the turn never made the welfare state a single thing, and the varieties census is 4. The Anglo-American liberal-market model targets need through means tests and lets markets carry growth; the Rhine model runs insurance funds through employers and unions; the East Asian state-guided model put development first and welfare as growth\u2019s dividend; the Nordic social-democratic model delivers universal protection on the state\u2019s own ledger. The spending contrast prices the range: France\u2019s public social spending runs at about 31-32 percent of GDP — the OECD\u2019s top — against the United States\u2019 about 18-19 percent; both are quoted as about, never as decimals, because the accounting standards shift at the decimal\u2019s edge.' },
  { kind: 'figure', caption: 'The four-variants map on state-role and targeting axes, with the France and United States spending chips carrying the about-ranges.', svg: pol3DFig4({ aria: 'Four variants map Nordic Rhine East Asian Anglo-American with France 31 to 32 and US 18 to 19 percent chips' }) },
  { kind: 'terms', items: [
    { term: 'Aggregate demand', def: 'The economy\u2019s total spending — the General Theory\u2019s governing variable.' },
    { term: 'The five giants', def: 'Beveridge\u2019s census of Want, Disease, Ignorance, Squalor, Idleness — the welfare state\u2019s instrument-map.' },
    { term: 'Stagflation', def: 'Inflation and unemployment rising together — the pairing that broke the Phillips trade-off.' },
    { term: 'The Washington Consensus', def: 'Williamson\u2019s 1989 ten-instrument reform package; the neoliberal turn\u2019s export edition.' },
    { term: 'The varieties of capitalism', def: 'The four-model census: Anglo-American, Rhine, East Asian, Nordic.' },
  ] },
  { kind: 'heading', text: 'The Globalisation Debate: The Census and the Two Briefs' },
  { kind: 'para', text: 'Globalisation is the settlement exported: capital, goods and rules crossing borders at Bretton-Woods-built plumbing speed. The debate\u2019s empirical anchor is the World Bank\u2019s poverty census at the old 1.90-dollar line: 35.6 percent of world population below it in 1990, 10.0 percent by 2015. Recompute the headcounts and the fall gets its true size: 5.32 billion people in 1990 at 35.6 percent is about 1.89 billion poor; 7.35 billion in 2015 at 10.0 percent is about 0.74 billion — a fall of about 1.16 billion people, and 25.6 percentage points of rate. No ideology\u2019s ledger in this chapter shows a change that size.' },
  { kind: 'figure', caption: 'The poverty ladder — 35.6 percent of 5.32 billion falling to 10.0 percent of 7.35 billion — with the minus-25.6-points and minus-1.16-billion annotations, and the separate rebased 3.00-dollar chip kept visibly apart.', svg: pol3DFig3({ aria: 'Poverty ladder 35.6 percent 1.89 billion 1990 to 10.0 percent 0.74 billion 2015 minus 25.6 points rebase 3.00 chip' }) },
  { kind: 'callout', tone: 'warn', title: 'The rebase honesty: two lines, two censuses', text: 'The 2026 update reads 811 million people — roughly 1 in 10 — below the NEW 3.00-dollar line, unchanged since 2019. That line is a REBASE, not a continuation: the survey and price basis moved, so the 811-million series cannot be spliced onto the 1.90-dollar series. The examination error is to report the poverty fall and the 811-million figure as one trajectory; the honest answer carries both with their lines named.' },
  { kind: 'callout', tone: 'insight', title: 'The optimist brief, priced fairly', text: 'The optimist case runs: trade widened the market\u2019s comparative-advantage gains (the derivation\u2019s logic at planetary scale); the poverty census shows the largest fall in human history; convergence caught up whole regions. The brief is empirical, not rhetorical — it owns the 1.16-billion number and the WTO\u2019s 166-member membership as its evidence.' },
  { kind: 'callout', tone: 'insight', title: 'The critic brief, priced fairly', text: 'The critic case runs on distribution, not levels: Thomas Piketty\u2019s Capital in the Twenty-First Century (2013 in French, 2014 in English) re-centres r > g — the return on capital outrunning growth — as inequality\u2019s motor, undoing the Kuznets curve\u2019s 1955 promise that development self-corrects; the elephant curve shows the global middle and the global top both gaining while the squeezed developed-bottom swells the politics of backlash. The brief owns the rebase honesty: at the new 3.00-dollar line, 1 in 10 below it is still 811 million people.' },
  { kind: 'para', text: 'The debate\u2019s table prices five claims both ways, and the reader should refuse any collapse into one verdict: the two briefs answer DIFFERENT questions — the optimist answers "did the poor get less poor", the critic answers "did the distribution hold fair" — and a polity may answer yes to both.' },
  { kind: 'table', head: ['The claim', 'The optimist reading', 'The critic reading'], rows: [
    ['Trade widens comparative advantage', 'the two-country grid at planetary scale; both sides gain', 'the gains pool where capital already sits; r > g re-concentrates'],
    ['The poverty census falls 35.6 to 10.0', '1.16 billion people out — the largest fall ever', 'the 3.00-dollar rebase holds 811 million, unchanged since 2019'],
    ['Global rules discipline states', 'the WTO\u2019s 166 members trade under one law', 'the rules were written where the consensus was written'],
    ['Capital mobility funds development', 'the Marshall-Plan lesson scaled: money moves, rebuilds follow', 'mobile capital taxes the immobile: labour carries the adjustment'],
    ['Convergence catches nations up', 'whole regions crossed the line after 1990', 'the Kuznets promise (1955) keeps not holding; the elephant curve reports it'],
  ] },
  { kind: 'para', text: 'India\u2019s register is the exam\u2019s home ground. The LPG summer of 1991 — liberalisation, privatisation, globalisation — opened with the rupee\u2019s devaluation on 1 and 3 July and the reform statement of 24 July 1991, the year\u2019s crisis turned into the turn; and the planning architecture the turn retired is itself datable, the Planning Commission (1950) dissolved into NITI Aayog on 1 January 2015, a 65-year arc from plans to platforms. The reader prices both dates in the debate\u2019s frame: 1991 is India\u2019s inside-the-gap choice; 2015 is the ledger\u2019s instrument-change, priced a generation later.' },
  { kind: 'example', title: 'The census walk: place two policy bundles on the variants map', steps: [
    '(i) A Nordic-style parental-leave bundle: state-funded, universal entitlement, payroll-topped — the Nordic social-democratic quadrant, universalist and state-led.',
    '(ii) A flat-tax reform with a means-tested benefit floor: market-led revenue design, targeted protection — the Anglo-American liberal quadrant.',
    '(iii) Cross-check each against the spending chips: the first belongs with the about-31-to-32-percent ledger, the second with the about-18-to-19-percent one.',
    '(iv) Hence the map prices bundles, not countries: a real polity mixes quadrants, and the exam\u2019s answer names the quadrant the DOMINANT instrument occupies.',
  ], answer: 'Parental leave: Nordic social-democratic; flat tax plus means-tested floor: Anglo-American liberal.' },
  { kind: 'para', text: 'How does one answer the debate question in an examination hall? Open with the census (35.6 to 10.0, 1.89 to 0.74 billion, minus 25.6 points), give the rebase honesty in one sentence (the 3.00-dollar line holds 811 million, a different series), then run ONE claim through both briefs from the table — trade is the usual choice — and close on the two-questions point: the briefs answer different questions, and naming the question is the mark of the trained answer.' },
  { kind: 'para', text: 'Two sections of fine print complete the welfare settlement\u2019s reading before the debate closes the lesson. The insurance principle first: Beveridge\u2019s answer to Want was not charity but pooled risk \u2014 contributions in work, benefits in need, the pool large enough that no single life\u2019s misfortune breaks it. The principle explains the settlement\u2019s politics: contributors defend it as THEIR system, which is why the welfare state survived its crises better than its critics predicted, and why the turn\u2019s means-tested replacements (targeted at the poor alone) lost the contributor\u2019s veto and their political cover.' },
  { kind: 'para', text: 'The full-employment promise second: Idleness\u2019s answer was the settlement\u2019s boldest line \u2014 a job for whoever wants one, priced by the state\u2019s demand backstop. The promise tied the welfare state to the engine\u2019s performance, which is why the 1970s\u2019 double shock wounded it at its strongest point: the trade-off\u2019s break meant employment could no longer be bought at an affordable inflation, and the settlement\u2019s keystone census (Idleness answered) lost its operating basis. The reader prices the sequence once more: the oil shock\u2019s quadruple broke the keystone\u2019s arithmetic; the elections installed the turn; the export edition carried it. Fine print everywhere, one story.' },
  { kind: 'heading', text: 'The Reader\u2019s Ledger: The Settlement in Fine Print' },
  { kind: 'para', text: 'The trade system\u2019s fine print earns a paragraph, because the exam\u2019s globalisation questions stand on it. GATT\u2019s 48 years ran through named tariff rounds — the Kennedy, Tokyo and Uruguay rounds — each a negotiated step down the tariff wall; the Uruguay round (1986-1994) was the big one, broadening the rules from goods to services and intellectual property and birthing the WTO that carried them from 1 January 1995. The reader prices the system\u2019s shape: a provisional treaty grew into a permanent organisation without a single constitutional moment — 166 members since 30 August 2024 joined a ladder built one negotiated rung at a time.' },
  { kind: 'para', text: 'The IMF\u2019s crisis decade is the ledger\u2019s hardest reading. The Marshall Plan\u2019s lesson — money moves, rebuilds follow — was the 1990s\u2019 promise as the consensus rode its export wave; the Asian and Russian crises of 1997-98 turned the lender-of-last-resort into the exam\u2019s cautionary table: conditionality, the austerity clauses, the argument that the medicine deepened the fever. The reader holds both readings without collapsing them: the plumbing saved payments systems AND the terms taught the politics of emergency lending — a lesson every crisis decade since has re-graded.' },
  { kind: 'callout', tone: 'historical', title: 'A word\u2019s career: welfare state', text: 'The phrase "welfare state" entered the language as the WAR state\u2019s peace twin — the 1940s\u2019 contrast between the garrison polity and the polity that fights Want, Disease, Ignorance, Squalor and Idleness with the same seriousness. Beveridge\u2019s five giants gave the phrase its census; the NHS (5 July 1948) gave it its best-loved building; the varieties census (4) gave it its comparative grammar. The exam pays for the phrase\u2019s dates precisely because the phrase itself is datable.' },
  { kind: 'para', text: 'The poverty line\u2019s construction deserves its own pricing, because the debate\u2019s census is only as honest as the line. The 1.90-dollar figure is a purchasing-power-parity line — a basket priced across countries at real purchasing power, not an exchange-rate dollar — which is why the same line can mean different cups of grain in different cities. The 3.00-dollar rebase rebuilt the basket with newer price surveys; the census\u2019s honest reading carries the rebase\u2019s direction, as the L5 exercise drills. The reader\u2019s rule: the line is an instrument, and the instrument\u2019s calibration is part of the finding.' },
  { kind: 'para', text: 'Thatcher and Reagan are filed together by the exam and deserve their separation. The Thatcher register (May 1979 to November 1990, 11.5 years) ran monetarism against British inflation first and privatised the utilities — the ownership turn; the Reagan register (January 1981 to January 1989, 8 years) cut marginal tax rates and deregulated — the tax-and-rules turn. Both rode the same broken trade-off, but their instruments differed, and the Washington Consensus (1989, 10 instruments) is the EXPORT of both — the package priced for borrowers, not for the exporters\u2019 own economies. The reader who keeps the three registers apart (domestic doctrine, domestic instruments, export edition) answers the comparative question the exam actually sets.' },
  { kind: 'example', title: 'Recompute the oil shock\u2019s arithmetic and the settlement\u2019s break', steps: [
    '(i) Take the crude price ladder: about 3 dollars a barrel before October 1973; about 12 dollars by January 1974.',
    '(ii) Compute the multiple: 12 / 3 = 4 — the rough quadruple, the largest single energy repricing of the century.',
    '(iii) Trace the transmission: an imported input\u2019s fourfold jump is both a cost-push (inflation) and a real-income drain (unemployment\u2019s demand hole) — one shock, both needles.',
    '(iv) Hence the settlement\u2019s break is mechanical: the Phillips trade-off priced inflation as the COST of employment, and the shock delivered both without any employment bought.',
  ], answer: '12 / 3 = 4: one shock, both needles — the trade-off\u2019s arithmetic broken by an input repricing, not a theory.' },
  { kind: 'callout', tone: 'warn', title: 'The opportunity-cost error, named', text: 'The classic mark-down: reading comparative advantage as "better at something". The doctrine\u2019s grid says England may make MORE cloth AND MORE wine per unit of labour and still lose the specialisation argument on the ratios — the trade line runs on opportunity costs (100/120 = 0.83 against 90/80 = 1.13 cloth per wine), never on absolute totals. Write the ratios; the totals alone earn nothing.' },
  { kind: 'para', text: 'The consensus\u2019s critics deserve their line in the ledger, because the export edition is where the debate\u2019s politics live. Joseph Stiglitz\u2019s charge — sequencing and speed: privatisation before institutions, capital-account opening before supervision — prices the 1990s\u2019 failures as an implementation ledger, not a refutation of the instruments\u2019 content; the reader should hold that distinction, because the exam\u2019s strongest answers price HOW the 10 instruments landed, not merely whether. The consensus\u2019s own author later objected to the label\u2019s rigidity — the package was a summary, never a constitution.' },
  { kind: 'para', text: 'Why does the exam pair Beveridge with the LPG summer? Because the two dates are the settlement\u2019s two directions: 1 December 1942 is the protection ledger\u2019s founding census (five giants, one instrument each), and 24 July 1991 is the efficiency turn\u2019s Indian charter (three devaluations\u2019 fortnight, one statement). A question that asks "trace the shift from the welfare settlement to the neoliberal turn" wants exactly these two poles with their arithmetic — the giants counted, the devaluation dates named, the 65-year planning arc (1950 to NITI Aayog, 1 January 2015) closing the Indian frame.' },
  { kind: 'callout', tone: 'insight', title: 'The three-speed world, one sentence', text: 'The census behind the debate: the global floor rose fast (the 1.16-billion fall), the developed-bottom stalled (the elephant curve\u2019s flat), and the top rose fastest (r > g) — three speeds on one planet, which is why both briefs win on their own data and the polity\u2019s job is to hold both ledgers at once.' },
  { kind: 'list', marker: 'roman', items: [
    '(i) The market engine trades on opportunity-cost ratios — the two-country grid prices the law, 1817\u2019s 41-year refinement.',
    '(ii) The welfare settlement is datable: 1936 theory, 1942 census (giants = 5), 1944 plumbing (44 nations, IMF + IBRD), 1947 trade, 1948 NHS (6 years), 1952 money (about 13.3 billion dollars).',
    '(iii) The crisis is computable: 12 / 3 = 4, both needles moving, the trade-off broken, the turn elected (1979, 11.5 years; 1981, 8 years).',
    '(iv) The export edition is listable: the Washington Consensus, 10 instruments, 1989.',
    '(v) The debate is honest only as two briefs: 35.6 to 10.0 (1.89 to 0.74 billion, minus 1.16 billion people, minus 25.6 points) at 1.90 dollars, AND the 3.00-dollar rebase (811 million, about 1 in 10, flat since 2019) kept visibly apart.',
    '(vi) India\u2019s register carries its own dates: 1 and 3 July devaluations, the 24 July 1991 statement, the 1950-to-2015 planning arc.',
  ] },
  { kind: 'para', text: 'The closing drill transfers the lesson\u2019s arithmetic to the reader\u2019s own feed. A subsidy row: place it on the variants map before reading the party\u2019s label. A trade-headline: compute which side of the opportunity-cost gap the complaint sits on. A poverty statistic: ask which line, which year, which census — then price the fall or the rebase with the method this lesson pinned. Political economy is the chapter\u2019s last register because it is the one the reader will price every budget season for the rest of a voting life; the arithmetic here is the permanent instrument.' },
  { kind: 'callout', tone: 'exam', title: 'The examination register', text: 'UPSC CSE GS2: the welfare state\u2019s design and governance questions (the five giants\u2019 instrument-map maps onto the Indian schemes\u2019 register). GS3: growth, globalisation\u2019s effects, the LPG reform register with the 1991 dates and the 1950-to-2015 planning arc. UGC-NET Political Science: the political-economy unit (comparative advantage, the Washington Consensus, the varieties census). CUET: the five giants and the 44-nation Bretton Woods census as objective items. IB/A-Level Economics-Politics: the poverty census and the Piketty-Kuznets contrast as evaluation essays.' },
  { kind: 'quiz', title: 'Self-check: the political economy', items: [
    { q: 'The Beveridge Report\u2019s census of the giants on the road to reconstruction counts —', options: ['three', 'five', 'four', 'seven', 'ten'], answer: 1,
      explain: 'Five: Want, Disease, Ignorance, Squalor, Idleness. Three confuses the ecologist currents of lesson 3.3; four is the variants census; seven is the felicific calculus\u2019s dimensions (lesson 3.1); ten is Williamson\u2019s instruments.' },
    { q: 'The Bretton Woods conference of July 1944 drew —', options: ['22 nations', '33 nations', '50 nations', '11 nations', '44 nations'], answer: 4,
      explain: '44 nations signed the plumbing into being, founding the IMF and the IBRD — two institutions, one conference. The other counts belong to different ladders; 44 is the official census.' },
    { q: 'GATT (1947) governed trade until the WTO opened. The gap is —', options: ['48 years', '38 years', '58 years', '28 years', '65 years'], answer: 0,
      explain: '1995 − 1947 = 48 years, with the WTO opening 1 January 1995 and holding 166 members since 30 August 2024. The other gaps belong to other ladders (65 is the Planning-Commission-to-NITI-Aayog arc).' },
    { q: 'At the old 1.90-dollar line the poverty rate fell from 35.6 percent (1990) to 10.0 percent (2015). The fall in points is —', options: ['21.6 points', '23.6 points', '25.6 points', '20.6 points', '15.6 points'], answer: 2,
      explain: '35.6 − 10.0 = 25.6 points — and in people, 1.89 billion minus 0.74 billion is about 1.16 billion. The distractors are near-arithmetic on the wrong pairs.' },
    { q: 'Which statement about the 2026 poverty update is the honest one?', options: ['the 3.00-dollar line is a rebase — 811 million, about 1 in 10, unchanged since 2019, not the same series as 1.90', 'the 811-million figure continues the 1.90-dollar series downward', 'the 3.00-dollar line shows the same 10.0 percent rate as 2015', 'the rebase moved the poverty count to 35.6 percent again', '811 million is the 1990 headcount restated'], answer: 0,
      explain: 'The rebase honesty: a new line (3.00 dollars), a new census (811 million, about 1 in 10), flat since 2019 — a different series that cannot be spliced onto the 1.90-dollar fall. Every other option splices the two censuses.' },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Define comparative advantage in one sentence and state what makes it comparative rather than absolute.', solution: [
        'A country holds a comparative advantage in a good when it can make that good at a lower opportunity cost — fewer other goods forgone per unit — than its partner.',
        'It is comparative because the specialisation follows the RATIO (what is sacrificed per unit), not the absolute output totals: a country worse at everything still wins on one ratio.',
      ], answer: 'Lower opportunity cost, not higher absolute output — the ratio decides.' },
      { q: 'Name the five giants of the Beveridge Report and match each to its instrument.', solution: [
        'Take the census in order: Want, Disease, Ignorance, Squalor, Idleness — five.',
        'Match the instruments: social insurance against Want; the national health service against Disease; schooling against Ignorance; housing against Squalor; full-employment policy against Idleness.',
      ], figures: [{ caption: 'The five giants as a roster — each giant with its settlement instrument.', svg: pol3DSol2({ aria: 'Beveridge five giants roster Want Disease Ignorance Squalor Idleness with instruments' }) }], answer: 'Want, Disease, Ignorance, Squalor, Idleness — insurance, NHS, schooling, housing, employment.' },
    ] },
    { level: 'L2', questions: [
      { q: 'Order the welfare settlement\u2019s six rungs and give each its census: General Theory, Beveridge, Bretton Woods, GATT, NHS, Marshall Plan\u2019s end.', solution: [
        'Order the ladder: 1936 General Theory (the rescue-logic) -> 1 Dec 1942 Beveridge (the five giants) -> July 1944 Bretton Woods (44 nations; IMF + IBRD) -> 1947 GATT (the trade rules) -> 5 July 1948 NHS (Disease\u2019s answer, 6 years after Beveridge) -> 1952 Marshall Plan ends (about 13.3 billion dollars over four years).',
        'Attach the censuses: giants = 5; nations = 44; institutions = 2; brace Beveridge-to-NHS = 6 years.',
      ], answer: '1936, 1942, 1944, 1947, 1948, 1952 — giants 5, nations 44, institutions 2, brace 6 years.' },
      { q: 'Place each reform on the four-variants map: (a) a universal child allowance; (b) a means-tested housing voucher; (c) an employer-and-union health fund; (d) an export-led growth plan with welfare deferred.', solution: [
        '(a) Universal and state-funded — the Nordic social-democratic quadrant.',
        '(b) Targeted, market-carried — the Anglo-American liberal quadrant.',
        '(c) Insurance through social partners — the Rhine coordinated quadrant.',
        '(d) Development first, welfare as dividend — the East Asian state-guided quadrant.',
      ], answer: '(a) Nordic; (b) Anglo-American; (c) Rhine; (d) East Asian.' },
      { q: 'The France and United States public-social-spending contrast is written as about-ranges. State the ranges and price why the lesson refuses decimals.', solution: [
        'State the ranges: France at about 31-32 percent of GDP (the OECD\u2019s top), the United States at about 18-19 percent.',
        'Price the about-law: the two accounting standards (what counts as public, what counts as social) shift the second decimal; a precise-looking decimal would assert a precision the data does not carry.',
      ], answer: 'About 31-32 percent vs about 18-19 percent — the about-law keeps the claim honest.' },
    ] },
    { level: 'L3', questions: [
      { q: 'Recompute the poverty fall at the 1.90-dollar line: 35.6 percent of 5.32 billion (1990) against 10.0 percent of 7.35 billion (2015). Give both headcounts and the fall in people and in points.', solution: [
        'Compute the 1990 headcount: 5.32 billion x 0.356 = about 1.89 billion.',
        'Compute the 2015 headcount: 7.35 billion x 0.100 = about 0.74 billion.',
        'Take the differences: 1.89 − 0.74 = about 1.16 billion people; 35.6 − 10.0 = 25.6 points.',
      ], answer: '1.89 billion to 0.74 billion — a fall of about 1.16 billion people and 25.6 points.' },
      { q: 'The LPG summer\u2019s first fortnight carries three dates. Name them and price the sequence\u2019s logic.', solution: [
        'The rupee\u2019s devaluation came in two steps on 1 and 3 July 1991; the reform statement followed on 24 July 1991.',
        'Price the logic: the currency devalues first (the crisis\u2019s immediate arithmetic), then the statement legislates the direction (liberalisation, privatisation, globalisation) — crisis into turn in under a month.',
        'Cross-check the arc\u2019s other pole: the Planning Commission (1950) is dissolved into NITI Aayog on 1 January 2015 — 65 years from plans to platforms.',
      ], figures: [{ caption: 'The three July-1991 dates and the 65-year planning arc on one rail.', svg: pol3DSol3({ aria: 'LPG dates 1 July 3 July 24 July 1991 with NITI arc' }) }], answer: '1 July, 3 July (devaluation), 24 July 1991 (statement); 1950-to-2015 planning arc = 65 years.' },
      { q: 'Bretton Woods founded two institutions. Name both, give the conference\u2019s nation-census, and state each institution\u2019s job.', solution: [
        'The census: 44 nations, July 1944.',
        'The institutions: the IMF — guard of the payments system, lender when a country\u2019s balance threatens the whole; the IBRD (the World Bank\u2019s core) — reconstruction then development lending.',
        'Check the trade arm\u2019s separate ladder: GATT 1947 runs the rules until the WTO opens 1 January 1995 — 48 years.',
      ], figures: [{ caption: 'The trade ladder from GATT to the WTO with the 166-member marker.', svg: pol3DSol3({ aria: 'GATT 1947 to WTO 1995 with 48 year ruler and 166 members' }) }], answer: 'IMF and IBRD; 44 nations; payments-guard and development-lender.' },
    ] },
    { level: 'L4', questions: [
      { q: 'Run ONE claim from the debate table through both briefs: "Trade widens comparative advantage." Give the optimist\u2019s evidence, the critic\u2019s evidence, and the question each brief is actually answering.', solution: [
        'The optimist\u2019s evidence: the two-country grid\u2019s logic at planetary scale plus the poverty census — 1.16 billion people out at the 1.90-dollar line between 1990 and 2015.',
        'The critic\u2019s evidence: r > g (Piketty, 2013/2014) re-concentrates the gains where capital already sits; the elephant curve shows the squeezed developed-bottom; the rebase holds 811 million at the 3.00-dollar line.',
        'The questions: the optimist answers "did the poor get less poor" (levels), the critic answers "did the distribution hold fair" (shares) — different questions, both answerable yes for the same world.',
      ], figures: [{ caption: 'The two-country opportunity-cost grid — the logic the optimist brief scales up.', svg: pol3DSol1({ aria: 'Comparative advantage grid England Portugal opportunity costs' }) }], answer: 'Levels fall (1.16 billion out) while shares re-concentrate (r > g) — the briefs answer different questions.' },
      { q: 'Price the 1991 devaluation\u2019s political economy: why devalue FIRST and legislate SECOND, and what the sequence tells the reader about crisis-driven reform.', solution: [
        'Devaluation first: the reserves crisis forces the price signal immediately — the 1 and 3 July steps are the arithmetic of running out, not a doctrine.',
        'Legislation second: the 24 July statement converts the forced adjustment into a direction (liberalisation, privatisation, globalisation) — the doctrine rides the crisis.',
        'Hence the sequence teaches crisis-driven reform\u2019s shape: the market\u2019s emergency arithmetic opens the window, the statement builds through it — and the 65-year planning arc\u2019s end (NITI Aayog, 2015) shows the direction held.',
      ], answer: 'Crisis forces the price (1+3 July); the doctrine rides the window (24 July); the arc holds 65 years.' },
      { q: 'State precisely what stagflation broke and what it did NOT break, using the Phillips trade-off as the hinge.', solution: [
        'What it broke: the specific trade-off — demand-management bought employment at inflation\u2019s price; stagflation delivered both ills together (the October 1973 embargo, the crude price roughly quadrupling from about 3 to about 12 dollars by January 1974), so the toolkit\u2019s one lever moved both needles the wrong way.',
        'What it did NOT break: the General Theory\u2019s core (aggregate demand governs employment) — recessions still answered demand; what changed was the settlement\u2019s PRICE (its inflation cost), and the elections of 1979 and 1981 installed the answer.',
        'Hence the turn is a settlement-change, not a refutation: monetarism, privatisation, deregulation — and Williamson\u2019s ten instruments as the 1989 export edition.',
      ], answer: 'The trade-off broke (both ills together); demand-theory survived — the settlement changed, not the science.' },
    ] },
    { level: 'L5', questions: [
      { q: 'Separate the Kuznets curve (1955) from the elephant curve as optimism\u2019s frame and its audit.', solution: [
        'The Kuznets curve (1955) is the frame: development first widens inequality, then self-corrects as growth spreads — the promise that made the engine\u2019s export look self-repairing.',
        'The elephant curve is the audit: plotting the global distribution\u2019s income gains 1988-2008, it shows the emerging-middle and the global top rising while the developed-bottom flattens — the promise\u2019s data-refusal.',
        'Hence the pairing prices the debate\u2019s arc: Kuznets optimises the claim, the elephant reports the shares — and Piketty\u2019s r > g supplies the mechanism the audit needed.',
      ], answer: 'Kuznets promises self-correction; the elephant curve refuses the promise\u2019s data; r > g explains it.' },
      { q: 'Price the rebase honesty as an examination skill: two series, one headline. State the rule and apply it to a fresh case.', solution: [
        'The rule: when a statistical line is rebased, the new series cannot be spliced onto the old — carry both with their lines named, never report one as the other\u2019s continuation.',
        'Apply to the case at hand: the 1.90-dollar fall (35.6 to 10.0, 1.16 billion people out) is one series; the 3.00-dollar rebase (811 million, about 1 in 10, unchanged since 2019) is another — the honest answer names both.',
        'Fresh case: a poverty line revised upward by a richer-country basket would show MORE poor, not a worsening world — the direction of the rebase must be carried with the number.',
      ], answer: 'Never splice a rebase: name both lines, carry both censuses, state the rebase\u2019s direction.' },
    ] },
    { level: 'L6', questions: [
      { q: 'Design a fifth variant for the welfare map and defend its quadrant placement against the four existing models.', solution: [
        'Construct: a digital-delivery welfare model — universal identification, cash transfers targeted by real-time data, minimal in-kind services.',
        'Place it: state-led in delivery (the Nordic pole) but targeted in coverage (the Anglo-American pole) — the design sits BETWEEN quadrants, which is the argument for a fifth row.',
        'Defend against each: against Nordic — it refuses universal entitlements in kind; against Anglo-American — it refuses market-carried insurance; against Rhine — it bypasses the social partners; against East Asian — it is not growth-deferred.',
        'Hence the fifth variant earns its quadrant only if the map\u2019s axes (state role, targeting) gain a data-governance axis — the design exercise is really an axes-critique.',
      ], answer: 'Digital-delivery welfare sits between the poles; it earns a row only by adding a data-governance axis.' },
      { q: 'Reconcile r > g with the poverty fall: how can the return on capital outrun growth while 1.16 billion people cross the line? Construct the consistent position.', solution: [
        'Hold the two facts apart by the question each answers: the poverty census is LEVELS (who is below the line), r > g is SHARES (who holds the growth\u2019s distribution).',
        'Construct: growth can lift absolute incomes everywhere (the fall happens) while the surplus concentrates (the share polarises) — both true, because the fall measures the floor and r > g measures the tilt.',
        'Price the consistency-checks: the rebase honesty supports the floor\u2019s story (811 million remain at the higher line); the elephant curve supports the tilt\u2019s (the developed-bottom flat).',
        'Hence the reconciliation: the optimist owns the floor, the critic owns the tilt — a polity that wants both falling needs redistribution alongside growth, which is exactly the welfare chapter\u2019s design problem.',
      ], answer: 'Floor and tilt are different ledgers: levels fell 1.16 billion, shares tilted by r > g — both true, jointly demanding growth AND redistribution.' },
    ] },
  ] },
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

export const lessonPol3B: Lesson = {
  id: 'pol-socialism-and-its-variants',
  number: '3.2',
  title: 'Socialism and Its Variants',
  concepts: [
    'utopian socialism',
    'scientific socialism',
    'surplus value',
    'class struggle',
    'revisionism',
    'social democracy',
    'democratic centralism',
    'the Gotha formula',
  ],
  objectives: [
    'reconstruct the socialist lineage from the 1813 blueprint decade to the 1917 rupture and the 1959/1995 revisions',
    'derive surplus value from the labour theory of value and compute the rate on fresh numbers',
    'state the Gotha two-phase formula and price the distance between the Manifesto and Capital',
    'run the revisionist fork: Bernstein against rupture, Erfurt to Bad Godesberg, Clause IV 1918 to 1995',
    'classify any programme line by the five-variant table of ownership, route and state',
  ],
  prerequisites: ['pol-equality-social-justice', 'pol-state-and-sovereignty'],
  sources: ['pol-ch03-ground'],
  blocks: pol3BBlocks,
}

export const lessonPol3C: Lesson = {
  id: 'pol-feminism-ecologism-newer-currents',
  number: '3.3',
  title: 'Feminism, Ecologism, the Newer Currents',
  concepts: ['the first wave', 'the personal is the political', 'intersectionality', 'deep ecology', 'shallow ecology', 'sustainable development', 'the politics of recognition'],
  objectives: [
    'place the suffrage chronology 1848-1928 with every gap computed on the ladder',
    'state the three waves\u2019 axes and classify any demand onto its wave',
    'derive the shallow-to-deep move in ecologism and apply it to fresh cases',
    'walk the climate regime ladder from Silent Spring to Paris with the two lag gaps',
    'run the comparative table over feminism, ecologism, fundamentalism and multiculturalism',
    'price the Indian register — Chipko and Reni — as ecologism\u2019s livelihood politics',
  ],
  prerequisites: ['pol-equality-social-justice', 'pol-secularism-nationalism'],
  sources: ['pol-ch03-ground'],
  blocks: pol3CBlocks,
}

export const lessonPol3D: Lesson = {
  id: 'pol-political-economy-globalisation',
  number: '3.4',
  title: 'The Political Economy: Capitalism, the Welfare State and Globalisation',
  concepts: ['comparative advantage', 'the General Theory', 'the Beveridge report', 'Bretton Woods', 'stagflation', 'the Washington Consensus', 'the globalisation debate'],
  objectives: [
    'derive Ricardo\u2019s comparative advantage from the two-country grid and price the trade line',
    'walk the welfare settlement from the General Theory to the NHS with the five giants census',
    'compute the Bretton-Woods-to-WTO ladder and the 166-member census',
    'recompute the poverty fall (35.6 to 10.0, 1.89 to 0.74 billion) and keep the 3.00-dollar rebase honest',
    'place any policy bundle on the four-variants map and defend the placement',
    'run the optimist and critic briefs on the globalisation debate without collapsing them',
  ],
  prerequisites: ['pol-state-and-sovereignty', 'pol-rights-and-citizenship'],
  sources: ['pol-ch03-ground'],
  blocks: pol3DBlocks,
}


export const chapter3: Chapter = {
  number: 3,
  slug: 'ideologies-and-the-economy',
  title: 'Ideologies and the Political Economy',
  summary:
    'The ideologies’ register taught as four live arguments: liberalism and conservatism (the family tree from Hobbes’s 1651 Leviathan through Locke’s 1689 consent turn and Smith’s 1776 engine to Rawls’s 1971 veil and Nozick’s 1974 entitlement chain, Burke’s four dispositions and the New Right fusion); socialism and its variants (the utopian trio, Marx’s surplus-value machine at 8−4=4 hours and the 50% share, the 1848 Manifesto’s 178th year, Bernstein’s 1899 evolution against the rupture, the Erfurt-1891-to-Bad-Godesberg-1959 68-year landing, Clause IV’s 1918→1995 revision, the Leninist register with the 13-day October slip); feminism, ecologism and the newer currents (the 72-year suffrage brace 1848→1920, the three waves’ census, Carson 1962 to the Paris 328-day ladder with the 17/169 SDG census, shallow vs deep on Naess’s 1973 split, Chipko 1973 and the Reni 26 March 1974 embrace); and the political economy (Ricardo’s 1817 comparative-advantage grid priced on opportunity costs, the welfare settlement’s six-rung ladder 1936→1952 with Beveridge’s five giants and Bretton Woods’s 44 nations, the 3-to-12-dollar quadruple that broke the Phillips trade-off, the Washington Consensus’s 10 instruments, and the globalisation debate at the poverty census 35.6%→10.0% — 1.16 billion people out — with the 3.00-dollar rebase honesty).',
  status: 'complete',
  lessons: [lessonPol3A, lessonPol3B, lessonPol3C, lessonPol3D],
}
