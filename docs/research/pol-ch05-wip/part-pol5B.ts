import type { Lesson } from '../../../src/data/library/types'

// LockIn Library — Political Science, chapter 5, lesson 5.2 (seat B, RUN 36)
// 'Executives and Leadership' — the political reading of the executive.
// House slate palette only; shared SVG helpers below; engine checks live in v-pol5B.ts.

const c5B = { ink:'#1e293b', mid:'#64748b', teal:'#059669', tealInk:'#334155', amber:'#d97706', orange:'#7c3aed', red:'#dc2626', green:'#2563eb', panel:'#e2e8f0', panel2:'#e2e8f0', sep:'#94a3b8', faint:'#94a3b8', white:'#ffffff', paper:'#ffffff' }
const f5B = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r5B = (n: number) => Math.round(n * 100) / 100

const pol5BTxt = (x: number, y: number, s: string, size = 12.5, color: string = c5B.ink, anchor = 'middle', weight = '600') =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r5B(x)}" y="${r5B(y)}" font-family="${f5B}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const pol5BLine = (x1: number, y1: number, x2: number, y2: number, color: string = c5B.ink, w = 2.4, dash?: string) =>
  `<line x1="${r5B(x1)}" y1="${r5B(y1)}" x2="${r5B(x2)}" y2="${r5B(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const pol5BDot = (x: number, y: number, color: string = c5B.ink, r = 4) =>
  `<circle cx="${r5B(x)}" cy="${r5B(y)}" r="${r}" fill="${color}"/>`

const pol5BRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string = c5B.white, stroke: string = c5B.ink, sw = 1.8) =>
  `<rect x="${r5B(x)}" y="${r5B(y)}" width="${r5B(w)}" height="${r5B(h)}" rx="${r5B(rad)}" ry="${r5B(rad)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol5BRect = (x: number, y: number, w: number, h: number, fill: string = c5B.white, stroke: string = c5B.ink, sw = 1.8, rad = 0) =>
  `<rect x="${r5B(x)}" y="${r5B(y)}" width="${r5B(w)}" height="${r5B(h)}" rx="${r5B(rad)}" ry="${r5B(rad)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol5BArrow = (x1: number, y1: number, x2: number, y2: number, color: string = c5B.ink, w = 2.4) => {
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  const bx = x2 - ux * 10
  const by = y2 - uy * 10
  const px = -uy * 4.6
  const py = ux * 4.6
  return pol5BLine(x1, y1, bx, by, color, w) +
    `<polygon points="${r5B(x2)},${r5B(y2)} ${r5B(bx + px)},${r5B(by + py)} ${r5B(bx - px)},${r5B(by - py)}" fill="${color}"/>`
}

const pol5BBadge = (x: number, y: number, n: string, ring: string) =>
  `<circle cx="${r5B(x)}" cy="${r5B(y)}" r="9.5" fill="${c5B.white}" stroke="${ring}" stroke-width="2.2"/>` +
  pol5BTxt(x, y + 4, n, 11, c5B.ink, 'middle', '700')

const pol5BSvg = (w: number, h: number, label: string, body: string) =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`

// Figure 1 — the two models side by side: fused vs separated
const pol5BFig1 = ({ aria }: { aria: string }): string => {
  const P = c5B
  let b = ''
  b += pol5BTxt(196, 26, 'Parliamentary: the fused model', 13.5, P.ink, 'middle', '700')
  b += pol5BTxt(584, 26, 'Presidential: the separated model', 13.5, P.ink, 'middle', '700')
  b += pol5BRrect(16, 44, 360, 244, 10, P.white, P.sep, 1.6)
  b += pol5BBadge(34, 60, '1', P.teal)
  b += pol5BRrect(116, 54, 160, 40, 8, P.white, P.teal, 2)
  b += pol5BTxt(196, 70, 'Head of state', 11.5, P.tealInk)
  b += pol5BTxt(196, 85, 'the dignified part', 10.5, P.mid)
  b += pol5BLine(196, 94, 196, 126, P.mid, 1.8, '4 4')
  b += pol5BTxt(196, 113, 'appoints the leader the house will accept', 10.5, P.mid)
  b += pol5BRrect(36, 128, 320, 146, 8, P.panel, P.ink, 2)
  b += pol5BTxt(196, 146, 'Legislature: the house of the people', 11.5, P.ink)
  b += pol5BRrect(66, 158, 260, 44, 6, P.white, P.teal, 2)
  b += pol5BTxt(196, 176, 'Prime Minister and cabinet', 11.5, P.tealInk)
  b += pol5BTxt(196, 192, 'the efficient secret sits inside', 10.5, P.mid)
  b += pol5BArrow(100, 204, 100, 240, P.ink, 2.2)
  b += pol5BArrow(292, 240, 292, 204, P.ink, 2.2)
  b += pol5BTxt(196, 224, 'sustains and can dismiss', 10.5, P.mid)
  b += pol5BTxt(196, 262, 'fusion: the ministry lives in the house', 11, P.tealInk)
  b += pol5BRrect(404, 44, 360, 244, 10, P.white, P.sep, 1.6)
  b += pol5BBadge(422, 60, '2', P.amber)
  b += pol5BRrect(428, 88, 130, 48, 8, P.white, P.amber, 2)
  b += pol5BTxt(493, 106, 'President', 11.5, P.ink)
  b += pol5BTxt(493, 122, 'fixed term, own vote', 10.5, P.mid)
  b += pol5BRrect(606, 88, 140, 48, 8, P.white, P.green, 2)
  b += pol5BTxt(676, 106, 'Congress', 11.5, P.ink)
  b += pol5BTxt(676, 122, 'fixed term, own vote', 10.5, P.mid)
  b += pol5BArrow(562, 104, 602, 104, P.mid, 2)
  b += pol5BArrow(602, 124, 562, 124, P.mid, 2)
  b += pol5BRrect(428, 162, 318, 52, 8, P.panel, P.mid, 1.4)
  b += pol5BTxt(587, 180, 'neither hires nor fires the other', 10.5, P.ink)
  b += pol5BTxt(587, 196, 'checks run through money, courts, impeachment', 10.5, P.mid)
  b += pol5BTxt(584, 240, 'the president is both head of state and head of government', 10.5, P.amber)
  b += pol5BTxt(196, 310, 'confidence link: the house makes and unmakes ministries', 10.5, P.tealInk)
  b += pol5BTxt(584, 310, 'two mandates: dismissal only through impeachment', 10.5, P.amber)
  return pol5BSvg(780, 330, aria, b)
}

// Figure 2 — the Indian executive chain, Articles 52, 53, 74, 75(3), 76, and the cap
const pol5BFig2 = ({ aria }: { aria: string }): string => {
  const P = c5B
  let b = ''
  const chain = [
    { x: 16, ring: P.orange, t: 'Article 52', l1: 'The President of India', l2: 'head of state of the union' },
    { x: 206, ring: P.orange, t: 'Article 53', l1: 'Executive power of the union', l2: 'vested in the President' },
    { x: 396, ring: P.teal, t: 'Article 74', l1: 'Council of Ministers', l2: 'aids and advises the President' },
    { x: 586, ring: P.teal, t: 'Article 75(3)', l1: 'Collective responsibility', l2: 'to the Lok Sabha' },
  ]
  chain.forEach((c, i) => {
    b += pol5BRrect(c.x, 62, 164, 74, 8, P.white, c.ring, 2)
    b += pol5BBadge(c.x + 14, 62, String(i + 1), c.ring)
    b += pol5BTxt(c.x + 82, 86, c.t, 12, P.ink, 'middle', '700')
    b += pol5BTxt(c.x + 82, 104, c.l1, 10.5, P.tealInk)
    b += pol5BTxt(c.x + 82, 120, c.l2, 10.5, P.mid)
  })
  b += pol5BArrow(182, 99, 204, 99, P.ink, 2.2)
  b += pol5BArrow(372, 99, 394, 99, P.ink, 2.2)
  b += pol5BArrow(562, 99, 584, 99, P.ink, 2.2)
  b += pol5BArrow(668, 138, 668, 166, P.amber, 2.2)
  b += pol5BRrect(300, 168, 380, 58, 10, P.panel, P.amber, 2)
  b += pol5BTxt(490, 188, '91st Amendment, 2003: ministers at most 15% of the Lok Sabha', 11, P.ink, 'middle', '700')
  b += pol5BTxt(490, 206, '543 seats × 0.15 = 81.45, so at most 81 ministers', 11, P.tealInk)
  b += pol5BRrect(16, 240, 360, 50, 8, P.white, P.teal, 1.8)
  b += pol5BTxt(196, 260, 'Article 76: the Attorney-General', 11.5, P.tealInk)
  b += pol5BTxt(196, 278, 'Article 88: right to speak in either House, no vote', 10.5, P.mid)
  b += pol5BRrect(404, 240, 360, 50, 8, P.white, P.green, 1.8)
  b += pol5BTxt(584, 260, '70th Amendment, 1992: the college widens', 11.5, P.ink)
  b += pol5BTxt(584, 278, 'Delhi and Puducherry join the Article 54 college', 10.5, P.mid)
  b += pol5BTxt(390, 322, 'power flows down the chain; responsibility flows back up to the house', 11, P.ink)
  return pol5BSvg(780, 340, aria, b)
}

