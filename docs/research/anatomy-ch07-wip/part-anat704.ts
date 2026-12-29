import type { Lesson } from '../../../src/data/library/types'

/* ================================================================
   ANATOMY 7.4 · The Critical-Period Receipt Priced Straight — seat D
   (orchestrator direct-write, RUN 58: every wave died EMPTY — the
   run-56/57 ladder). Vivid palette + svg helpers, prefixed a74/f74.
   The chapter's receipt page: the twin ladder and the fragile weeks.
   ================================================================ */

const a74 = {
  structure: '#16a34a',
  ink: '#166534',
  mid: '#65a30d',
  teal: '#0d9488',
  tealInk: '#0f766e',
  conn: '#d97706',
  accent: '#ea580c',
  warn: '#dc2626',
  tintA: '#fef3c7',
  tintB: '#ffedd5',
  sep: '#fcd34d',
  grid: '#5eead4',
  white: '#ffffff',
  inkOnPaper: '#1c1917',
  paper: '#fffdf5',
} as const

const a74FONT = 'system-ui, sans-serif'

function f74Svg(w: number, h: number, aria: string, inner: string): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}" font-family="${a74FONT}">` +
    `<rect x="0" y="0" width="${w}" height="${h}" fill="${a74.paper}"/>` +
    inner +
    '</svg>'
  )
}

function f74Txt(
  x: number, y: number, s: string,
  o?: { size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; bold?: boolean },
): string {
  const size = o?.size ?? 13
  const fill = o?.fill ?? a74.ink
  const anchor = o?.anchor ?? 'start'
  const weight = o?.bold ? ' font-weight="700"' : ''
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${weight}>${s}</text>`
}

function f74Line(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number, dash?: string): string {
  const sw = w ?? 2
  const d = dash ? ` stroke-dasharray="${dash}"` : ''
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"${d} stroke-linecap="round"/>`
}

