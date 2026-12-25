// SEAT D — RUN 50 — TASK 4-D — thermodynamics 6.4 'Entropy Generation Priced'
// STAGE 1 in progress: contract + warm palette + SVG helpers landed first.
// Figure builders F1..F5 and sections 1-3 of the content plan are appended in
// staged saves below. Stages 4-6 (device census, ranking, quiz, exercises,
// formulas, engine) ride the orchestrator resume call.

import type { Lesson } from '../../../src/data/library/types'

const therm6DBlocks: Lesson['blocks'] = []

export const lessonTherm6D: Lesson = {
  id: 'therm-entropy-generation-priced',
  number: '6.4',
  title: 'Entropy Generation Priced',
  concepts: [
    'the entropy balance',
    'entropy generation',
    'the universe ledger',
    'lost work',
    'the T0 S_gen pricing',
    'irreversibility census',
    'the throttle ledger',
  ],
  objectives: [
    'write the closed-system entropy balance with transfer and generation',
    'run reservoir-ledger arithmetic on real devices',
    'price lost work as T0·S_gen',
    'compare a reversible engine against its irreversible twin at the same QH',
    'read the throttle and finite-ΔT-transfer ledgers',
    'rank the classic irreversibilities by their generated entropy',
  ],
  prerequisites: ['therm-entropy-earned-from-inequality', 'therm-steady-flow-device-census'],
  sources: ['thermo-ch06-ground'],
  blocks: therm6DBlocks,
}

// ── warm palette: exactly the 13 census hexes plus paper ──
const c6D = {
  green: '#16a34a',
  deep: '#166534',
  lime: '#65a30d',
  teal: '#0d9488',
  tealDeep: '#0f766e',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  cream: '#fef3c7',
  peach: '#ffedd5',
  gold: '#fcd34d',
  mint: '#5eead4',
  white: '#ffffff',
  paper: '#fffdf5',
}

const therm6DTxt = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const therm6DWht = '#ffffff'
const therm6DLine = '#d97706'
const therm6DArrow = '#dc2626'

// ── SVG helpers (all seat-6D prefixed) ──
const therm6DRect = (x: number, y: number, w: number, h: number, fill: string, rx = 8): string => {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${therm6DLine}" stroke-width="1.4"/>`
}

function therm6DT(x: number, y: number, s: string, size: number, fill: string, extra = ''): string {
  return `<text x="${x}" y="${y}" font-family="${therm6DTxt}" font-size="${size}" fill="${fill}" paint-order="stroke" stroke-width="3" stroke="${therm6DWht}" ${extra}>${s}</text>`
}

// white in-bar label on a solid fill: no halo, per the halo law
function therm6DTW(x: number, y: number, s: string, size: number, extra = ''): string {
  return `<text x="${x}" y="${y}" font-family="${therm6DTxt}" font-size="${size}" fill="${therm6DWht}" ${extra}>${s}</text>`
}

const therm6DBadge = (x: number, y: number, w: number, h: number, fill: string, label: string, txtColor = '#ffffff'): string => {
  const midX = x + w / 2
  const midY = y + h / 2 + 4
  const box = therm6DRect(x, y, w, h, fill, 6)
  if (txtColor === therm6DWht) return box + therm6DTW(midX, midY, label, 13, 'text-anchor="middle"')
  return box + therm6DT(midX, midY, label, 13, txtColor, 'text-anchor="middle"')
}

const therm6DSvg = (w: number, h: number, body: string, aria: string): string => {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}"><rect x="0" y="0" width="${w}" height="${h}" fill="${c6D.paper}"/>${body}</svg>`
}

function therm6DDefs(id: string, color: string): string {
  return `<defs><marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${color}"/></marker></defs>`
}