// Figure 3 — the impeachment flow with the census and the Nixon note
const pol5BFig3 = ({ aria }: { aria: string }): string => {
  const P = c5B
  let b = ''
  b += pol5BRrect(230, 40, 260, 62, 8, P.white, P.amber, 2)
  b += pol5BBadge(248, 40, '1', P.amber)
  b += pol5BTxt(360, 62, 'House: simple majority votes', 11.5, P.ink)
  b += pol5BTxt(360, 80, 'impeachment is the indictment, not the verdict', 10.5, P.mid)
  b += pol5BArrow(360, 104, 360, 128, P.ink, 2.2)
  b += pol5BRrect(230, 130, 260, 62, 8, P.white, P.orange, 2)
  b += pol5BBadge(248, 130, '2', P.orange)
  b += pol5BTxt(360, 152, 'Senate sits as a court', 11.5, P.ink)
  b += pol5BTxt(360, 170, 'two-thirds of senators must convict', 10.5, P.mid)
  b += pol5BArrow(360, 194, 360, 218, P.ink, 2.2)
  b += pol5BRrect(230, 220, 260, 62, 8, P.white, P.teal, 2)
  b += pol5BBadge(248, 220, '3', P.teal)
  b += pol5BTxt(360, 242, 'conviction removes at once', 11.5, P.ink)
  b += pol5BTxt(360, 260, 'the vice-president succeeds', 10.5, P.mid)
  b += pol5BLine(360, 284, 360, 300, P.sep, 1.6)
  b += pol5BRrect(20, 300, 680, 52, 8, P.white, P.sep, 1.4)
  b += pol5BTxt(360, 322, 'conviction has never reached two-thirds: the gate is real but rare', 11, P.ink)
  b += pol5BTxt(360, 340, 'House impeaches by simple majority; Senate convicts by two-thirds; removal only on conviction', 10.5, P.mid)
  b += pol5BRrect(20, 60, 190, 130, 10, P.panel, P.mid, 1.6)
  b += pol5BTxt(115, 84, 'The near-miss', 12, P.mid, 'middle', '700')
  b += pol5BTxt(115, 104, 'Nixon resigned in', 10.5, P.ink)
  b += pol5BTxt(115, 120, 'August 1974, before', 10.5, P.ink)
  b += pol5BTxt(115, 136, 'the full House voted', 10.5, P.ink)
  b += pol5BTxt(115, 162, 'no fifth impeachment', 10.5, P.mid)
  b += pol5BLine(212, 125, 228, 100, P.mid, 1.4, '3 3')
  b += pol5BRrect(510, 60, 190, 130, 10, P.panel, P.red, 2)
  b += pol5BTxt(605, 84, 'The census so far', 12, P.red, 'middle', '700')
  b += pol5BTxt(605, 104, 'impeached: Johnson, 1868', 10.5, P.ink)
  b += pol5BTxt(605, 120, 'Clinton, 1998', 10.5, P.ink)
  b += pol5BTxt(605, 136, 'Trump, 2019 and 2021', 10.5, P.ink)
  b += pol5BTxt(605, 162, '4 impeached, 0 removed', 12, P.red, 'middle', '700')
  return pol5BSvg(720, 380, aria, b)
}

// Figure 4 — cohabitation timeline on the president and prime minister tracks
const pol5BFig4 = ({ aria }: { aria: string }): string => {
  const P = c5B
  let b = ''
  const X = (yr: number) => 50 + (yr - 1958) * (690 / 64)
  const bands = [
    { a: 1986, z: 1988, lab: '1986 to 1988', name: 'Mitterrand with Chirac', ly: 92 },
    { a: 1993, z: 1995, lab: '1993 to 1995', name: 'Mitterrand with Balladur', ly: 108 },
    { a: 1997, z: 2002, lab: '1997 to 2002', name: 'Chirac with Jospin', ly: 92 },
  ]
  for (const d of bands) {
    const x1 = X(d.a)
    const x2 = X(d.z)
    b += pol5BRect(x1, 128, x2 - x1, 94, P.panel, P.panel, 0, 2)
    b += pol5BLine(x1, 128, x1, 222, P.amber, 1.4, '3 3')
    b += pol5BLine(x2, 128, x2, 222, P.amber, 1.4, '3 3')
    const cx = (x1 + x2) / 2
    b += pol5BTxt(cx, d.ly, d.lab, 10.5, P.ink, 'middle', '700')
    b += pol5BLine(cx, d.ly + 8, cx, 128, P.amber, 1.2, '2 3')
  }
  b += pol5BLine(X(1962), 70, X(1962), 250, P.green, 1.6, '2 4')
  b += pol5BTxt(155, 66, 'direct election of the president since the 1962 referendum', 10.5, P.green, 'start')
  b += pol5BTxt(50, 66, 'the Fifth Republic', 10.5, P.mid, 'start')
  b += pol5BLine(40, 175, 750, 175, P.ink, 2.4)
  b += pol5BLine(50, 140, 740, 140, P.sep, 1.2, '2 5')
  b += pol5BLine(50, 210, 740, 210, P.sep, 1.2, '2 5')
  b += pol5BTxt(8, 144, 'President', 11, P.orange, 'start')
  b += pol5BTxt(8, 214, 'Prime Minister', 11, P.teal, 'start')
  const ticks = [1958, 1962, 1981, 1986, 1993, 1997, 2002, 2022]
  for (const yr of ticks) {
    b += pol5BLine(X(yr), 171, X(yr), 179, P.mid, 1.6)
    b += pol5BTxt(X(yr), 193, String(yr), 10.5, P.mid)
  }
  b += pol5BTxt(X(1963), 140, 'de Gaulle', 10.5, P.orange)
  b += pol5BTxt(X(1987), 140, 'Mitterrand 1981 to 1995', 10.5, P.orange)
  b += pol5BTxt(X(2001), 140, 'Chirac 1995 to 2007', 10.5, P.orange)
  b += pol5BTxt(X(2012), 140, 'presidents since 2007', 10.5, P.orange)
  b += pol5BTxt(X(1968), 214, 'founding prime ministers', 10.5, P.teal)
  b += pol5BTxt(X(2005), 214, 'majority prime ministers', 10.5, P.teal)
  for (const d of bands) {
    const cx = (X(d.a) + X(d.z)) / 2
    b += pol5BLine(cx, 222, cx, d.name === 'Mitterrand with Balladur' ? 258 : 238, P.mid, 1.2, '2 3')
    b += pol5BTxt(cx, d.name === 'Mitterrand with Balladur' ? 272 : 252, d.name, 10.5, P.tealInk)
  }
  b += pol5BTxt(390, 316, 'after 2002 the five-year presidential term aligned the two calendars and cohabitation faded', 10.5, P.mid)
  return pol5BSvg(780, 340, aria, b)
}

