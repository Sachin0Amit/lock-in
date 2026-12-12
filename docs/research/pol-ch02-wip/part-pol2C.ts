import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* seat C palette + font — the DLD slate 11-hex set ONLY               */
/* ------------------------------------------------------------------ */
const c2C = {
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
const f2C = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r2C = (v: number): number => Math.round(v * 10) / 10

const pol2CTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c2C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r2C(x)}" y="${r2C(y)}" font-family="${f2C}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const pol2CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c2C.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r2C(x1)}" y1="${r2C(y1)}" x2="${r2C(x2)}" y2="${r2C(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const pol2CDot = (x: number, y: number, color = c2C.ink, r = 4): string =>
  `<circle cx="${r2C(x)}" cy="${r2C(y)}" r="${r}" fill="${color}"/>`

const pol2CRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r2C(x)}" y="${r2C(y)}" width="${r2C(w)}" height="${r2C(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol2CRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r2C(x)}" y="${r2C(y)}" width="${r2C(w)}" height="${r2C(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol2CBar = pol2CRect

const pol2CArrow = (x1: number, y1: number, x2: number, y2: number, color = c2C.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return pol2CLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r2C(x2)},${r2C(y2)} ${r2C(bx + px * 4.5)},${r2C(by + py * 4.5)} ${r2C(bx - px * 4.5)},${r2C(by - py * 4.5)}" fill="${color}"/>`
}

const pol2CDblArrow = (x1: number, y1: number, x2: number, y2: number, color = c2C.ink, w = 2.2, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const px = -uy, py = ux
  const bx1 = x1 + ux * 9, by1 = y1 + uy * 9
  const bx2 = x2 - ux * 9, by2 = y2 - uy * 9
  return pol2CLine(bx1, by1, bx2, by2, color, w, dash) +
    `<polygon points="${r2C(x1)},${r2C(y1)} ${r2C(bx1 + px * 4.2)},${r2C(by1 + py * 4.2)} ${r2C(bx1 - px * 4.2)},${r2C(by1 - py * 4.2)}" fill="${color}"/>` +
    `<polygon points="${r2C(x2)},${r2C(y2)} ${r2C(bx2 + px * 4.2)},${r2C(by2 + py * 4.2)} ${r2C(bx2 - px * 4.2)},${r2C(by2 - py * 4.2)}" fill="${color}"/>`
}

const pol2CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* computed-width pill (labels >= 9.5 on a light plate, width from the label) */
const pol2CPillW = (label: string): number => Math.round(label.length * 6.4 + 22)
const pol2CPill = (x: number, y: number, label: string, stroke: string, fill = c2C.white, size = 10): string => {
  const w = pol2CPillW(label)
  return pol2CRrect(x, y, w, 24, 12, fill, stroke, 1.8) +
    pol2CTxt(x + w / 2, y + 16, label, size, c2C.ink, 'middle', '700')
}

/* number badge: dark ink on a light disc, the semantic colour on the RING, font 11 >= 10.5 */
const pol2CBadge = (x: number, y: number, label: string, ring: string, r = 13): string =>
  `<circle cx="${r2C(x)}" cy="${r2C(y)}" r="${r}" fill="${c2C.white}" stroke="${ring}" stroke-width="2.2"/>` +
  pol2CTxt(x, y + 4, label, 11, c2C.ink, 'middle', '700')

/* rounded year badge for the timeline */
const pol2CBadgeY = (cx: number, cy: number, label: string, ring: string): string => {
  const w = Math.round(label.length * 7.4 + 18)
  return pol2CRrect(cx - w / 2, cy - 13, w, 26, 13, c2C.white, ring, 2.2) +
    pol2CTxt(cx, cy + 4, label, 11.5, c2C.ink, 'middle', '700')
}

/* ------------------------------------------------------------------ */
/* figure builders — each returns ONE svg string                       */
/* ------------------------------------------------------------------ */

/* Fig1 — the correlative fan: one claim, three duty-bearers */
const pol2CFig1 = (o: { aria: string }): string => {
  const W = 880, H = 480
  const p: string[] = []
  p.push(pol2CTxt(440, 28, 'one claim, three duty-bearers: the correlative fan', 13.5, c2C.ink, 'middle', '700'))
  p.push(pol2CRrect(330, 56, 220, 64, 12, c2C.panel, c2C.ink, 2))
  p.push(pol2CTxt(440, 84, 'THE STUDENT\u2019S CLAIM', 12.5, c2C.ink, 'middle', '700'))
  p.push(pol2CTxt(440, 104, 'to the reserved library seat', 11, c2C.tealInk, 'middle'))
  p.push(pol2CArrow(440, 120, 220, 306, c2C.ink, 2.2))
  p.push(pol2CArrow(440, 120, 440, 306, c2C.ink, 2.2))
  p.push(pol2CArrow(440, 120, 660, 306, c2C.ink, 2.2))
  p.push(pol2CTxt(300, 205, 'binds', 10.5, c2C.mid, 'middle', '700'))
  p.push(pol2CTxt(476, 250, 'binds', 10.5, c2C.mid, 'middle', '700'))
  p.push(pol2CTxt(580, 205, 'binds', 10.5, c2C.mid, 'middle', '700'))
  const boxes: Array<[number, string, string, string, string, string]> = [
    [220, '1', 'THE LIBRARIAN', 'must honour the booking', 'the seat is held, not gifted', c2C.teal],
    [440, '2', 'THE STATE', 'must back the claim with law', 'rules the college must obey', c2C.green],
    [660, '3', 'THE FELLOW STUDENTS', 'must not oust the seat-holder', 'while the claim holds', c2C.amber],
  ]
  for (const [cx, n, name, d1, d2, ring] of boxes) {
    p.push(pol2CRrect(cx - 120, 312, 240, 108, 12, c2C.white, ring, 2))
    p.push(pol2CBadge(cx - 92, 334, n, ring))
    p.push(pol2CTxt(cx - 68, 339, name, 11.5, c2C.ink, 'start', '700'))
    p.push(pol2CTxt(cx, 366, d1, 10.5, c2C.tealInk, 'middle'))
    p.push(pol2CTxt(cx, 386, d2, 10.5, c2C.tealInk, 'middle'))
  }
  p.push(pol2CTxt(440, 446, 'the correlative ledger: 1 claim purchased 3 duties \u2014 strike any duty-bearer and the claim is a wish', 12.5, c2C.orange, 'middle', '700'))
  return pol2CSvg(W, H, o.aria, p)
}

/* Fig2 — Hohfeld's square: 8 relations on 2 axes */
const pol2CFig2 = (o: { aria: string }): string => {
  const W = 900, H = 520
  const p: string[] = []
  p.push(pol2CTxt(450, 28, 'Hohfeld\u2019s square: eight relations on two axes', 13.5, c2C.ink, 'middle', '700'))
  p.push(pol2CTxt(210, 62, 'the right-side relation', 11.5, c2C.tealInk, 'middle', '700'))
  p.push(pol2CTxt(450, 62, 'correlative', 10, c2C.mid, 'middle', '700'))
  p.push(pol2CTxt(690, 62, 'its correlative', 11.5, c2C.tealInk, 'middle', '700'))
  const rows: Array<[number, string, string, string]> = [
    [110, 'claim', 'duty', c2C.green],
    [200, 'privilege', 'no-right', c2C.teal],
    [290, 'power', 'liability', c2C.amber],
    [380, 'immunity', 'disability', c2C.orange],
  ]
  let n = 1
  for (const [y, a, b, ring] of rows) {
    p.push(pol2CBadge(140, y, String(n), ring))
    const wl = pol2CPillW(a), wr = pol2CPillW(b)
    p.push(pol2CPill(210 - wl / 2, y - 16, a, ring))
    p.push(pol2CPill(690 - wr / 2, y - 16, b, ring))
    p.push(pol2CDblArrow(210 + wl / 2 + 10, y, 690 - wr / 2 - 10, y, c2C.ink, 2.2))
    n += 1
  }
  /* the opposite axis: claim vs privilege, duty vs no-right; power vs immunity, liability vs disability */
  for (const y of [110, 290]) {
    p.push(pol2CLine(210, y + 20, 210, y + 66, c2C.mid, 1.8, '5 4'))
    p.push(pol2CTxt(224, y + 46, 'opposite', 10, c2C.mid, 'start'))
    p.push(pol2CLine(690, y + 20, 690, y + 66, c2C.mid, 1.8, '5 4'))
    p.push(pol2CTxt(704, y + 46, 'opposite', 10, c2C.mid, 'start'))
  }
  p.push(pol2CTxt(450, 444, 'correlatives run across: each relation is the other\u2019s other face \u2014 4 correlative pairs', 12, c2C.tealInk, 'middle'))
  p.push(pol2CTxt(450, 466, 'opposites run down: each relation excludes its opposite \u2014 4 opposite pairs, 8 relations in all', 12, c2C.tealInk, 'middle'))
  p.push(pol2CTxt(450, 492, 'and the loose word \u201cright\u201d names only the first row \u2014 the other three rows are different animals', 12.5, c2C.orange, 'middle', '700'))
  return pol2CSvg(W, H, o.aria, p)
}

/* Fig3 — the generations timeline: 1689 -> 1948 -> 1966 -> 1976 -> 1977 */
const pol2CFig3 = (o: { aria: string }): string => {
  const W = 940, H = 460
  const p: string[] = []
  p.push(pol2CTxt(470, 28, 'from Locke\u2019s estate to Vasak\u2019s ladder: the generations timeline', 13.5, c2C.ink, 'middle', '700'))
  p.push(pol2CLine(60, 270, 880, 270, c2C.ink, 2))
  const stops: Array<[number, string, string, string, string]> = [
    [130, '1689', c2C.amber, 'Locke\u2019s Two Treatises:', 'life, liberty, estate'],
    [300, '1948', c2C.red, 'UDHR adopted, Paris, 10 December:', '30 articles \u00b7 48 \u2212 0 \u2212 8 \u00b7 56 of 58 voting'],
    [500, '1966', c2C.green, 'both Covenants adopted 16 December:', 'GA res 2200A (XXI)'],
    [680, '1976', c2C.teal, 'ICESCR in force 3 January;', 'ICCPR in force 23 March'],
    [830, '1977', c2C.orange, 'Vasak names three generations,', 'UNESCO Courier, November'],
  ]
  for (const [x, yr, ring, l1, l2] of stops) {
    p.push(pol2CBadgeY(x, 240, yr, ring))
    p.push(pol2CDot(x, 270, ring, 5.5))
    p.push(pol2CTxt(x, 296, l1, 10.5, c2C.tealInk, 'middle'))
    p.push(pol2CTxt(x, 314, l2, 10.5, c2C.tealInk, 'middle'))
  }
  p.push(pol2CTxt(470, 360, 'GEN I civil-political (libert\u00e9) \u00b7 GEN II economic-social-cultural (\u00e9galit\u00e9) \u00b7 GEN III solidarity (fraternit\u00e9)', 12, c2C.ink, 'middle', '700'))
  p.push(pol2CTxt(470, 404, 'the UDHR carried all three generations at birth; the Covenants split the first from the second;', 12, c2C.tealInk, 'middle'))
  p.push(pol2CTxt(470, 426, 'Vasak named the ladder in 1977 \u2014 and no generation ever expires when the next is named', 12.5, c2C.orange, 'middle', '700'))
  return pol2CSvg(W, H, o.aria, p)
}

/* Fig4 — Article 19's anatomy: six freedoms, one hollow (f), eight grounds */
const pol2CFig4 = (o: { aria: string }): string => {
  const W = 920, H = 430
  const p: string[] = []
  p.push(pol2CTxt(460, 28, 'Article 19\u2019s anatomy: six freedoms, one deleted clause, eight grounds', 13.5, c2C.ink, 'middle', '700'))
  const panels: Array<[number, string, string, string, string]> = [
    [82, 'a', 'speech and', 'expression', c2C.green],
    [208, 'b', 'assemble peaceably', 'without arms', c2C.green],
    [334, 'c', 'associations', 'and unions', c2C.green],
    [460, 'd', 'movement through', 'India', c2C.green],
    [586, 'e', 'residence anywhere', 'in India', c2C.green],
    [712, 'f', 'property \u2014 deleted', 'by the 44th Amendment', c2C.sep],
    [838, 'g', 'profession, trade,', 'business', c2C.green],
  ]
  for (const [cx, letter, l1, l2, ring] of panels) {
    const dashed = letter === 'f'
    p.push(`<rect x="${cx - 58}" y="56" width="116" height="118" rx="10" fill="${dashed ? c2C.white : c2C.white}" stroke="${ring}" stroke-width="${dashed ? 2 : 2}"${dashed ? ' stroke-dasharray="6 4"' : ''}/>`)
    p.push(pol2CBadge(cx, 80, letter, ring))
    p.push(pol2CTxt(cx, 110, l1, 10.5, c2C.tealInk, 'middle'))
    p.push(pol2CTxt(cx, 128, l2, 10.5, c2C.tealInk, 'middle'))
    if (dashed) p.push(pol2CTxt(cx, 148, 'now Article 300A', 10.5, c2C.amber, 'middle', '700'))
  }
  p.push(pol2CTxt(460, 196, 'the six freedoms of Article 19(1) \u2014 clause (f), property, deleted by the 44th Amendment 1978', 11.5, c2C.tealInk, 'middle'))
  p.push(pol2CTxt(460, 232, 'Article 19(2): the exactly 8 grounds that alone may curb the freedom of speech', 12.5, c2C.ink, 'middle', '700'))
  const row1: Array<[string, string]> = [
    ['1', 'security of the State'],
    ['2', 'friendly relations with foreign States'],
    ['3', 'public order'],
    ['4', 'decency or morality'],
  ]
  let cx = 68
  for (const [n, label] of row1) {
    p.push(pol2CBadge(cx - 16, 262, n, c2C.amber, 10))
    p.push(pol2CPill(cx, 250, label, c2C.amber))
    cx += pol2CPillW(label) + 40
  }
  const row2: Array<[string, string]> = [
    ['5', 'contempt of court'],
    ['6', 'defamation'],
    ['7', 'incitement to an offence'],
    ['8', 'sovereignty and integrity of India'],
  ]
  cx = 87
  for (const [n, label] of row2) {
    p.push(pol2CBadge(cx - 16, 300, n, c2C.amber, 10))
    p.push(pol2CPill(cx, 288, label, c2C.amber))
    cx += pol2CPillW(label) + 40
  }
  p.push(pol2CTxt(460, 336, 'the grounds curb clause (a); the freedoms (b)-(g) carry their own reason-limits in clauses 19(3)-(5)', 11.5, c2C.tealInk, 'middle'))
  p.push(pol2CTxt(460, 372, 'and Article 32 arms every one of them \u2014 the exactly 5 writs are the rights\u2019 enforcement crew', 12.5, c2C.orange, 'middle', '700'))
  p.push(pol2CTxt(460, 404, 'Part III: Articles 12\u201335 = 24 articles \u2014 the census the examiner asks', 12, c2C.ink, 'middle', '700'))
  return pol2CSvg(W, H, o.aria, p)
}

/* Fig5 — Marshall's three-step staircase */
const pol2CFig5 = (o: { aria: string }): string => {
  const W = 860, H = 450
  const p: string[] = []
  p.push(pol2CTxt(430, 28, 'Marshall 1950: citizenship climbs three steps in three centuries', 13.5, c2C.ink, 'middle', '700'))
  p.push(pol2CLine(60, 390, 800, 390, c2C.ink, 2))
  const steps: Array<[number, number, string, string, string, string, string]> = [
    [90, 330, '18TH', 'CIVIL', 'courts, contract, property,', 'belief, the rule of law', c2C.green],
    [300, 260, '19TH', 'POLITICAL', 'parliament and the vote,', 'office, the public contest', c2C.teal],
    [510, 190, '20TH', 'SOCIAL', 'welfare, education, health,', 'the shared minimum', c2C.amber],
  ]
  for (const [x, top, century, big, d1, d2, ring] of steps) {
    p.push(pol2CRect(x, top, 210, 390 - top, c2C.panel, ring, 2))
    p.push(pol2CBadgeY(x + 105, top - 84, century, ring))
    p.push(pol2CTxt(x + 105, top - 58, big, 13.5, c2C.ink, 'middle', '700'))
    p.push(pol2CTxt(x + 105, top - 36, d1, 10.5, c2C.tealInk, 'middle'))
    p.push(pol2CTxt(x + 105, top - 18, d2, 10.5, c2C.tealInk, 'middle'))
  }
  p.push(pol2CArrow(288, 320, 312, 250, c2C.ink, 2.2))
  p.push(pol2CArrow(498, 250, 522, 180, c2C.ink, 2.2))
  p.push(pol2CTxt(430, 425, 'each element built on the last: the courts were won first, then the vote, then the shared minimum', 12.5, c2C.orange, 'middle', '700'))
  return pol2CSvg(W, H, o.aria, p)
}

/* Sol1 — the writ-selection map (five situations to their five writs) */
const pol2CSol1 = (o: { aria: string }): string => {
  const W = 880, H = 540
  const p: string[] = []
  p.push(pol2CTxt(440, 28, 'the writ-selection map: five situations to their five writs', 13.5, c2C.ink, 'middle', '700'))
  const sits: Array<[number, string, string]> = [
    [80, 'a detainee is not produced before', 'a magistrate within a day'],
    [164, 'a public authority refuses a duty', 'the statute commands'],
    [248, 'a lower court hears a case beyond', 'its powers while the case is pending'],
    [332, 'a completed tribunal order rests', 'on a jurisdictional error'],
    [416, 'a person occupies a public office', 'without legal title'],
  ]
  const writs: Array<[string, string]> = [
    ['habeas corpus', c2C.red],
    ['mandamus', c2C.green],
    ['prohibition', c2C.amber],
    ['certiorari', c2C.orange],
    ['quo warranto', c2C.teal],
  ]
  let n = 1
  for (const [y, l1, l2] of sits) {
    p.push(pol2CRrect(60, y, 350, 60, 12, c2C.white, c2C.sep, 1.8))
    p.push(pol2CBadge(86, y + 30, String(n), c2C.tealInk))
    p.push(pol2CTxt(106, y + 24, l1, 10.5, c2C.tealInk, 'start'))
    p.push(pol2CTxt(106, y + 42, l2, 10.5, c2C.tealInk, 'start'))
    const [writ, ring] = writs[n - 1]
    p.push(pol2CArrow(410, y + 30, 620, y + 30, c2C.ink, 2))
    p.push(pol2CRrect(620, y + 8, 200, 44, 12, c2C.white, ring, 2))
    p.push(pol2CTxt(720, y + 34, writ, 11, c2C.ink, 'middle', '700'))
    n += 1
  }
  p.push(pol2CTxt(440, 514, 'the commands: produce the body \u00b7 do the duty \u00b7 stop the hearing \u00b7 quash and review \u00b7 show your title', 11.5, c2C.orange, 'middle', '700'))
  return pol2CSvg(W, H, o.aria, p)
}

/* Sol2 — the completed Hohfeld square for one case */
const pol2CSol2 = (o: { aria: string }): string => {
  const W = 780, H = 470
  const p: string[] = []
  p.push(pol2CTxt(390, 28, 'the completed square: the librarian case in all eight relations', 13.5, c2C.ink, 'middle', '700'))
  const rows: Array<[number, string, string, string, string, string]> = [
    [100, 'claim', 'duty', 'the student\u2019s claim to the seat', 'the librarian\u2019s duty to hold it', c2C.green],
    [190, 'privilege', 'no-right', 'the student may picnic on the lawn', 'others cannot demand desistance', c2C.teal],
    [280, 'power', 'liability', 'the librarian may revoke a booking', 'the student bears the loss', c2C.amber],
    [370, 'immunity', 'disability', 'no eviction from the seat at whim', 'the warden cannot evict at will', c2C.orange],
  ]
  let n = 1
  for (const [y, a, b, ga, gb, ring] of rows) {
    p.push(pol2CBadge(110, y, String(n), ring))
    const wl = pol2CPillW(a), wr = pol2CPillW(b)
    p.push(pol2CPill(200 - wl / 2, y - 16, a, ring))
    p.push(pol2CPill(580 - wr / 2, y - 16, b, ring))
    p.push(pol2CDblArrow(200 + wl / 2 + 8, y, 580 - wr / 2 - 8, y, c2C.ink, 2))
    p.push(pol2CTxt(200, y + 30, ga, 10, c2C.mid, 'middle'))
    p.push(pol2CTxt(580, y + 30, gb, 10, c2C.mid, 'middle'))
    n += 1
  }
  for (const y of [100, 280]) {
    p.push(pol2CLine(200, y + 22, 200, y + 52, c2C.mid, 1.6, '5 4'))
    p.push(pol2CLine(580, y + 22, 580, y + 52, c2C.mid, 1.6, '5 4'))
  }
  p.push(pol2CTxt(390, 436, 'four correlative pairs, one case \u2014 the eight relations exhaust the grammar of the seat', 12, c2C.tealInk, 'middle'))
  return pol2CSvg(W, H, o.aria, p)
}

/* Sol3 — the modes sorter (five claims into the five acquisition modes) */
const pol2CSol3 = (o: { aria: string }): string => {
  const W = 880, H = 510
  const p: string[] = []
  p.push(pol2CTxt(440, 28, 'the modes sorter: five claims into the five acquisition modes', 13.5, c2C.ink, 'middle', '700'))
  const claims: Array<[number, string, string]> = [
    [80, 'born in Patna to two Indian', 'citizens, on Indian soil'],
    [158, 'born in London to an Indian-', 'citizen father, abroad'],
    [236, 'a long-resident migrant applies', 'and is registered'],
    [314, 'a foreign graduate naturalises', 'after the residence period'],
    [392, 'Pondicherry\u2019s residents when', 'the territory merged in'],
  ]
  const modes: Array<[string, string]> = [
    ['birth \u00b7 jus soli', c2C.green],
    ['descent \u00b7 jus sanguinis', c2C.teal],
    ['registration', c2C.amber],
    ['naturalisation', c2C.orange],
    ['incorporation of territory', c2C.red],
  ]
  let n = 1
  for (const [y, l1, l2] of claims) {
    p.push(pol2CRrect(60, y, 360, 54, 12, c2C.white, c2C.sep, 1.8))
    p.push(pol2CBadge(86, y + 27, String(n), c2C.tealInk))
    p.push(pol2CTxt(106, y + 22, l1, 10.5, c2C.tealInk, 'start'))
    p.push(pol2CTxt(106, y + 40, l2, 10.5, c2C.tealInk, 'start'))
    const [mode, ring] = modes[n - 1]
    p.push(pol2CArrow(420, y + 27, 620, y + 27, c2C.ink, 2))
    p.push(pol2CRrect(620, y + 4, 210, 46, 12, c2C.white, ring, 2))
    p.push(pol2CTxt(725, y + 30, mode, 11, c2C.ink, 'middle', '700'))
    n += 1
  }
  p.push(pol2CTxt(440, 484, 'Part II carries the five modes in Articles 5\u201311 = 7 articles \u2014 birth and descent split jus soli from jus sanguinis', 11.5, c2C.orange, 'middle', '700'))
  return pol2CSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */
export const lessonPol2C: Lesson = {
  id: 'pol-rights-and-citizenship',
  number: '2.3',
  title: 'Rights and Citizenship',
  concepts: [
    'a right and its correlative duty',
    'Hohfeld\u2019s eight jural relations',
    'natural versus conventional rights',
    'the three generations',
    'the UDHR\u2019s 48\u22120\u22128',
    'the six freedoms and their eight grounds',
    'the five writs',
    'citizenship\u2019s five modes and three traditions',
  ],
  objectives: [
    'analyse a right into its Hohfeldian correlatives on a fresh case',
    'place ten named rights into Vasak\u2019s three generations with their 1977 date',
    'recount the UDHR\u2019s adoption census and the two Covenants\u2019 entry-into-force dates',
    'complete the Article 19(1)/19(2)/32 census of the Indian Constitution',
    'classify a citizenship claim into the five acquisition modes and Marshall\u2019s three traditions',
  ],
  prerequisites: ['pol-state-and-sovereignty', 'pol-freedom-negative-positive'],
  sources: ['hohfeld-1913', 'vasak-1977', 'udhr-1948', 'india-constitution', 'marshall-1950'],
  blocks: [
    { kind: 'heading', text: 'Rights begin as relations, not possessions' },
    {
      kind: 'para',
      text: 'The honest grammar of rights begins with a refusal. We say \u201cI have a right to speak\u201d as though the right were a coin in a pocket, held independently of everyone else. The relational reading dissolves the picture: a right is a CLAIM that binds somebody, and the claim is made OF the binding. The student who asserts a right to the reserved library seat is doing something three-part \u2014 naming a claim, identifying who must honour it, and standing on a rule that makes the claim stick. The word \u201cright\u201d compresses all three into one syllable, and this lesson unpacks the compression.',
    },
    {
      kind: 'para',
      text: 'The map ahead has five stops. Stop one states the relational reading and runs the correlative ledger on a single college case. Stop two learns Hohfeld\u2019s grammar \u2014 the eight jural relations of the 1913 Yale Law Journal paper. Stop three climbs from Locke\u2019s natural rights of 1689 to Vasak\u2019s three generations of 1977, pausing at the UDHR\u2019s adoption census. Stop four takes the Indian census \u2014 the six freedoms of Article 19(1), the exactly eight grounds of Article 19(2), the exactly five writs of Article 32. Stop five turns to citizenship, its five acquisition modes and Marshall\u2019s three traditions. One architecture runs through all five: the right is the citizen\u2019s claim, and neither survives the other\u2019s removal.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why rights must be unpacked before they can be used',
      text: 'Examiners, judges and ministers all exploit the same sloppiness: \u201cright\u201d covers a claim, a liberty, a capacity and a protection \u2014 four things that behave differently under stress. A claim needs a duty-bearer; a liberty needs only the absence of another\u2019s claim; a capacity changes legal reality at a stroke; a protection shrugs off an otherwise valid power. Every dispute about \u201cdoes X have a right to Y?\u201d is four disputes wearing one coat, and this lesson hands you the seam ripper.',
    },
    { kind: 'heading', text: 'A right is a relation, not a treasure' },
    {
      kind: 'para',
      text: 'The treasure reading is the first mistake every student makes, and it is worth naming so it can be dropped deliberately. On the treasure reading, a right is a private holding \u2014 possessed the way I possess a bicycle, independently of whether anyone else exists. The relational reading dissolves the picture: a right is a claim that binds somebody, made OF the binding. The student\u2019s right to the reserved library seat is a three-party arrangement wearing a one-party name: the librarian must honour the booking; the state must enforce the college\u2019s rules; the fellow students must not oust the seat-holder. Strike any one of the three duties and the right does not weaken \u2014 it disappears, the way a cheque disappears when there is no bank to honour it.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Right (the relational reading)',
      text: 'A right is a claim held by a right-holder AGAINST a duty-bearer, secured by rules the state enforces. Thus, $\\text{a right} \\equiv \\text{one claim} + \\text{the duty it binds on someone else}$ \u2014 the same relation seen from two doors: from the right-holder\u2019s door it is a claim, from the duty-bearer\u2019s door it is an obligation. The technical name is CORRELATIVITY: wherever a right exists, a duty exists, and somebody\u2019s claim answers it. Rights are not held the way coins are held; they are held the way debts are owed \u2014 only within a web of parties.',
    },
    {
      kind: 'para',
      text: 'Now run the ledger on the college case and the census appears: 1 claim, 3 duty-bearers \u2014 and the subtle point, three duties of three DIFFERENT kinds. The librarian\u2019s duty is an OFFICIAL duty, arising from an office and its rules: the booking desk exists, so the desk must honour bookings. The state\u2019s duty is an INSTITUTIONAL duty: the claim is not merely a plea but something a court would enforce, and the enforcement machinery is the state\u2019s contribution to the right. The fellow students\u2019 duty is a duty of FORBEARANCE, the plainest kind \u2014 they must simply refrain from ousting the seat-holder. One right, three duty-shapes: the ledger forces the answerer to see a right as an architecture, not an object.',
    },
    {
      kind: 'figure',
      caption: 'The correlative fan for the college case. One claim-node \u2014 the student\u2019s claim to the reserved library seat \u2014 fans into three duty-bearer boxes: the librarian\u2019s official duty, the state\u2019s institutional duty, the fellow students\u2019 duty of forbearance. The census: 1 claim purchased 3 duties.',
      svg: pol2CFig1({ aria: 'One claim node reading the student\u2019s claim to the reserved library seat, with three bind arrows fanning down to three duty-bearer boxes: the librarian must honour the booking, the state must back the claim with law, the fellow students must not oust the seat-holder; footnote: 1 claim purchased 3 duties.' }),
    },
    {
      kind: 'para',
      text: 'The dialectic\u2019s converse sharpens its edge: duties can exist where no right answers them. Charity is the classic case \u2014 a duty of beneficence imposed on all of us, yet against which no specific pauper holds a claim I violate by giving to the village on the other hill. Jurists call these IMPERFECT OBLIGATIONS: duties without a determinable claimant, enforceable by conscience rather than by court. The lesson: not that every duty creates a right, but that every RIGHT requires its duty \u2014 a demand nobody is required to answer is a hope, not a right. The next stop builds the full grammar on this floor.',
    },
    {
      kind: 'example',
      title: 'The correlative ledger, worked',
      steps: [
        'Sol. One claim is given; the ledger asks who must answer it.',
        'Name the claim: the student\u2019s claim to the reserved library seat \u2014 the ledger\u2019s 1.',
        'Bearer one, the librarian: an OFFICIAL duty from the booking office\u2019s own rule \u2014 honour the booking.',
        'Bearer two, the state: an INSTITUTIONAL duty \u2014 the claim stands behind a rule a court would enforce.',
        'Bearer three, the fellow students: a FORBEARANCE duty \u2014 refrain from ousting the seat-holder.',
        'Hence the census: 1 claim, 3 duty-bearers, 3 duty-kinds \u2014 a right without its duty-bearers is a wish without a bank.',
      ],
      answer: '1 claim, 3 duty-bearers: official duty (librarian), institutional duty (state), forbearance (fellow students).',
    },
    { kind: 'heading', text: 'Hohfeld\u2019s grammar: the eight jural relations' },
    {
      kind: 'para',
      text: 'The correlative ledger showed one right fanning to its duties. Wesley Newcomb Hohfeld\u2019s 1913 paper in the Yale Law Journal \u2014 \u201cSome Fundamental Legal Conceptions as Applied in Judicial Reasoning\u201d \u2014 did for the whole vocabulary what the ledger did for one case: the word \u201cright\u201d does FOUR different jobs, each with a correlative on the duty side, and the eight resulting relations form a closed grammar. Across runs the CORRELATIVE axis: each relation implies its partner as a claim implies a duty. Down runs the OPPOSITE axis: each relation excludes its neighbour as a claim excludes a privilege. Eight relations, four correlative pairs, four opposite pairs \u2014 and every legal argument about rights is an argument inside this square.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Hohfeld\u2019s eight jural relations (1913)',
      text: 'Every right-word is one of eight jural relations, in four correlative pairs: CLAIM/DUTY, PRIVILEGE/NO-RIGHT, POWER/LIABILITY, IMMUNITY/DISABILITY. Thus, $\\text{claim} \\leftrightarrow \\text{duty}$, $\\text{privilege} \\leftrightarrow \\text{no-right}$, $\\text{power} \\leftrightarrow \\text{liability}$, $\\text{immunity} \\leftrightarrow \\text{disability}$ \u2014 the first member of each pair is the right-side relation, the second its duty-side shadow. Two readings complete the square: OPPOSITES claim/privilege and power/immunity exclude each other, and so do duty/no-right and liability/disability. The grammar\u2019s discipline: any sentence about \u201ca right\u201d that cannot name its row is not yet an argument.',
    },
    {
      kind: 'para',
      text: 'Walk the first two pairs and the grammar earns its keep. The CLAIM/DUTY pair is the ledger\u2019s home: the student\u2019s claim to the seat IS the librarian\u2019s duty to hold it \u2014 one relation, two doors \u2014 and a claim\u2019s violation is a duty\u2019s breach, reportable to a court. The PRIVILEGE/NO-RIGHT pair is the pair students never expect: a privilege is the freedom to act WITHOUT a claim standing against it. The picnicker on the open lawn acts on a privilege \u2014 nobody holds a claim that she desist \u2014 and that absence of claim, viewed from the passer-by\u2019s side, is a NO-RIGHT. My liberty is defined by another\u2019s LACK of claim, not by another\u2019s duty.',
    },
    {
      kind: 'para',
      text: 'The third and fourth pairs move from doing to CHANGING. A POWER is the capacity to alter legal reality at a stroke: the librarian\u2019s power to revoke a booking, the owner\u2019s power to sell a house, the parliament\u2019s power to enact a statute. Its correlative, LIABILITY, is not a burden in the everyday sense but the situation of someone whose position stands within the lever\u2019s reach \u2014 the booked student whose seat the revocation reaches. Finally the IMMUNITY/DISABILITY pair caps the grammar: an immunity is legal reality fenced against a power \u2014 the reservation cannot be cancelled at whim \u2014 and its correlative is the DISABILITY, the missing lever, on the warden\u2019s side. Four rows, and the law\u2019s arithmetic of rights fits inside them.',
    },
    {
      kind: 'figure',
      caption: 'Hohfeld\u2019s square on its two axes. The four right-side relations sit on the left, their correlatives on the right, double arrows across the correlative axis; dashed arrows run down the opposite axis. Eight relations, four correlative pairs, four opposite pairs \u2014 and the loose word \u201cright\u201d names only the first row.',
      svg: pol2CFig2({ aria: 'Hohfeld\u2019s square: four rows joining claim to duty, privilege to no-right, power to liability and immunity to disability with correlative double arrows, and dashed opposite arrows joining claim to privilege and power to immunity in the left column and duty to no-right and liability to disability in the right column; footnote: correlatives run across, opposites run down.' }),
    },
    {
      kind: 'table',
      caption: 'The eight-cell Hohfeld census: each relation, the correlative it implies across the square, and a one-line instance from the college case.',
      head: ['the jural relation', 'its correlative', 'a one-line instance'],
      rows: [
        ['claim', 'duty', 'the student\u2019s claim to the seat is the librarian\u2019s duty to hold it'],
        ['duty', 'claim', 'the librarian must hold the seat because the student may demand it'],
        ['privilege', 'no-right', 'picnicking on the open lawn \u2014 nobody holds a claim that I desist'],
        ['no-right', 'privilege', 'the passer-by\u2019s inability to demand the picnicker stop is a no-right'],
        ['power', 'liability', 'the librarian may revoke the booking; the booked seat stands within reach'],
        ['liability', 'power', 'the student\u2019s reservation is the position the revocation alters'],
        ['immunity', 'disability', 'a reserved seat cannot be cancelled at whim \u2014 the rule fences it'],
        ['disability', 'immunity', 'the warden lacks the power to evict at will; that lack is the disability'],
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The loose \u201cright\u201d word hides four different things',
      text: 'When an exam question or a manifesto says \u201cthere is a RIGHT to X\u201d, ask which row of the square is doing the work. A claim needs a duty-bearer and a court; a privilege needs only the absence of claims; a power changes reality without any breach; an immunity blocks a power. Constitutional confusions are mostly row-confusions \u2014 calling a privilege a claim inflates the state\u2019s duties; calling an immunity a privilege understates the protection. The square is the trap\u2019s disarmer.',
    },
    {
      kind: 'para',
      text: 'The grammar pays because constitutional litigation lives in the rows. The free-speech case splits instantly: against the state\u2019s censor the speaker holds a CLAIM (the state bears a duty to abstain); against a private heckler she holds at most a PRIVILEGE (nobody\u2019s claim silences her, but nobody owes her a platform). The property case splits the same way and forecasts stop four: an owner\u2019s POWER to sell is one thing; an owner\u2019s IMMUNITY against arbitrary seizure is another; and when India re-housed property after 1978, it moved the owner\u2019s protection from the constitutional floor to a lower shelf \u2014 the Article 19(1)(f) census records that Hohfeldian migration.',
    },
    { kind: 'heading', text: 'The generations: from Locke to Vasak' },
    {
      kind: 'para',
      text: 'Where do rights come from? The tradition\u2019s two answers divide every syllabus that follows. The NATURAL answer says rights precede government: John Locke, in the Two Treatises of Government of 1689, argued that every person arrives holding three \u2014 life, liberty and estate \u2014 and that government\u2019s whole purpose is their protection. The CONVENTIONAL answer says rights are artefacts of legal systems: a right exists where an enactment, precedent or constitution creates it, and what enactment creates, enactment may amend. The practical test differs too: a natural right survives any statute\u2019s repeal \u2014 the repeal stands accused; a conventional right dies with its statute. The exam question \u201cis there a natural right to X?\u201d asks which side you stand on \u2014 and the honest essays argue the hinge, not the slogan.',
    },
    {
      kind: 'para',
      text: 'The natural reading ran the revolutions: the late eighteenth century\u2019s declarations on two continents wrote Locke\u2019s three into public law and made the state the rights\u2019 servant. The twentieth century then forced the tradition\u2019s greatest experiment. After a war prosecuted partly by a state that had stripped its minorities of every right by legal increments, the victors asked Locke\u2019s question at planetary scale: if rights precede governments, can the world\u2019s governments jointly declare the floor? The instrument they produced carried the most widely shared adoption vote in the United Nations\u2019 history \u2014 and its arithmetic is itself a lesson.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The UDHR census: Paris, 10 December 1948',
      text: 'The Universal Declaration of Human Rights was adopted in Paris on 10 December 1948 \u2014 the date the world marks as Human Rights Day. Its text carries 30 articles. The roll-call: of 58 UN members, 56 voted \u2014 48 in favour, 0 against, 8 abstentions. The eight abstentions tell the theory: the Soviet bloc held the Declaration too Western on the state\u2019s duties; Saudi Arabia objected on religious and cultural grounds; South Africa defended racial separation. Zero votes against, on a question of this depth, is the census\u2019s miracle; the abstentions are its honesty. The Declaration is not a treaty \u2014 the law-making was left to the two Covenants.',
    },
    {
      kind: 'para',
      text: 'The law-making took eighteen more years, and the Cold War split it in two. On 16 December 1966 the General Assembly adopted the two human rights Covenants together in resolution 2200A (XXI): civil and political rights in one, economic, social and cultural in the other \u2014 one floor, two instruments, because the blocs could not agree that one supervision should cover both halves. They entered into force separately: the ICESCR on 3 January 1976, the ICCPR eighty days later on 23 March 1976. The eighty-day gap is examinable arithmetic and a theory lesson \u2014 from 1976 the UDHR\u2019s moral floor had legal plumbing on both sides.',
    },
    {
      kind: 'para',
      text: 'The naming came last. Karel Vasak, writing in the UNESCO Courier in November 1977, organised the inheritance as THREE GENERATIONS on the French Revolution\u2019s trinity. The FIRST generation, libert\u00e9\u2019s, holds the civil-political rights \u2014 speech, conscience, due process, the vote \u2014 the state\u2019s duties of abstention. The SECOND, \u00e9galit\u00e9\u2019s, holds the economic-social-cultural rights \u2014 work, education, health, social security \u2014 the state\u2019s duties of provision. The THIRD, fraternit\u00e9\u2019s, holds the solidarity rights \u2014 development, a healthy environment, peace \u2014 claims whose duty-bearers are the community of states. Vasak\u2019s ladder is a teaching instrument, not a statute; its utility and its danger both become visible in the sorter below.',
    },
    {
      kind: 'figure',
      caption: 'The generations timeline. Locke\u2019s 1689 trinity opens the line; the UDHR follows at Paris, 10 December 1948, with 30 articles and its 48 \u2212 0 \u2212 8 vote among 56 of 58 members; both Covenants adopted together 16 December 1966; the ICESCR in force 3 January 1976 and the ICCPR 23 March 1976; Vasak names the three generations, UNESCO Courier, November 1977.',
      svg: pol2CFig3({ aria: 'A timeline from 1689 to 1977 with five badge stops: Locke\u2019s Two Treatises 1689, the UDHR adopted in Paris 10 December 1948 with 30 articles and a 48 to 0 to 8 vote among 56 of 58 members, both Covenants adopted 16 December 1966 by resolution 2200A, the ICESCR in force 3 January 1976 and the ICCPR 23 March 1976, and Vasak naming three generations in the UNESCO Courier November 1977.' }),
    },
    {
      kind: 'example',
      title: 'The generations sorter, worked',
      steps: [
        'Sol. Ten rights are given; the sorter asks one question per right \u2014 which generation\u2019s duty-shape does it carry?',
        'Bin GEN I (abstention): freedom of speech; the vote; due process; freedom from torture \u2014 4 rights.',
        'Bin GEN II (provision): the right to work; education; social security; the highest attainable standard of health \u2014 4 rights.',
        'Bin GEN III (solidarity): development; a healthy environment \u2014 2 rights.',
        'Now check the census: 4 + 4 + 2 = 10 rights in 3 bins, and each bin\u2019s duty-bearer differs \u2014 the state abstaining, the state providing, the community of states.',
        'Hence the sorter\u2019s verdict: the generation is read off the DUTY \u2014 Vasak\u2019s November 1977 naming survives every fresh sort.',
      ],
      answer: 'GEN I: speech, vote, due process, no torture; GEN II: work, education, social security, health; GEN III: development, environment \u2014 10 rights, 3 bins.',
    },
    {
      kind: 'para',
      text: 'The sorter\u2019s discipline is worth stating, because exam answers abuse it. A generation is a DUTY-SHAPE, not a decade: the first generation is old only in the sense that abstention-duties were enforced first; nothing expires when the next is named, and the third generation\u2019s claims are not luxuries awaiting the first two\u2019s completion \u2014 the floors are concurrent. Read the generations as a LADDER of enforcement styles \u2014 abstain, provide, share \u2014 never as an expiry schedule. And when a government praises one generation to dodge another \u2014 bread today, ballots someday \u2014 the ladder is being used as an excuse, exactly what Vasak\u2019s trinity was not built for.',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'proclaimed \u2014 the UDHR adopted in Paris, 10 December 1948: 30 articles, 48\u22120\u22128 among 56 of 58 members voting',
        'enacted \u2014 both Covenants adopted together, 16 December 1966, General Assembly resolution 2200A (XXI)',
        'plumbed \u2014 the ICESCR enters into force 3 January 1976, the floor\u2019s provision half supervised',
        'policed \u2014 the ICCPR enters into force 23 March 1976, eighty days behind, the abstention half supervised',
        'named \u2014 Vasak reads the whole inheritance as three generations, UNESCO Courier, November 1977',
      ],
    },
    {
      kind: 'terms',
      items: [
        { term: 'right', def: 'A claim held by a right-holder against a duty-bearer and secured by rules the state enforces; a relation, not a possession. The ledger\u2019s census: 1 claim, 3 duty-bearers, 3 duty-kinds.' },
        { term: 'correlativity', def: 'The pairing that makes rights and duties two doors into one relation: wherever a right exists a duty exists, and a demand nobody must answer is a hope, not a right. Duties without claimants \u2014 charity \u2014 are imperfect obligations.' },
        { term: 'jural relations', def: 'Hohfeld\u2019s eight relations of the 1913 Yale Law Journal paper, in four correlative pairs: claim/duty, privilege/no-right, power/liability, immunity/disability \u2014 with claim/privilege and power/immunity as opposites. The grammar every rights-argument assumes.' },
        { term: 'natural right', def: 'A right held prior to and against government: Locke\u2019s 1689 trinity of life, liberty and estate, whose protection is the state\u2019s whole purpose. Survives any statute\u2019s repeal; the repeal stands accused instead.' },
        { term: 'conventional right', def: 'A right created by enactment, precedent or constitution, binding within the system that made it and amendable by the same. Origin and repeal are both legal events \u2014 the reason written charters remain revisable.' },
        { term: 'the three generations', def: 'Vasak\u2019s 1977 ladder on the French trinity: GEN I civil-political (libert\u00e9), GEN II economic-social-cultural (\u00e9galit\u00e9), GEN III solidarity (fraternit\u00e9). A duty-shape ladder \u2014 abstain, provide, share \u2014 not an expiry schedule.' },
        { term: 'the UDHR', def: 'The Universal Declaration of Human Rights, adopted in Paris on 10 December 1948: 30 articles, carried by 48 votes to 0 against with 8 abstentions among 56 of 58 members voting. Declaration, not treaty \u2014 the Covenants carry the law.' },
        { term: 'writ', def: 'A court\u2019s written command enforcing rights; India\u2019s Article 32 arms exactly five \u2014 habeas corpus, mandamus, prohibition, certiorari, quo warranto \u2014 making the enforcement article itself a fundamental right.' },
      ],
    },
    { kind: 'heading', text: 'The Indian census: six freedoms, eight grounds, five writs' },
    {
      kind: 'para',
      text: 'India\u2019s Constitution turns the grammar into a census, and the census begins with Part III\u2019s extent: Fundamental Rights run from Article 12 to Article 35 \u2014 twenty-four articles. Article 12 defines the accused \u2014 the \u201cState\u201d against whom the rights run: government and Parliament, state legislatures and governments, local authorities, and the \u201cother authorities\u201d courts have mapped article by article. Article 13 is the enforcement hook: any law inconsistent with Part III is void to the extent of the inconsistency \u2014 judicial review written into the rights\u2019 own chapter. The remaining articles distribute the floor \u2014 equality first, then the freedoms with Article 19 at their head, then life, religion, culture, and the remedies article that arms the lot. Hold the 24 in mind; every count that follows lives inside it.',
    },
    {
      kind: 'para',
      text: 'Article 19 is the census\u2019s most examined article, and its anatomy teaches by subtraction. Clause (1) originally carried SEVEN freedoms, lettered (a) through (g); today it carries SIX, because clause (f) \u2014 the freedom to acquire, hold and dispose of property \u2014 was deleted by the Forty-fourth Amendment in 1978, and property was re-housed as Article 300A: protected against deprivation save by authority of law, but no longer a fundamental right. The surviving six: (a) speech and expression; (b) to assemble peaceably and without arms; (c) to form associations and unions; (d) to move freely throughout the territory of India; (e) to reside and settle in any part of India; (g) to practise any profession, or to carry on any occupation, trade or business. Six freedoms, one hollow seventh panel where (f) stood \u2014 a Hohfeldian migration from immunity to statutory protection.',
    },
    {
      kind: 'figure',
      caption: 'Article 19\u2019s anatomy. Six panels carry the surviving freedoms of clause (1) \u2014 speech, assembly, association, movement, residence, profession \u2014 while a hollow seventh marks clause (f), deleted by the Forty-fourth Amendment 1978 and re-housed as Article 300A. Beneath, the chip wall carries Article 19(2)\u2019s exactly eight grounds, the only ones that can curb the speech freedom.',
      svg: pol2CFig4({ aria: 'Seven panels: the six freedoms of Article 19(1) \u2014 speech and expression, assembly peaceably without arms, associations and unions, movement through India, residence anywhere in India, profession trade business \u2014 plus a hollow dashed panel for clause (f), property, deleted by the 44th Amendment 1978, now Article 300A; below, eight numbered chips carry the grounds of Article 19(2): security of the State, friendly relations with foreign States, public order, decency or morality, contempt of court, defamation, incitement to an offence, sovereignty and integrity of India.' }),
    },
    {
      kind: 'table',
      caption: 'The Article 19(2) grounds census: the exactly eight grounds that may curb the speech freedom \u2014 no ninth exists, and the closedness is the armour.',
      head: ['ground', 'the ground as the Constitution names it', 'what it guards against'],
      rows: [
        ['1', 'security of the State', 'speech that attacks the state\u2019s own security \u2014 the gravest ground'],
        ['2', 'friendly relations with foreign States', 'speech that jeopardises relations with other states'],
        ['3', 'public order', 'speech whose tendency is to disorder beyond one listener\u2019s tranquillity'],
        ['4', 'decency or morality', 'the shared floor of public standards, read narrowly by the courts'],
        ['5', 'contempt of court', 'speech that undermines the administration of justice'],
        ['6', 'defamation', 'speech that strips another\u2019s reputation without justification'],
        ['7', 'incitement to an offence', 'speech that crosses from advocacy to instigation of crime'],
        ['8', 'sovereignty and integrity of India', 'speech advocating secession or cession of territory \u2014 added in 1963'],
      ],
    },
    {
      kind: 'para',
      text: 'The grounds\u2019 discipline is the point of the census. Article 19(2) names EXACTLY eight grounds \u2014 the list is closed, so a legislature cannot add a ninth by ingenuity, nor a court. Two disciplines ride on the closed list. Each ground is read NARROWLY: a restriction must reasonably relate to the ground\u2019s object \u2014 public order does not swallow mere annoyance, nor decency the merely unconventional \u2014 and the burden of justification sits on the state. And the six freedoms are not all curbed by the same clause: 19(2) curbs only clause (a), while assembly, association, movement, residence and profession carry their own reason-limits in clauses (3) through (5). The examiner\u2019s trap offers a ninth ground \u2014 convenience, abstract national interest \u2014 and the answer is the closedness: eight, and only eight.',
    },
    {
      kind: 'para',
      text: 'Rights without remedies are recitals, and Part III\u2019s remedy article is itself a right. Article 32 empowers the Supreme Court to issue for the enforcement of fundamental rights \u201cappropriate proceedings\u201d, and the enumeration stands: EXACTLY five writs \u2014 habeas corpus, mandamus, prohibition, certiorari and quo warranto \u2014 with Parliament free to empower other courts too, as it has for the High Courts under Article 226, whose writ jurisdiction is wider. Defending the article in the Constituent Assembly on 9 December 1948, Ambedkar gave the enumeration its famous price: if asked to name the most important article, he would name Article 32 \u2014 the very soul of the Constitution and its very heart. The five writs are the heart\u2019s five chambers, and each asks a different question.',
    },
    {
      kind: 'example',
      title: 'The writ-selection census, worked',
      steps: [
        'Sol. Five situations are given; the census asks one question per situation \u2014 which chamber of Article 32 answers it?',
        'Situation one, the detainee not produced before a magistrate within the day: the remedy is PRODUCTION \u2014 habeas corpus, the body brought before the court.',
        'Situation two, the authority refusing a duty the statute commands: the remedy is COMMAND \u2014 mandamus, we order the duty done.',
        'Situation three, the lower court hearing beyond its powers while the case is still pending: the remedy is STOPPAGE \u2014 prohibition, the hearing arrested before completion.',
        'Situation four, the completed tribunal order shown to rest on jurisdictional error: the remedy is QUASHING \u2014 certiorari, the order called up and struck down.',
        'Situation five, the occupant of public office without legal title: the remedy is CHALLENGE \u2014 quo warranto, by what warrant do you hold the office?',
        'Hence the census: five situations, five writs \u2014 and Ambedkar\u2019s 9 December 1948 verdict stands.',
      ],
      answer: 'habeas corpus; mandamus; prohibition; certiorari; quo warranto \u2014 the exactly five writs of Article 32.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner: the Indian census questions',
      text: 'UPSC GS-II and Prelims run this census relentlessly: Part III\u2019s 24 articles; the six freedoms with the (f)-deletion story \u2014 44th Amendment 1978, Article 300A; the exactly eight grounds of 19(2); the exactly five writs of 32, with Ambedkar\u2019s 9 December 1948 \u201cheart and soul\u201d line as the quotation question. CUET asks the writ-matching one-liners \u2014 produce, command, stop, quash, challenge. UGC-NET adds the structure: Article 12\u2019s definition of the State, Article 13\u2019s voiding hook, and Article 32 (Supreme Court, itself a fundamental right) against Article 226 (High Courts, wider but discretionary). Answer with the closed lists \u2014 the examiners reward the census, not the sentiment.',
    },
    { kind: 'heading', text: 'Citizenship: the polis, the five modes, the three traditions' },
    {
      kind: 'para',
      text: 'Every right needs a holder, and the Constitution\u2019s chapters answer who holds them: CITIZENSHIP. Aristotle, in Book III of the Politics, gave the tradition its oldest definition, and it is a definition by ACTIVITY, not paperwork: the citizen is one who shares in judging and in office \u2014 the two activities of the polis\u2019s deciding. Residence is not enough, descent is not enough; the citizen is the participant in the city\u2019s deciding. The modern state democratised the definition by shifting it from participation to STATUS: citizenship becomes a legal membership with entry rules, and the rights follow the status. Keep Aristotle\u2019s criterion as the standard of the fully-grown citizen, because Marshall\u2019s staircase below is the modern state\u2019s climb from status toward participation.',
    },
    {
      kind: 'para',
      text: 'India\u2019s entry rules fill Part II, Articles 5 through 11 \u2014 seven articles, drafted at the moment partition made every membership question explosive. Article 11 left the detail to parliament\u2019s statute, and the statute\u2019s five ACQUISITION MODES are the census: citizenship by BIRTH, by DESCENT, by REGISTRATION, by NATURALISATION, and by INCORPORATION OF TERRITORY. Behind the first two sits the tradition\u2019s oldest divide: JUS SOLI \u2014 soil law, citizenship by birth within the territory \u2014 and JUS SANGUINIS \u2014 blood law, citizenship by descent from a citizen parent. India began the Republic close to pure jus soli and has drifted deliberately toward the descent-and-naturalisation end; the five modes are the pegs on which that drift hangs, and the sorter below runs five fresh claims onto them.',
    },
    {
      kind: 'table',
      caption: 'The five acquisition modes of Indian citizenship, with the claim each answers and the jus-family each belongs to.',
      head: ['mode', 'the claim it answers', 'the family'],
      rows: [
        ['birth', 'born within India\u2019s territory on the statutory date \u2014 the soil confers the status', 'jus soli'],
        ['descent', 'born abroad to a citizen parent \u2014 the bloodline carries the status, with registration-of-birth terms', 'jus sanguinis'],
        ['registration', 'a long-resident person of Indian connection applies and is registered \u2014 membership by documented kinship', 'statutory middle'],
        ['naturalisation', 'a foreigner qualifies after the statutory residence period and takes citizenship by application \u2014 membership earned', 'earned status'],
        ['incorporation of territory', 'a territory merges into India and its people become citizens by the incorporation\u2019s terms', 'collective event'],
      ],
    },
    {
      kind: 'para',
      text: 'What does the status contain once acquired? T. H. Marshall\u2019s Citizenship and Social Class of 1950 answered with the century-mapping every syllabus quotes: citizenship\u2019s elements matured in three centuries. The CIVIL element \u2014 contract, property, belief, the courts\u2019 equal justice \u2014 was the eighteenth century\u2019s achievement, built by the courts. The POLITICAL element \u2014 the vote and the right to office \u2014 was the nineteenth century\u2019s, built by parliament and the widening franchise. The SOCIAL element \u2014 welfare, education, health, the shared minimum \u2014 was the twentieth century\u2019s, built by the welfare state. Marshall\u2019s staircase is a claim about ORDER (each element rode on the last) and a claim about DIRECTION (the status thickens toward the social) \u2014 and both are examinable.',
    },
    {
      kind: 'figure',
      caption: 'Marshall\u2019s three-step staircase. The civil step \u2014 courts, contract, property, belief \u2014 rises in the eighteenth century; the political step \u2014 parliament, the vote, office \u2014 in the nineteenth; the social step \u2014 welfare, education, health, the shared minimum \u2014 in the twentieth. Each step was built on the last \u2014 the climb from status toward participation.',
      svg: pol2CFig5({ aria: 'A three-step staircase: the civil element of the 18th century with courts, contract, property and belief; the political element of the 19th century with parliament, the vote and office; the social element of the 20th century with welfare, education, health and the shared minimum; arrows climb from step to step; footnote: each element built on the last.' }),
    },
    {
      kind: 'para',
      text: 'The status also has an outer edge, and the edge is where headlines live \u2014 name the instruments honestly. The diaspora\u2019s millions hold passports of other states while keeping the ties, and India\u2019s answer has been a ladder of statuses short of citizenship. The OVERSEAS CITIZEN OF INDIA scheme, launched in 2005, grants a foreign national of Indian origin a life-long visa-like card \u2014 residence and economic rights without the vote or office: an OCI is not a citizen. The 2015 merger folded the older PIO card into the OCI scheme. And the Citizenship Amendment Act, assented on 12 December 2019, offered an accelerated naturalisation path to six named persecuted minorities from three named neighbours \u2014 defended as humanitarian, challenged as reading religion into the acquisition rules; the debate is live, the courts hold the docket, and an exam answer should say exactly that and no more.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The diaspora census: OCI 2005, PIO merger 2015, CAA 12 December 2019',
      text: 'Three instruments mark citizenship\u2019s outer edge. 2005: the OCI scheme \u2014 a life-long visa-like status for foreign nationals of Indian origin, without vote or office. 2015: the PIO card merges into OCI \u2014 one card, one scheme. 12 December 2019: the CAA\u2019s assent \u2014 an accelerated path for six named persecuted minorities from three named neighbours, defended as rescue, challenged as religious selection. The honest line: the first two are settled diaspora administration; the third is a live constitutional debate before the courts \u2014 name the date, the mechanism and the live-ness in one breath.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner: citizenship questions',
      text: 'UPSC Prelims asks Part II\u2019s census cold: Articles 5\u201311 = 7 articles; the five acquisition modes in order; the jus soli/jus sanguinis pair; OCI\u2019s 2005 launch and its no-vote status; the PIO merger year 2015; the CAA\u2019s assent date 12 December 2019. GS-II asks the modes\u2019 drift narrative and the OCI/PIO/CAA ladder of statuses. UGC-NET adds theory: Aristotle\u2019s Politics III two-activity definition; Marshall\u2019s 1950 three elements mapped to three centuries; and the essay favourite \u2014 \u201ccitizenship is a status becoming a practice\u201d \u2014 answered with Marshall\u2019s staircase against Aristotle\u2019s criterion.',
    },
    {
      kind: 'para',
      text: 'The five stops now close into one architecture. The right is the citizen\u2019s claim: the relation and the grammar give the claim its parts, the generations give it their international floor, the Indian census gives the citizen the counts and the writs, citizenship gives the claimant her legal identity. Read backwards, citizenship is rights\u2019 filing system \u2014 five modes admitting the holders, twenty-four articles listing the holdings, five writs enforcing them, three generations sorting the duties they bind. Read forwards, rights are citizenship\u2019s substance: a status without claims is a passport without countries. The census is the argument\u2019s skeleton; the citizen is its flesh.',
    },
    {
      kind: 'quiz',
      title: 'Rights and Citizenship \u2014 five questions',
      items: [
        {
          q: 'Hohfeld\u2019s correlative of a claim is \u2014',
          options: [
            'a privilege',
            'a duty',
            'a power',
            'an immunity',
            'a liability',
          ],
          answer: 1,
          explain: 'Correlatives run claim\u2194duty: the claim IS the duty-bearer\u2019s obligation. A privilege (0) is a claim\u2019s OPPOSITE, not its correlative; power (2) correlates with liability (4); immunity (3) with disability.',
        },
        {
          q: 'The adoption census of the Universal Declaration of Human Rights reads \u2014',
          options: [
            '48 for, 2 against, 6 abstentions among 56 voting',
            '50 for, 0 against, 6 abstentions among 56 voting',
            '40 for, 0 against, 8 abstentions among 48 voting',
            '48 for, 0 against, 8 abstentions among 56 of 58 members voting',
            '56 for, 0 against, 2 abstentions among all 58 members',
          ],
          answer: 3,
          explain: 'Paris, 10 December 1948: 48 for \u2212 0 against \u2212 8 abstentions = 56 voting, out of 58 members, with two members not voting. Options 0\u20132 garble the arithmetic (the vote was unanimous FOR among the non-abstaining); option 4 forgets the abstentions and the two silent members.',
        },
        {
          q: 'Clause (f) of Article 19(1), the property freedom, was deleted by \u2014',
          options: [
            'the 42nd Amendment, 1976',
            'the 44th Amendment, 1978, property surviving as Article 300A',
            'the 24th Amendment, 1971',
            'the 52nd Amendment, 1985',
            'the 61st Amendment, 1989',
          ],
          answer: 1,
          explain: 'The 44th Amendment of 1978 deleted clause (f) and re-housed property as Article 300A \u2014 protected by law, but no longer fundamental. The 42nd (0) was the Emergency-era amendment of 1976; the 24th (2) settled Parliament\u2019s amending power; the 52nd (3) added the anti-defection schedule; the 61st (4) lowered the voting age to 18.',
        },
        {
          q: 'Which list names exactly the five writs Article 32 empowers the Supreme Court to issue?',
          options: [
            'habeas corpus, mandamus, prohibition, certiorari, quo warranto',
            'habeas corpus, mandamus, injunction, certiorari, execution',
            'habeas corpus, mandamus, prohibition, declaration, quo warranto',
            'mandamus, injunction, prohibition, certiorari, attachment',
            'habeas corpus, mandamus, prohibition, certiorari, restitution',
          ],
          answer: 0,
          explain: 'Article 32\u2019s five are habeas corpus (produce the body), mandamus (do the duty), prohibition (stop the hearing), certiorari (quash the order) and quo warranto (show your title). Injunction, declaration, execution, attachment and restitution (options 1\u20134) are civil remedies, not the five writs of the constitutional census.',
        },
        {
          q: 'In Marshall\u2019s Citizenship and Social Class (1950), the three elements matured in the order \u2014',
          options: [
            'political 19th, social 20th, civil 18th',
            'social 18th, political 19th, civil 20th',
            'political 18th, social 19th, civil 20th',
            'civil 20th, political 19th, social 18th',
            'civil 18th, political 19th, social 20th',
          ],
          answer: 4,
          explain: 'Marshall\u2019s mapping runs civil to the eighteenth century (courts, contract, property, belief), political to the nineteenth (the vote, office, parliament) and social to the twentieth (welfare, education, health). Every rival scrambles the pairs; the staircase climbs civil \u2192 political \u2192 social.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Rights and Citizenship \u2014 exercise set',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Define a right on the relational reading, naming the two roles the relation assigns and the machinery that secures the claim.',
              solution: [
                'Sol. The definition is relational, so the roles come first.',
                'A right is a claim held by a RIGHT-HOLDER against a DUTY-BEARER, secured by rules the state enforces.',
                'Now check the pairing: claim and duty are one relation seen from two doors \u2014 correlativity.',
                'Hence the test: name the claim, who must answer it, and the rule that makes the answer enforceable.',
              ],
              answer: 'A claim by a right-holder against a duty-bearer, secured by state-enforced rules; correlativity pairs claim with duty.',
            },
            {
              q: 'Write Hohfeld\u2019s four correlative pairs from memory and mark which pair the everyday word \u201cright\u201d usually names.',
              solution: [
                'Sol. The grammar has four rows; the census is 8 relations in 4 pairs.',
                'Row one: claim/duty \u2014 the student\u2019s claim to the seat and the librarian\u2019s duty to hold it.',
                'Row two: privilege/no-right \u2014 picnicking on the lawn against nobody\u2019s claim to stop me.',
                'Row three: power/liability \u2014 the librarian\u2019s revocation lever against the booked student\u2019s exposed seat.',
                'Row four: immunity/disability \u2014 the seat-holder\u2019s fenced reservation against the warden\u2019s missing lever.',
                'So the everyday \u201cright\u201d names row one \u2014 the exam\u2019s job is to catch it naming rows two to four.',
              ],
              answer: 'claim/duty; privilege/no-right; power/liability; immunity/disability \u2014 the loose word names claim/duty.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Complete Hohfeld\u2019s square for the librarian case: give each right-side relation its correlative and a one-line instance (claim, privilege, power, immunity on the student\u2019s side).',
              solution: [
                'Sol. The square completes row by row; the case supplies the instances.',
                'Claim \u2194 duty: the student\u2019s claim to the reserved seat is the librarian\u2019s duty to hold it.',
                'Privilege \u2194 no-right: the student may picnic on the lawn; nobody may demand desistance.',
                'Power \u2194 liability: the librarian may revoke a booking; the booked seat stands within the lever\u2019s reach.',
                'Immunity \u2194 disability: the reservation cannot be cancelled at whim; the warden lacks the evicting power.',
                'Hence the completed square: 4 correlative pairs, 8 relations, one case \u2014 the grammar exhausted.',
              ],
              answer: 'claim\u2194duty; privilege\u2194no-right; power\u2194liability; immunity\u2194disability \u2014 all eight placed on the librarian case.',
              figures: [
                {
                  caption: 'The completed Hohfeld square for the librarian case: four correlative pairs with one-line instances, the eight relations exhausting the grammar of one reserved seat.',
                  svg: pol2CSol2({ aria: 'A completed Hohfeld square for the librarian case: four rows pairing claim with duty, privilege with no-right, power with liability and immunity with disability, each with a one-line instance, footnoted by the eight relations exhausting the grammar of the seat.' }),
                },
              ],
            },
            {
              q: 'Recount the UDHR\u2019s adoption arithmetic and state what the zero and the eight each teach.',
              solution: [
                'Sol. Two additions, then two morals.',
                'Add the roll-call: 48 for + 0 against + 8 abstentions = 56 voting, out of 58 members \u2014 two did not vote.',
                'Now price the zero: no state voted against the floor \u2014 the consensus\u2019s miracle, Paris, 10 December 1948.',
                'So price the eight: the Soviet bloc, Saudi Arabia and South Africa abstained on visible objections \u2014 the consensus\u2019s honesty.',
                'Hence both at once: the floor was declared by all who voted; the quarrels were recorded as abstentions, not erased.',
              ],
              answer: '48 + 0 + 8 = 56 of 58 voting; the zero is the consensus, the eight its recorded quarrels.',
            },
            {
              q: 'On Hohfeld\u2019s OPPOSITE axis, state why claim and privilege exclude each other, and give the duty-side mirror of the exclusion.',
              solution: [
                'Sol. The opposite axis runs down the square; the exclusion is definitional.',
                'A claim is a demand that others act or forbear; a privilege is the freedom to act without any claim against it.',
                'Now the exclusion: where I hold a privilege, NO claim against my act exists \u2014 the two cannot both be true of the same act.',
                'The mirror: duty and no-right are opposites on the duty side \u2014 where a duty binds, the claim-freedom it answers is gone.',
                'Hence the two axes: correlatives across imply, opposites down exclude.',
              ],
              answer: 'Claim excludes privilege on the same act; duty excludes no-right \u2014 opposites run down the square.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Select the writ for each: (a) a detainee held beyond production before a magistrate; (b) a municipality refusing a statutory duty to clear the drains; (c) a pending trial before a judge lacking jurisdiction; (d) a completed order of a tribunal without jurisdiction; (e) a person exercising a public office without legal title.',
              solution: [
                'Sol. Article 32\u2019s five writs answer one question each; match question to situation.',
                '(a) habeas corpus \u2014 the body must be produced before the court.',
                '(b) mandamus \u2014 the duty is statutory, so the command orders the drains cleared.',
                '(c) prohibition \u2014 the defect is jurisdiction and the hearing is PENDING, so the writ arrests it now.',
                '(d) certiorari \u2014 the order is COMPLETE and jurisdictionally void, so the writ quashes it on review.',
                '(e) quo warranto \u2014 the office is held without title, so the writ demands the warrant.',
                'Hence the census: produce, command, stop, quash, challenge.',
              ],
              answer: '(a) habeas corpus; (b) mandamus; (c) prohibition; (d) certiorari; (e) quo warranto.',
              figures: [
                {
                  caption: 'The writ-selection map: five numbered situations on the left, their five writs on the right, with the command each writ carries listed beneath.',
                  svg: pol2CSol1({ aria: 'The writ-selection map: five numbered situations \u2014 the detainee, the refusing authority, the pending jurisdiction-free trial, the void completed order, the office without title \u2014 each arrowed to its writ: habeas corpus, mandamus, prohibition, certiorari, quo warranto.' }),
                },
              ],
            },
            {
              q: 'Sort into Vasak\u2019s three generations: freedom of the press; the right to primary education; the right to peace; the right against arbitrary arrest; the right to an adequate standard of living; the right to development.',
              solution: [
                'Sol. Sort by duty-shape \u2014 abstain, provide, share \u2014 not by the right\u2019s age.',
                'GEN I (abstain): freedom of the press; the right against arbitrary arrest \u2014 civil-political, duties of forbearance.',
                'GEN II (provide): primary education; an adequate standard of living \u2014 economic-social-cultural, duties of provision.',
                'GEN III (share): peace; development \u2014 solidarity claims on the community of states.',
                'So the census: 2 + 2 + 2 = 6 rights in 3 bins, cited to Vasak\u2019s November 1977.',
              ],
              answer: 'GEN I: press, no arbitrary arrest; GEN II: education, standard of living; GEN III: peace, development.',
            },
            {
              q: 'Enumerate Article 19(2)\u2019s grounds and explain why the list\u2019s closedness, not the grounds\u2019 content, is the freedom\u2019s real armour.',
              solution: [
                'Sol. Eight grounds first, then the closedness argument.',
                'The exactly eight: security of the State; friendly relations with foreign States; public order; decency or morality; contempt of court; defamation; incitement to an offence; sovereignty and integrity of India.',
                'Now the argument: the list is CLOSED \u2014 a legislature cannot add a ninth ground by statute, nor a court by invention.',
                'So every curb must squeeze into an existing ground, read narrowly; convenience and abstract \u201cnational interest\u201d never qualify.',
                'Hence the armour: the freedom\u2019s shield is arithmetic \u2014 eight, and only eight.',
              ],
              answer: 'Eight closed grounds; the shield is the list\u2019s closedness \u2014 no ninth ground exists.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Classify into the five acquisition modes: (a) a child born in Patna to two Indian citizens; (b) a child born in London to an Indian-citizen father; (c) a long-resident spouse of Indian connection applies and is registered; (d) a French graduate naturalises after the statutory residence period; (e) Pondicherry\u2019s residents when the territory merged with India.',
              solution: [
                'Sol. Five claims, five modes \u2014 match claim to peg.',
                '(a) birth \u2014 jus soli: the soil of Patna confers the status on the statutory terms.',
                '(b) descent \u2014 jus sanguinis: the citizen father\u2019s bloodline carries the status abroad.',
                '(c) registration \u2014 the documented-connection route: residence and kinship make the application registrable.',
                '(d) naturalisation \u2014 the earned route: residence period served, application granted.',
                '(e) incorporation of territory \u2014 the collective route: merger\u2019s terms make the residents citizens.',
                'Hence the census: soil, blood, kinship, earning, merger \u2014 Part II\u2019s five pegs in Articles 5\u201311 = 7 articles.',
              ],
              answer: '(a) birth; (b) descent; (c) registration; (d) naturalisation; (e) incorporation of territory.',
              figures: [
                {
                  caption: 'The modes sorter: five numbered claims into the five acquisition modes, with the jus soli / jus sanguinis split marked on the first two.',
                  svg: pol2CSol3({ aria: 'The modes sorter: five numbered claims \u2014 birth in Patna, birth in London, the registered migrant, the naturalised graduate, Pondicherry\u2019s merger \u2014 each arrowed to its acquisition mode from birth and descent to registration, naturalisation and incorporation of territory.' }),
                },
              ],
            },
            {
              q: 'Place Marshall\u2019s three elements with their institutions and centuries: contract enforced in courts; the widening franchise; the pension and the school-leaving age.',
              solution: [
                'Sol. Each element rides with its century and its builder.',
                'Contract enforced in courts \u2014 the CIVIL element, the eighteenth century, built by the courts.',
                'The widening franchise \u2014 the POLITICAL element, the nineteenth century, built by parliament.',
                'The pension and the school-leaving age \u2014 the SOCIAL element, the twentieth century, built by the welfare state.',
                'So the staircase: civil 18th \u2192 political 19th \u2192 social 20th \u2014 each step built on the last.',
                'Hence Marshall\u2019s double claim: the order is historical, the direction his wager.',
              ],
              answer: 'civil 18th (courts); political 19th (franchise); social 20th (welfare, schools).',
            },
            {
              q: 'State the two Covenants\u2019 adoption and entry-into-force dates, compute the gap between the entry dates, and say what the split into two instruments teaches.',
              solution: [
                'Sol. Four dates, one subtraction, one moral.',
                'Adopted together: 16 December 1966, General Assembly resolution 2200A (XXI).',
                'Entry into force: the ICESCR on 3 January 1976; the ICCPR on 23 March 1976.',
                'Now subtract: 3 January to 23 March 1976, a leap year, is a gap of 80 days.',
                'So the moral: one floor, two instruments \u2014 the Cold War split the supervision.',
                'Hence the exam pair: adopted together, in force apart.',
              ],
              answer: 'adopted 16 December 1966; ICESCR 3 January 1976; ICCPR 23 March 1976; gap = 80 days.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Essay: \u201cNatural rights need no charter; conventional rights need no nature.\u201d Defend both halves, then locate the hinge where each tradition must borrow from the other.',
              solution: [
                'Sol. Defend each half on its own ground, then expose the hinge.',
                'First half: a natural right \u2014 Locke\u2019s 1689 life, liberty, estate \u2014 claims validity prior to enactment; its charter only RECORDS it, so repeal stands accused rather than the right expiring.',
                'Second half: a conventional right exists exactly where enactment creates it; no appeal to nature is needed, and amendment is ordinary legality, not sacrilege.',
                'Now the hinge: the natural tradition needs enactment to make rights enforceable \u2014 conscience is not a court.',
                'The conventional tradition needs a natural floor to legitimise the enactments themselves \u2014 otherwise \u201clegal\u201d cannot mean \u201crightful\u201d, and legalised injustice loses its criticism.',
                'Hence the verdict: nature supplies the floor\u2019s legitimacy, charters supply the floor\u2019s plumbing \u2014 and the UDHR\u2019s 48\u22120\u22128 is the hinge made visible.',
              ],
              answer: 'Nature legitimises, charters enforce \u2014 each tradition borrows precisely what the other supplies.',
            },
            {
              q: 'Reconstruct the rights-duties dialectic and test it against the two edge cases: imperfect obligations (charity) and privileges (the lawn).',
              solution: [
                'Sol. State the thesis, then run the edges.',
                'The thesis: every right purchases someone\u2019s duty \u2014 correlativity \u2014 so a right without a duty-bearer is a wish without a bank.',
                'Edge one, charity: a duty of beneficence with NO determinable claimant \u2014 an imperfect obligation; conscience enforces, court does not.',
                'Now the lesson of edge one: duties do not always create rights; the dialectic binds right to duty, not duty to right.',
                'Edge two, the lawn: my privilege looks duty-free, yet its correlative is everyone\u2019s NO-RIGHT \u2014 so liberties have correlatives too, but the correlative is an absence.',
                'Hence the tested thesis: correlativity holds across the square \u2014 every right implies its row\u2019s correlative, presence or absence.',
              ],
              answer: 'Every right implies its correlative; charity shows duty without right, the lawn shows liberty with an absence-correlative.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Synthesis: what do the UDHR\u2019s 48\u22120\u22128 vote and Part III\u2019s 24-article census JOINTLY teach about the architecture of rights?',
              solution: [
                'Sol. Each census teaches alone, then jointly.',
                'The vote alone: a floor declared near-universally \u2014 48 for, 0 against, 8 abstentions among 56 of 58 \u2014 with the quarrels visible in the abstentions.',
                'The census alone: a floor can be ENUMERATED \u2014 24 articles, six freedoms, exactly eight grounds, exactly five writs \u2014 architecture, not rhetoric.',
                'Now jointly: rights\u2019 architecture is CONSENSUS plus COUNT \u2014 the moral floor agreed wide, the legal floor built in closed lists.',
                'So the teaching: declarations win legitimacy by near-unanimity; constitutions win enforceability by enumeration \u2014 a right needs both.',
                'Hence the joint verdict: 48\u22120\u22128 and Articles 12\u201335 are one lesson \u2014 rights are consensus made countable.',
              ],
              answer: 'Consensus plus count: near-unanimous declaration legitimises the floor, closed enumeration makes it enforceable.',
            },
            {
              q: 'Synthesis: prove the lesson\u2019s five stops are ONE architecture \u2014 relation, grammar, generations, census, citizenship \u2014 and name the single identity that binds them.',
              solution: [
                'Sol. The proof is presupposition: each stop presumes the previous.',
                'Stop one\u2019s relation presumes nothing \u2014 claim and duty-bearer are the atoms.',
                'Stop two\u2019s grammar presupposes stop one: the eight relations ARE the claim\u2019s possible shapes.',
                'Stop three\u2019s generations presuppose stop two: abstentions, provisions and solidarity are duty-shapes the grammar can already name.',
                'Stop four\u2019s census presupposes stop three: the 24 articles and five writs enumerate and enforce that floor.',
                'Stop five\u2019s citizenship presupposes stop four: five modes admit the holders whose claims the writs enforce.',
                'Hence the binding identity: THE CITIZEN IS THE RIGHT-HOLDER \u2014 one architecture, one holder, five stops, no gaps.',
              ],
              answer: 'Each stop presupposes the last; the citizen-right-holder identity binds all five.',
            },
          ],
        },
      ],
    },
  ],
}
