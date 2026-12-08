import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* seat C palette + font (BOOK_FORMAT vivid table — warm hues only)    */
/* ------------------------------------------------------------------ */
const c1C = {
  ink: '#166534',
  mid: '#65a30d',
  teal: '#0d9488',
  tealInk: '#0f766e',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  green: '#16a34a',
  panel: '#fef3c7',
  panel2: '#ffedd5',
  sep: '#fcd34d',
  faint: '#5eead4',
  white: '#ffffff',
  paper: '#fffdf5',
}
const f1C = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r1C = (v: number): number => Math.round(v * 10) / 10

const pol1CTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c1C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r1C(x)}" y="${r1C(y)}" font-family="${f1C}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const pol1CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c1C.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r1C(x1)}" y1="${r1C(y1)}" x2="${r1C(x2)}" y2="${r1C(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const pol1CRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1C(x)}" y="${r1C(y)}" width="${r1C(w)}" height="${r1C(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol1CRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1C(x)}" y="${r1C(y)}" width="${r1C(w)}" height="${r1C(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol1CBar = pol1CRect

const pol1CDot = (x: number, y: number, color = c1C.ink, r = 4): string =>
  `<circle cx="${r1C(x)}" cy="${r1C(y)}" r="${r}" fill="${color}"/>`

const pol1CArrow = (x1: number, y1: number, x2: number, y2: number, color = c1C.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return pol1CLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r1C(x2)},${r1C(y2)} ${r1C(bx + px * 4.5)},${r1C(by + py * 4.5)} ${r1C(bx - px * 4.5)},${r1C(by - py * 4.5)}" fill="${color}"/>`
}

const pol1CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* B1 — Montevideo Article 1: the four qualifications */
const pol1CFig1 = (o: { aria: string }): string => {
  const W = 880, H = 400
  const p: string[] = []
  p.push(pol1CTxt(440, 30, 'Montevideo Convention Article 1 (signed 26 Dec 1933; in force 26 Dec 1934)', 13.5, c1C.ink, 'middle', '700'))
  p.push(pol1CTxt(440, 54, 'the state as a person of international law should possess:', 12, c1C.tealInk, 'middle'))
  const quals: Array<[number, string, string]> = [
    [80, 'A. PERMANENT POPULATION', 'people who live there,\nnot visitors'],
    [300, 'B. DEFINED TERRITORY', 'a piece of the map\nthe state calls its own'],
    [520, 'C. GOVERNMENT', 'an authority that\ncan command and deliver'],
    [720, 'D. CAPACITY FOR RELATIONS', 'the ability to hold\nforeign relations'],
  ]
  for (const [x, big, small] of quals) {
    p.push(pol1CRrect(x, 90, 190, 120, 12, c1C.panel, c1C.green, 1.8))
    const words = big.split(' ')
    p.push(pol1CTxt(x + 95, 118, words[0] + ' ' + (words[1] || ''), 11.5, c1C.ink, 'middle', '700'))
    p.push(pol1CTxt(x + 95, 134, (words.slice(2).join(' ') || ''), 11.5, c1C.ink, 'middle', '700'))
    const lines = small.split('\n')
    lines.forEach((l, k) => p.push(pol1CTxt(x + 95, 162 + k * 16, l, 10, c1C.tealInk, 'middle')))
  }
  p.push(pol1CTxt(440, 250, 'the FOURTH qualification is the political one: capacity for relations presumes', 12, c1C.orange, 'middle', '700'))
  p.push(pol1CTxt(440, 270, 'recognition \u2014 the de jure ledger of seat B drawn into international law', 12, c1C.orange, 'middle', '700'))
  /* scale bars: population + territory spans */
  const base = 340, scaleP = 0.00008, scaleT = 0.0000018
  p.push(pol1CLine(80, base, 800, base, c1C.ink, 1.8))
  p.push(pol1CBar(110, base - 1, 90, 12, c1C.teal, c1C.amber, 1.6))
  p.push(pol1CTxt(155, base - 10, 'microstate ~10,000 people', 9.5, c1C.tealInk, 'middle'))
  p.push(pol1CBar(110, base - 24, 90, 12, c1C.orange, c1C.amber, 1.6))
  p.push(pol1CTxt(155, base - 33, 'India 1,408 million', 9.5, c1C.orange, 'middle'))
  p.push(pol1CBar(560, base - 1, 60, 12, c1C.teal, c1C.amber, 1.6))
  p.push(pol1CTxt(590, base - 10, 'Vatican 0.44 km\u00b2', 9.5, c1C.tealInk, 'middle'))
  p.push(pol1CBar(560, base - 24, 110, 12, c1C.orange, c1C.amber, 1.6))
  p.push(pol1CTxt(615, base - 33, 'Russia 17.1 million km\u00b2', 9.5, c1C.orange, 'middle'))
  p.push(pol1CTxt(440, 380, 'the qualifications set NO minimum size \u2014 the state is a legal form, not a size class', 12.5, c1C.orange, 'middle', '700'))
  return pol1CSvg(W, H, o.aria, p)
}

/* B2 — sovereignty's internal and external faces */
const pol1CFig2 = (o: { aria: string }): string => {
  const W = 800, H = 420
  const p: string[] = []
  p.push(pol1CTxt(400, 30, 'sovereignty\u2019s two faces: supremacy inside, independence outside', 13.5, c1C.ink, 'middle', '700'))
  p.push(pol1CRrect(60, 80, 320, 220, 12, c1C.panel, c1C.green, 1.8))
  p.push(pol1CTxt(220, 110, 'INTERNAL SOVEREIGNTY', 12.5, c1C.ink, 'middle', '700'))
  p.push(pol1CTxt(220, 138, 'supreme within the territory:', 11.5, c1C.tealInk, 'middle'))
  p.push(pol1CTxt(220, 156, 'no internal rival is above it', 11.5, c1C.tealInk, 'middle'))
  p.push(pol1CTxt(220, 196, 'the state\u2019s commands bind', 11, c1C.teal, 'middle'))
  p.push(pol1CTxt(220, 214, 'every person and group inside', 11, c1C.teal, 'middle'))
  p.push(pol1CTxt(220, 250, 'challenged by: rebellion,', 11, c1C.teal, 'middle'))
  p.push(pol1CTxt(220, 268, 'secession, captured institutions', 11, c1C.teal, 'middle'))
  p.push(pol1CRrect(420, 80, 320, 220, 12, c1C.panel2, c1C.amber, 1.8))
  p.push(pol1CTxt(580, 110, 'EXTERNAL SOVEREIGNTY', 12.5, c1C.ink, 'middle', '700'))
  p.push(pol1CTxt(580, 138, 'independent outside the territory:', 11.5, c1C.tealInk, 'middle'))
  p.push(pol1CTxt(580, 156, 'no external master above it', 11.5, c1C.tealInk, 'middle'))
  p.push(pol1CTxt(580, 196, 'the state answers to no', 11, c1C.teal, 'middle'))
  p.push(pol1CTxt(580, 214, 'higher authority abroad', 11, c1C.teal, 'middle'))
  p.push(pol1CTxt(580, 250, 'challenged by: conquest,', 11, c1C.teal, 'middle'))
  p.push(pol1CTxt(580, 268, 'puppetry, treaty-supervision', 11, c1C.teal, 'middle'))
  p.push(pol1CTxt(400, 340, 'the two faces travel together in the settled case \u2014 and divorce precisely in the', 12.5, c1C.orange, 'middle', '700'))
  p.push(pol1CTxt(400, 364, 'hard cases: the puppet state (internal yes, external no), the sanctuary regime', 12, c1C.tealInk, 'middle'))
  p.push(pol1CTxt(400, 388, '(external forms, internal fragmented)', 12, c1C.tealInk, 'middle'))
  return pol1CSvg(W, H, o.aria, p)
}

/* B3 — the state against its neighbours (nation, country, government) */
const pol1CFig3 = (o: { aria: string }): string => {
  const W = 860, H = 430
  const p: string[] = []
  p.push(pol1CTxt(430, 30, 'four words, one map point: state \u2260 nation \u2260 country \u2260 government', 13.5, c1C.ink, 'middle', '700'))
  const cards: Array<[number, string, string, string, string, string]> = [
    [40, 'THE STATE', 'the legal-political form:', 'population + territory + government + capacity (Montevideo)', c1C.panel, c1C.green, 'sovereign inside and out'],
    [250, 'THE NATION', 'the community of belonging:', 'a people imagining itself common \u2014 psychological, not legal', c1C.panel2, c1C.amber, 'may lack a state (the stateless nation)'],
    [460, 'THE COUNTRY', 'the geographical unit:', 'the territory itself \u2014 the map\u2019s shading', c1C.panel, c1C.orange, 'can host many states or none'],
    [650, 'THE GOVERNMENT', 'the operating crew:', 'the institutions and persons exercising the state\u2019s power now', c1C.panel2, c1C.red, 'changes hands; the state continues'],
  ]
  for (const [x, big, mid, small, fill, stroke, foot] of cards) {
    p.push(pol1CRrect(x, 80, 180, 210, 12, fill, stroke, 1.8))
    p.push(pol1CTxt(x + 90, 108, big, 12, c1C.ink, 'middle', '700'))
    p.push(pol1CTxt(x + 90, 130, mid, 10, c1C.tealInk, 'middle'))
    const words = small.split(' ')
    const lines = ['']
    for (const w of words) {
      if ((lines[lines.length - 1] + ' ' + w).trim().length > 26) lines.push(w)
      else lines[lines.length - 1] = (lines[lines.length - 1] + ' ' + w).trim()
    }
    lines.slice(0, 5).forEach((l, k) => p.push(pol1CTxt(x + 90, 154 + k * 15, l, 9.5, c1C.teal, 'middle')))
    p.push(pol1CTxt(x + 90, 254, foot.slice(0, 28), 9, c1C.orange, 'middle'))
    p.push(pol1CTxt(x + 90, 268, foot.slice(28), 9, c1C.orange, 'middle'))
  }
  p.push(pol1CTxt(430, 330, 'the exam\u2019s classic pair: the NATION-STATE \u2014 the case where the state\u2019s borders and', 12.5, c1C.orange, 'middle', '700'))
  p.push(pol1CTxt(430, 352, 'the nation\u2019s imagined community coincide \u2014 the EXCEPTION the map must explain,', 12.5, c1C.orange, 'middle', '700'))
  p.push(pol1CTxt(430, 374, 'not the rule (most states host many nations; most nations span many states)', 12, c1C.tealInk, 'middle'))
  p.push(pol1CTxt(430, 406, 'the government is the state\u2019s crew; the state is the SHIP \u2014 crews change, ships persist', 12, c1C.tealInk, 'middle'))
  return pol1CSvg(W, H, o.aria, p)
}

/* B4 — the Indian state-making witness */
const pol1CFig4 = (o: { aria: string }): string => {
  const W = 880, H = 440
  const p: string[] = []
  p.push(pol1CTxt(440, 30, 'the Indian state-making witness: the Constituent Assembly\u2019s verified census', 13.5, c1C.ink, 'middle', '700'))
  const marks: Array<[number, string, string]> = [
    [110, '9 Dec 1946', 'the Assembly first sits;'],
    [300, 'Aug 1947', 'seats 389 \u2192 299 as'],
    [500, '26 Nov 1949', 'the Constitution adopted'],
    [700, '26 Jan 1950', 'it takes effect'],
  ]
  const y = 150
  p.push(pol1CLine(50, y, 830, y, c1C.ink, 2))
  for (const [x, yr, note] of marks) {
    p.push(pol1CDot(x, y, c1C.green, 7))
    p.push(pol1CTxt(x, y - 34, yr, 12.5, c1C.ink, 'middle', '700'))
    const words = note.split(' ')
    const lines = ['']
    for (const w of words) {
      if ((lines[lines.length - 1] + ' ' + w).trim().length > 24) lines.push(w)
      else lines[lines.length - 1] = (lines[lines.length - 1] + ' ' + w).trim()
    }
    lines.slice(0, 2).forEach((l, k) => p.push(pol1CTxt(x, y + 24 + k * 15, l, 9.5, c1C.tealInk, 'middle')))
  }
  p.push(pol1CTxt(440, 220, '2 years 11 months 18 days \u00b7 167 sitting days \u00b7 395 articles \u00b7 22 parts \u00b7 8 schedules', 12.5, c1C.orange, 'middle', '700'))
  const roles: Array<[string, string]> = [
    ['Sachchidananda Sinha', 'temporary president'],
    ['Dr. Rajendra Prasad', 'permanent president'],
    ['B.N. Rau', 'constitutional advisor'],
    ['B.R. Ambedkar', 'drafting committee chairman'],
  ]
  let ry = 260
  for (const [name, role] of roles) {
    p.push(pol1CRrect(140, ry, 600, 30, 8, c1C.paper, c1C.sep, 1.4))
    p.push(pol1CTxt(170, ry + 20, name, 11, c1C.ink, 'start', '700'))
    p.push(pol1CTxt(700, ry + 20, role, 10.5, c1C.tealInk, 'end'))
    ry += 36
  }
  p.push(pol1CTxt(440, 420, 'the state-making craft is the sovereignty lesson made concrete: a legal form built, populated,', 12, c1C.orange, 'middle', '700'))
  return pol1CSvg(W, H, o.aria, p)
}

/* S1 — the Montevideo checklist worked */
const pol1CSol1 = (o: { aria: string }): string => {
  const W = 780, H = 360
  const p: string[] = []
  p.push(pol1CTxt(390, 30, 'the checklist worked: three entities against Article 1', 13.5, c1C.ink, 'middle', '700'))
  p.push(pol1CTxt(390, 58, '\u2713 = possessed \u00b7 ? = contested \u00b7 \u2715 = absent', 11, c1C.tealInk, 'middle'))
  const rows: Array<[string, string, string, string, string]> = [
    ['the settled state', '\u2713', '\u2713', '\u2713', '\u2713'],
    ['the failed-state territory', '\u2713', '\u2713', '\u2715', '?'],
    ['the exile government', '?', '\u2715', '\u2713', '\u2713'],
  ]
  p.push(pol1CTxt(150, 92, 'entity', 11, c1C.ink, 'start', '700'))
  p.push(pol1CTxt(430, 92, 'pop.', 11, c1C.ink, 'middle', '700'))
  p.push(pol1CTxt(510, 92, 'terr.', 11, c1C.ink, 'middle', '700'))
  p.push(pol1CTxt(590, 92, 'govt.', 11, c1C.ink, 'middle', '700'))
  p.push(pol1CTxt(680, 92, 'capacity', 11, c1C.ink, 'middle', '700'))
  let ry = 110
  for (const [name, a, b, c, d] of rows) {
    p.push(pol1CRrect(60, ry, 700, 44, 8, c1C.paper, c1C.sep, 1.4))
    p.push(pol1CTxt(80, ry + 28, name, 11.5, c1C.ink, 'start', '700'))
    p.push(pol1CTxt(430, ry + 28, a, 13, a === '\u2713' ? c1C.green : c1C.red, 'middle', '700'))
    p.push(pol1CTxt(510, ry + 28, b, 13, b === '\u2713' ? c1C.green : c1C.red, 'middle', '700'))
    p.push(pol1CTxt(590, ry + 28, c, 13, c === '\u2713' ? c1C.green : c1C.red, 'middle', '700'))
    p.push(pol1CTxt(680, ry + 28, d, 13, d === '?' ? c1C.amber : c1C.green, 'middle', '700'))
    ry += 52
  }
  p.push(pol1CTxt(390, 330, 'the exile\u2019s \u201c?\u201d on population is the contested cell \u2014 its population is its diaspora\u2019s claim', 12.5, c1C.orange, 'middle', '700'))
  return pol1CSvg(W, H, o.aria, p)
}

/* S2 — the state/nation mismatch map */
const pol1CSol2 = (o: { aria: string }): string => {
  const W = 800, H = 380
  const p: string[] = []
  p.push(pol1CTxt(400, 30, 'state and nation: the three mismatch families', 13.5, c1C.ink, 'middle', '700'))
  const cards: Array<[number, string, string]> = [
    [70, 'ONE STATE, MANY NATIONS', 'the multinational state \u2014 the common case'],
    [300, 'ONE NATION, MANY STATES', 'the divided nation \u2014 the irredentist\u2019s map'],
    [530, 'A NATION, NO STATE', 'the stateless nation \u2014 the secessionist\u2019s claim'],
  ]
  for (const [x, big, small] of cards) {
    p.push(pol1CRrect(x, 80, 210, 170, 12, c1C.panel, c1C.amber, 1.8))
    p.push(pol1CTxt(x + 105, 110, big, 11, c1C.ink, 'middle', '700'))
    p.push(pol1CTxt(x + 105, 134, small, 9.5, c1C.tealInk, 'middle'))
    p.push(pol1CTxt(x + 105, 170, 'the nation-state', 10.5, c1C.orange, 'middle', '700'))
    p.push(pol1CTxt(x + 105, 188, '(perfect overlap) is', 10.5, c1C.orange, 'middle', '700'))
    p.push(pol1CTxt(x + 105, 206, 'the rare exception', 10.5, c1C.orange, 'middle', '700'))
  }
  p.push(pol1CTxt(400, 290, 'nationalism\u2019s politics (chapter 2\u2019s register) live exactly in these mismatches \u2014', 12.5, c1C.orange, 'middle', '700'))
  p.push(pol1CTxt(400, 314, 'the state\u2019s borders and the nation\u2019s imagination are drawn by different hands', 12.5, c1C.orange, 'middle', '700'))
  p.push(pol1CTxt(400, 350, 'the exam answer: name the family, then name the political claim it generates', 11.5, c1C.tealInk, 'middle'))
  return pol1CSvg(W, H, o.aria, p)
}

/* S3 — sovereignty's gradual erosion ladder */
const pol1CSol3 = (o: { aria: string }): string => {
  const W = 800, H = 360
  const p: string[] = []
  p.push(pol1CTxt(400, 30, 'sovereignty in practice: the supervision ladder', 13.5, c1C.ink, 'middle', '700'))
  const base = 260, scale = 2.2
  p.push(pol1CLine(80, base, 720, base, c1C.ink, 1.8))
  const bars: Array<[number, number, string, string]> = [
    [120, 100, 'full sovereignty:\nthe textbook case', c1C.green],
    [320, 75, 'treaty-bound:\nvoluntary commitments', c1C.teal],
    [540, 50, 'supervised:\nconditions attached', c1C.amber],
  ]
  for (const [x, h, label, col] of bars) {
    p.push(pol1CBar(x, base - h, 140, h, col, c1C.amber, 1.8))
    const lines = label.split('\n')
    lines.forEach((l, k) => p.push(pol1CTxt(x + 70, base + 22 + k * 15, l, 10, c1C.tealInk, 'middle')))
  }
  p.push(pol1CTxt(400, 320, 'each rung is VOLUNTARY in form \u2014 and the exam\u2019s honesty question asks who can afford to refuse', 12.5, c1C.orange, 'middle', '700'))
  return pol1CSvg(W, H, o.aria, p)
}

export const lessonPol1C: Lesson = {
  id: 'pol-state-and-sovereignty',
  number: '1.3',
  title: 'The State and Sovereignty',
  concepts: [
    'the state\u2019s four qualifications',
    'Montevideo Convention 1933',
    'sovereignty: internal and external',
    'state versus nation versus country',
    'the nation-state as exception',
    'de jure recognition',
    'the Constituent Assembly\u2019s census',
    'failed-state and exile cases',
  ],
  objectives: [
    'State the Montevideo Convention\u2019s four qualifications of statehood with the treaty\u2019s dates',
    'Distinguish sovereignty\u2019s internal face (supremacy) from its external face (independence)',
    'Disambiguate state, nation, country and government, and name the three mismatch families',
    'Apply the Article 1 checklist to contested entities and locate each failure cell',
    'Read the Indian Constituent Assembly\u2019s verified census as the state-making witness',
  ],
  prerequisites: ['pol-authority-and-legitimacy'],
  sources: ['montevideo-1933', 'constituent-assembly-census', 'heywood-politics'],
  blocks: [
    { kind: 'heading', text: 'The word the whole discipline orbits' },
    {
      kind: 'para',
      text: 'Seats A and B built the two poles of political life: power as relation, authority as right. The STATE is the institution where the two are fused at scale \u2014 the entity that claims the right to rule a territory and a population, and usually commands the means to make the claim effective. It is the discipline\u2019s central noun, and the exam papers test it twice over: once as a DEFINITION (what makes an entity a state in law) and once as a PRACTICE (what sovereignty means when it is exercised, shared, supervised or lost). This lesson walks both.',
    },
    {
      kind: 'para',
      text: 'The legal definition is the century\u2019s settled convention. The Montevideo Convention on Rights and Duties of States \u2014 signed at Montevideo, Uruguay on 26 December 1933 at the Seventh International Conference of American States, and in force from 26 December 1934 \u2014 states in its Article 1 the four qualifications every exam answer quotes: a permanent population; a defined territory; a government; and a capacity to enter into relations with the other states.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The state (the Montevideo definition)',
      text: 'The state as a person of international law should possess the following qualifications: (a) a permanent population; (b) a defined territory; (c) a government; and (d) capacity to enter into relations with the other states (Montevideo Convention, Article 1, 1933; in force 1934). Thus, $\\text{statehood} \\equiv \\text{population} + \\text{territory} + \\text{government} + \\text{capacity}$. The four are a CHECKLIST, not a size test \u2014 the form has no minimum population or area.',
    },
    {
      kind: 'figure',
      caption: 'Article 1\u2019s four qualifications in one frame, with the scale bars beneath: a microstate of ~10,000 people beside India\u2019s 1,408 million (the FY25 vintage), Vatican City\u2019s 0.44 km\u00b2 beside Russia\u2019s 17.1 million km\u00b2. The form sets no minimum size.',
      svg: pol1CFig1({ aria: 'Four qualification panels: permanent population, defined territory, government and capacity for relations, with scale bars for populations and territories; footnote: the state is a legal form, not a size class.' }),
    },
    {
      kind: 'para',
      text: 'The checklist\u2019s FOURTH qualification carries the chapter\u2019s whole politics: capacity to enter into relations presumes someone willing to have them \u2014 RECOGNITION, seat B\u2019s de jure ledger drawn into international law. The first three qualifications are facts about a territory and its people; the fourth is a fact about OTHERS\u2019 acceptance. That is why the exam\u2019s hard cases live in the fourth cell: an entity can hold population, territory and government and still be a state-in-waiting, because the recognition is contested.',
    },
    { kind: 'heading', text: 'Sovereignty: the two faces' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Sovereignty',
      text: 'Sovereignty is said to be the state\u2019s SUPREME authority within its territory (the internal face) and its INDEPENDENCE of any external master (the external face). Thus, $\\text{sovereignty} \\equiv \\text{internal supremacy} + \\text{external independence}$. The two faces travel together in the settled case and divorce in the hard ones.',
    },
    {
      kind: 'para',
      text: 'The internal face answers to seat A\u2019s vocabulary: within the territory, the state\u2019s commands bind every person and group \u2014 no rival is above it. Its challengers are rebellion (the second face\u2019s politics aimed at the state itself), secession (the territorial claim to exit), and capture (the institutions serving a faction). The external face answers to seat B\u2019s: abroad, the state answers to no higher authority \u2014 its independence. Its challengers are conquest, puppetry (the internal forms intact, the external will elsewhere), and supervision (treaties with conditions attached). Figure 2 draws the pair with their named challengers.',
    },
    {
      kind: 'figure',
      caption: 'Sovereignty\u2019s two faces: internal supremacy (no rival above the state inside) and external independence (no master above it outside) \u2014 with the challengers each face actually faces. The divorce cases \u2014 the puppet state, the fragmented sanctuary \u2014 are the exam\u2019s hard cells.',
      svg: pol1CFig2({ aria: 'Two panels: internal sovereignty supreme within the territory, external sovereignty independent outside, each with its challengers listed; footnote: the two faces divorce in the hard cases.' }),
    },
    { kind: 'heading', text: 'State, nation, country, government' },
    {
      kind: 'para',
      text: 'Four words crowd the same map point, and the papers test their borders as hard as any treaty\u2019s. The STATE is the legal-political form: the Montevideo quartet held together. The NATION is a community of BELONGING \u2014 a people imagining itself common; a psychological and cultural fact, not a legal one, and it may possess no state at all. The COUNTRY is the geographical unit \u2014 the map\u2019s shading, which can host many states or none. The GOVERNMENT is the operating crew \u2014 the institutions and persons exercising the state\u2019s power now; crews change, the ship persists. Figure 3 sets the four cards side by side.',
    },
    {
      kind: 'figure',
      caption: 'The four cards: state (the legal form), nation (the imagined community), country (the geography), government (the operating crew). The nation-state \u2014 perfect overlap of the first two \u2014 is the rare exception the map must explain, not the rule.',
      svg: pol1CFig3({ aria: 'Four definition cards: the state, the nation, the country and the government, each with its nature and its edge case; footnote: crews change, ships persist.' }),
    },
    {
      kind: 'para',
      text: 'The mismatch families between state and nation organise an entire chapter of world politics, and the exam answers name them precisely. ONE STATE, MANY NATIONS: the multinational state \u2014 the common case across the world map. ONE NATION, MANY STATES: the divided nation \u2014 the irredentist\u2019s claim that the map has split a people. A NATION, NO STATE: the stateless nation \u2014 the secessionist\u2019s claim to a seat on the Montevideo checklist. The NATION-STATE \u2014 the perfect overlap \u2014 is the exception the political world aspires to and rarely achieves; chapter 2\u2019s nationalism register prices the aspirations.',
    },
    { kind: 'heading', text: 'The Indian state-making witness' },
    {
      kind: 'para',
      text: 'The Indian Constituent Assembly is this book\u2019s standing witness for how a state\u2019s legal form is deliberately BUILT, and its verified census is exam-live. The Assembly first sat on 9 December 1946 with 389 seats; from August 1947 it carried 299 seats after partition\u2019s reconfiguration; over 2 years, 11 months and 18 days it sat for 167 days; it adopted the Constitution on 26 November 1949 and the text took effect on 26 January 1950. The people: Sachchidananda Sinha as temporary president, Dr. Rajendra Prasad as permanent president, B.N. Rau as constitutional advisor, Dr. B.R. Ambedkar as chairman of the drafting committee. The original text carried 395 articles in 22 parts with 8 schedules.',
    },
    {
      kind: 'figure',
      caption: 'The Assembly\u2019s timeline and verified census: first sitting 9 December 1946; 389 seats becoming 299; adoption 26 November 1949; effect 26 January 1950; 2 years 11 months 18 days and 167 sitting days; the four named officers; the original 395 articles, 22 parts, 8 schedules.',
      svg: pol1CFig4({ aria: 'A timeline from 9 December 1946 to 26 January 1950 with the Assembly census: 2 years 11 months 18 days, 167 sitting days, 395 articles, 22 parts, 8 schedules, and the four named officers.' }),
    },
    {
      kind: 'para',
      text: 'Read the Assembly THROUGH this lesson\u2019s concepts and it becomes the sovereignty story made concrete. The Montevideo quartet: the population and territory were inherited and reconfigured (partition); the GOVERNMENT was built article by article; the CAPACITY was exercised in the Assembly\u2019s own relations and the dominion\u2019s settlement. Seat B\u2019s ledgers: the de jure claim was drafted from scratch while the de facto administration ran. The Assembly is also the exam\u2019s standing exhibit that sovereignty\u2019s legal form is CRAFTED \u2014 negotiated, scheduled, adopted, dated \u2014 not found in nature.',
    },
    { kind: 'heading', text: 'The hard cases: the checklist under stress' },
    {
      kind: 'para',
      text: 'The Montevideo quartet earns its exam keep on the entities that fail parts of it. The FAILED-STATE territory: population and territory present, the government absent \u2014 the third qualification\u2019s collapse, and the reason failed states remain STATES in law (their de jure seat survives their de facto collapse). The EXILE government (seat B\u2019s case): government and capacity present, the territory gone, the population\u2019s claim contested. The DEFACTO authority: population, territory, government \u2014 and capacity disputed because recognition is withheld. Figure S1 runs three entities through the checklist, and the exam answer states WHICH cell fails before arguing the politics.',
    },
    {
      kind: 'example',
      title: 'Three entities against Article 1',
      statement: 'Run the settled state, the failed-state territory and the exile government through the four qualifications, marking each cell.',
      steps: [
        'The settled state: four cells held \u2014 the textbook case.',
        'The failed-state territory: population \u2713, territory \u2713, government \u2715, capacity contested \u2014 the state\u2019s de jure seat survives its de facto collapse.',
        'The exile government: government \u2713 and capacity \u2713 held in the claim; the territory \u2715; the population ? \u2014 its people are the diaspora\u2019s assertion.',
        'The lesson: the checklist\u2019s cells FAIL separately, and the politics lives exactly in the failed cell.',
      ],
    },
    { kind: 'heading', text: 'Sovereignty in practice: the supervision ladder' },
    {
      kind: 'para',
      text: 'The textbook\u2019s sovereignty is absolute; the practice is a LADDER. Full sovereignty: the textbook case, no conditions. Treaty-bound sovereignty: voluntary commitments \u2014 trade rules, alliance obligations, human-rights covenants \u2014 that constrain without supervising. Supervised sovereignty: conditions with enforcement \u2014 structural-adjustment conditionality, sanctions regimes, international supervision of specific domains. Each rung is VOLUNTARY in form; the exam\u2019s honesty question asks who can afford to refuse \u2014 the answer converts a legal ladder into a power analysis and closes the circle with seat A.',
    },
    {
      kind: 'derivation',
      title: 'Why the failed state remains a state in law',
      statement: 'Claim: a state whose government collapses retains its de jure statehood.',
      steps: [
        { label: 'The de jure seat', explanation: 'Statehood\u2019s legal seat \u2014 the recognised capacity and the treaty standing \u2014 does not evaporate when the government\u2019s effectiveness collapses.' },
        { label: 'The continuity principle', explanation: 'International practice treats the state as CONTINUING through governmental failure: its treaties persist, its territory\u2019s legal identity persists, its obligations persist.' },
        { label: 'The practical consequence', explanation: 'The seat is held until a successor arrangement takes it \u2014 which is why interventions \u201crestore\u201d rather than \u201ccreate\u201d the state, and why the exile\u2019s claim remains arguable.' },
      ],
      result: 'Hence the failed state remains a state in law: the de jure ledger survives the de facto collapse. For example, the exam answer distinguishes the LEGAL continuity from the PRACTICAL ruin in one sentence each.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner: the statehood register',
      text: 'UGC NET Political Science unit 1 asks the Montevideo quartet with dates; UPSC GS-II asks sovereignty\u2019s internal and external challenges as governance frames; CUET-UG asks the state-nation-country disambiguation as one-liners. The recurring traps: quoting only three qualifications (the capacity clause is the political one), conflating nation with state, and treating sovereignty as indivisible in practice when the supervision ladder prices its gradations.',
    },
    {
      kind: 'para',
      text: 'Summary, roman-wise: (i) the state is the Montevideo quartet \u2014 population, territory, government, capacity \u2014 signed 26 December 1933, in force 1934. (ii) The fourth qualification imports recognition: seat B\u2019s de jure ledger in international law. (iii) Sovereignty has two faces \u2014 internal supremacy, external independence \u2014 and they divorce in the hard cases. (iv) State \u2260 nation \u2260 country \u2260 government; the nation-state\u2019s perfect overlap is the exception. (v) The mismatch families organise nationalist politics. (vi) The Constituent Assembly\u2019s verified census is the state-making witness. (vii) The checklist fails by cells, and the failed state\u2019s de jure seat survives. (viii) Sovereignty in practice is a ladder of voluntary-but-priced commitments. The next lesson turns from the state to those who study it \u2014 the approaches\u2019 census.',
    },
    {
      kind: 'example',
      title: 'The supervision ladder, priced honestly',
      statement: 'Rank three commitments \u2014 a trade treaty, a structural-adjustment program, a military basing agreement \u2014 on the supervision ladder, and state for each who could afford to refuse.',
      steps: [
        'The trade treaty: treaty-bound \u2014 reciprocal, rule-governed, refusable at economic cost.',
        'The structural-adjustment program: supervised \u2014 conditions with enforcement; refusable only by states with alternatives.',
        'The basing agreement: between the rungs \u2014 sovereign in form, priced in the patron\u2019s protection.',
        'The honest answer names the rung AND the refuser\u2019s alternatives \u2014 the ladder is a power analysis, not a legal taxonomy alone.',
      ],
    },
    {
      kind: 'quiz',
      
    kind: 'quiz',
    title: 'The State and Sovereignty \u2014 five questions',
    items: [
{
        q: 'Montevideo Convention Article 1 (1933; in force 1934) lists the state\u2019s qualifications as',
        options: [
          'population, army, borders, flag',
          'permanent population, defined territory, government, capacity to enter into relations with other states',
          'people, land, currency, anthem',
          'government, opposition, courts, police',
          'territory, history, culture, language',
        ],
        answer: 1,
        explain: 'The four qualifications verbatim: permanent population, defined territory, government, capacity for relations. The distractors mix material symbols (0, 2) and internal institutions (3) and cultural claims (4) \u2014 none is the treaty\u2019s list.',
      },
{
        q: 'Sovereignty\u2019s TWO faces are',
        options: [
'internal supremacy and external independence',
'legal and moral',
'formal and informal',
'civil and military',
'unitary and federal',
      ],
        answer: 0,
        explain: 'Internal supremacy (no rival above the state inside) and external independence (no master above it outside). The distractors name other distinctions \u2014 de jure/de facto (seat B\u2019s ledgers), unitary/federal (a structure question) \u2014 that are real but not THIS pair.',
      },
{
        q: 'The NATION, as distinct from the state, is',
        options: [
'the legal form holding the four qualifications',
'the territory on the map',
'the government in office',
'a community of belonging \u2014 a people imagining itself common \u2014 which may lack a state',
'the constitution\u2019s text',
      ],
        answer: 3,
        explain: 'The nation is psychological/cultural \u2014 the imagined community \u2014 and stateless nations exist. Option (0) is the state; (1) the country; (3) the government; (4) a document, not a people.',
      },
{
        q: 'A state\u2019s government has collapsed but its de jure seat persists. The legal principle that keeps it a state is',
        options: [
'the succession principle \u2014 dynasties continue',
'the recognition principle \u2014 all states recognise each other',
'the sovereignty principle \u2014 power cannot be divided',
'the uti possidetis principle \u2014 borders freeze',
'the continuity principle \u2014 the state survives governmental failure until a successor arrangement',
      ],
        answer: 4,
        explain: 'The continuity principle: the de jure ledger survives the de facto collapse \u2014 which is why interventions restore rather than create the state. The other principles are real doctrines of other questions.',
      },
{
        q: 'The Constituent Assembly\u2019s verified census includes',
        options: [
'first sitting 15 August 1947; 299 seats throughout; 1 year of work',
'first sitting 26 January 1950; elected by universal adult franchise',
'first sitting 9 December 1946; 389 seats becoming 299; 2 years 11 months 18 days; adopted 26 November 1949, effective 26 January 1950',
'only the Congress party\u2019s members throughout',
'drafting completed by B.N. Rau in his personal capacity',
      ],
        answer: 2,
        explain: 'The verified census: 9 December 1946 first sitting; 389 \u2192 299 seats; 2 years 11 months 18 days; adopted 26 November 1949; effective 26 January 1950. Option (2) inverts the dates; (3) misstates the composition; (4) misstates Rau\u2019s role (constitutional advisor, not drafter-in-chief \u2014 Ambedkar chaired the drafting committee).',
      }
  ],
    },
    {
      kind: 'exercises',
    title: 'The State and Sovereignty \u2014 exercise set',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'List the Montevideo Convention\u2019s four qualifications in order, with the treaty\u2019s signature and entry-into-force dates.',
            solution: [
              'Sol. The checklist verbatim.',
              '(a) a permanent population; (b) a defined territory; (c) a government; (d) capacity to enter into relations with other states.',
              'Signed 26 December 1933; in force 26 December 1934.',
            ],
            answer: 'Population, territory, government, capacity; 1933 and 1934.',
          },
          {
            q: 'Define sovereignty\u2019s two faces in one line each.',
            solution: [
              'Sol. The two faces.',
              'Internal: supremacy within the territory \u2014 no rival above the state.',
              'External: independence \u2014 no master above the state outside.',
            ],
            answer: 'Internal supremacy; external independence.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Classify each as state, nation, country or government: (a) the map\u2019s shaded landmass; (b) the Montevideo quartet held together; (c) a people imagining itself common; (d) the ministers in office this year.',
            solution: [
              'Sol. The four cards.',
              '(a) the country \u2014 the geography. (b) the state \u2014 the legal form.',
              '(c) the nation \u2014 the imagined community. (d) the government \u2014 the operating crew.',
            ],
            answer: '(a) country; (b) state; (c) nation; (d) government.',
          },
          {
            q: 'Name the three state-nation mismatch families and the political claim each generates.',
            solution: [
              'Sol. The mismatch families.',
              'One state, many nations \u2014 the multinational state (accommodation or control claims).',
              'One nation, many states \u2014 the divided nation (irredentist claims).',
              'A nation, no state \u2014 the stateless nation (secessionist claims).',
            ],
            answer: 'Multinational, divided, stateless \u2014 with their claims.',
          },
          {
            q: 'Give the Assembly\u2019s four named officers and their roles, and the original text\u2019s three counts.',
            solution: [
              'Sol. The census.',
              'Sachchidananda Sinha \u2014 temporary president; Dr. Rajendra Prasad \u2014 permanent president; B.N. Rau \u2014 constitutional advisor; Dr. B.R. Ambedkar \u2014 drafting committee chairman.',
              'The original text: 395 articles, 22 parts, 8 schedules.',
            ],
            answer: 'Sinha, Prasad, Rau, Ambedkar; 395/22/8.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Run the failed-state territory through the Montevideo checklist, marking each cell, and state why it remains a state in law.',
            solution: [
              'Sol. The checklist under stress.',
              'Population \u2713, territory \u2713, government \u2715, capacity contested \u2014 the third cell collapsed.',
              'It remains a state by the CONTINUITY principle: the de jure seat survives the de facto collapse until a successor arrangement takes it.',
              'Hence interventions restore rather than create the state.',
            ],
            answer: 'Government cell failed; continuity keeps the de jure seat.',
            figures: [
              {
                caption: 'The checklist worked: three entities against Article 1 \u2014 the settled state, the failed-state territory, the exile government.',
                svg: pol1CSol1({ aria: 'A checklist table: three entities against population, territory, government and capacity, with ticks and crosses; footnote: the exile\u2019s population cell is the contested one.' }),
              },
            ],
          },
          {
            q: 'Distinguish the puppet state from the sanctuary regime on sovereignty\u2019s two faces.',
            solution: [
              'Sol. The divorce cases.',
              'The puppet state: internal forms intact (supremacy performed), external will elsewhere \u2014 external sovereignty absent.',
              'The sanctuary regime: external forms asserted, internal authority fragmented \u2014 internal sovereignty absent.',
              'The two faces divorce exactly here, and the exam answer names which face fails first.',
            ],
            answer: 'Puppet: external fails; sanctuary: internal fails.',
          },
          {
            q: 'A treaty imposes binding conditions with an enforcement body. Rank it on the supervision ladder and state what makes the rung \u201cvoluntary in form\u201d.',
            solution: [
              'Sol. The ladder\u2019s middle rung.',
              'It is SUPERVISED sovereignty: conditions with enforcement, above treaty-bound and below full sovereignty.',
              'Voluntary in form: the state SIGNED the instrument \u2014 consent recorded.',
              'The honesty question: who can afford to refuse \u2014 the rung converts to a power analysis.',
            ],
            answer: 'Supervised sovereignty; consent signed under price.',
          },
        ],
      },
      {
        level: 'L4',
        questions: [
          {
            q: 'A de facto authority controls a territory for a decade without recognition. Argue BOTH readings \u2014 the effectiveness-for-statehood reading and the recognition-required reading \u2014 and state which Montevideo cell each leans on.',
            solution: [
              'Sol. The recognition dispute.',
              'The effectiveness reading: three of four cells are held long-term \u2014 capacity follows fact; the cell leaned on is GOVERNMENT (effective control).',
              'The recognition-required reading: the fourth qualification \u2014 capacity for relations \u2014 is precisely what recognition grants; without it the entity is state-like, not a state.',
              'The exam answer states the lean AND the cell: the dispute is about the FOURTH cell, never the first three.',
            ],
            answer: 'The dispute lives in the capacity cell; effectiveness versus recognition.',
          },
          {
            q: 'Explain why the nation-state\u2019s perfect overlap is the exception, using the three mismatch families.',
            solution: [
              'Sol. The map\u2019s arithmetic.',
              'One state, many nations is the world\u2019s common case \u2014 borders rarely match communities.',
              'One nation, many states survives as divided-nation politics; a nation with no state survives as stateless-nation politics.',
              'Perfect overlap requires all three families resolved \u2014 historically rare and politically expensive; hence the exception.',
            ],
            answer: 'Three mismatch families; perfect overlap must resolve all three.',
            figures: [
              {
                caption: 'The three mismatch families: one state many nations, one nation many states, a nation with no state \u2014 the nation-state is the rare exception.',
                svg: pol1CSol2({ aria: 'Three cards: one state many nations, one nation many states, a nation no state; footnote: the perfect overlap is rare and politically expensive.' }),
              },
            ],
          },
          {
            q: 'The Assembly\u2019s census as a sovereignty exhibit: name two facts from the verified record and connect each to a concept of this lesson.',
            solution: [
              'Sol. Two facts, two concepts.',
              'Fact one: 389 seats became 299 in August 1947 \u2014 the territory and population cells RECONFIGURED (Montevideo\u2019s first two qualifications are historical, not fixed).',
              'Fact two: adoption 26 November 1949, effect 26 January 1950 \u2014 the de jure claim drafted while the de facto administration ran (seat B\u2019s two ledgers, separated then merged).',
              'The exhibit shows the legal form is crafted, not found.',
            ],
            answer: 'Seat reconfiguration and the two-ledger adoption \u2014 the form is crafted.',
          },
        ],
      },
      {
        level: 'L5',
        questions: [
          {
            q: 'Design the three-measurement battery for an entity\u2019s statehood claim: name the measurement, the Montevideo cell it tests, and the evidence each demands.',
            solution: [
              'Sol. The battery.',
              'Measurement one \u2014 effectiveness census: does a government actually command and deliver (tests the GOVERNMENT cell; evidence: administration records).',
              'Measurement two \u2014 recognition census: how many states and institutions treat it as a relation-holder (tests CAPACITY; evidence: treaties, memberships, missions).',
              'Measurement three \u2014 continuity census: does the de jure seat survive shocks (tests the whole form; evidence: the historical record across crises).',
              'The battery separates the legal form\u2019s cells before any politics is argued.',
            ],
            answer: 'Effectiveness, recognition, continuity \u2014 government, capacity, the whole form.',
          },
          {
            q: 'A critic says the supervision ladder proves sovereignty is a myth. Write the two-paragraph correction that concedes the gradations and saves the concept\u2019s work.',
            solution: [
              'Sol. Concede the ladder, keep the concept.',
              'Conceded: sovereignty in practice is graded \u2014 treaty-bound and supervised rungs are real, and the refuser\u2019s alternatives price each rung.',
              'But the concept\u2019s work is EXACTLY to name the default position from which the gradations depart: without the internal-supremacy and external-independence baseline, \u201cconditionality\u201d, \u201cinterference\u201d and \u201cintervention\u201d would have no contrast to define them.',
              'The correction: sovereignty is the LEGAL DEFAULT and the political ASPIRATION whose erosion is measurable \u2014 a variable, not a myth; the exam answer keeps the default and measures the departure.',
            ],
            answer: 'A graded variable with a legal default \u2014 the concept survives as the baseline.',
          },
        ],
      },
      {
        level: 'L6',
        questions: [
          {
            q: 'Prove from the two-ledger register that the failed state\u2019s de jure continuity and the exile government\u2019s claim are THE SAME structure pointed in opposite directions, and state what each structure waits for.',
            solution: [
              'Sol. One structure, two directions.',
              'The failed state: de jure held, de facto collapsed \u2014 the ledger waits for EFFECTIVE government to re-occupy the claim.',
              'The exile: de jure held, de facto absent \u2014 the ledger waits for EFFECTIVE control to re-occupy the territory.',
              'Both are the continuity principle pointed opposite ways: the legal form outliving its factual carrier.',
              'Hence the same principle answers both cases, and the exam answer names the awaited filling: government in one, territory in the other.',
            ],
            answer: 'Continuity pointed two ways; each waits for its missing carrier.',
          },
          {
            q: 'Assemble seats A through C into one integrated model of the state: state where each lesson\u2019s instrument measures the state, and state the single sentence that binds the three.',
            solution: [
              'Sol. The integrated model.',
              'Seat A\u2019s faces measure the state\u2019s POWER: what it moves, gates and shapes inside its territory.',
              'Seat B\u2019s chain measures the state\u2019s AUTHORITY and LEGITIMACY: whether its commands are owed and believed.',
              'This lesson\u2019s quartet measures the state\u2019s FORM: whether the Montevideo cells are held, at home and abroad.',
              'The binding sentence: the state is the legal FORM (this lesson) whose POWER (seat A) must be CONVERTED into owed authority (seat B) \u2014 three instruments, one object, graded by the evidence each demands.',
            ],
            answer: 'Form, power, conversion \u2014 three instruments, one object.',
          },
        ],
      },
    ],
    },
  ],
}
