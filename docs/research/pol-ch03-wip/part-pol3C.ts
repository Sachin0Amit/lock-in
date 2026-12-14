import type { Lesson } from '../../../src/data/library/types'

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