// Solution figure 1 — the four-contrast matrix
const pol5BSol1 = ({ aria }: { aria: string }): string => {
  const P = c5B
  let b = ''
  b += pol5BRrect(20, 36, 680, 196, 8, P.white, P.ink, 1.8)
  b += pol5BTxt(135, 54, 'Structural contrast', 12, P.ink, 'middle', '700')
  b += pol5BTxt(365, 54, 'Parliamentary', 12, P.teal, 'middle', '700')
  b += pol5BTxt(590, 54, 'Presidential', 12, P.amber, 'middle', '700')
  b += pol5BLine(20, 64, 700, 64, P.sep, 1.4)
  b += pol5BLine(250, 36, 250, 232, P.sep, 1.4)
  b += pol5BLine(480, 36, 480, 232, P.sep, 1.4)
  b += pol5BLine(20, 106, 700, 106, P.sep, 1.4)
  b += pol5BLine(20, 148, 700, 148, P.sep, 1.4)
  b += pol5BLine(20, 190, 700, 190, P.sep, 1.4)
  const rows = [
    { c: 85, ring: P.teal, lab: 'Fusion of powers', pl: 'ministry sits inside the house', pr: 'executive elected apart' },
    { c: 127, ring: P.green, lab: 'Responsibility', pl: 'collective, to the house', pr: 'individual, to voters and courts' },
    { c: 169, ring: P.amber, lab: 'Terms', pl: 'flexible, ends on lost confidence', pr: 'fixed for the elected span' },
    { c: 211, ring: P.orange, lab: 'Heads of state and government', pl: 'dignity held by a separate head', pr: 'one person wears both hats' },
  ]
  for (const r of rows) {
    b += pol5BBadge(36, r.c, String(rows.indexOf(r) + 1), r.ring)
    b += pol5BTxt(52, r.c + 4, r.lab, 11, P.ink, 'start', '700')
    b += pol5BTxt(365, r.c + 4, r.pl, 10.5, P.tealInk)
    b += pol5BTxt(590, r.c + 4, r.pr, 10.5, P.ink)
  }
  b += pol5BTxt(360, 256, 'the hybrid answers each row partly: fixed president, flexible prime minister, divided heads', 10.5, P.mid)
  return pol5BSvg(720, 274, aria, b)
}

// Solution figure 2 — the council of ministers cap computation and the three tiers
const pol5BSol2 = ({ aria }: { aria: string }): string => {
  const P = c5B
  let b = ''
  b += pol5BRrect(20, 56, 110, 62, 8, P.white, P.orange, 2)
  b += pol5BTxt(75, 84, '543', 16, P.ink, 'middle', '700')
  b += pol5BTxt(75, 104, 'elected seats', 10.5, P.mid)
  b += pol5BTxt(146, 92, '×', 15, P.ink, 'middle', '700')
  b += pol5BRrect(162, 56, 150, 62, 8, P.white, P.amber, 2)
  b += pol5BTxt(237, 84, '15%', 16, P.ink, 'middle', '700')
  b += pol5BTxt(237, 104, '91st Amendment cap', 10.5, P.mid)
  b += pol5BTxt(328, 92, '=', 15, P.ink, 'middle', '700')
  b += pol5BRrect(344, 56, 110, 62, 8, P.white, P.mid, 2)
  b += pol5BTxt(399, 84, '81.45', 16, P.ink, 'middle', '700')
  b += pol5BTxt(399, 104, 'exact product', 10.5, P.mid)
  b += pol5BArrow(458, 87, 488, 87, P.ink, 2.2)
  b += pol5BRrect(492, 56, 208, 62, 8, P.white, P.teal, 2.4)
  b += pol5BTxt(596, 84, '81 ministers', 14, P.teal, 'middle', '700')
  b += pol5BTxt(596, 104, 'the ceiling, read downward', 10.5, P.mid)
  b += pol5BTxt(360, 142, 'why floor, not round: the cap is a ceiling on people, and 82 would breach it', 10.5, P.mid)
  b += pol5BRrect(20, 168, 216, 64, 8, P.white, P.teal, 1.8)
  b += pol5BTxt(128, 190, 'Tier 1: cabinet ministers', 11, P.tealInk, 'middle', '700')
  b += pol5BTxt(128, 208, 'the inner ring of the ministry', 10.5, P.mid)
  b += pol5BRrect(252, 168, 216, 64, 8, P.white, P.green, 1.8)
  b += pol5BTxt(360, 190, 'Tier 2: ministers of state', 11, P.ink, 'middle', '700')
  b += pol5BTxt(360, 208, 'the middle ring', 10.5, P.mid)
  b += pol5BRrect(484, 168, 216, 64, 8, P.white, P.orange, 1.8)
  b += pol5BTxt(592, 190, 'Tier 3: deputy ministers', 11, P.ink, 'middle', '700')
  b += pol5BTxt(592, 208, 'the outer ring', 10.5, P.mid)
  b += pol5BTxt(360, 262, 'the 15% cap counts all three tiers together under Article 75(1A)', 11.5, P.ink, 'middle', '700')
  b += pol5BTxt(360, 284, 'the Prime Minister counts inside the same ceiling', 10.5, P.mid)
  return pol5BSvg(720, 300, aria, b)
}

// Solution figure 3 — the Article 54 electoral college and the Article 55 value
const pol5BSol3 = ({ aria }: { aria: string }): string => {
  const P = c5B
  let b = ''
  b += pol5BArrow(232, 91, 266, 140, P.mid, 2)
  b += pol5BArrow(232, 213, 266, 178, P.mid, 2)
  b += pol5BArrow(472, 140, 506, 91, P.mid, 2)
  b += pol5BArrow(472, 178, 506, 213, P.mid, 2)
  b += pol5BRrect(270, 120, 200, 78, 10, P.panel, P.orange, 2.2)
  b += pol5BBadge(292, 124, '1', P.orange)
  b += pol5BTxt(370, 150, 'The Article 54 college', 12.5, P.ink, 'middle', '700')
  b += pol5BTxt(370, 168, 'elects the President of India', 10.5, P.tealInk)
  b += pol5BTxt(370, 186, 'one vote per elector', 10.5, P.mid)
  b += pol5BRrect(20, 56, 210, 70, 8, P.white, P.teal, 2)
  b += pol5BBadge(38, 58, '4', P.teal)
  b += pol5BTxt(125, 82, 'Elected members of Parliament', 11, P.tealInk, 'middle', '700')
  b += pol5BTxt(125, 100, 'both Houses, elected seats only', 10.5, P.mid)
  b += pol5BRrect(20, 178, 210, 70, 8, P.white, P.green, 2)
  b += pol5BBadge(38, 180, '5', P.green)
  b += pol5BTxt(125, 204, 'Elected MLAs of the states', 11, P.ink, 'middle', '700')
  b += pol5BTxt(125, 222, 'nominated members sit out', 10.5, P.mid)
  b += pol5BRrect(510, 56, 210, 70, 8, P.white, P.amber, 2)
  b += pol5BBadge(528, 58, '2', P.amber)
  b += pol5BTxt(615, 82, '70th Amendment, 1992', 11, P.ink, 'middle', '700')
  b += pol5BTxt(615, 100, 'Delhi and Puducherry join', 10.5, P.mid)
  b += pol5BRrect(510, 178, 210, 70, 8, P.white, P.ink, 2)
  b += pol5BBadge(528, 180, '3', P.ink)
  b += pol5BTxt(615, 202, 'Article 55 value per MLA', 11, P.ink, 'middle', '700')
  b += pol5BTxt(615, 218, 'state population divided by', 10.5, P.mid)
  b += pol5BTxt(615, 234, '(assembly seats × 1000)', 10.5, P.mid)
  b += pol5BTxt(370, 300, 'uniformity within each state and parity between states and the union: the two ideas of Article 55', 10.5, P.mid)
  return pol5BSvg(740, 316, aria, b)
}

