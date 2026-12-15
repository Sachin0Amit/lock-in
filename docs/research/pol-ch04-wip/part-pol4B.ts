import type { Lesson } from '../../../src/data/library/types'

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