function therm6DArrowLine(x1: number, y1: number, x2: number, y2: number, color: string, markerId: string, sw = 2.5): string {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${sw}" marker-end="url(#${markerId})"/>`
}

// ── F1: the entropy balance box (+in − out +gen, Q_k/T_k arrows, S_gen meter) ──
function therm6DFig1(): string {
  const body =
    therm6DDefs('m6D1a', c6D.green) +
    therm6DDefs('m6D1b', c6D.orange) +
    therm6DT(380, 30, 'The entropy balance of a closed system', 16, c6D.deep, 'text-anchor="middle" font-weight="bold"') +
    therm6DRect(280, 110, 200, 140, c6D.cream) +
    therm6DT(380, 158, 'closed system', 14, c6D.deep, 'text-anchor="middle" font-weight="bold"') +
    therm6DT(380, 186, 'ΔS = in − out + gen', 13, c6D.tealDeep, 'text-anchor="middle"') +
    therm6DT(380, 214, 'mass fixed, no leaks', 11, c6D.tealDeep, 'text-anchor="middle"') +
    therm6DArrowLine(90, 180, 276, 180, c6D.green, 'm6D1a') +
    therm6DT(180, 158, '+ Q_k in at T_k', 12, c6D.green, 'text-anchor="middle" font-weight="bold"') +
    therm6DT(180, 204, 'heat carries entropy in', 11, c6D.deep, 'text-anchor="middle"') +
    therm6DArrowLine(484, 180, 668, 180, c6D.orange, 'm6D1b') +
    therm6DT(578, 158, '− Q_k out at T_k', 12, c6D.orange, 'text-anchor="middle" font-weight="bold"') +
    therm6DT(578, 204, 'heat carries entropy out', 11, c6D.deep, 'text-anchor="middle"') +
    therm6DRect(60, 290, 400, 58, c6D.white, 8) +
    therm6DT(260, 314, 'the register:  ΔS = Σ (Q_k / T_k) + S_gen', 13, c6D.deep, 'text-anchor="middle" font-weight="bold"') +
    therm6DT(260, 336, 'every closed system must close this book', 11, c6D.tealDeep, 'text-anchor="middle"') +
    therm6DRect(500, 290, 220, 58, c6D.white, 8) +
    therm6DT(610, 312, 'S_gen meter', 12, c6D.tealDeep, 'text-anchor="middle" font-weight="bold"') +
    `<rect x="518" y="322" width="184" height="10" rx="5" fill="${c6D.cream}" stroke="${c6D.amber}" stroke-width="1.2"/>` +
    `<rect x="518" y="322" width="46" height="10" rx="5" fill="${c6D.green}"/>` +
    `<line x1="564" y1="318" x2="564" y2="336" stroke="${c6D.red}" stroke-width="2"/>` +
    therm6DT(518, 348, '0', 11, c6D.deep) +
    therm6DT(702, 348, '+', 11, c6D.deep, 'text-anchor="end"')
  return therm6DSvg(760, 360, body, 'Entropy balance box of a closed system with heat transfer arrows booked as Q over T and an S_gen meter pinned at zero for reversible operation')
}

// ── F2: twin-engine universe ledgers (reversible 0 vs real +0.3 kJ/K) ──
function therm6DFig2(): string {
  const barScale = 100
  const body =
    therm6DT(380, 28, 'Universe ledgers: the reversible twin vs the real engine', 16, c6D.deep, 'text-anchor="middle" font-weight="bold"') +
    therm6DRect(40, 56, 330, 250, c6D.white) +
    therm6DBadge(58, 72, 294, 28, c6D.green, 'reversible twin: W = 450 kJ') +
    therm6DT(70, 128, 'hot 600 K', 12, c6D.deep, 'font-weight="bold"') +
    `<rect x="168" y="114" width="150" height="16" rx="4" fill="${c6D.amber}"/>` +
    therm6DTW(243, 126, '−1.5', 12, 'text-anchor="middle"') +
    therm6DT(70, 166, 'cold 300 K', 12, c6D.deep, 'font-weight="bold"') +
    `<rect x="168" y="152" width="150" height="16" rx="4" fill="${c6D.green}"/>` +
    therm6DTW(243, 164, '+1.5', 12, 'text-anchor="middle"') +
    therm6DBadge(58, 196, 294, 30, c6D.teal, 'universe ledger: 0 (reversible)') +
    therm6DT(205, 252, 'the two heat books cancel pairwise', 11, c6D.tealDeep, 'text-anchor="middle"') +
    therm6DT(205, 274, 'nothing is generated anywhere', 11, c6D.tealDeep, 'text-anchor="middle"') +
    therm6DRect(390, 56, 330, 250, c6D.white) +
    therm6DBadge(408, 72, 294, 28, c6D.orange, 'real engine: W = 360 kJ') +
    therm6DT(420, 128, 'hot 600 K', 12, c6D.deep, 'font-weight="bold"') +
    `<rect x="518" y="114" width="150" height="16" rx="4" fill="${c6D.amber}"/>` +
    therm6DTW(593, 126, '−1.5', 12, 'text-anchor="middle"') +
    therm6DT(420, 166, 'cold 300 K', 12, c6D.deep, 'font-weight="bold"') +
    `<rect x="518" y="152" width="180" height="16" rx="4" fill="${c6D.green}"/>` +
    therm6DTW(608, 164, '+1.8', 12, 'text-anchor="middle"') +
    therm6DBadge(408, 196, 294, 30, c6D.red, 'universe ledger: +0.3 kJ/K') +
    therm6DT(555, 252, 'the cold book grew: 540 kJ rejected', 11, c6D.deep, 'text-anchor="middle"') +
    therm6DT(555, 274, 'the +0.3 kJ/K is S_gen', 11, c6D.red, 'text-anchor="middle" font-weight="bold"') +
    therm6DT(205, 296, `bar scale: ${barScale} px per kJ/K`, 11, c6D.tealDeep, 'text-anchor="middle"') +
    therm6DT(380, 336, 'same register, same QH: 900 kJ at 600 K — only the engine differs', 12, c6D.deep, 'text-anchor="middle"')
  return therm6DSvg(760, 360, body, 'Twin universe ledgers: the reversible engine closes at zero while the real engine leaves a plus 0.3 kJ per kelvin generation entry')
}

// ── F3: the W_lost ladder 90 / 300 / 800 at T_0 = 300 K ──
function therm6DFig3(): string {
  const body =
    therm6DDefs('m6D3a', c6D.red) +
    therm6DT(380, 28, 'The lost work ladder, priced at T_0 = 300 K', 16, c6D.deep, 'text-anchor="middle" font-weight="bold"') +
    therm6DRect(80, 240, 190, 70, c6D.green) +
    therm6DTW(175, 266, 'real engine', 13, 'text-anchor="middle" font-weight="bold"') +
    therm6DTW(175, 286, 'S_gen = 0.3 kJ/K', 12, 'text-anchor="middle"') +
    therm6DTW(175, 304, 'W_lost = 90 kJ', 12, 'text-anchor="middle"') +
    therm6DRect(300, 170, 190, 140, c6D.amber) +
    therm6DTW(395, 196, '600 → 400 K transfer', 13, 'text-anchor="middle" font-weight="bold"') +
    therm6DTW(395, 216, 'S_gen = 1.0 kJ/K', 12, 'text-anchor="middle"') +
    therm6DTW(395, 234, 'W_lost = 300 kJ', 12, 'text-anchor="middle"') +
    therm6DTW(395, 252, '1200 kJ dumped', 11, 'text-anchor="middle"') +
    therm6DRect(520, 100, 190, 210, c6D.orange) +
    therm6DTW(615, 126, '500 → 300 K dump', 13, 'text-anchor="middle" font-weight="bold"') +
    therm6DTW(615, 146, 'S_gen = 2.6667 J/K', 12, 'text-anchor="middle"') +
    therm6DTW(615, 164, 'W_lost = 800 J', 12, 'text-anchor="middle"') +
    therm6DTW(615, 182, '2000 J dumped', 11, 'text-anchor="middle"') +
    therm6DArrowLine(80, 330, 710, 330, c6D.red, 'm6D3a', 2) +
    therm6DT(395, 322, 'more entropy generated, higher T_0 price', 12, c6D.deep, 'text-anchor="middle"')
  return therm6DSvg(760, 360, body, 'Lost work ladder with three ascending steps: the real engine at 90 kilojoules, the 600 to 400 kelvin transfer at 300 kilojoules, and the 500 to 300 kelvin dump at 800 joules')
}

// ── F4: the throttle ledger 500 → 100 kPa, 0.4619 kJ/(kg·K), no work arrow ──
function therm6DFig4(): string {
  const body =
    therm6DDefs('m6D4a', c6D.green) +
    therm6DDefs('m6D4b', c6D.orange) +
    therm6DT(380, 28, 'The adiabatic throttle ledger: 500 → 100 kPa', 16, c6D.deep, 'text-anchor="middle" font-weight="bold"') +
    therm6DRect(120, 120, 420, 70, c6D.cream, 4) +
    `<path d="M320 120 L354 155 L320 190 Z" fill="${c6D.orange}" stroke="${c6D.amber}" stroke-width="1.2"/>` +
    `<path d="M388 120 L354 155 L388 190 Z" fill="${c6D.orange}" stroke="${c6D.amber}" stroke-width="1.2"/>` +
    therm6DT(354, 212, 'throttle valve', 12, c6D.deep, 'text-anchor="middle"') +
    therm6DArrowLine(56, 155, 116, 155, c6D.green, 'm6D4a') +
    therm6DT(86, 108, 'air in, 500 kPa', 12, c6D.green, 'text-anchor="middle" font-weight="bold"') +
    therm6DArrowLine(544, 155, 700, 155, c6D.orange, 'm6D4b') +
    therm6DT(622, 108, 'air out, 100 kPa', 12, c6D.orange, 'text-anchor="middle" font-weight="bold"') +
    therm6DBadge(140, 246, 180, 32, c6D.teal, 'Q = 0 (adiabatic)') +
    therm6DBadge(340, 246, 200, 32, c6D.red, 'W = 0 (no shaft work)') +
    therm6DRect(200, 292, 320, 36, c6D.peach) +
    therm6DT(360, 315, 'S_gen = 0.4619 kJ/(kg·K)', 14, c6D.deep, 'text-anchor="middle" font-weight="bold"') +
    therm6DT(380, 352, 'the pressure potential is destroyed with no work taken out', 12, c6D.tealDeep, 'text-anchor="middle"')
  return therm6DSvg(760, 360, body, 'Adiabatic throttle ledger for air expanding from 500 to 100 kilopascal: zero heat, zero work, and a generated entropy of 0.4619 kilojoule per kilogram kelvin')
}

// ── F5: the irreversibility census chips (the seven classic entries) ──
function therm6DChip(x: number, y: number, fill: string, name: string, note: string): string {
  return (
    therm6DRect(x, y, 330, 52, fill, 10) +
    therm6DTW(x + 16, y + 21, name, 13, 'font-weight="bold"') +
    therm6DTW(x + 16, y + 40, note, 11)
  )
}

function therm6DFig5(): string {
  const body =
    therm6DT(380, 28, 'The classic irreversibility census', 16, c6D.deep, 'text-anchor="middle" font-weight="bold"') +
    therm6DChip(56, 56, c6D.amber, 'heat transfer through a finite difference', 'the 600 to 400 K ledger books it fastest') +
    therm6DChip(396, 56, c6D.teal, 'unrestrained expansion', 'gas floods a vacuum for free') +
    therm6DChip(56, 122, c6D.green, 'mixing of unlike substances', 'gases that will not unmix on their own') +
    therm6DChip(396, 122, c6D.orange, 'friction', 'rubbing quietly turns work into heat') +
    therm6DChip(56, 188, c6D.red, 'electric resistance', 'Joule heating in every wire and coil') +
    therm6DChip(396, 188, c6D.deep, 'inelastic deformation', 'a bend that never springs back') +
    therm6DChip(215, 254, c6D.lime, 'chemical reactions', 'combustion and corrosion march forward')
  return therm6DSvg(760, 340, body, 'Census of the seven classic irreversibilities: finite difference heat transfer, unrestrained expansion, mixing, friction, electric resistance, inelastic deformation and chemical reactions')
}

// ── SECTION 1: The balance the second law writes ──
therm6DBlocks.push(
  { kind: 'heading', text: 'The balance the second law writes' },
  { kind: 'para', text: 'An energy balance never dies: every joule that leaves one register lands in another, and the books always close to zero. Entropy keeps a stranger set of books, because entropy can be generated inside the system and is never carried by work. The second law is the audit rule for that generated line, and F1 sketches the box: heat traffic crosses the boundary at the boundary temperature $T_k$, while a generation meter runs underneath the whole account.' },
  { kind: 'para', text: 'The traffic law is narrow. For a closed system, entropy crosses the boundary only with heat; work, however hard it pushes, carries no entropy at all. Mass flow would carry its own entropy, but our box here holds a fixed inventory, so the only imports and exports on the entropy ledger are the $Q_k / T_k$ entries — heat measured at the temperature of the exact patch of boundary it crosses.' },
  { kind: 'para', text: 'Why book each heat line at its own temperature? Because the same joule is worth different entropy depending on where it crosses. A thousand kilojoules delivered at 600 K books only 1.6667 kJ/K of traffic, while the same thousand delivered at 300 K books 3.3333 kJ/K — twice the ledger damage for the same energy. The boundary temperature is the exchange rate between heat and entropy, and every reservoir in this chapter is a body so large that its temperature never moves while it trades. That is why reservoir bookkeeping is pure arithmetic, and why the register in F1 draws one arrow per boundary patch, each carrying its own $T_k$.' },
  { kind: 'figure', caption: 'The entropy balance box of F1: heat traffic booked at T_k and the S_gen meter resting at zero', svg: therm6DFig1() },
  { kind: 'callout', tone: 'definition', title: 'The closed-system entropy balance', text: 'Book the entropy change of any closed system as transfers plus generation: $S_2 - S_1 = \\sum \\frac{Q_k}{T_k} + S_{gen}$ with $S_{gen} \\ge 0$. Each $Q_k$ is measured at the boundary temperature $T_k$ where it crosses, and the generation line $S_{gen}$ collects every internal irreversibility into one nonnegative entry.' },
  { kind: 'para', text: 'The register rewards a calm reading of its units. Every entry carries kelvin in the denominator: energy divided by temperature, and the whole account is read in kilojoules per kelvin. Entropy is extensive, so the ledger scales with the size of the system — a two-kilogram book is twice a one-kilogram book — and flow devices later shrink the same register to a per-kilogram basis without changing a single rule. What never scales away is the last line: generation is booked in the same units as the traffic, it is produced strictly inside the boundary, and no accounting trick can move it across the wall. F1 pins that line under the box where it belongs.' },
  { kind: 'para', text: 'Read the register from left to right. The change $S_2 - S_1$ is a property gap fixed by the two end states alone. The first right-hand term is boundary traffic, summed over every heat interaction with its own reservoir. The last term, $S_{gen}$, books what happened inside: friction, mixing, dumping heat across a finite temperature gap — everything the path did to degrade work potential.' },
  { kind: 'para', text: 'The inequality is the whole second law in one symbol. Set $S_{gen} = 0$ and the process sits on the reversible edge, the performance ceiling no real device can beat. Any actual device pushes the line above zero, and the further it climbs, the more work potential was destroyed along the way. That single generated line will price every device in this lesson.' },
  { kind: 'para', text: 'Work deserves one more line of respect here. A work interaction is energy crossing without any accompanying entropy, which is why an adiabatic turbine can leave the traffic columns empty and still book a large generation line, and why an adiabatic compressor at the reversible edge books nothing at all. For every purely work-driven device the traffic story is blank and the whole drama moves to the generation line. That asymmetry is the deep reason entropy generation is such a sharp diagnostic: any device that trades only in work and still grows the ledger is confessing to irreversibility somewhere inside, no matter how clean its energy balance looks.' },
  { kind: 'callout', tone: 'insight', title: 'S_gen is not a property', text: 'Entropy generation books the process, not the state. Two paths between identical end states can carry wildly different $S_{gen}$; only the reversible path books zero. That path dependence is exactly why $S_{gen}$ is the honest witness of irreversibility — the end states alone can never reveal it.' },
  { kind: 'callout', tone: 'historical', title: 'Clausius names the bookkeeper', text: 'Rudolf Clausius coined entropy in 1865, building the word deliberately from energy and trope, the Greek root for change. His two summarizing sentences — the energy of the universe is constant, the entropy of the universe tends to a maximum — are precisely the two ledgers of this lesson: one conserved book that always balances, and one generated book that only grows. Every register written since, including the balance sketched in F1, is a working form of that nineteenth-century sentence.' },
  { kind: 'equation', latex: 'S_2 - S_1 = \\sum \\frac{Q_k}{T_k} + S_{gen} \\qquad (S_{gen} \\ge 0) \\tag{1}', note: 'the closed-system entropy balance: change equals heat traffic plus internal generation, and the generated line can never go below zero.' },
  { kind: 'terms', items: [
    { term: 'entropy balance', def: 'The closed-system register $S_2 - S_1 = \\sum Q_k/T_k + S_{gen}$: the change equals heat traffic in and out plus internal generation.' },
    { term: 'entropy generation', def: 'Entropy created inside a system by irreversibilities; $S_{gen} \\ge 0$, zero only on the reversible edge, and not a property of the state.' },
    { term: 'boundary temperature', def: 'The temperature $T_k$ of the exact boundary patch where a heat transfer $Q_k$ crosses; the traffic entry is booked as $Q_k/T_k$.' },
    { term: 'reversible process', def: 'An idealized path run through a continuum of equilibrium states, generating no entropy; it is the ceiling every real device approaches but never reaches.' },
    { term: 'isolated system', def: 'A composite that exchanges neither energy nor entropy with anything outside; its entropy can only grow, which is the universe ledger view.' },
    { term: 'heat reservoir', def: 'A body so large that its temperature stays fixed while it trades heat; its ledger is pure traffic booked at that one temperature.' },
  ] },
)

// ── SECTION 2: The universe ledger ──
therm6DBlocks.push(
  { kind: 'heading', text: 'The universe ledger' },
  { kind: 'para', text: 'Now wrap the machine and both reservoirs in one giant boundary and treat the composite as isolated: no heat, no work, no mass crosses it. The reservoir books and the system books then add, and every pairwise heat transfer cancels — what one side exports at $T_k$, the other side imports at the same $T_k$. Everything that survives the cancellation is generation, and that survival is the whole point of the composite view.' },
  { kind: 'para', text: 'The composite trick deserves a second look, because it does real work in the argument. A reservoir is modeled as a body so large that any finite exchange leaves its temperature unmoved, and a body at fixed temperature trading heat reversibly books pure traffic: nothing stirs inside it, no finite gap drives gradients through it. That is why the surroundings book below is written as traffic alone, while the system book keeps its own generation line. When the two books are added, everything spoken twice cancels, and the composite can say only one thing: either nothing was generated, or the account grew by exactly the amount generated.' },
  { kind: 'derivation', title: 'From two books to one universe ledger', statement: 'Add the entropy books of the system and of the surroundings, treated together as one isolated composite.', steps: [
    { label: 'the system book', formula: '\\Delta S_{sys} = \\sum \\frac{Q_k}{T_k} + S_{gen,sys}', explanation: 'The closed-system balance of the device itself, with traffic booked at each boundary temperature $T_k$.' },
    { label: 'the surroundings book', formula: '\\Delta S_{sur} = -\\sum \\frac{Q_k}{T_k}', explanation: 'Each reservoir is a reversible giant, so its book is pure traffic: every $Q_k$ the system takes, the surroundings give, at the same $T_k$.' },
    { label: 'add the books', formula: '\\Delta S_{univ} = \\Delta S_{sys} + \\Delta S_{sur} = S_{gen,sys}', explanation: 'The transfer terms cancel pairwise, and nothing else can cross the composite boundary of the isolated universe.' },
  ], result: '$\\Delta S_{univ} = S_{gen} \\ge 0$ — the universe ledger and the entropy generation book are the same book.' },
  { kind: 'para', text: 'This derivation is why the second law is quoted as “the entropy of the universe always increases”. The universe is the ultimate isolated system, so its only allowed bookkeeping entry is a nonnegative generation line. Reversible operations leave the universe ledger untouched; every irreversibility anywhere writes a positive line into it, and nothing can ever erase one.' },
  { kind: 'para', text: 'Note carefully where the 0.3 kJ/K is born. The reservoirs are innocent: the hot book and the cold book are pure traffic at fixed temperatures, honest to the joule. The generation lives inside the engine — friction in the bearings, finite pressure differences in the working fluid, internal heat exchanges that were never quite reversible — and the universe ledger merely reveals it, because the reservoirs must reject more in order to absorb what the engine wastes. The engine is the only possible author of the positive line, and the 540 kJ cold-side receipt is how the authorship is traced.' },
  { kind: 'figure', caption: 'The twin universe ledgers of F2: the reversible twin closes at 0, the real engine books +0.3 kJ/K', svg: therm6DFig2() },
  { kind: 'example', title: 'Illustration: the 6.1 reversible engine, re-booked as a universe ledger', steps: [
    'First book the hot reservoir: it gives up 900 kJ at 600 K, so its line reads $-\\frac{900}{600} = -1.5$ kJ/K.',
    'Then book the cold reservoir: the reversible engine rejects 450 kJ at 300 K, so its line reads $+\\frac{450}{300} = +1.5$ kJ/K.',
    'Next close the books: $-1.5 + 1.5 = 0$, and the reversible engine adds no third line — the universe ledger closes at exactly 0.',
    'Now rerun the engine as a real machine with efficiency 0.4: it still takes 900 kJ but delivers only $W = 360$ kJ, so it must reject $Q_L = 540$ kJ at 300 K.',
    'Finally close the real books: $-1.5 + \\frac{540}{300} = -1.5 + 1.8 = +0.3$ kJ/K, and that $+0.3$ kJ/K is precisely the entropy generated inside the real engine.',
  ], answer: 'Reversible ledger 0 kJ/K; real engine ledger $+0.3$ kJ/K, which is $S_{gen}$ itself.' },
  { kind: 'para', text: 'F2 puts the two ledgers side by side: same register, same 900 kJ drawn from the 600 K reservoir, only the engine different. The cold book is the tell — the reversible twin rejects 450 kJ, the real machine rejects 540 kJ, and those extra 90 kJ of rejection are the universe pricing the gap between ideal and actual.' },
)

// ── SECTION 3: Lost work priced ──
therm6DBlocks.push(
  { kind: 'heading', text: 'Lost work priced' },
  { kind: 'para', text: 'A generation line is not just an accounting curiosity; it carries a price tag. Sit the whole scene in an environment at $T_0$ and the destroyed work potential is exactly the generated entropy times that ambient rate. This is the identity that converts bookkeeping into money: $W_{lost} = T_0 S_{gen}$, the one line every exam in this chapter loves to set.' },
  { kind: 'para', text: 'The ambient temperature earns its role honestly. An environment at $T_0$ is the ultimate sink: everything not captured as work eventually degrades to heat delivered at the ambient, so a kelvin of generated entropy is convertible, at the margin, into $T_0$ kelvin-dollars of work the world will never see. Colder climates price destruction cheaper and warmer ones price it dearer, but no price is ever zero, because the identity holds wherever the ambient sits. When an exam fixes $T_0$ at 300 K, it simply chooses one exchange rate for the whole problem, and every ledger in the register is then struck at that single rate.' },
  { kind: 'equation', latex: 'W_{lost} = T_0 S_{gen} \\tag{2}', note: 'multiply the generated entropy by the ambient temperature $T_0$ to obtain the work potential destroyed by the irreversibilities.' },
  { kind: 'example', title: 'Lost work of the real engine at an ambient T_0 = 300 K', steps: [
    'First take the generation book from the twin-engine ledger: the real engine generated $S_{gen} = 0.3$ kJ/K.',
    'Then price it at the ambient rate: $W_{lost} = T_0 S_{gen} = 300 \\times 0.3 = 90$ kJ.',
    'Next cross-check against the engines themselves: the reversible twin delivered 450 kJ, the real engine delivered 360 kJ, and $450 - 360 = 90$ kJ — the identity closes to the kilojoule.',
    'So the 90 kJ gap is not slack in the accounts; it is work potential the two reservoirs can never give back while they sit at 600 K and 300 K.',
  ], answer: '$W_{lost} = 90$ kJ, exactly the $450 - 360$ kJ gap between the twin engines.' },
  { kind: 'para', text: 'The units close the argument all by themselves. Generated entropy is measured in kilojoules per kelvin; the ambient price is a temperature in kelvin; multiply them and the kelvins cancel, leaving kilojoules of work. That cancellation is the identity in miniature, and it guards against the classic slips: pricing a per-kilogram ledger as if it were a total, or mixing a J/K book with a kJ book. The 800 J witness in F3 was booked in joules precisely because its ledger was written in joules per kelvin. Convert first, multiply second, and the units certify the result.' },
  { kind: 'callout', tone: 'warn', title: 'Lost work is a bookkeeping identity, not a metaphor', text: 'The 90 kJ is genuinely gone: no clever cycle, better wheel, or hotter working fluid can recover it while the two reservoirs sit where they sit. The only lever is shrinking $S_{gen}$ itself — smaller temperature gaps, less friction, gentler mixing. That is why lost work is priced, not mourned.' },
  { kind: 'para', text: 'F3 stacks our registers on one ladder. The real engine, with its modest 0.3 kJ/K book, costs 90 kJ. The direct 600 to 400 K transfer of 1200 kJ books a full 1.0 kJ/K and prices at 300 kJ. The small classroom dump of 2000 J from 500 K to 300 K generates 2.6667 J/K and prices at 800 J — tiny numbers, same identity, same ambient rate.' },
  { kind: 'para', text: 'Notice what the ladder does and does not compare: it prices destruction, it does not rank efficiency. The throttle register coming next books 0.4619 kJ/(kg·K) for every kilogram of air dropped from 500 to 100 kPa, and the reversible compressor alternative will ask 138.6 kJ/kg to preserve that same potential — the census is building toward exactly that trade.' },
  { kind: 'para', text: 'One habit closes the pricing section: state the basis beside every number. The engine prices 90 kJ per event, the direct transfer 300 kJ per event, the classroom dump 800 J per event, and the throttle 138.6 kJ per kilogram of flow — four honest figures, each stamped with its basis, and every one of them produced by the same two-line ritual: book the ledger first, strike the price second. Carried into an exam, that ritual turns a five-mark problem into two clean marks of bookkeeping plus one line of multiplication.' },
)

// ── SECTION 4: The device census ──
therm6DBlocks.push(
  { kind: 'heading', text: 'The device census' },
  { kind: 'para', text: 'The balance and the pricing identity are ready; now put them on the classic benches. A census needs specimens, and thermodynamics supplies three that every exam reuses: heat falling through a finite temperature difference, an adiabatic throttle, and a small demonstration dump. Each specimen gets the same two-line treatment — book the universe ledger, then multiply by $T_0$ — and the S_gen meter of F1 ticks forward on every one of them.' },
  { kind: 'example', title: 'Direct contact: 1200 kJ falls from 600 K to 400 K', steps: [
    'First book the hot body: it loses 1200 kJ at 600 K, so its line reads $-\\frac{1200}{600} = -2$ kJ/K.',
    'Then book the cold body: it gains the same 1200 kJ at 400 K, so its line reads $+\\frac{1200}{400} = +3$ kJ/K.',
    'Next add the books: $-2 + 3 = +1.0$ kJ/K, and with no work and no other traffic, that sum is $S_{gen}$ for the contact alone.',
    'Finally price it at the ambient rate: $W_{lost} = 300 \\times 1.0 = 300$ kJ — a full third of the transferred heat arrives as destroyed work potential.',
  ], answer: '$\\Delta S_{univ} = +1.0$ kJ/K and $W_{lost} = 300$ kJ at $T_0 = 300$ K.' },
  { kind: 'example', title: 'Adiabatic throttle: air drops from 500 kPa to 100 kPa', steps: [
    'First note the traffic: a throttle is adiabatic and takes no shaft work, so both the heat line and the work line of the ledger sit at zero.',
    'Then book the generation directly: for an ideal gas at constant temperature, $S_{gen} = -R \\ln\\frac{P_2}{P_1} = 0.287 \\ln 5 = 0.4619$ kJ/(kg·K).',
    'Next read what it means: the pressure potential of every kilogram is destroyed inside the valve, and not one joule of work is taken out on the way.',
    'Finally price it: at $T_0 = 300$ K each kilogram books $W_{lost} = 300 \\times 0.4619 = 138.6$ kJ — exactly the work the reversible compressor would have demanded to preserve it.',
  ], answer: '$S_{gen} = 0.4619$ kJ/(kg·K) per kilogram, with zero heat and zero work.' },
  { kind: 'example', title: 'Classroom dump: 2000 J falls from 500 K to 300 K', steps: [
    'First book the hot body: it loses 2000 J at 500 K, so its line reads $-\\frac{2000}{500} = -4$ J/K.',
    'Then book the cold body: it gains the same 2000 J at 300 K, so its line reads $+\\frac{2000}{300} = +6.6667$ J/K.',
    'Next add the books: $-4 + 6.6667 = +2.6667$ J/K, the largest per-joule generation of the census because the temperature gap is the widest.',
    'Finally price it at the ambient rate: $W_{lost} = 300 \\times 2.6667 = 800$ J — the very work a reversible engine between the two reservoirs would have delivered.',
  ], answer: '$\\Delta S_{univ} = +2.6667$ J/K and $W_{lost} = 800$ J at $T_0 = 300$ K.' },
  { kind: 'figure', caption: 'The lost work ladder of F3 at T_0 = 300 K: 90 kJ, 300 kJ and 800 J as generation climbs', svg: therm6DFig3() },
  { kind: 'figure', caption: 'The throttle ledger of F4: a 500 → 100 kPa adiabatic drop booking 0.4619 kJ/(kg·K) with no work arrow', svg: therm6DFig4() },
  { kind: 'para', text: 'F3 lays the three prices on one ladder, and the table below compresses the whole census. Read the generation column against the driving column and a pattern appears: the same heat moved across a wider gap generates more entropy, and every extra line is priced at the same ambient rate of 300 kelvin.' },
  { kind: 'para', text: 'Two different bases live side by side in this census, and confusing them is the classic error. The engine and the two transfer benches book totals: their ledgers cover the whole event, 900 kJ here, 1200 kJ there, 2000 J for the classroom dump. The throttle books a specific ledger, per kilogram of air, because a throttle holds no fixed batch — a continuous flow runs through it, and only the per-kilogram figure is honest. The price column respects the basis: 300 kJ and 800 J are totals, while the throttle line is priced per kilogram. Always read which basis a register uses before multiplying anything by the ambient rate.' },
  { kind: 'table', caption: 'The irreversibility census, all prices struck at T_0 = 300 K', head: ['device', 'Q or driving force', 'S_gen', 'W_lost'], rows: [
    ['the real engine, efficiency 0.4', 'QH 900 kJ at 600 K, QL 540 kJ', '0.3 kJ/K', '90 kJ'],
    ['direct 600 to 400 K contact', '1200 kJ transferred', '1.0 kJ/K', '300 kJ'],
    ['adiabatic throttle of air', '500 → 100 kPa per kg', '0.4619 kJ/(kg·K)', '138.6 kJ/kg'],
    ['the 500 to 300 K dump', '2000 J transferred', '2.6667 J/K', '800 J'],
  ] },
  { kind: 'para', text: 'Read the census like an auditor, not a spectator. The driving column tells how much heat or pressure drop produced each book, the generation column tells the entropy written, and the price column converts it at the single ambient rate. No row is meaningless: the engine row shows a modest book bought at the cost of real work delivery, the transfer rows show pure destruction with nothing to show for it, and the throttle row shows destruction of potential that no arrow ever collected. The audit question is always the same — what did the device get for its generation? — and the census answers it row by row.' },
  { kind: 'para', text: 'The dump bench earns the closest look because its gap is the widest of the census. Generation grows with the heat moved and with the temperature span, and the classroom pair pushes the span hard: 2000 J falls across 200 kelvin of separation and books 2.6667 J/K, the densest book in the table. The 600 to 400 K contact moved sixty times the heat but across a narrower relative span, and its per-joule book came out smaller. The lesson generalizes: the worst irreversibilities hide wherever a large driving force is spent on a small task, and that is exactly what a wide gap on a tiny bench looks like.' },
  { kind: 'para', text: 'One more specimen sits in the table without ceremony: the real engine itself, whose row simply repeats the twin-ledger arithmetic of F2. That is the quiet power of the census — one register, one price line, and the same $T_0$ multiplier governing the biggest power plant and the smallest classroom bench alike.' },
)

// ── SECTION 5: The throttle vs the compressor ──
therm6DBlocks.push(
  { kind: 'heading', text: 'The throttle vs the compressor' },
  { kind: 'para', text: 'The honest comparison runs the same pressure span in both directions. The reversible isothermal compressor takes air from 100 kPa up to 500 kPa, asking $w_{in} = R T \\ln 5 = 138.6$ kJ/kg of shaft work and rejecting exactly 138.6 kJ/kg of heat at 300 K with a generation line of zero. The throttle walks the same span downhill for free and books 0.4619 kJ/(kg·K) for the privilege. The compressor is the price of preserving availability; the throttle is the free path to destroying it.' },
  { kind: 'para', text: 'Why can the compressor sit on the reversible edge at all? Because isothermal compression at 300 K can be run through a continuum of equilibrium states: the piston advances by infinitesimal steps, the pressure gradient inside the gas never departs from equilibrium, and every bit of compression heat is rejected through a boundary patch at exactly 300 K, the same temperature the reservoir holds. No step of that path generates anything. The throttle has no such luxury — the pressure drop is a single irreducible event, the flow accelerates and dissipates inside the valve, and the whole potential of the span is spent in one stroke. Reversibility is a property of the path a device is willing to take, not of the hardware alone.' },
  { kind: 'para', text: 'F4 already showed the downhill ledger; F5 now files the whole gallery of suspects. Note the symmetry the two devices expose: work in and generation out are two sides of one account. Every kilojoule the compressor saves from destruction is a kilojoule the throttle would have burned for nothing, and only the chosen direction of the span decides which device you are operating.' },
  { kind: 'para', text: 'The availability framing makes the trade exact. The 138.6 kJ/kg of compressor work is not lost: it is stored as pressure potential in the gas, recoverable later by a turbine or a piston, and the generation book of the storage is zero. The throttle spends the same potential for nothing, booking 0.4619 kJ/(kg·K) that no future valve can unbook. Between those poles lies every real compressor, some of whose work is repaid in potential and some destroyed by its own friction and heat leaks. The engineering choice is therefore a generation question as much as a cost question: what fraction of the span must be preserved, and what will the preserving device itself book?' },
  { kind: 'list', ordered: false, marker: 'roman', items: [
    'heat transfer through a finite difference — the 600 to 400 K contact books +1.0 kJ/K on 1200 kJ',
    'unrestrained expansion — gas floods a vacuum and none of the pressure potential is collected',
    'mixing of unlike substances — gases or liquids blend and will not unmix of their own accord',
    'friction — rubbing turns shaft work straight into low-grade heat at the rubbing surface',
    'electric resistance — current through a wire degrades electric work to heat at one temperature',
    'inelastic deformation — a bend that never springs back has memorized its work as heat',
    'chemical reactions — combustion and corrosion march irreversibly toward their products',
  ] },
  { kind: 'figure', caption: 'The irreversibility census of F5: the seven classic entries as labelled chips', svg: therm6DFig5() },
  { kind: 'para', text: 'The roman list above is more than a museum. Every entry is a design leak with a known address: the finite-difference transfer hides in heat exchangers sized too small, the unrestrained expansion hides in burst discs and safety vents, mixing hides in every open feedwater heater, friction and electric resistance hide in bearings and heaters, inelastic deformation hides in structures that creep, and chemical reactions hide in combustors. A census is only useful if it can be walked like a checklist, and these seven entries have survived a century of design reviews precisely because each names a place an engineer can actually visit and tighten.' },
  { kind: 'terms', items: [
    { term: 'universe ledger', def: 'The summed entropy books of system and surroundings; by the composite argument it equals $S_{gen}$ and can only grow.' },
    { term: 'lost work', def: 'The work potential destroyed by irreversibilities, priced as $W_{lost} = T_0 S_{gen}$ at the ambient temperature $T_0$.' },
    { term: 'ambient temperature', def: 'The environment temperature $T_0$ that sets the exchange rate between generated entropy and destroyed work; here 300 K throughout.' },
    { term: 'throttle', def: 'A flow-restricting valve: adiabatic, shaft-work free, and for an ideal gas a generation of $-R \\ln(P_2/P_1)$ per kilogram.' },
    { term: 'reversible isothermal compression', def: 'The work-preserving twin of the throttle: $R T \\ln 5$ of input at 300 K for the 100 to 500 kPa span, with $S_{gen} = 0$.' },
    { term: 'irreversibility', def: 'Any effect — friction, mixing, a finite temperature gap — that writes a positive line into the universe ledger.' },
    { term: 'census', def: 'A ranked register of devices by their generated entropy, read only against like-for-like driving forces.' },
    { term: 'availability', def: 'The work potential a system or stream carries relative to the ambient; this lesson prices only its destroyed slice, and lesson 6.7 books the whole account.' },
  ] },
)

// ── SECTION 6: Ranking and the exam read ──
therm6DBlocks.push(
  { kind: 'heading', text: 'Ranking and the exam read' },
  { kind: 'para', text: 'Ranking is tempting and treacherous at once. On raw numbers the direct 600 to 400 K transfer books 1.0 kJ/K, the throttle books 0.4619 kJ/(kg·K) per kilogram, and the real engine only 0.3 kJ/K — so the transfer looks more than three times worse. But the honest caveat rides with the ladder of F3: generation scales with the heat moved and with the temperature span, so rankings mean something only like for like — same heat, same span, or normalized per kilogram.' },
  { kind: 'para', text: 'The ranking habit still has real value when handled honestly. Per-kilogram and per-kilojoule normalization lets unlike benches talk: divide each book by its own driving force and the throttle at 0.4619 kJ/(kg·K) for a five-to-one span reads differently than the raw number suggests. What the numbers can never do is excuse the bench: a small $S_{gen}$ on a huge wasteful flow still destroys more total work than a large $S_{gen}$ on a toy register. Rank, then weigh — order the benches by generation density, then multiply back by the scale of the operation before any decision about hardware, budget, or redesign is made.' },
  { kind: 'example', title: 'Rank the pinned registers, caveat included', steps: [
    'First line up the books as generated: the direct transfer at 1.0 kJ/K, the throttle at 0.4619 kJ/(kg·K), the real engine at 0.3 kJ/K.',
    'Then order them: transfer 1.0, then throttle 0.4619, then engine 0.3 — the 1200 kJ dump across 200 kelvin is the worst offender per register.',
    'Next apply the caveat: the transfer moved 1200 kJ while the engine processed 900 kJ, so this is a ranking of bench setups, not of device quality.',
    'Finally say it honestly: rank like with like, quote the driving force beside every $S_{gen}$, and let the priced kilojoules do the talking.',
  ], answer: 'transfer 1.0, then throttle 0.4619, then engine 0.3 kJ/K — valid only like for like.' },
  { kind: 'callout', tone: 'theorem', title: 'The generation floor', text: 'For any process of any system, $S_{gen} \\ge 0$, with equality if and only if every part of the process is reversible. The proof is the composite argument itself: wrap everything in one isolated boundary and the universe ledger can neither shrink nor be exported. The consequences follow immediately — no cycle of any device can return every kelvin it books, two irreversible devices in series book at least as much as either alone plus their interaction, and the reversible bench is the unique optimum against which every efficiency claim is defined.' },
  { kind: 'callout', tone: 'exam', title: 'GATE 2026 ME: availability and irreversibility', text: 'The syllabus prices this topic verbatim, and the one-liner it rewards is $W_{lost} = T_0 S_{gen}$. Compute the universe ledger, multiply by the ambient 300 K, and the result is a clean kilojoule figure — 90 kJ, 300 kJ, 800 J in our three benches. Expect it as a two-mark direct or as the back end of a five-mark cycle problem.' },
  { kind: 'para', text: 'The chapter is not done with this register. Lesson 6.7, Exergy and Irreversibility, will price the full availability account — not just the destroyed slice $T_0 S_{gen}$ but the whole work potential of every stream and reservoir. The census chips of F5 and the ladder of F3 are the training ground: read generation first, price it second, and the exergy book opens without ceremony.' },
  { kind: 'para', text: 'The exam read also rewards spotting the reversible edge in disguise. Any ledger closing at exactly zero is announcing a reversible bench, and any question handing you a zero-generation process is handing you the ceiling against which the real device must be scored. Hold that habit; it is the fastest sanity check in the whole chapter.' },
  { kind: 'para', text: 'Carry one more habit into the exam hall: write the ledger before computing anything else. Two lines — the reservoir books and the generation line — turn most availability problems into arithmetic, and they catch sign errors while the page is still clean. The pinned witnesses of this lesson are the sanity anchors: 0.3 kJ/K for the real twin, 90 kJ and 300 kJ and 800 J for the priced benches, 0.4619 for the throttle, 138.6 for the compressor. If a computed book lands wildly away from its neighbor on the ladder of F3, the error is in the ledger, not in the identity.' },
)

// ── QUIZ: five reads, key [3,0,2,1,4] ──
therm6DBlocks.push(
  { kind: 'quiz', title: 'Check the ledger: five quick reads', items: [
    { q: 'What carries entropy across a system boundary?',
      options: ['work transfer of any kind', 'heat alone, valid in every system', 'the generation term, exported outward', 'heat, and mass flow when the boundary is open', 'nothing crosses a closed boundary'],
      answer: 3,
      explain: 'Entropy crosses with heat booked at the boundary temperature and with mass flow in open systems; work never carries entropy, and generation is created inside, never imported. In this lesson the closed box imports entropy only through its heat patches, each booked at its own temperature.' },
    { q: 'The 6.1 reversible engine between 600 K and 300 K: what does its universe ledger read?',
      options: ['0 (reversible)', '+0.3 kJ/K', '+1.5 kJ/K', '+1.8 kJ/K', '+2.6667 J/K'],
      answer: 0,
      explain: 'The hot book of −1.5 and the cold book of +1.5 cancel exactly, and a reversible engine adds no generation line, so the universe ledger closes at exactly zero. F2 shows both books, and the real twin books +0.3 kJ/K instead.' },
    { q: 'The W_lost identity prices generated entropy at which rate?',
      options: ['the hot reservoir temperature', 'the cold reservoir temperature', 'the ambient temperature T_0', 'the working fluid temperature', 'the cycle mean temperature'],
      answer: 2,
      explain: 'Lost work equals the ambient temperature times the generated entropy, so the price is struck at the 300 K rate here; reservoir temperatures only build the ledger lines. At 300 K the rate reads 300 kelvin-dollars per kelvin of book, and F3 prices on exactly that scale.' },
    { q: 'An adiabatic throttle drops air from 500 kPa to 100 kPa. What is its S_gen read per kilogram?',
      options: ['0 (reversible)', '0.4619 kJ/(kg·K)', '1.0 kJ/K', '2.6667 J/K', '138.6 kJ/kg'],
      answer: 1,
      explain: 'For an ideal gas the throttle books minus R ln of the pressure ratio: 0.287 ln 5 = 0.4619 kJ/(kg·K), with zero heat and zero work at the boundary. The valve is the pure spender: no heat patch, no work arrow, one dense book.' },
    { q: 'Which device preserves the pressure potential between 100 and 500 kPa instead of destroying it?',
      options: ['the adiabatic throttle', 'a second throttle in series', 'direct-contact heat transfer', 'electric resistance heating', 'the reversible isothermal compressor'],
      answer: 4,
      explain: 'The reversible isothermal compressor walks the span uphill asking 138.6 kJ/kg and rejecting the same as heat at 300 K with zero generation; the throttle destroys for free. It is the only device on the register that books zero while moving the full span.' },
  ] },
)

// ── S1: the twin bars (solution figure for E4.1) ──
function therm6DSol1(): string {
  const body =
    therm6DT(340, 28, 'Twin bars: same QH, different rejection', 16, c6D.deep, 'text-anchor="middle" font-weight="bold"') +
    therm6DT(60, 96, 'rejects 540 kJ', 12, c6D.deep, 'font-weight="bold"') +
    `<rect x="200" y="80" width="270" height="26" rx="5" fill="${c6D.orange}"/>` +
    therm6DTW(335, 98, '+0.3 kJ/K', 13, 'text-anchor="middle" font-weight="bold"') +
    therm6DT(60, 156, 'rejects 450 kJ', 12, c6D.deep, 'font-weight="bold"') +
    `<rect x="200" y="140" width="225" height="26" rx="5" fill="${c6D.green}"/>` +
    therm6DTW(312, 158, '0 (reversible)', 13, 'text-anchor="middle" font-weight="bold"') +
    therm6DT(340, 216, 'the wider cold bar is the bigger book: 0.3 kJ/K wider', 12, c6D.tealDeep, 'text-anchor="middle"')
  return therm6DSvg(680, 240, body, 'Twin bars comparing the 540 kilojoule rejection that books plus 0.3 kilojoule per kelvin against the 450 kilojoule rejection that closes at zero')
}

// ── S2: the two-books ladder (solution figure for E4.2) ──
function therm6DSol2(): string {
  const body =
    therm6DT(340, 28, 'Two books, one transfer', 16, c6D.deep, 'text-anchor="middle" font-weight="bold"') +
    therm6DRect(100, 100, 200, 160, c6D.amber) +
    therm6DTW(200, 128, 'work potential', 13, 'text-anchor="middle" font-weight="bold"') +
    therm6DTW(200, 152, '400 kJ', 14, 'text-anchor="middle" font-weight="bold"') +
    therm6DTW(200, 176, 'reversible engine', 11, 'text-anchor="middle"') +
    therm6DTW(200, 192, '600 K to 400 K', 11, 'text-anchor="middle"') +
    therm6DRect(380, 140, 200, 120, c6D.orange) +
    therm6DTW(480, 168, 'T_0-priced destruction', 13, 'text-anchor="middle" font-weight="bold"') +
    therm6DTW(480, 192, '300 kJ', 14, 'text-anchor="middle" font-weight="bold"') +
    therm6DTW(480, 216, 'T_0 300 K × 1.0 kJ/K', 11, 'text-anchor="middle"') +
    therm6DT(340, 278, '1200 × (1 − 400/600) = 400 kJ  vs  300 × 1.0 = 300 kJ — two different books', 12, c6D.deep, 'text-anchor="middle"')
  return therm6DSvg(680, 300, body, 'Two-books ladder for the direct 1200 kilojoule transfer: 400 kilojoules of work potential beside 300 kilojoules of T_0-priced destruction')
}

// ── S3: the 800 J bridge (solution figure for E5.1) ──
function therm6DSol3(): string {
  const body =
    therm6DT(340, 28, 'The 800 J bridge', 16, c6D.deep, 'text-anchor="middle" font-weight="bold"') +
    therm6DRect(100, 110, 190, 120, c6D.green) +
    therm6DTW(195, 138, 'reversible engine', 13, 'text-anchor="middle" font-weight="bold"') +
    therm6DTW(195, 160, '500 K to 300 K', 11, 'text-anchor="middle"') +
    therm6DTW(195, 186, 'W = 800 J', 14, 'text-anchor="middle" font-weight="bold"') +
    therm6DRect(390, 110, 190, 120, c6D.orange) +
    therm6DTW(485, 138, 'direct 500 to 300 dump', 13, 'text-anchor="middle" font-weight="bold"') +
    therm6DTW(485, 160, '2000 J moved', 11, 'text-anchor="middle"') +
    therm6DTW(485, 186, 'W_lost = 800 J', 14, 'text-anchor="middle" font-weight="bold"') +
    `<line x1="290" y1="170" x2="390" y2="170" stroke="${c6D.tealDeep}" stroke-width="3"/>` +
    therm6DT(340, 158, 'the same 800 J', 11, c6D.tealDeep, 'text-anchor="middle" font-weight="bold"') +
    therm6DT(340, 268, 'QH 2000 J at 500 K, reject 1200 J at 300 K — the dump priced what the engine would have made', 12, c6D.deep, 'text-anchor="middle"')
  return therm6DSvg(680, 290, body, 'The 800 joule bridge: a reversible engine between 500 and 300 kelvin delivers exactly the work the direct dump destroys')
}

// ── EXERCISES: fifteen questions, census L1×2 L2×3 L3×3 L4×3 L5×2 L6×2 ──
therm6DBlocks.push(
  { kind: 'exercises', title: 'The census drill: fifteen questions', sets: [
    { level: 'L1', questions: [
      { q: 'State the sign floor of entropy generation and say why no device can beat it.',
        solution: [
          'First recall the balance: the generation line enters with a plus sign and has no exit route of its own.',
          'Then apply the second law: $S_{gen} \\ge 0$ on every admissible path, with equality only on the reversible edge.',
          'Finally answer: negative generation would reverse the second law itself, so the floor is zero and nothing sits below it.',
          'And so the floor holds in every ledger of this lesson: the S_gen meter in F1 rests at zero, never below it.',
        ], answer: 'S_gen can never be negative; the floor is zero, reached only on the reversible edge' },
      { q: 'Does a work transfer carry any entropy across a boundary?',
        solution: [
          'First recall what crosses a boundary: heat booked at $T_k$ and, if the boundary is open, mass flow.',
          'Then check work: work is an energy transfer with no entropy attached, however large.',
          'Finally answer: only heat and mass carry entropy; work carries none.',
        ], answer: 'no (only heat and mass carry entropy)' },
    ] },
    { level: 'L2', questions: [
      { q: 'exam-style: compute the universe ledger when 1200 kJ passes by direct contact from a 600 K body to a 400 K body.',
        solution: [
          'First book the hot body: $-\\frac{1200}{600} = -2$ kJ/K.',
          'Then book the cold body: $+\\frac{1200}{400} = +3$ kJ/K.',
          'Finally add the books: $-2 + 3 = +1.0$ kJ/K, all of it generation since no work and no other traffic exists.',
          'Finally price it: 300 K times the book gives $W_{lost} = 300$ kJ, the second witness of the ladder.',
        ], answer: '$\\Delta S_{univ} = +1.0$ kJ/K' },
      { q: 'Two thousand joules pass directly from a 500 K body to a 300 K body. Book the universe ledger.',
        solution: [
          'First book the hot body: $-\\frac{2000}{500} = -4$ J/K.',
          'Then book the cold body: $+\\frac{2000}{300} = +6.6667$ J/K.',
          'Finally add the books: $-4 + 6.6667 = +2.6667$ J/K.',
          'Finally note the density: 2.6667 J/K on only 2000 J is the densest book of the census.',
        ], answer: '$\\Delta S_{univ} = +2.6667$ J/K' },
      { q: 'Air is throttled adiabatically from 500 kPa to 100 kPa as an ideal gas at constant temperature. Book S_gen per kilogram.',
        solution: [
          'First note the traffic: adiabatic and shaft-work free, so the ledger holds generation alone.',
          'Then book it: $S_{gen} = -R \\ln\\frac{P_2}{P_1} = 0.287 \\ln 5 = 0.4619$ kJ/(kg·K).',
          'Finally read the meaning: the whole pressure potential dies inside the valve.',
          'Finally compare with the compressor register: preserving the same span would have asked 138.6 kJ/kg instead.',
        ], answer: '$S_{gen} = 0.4619$ kJ/(kg·K)' },
    ] },
    { level: 'L3', questions: [
      { q: 'The real twin of the 6.1 engine takes 900 kJ at 600 K and rejects 540 kJ at 300 K. Book its generation.',
        solution: [
          'First book the hot side: $-\\frac{900}{600} = -1.5$ kJ/K.',
          'Then book the cold side with the real rejection: $+\\frac{540}{300} = +1.8$ kJ/K.',
          'Finally add the books: $-1.5 + 1.8 = +0.3$ kJ/K of engine generation.',
          'Finally see where it lives: the reservoirs book pure traffic, so the whole line is engine interior.',
        ], answer: '$S_{gen} = +0.3$ kJ/K' },
      { q: 'exam-style: price the previous engine at an ambient of 300 K, and cross-check the figure against the reversible twin.',
        solution: [
          'First take the book: $S_{gen} = 0.3$ kJ/K.',
          'Then price it: $W_{lost} = 300 \\times 0.3 = 90$ kJ.',
          'Finally verify against the twins: the reversible twin made 450 kJ, the real engine 360 kJ, and $450 - 360 = 90$ kJ.',
        ], answer: '$W_{lost} = 90$ kJ, matching the 450 minus 360 kJ gap' },
      { q: 'Book the universe ledger of the reversible twin itself, rejecting 450 kJ at 300 K.',
        solution: [
          'First book the hot reservoir: $-1.5$ kJ/K.',
          'Then book the cold reservoir: the reversible twin rejects 450 kJ, booking $+\\frac{450}{300} = +1.5$ kJ/K.',
          'Finally add the books: zero generation and zero universe change.',
        ], answer: '0 (reversible)' },
    ] },
    { level: 'L4', questions: [
      { q: 'The real engine rejects 540 kJ where its reversible twin rejects 450 kJ at the same QH. Compare the two books.',
        solution: [
          'First compute the real book: $-1.5 + 1.8 = +0.3$ kJ/K.',
          'Then compute the twin book: $-1.5 + 1.5 = 0$.',
          'Finally compare: the 540-rejection book is bigger by exactly 0.3 kJ/K, and S1 shows the two bars side by side.',
        ], answer: 'the real one is bigger by exactly 0.3 kJ/K',
        figures: [{ caption: 'S1: the twin bars of the 540 and 450 rejection ledgers', svg: therm6DSol1() }] },
      { q: 'A reversible engine working between 600 K and 400 K on 1200 kJ would have made real work; the direct contact transfer of the same 1200 kJ makes none. Reconcile the two books.',
        solution: [
          'First book the destruction price: the direct transfer generates 1.0 kJ/K, so $W_{lost} = 300 \\times 1.0 = 300$ kJ.',
          'Then book the work potential: a reversible engine between 600 K and 400 K makes $W = 1200\\left(1 - \\frac{400}{600}\\right) = 400$ kJ.',
          'Next observe the two books differ: 400 kJ of potential against 300 kJ of priced destruction.',
          'Finally reconcile in words: the 400 kJ is the work the reservoir pair could have yielded anywhere; the 300 kJ is only the slice priced at the 300 K ambient — S2 shows both books on one ladder.',
        ], answer: 'work potential 400 kJ; T_0-priced lost work 300 kJ at $T_0 = 300$ K — two different books on one event',
        figures: [{ caption: 'S2: the two-books ladder — 400 kJ of work potential against 300 kJ of T_0-priced destruction', svg: therm6DSol2() }] },
      { q: 'exam-style: an adiabatic steam turbine flows 2 kg/s and generates 0.05 kJ/(kg·K) per kilogram. Find the generation and lost-work rates at T_0 = 300 K.',
        solution: [
          'First scale the specific generation: 2 kg/s at 0.05 kJ/(kg·K) gives $\\dot{S}_{gen} = 0.1$ kW/K.',
          'Then price the rate at ambient: $\\dot{W}_{lost} = 300 \\times 0.1 = 30$ kW.',
          'Finally read the units: kW/K times K gives kW, a rate of destroyed work, not an energy.',
          'Finally scale the habit: rates price flows exactly the way totals price batches.',
        ], answer: 'S_gen rate 0.1 kW/K; W_lost rate 30 kW' },
    ] },
    { level: 'L5', questions: [
      { q: 'exam-style: a reversible engine runs between 500 K and 300 K with QH = 2000 J. Show that its output equals the direct dump lost work.',
        solution: [
          'First compute the reversible output: $W = 2000\\left(1 - \\frac{300}{500}\\right) = 800$ J.',
          'Then compute the dump price: 2.6667 J/K at 300 K gives $W_{lost} = 800$ J.',
          'Finally close the bridge: the same register read two ways, and S3 draws it as one span.',
        ], answer: '800 J, exactly the direct dump lost work',
        figures: [{ caption: 'S3: the 800 J bridge from the reversible engine to the direct dump', svg: therm6DSol3() }] },
      { q: 'exam-style: build the full register of the reversible isothermal compressor raising air from 100 kPa to 500 kPa at 300 K.',
        solution: [
          'First compute the work: $w_{in} = R T \\ln 5 = 0.287 \\times 300 \\times 1.6094 = 138.6$ kJ/kg.',
          'Then balance the isothermal book: internal energy unchanged, so 138.6 kJ/kg of heat is rejected at 300 K.',
          'Finally check the generation: every step is reversible isothermal, so $S_{gen} = 0$.',
          'Finally set the throttled twin beside it: same span, zero book here, 0.4619 kJ/(kg·K) there.',
        ], answer: 'w_in 138.6 kJ/kg, heat 138.6 kJ/kg rejected at 300 K, S_gen 0' },
    ] },
    { level: 'L6', questions: [
      { q: 'exam-style: derive the direct-transfer pricing identity for heat Q falling from T_H to T_L with the ambient at T_0.',
        solution: [
          'First book the transfer: $S_{gen} = \\frac{Q}{T_L} - \\frac{Q}{T_H}$, the cold gain minus the hot loss.',
          'Then factor the books: $S_{gen} = Q\\left(\\frac{1}{T_L} - \\frac{1}{T_H}\\right)$, positive because $T_L$ is the smaller temperature.',
          'Finally price it at ambient: $W_{lost} = T_0 Q\\left(\\frac{1}{T_L} - \\frac{1}{T_H}\\right)$, the required identity.',
        ], answer: '$W_{lost} = T_0 Q\\left(\\frac{1}{T_L} - \\frac{1}{T_H}\\right)$' },
      { q: 'Rank the three pinned registers of this lesson and state the caveat that keeps the ranking honest.',
        solution: [
          'First line up the books: the transfer at 1.0 kJ/K, the throttle at 0.4619 kJ/(kg·K), the engine at 0.3 kJ/K.',
          'Then rank: transfer 1.0, then throttle 0.4619, then engine 0.3.',
          'Finally state the caveat: the registers moved different heat across different spans, so the ranking holds only like for like — same bench, same driving force.',
        ], answer: 'transfer 1.0, then throttle 0.4619, then engine 0.3 kJ/K — like for like only' },
    ] },
  ] },
)

// ── FORMULA cards: four, always LAST ──
therm6DBlocks.push(
  { kind: 'formula', name: 'the closed-system entropy balance', latex: 'S_2 - S_1 = \\sum \\frac{Q_k}{T_k} + S_{gen}', note: 'the register every process must close; the generation line obeys $S_{gen} \\ge 0$, zero only on the reversible edge. It is the first line written on every bench of this lesson.' },
  { kind: 'formula', name: 'the universe ledger', latex: '\\Delta S_{univ} = S_{gen}', note: 'the composite read: add system and surroundings, watch the heat books cancel pairwise, and only the generated line stands. It is why the second law speaks of the universe.' },
  { kind: 'formula', name: 'lost work priced', latex: 'W_{lost} = T_0 S_{gen}', note: 'the exam one-liner; the 90 kJ and 300 kJ witnesses of this lesson were both struck at $T_0 = 300$ K. It is the one-liner the exam rewards.' },
  { kind: 'formula', name: 'the throttle ledger', latex: 'S_{gen,throttle} = -R \\ln\\left(\\frac{P_2}{P_1}\\right)', note: '0.4619 kJ/(kg·K) for air dropped from 500 to 100 kPa; no heat, no work, pure destruction. It is the per-kilogram honesty of a flow device.' },
)

// SEAT-D-6D tail anchor: append staged content below