const pol5BBlocks: any[] = [
  { kind: 'heading', text: 'The Executive: Who Commands, and Who Can Dismiss' },
  { kind: 'para', text: 'Every constitution must answer one blunt question: who is in charge between elections, and who is entitled to dismiss that person before the term runs out? The executive is the branch that answers the first half. It is the collection of offices and ministries that carry the day-to-day command of the state: directing administration, proposing law, commanding the forces and speaking for the country abroad. Legislatures deliberate and courts adjudicate, but neither can act for the state at speed; the executive can. That speed, and the discretion that comes with it, is why political science watches the executive more closely than any other branch of government.' },
  { kind: 'para', text: 'A warning about scope before the argument starts. Public Administration owns the machinery itself: the rules of business, the civil service, the anatomy of a ministry. This lesson keeps to the political question wrapped around that machinery: who heads it, on what mandate, removable by whom, and with what consequences for leadership. The political reading of the executive is a study of power and accountability, not of office manuals. Hold that boundary firmly and the two disciplines will complement rather than blur into each other.' },
  { kind: 'callout', tone: 'definition', title: 'Head of state and head of government', text: 'The head of state is the office that personifies the state: it reigns, signs, receives ambassadors, grants clemency and symbolises continuity. The head of government is the office that actually directs policy: it chooses ministers, chairs the cabinet and answers daily for outcomes. One person can wear both hats, as an American president does; two people can split them, as a British monarch and a British prime minister do. Nearly every puzzle in this lesson follows from which of these arrangements a constitution chooses.' },
  { kind: 'heading', text: "The Executive Wears Two Hats: Bagehot's Split" },
  { kind: 'para', text: 'Walter Bagehot lived fifty-one years, from 1826 to 1877, and spent them watching British government from the inside of journalism. He made The Economist into a serious paper, and in 1867, at the age of forty-one, he published The English Constitution, the short book that still frames every discussion of the executive. His method was unromantic: describe what actually happens, not what the law books claim happens. The English constitution, he argued, could only be understood by separating what it displays from what it does, and the two are strikingly different.' },
  { kind: 'para', text: 'Bagehot divided every constitution into two kinds of part. The dignified parts excite reverence and gather loyalty: they are the theatre of the state, the crown, the ceremony, the pageantry that makes obedience feel natural. The efficient parts do the actual governing: they tax, appoint, command and repeal. The pair maps neatly onto the two offices defined above: dignity clusters in the head of state, efficiency in the head of government. Confusing the two is not a small slip of vocabulary; it hides where real power sits, which is exactly what a student of politics cannot afford.' },
  { kind: 'para', text: 'His most quoted phrase names the hinge between the two. The cabinet, he wrote, is the efficient secret of the English constitution: a committee of the legislature that runs the executive. The fusion is the whole point. The body that makes the laws and the body that executes them are bound together by shared membership, so parliament can never be at war with its own government for long. Bagehot treated the American separation with disdain because it seemed to lack any connecting rod: Congress and the president could deadlock, since nothing fused them.' },
  { kind: 'callout', tone: 'historical', title: 'The book that named the machine', text: 'The English Constitution appeared in 1867, when Bagehot was forty-one; he died in 1877, at fifty-one, without seeing how far his categories would travel. Dignified and efficient parts, and the cabinet as the efficient secret, remain the standard first cut through any executive. They were observations rather than flatteries: Bagehot praised the fusion precisely because it made responsibility legible, letting voters punish a government they could actually see.' },
  { kind: 'figure', caption: 'The fused and the separated executive side by side, with the confidence link and the fixed-term contrast', svg: pol5BFig1({ aria: 'Two panels comparing the fused parliamentary executive and the separated presidential executive' }) },
  { kind: 'para', text: 'The two architectures Bagehot compared are drawn side by side in the figure above. On the left, the parliamentary model: the prime minister and cabinet sit inside the assembly box, joined to it by a confidence link that runs both ways, while the head of state floats above as the dignified part. On the right, the presidential model: the president and the legislature stand in separate boxes with fixed terms and separate mandates, and neither branch can dismiss the other. Every structural argument in the rest of this lesson is an elaboration of that left-right contrast.' },
  { kind: 'heading', text: 'Three Architectures and Four Structural Contrasts' },
  { kind: 'para', text: 'The parliamentary model fuses its executive into its legislature. Voters elect the assembly; the assembly produces a government; the leader able to command a majority becomes prime minister and picks a cabinet from the house itself. The head of state, monarch or president, appoints formally but is bound to appoint the person the house will accept. Survival is political: the government lives as long as it can win votes in the house, and dies the day it cannot. India, the United Kingdom, Germany and Japan all run on this design.' },
  { kind: 'para', text: 'The presidential model separates the two branches and lets each stand on its own mandate. Voters elect the president directly or through an electoral college, and elect the legislature separately; neither inherits legitimacy from the other. The president appoints a cabinet of outsiders who answer to the president, not to congress. Terms are fixed: a president serves out the calendar whether popular or not, and leaves early only through the heavy machinery of impeachment. The United States is the template, and much of Latin America follows it.' },
  { kind: 'para', text: 'The hybrid splits the difference by creating two executives at once. A directly elected president holds a fixed term and real powers; a prime minister responsible to the assembly runs the government of the day. The Fifth Republic of France, born in 1958, is the classic case, and its dual executive works because the constitution distributes the jobs: foreign and strategic policy lean to the president, domestic and legislative policy lean to the prime minister. Who actually dominates depends on arithmetic, on whether the president\u2019s camp also holds the assembly.' },
  { kind: 'table', caption: 'The four structural contrasts across the three architectures', head: ['Structural contrast', 'Parliamentary', 'Presidential', 'Semi-presidential'], rows: [
    ['Fusion or separation', 'Ministry sits inside the house', 'Executive stands apart from congress', 'President apart, PM inside the assembly'],
    ['Responsibility', 'Collective, to the lower house', 'Individual, to voters and courts', 'Split: PM to house, president above it'],
    ['Terms', 'Flexible, the house can end them', 'Fixed for the elected span', 'Mixed: fixed presidency, flexible house'],
    ['Heads of state and government', 'Dignity held by a separate office', 'One person wears both hats', 'Divided between the two offices'],
  ] },
  { kind: 'para', text: 'Beneath the family portraits, the comparison resolves into four clean questions, set out in the table above. First, fusion: does the ministry sit inside the legislature or beside it? Second, responsibility: does the government answer collectively as one body, or do ministers answer individually? Third, terms: can the election calendar be moved, or is it fixed? Fourth, heads: are the two offices split or combined? Ask those four questions of any constitution and it will sort itself quickly into parliamentary, presidential or hybrid.' },
  { kind: 'callout', tone: 'insight', title: 'One design question behind the four contrasts', text: 'The four contrasts are really one question asked four ways: who can hire and fire whom. Fusion plus collective responsibility plus flexible terms means the legislature hires and fires the government. Separation plus individual responsibility plus fixed terms means the voters do, and only impeachment can interrupt them. Hybrid systems split the hiring from the firing: the voters hire the president, while the assembly keeps or dismisses the prime minister. Keep this question in hand and the vocabulary stops being arbitrary.' },
  { kind: 'para', text: 'The hybrid answers the four contrasts with a deliberate mix. Its heads are divided; its presidential half has a fixed term; its parliamentary half faces flexible confidence; and its responsibility runs on two rails at once. That mix is not instability by accident; it is the design. But the mix prices in a risk the pure models never face: the two executives can be commanded by opposing majorities at the same time. What happens then has a French name, and it is the subject of a later section on cohabitation.' },
  { kind: 'heading', text: "The Parliamentary Model at Work: India's Framed Executive" },
  { kind: 'para', text: 'India\u2019s constitution opens its executive chapter with an economy worth admiring. Article 52 declares simply that there shall be a President of India. Article 53 vests the executive power of the union in that President, to be exercised by the office directly or through officers subordinate to it. On paper, then, the whole executive power of the republic flows through one head. The framers had studied both models closely, and the paper claim is deliberately sovereign; the operating rule arrives two articles later and quietly reverses its practical force.' },
  { kind: 'para', text: 'Article 74 requires a Council of Ministers with the Prime Minister at its head to aid and advise the President, who acts on that advice in exercising his functions; its second clause forbids any court even to inquire into the advice once given. Article 75 then wires accountability: ministers are appointed by the President on the Prime Minister\u2019s advice, and clause (3) makes the Council of Ministers collectively responsible to the House of the People. Executive power formally flows from the President; political power visibly flows from the Lok Sabha. Read together, the two articles manufacture a constitutional head without ever saying so.' },
  { kind: 'para', text: 'Two supporting clauses complete the design. Article 76 creates the Attorney-General, the chief law officer of the union, appointed by the President. Article 88 gives that officer, along with ministers, the right to speak in either House of Parliament and to take part in its proceedings, though never to vote. The right is a small clause with a large effect: it lets legal reasoning enter parliamentary debate directly, while keeping the office outside every headcount. The Attorney-General bridges the executive and the legislature by voice, not by vote.' },
  { kind: 'figure', caption: 'The Indian executive chain from Article 52 to Article 75(3), with the Attorney-General bridge and the 91st Amendment cap', svg: pol5BFig2({ aria: 'The Indian executive chain across Articles 52, 53, 74 and 75(3) with the 15 percent ministerial cap' }) },
  { kind: 'para', text: 'The whole chain is drawn in the figure above, from Article 52 down to the collective responsibility of Article 75(3), with the Attorney-General\u2019s bridge on one side. Read it as a loop rather than a ladder: command runs downward from the President through the Council of Ministers, while survival runs upward from the Lok Sabha back to the same Council. A ministry that loses the confidence of the house loses its life, and no discretion of the President can save it. That loop is what fusion looks like when it is written down article by article.' },
  { kind: 'derivation', title: 'From 543 seats to an 81-minister ceiling', statement: 'The 91st Amendment of 2003 caps the Council of Ministers at 15% of the strength of the Lok Sabha. Derive the working ceiling.', steps: [
    { label: 'State the rule', explanation: 'Take the text of Article 75(1A), inserted by the 91st Amendment in 2003: the Council of Ministers, Prime Minister included, may not exceed 15% of the total membership of the Lok Sabha.' },
    { label: 'Fix the strength', explanation: 'Take the strength of the house: the Lok Sabha is elected with 543 seats filled by direct election, and the clause counts that full strength.' },
    { label: 'Multiply', explanation: 'Now, multiply the two numbers: 543 × 0.15 = 81.45, so fifteen per cent of the house is 81.45 ministers.' },
    { label: 'Read the cap', explanation: 'Check what kind of number the clause demands: a cap on the size of a council of people must be a whole number, and a ceiling is read downward, because 82 would breach it.' },
    { label: 'Conclude', explanation: 'Hence the working ceiling is 81 ministers: the arithmetic of the cap is the exact product 81.45 floored to the largest whole number below it.' },
  ], result: 'The ceiling is 81 ministers: 543 × 0.15 = 81.45, read downward because the cap is a ceiling.' },
  { kind: 'para', text: 'Fusion has one known abuse: a ministry can swell until the house is stuffed with its own members. India closed that door in 2003. The 91st Amendment inserted Article 75(1A), capping the size of the Council of Ministers at 15% of the strength of the Lok Sabha, Prime Minister included, and the derivation above shows why the ceiling lands on 81. The same amendment tightened the anti-defection rules, so the cap and the defection floor were repaired in one motion: ministers could no longer be multiplied to purchase loyalty, and loyalty could no longer be sold in bulk.' },
  { kind: 'para', text: 'Fusion also built India a removal device the presidential model lacks. A ministry that cannot command the Lok Sabha can be ended in an afternoon by a no-confidence motion, and a replacement can be sworn in within the week. The United States offers no equivalent: a congress that loses patience with a president can only reach for impeachment, the slow quasi-judicial route examined below. Flexible terms versus fixed terms is therefore not a scheduling detail; it decides how a government can fall. The parliamentary route is political, fast and routine in principle; the presidential route is legal, slow and rare.' },
  { kind: 'para', text: 'The President of India is elected indirectly, and the electoral college is itself a piece of design. Under Article 54 the electors are the elected members of both Houses of Parliament and the elected members of the legislative assemblies of the states. The 70th Amendment of 1992 widened the circle: the assemblies of Delhi and Puducherry joined, so union territories with legislatures became part of the college. Article 55 then weights every vote by population, with each elected MLA of a state carrying a value equal to the state\u2019s population divided by its assembly seats multiplied by a thousand. The college mirrors people, not merely seats.' },
  { kind: 'example', title: 'One state\u2019s Article 55 arithmetic', steps: [
    'Take an illustrative state whose population is counted at 60 million and whose legislative assembly has 100 seats.',
    'Now, apply the Article 55 rule: each elected MLA of that state carries a vote value equal to the state population divided by the assembly seats multiplied by 1000.',
    'So, substitute the numbers: 60,000,000 divided by (100 × 1000) gives 60,000,000 divided by 100,000.',
    'Check the quotient: 60,000,000 over 100,000 gives exactly 600, so each MLA of the state carries a vote value of 600.',
    'Hence the design point: bigger populations spread over the same number of seats raise the value, so the college stays proportionate to people rather than to seats.',
  ], answer: 'Each MLA of the illustrative state carries a vote value of 600 in the presidential electoral college.' },
  { kind: 'callout', tone: 'exam', title: 'Where this appears in examinations', text: 'Exam-style: UPSC GS2 repeatedly pairs Article 74 and Article 75(3) with the 91st Amendment, so know the 15% cap and the ceiling of 81 ministers cold. CDS GK asks the impeachment census and the 22nd and 25th Amendments as one-mark recalls. CUET and UGC-NET Political Science favour Bagehot\u2019s dignified and efficient parts and the three French cohabitations. A-Level and IB Global Politics ask for executive comparison across regimes, which is exactly the four-contrast table of this lesson.' },
  { kind: 'heading', text: 'The Presidential Model at Work: the American Separated Executive' },
  { kind: 'para', text: 'The United States hardened its own rule by amendment. The custom of two terms, set by Washington, was broken by Franklin Roosevelt, who won four elections between 1932 and 1944. Congress responded with the 22nd Amendment, passed in 1947 and ratified on 27 February 1951: no person may be elected to the presidency more than twice, with a partial extra term allowed to a successor who has served more than half of another\u2019s term. The FDR precedent is the whole point of the text. A convention had failed, so the convention was rewritten as a constitutional limit.' },
  { kind: 'para', text: 'Succession needed the same treatment. The 25th Amendment, ratified on 10 February 1967, fixed what custom had left vague: the vice-president becomes president on a vacancy, a new vice-president is nominated to fill the office subject to majority votes in both houses of Congress, and declared disability hands power temporarily to the vice-president. Before 1967 such questions were answered by improvisation, and a vacancy could sit unfilled for years. The amendment turned the presidency\u2019s fragility into a typed procedure with numbered clauses, which is exactly what a fixed-term executive requires.' },
  { kind: 'para', text: 'Removal is the constitution\u2019s last resort, and its mechanics matter. The House of Representatives impeaches by simple majority; the Senate then sits as a court and can remove only on a two-thirds vote. Four presidents have been impeached: Andrew Johnson in 1868, Bill Clinton in 1998 and Donald Trump twice, in 2019 and 2021. None has been convicted by the Senate. Richard Nixon resigned in August 1974, before the full House could vote, so the census of impeached presidents stops at four and the count of removals stays at zero.' },
  { kind: 'figure', caption: 'The impeachment flow from House majority to Senate conviction, with the census of four impeachments and zero removals', svg: pol5BFig3({ aria: 'Impeachment flow from the House simple majority through the Senate two-thirds conviction gate' }) },
  { kind: 'para', text: 'The flow is traced in the figure above with its census. Impeachment is an indictment, not a verdict: crossing the House majority only opens the Senate\u2019s court, where the real threshold sits. The two-thirds bar has proved decisive every time the gate has been reached, which is why impeachment reads best as a brake rather than a dismissal device. The structural point stands: in a separated executive the legislature cannot simply dismiss the executive; it can only mount a quasi-judicial prosecution and hope for two-thirds of senators.' },
  { kind: 'para', text: 'The president\u2019s cabinet completes the picture, and its size is recent history. Since the Department of Homeland Security was created in November 2002 and became operational on 1 March 2003, the cabinet has counted 15 executive departments, from State and the Treasury to Veterans Affairs. Secretaries answer individually: each serves at the president\u2019s pleasure, each can be dismissed alone, and none falls because a colleague falls. Set that against Article 75(3) and the contrast is exact. Collective responsibility sinks the Indian ministry together; individual responsibility sinks American secretaries one at a time.' },
  { kind: 'heading', text: 'Cohabitation, Fixed Terms and Codified Conventions' },
  { kind: 'para', text: 'France\u2019s Fifth Republic was drafted in 1958 around a strong, indirectly elected president, and it converted that office into a direct mandate three years later. The referendum of 1962 made the president elected by the people, which permanently changed the weight of the office. The design intends a division of labour: the president leads on foreign and strategic affairs, the prime minister governs domestically on the assembly\u2019s confidence. As long as both tracks belong to the same camp, the dual executive runs smoothly and the president clearly leads.' },
  { kind: 'para', text: 'When the tracks diverge, the constitution has a name for it: cohabitation. It happened three times. From 1986 to 1988 the socialist president Mitterrand worked with the gaullist prime minister Chirac; from 1993 to 1995 Mitterrand shared the executive with Balladur; from 1997 to 2002 Chirac, by then president, governed alongside the socialist Jospin. In each episode the president kept the dignified lead and the grand commitments, while the prime minister ran domestic policy through the assembly majority. The timeline in the figure below shows how narrow those episodes sit against the Fifth Republic\u2019s whole span.' },
  { kind: 'figure', caption: 'The Fifth Republic on two tracks, with the three cohabitation bands of 1986 to 1988, 1993 to 1995 and 1997 to 2002', svg: pol5BFig4({ aria: 'Timeline of the French Fifth Republic showing three shaded cohabitation bands on president and prime minister tracks' }) },
  { kind: 'para', text: 'Cohabitation was absorbed, not fatal: no constitutional crisis attended any of the three episodes, which is a quiet tribute to the 1958 text. But the episodes pushed reform. From 2002 the presidential term was cut to five years and aligned with the assembly\u2019s calendar, so a newly elected president now faces a fresh assembly elected alongside him, and the cohabitation window narrowed sharply. The hybrid learned to schedule away its main risk, which is one working answer to the danger the four contrasts warn about.' },
  { kind: 'para', text: 'The United Kingdom tried the opposite experiment: fixing flexible terms. The Fixed-term Parliaments Act 2011 pinned general elections to five-year intervals and allowed an early election only through a two-thirds Commons vote or a defined no-confidence route. Conventions were codified too: the Cabinet Manual of 2011 wrote down practices that had never been law. The experiment lasted eleven years. The Dissolution and Calling of Parliament Act 2022 repealed the 2011 Act and restored the prime minister\u2019s traditional power to call an election, and with it the flexible term the parliamentary model prefers.' },
  { kind: 'callout', tone: 'warn', title: 'Fixed terms and presidentialism', text: 'The British repeal is a warning against grafting presidential rigidity onto parliamentary soil. Fixed terms suit a separated executive because neither branch can dismiss the other; they sit badly in a fused system where confidence is the engine of legitimacy. Between 2011 and 2022 British governments had to manufacture two-thirds majorities simply to go to the country, and the device produced improvisations no draughtsman intended. Flexible terms and fusion belong together; fixed terms and separation belong together; mixing the pairs costs realism somewhere else.' },
  { kind: 'heading', text: 'Leadership: the Charismatic Well and the Two Faces of Influence' },
  { kind: 'para', text: 'Structures decide who can be dismissed; leadership decides what dismissal is worth. Max Weber\u2019s three types of authority, met in the earlier lesson on power and its faces, place charisma at the personal extreme: authority obeyed because followers believe in the exceptional person rather than the office. Charisma is a well, not a pipeline: it dries, and Weber\u2019s own term for the conversion is the routinisation of charisma, the moment personal magic hardens into office and rule. Every executive in this lesson manages that conversion, from prime ministers produced by party rooms to presidents elected by tens of millions.' },
  { kind: 'para', text: 'James MacGregor Burns gave the modern vocabulary its shape. He lived from 1918 to 2014, ninety-six years, and published Leadership in 1978 at the age of sixty. Its central distinction separates transactional leadership, which bargains: things valued by one side are exchanged for things valued by the other, and followers are moved by their own interests. Transforming leadership, by contrast, raises followers to higher motives and a shared purpose, so that leaders and led come out of the exchange different from how they entered. The transforming and transactional pair has governed leadership studies ever since.' },
  { kind: 'callout', tone: 'insight', title: 'Why the pair maps onto the two models', text: 'The two registers suit the two architectures differently. A prime minister defending the house in a confidence vote must lift a coalition beyond bargains toward a shared account of the country, which is Burns\u2019s transforming register. A president facing Congress deals: votes for appointments, concessions for budgets, the transactional register in its purest institutional form. Neither model owns either style; but fusion creates moments that demand transformation, while separation institutionalises transaction for daily business.' },
  { kind: 'para', text: 'The two registers also explain why the same person can look like two different leaders in two different chairs. A transforming opposition leader can become a transactional coalition manager within a year of taking office, because the confidence calendar demands counting heads nightly. A transactional senator can become a transforming president, because a fixed term frees four years for appeals over the heads of congress. Structure shapes the register as much as temperament does, which is the quiet lesson of putting leadership after architecture rather than before it.' },
  { kind: 'terms', items: [
    { term: 'Head of state', def: 'The office that personifies the state, reigns rather than rules, and carries the dignified work of ceremony, signature and continuity.' },
    { term: 'Head of government', def: 'The office that directs the ministry, chairs the cabinet and answers daily for policy; the efficient head of the state machine.' },
    { term: 'Dignified part', def: 'Bagehot\u2019s name for the parts of a constitution that excite reverence and gather loyalty: the crown, the ceremony, the theatre of command.' },
    { term: 'Efficient secret', def: 'Bagehot\u2019s name for the cabinet: a committee of the legislature that runs the executive, fusing the two branches into one working whole.' },
    { term: 'Collective responsibility', def: 'The rule under Article 75(3) that the Council of Ministers swims or sinks together before the Lok Sabha; a lost confidence vote removes the whole ministry.' },
    { term: 'Individual responsibility', def: 'The presidential rule that each secretary answers personally to the president and the Senate\u2019s process, and falls alone without toppling colleagues.' },
    { term: 'Fixed term', def: 'A mandate that ends on a calendar date and survives shifts in support; breakable only through the heavy gate of impeachment.' },
    { term: 'Cohabitation', def: 'The French arrangement in which a directly elected president and an assembly-chosen prime minister come from opposing camps and must share the executive.' },
    { term: 'Transforming leadership', def: 'Burns\u2019s term for leadership that raises followers to higher motives and shared purpose; its bargaining counterpart is transactional leadership.' },
  ] },
  { kind: 'list', marker: 'roman', items: [
    'Name the two heads: is the state personified and the government directed by one office or by two?',
    'Read the four contrasts: fusion, responsibility, terms and heads, in that order.',
    'Trace the removal devices: confidence votes where terms are flexible, impeachment where terms are fixed.',
    'Compute the caps and the colleges: the 81-minister ceiling under the 15% rule, the Article 55 values of the electors.',
    'Check the leadership registers: where does the moment demand transforming appeal, and where does it demand transactional bargain?',
  ] },
  { kind: 'para', text: 'Put the lesson back together. An executive is one branch wearing, splitting or sharing two hats, and the wearing is a constitutional choice with consequences: fused systems build flexible terms and collective responsibility; separated systems build fixed terms, individual responsibility and a heavy removal gate; hybrids build both and then schedule the friction away. Bagehot\u2019s split tells you where to look, the four contrasts tell you what to compare, and the Indian and American chapters show the same choices drawn in full constitutional detail. Leadership then decides what all of it is worth: the structures hire and fire, but transforming and transactional leaders decide what actually gets done inside them.' },
  { kind: 'quiz', title: 'Quiz: the executive in five questions', items: [
    { q: 'Bagehot called the cabinet the efficient secret of the English constitution. What did he mean?', options: [
      'The cabinet kept the real work of government hidden from parliament',
      'The cabinet fused the executive and the legislature into one working whole',
      'The cabinet was a ceremonial relic admired only for its dignity',
      'The cabinet was chosen directly by the voters in general elections',
      'The cabinet administered the civil service entrance examinations',
    ], answer: 1, explain: 'Bagehot argued that the cabinet links the lawmaking machine to the law-executing machine: it is a committee of the legislature that runs the executive, which is precisely the fusion he praised. Neither ceremony nor concealment is the point; the connection between the two bodies is.' },
    { q: 'The 91st Amendment of 2003 caps the Council of Ministers at 15% of the Lok Sabha. With 543 elected seats, the ceiling is:', options: [
      '84 ministers, rounding 81.45 upward to be safe',
      '79 ministers, counting only cabinet rank',
      '82 ministers, since 81.45 rounds to the nearest whole number',
      '81 ministers, reading the ceiling downward to the whole number below 81.45',
      '90 ministers, since the cap excludes the Prime Minister',
    ], answer: 3, explain: 'A cap is a ceiling on the size of a council of people. The exact product is 543 × 0.15 = 81.45, and 82 ministers would breach it, so the largest lawful council is 81. The cap counts the Prime Minister and all three tiers of the ministry together, so no rank-based exemption exists.' },
    { q: 'Which statement states one of the four structural contrasts correctly?', options: [
      'Presidential executives face collective responsibility before the lower house',
      'Parliamentary heads of government serve fixed terms that cannot be cut short',
      'Parliamentary terms are flexible while presidential terms are fixed on a calendar',
      'Presidential systems fuse the executive and the legislature through the cabinet',
      'Semi-presidential systems abolish the office of prime minister entirely',
    ], answer: 2, explain: 'The term contrast runs flexible against fixed: a parliamentary house can end a ministry at any sitting through no-confidence, while a president serves a fixed mandate interrupted only by impeachment. The other options invert fusion, invert responsibility, or misdescribe the hybrid, which keeps both offices.' },
    { q: 'Which statement about impeachment of an American president is accurate?', options: [
      'The Senate impeaches by simple majority and the House convicts by two-thirds',
      'Four presidents have been impeached by the House and none has been removed by the Senate',
      'Nixon was impeached by the Senate and removed in August 1974',
      'Impeachment requires a ruling of the Supreme Court before the House can vote',
      'Removal requires two-thirds of the House and a simple majority of the Senate',
    ], answer: 1, explain: 'The House impeaches by simple majority: Johnson in 1868, Clinton in 1998 and Trump in 2019 and 2021 make four impeachments, and no Senate trial has reached the two-thirds needed to remove. Nixon resigned in August 1974 before the full House voted, so he was never impeached at all.' },
    { q: 'In the French Fifth Republic, cohabitation refers to a period when:', options: [
      'The president and the prime minister come from opposing camps and must share the executive',
      'The president suspends the National Assembly and rules by decree',
      'The two rounds of the presidential election are merged into one',
      'The prime minister replaces the president as head of state',
      'The Constitutional Council governs in place of both offices',
    ], answer: 0, explain: 'Cohabitation emerged when legislative elections produced a majority opposed to the elected president, as in 1986 to 1988, 1993 to 1995 and 1997 to 2002. The president keeps the dignified lead and the foreign commitments while the prime minister runs domestic government through the assembly majority.' },
  ] },
  { kind: 'exercises', title: 'Fifteen questions on executives and leadership', sets: [
    { level: 'L1', questions: [
      { q: 'Name the two parts of a constitution that Bagehot separated, and give the book and year in which he drew the line.', solution: [
        'Split the question into its two demands: the pair of parts, and the source that drew the line.',
        'Take the pair first: the dignified parts excite reverence and gather loyalty, while the efficient parts do the actual governing.',
        'Check the source: the line is drawn in The English Constitution, published in 1867 when its author was forty-one.',
        'Hence the answer is dignified versus efficient, drawn in The English Constitution of 1867.',
      ], answer: 'dignified and efficient parts, drawn in 1867' },
      { q: 'Which two offices does a semi-presidential constitution create, and which country is the classic case?', solution: [
        'Split the term: semi-presidential systems keep a popularly elected president and add a prime minister responsible to the assembly.',
        'Take the powers: the president holds a fixed term and the strategic brief, while the prime minister runs domestic government on the house\u2019s confidence.',
        'Check the classic case: the France of the Fifth Republic from 1958 is the standard example of this dual executive.',
        'So the pair is president plus prime minister, and the classic case is France.',
      ], answer: 'a president and a prime minister; France' },
    ] },
    { level: 'L2', questions: [
      { q: 'Explain why the President of India is a constitutional head in practice even though Article 53 vests executive power in the office.', solution: [
        'Split the two articles: Article 53 vests the executive power of the union in the President, while Article 74 requires a Council of Ministers to aid and advise the office.',
        'Take the binding force of that advice: the President acts on it in exercising all functions, and Article 74(2) forbids any court from inquiring into the advice given.',
        'Now, add Article 75(3): the Council is collectively responsible to the Lok Sabha, so the ministers who advise must keep the confidence of the house.',
        'Hence a text that vests power in one head is converted, by the aid-and-advice clause, into a constitutional head who acts through a ministry answerable to the Lok Sabha.',
      ], answer: 'Article 74 binds the President to act with the aid and advice of the Council of Ministers' },
      { q: 'Distinguish collective responsibility from individual responsibility, using India and the United States as the two illustrations.', solution: [
        'Split the concept into its halves: collective responsibility binds a ministry as a single body; individual responsibility binds each office-holder separately.',
        'Take India: under Article 75(3) the Council of Ministers is collectively responsible to the Lok Sabha, so a lost confidence vote removes the whole ministry at once.',
        'Take the United States: the secretaries of the 15 executive departments answer individually to the president, and a hostile vote in Congress removes no colleague.',
        'Hence one rule sinks the team and the other sinks the player: the Indian ministry falls together, an American secretary falls alone.',
      ], answer: 'collective responsibility sinks the whole council; individual responsibility sinks one secretary' },
      { q: 'Why did the makers of the 22nd Amendment point to the Franklin Roosevelt precedent, and when was the amendment ratified?', solution: [
        'Split the rule from its trigger: the amendment bars election to the presidency more than twice, with a partial extra term for a successor who served more than half of another\u2019s term.',
        'Take the trigger: Franklin Roosevelt won four elections between 1932 and 1944, breaking the two-term custom that Washington had set.',
        'Check the date: Congress passed the amendment in 1947, and it was ratified on 27 February 1951, six years after Roosevelt\u2019s death.',
        'Hence the FDR precedent is the reason: a custom had failed, so the convention was hardened into constitutional text.',
      ], answer: 'the four elections of Franklin Roosevelt; ratified 27 February 1951' },
    ] },
    { level: 'L3', questions: [
      { q: 'A state has a population of 54,000,000 and a legislative assembly of 90 seats. Compute the Article 55 vote value of each elected MLA and say what the result represents.', solution: [
        'Take the Article 55 formula: the value of each elected MLA equals the state population divided by the assembly seats multiplied by 1000.',
        'Now, substitute: 54,000,000 divided by (90 × 1000) gives 54,000,000 divided by 90,000.',
        'So, compute the quotient: 54,000,000 over 90,000 is exactly 600.',
        'Hence each MLA carries a vote value of 600 in the presidential electoral college, proportionate to the population standing behind each seat.',
      ], answer: '600 per elected MLA' },
      { q: 'A ministry in a 543-seat Lok Sabha contains 84 ministers. Does this breach Article 75(1A)? Show the arithmetic and the repair.', solution: [
        'Take the cap: the 91st Amendment of 2003 fixes the ceiling at 15% of the strength of the Lok Sabha, counting all three tiers of the ministry.',
        'Now, compute the ceiling: 543 × 0.15 = 81.45, and a ceiling read downward gives 81.',
        'Check the roster against the figure, which runs the strip from 543 seats through 81.45 to the ceiling of 81 across cabinet ministers, ministers of state and deputy ministers: 84 exceeds 81 by 3, so the composition is unconstitutional as it stands.',
        'Hence the ministry must shed at least 3 ministers, and 81 is the largest lawful council.',
      ], answer: 'yes, 84 exceeds the ceiling of 81 by three ministers',
        figures: [{ caption: 'The cap computation from 543 seats to the 81-minister ceiling, with the three tiers the cap counts together', svg: pol5BSol2({ aria: 'Computation of the 15 percent council of ministers cap of the 91st Amendment' }) }] },
      { q: 'The Fixed-term Parliaments Act 2011 tried to fix British parliamentary terms. What did the Dissolution and Calling of Parliament Act 2022 change, and what does the episode teach about flexible terms?', solution: [
        'Split the two statutes: the 2011 Act pinned general elections to five-year intervals and let an early election come only through a two-thirds vote or a defined no-confidence route; the 2022 Act repealed it.',
        'Take the interval: the experiment ran for eleven years, from the 2011 Act to the repeal of 2022, which also restored the prime minister\u2019s traditional power of dissolution.',
        'Check the convention layer: the Cabinet Manual of 2011 had codified conventions without giving them legal force, so practice still ran on custom beneath the statute.',
        'So the return of the prerogative shows that flexible terms are hard to bolt down by statute in a conventional constitution: the confidence engine eventually reasserted its calendar.',
      ], answer: 'the 2022 Act repealed the 2011 Act and restored flexible dissolution after eleven years' },
    ] },
    { level: 'L4', questions: [
      { q: 'Contrast the removal routes available against a serving head of government in India and against a serving president in the United States.', solution: [
        'Split each system into its removal devices: India carries the no-confidence motion in the Lok Sabha under Article 75(3); the United States carries impeachment in the House and conviction in the Senate.',
        'Take the Indian route: a majority of the house can end the ministry at any sitting, so removal is quick, political and available on demand.',
        'Take the American route: the House impeaches by simple majority and the Senate must convict by two-thirds, a legal gate so heavy that four impeachments have produced zero removals.',
        'Check the matrix in the figure, which sets the two models against fusion, responsibility, terms and heads: the removal routes fall straight out of the first two rows, fusion and responsibility.',
        'Hence the parliamentary device is a political knife kept sharp, while the presidential device is a judicial-style gate kept rare.',
      ], answer: 'India removes by majority confidence vote; the United States removes only by a two-thirds Senate conviction',
        figures: [{ caption: 'The four structural contrasts set against the parliamentary and presidential models', svg: pol5BSol1({ aria: 'Matrix of the four structural contrasts across the two executive models' }) }] },
      { q: 'Why does the 25th Amendment matter to the design of presidential succession, and what gap did it close?', solution: [
        'Split the problem it answers: what happens when a president dies, resigns or is disabled, and how a vice-presidential vacancy is filled.',
        'Take the text: ratified on 10 February 1967, the amendment sends the vice-president to the presidency on a vacancy, lets the president nominate a replacement subject to majority votes in both houses, and shifts power temporarily on declared disability.',
        'Check the gap: earlier practice left disability ambiguous and vacancies unfilled for years, since custom had no numbered procedure to apply.',
        'Hence the amendment closed the improvisation gap and turned succession from custom into a typed procedure with numbered clauses.',
      ], answer: 'it typed succession and disability into numbered clauses, ratified 10 February 1967' },
      { q: 'Assess the claim that the Attorney-General under Article 76 is a bridge between the executive and Parliament.', solution: [
        'Split the office from its access: Article 76 creates the Attorney-General as the chief law officer of the union, appointed by the President.',
        'Take Article 88: the Attorney-General has the right to speak in either House of Parliament and to take part in its proceedings, though never to vote.',
        'Check the bridge claim against that right: speaking without voting imports legal reasoning into debate while keeping the office outside every legislative headcount.',
        'Hence the claim holds in a precise sense: the bridge runs by voice, not by vote, and the duty of the office runs to the union rather than to any party.',
      ], answer: 'yes, a bridge by voice and not by vote, through the Article 88 right to speak' },
    ] },
    { level: 'L5', questions: [
      { q: 'Evaluate whether the three French cohabitations disproved the dual executive or refined it.', solution: [
        'Split the record: cohabitation ran from 1986 to 1988 under Mitterrand with Chirac, from 1993 to 1995 under Mitterrand with Balladur, and from 1997 to 2002 under Chirac with Jospin.',
        'Take the conduct of the episodes: the president kept the dignified lead and the foreign commitments while the prime minister ran domestic policy through the assembly majority, so the division of labour held.',
        'Check the institution: no constitutional crisis attended any episode, and the 1958 text absorbed all three without amendment, which suggests resilience rather than failure.',
        'Hence the verdict is refinement: cohabitation revealed a working division of labour inside the hybrid, though it also motivated the aligned five-year term that narrowed the window afterwards.',
      ], answer: 'it refined the dual executive; the three episodes were absorbed without amendment' },
      { q: 'Evaluate the trade-off built into fixed terms: they protect a president from legislative revenge, and they also protect an unpopular president from removal. Which protection dominates in practice?', solution: [
        'Split the claim into its two protections: tenure against legislative revenge, and tenure against mere unpopularity.',
        'Take the evidence for the second: fixed terms carry presidents through hostile congresses, because removal needs a two-thirds conviction that four impeachments never reached.',
        'Check the first protection: the House impeaches by simple majority, so revenge is not impossible; it is merely expensive, and Johnson in 1868 survived conviction by a single vote.',
        'Hence the second protection dominates in practice: the two-thirds gate prices revenge out of ordinary politics, while popularity alone never removes anybody.',
      ], answer: 'protection from unpopularity dominates; revenge is priced out by the two-thirds gate' },
    ] },
    { level: 'L6', questions: [
      { q: 'Burns drew his line between transforming and transactional leadership in 1978. Apply the pair to a prime minister winning a confidence vote and to a president signing a budget with congressional leaders.', solution: [
        'Split the two scenes: the prime minister\u2019s scene turns on persuading a fused house; the president\u2019s scene turns on bargaining across a separation.',
        'Take the parliamentary scene: sustaining a ministry requires lifting supporters beyond bargains toward a shared account of government, which is Burns\u2019s transforming register.',
        'Take the presidential scene: budget deals trade concessions for votes, the classic transactional exchange that Burns set against transformation.',
        'Hence the pair maps onto the two models: fusion creates moments that demand transforming leadership, while separation institutionalises transactional bargaining for daily business.',
      ], answer: 'the confidence scene leans transforming; the budget scene leans transactional' },
      { q: 'After the 70th Amendment of 1992, the assemblies of Delhi and Puducherry joined the presidential electoral college. Using Article 54 and the Article 55 value rule, explain what changed in the college.', solution: [
        'Split the college into its members: Article 54 counts the elected members of both Houses of Parliament and the elected members of the legislative assemblies of the states.',
        'Take the amendment: ratified in 1992, the 70th Amendment brought the National Capital Territory of Delhi and Puducherry into the college, so their elected MLAs became electors.',
        'Check the weighting in the figure, which draws the college and its value rule: each new MLA enters with the Article 55 value, computed as the population of the territory divided by its assembly seats multiplied by 1000.',
        'Hence the college widened from parliament plus the states to parliament plus the states plus the two union territories with assemblies, every entrant weighted by population.',
      ], answer: 'Delhi and Puducherry MLAs joined the Article 54 college with population-weighted values',
        figures: [{ caption: 'The Article 54 college and the Article 55 value rule, with the entrants of the 70th Amendment', svg: pol5BSol3({ aria: 'Electoral college for the President of India under Articles 54 and 55' }) }] },
    ] },
  ] },
]

export const lessonPol5B: Lesson = {
  id: 'pol-executives-and-leadership',
  number: '5.2',
  title: 'Executives and Leadership',
  concepts: [
    'head of state and head of government',
    'dignified and efficient parts',
    'parliamentary fusion',
    'presidential separation',
    'dual executive',
    'collective responsibility',
    'impeachment and succession',
    'cohabitation',
  ],
  objectives: [
    'Separate the head of state from the head of government and place Bagehot\'s dignified and efficient parts on that line.',
    'Contrast parliamentary, presidential and semi-presidential executives across fusion, responsibility, terms and heads.',
    'Trace the Indian chain from Articles 52 and 53 through 74, 75(3) and 76, and compute the 15% ministerial cap of the 91st Amendment.',
    'Explain the American 22nd and 25th Amendments and run the impeachment arithmetic of the House and the Senate.',
    'Judge what the three French cohabitations and the British repeal of the Fixed-term Parliaments Act reveal about hybrid and conventional executives.',
    'Apply Burns\'s transforming and transactional distinction to leadership in both executive models.',
  ],
  prerequisites: ['pol-power-and-its-faces', 'pol-democracy-models-legitimacy'],
  sources: ['pol-ch05-ground'],
  blocks: pol5BBlocks,
}