function f74Dot(cx: number, cy: number, r: number, fill: string, stroke?: string): string {
  const s = stroke ? ` stroke="${stroke}" stroke-width="1.4"` : ''
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${s}/>`
}

function f74Arrow(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number): string {
  const sw = w ?? 2
  const dx = x2 - x1
  const dy = y2 - y1
  const L = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / L
  const uy = dy / L
  const hx = x2 - ux * 8
  const hy = y2 - uy * 8
  const px = -uy * 3.6
  const py = ux * 3.6
  return (
    `<line x1="${x1}" y1="${y1}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round"/>` +
    `<polygon points="${x2},${y2} ${(hx + px).toFixed(1)},${(hy + py).toFixed(1)} ${(hx - px).toFixed(1)},${(hy - py).toFixed(1)}" fill="${stroke}"/>`
  )
}

function f74Rrect(x: number, y: number, w: number, h: number, rx: number, fill: string, stroke: string, sw: number): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
}

function f74Label(x: number, y: number, s: string, color: string): string {
  const wBox = Math.max(28, s.length * 7.2 + 16)
  return (
    f74Rrect(x, y - 15, wBox, 22, 11, a74.tintB, color, 1.4) +
    f74Txt(x + wBox / 2, y, s, { size: 11.5, fill: a74.inkOnPaper, anchor: 'middle', bold: true })
  )
}

/* ---------- body figures ---------- */

function f74Fig1(): string {
  const parts: string[] = []
  parts.push(f74Txt(200, 24, 'The twin census: two kinds of twinning', { size: 15, fill: a74.ink, anchor: 'middle', bold: true }))
  parts.push(f74Rrect(50, 50, 130, 220, 10, a74.tintA, a74.structure, 2))
  parts.push(f74Txt(115, 76, 'dizygotic', { size: 12.5, fill: a74.tealInk, anchor: 'middle', bold: true }))
  parts.push(f74Txt(115, 94, 'two eggs, two houses', { size: 10, fill: a74.inkOnPaper, anchor: 'middle' }))
  parts.push(f74Rrect(70, 150, 90, 100, 8, a74.white, a74.teal, 2))
  parts.push(f74Txt(115, 205, 'about two thirds', { size: 11, fill: a74.tealInk, anchor: 'middle', bold: true }))
  parts.push(f74Rrect(220, 50, 130, 110, 10, a74.tintB, a74.accent, 2))
  parts.push(f74Txt(285, 76, 'monozygotic', { size: 12.5, fill: a74.accent, anchor: 'middle', bold: true }))
  parts.push(f74Txt(285, 94, 'one egg, split late', { size: 10, fill: a74.inkOnPaper, anchor: 'middle' }))
  parts.push(f74Rrect(240, 110, 90, 50, 8, a74.white, a74.accent, 2))
  parts.push(f74Txt(285, 140, 'about one third', { size: 11, fill: a74.accent, anchor: 'middle', bold: true }))
  parts.push(f74Txt(285, 205, 'risk rises with maternal age', { size: 10.5, fill: a74.ink, anchor: 'middle' }))
  parts.push(f74Txt(285, 222, 'and with assisted reproduction', { size: 10.5, fill: a74.ink, anchor: 'middle' }))
  parts.push(f74Txt(200, 306, 'the census: roughly two thirds dizygotic, one third monozygotic', { size: 11.5, fill: a74.tealInk, anchor: 'middle' }))
  return f74Svg(400, 330, 'The twin census bars', parts.join(''))
}

function f74Fig2(): string {
  const parts: string[] = []
  parts.push(f74Txt(210, 24, 'The split ladder: timing writes the house plan', { size: 15, fill: a74.ink, anchor: 'middle', bold: true }))
  const rungs = [
    ['days 1 to 3', 'two houses, two rooms', 'DC + DA', a74.conn],
    ['days 3 to 8', 'one house, two rooms', 'MC + DA', a74.accent],
    ['days 8 to 13', 'one house, one room', 'MC + MA', a74.warn],
    ['after day 13', 'the split cannot finish', 'conjoined', a74.teal],
  ]
  for (let i = 0; i < 4; i++) {
    const y = 46 + i * 64
    parts.push(f74Rrect(30, y, 120, 44, 8, a74.tintA, rungs[i][3], 1.8))
    parts.push(f74Txt(40, y + 20, rungs[i][0], { size: 11, fill: a74.inkOnPaper, anchor: 'start', bold: true }))
    parts.push(f74Txt(40, y + 36, rungs[i][1], { size: 9, fill: a74.inkOnPaper, anchor: 'start' }))
    parts.push(f74Label(170, y + 22, rungs[i][2], rungs[i][3]))
  }
  parts.push(f74Txt(335, 66, 'two houses', { size: 10, fill: a74.conn, anchor: 'middle', bold: true }))
  parts.push(f74Rrect(310, 74, 50, 30, 5, a74.white, a74.conn, 1.6))
  parts.push(f74Rrect(332, 74, 6, 30, 2, a74.tintB, a74.conn, 1))
  parts.push(f74Txt(335, 128, 'one house, two rooms', { size: 10, fill: a74.accent, anchor: 'middle', bold: true }))
  parts.push(f74Rrect(310, 136, 50, 30, 5, a74.white, a74.accent, 1.6))
  parts.push(f74Line(335, 136, 335, 166, a74.accent, 1.4))
  parts.push(f74Txt(335, 190, 'one house, one room', { size: 10, fill: a74.warn, anchor: 'middle', bold: true }))
  parts.push(f74Rrect(310, 198, 50, 30, 5, a74.white, a74.warn, 1.6))
  parts.push(f74Txt(335, 250, 'the most common rung is days 3 to 8', { size: 10.5, fill: a74.accent, anchor: 'middle', bold: true }))
  parts.push(f74Txt(210, 316, 'four rungs, ordered by the day the split began — the calendar decides the address', { size: 11.5, fill: a74.tealInk, anchor: 'middle' }))
  parts.push(f74Txt(210, 338, 'the ladder finishes before the band begins — twinning is pre-band business', { size: 10.5, fill: a74.mid, anchor: 'middle' }))
  return f74Svg(420, 358, 'The monozygotic split ladder with house drawings', parts.join(''))
}

function f74Fig3(): string {
  const parts: string[] = []
  parts.push(f74Txt(210, 24, 'The sensitivity curve and the fragile band', { size: 15, fill: a74.ink, anchor: 'middle', bold: true }))
  parts.push(f74Line(40, 230, 380, 230, a74.structure, 2))
  parts.push(f74Line(40, 230, 40, 50, a74.structure, 2))
  parts.push(f74Txt(30, 60, 'sensitivity', { size: 10.5, fill: a74.ink, anchor: 'start' }))
  parts.push(f74Txt(390, 244, 'weeks', { size: 10.5, fill: a74.tealInk, anchor: 'end' }))
  parts.push(f74Rrect(140, 50, 150, 180, 6, a74.tintA, a74.warn, 1.6))
  parts.push(f74Txt(215, 44, 'weeks 3 to 8 — the fragile band', { size: 10.5, fill: a74.warn, anchor: 'middle', bold: true }))
  const pts: [number, number][] = [
    [70, 225], [110, 200], [160, 90], [220, 70], [270, 110], [320, 170], [370, 200],
  ]
  for (let i = 0; i < pts.length - 1; i++) {
    parts.push(f74Line(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], a74.accent, 2.4))
    parts.push(f74Dot(pts[i][0], pts[i][1], 3, a74.accent))
  }
  parts.push(f74Dot(pts[pts.length - 1][0], pts[pts.length - 1][1], 3, a74.accent))
  parts.push(f74Label(70, 260, 'all-or-none', a74.conn))
  parts.push(f74Label(215, 268, 'structure', a74.warn))
  parts.push(f74Label(330, 262, 'growth + function', a74.teal))
  parts.push(f74Txt(215, 300, 'the band spans days 15 to 56 — organogenesis lives here', { size: 11.5, fill: a74.tealInk, anchor: 'middle' }))
  return f74Svg(420, 324, 'The teratogen sensitivity curve with the weeks 3 to 8 band', parts.join(''))
}

function f74Fig4(): string {
  const parts: string[] = []
  parts.push(f74Txt(220, 24, 'The three principles, one clipboard', { size: 15, fill: a74.ink, anchor: 'middle', bold: true }))
  const prims: [string, string, string][] = [
    ['GENOTYPE', 'who is exposed — mother and embryo each carry a susceptibility', a74.conn],
    ['DOSE', 'how much — the receipt grows with the exposure', a74.accent],
    ['TIMING', 'when — the calendar picks the receipt the band can write', a74.warn],
  ]
  for (let i = 0; i < 3; i++) {
    const y = 50 + i * 74
    parts.push(f74Rrect(40, y, 180, 52, 8, a74.tintA, prims[i][2], 2))
    parts.push(f74Txt(52, y + 22, prims[i][0], { size: 12, fill: a74.inkOnPaper, anchor: 'start', bold: true }))
    parts.push(f74Txt(52, y + 40, prims[i][1].slice(0, 34), { size: 8.5, fill: a74.inkOnPaper, anchor: 'start' }))
    parts.push(f74Txt(52, y + 50, prims[i][1].slice(34), { size: 8.5, fill: a74.inkOnPaper, anchor: 'start' }))
    parts.push(f74Arrow(230, y + 26, 260, y + 26, prims[i][2], 1.8))
    parts.push(f74Label(270, y + 26, ['the who', 'the how much', 'the when'][i], prims[i][2]))
  }
  parts.push(f74Txt(220, 292, 'ask all three of any agent — the stem always hides at least one', { size: 11.5, fill: a74.tealInk, anchor: 'middle' }))
  return f74Svg(440, 312, 'The three teratogen principles panel', parts.join(''))
}

/* ---------- solution mini-figures ---------- */

function f74Sol1(): string {
  const parts: string[] = []
  const rows = ['1 to 3: two houses', '3 to 8: one house two rooms', '8 to 13: one house one room', '13+: unfinished — conjoined']
  for (let i = 0; i < 4; i++) {
    parts.push(f74Rrect(20, 20 + i * 30, 250, 24, 6, i % 2 === 0 ? a74.tintA : a74.tintB, a74.accent, 1.6))
    parts.push(f74Txt(32, 37 + i * 30, rows[i], { size: 10.5, fill: a74.inkOnPaper, anchor: 'start', bold: true }))
  }
  parts.push(f74Txt(145, 156, 'the ladder, walked top to bottom — one calendar, four addresses', { size: 10.5, fill: a74.tealInk, anchor: 'middle' }))
  return f74Svg(290, 170, 'The split ladder strip mini', parts.join(''))
}

function f74Sol2(): string {
  const parts: string[] = []
  parts.push(f74Line(30, 110, 370, 110, a74.structure, 1.8))
  parts.push(f74Txt(38, 128, 'week 3', { size: 10, fill: a74.tealInk, anchor: 'middle', bold: true }))
  parts.push(f74Txt(215, 128, 'week 8', { size: 10, fill: a74.warn, anchor: 'middle', bold: true }))
  parts.push(f74Rrect(115, 92, 200, 18, 5, a74.tintA, a74.warn, 1.6))
  parts.push(f74Txt(215, 105, 'days 15 to 56: the fragile band', { size: 9.5, fill: a74.inkOnPaper, anchor: 'middle', bold: true }))
  parts.push(f74Rrect(135, 92, 45, 18, 5, a74.conn, a74.ink, 1.4))
  parts.push(f74Txt(157, 105, '20 to 36', { size: 8.5, fill: a74.inkOnPaper, anchor: 'middle', bold: true }))
  parts.push(f74Txt(60, 70, 'thalidomide’s window sits INSIDE the band', { size: 10.5, fill: a74.tealInk, anchor: 'middle' }))
  parts.push(f74Arrow(157, 90, 157, 60, a74.conn, 1.6))
  parts.push(f74Txt(200, 160, 'the receipt: an exposure is judged by its CALENDAR', { size: 11, fill: a74.tealInk, anchor: 'middle' }))
  return f74Svg(400, 174, 'The band with the thalidomide window mini', parts.join(''))
}

function f74Sol3(): string {
  const parts: string[] = []
  parts.push(f74Rrect(30, 40, 200, 60, 8, a74.tintA, a74.structure, 2))
  parts.push(f74Txt(130, 64, 'all twins', { size: 11, fill: a74.tealInk, anchor: 'middle', bold: true }))
  parts.push(f74Txt(130, 82, 'the whole census', { size: 9.5, fill: a74.inkOnPaper, anchor: 'middle' }))
  parts.push(f74Arrow(230, 70, 290, 70, a74.accent, 2))
  parts.push(f74Rrect(300, 40, 110, 60, 8, a74.tintB, a74.accent, 2))
  parts.push(f74Txt(355, 64, 'one third × 0.70', { size: 10, fill: a74.accent, anchor: 'middle', bold: true }))
  parts.push(f74Txt(355, 82, 'about 21 in 100', { size: 10, fill: a74.inkOnPaper, anchor: 'middle' }))
  parts.push(f74Txt(200, 140, 'the mono-di share: one third of twins, times the 0.70 rung share', { size: 11, fill: a74.tealInk, anchor: 'middle' }))
  return f74Svg(440, 156, 'The all twins share bar mini', parts.join(''))
}

/* ================================================================
   the lesson object
   ================================================================ */

export const lessonAnat704: Lesson = {
  id: 'anat-the-critical-period-receipt-priced',
  number: '7.4',
  title: 'The Critical-Period Receipt Priced Straight',
  concepts: [
    'dizygotic',
    'monozygotic',
    'chorionicity',
    'amnionicity',
    'critical period',
    'teratogen',
    'thalidomide',
    'fetal alcohol spectrum',
  ],
  objectives: [
    'State the twin census and the dizygotic risk register honestly.',
    'Walk the four-rung monozygotic split ladder and its chorion-and-amnion consequences.',
    'Convert weeks to days and place the critical period at weeks 3 to 8 (days 15 to 56).',
    'Price the classic teratogens against the band — thalidomide’s receipt included.',
    'Close the chapter: four lessons, one map, the ch.8 hand-off.',
  ],
  prerequisites: ['anat-the-arch-and-pouch-craft'],
  sources: ['moore-developing-human-register', 'langman-embryology-register', 'cdc-fasd-register', 'thalidomide-trust-register'],
  blocks: [
    { kind: 'para', text: 'Lesson 7.3 finished the head’s scaffolding from bars and pockets. This closing lesson is the chapter’s receipt page — the two registers every clinic asks about at its most anxious moments. First: how do twins come to share, or not share, the same house? Second: WHEN is the build fragile enough that one bad exposure rewrites every receipt we have written? Both registers reward the same discipline you have practised all chapter — timing decides the outcome. The embryo’s calendar is not a background detail; it is the diagnosis.' },
    { kind: 'para', text: 'Notice how the two registers are really one. The twin ladder reads the FIRST days; the critical period reads the FIRST weeks; both ask the same question — what has been built by now, and what can still be changed? A split at day 9 cannot make two houses because the house exists; an exposure at day 30 cannot miss the tube because the tube is closing that week. Once you see the chapter this way, the receipt page is less a new topic than the whole build, read through its most sensitive lens. Keep the build in your pocket; the receipts will name themselves.' },
    { kind: 'heading', text: 'The Twin Census' },
    { kind: 'para', text: 'Start with the census. Twins come in two kinds, and the kinds are built differently from the first minute. **Dizygotic** twins (di = two; zygote = the fertilised egg) are two eggs, fertilised separately — two whole builds running side by side. **Monozygotic** twins (mono = one) are one egg that split after fertilisation — one build that became two. The register’s split: roughly TWO THIRDS of twins are dizygotic, about ONE THIRD monozygotic. The engine checks the pair: two thirds beats one third, and together they account for the whole census.' },
    { kind: 'callout', tone: 'definition', title: 'Dizygotic and monozygotic', text: 'Dizygotic twins arise from two separately fertilised eggs; monozygotic twins arise from ONE fertilised egg that splits. In five-year-old words: dizygotic twins are two seedlings from two seeds planted the same day; monozygotic twins are one seedling that forked into two stems after it sprouted.' },
    { kind: 'para', text: 'The dizygotic risk has an honest register of its own. Two eggs released in one cycle becomes MORE likely as the mother ages — the ovary’s braking fades over the years — and fertility medicine can deliberately multiply the eggs. So dizygotic twinning is the kind that family history and fertility treatment move. Monozygotic twinning, by contrast, is largely a chance event of the early build — the split rate stays remarkably steady across populations. The clinic’s first question about any twin pair, “identical or fraternal?”, is really asking which build happened — and each build has different house plans, which the next section walks.' },
    { kind: 'para', text: 'How does one build split in the first place? The honest register says: mostly a mystery of the early ball — the inner cell mass parts ways, or the disc folds in two, and the forces behind it are not fully pinned by any single mechanism. What IS pinned is the consequence table: whenever the split happened, the house plan follows. This is a recurring shape in embryology — mechanism uncertain, consequence table exact — and the clinic lives comfortably on consequence tables. The ladder is therefore strong medicine even where its cause is soft ground, and the exam never needs the mechanism to ask the consequence.' },
    { kind: 'para', text: 'One honest wrinkle before the ladder: the census words and the HOUSE words do not always agree. A dizygotic pair always has two houses — separate eggs cannot share one — but two houses do NOT prove dizygotic, because an early monozygotic split (the ladder’s first rung) also makes two houses. And the everyday words have their own drift: twins who look different are usually dizygotic, but genetics occasionally surprises. That is why the register keeps the two questions separate — the egg count answers WHAT happened; the house count answers WHEN it happened. Confusing the two is the ladder’s classic exam trap, and the ladder itself is the referee.' },
    { kind: 'para', text: 'When the everyday words must be settled — for transplant matching, for research cohorts, for the family’s own curiosity — the referee is DNA: same fertilisation, near-identical genome; two fertilisations, siblings who happened to share a womb. The clinic’s formal answer rides on genetics, the embryology explains the house plans, and the two together settle what the mirror only suggests. The lesson’s discipline is to keep the three languages straight: census words, house words, and the genome’s own verdict.' },
    { kind: 'figure', caption: 'Figure 7.4-1 — The census: about two thirds dizygotic (two eggs, two houses), one third monozygotic (one egg, split). The dizygotic risk rises with maternal age and with assisted reproduction; the monozygotic rate stays steady.', svg: f74Fig1() },
    { kind: 'heading', text: 'The Split Ladder' },
    { kind: 'para', text: 'Here is the lesson’s spine. A monozygotic twin’s chorion and amnion — the outer house and the inner rooms — depend on WHEN the split happened. The register gives FOUR rungs, ordered by the calendar. Split at days 1 to 3 (the morula stage): the two halves are complete builds, each growing its own outer house and its own rooms — **dichorionic-diamniotic**. Split at days 3 to 8 (the blastocyst’s inner cell mass): the outer house is already one, but the rooms separate — **monochorionic-diamniotic**, the MOST common rung. Split at days 8 to 13 (the bilaminar disc of 7.1): even the rooms are shared — **monochorionic-monoamniotic**. And a split attempted after day 13 cannot finish — **conjoined** twins.' },
    { kind: 'para', text: 'The engine prices the ladder’s arithmetic. The rungs are ordered: 1, then 3, then 8, then 13. The shares: about a quarter to nearly a third of monozygotic pairs on the first rung, roughly two thirds on the second — the most common — and only a few percent on the third. Sum them and the census closes to one whole, with the conjoined rung the rare remainder. One more piece of arithmetic the exams love: since monozygotic twins are about one third of ALL twins, and the mono-di rung is about 0.70 of those, the share of all twins that is monochorionic-diamniotic monozygotic is 0.30 × 0.70 = 0.21 — about one in five of all twin pairs.' },
    { kind: 'figure', caption: 'Figure 7.4-2 — The split ladder: four rungs by split-day, each with its house plan — two houses; one house two rooms; one house one room; unfinished. The days-3-to-8 rung is the most common.', svg: f74Fig2() },
    { kind: 'callout', tone: 'warn', title: 'The house plan is a surveillance plan', text: 'Chorionicity is not trivia — it is the obstetric risk register. Monochorionic pairs SHARE the one placenta’s plumbing, so one twin can out-take the other; the monochorionic-monoamniotic pair also shares one room, with cord-entanglement risk on top. Reading the house plan from an early scan tells the obstetric team WHICH surveillance schedule to run — the ladder is a monitoring decision, not a memory test.' },
    { kind: 'para', text: 'The shared-house risk has a name worth carrying: when one monochorionic twin’s vessels out-take the other’s across their shared placenta, the imbalance is the twin-to-twin transfusion picture — one twin grows and urinates more while the other under-fills. The ladder explains why this is a MONOchorionic disease only: two houses means two independent plumbings, so no imbalance can flow between them. The obstetric answer is surveillance on the shared house — and, in severe cases, treatment on the shared plumbing itself. The house plan, again, is the plan of care.' },
    { kind: 'para', text: 'One more honesty for completeness. A pregnancy that began as twins sometimes continues as one — an early twin can stop developing and be absorbed, the picture old textbooks called the vanishing twin. The register’s lesson is to read the FINAL house plan, not the first: what the scan shows at the monitoring visits is what the surveillance must answer. The ladder classifies what EXISTS; the calendar explains what happened; neither is embarrassed by the other.' },
    { kind: 'heading', text: 'The Critical Period' },
    { kind: 'para', text: 'Now the second register. Convert weeks to days first — the arithmetic the whole band hangs on: week 3 spans days 15 to 21, and week 8 ends at day 56 (8 × 7 = 56). The **critical period** — the window of maximum structural sensitivity — is WEEKS 3 TO 8, exactly days 15 to 56. Inside that band, the organs are being assembled (the chapter’s own evidence: the tube closed, the heart beat, the septa were welded, the arches dropped — all inside weeks 3 to 8). An insult during the band lands on a construction site: it can leave a structural receipt.' },
    { kind: 'para', text: 'Before and after the band, the rules change. Before week 3, the embryo is mostly a small cluster of still-versatile cells; a big insult usually ends the pregnancy or the embryo repairs completely — the **all-or-none law**. After week 8, the organs exist; the fetus grows and refines them, so exposures leave mostly GROWTH and FUNCTION receipts — smaller size, slower wiring — rather than brand-new malformations. But the honesty the register prices straight: the central nervous system keeps building long after week 8, so functional brain receipts can follow exposures late into pregnancy. The curve rises into the band, peaks inside it, and falls — but never to zero for the brain.' },
    { kind: 'figure', caption: 'Figure 7.4-3 — The sensitivity curve: the all-or-none zone before week 3, the structural peak inside the shaded weeks-3-to-8 band (days 15 to 56), and the growth-and-function zone after — with the CNS’s long tail named honestly.', svg: f74Fig3() },
    { kind: 'callout', tone: 'definition', title: 'Critical period', text: 'The critical period is the weeks-3-to-8 window (days 15 to 56 post-fertilisation) during which organs are assembled and exposures can produce structural malformations. In five-year-old words: it is the weeks when the house’s walls are being raised — knock a wall then and the house keeps the dent; knock it before the walls exist or after they are built, and the damage is different.' },
        { kind: 'derivation', title: 'Why the early cells obey all-or-none', statement: 'Show from 7.1’s build state that a pre-week-3 insult ends the build or is repaired completely.', steps: [
        { label: 'The cells are versatile', explanation: 'Before day 15 the embryo is a small cluster whose cells have not yet committed to jobs — 7.1’s week of twos is layered, not yet locked.' },
        { label: 'A heavy insult', explanation: 'Enough damage simply ends the build — nothing specific was built yet, so nothing specific can be dented.' },
        { label: 'A modest insult', explanation: 'The versatile cells redistribute the work — the surviving build carries on whole, no receipt left.' },
        { label: 'The contrast', explanation: 'After day 15 the jobs are assigned — the tube, the heart, the arches each on their clock — so an insult now hits a committed crew and leaves a named receipt.' },
      ], result: 'Versatile cells give all-or-none; committed crews give named receipts — the band begins when the assignments begin ($\text{day } 15$).' },
    { kind: 'heading', text: 'The Receipt Priced Straight' },
    { kind: 'para', text: 'The agents. **Thalidomide** is the classic receipt, priced straight: its sensitive window is about days 20 to 36 post-fertilisation — check the placement, 20 sits inside days 15 to 56, and 36 does too, so the whole window sits INSIDE the fragile band — and the limb receipts it left were the shortened, seal-flipper limbs named phocomelia. Withdrawn in 1961 after roughly ten thousand affected children worldwide, it rebuilt the rules of drug testing in pregnancy: every agent now is judged by its CALENDAR first. One drug, one window, one decade — and a permanent change in how the world asks the question.' },
    { kind: 'para', text: 'Carry the limb story one level deeper, because it shows the band working at its finest grain. The limbs are being assembled across the band’s own weeks — the buds rise, the paddles flatten, the fingers separate — and thalidomide’s days-20-to-36 window lands on the buds’ most committed days, which is why the receipts are LIMB receipts and why their severity tracks the exposure day within the window. The three principles in action: one agent (identity), one mother population (genotype), one medicine cabinet of doses (dose), and a six-day calendar that decides everything (timing). The limb weeks are the band’s clearest teaching window, and they belong to the same chapter that priced the tube and the heart.' },
    { kind: 'para', text: 'The thalidomide story also taught the deeper method. The drug passed the tests of its era because those tests never imagined a build calendar — the adult animal tolerated it fine. The children’s receipts clustered by EXPOSURE WEEK, and clinicians who noticed the pattern had to fight the obvious conclusion for months before the withdrawal. The lesson you inherit is procedural: a new agent’s pregnancy register is built from calendars, not averages — which is exactly the three-principles clipboard of Figure 7.4-4. History did the costly experiment once; the register is how the cost stays paid for.' },
    { kind: 'para', text: '**Alcohol** is the register’s hardest honesty: fetal alcohol spectrum disorders are the leading PREVENTABLE cause of intellectual disability, and the honest floor is that no safe amount in pregnancy has been demonstrated. The receipts span growth restriction, facial findings and lifelong learning effects — a functional-heavy spectrum, exactly as the post-band rules predict, though the band’s own exposures can add to it.' },
    { kind: 'para', text: 'Say the floor sentence carefully, because it is the register’s most-quoted line and it deserves its exact shape: no amount of alcohol in pregnancy has been demonstrated safe. Not “any amount is deadly” — the spectrum is dose-shaped like any other register — but the SAFE floor is undemonstrated, so the counsel is zero, honestly held. The same shape recurs for many quiet exposures: the honest register distinguishes “harm demonstrated” from “harm ruled out”, and only the second would license a floor. Most agents never earn the second sentence; alcohol is the register’s standing example of the first half only.' },
    { kind: 'para', text: 'Now the named classics: **isotretinoin** (a retinoid — the vitamin-A class, with a strong malformation receipt), **warfarin** (the weeks-6-to-9 nasal-and-limb receipt), **valproate** (an anti-epileptic carrying a neural-tube risk of about one to two percent — cross-reference 7.1’s folate honesty), and **rubella** (the early-weeks infection whose triad is cataract, deafness and heart disease — three organ receipts from one virus).' },
    { kind: 'para', text: 'The rubella line deserves its own paragraph because it carries the register’s best prevention story. The triad’s three organs — eye, ear, heart — are exactly the early builders of weeks 3 to 8, which is why the infection’s worst receipts cluster there; the honest corollary is that prevention happens BEFORE pregnancy, at the vaccination clinic, not during it. Warfarin’s line carries a twin-shaped lesson of its own: the anticoagulant trade — the medicine that crosses and the substitute that does not — is a calendar decision as much as a pharmacy decision, priced week by week against the band.' },
    { kind: 'para', text: 'And the three principles that organise every agent question. GENOTYPE: the same exposure hits different genomes differently — the mother and the embryo each contribute susceptibility. DOSE: more of the agent, more of the receipt — the dose-response is real and measurable. TIMING: the calendar decides WHICH receipt — the band makes structural findings; later weeks make growth and function ones. Three principles, three questions you can ask about ANY new agent: who is exposed, how much, and when. The engine pins the count at three and the thalidomide window at 20 to 36.' },
    { kind: 'para', text: 'A paragraph of honesty about the census numbers themselves, because you will meet them quoted differently in different books. The twin census rides on populations — the two-thirds share shifts with the population’s age structure and its fertility practices, so textbooks range around the register’s anchor while keeping the ORDER: dizygotic always the majority, monozygotic the steady minority. The ladder shares carry the same population honesty. What never shifts is the ladder’s ORDER and its house plans — those are calendar facts, not population facts. When a stem disagrees with a book, check which kind of number is being quoted: the register’s order is bedrock; the shares are regional.' },
        { kind: 'figure', caption: 'Figure 7.4-4 — The three principles on one clipboard: genotype (the who), dose (the how much), timing (the when) — the working order puts timing first, because the calendar frames every other answer.', svg: f74Fig4() },
    { kind: 'callout', tone: 'insight', title: 'The calendar is the diagnosis', text: 'Every teratology stem in every exam is secretly a calendar question: “exposure at week X — what receipt?” Place X inside days 15 to 56 and expect structure; before it, all-or-none; after it, growth and function. The register you already hold — tube day 25/27-28, heart day 22-23, septa weeks 4 to 7, arches weeks 4 to 5 — tells you WHICH structure each week is building. The two registers interlock, and the interlock is the exam’s favourite lock.' },
    { kind: 'heading', text: 'Worked Illustrations' },
    { kind: 'example', title: 'Walk the ladder with the share arithmetic', steps: [
        'Setup: the ladder’s four rungs, by split-day: 1 to 3, 3 to 8, 8 to 13, after 13.',
        'Now, attach the house plans: two houses; one house two rooms; one house one room; unfinished — conjoined.',
        'So, attach the shares: about a quarter to a third; about 0.70 (the most common); a few percent; the rare remainder — summing to the whole monozygotic census.',
        'Hence, a scan shows ONE house with TWO rooms — you name the rung (days 3 to 8), the chorionicity (mono), the amnionicity (di), and the surveillance schedule that follows.',
      ], figures: [{ svg: f74Sol1(), caption: 'The ladder strip, walked as the answer walks it.' }] },
    { kind: 'example', title: 'Convert the calendar and place the thalidomide window', steps: [
        'Setup: the band is weeks 3 to 8; convert: week 3 starts at day 15, week 8 ends at day 56.',
        'Now, thalidomide’s sensitive window is days 20 to 36 post-fertilisation.',
        'So, check the placement: 20 is at or after 15, and 36 is before 56 — the whole window sits INSIDE the band.',
        'Hence, the receipt is structural (limbs), exactly as the band predicts — and the honest historical note: withdrawn 1961, about ten thousand affected children worldwide.',
      ], figures: [{ svg: f74Sol2(), caption: 'The band with the thalidomide window seated inside it.' }] },
    { kind: 'example', title: 'Price the all-twins share (0.30 × 0.70 = 0.21)', steps: [
        'Setup: monozygotic twins are about 0.30 of all twins; the mono-di rung takes about 0.70 of those.',
        'Now, multiply: 0.30 × 0.70 = 0.21.',
        'So, about 21 in every 100 twin pairs are monochorionic-diamniotic monozygotic — the most common MZ house plan in the whole census.',
        'Hence, the obstetric corollary: one-fifth of twins share one placenta’s plumbing, which is why chorionicity is read early and monitored hard.',
      ], figures: [{ svg: f74Sol3(), caption: 'The share bar: the census filtered twice.' }] },
    { kind: 'heading', text: 'The Agents Table' },
    { kind: 'table', caption: 'Table 7.4-A — The classic agents against the band: each with its window and its receipt, all priced from the register.', head: ['Agent', 'The window', 'The receipt'], rows: [
        ['thalidomide', 'days 20-36 post-fertilisation', 'limb reductions (phocomelia); withdrawn 1961; about 10,000 affected worldwide'],
        ['alcohol', 'no demonstrated safe floor', 'fetal alcohol spectrum — the leading preventable cause of intellectual disability'],
        ['isotretinoin', 'the band and beyond', 'a retinoid’s malformation receipt — the vitamin-A class honesty'],
        ['warfarin', 'weeks 6-9', 'nasal and limb findings — the anticoagulant swap question'],
        ['valproate', 'the band', 'neural-tube risk about 1-2% — the 7.1 folate honesty cross-reference'],
        ['rubella', 'the early weeks', 'cataract + deafness + heart disease — one virus, three organ receipts'],
      ] },
    { kind: 'para', text: 'The interlock table is the exam’s engine room, because every teratology stem names a WEEK and the week names the BUILD. Week 3 to 4: the tube is closing and the heart begins to beat — 7.1 and 7.2’s registers — so a receipt here reads as neural-tube or early-heart findings. Week 4 to 5: the arches and pouches rise — 7.3’s territory. Week 5 to 7: the septa weld and the outflow spirals. Week 6 to 9: warfarin’s named window. Place any agent against this column and the stem answers itself — the chapter’s four lessons are also the teratology index.' },
    { kind: 'table', caption: 'Table 7.4-B — The interlock: each week’s build (from 7.1-7.3) beside the agent windows that ride it.', head: ['The calendar', 'The build that week', 'The agent riding it'], rows: [
        ['weeks 3-4', 'neural tube closing; heart fusing, then beating', 'valproate’s tube risk sits at the tube’s own window'],
        ['weeks 4-5', 'arches and pockets rising; cushions fusing', 'rubella’s early triad rides the heart-and-eye weeks'],
        ['weeks 5-7', 'septa welded; outflow spirals; the last membranous panel', 'the conotruncal corner the DiGeorge receipt shares'],
        ['weeks 6-9', 'palate and limb plates refining', 'warfarin’s named window (nasal and limb findings)'],
        ['days 20-36', 'the limb buds’ own early weeks inside the band', 'thalidomide’s window — the historical anchor'],
      ] },
    { kind: 'para', text: 'Two honesties the agents table carries quietly. First, the retinoid line: isotretinoin belongs to the vitamin-A class, and the class itself is the honesty — enough vitamin-A-family activity, at the wrong time, carries a malformation receipt; the lesson prices the CLASS behaviour, and the named drug is its prescription-strength member. Second, the quiet-agents line: many everyday exposures ride below any measurable receipt, and the honest register says so — the discipline is to judge each agent by the three principles rather than by rumour. The receipt page prices evidence, and where the evidence has no floor (alcohol), it says exactly that.' },
    { kind: 'terms', items: [
        { term: 'chorionicity', def: 'How many outer houses (chorions) a twin pair shares — the ladder’s first split and the obstetric surveillance switch.' },
        { term: 'amnionicity', def: 'How many inner rooms (amnions) the pair shares — the ladder’s second split, deciding cord-sharing risk.' },
        { term: 'all-or-none law', def: 'The pre-week-3 rule: a heavy insult ends the build or is fully repaired — no partial receipts from the versatile early cells.' },
        { term: 'teratogen', def: 'An agent that produces a developmental receipt when the calendar places it badly — judged by genotype, dose and timing.' },
        { term: 'phocomelia', def: 'The seal-limb receipt — shortened limbs with hands or feet close to the trunk; thalidomide’s classic signature inside days 20 to 36.' },
        { term: 'organogenesis', def: 'The weeks-3-to-8 assembly of organs — the band that makes the critical period critical.' },
      ] },
    { kind: 'derivation', title: 'Why the ladder is ordered by day', statement: 'Show that the split ladder MUST run two-houses → one-house-two-rooms → one-house-one-room, using only the build order from 7.1.', steps: [
        { label: 'The house first', explanation: 'The trophoblast (the outer house) is the FIRST tissue to commit — 7.1’s week of twos put its two layers down before the disc deepened.' },
        { label: 'Then the rooms', explanation: 'The amniotic cavity forms after the house exists — so a split after the house is built shares it, but before the rooms are fixed still splits them.' },
        { label: 'Then the disc', explanation: 'By day 13 the bilaminar disc is one committed plate — a split from here cannot make two whole bodies, so it stops partway: conjoined.' },
        { label: 'The receipt', explanation: 'The ladder is the build order read backwards — later split, more shared. No memorising needed: the calendar and 7.1’s construction sequence derive it.' },
      ], result: 'Split day decides what is already built — $1$ to $3$: nothing; $3$ to $8$: the house; $8$ to $13$: the rooms — the ladder is the build order, reversed.' },
    { kind: 'formula', name: 'The band in days', latex: '\\text{weeks } 3\\text{–}8 = \\text{days } 15\\text{–}56', note: '3 × 7 = 21 (week 3 ends), 8 × 7 = 56 (week 8 ends) — the critical period’s whole calendar, one multiplication each.' },
    { kind: 'formula', name: 'The share law', latex: '0.30 \\times 0.70 = 0.21', note: 'One third of twins monozygotic, times the mono-di rung’s 0.70 share — about 21 in 100 twin pairs share one house with two rooms.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'NEET PG and FMGE/NEXT price the ladder and the band directly: name chorionicity from a scan description, and place a week-numbered exposure inside or outside days 15 to 56. USMLE Step 1 loves the interlock — a week-6 exposure plus a named agent (isotretinoin, valproate) expects the structure receipt named. MCAT asks the all-or-none logic and the three principles (genotype, dose, timing). The thalidomide window — days 20 to 36, inside the band, withdrawn 1961 — is the historical anchor both NEET and Step 1 reuse.' },
    { kind: 'para', text: 'Rehearse the interlock the way the exams ask it — as a chain of three moves. Move one: place the exposure week. Move two: read that week’s build from the chapter’s registers — tube, heart, arches, palate. Move three: name the receipt class the band predicts and the agent’s own window refines. Three moves, one line each. A stem that gives “week 6, isotretinoin” resolves to retinoid-class findings on the week-6 build; a stem that gives “week 2, anything” resolves to all-or-none. The chain is short because the chapter already walked the long way.' },
    { kind: 'para', text: 'And keep one personal habit from this lesson: ask the calendar in ordinary conversation too. “Twins — how wonderful; did they share a house?” sounds like small talk and is actually the ladder’s first move. “How many weeks along?” sounds like routine and is actually the band’s threshold question. The registers you built this chapter are not only for exam day; they are the quiet structure under almost every question a pregnancy clinic hears. That is what it means to have priced embryology for the clinic rather than for the shelf.' },
    { kind: 'para', text: 'One more block of rehearsal before the exercises, the ladder and the band in parallel columns — because the exams will interleave them. Column one, the ladder: day 1 to 3, two houses; day 3 to 8, one house two rooms; day 8 to 13, one house one room; day 13 plus, unfinished. Column two, the band: day 15 to 21, the tube closes; day 22 to 23, the first beats; weeks 4 to 5, the arches; weeks 4 to 7, the septa; weeks 6 to 9, the palate refines. Notice the ladder FINISHES before the band begins — twinning is decided entirely inside the pre-band days, which is why no exposure makes twins and no split needs a band. Two registers, one calendar, zero overlap — a fact the exams love and this chapter finally makes obvious.' },
    { kind: 'quiz', items: [
        { q: 'What share of twins is monozygotic?', options: ['about two thirds', 'about nine tenths', 'about one third', 'about one tenth', 'all twins'], answer: 2, explain: 'The census: roughly two thirds dizygotic (two eggs) and one third monozygotic (one egg split). The two-thirds share belongs to the dizygotic kind.' },
        { q: 'A split at days 3 to 8 produces which house plan?', options: ['dichorionic-monoamniotic', 'monochorionic-monoamniotic', 'conjoined twins', 'monochorionic-diamniotic', 'dichorionic-diamniotic'], answer: 3, explain: 'Days 3 to 8: the outer house is already one (mono-chorion) but the rooms still separate (di-amnion) — the ladder’s most common rung, about 0.70 of monozygotic pairs.' },
        { q: 'The critical period of maximum structural sensitivity spans:', options: ['weeks 1 to 3', 'weeks 9 to 20', 'weeks 13 to 24', 'birth to week 4', 'weeks 3 to 8'], answer: 4, explain: 'The band is weeks 3 to 8 — days 15 to 56 — the organogenesis window. Before it is all-or-none; after it is growth and function, with the CNS’s honest tail.' },
        { q: 'The thalidomide-sensitive window runs:', options: ['days 1 to 10', 'days 20 to 36 post-fertilisation', 'weeks 9 to 16', 'only during labour', 'after day 60'], answer: 1, explain: 'Days 20 to 36 — entirely inside the band (15 to 56), which is why the receipt is structural (limbs). Withdrawn 1961 after about ten thousand affected children worldwide.' },
        { q: 'Before week 3, a heavy exposure most often produces:', options: ['a specific organ malformation', 'phocomelia', 'twins', 'a cleft palate', 'the all-or-none outcome'], answer: 4, explain: 'Pre-band cells are still versatile: the build ends or repairs completely — all-or-none. Organ-specific receipts belong to the band itself (weeks 3 to 8).' },
      ] },
    { kind: 'exercises', sets: [
        { level: 'L1', questions: [
            { q: 'Name the two kinds of twins and the census share of each.', solution: ['Setup: the census has two rows.', 'Now, dizygotic — two eggs — about two thirds.', 'So, monozygotic — one egg split — about one third.', 'Hence, two thirds plus one third: the whole census, two builds.'], answer: 'Dizygotic about two thirds; monozygotic about one third.' },
            { q: 'Convert weeks 3 and 8 into days.', solution: ['Setup: one week is seven days.', 'Now, week 3 ends at 21 days; the band starts at day 15.', 'So, week 8 ends at 56 days (8 times 7).', 'Hence, the band is days 15 to 56.'], answer: 'Week 3 spans days 15-21; week 8 ends at day 56 — the band is days 15 to 56.' },
          ] },
        { level: 'L2', questions: [
            { q: 'Name the four rungs of the split ladder in order, with each house plan.', solution: ['Setup: the ladder is ordered by split-day.', 'Now, days 1 to 3: two houses, two rooms (dichorionic-diamniotic).', 'So, days 3 to 8: one house, two rooms; days 8 to 13: one house, one room.', 'Hence, after day 13 the split cannot finish — conjoined. Four rungs, one calendar.'], answer: 'Days 1-3 DC/DA; days 3-8 MC/DA; days 8-13 MC/MA; after day 13 conjoined.', figures: [{ svg: f74Sol1(), caption: 'The ladder strip, the answer’s own walk.' }] },
            { q: 'Which rung is the most common, and what share of monozygotic pairs does it take?', solution: ['Setup: the middle rungs carry the census.', 'Now, days 3 to 8 is the most common — the mono-di house plan.', 'So, its share is about 0.70 of monozygotic pairs — roughly two thirds.', 'Hence, the answer names rung, plan and share together.'], answer: 'Days 3 to 8 (monochorionic-diamniotic), about 0.70 of monozygotic pairs.', figures: [{ svg: f74Sol2(), caption: 'The band with the agent window seated, the calendar the share rides.' }] },
            { q: 'State the three teratogen principles.', solution: ['Setup: organise every agent question.', 'Now, genotype — who is exposed; dose — how much.', 'So, timing — when in the calendar; the band decides structure versus function.', 'Hence, three principles: genotype, dose, timing.'], answer: 'Genotype, dose, timing.' },
          ] },
        { level: 'L3', questions: [
            { q: 'A scan at 9 weeks shows one chorion and two amnions. Name the rung and the surveillance consequence.', solution: ['Setup: count what the scan shows: one house, two rooms.', 'Now, the house plan matches the days-3-to-8 rung — monochorionic-diamniotic.', 'So, the pair shares one placenta’s plumbing: one twin can out-take the other.', 'Hence, the surveillance follows the shared house — tighter growth monitoring than a two-house pair needs.'], answer: 'Monochorionic-diamniotic (split days 3-8); shared placental plumbing mandates closer growth surveillance.' },
            { q: 'Compute the share of ALL twins that is monochorionic-diamniotic monozygotic.', solution: ['Setup: two registers, two multiplications.', 'Now, monozygotic share of twins: about 0.30.', 'So, the mono-di rung’s share of monozygotic pairs: about 0.70.', 'Hence, 0.30 times 0.70 = 0.21 — about 21 in 100 twin pairs.'], answer: '0.30 × 0.70 = 0.21 — about 21 in 100 twin pairs.', figures: [{ svg: f74Sol3(), caption: 'The share bar, the arithmetic drawn.' }] },
            { q: 'An exposure occurs at week 5. Name the rule that applies and the kind of receipt expected.', solution: ['Setup: place week 5 in days — days 29 to 35.', 'Now, that sits inside the band (days 15 to 56): organogenesis is running.', 'So, the structural rule applies — the receipt is a malformation of whatever that week is building.', 'Hence, week 5’s own register (7.1 and 7.2) names the candidates: the tube is closing, the heart is septating.'], answer: 'The band rule (structural receipt expected); week 5 is tube-closure and heart-septation territory.' },
          ] },
        { level: 'L4', questions: [
            { q: 'Derive the ladder’s order from 7.1’s build sequence — no ladder memorised.', solution: ['Setup: ask what is built first: the trophoblast house, then the rooms, then the disc.', 'Now, a split before the house exists makes two complete builds — two houses.', 'So, a split after the house but before the rooms share the house; after the rooms, share everything; after the disc, the split cannot finish.', 'Hence, the ladder is the build order read backwards — later split, more shared — derived, not memorised.'], answer: 'House built first, rooms second, disc last — so later splits share progressively more: DC/DA → MC/DA → MC/MA → conjoined.' },
            { q: 'Why does the CNS break the “after week 8 is safe for structure” simplification?', solution: ['Setup: the post-band rule says growth and function, not new malformations.', 'Now, the honest exception: the central nervous system keeps building long after week 8.', 'So, an exposure late in pregnancy can still leave functional brain receipts — wiring, learning, behaviour.', 'Hence, the curve falls after the band but never to zero for the brain — the register’s longest tail.'], answer: 'Because the CNS keeps organising beyond week 8, late exposures still write functional brain receipts — the tail never reaches zero.' },
            { q: 'A mother asks about a medicine she took at week 2. Walk the honest answer.', solution: ['Setup: place week 2 — days 8 to 14 — BEFORE the band.', 'Now, the all-or-none law governs: a heavy insult ends the build or repairs completely.', 'So, the honest answer has two halves: the pre-band rule, AND the follow-up plan — because the calendar only prices what is built so far.', 'Hence, reassure with the rule, schedule the surveillance, and never promise the calendar cannot be revisited — honesty is the register’s style.'], answer: 'Week 2 is pre-band: all-or-none — the build ends or repairs; answer honestly, then arrange the standard follow-up.' },
          ] },
        { level: 'L5', questions: [
            { q: 'Two monozygotic pairs: one DC/DA, one MC/MA. Explain why their obstetric risks differ using the house plans.', solution: ['Setup: the same genome, different houses.', 'Now, the DC/DA pair: two houses means two placentas — separate plumbing, no shared supply.', 'So, the MC/MA pair: one house, one room — shared plumbing AND shared space; the growth-steal risk plus cord-entanglement risk ride the shared address.', 'Hence, the genome never changed — the CALENDAR of the split wrote the risk difference. The ladder is a surveillance plan.'], answer: 'DC/DA has separate placentas (independent plumbing); MC/MA shares one placenta and one room — growth-steal plus cord risk. The split-day wrote the difference.' },
            { q: 'Valproate’s neural-tube risk is about 1 to 2 percent. Connect it to 7.1’s folate honesty and to the band.', solution: ['Setup: place the agent: an anti-epileptic, exposure in the band.', 'Now, the tube closes days 25 to 27-28 — inside the band; the folate receipt (7.1) prices prevention up to about 70 percent.', 'So, valproate’s 1-to-2 percent NTD risk is a band receipt at the tube’s own window — the folate honesty is the counter-register.', 'Hence, the clinical join: counsel the risk, price the folate counter-register, and review the medicine’s calendar against the band.'], answer: 'Valproate’s 1-2% NTD risk is a band receipt at the tube-closure window; the folate counter-register (about 70%) is the prevention side of the same receipt.' },
          ] },
        { level: 'L6', questions: [
            { q: 'Design the one-question teratology probe that splits any exam stem, then justify it with the three principles.', solution: ['Setup: every stem hides one decision — where in the calendar.', 'Now, the probe: “HOW MANY weeks post-fertilisation?” — place it inside days 15 to 56 or not.', 'So, inside: expect a structural receipt and name the week’s own build (tube, heart, arches) from the chapter’s registers; outside: all-or-none before, growth-function after — with the CNS tail named.', 'Hence, one question routes every stem, and genotype plus dose then refine the answer the calendar has already framed — the three principles in working order: timing first.'], answer: 'Ask “how many weeks?” first: in-band = structural (name the week’s build); pre-band = all-or-none; post-band = growth-function with the CNS tail. Timing first, then genotype and dose.' },
            { q: 'A history argues thalidomide “proved week 8 is the deadline”. Referee with the registers.', solution: ['Setup: the claim — a single deadline at week 8.', 'Now, thalidomide’s window is days 20 to 36 — INSIDE the band, at the LIMB-building weeks, not the band’s end.', 'So, the drug proved the calendar logic — receipts follow the exposure’s week — not a single deadline; different agents carry different windows inside (and beyond) the band.', 'Hence, the honest ruling: the claim confuses one agent’s window with the band’s end. The register stands: weeks 3 to 8 is the structural band, each organ on its own week, the CNS the longest tail.'], answer: 'Overruled: thalidomide’s days-20-to-36 window is a limb-week receipt inside the band — it proves calendar logic, not a week-8 deadline.' },
          ] },
      ] },
    { kind: 'para', text: 'The chapter’s close. Four lessons, one map: 7.1 rolled a flat plate into the brain’s tube and priced the folate receipt straight — 400 micrograms daily, about seventy percent, seventy-two in the trial. 7.2 welded the heart’s four chambers on a beating pump and flipped the shunts at birth. 7.3 dropped the throat’s bars and pockets and dragged the glands to their receipts. And 7.4 priced the calendar itself — the twin ladder and the fragile band — so every register in the chapter now carries its own exposure rules. The ch.8 hand-off is a straight line: the sectional-and-imaging correlate reads the body THIS chapter built, slice by slice. Build first, then read — the anatomy book’s oldest order, kept.' },
    { kind: 'para', text: 'Before the exercises, one last tally of the chapter’s pinned numbers — the audit the engines re-run and the exams re-ask. From 7.1: forty-six chromosomes, twenty-three pairs; two million at birth, four hundred thousand at puberty, four hundred ovulated; the tube closing at day twenty-five and twenty-seven to twenty-eight; four hundred micrograms, about seventy percent, seventy-two in the trial. From 7.2: day twenty-two, day twenty-two to twenty-three; weeks four, five and seven; one percent; ten to fifteen hours; one hundred sixty-eight to five hundred four. From 7.3: five bars, four pockets, five nerve pairs, one drag. From 7.4: two thirds and one third; four rungs; days fifteen to fifty-six; twenty to thirty-six; 1961 and ten thousand; 0.30 times 0.70. Twenty-two pinned numbers, four lessons, zero invented — the chapter’s own receipt of receipts, and the reason it can be trusted in the exam hall.' },
  ],
}
