import type { Lesson } from '../../../src/data/library/types'
// Seat 1.R · 'Unit 1 Completion Review' · helper family R (fpR / fpR2 / fphysR / pr*)
// — names disjoint from every sibling seat's helpers, per the chapter contract.

const fpR = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fpR2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphysR = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const prTxt = (x: number, y: number, s: string, size = 13, color = fpR.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fpR2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const prLine = (x1: number, y1: number, x2: number, y2: number, color = fpR.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const prBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const prCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const prArrow = (x1: number, y1: number, x2: number, y2: number, color = fpR.ink, w = 1.8): string =>
  prLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`
const prDot = (cx: number, cy: number, fill = fpR.orange): string => prCircle(cx, cy, 4.5, fill)

/* Figure A geometry: five stations along one reading line. */
const fpRmapX = (i: number): number => [96, 240, 384, 528, 672][i]
const fpRmapY = 150

/* Figure B geometry: ten witness rows on one strip. */
const fpRrowY = (i: number): number => 76 + i * 34

/* Figure C geometry: three doors on one strip. */
const fpRdoorX = (i: number): number => [40, 280, 520][i]

/* Figure B data: the witness table rows (witness · pinned value · owner). */
const fpRwitnessRows: Array<[string, string, string]> = [
  ['ΔU = q + w', '701 − 394 → +307 J', '1.1 · ledger'],
  ['the three expansion works', '0 / −810.6 / −3988 J', '1.1 · ledger'],
  ['ΔfH(C₆H₆,l)', '+48.51 kJ mol⁻¹', '1.2 · craft'],
  ['ΔfH(CH₄,g)', '−74.8 kJ mol⁻¹', '1.2 · craft'],
  ['bond estimate, steam', '−241 vs −241.8 kJ mol⁻¹', '1.2 · craft'],
  ['phase entropies, water', '22.1 / 109.9 J K⁻¹ mol⁻¹', '1.3 · direction'],
  ['ΔS, CH₄ combustion', '−242.8 J K⁻¹ mol⁻¹', '1.3 · direction'],
  ['limestone ΔH / ΔS / ΔG(298)', '+178.3 / +160.6 / +130.4', '1.4 · engine'],
  ['flip temperature · ozone ΔG°', '1110 K · +163 kJ mol⁻¹', '1.4 · engine'],
  ['q(Al) · freezing path', '1067 J · −7151 J', '1.5 · register'],
]

/* Figure B body builder (no $ anywhere; Unicode superscripts only). */
const fpRwitnessSvg = (): string =>
  fphysR(760, 470, 'Witness table figure: ten rows of flagship pinned values with signs and units, one row per register from the ledger through the register', [
    prTxt(380, 26, 'the witness table: the flagship numbers, one row per register', 14, fpR.tealInk),
    prBox(24, 44, 712, 32, fpR.panel, fpR.sep, 6),
    prTxt(36, 64, 'the witness', 12.5, fpR.ink, 'start', '700'),
    prTxt(300, 64, 'the pinned value', 12.5, fpR.ink, 'start', '700'),
    prTxt(566, 64, 'owns', 12.5, fpR.ink, 'start', '700'),
    ...fpRwitnessRows.map((r, i) => [
      prBox(24, fpRrowY(i), 712, 34, i % 2 === 0 ? fpR.white : fpR.paper, fpR.sep, 0),
      prTxt(36, fpRrowY(i) + 22, r[0], 12.5, fpR.ink, 'start'),
      prTxt(300, fpRrowY(i) + 22, r[1], 12.5, fpR.ink, 'start', '700'),
      prTxt(566, fpRrowY(i) + 22, r[2], 12, fpR.teal, 'start'),
    ]).flat(),
    prTxt(380, 446, 'every value is the green pin register’s own — cover the middle column and call each number cold', 12.5, fpR.ink),
  ])

/* Figure C body builder (no $ anywhere; Unicode only). */
const fpRdoorsSvg = (): string =>
  fphysR(760, 310, 'Doorstep doors strip: three doors out of the unit — the Q register at chemical equilibrium, the speed book at chemical kinetics, and the graduate fold of partial molar quantities and activity', [
    prTxt(380, 26, 'the doorstep: three doors out of unit 1, each honest about what it owns', 14, fpR.tealInk),
    prBox(fpRdoorX(0), 56, 200, 184, fpR.paper, fpR.teal, 10),
    prTxt(fpRdoorX(0) + 100, 78, 'the Q register', 13.5, fpR.teal, 'middle', '700'),
    prTxt(fpRdoorX(0) + 100, 104, 'equilibrium owns this door', 12.5, fpR.ink),
    prTxt(fpRdoorX(0) + 100, 126, 'ΔG = ΔG° + RT ln Q', 12.5, fpR.ink),
    prTxt(fpRdoorX(0) + 100, 152, 'witness: K = 2.4 × 10²', 12.5, fpR.mid),
    prTxt(fpRdoorX(0) + 100, 174, 'from ΔG° = −13.6 kJ mol⁻¹', 12.5, fpR.mid),
    prTxt(fpRdoorX(0) + 100, 208, 'every ΔG verdict becomes', 12, fpR.red),
    prTxt(fpRdoorX(0) + 100, 226, 'a position statement', 12, fpR.red),
    prBox(fpRdoorX(1), 56, 200, 184, fpR.paper, fpR.amber, 10),
    prTxt(fpRdoorX(1) + 100, 78, 'the speed book', 13.5, fpR.amber, 'middle', '700'),
    prTxt(fpRdoorX(1) + 100, 104, 'chemical kinetics owns it', 12.5, fpR.ink),
    prTxt(fpRdoorX(1) + 100, 126, 'ΔG signs, never times', 12.5, fpR.ink),
    prTxt(fpRdoorX(1) + 100, 152, 'witness: rust ΔG −1484.3', 12.5, fpR.mid),
    prTxt(fpRdoorX(1) + 100, 174, 'kJ mol⁻¹, yet years pass', 12.5, fpR.mid),
    prTxt(fpRdoorX(1) + 100, 208, 'never answer “how fast”', 12, fpR.red),
    prTxt(fpRdoorX(1) + 100, 226, 'with a Gibbs number', 12, fpR.red),
    prBox(fpRdoorX(2), 56, 200, 184, fpR.paper, fpR.orange, 10),
    prTxt(fpRdoorX(2) + 100, 78, 'the graduate fold', 13.5, fpR.orange, 'middle', '700'),
    prTxt(fpRdoorX(2) + 100, 104, 'ch.2 reopens the books', 12.5, fpR.ink),
    prTxt(fpRdoorX(2) + 100, 126, 'partial molar quantities', 12.5, fpR.ink),
    prTxt(fpRdoorX(2) + 100, 152, 'activity: honest mixtures', 12.5, fpR.mid),
    prTxt(fpRdoorX(2) + 100, 174, 'real solutions, real ΔG', 12.5, fpR.mid),
    prTxt(fpRdoorX(2) + 100, 208, 'the first pass was the', 12, fpR.red),
    prTxt(fpRdoorX(2) + 100, 226, 'price of the deeper one', 12, fpR.red),
    prTxt(380, 282, 'each door keeps what unit 1 built — the books stay open beyond it', 12.5, fpR.ink),
  ])

/* Figure A body builder (no $ anywhere; Unicode only). */
const fpRmapSvg = (): string =>
  fphysR(760, 340, 'Chapter concept map: five stations on one reading line — the ledger, the craft, the direction lesson, the engine and the register — each labelled with its lesson number and flagship witness values', [
    prTxt(380, 26, 'the chapter map: five stations, one arc — the review re-runs every register', 14, fpR.tealInk),
    prArrow(120, fpRmapY, 216, fpRmapY, fpR.mid, 2.2),
    prArrow(264, fpRmapY, 360, fpRmapY, fpR.mid, 2.2),
    prArrow(408, fpRmapY, 504, fpRmapY, fpR.mid, 2.2),
    prArrow(552, fpRmapY, 648, fpRmapY, fpR.mid, 2.2),
    prCircle(fpRmapX(0), fpRmapY, 24, fpR.panel, fpR.orange, 2.2),
    prTxt(fpRmapX(0), fpRmapY + 6, '1', 15, fpR.ink, 'middle', '700'),
    prTxt(fpRmapX(0), fpRmapY + 46, '1.1 · the ledger', 12.5, fpR.ink),
    prTxt(fpRmapX(0), fpRmapY + 64, '307 J · −810.6 · −3988 J', 12, fpR.mid),
    prCircle(fpRmapX(1), fpRmapY, 24, fpR.panel, fpR.teal, 2.2),
    prTxt(fpRmapX(1), fpRmapY + 6, '2', 15, fpR.ink, 'middle', '700'),
    prTxt(fpRmapX(1), fpRmapY - 40, '1.2 · the craft', 12.5, fpR.ink),
    prTxt(fpRmapX(1), fpRmapY - 58, '+48.51 and −74.8', 12, fpR.mid),
    prCircle(fpRmapX(2), fpRmapY, 24, fpR.panel, fpR.green, 2.2),
    prTxt(fpRmapX(2), fpRmapY + 6, '3', 15, fpR.ink, 'middle', '700'),
    prTxt(fpRmapX(2), fpRmapY + 46, '1.3 · the direction', 12.5, fpR.ink),
    prTxt(fpRmapX(2), fpRmapY + 64, '−242.8 and +13.4', 12, fpR.mid),
    prCircle(fpRmapX(3), fpRmapY, 24, fpR.panel, fpR.amber, 2.2),
    prTxt(fpRmapX(3), fpRmapY + 6, '4', 15, fpR.ink, 'middle', '700'),
    prTxt(fpRmapX(3), fpRmapY - 40, '1.4 · the engine', 12.5, fpR.ink),
    prTxt(fpRmapX(3), fpRmapY - 58, 'the 1110 K flip', 12, fpR.mid),
    prCircle(fpRmapX(4), fpRmapY, 24, fpR.panel, fpR.red, 2.2),
    prTxt(fpRmapX(4), fpRmapY + 6, '5', 15, fpR.ink, 'middle', '700'),
    prTxt(fpRmapX(4), fpRmapY + 46, '1.5 · the register', 12.5, fpR.ink),
    prTxt(fpRmapX(4), fpRmapY + 64, '1067 J · −7.15 kJ', 12, fpR.mid),
    prTxt(380, 320, 'read left to right: book the energy, price the routes, find the arrow, merge the verdicts, log the heat', 12.5, fpR.ink),
  ])

/* Solution figure S1: the synthesis-monster ladder (L5, limestone mini-cycle). */
const fpRladderSvg = (): string =>
  fphysR(760, 250, 'Synthesis ladder for limestone: four pinned steps from formation enthalpy plus entropy to Gibbs energy at 298 K and the flip temperature near 1110 K', [
    prTxt(380, 24, 'the synthesis ladder: four pinned steps, one verdict', 13.5, fpR.tealInk),
    prArrow(190, 88, 218, 88, fpR.mid, 2),
    prArrow(378, 88, 406, 88, fpR.mid, 2),
    prArrow(566, 88, 594, 88, fpR.mid, 2),
    prBox(30, 48, 160, 80, fpR.panel, fpR.amber, 8),
    prTxt(110, 70, 'ΔH from ΔfH sums', 12.5, fpR.ink),
    prTxt(110, 94, '+178.3 kJ mol⁻¹', 13, fpR.ink, 'middle', '700'),
    prTxt(110, 114, 'CaO + CO₂ − CaCO₃', 12, fpR.mid),
    prBox(218, 48, 160, 80, fpR.panel, fpR.teal, 8),
    prTxt(298, 70, 'ΔS from the S° table', 12.5, fpR.ink),
    prTxt(298, 94, '+160.6 J K⁻¹ mol⁻¹', 13, fpR.ink, 'middle', '700'),
    prTxt(298, 114, '39.8 + 213.7 − 92.9', 12, fpR.mid),
    prBox(406, 48, 160, 80, fpR.panel, fpR.green, 8),
    prTxt(486, 70, 'ΔG at 298 K', 12.5, fpR.ink),
    prTxt(486, 94, '+130.4 kJ mol⁻¹', 13, fpR.ink, 'middle', '700'),
    prTxt(486, 114, '178.3 − 47.9', 12, fpR.mid),
    prBox(594, 48, 160, 80, fpR.panel, fpR.red, 8),
    prTxt(674, 70, 'the flip: ΔG = 0', 12.5, fpR.ink),
    prTxt(674, 94, 'T ≈ 1110 K', 13, fpR.ink, 'middle', '700'),
    prTxt(674, 114, '178300 / 160.6', 12, fpR.mid),
    prTxt(380, 160, 'signs travel with the numbers: +ΔS keeps paying as T climbs — the verdict flips at 1110 K', 12.5, fpR.ink),
    prTxt(380, 190, 'at 298 K ΔG = +130.4 kJ mol⁻¹ — the kiln must wait for the flip', 12.5, fpR.orange, 'middle', '700'),
  ])

/* Solution figure S2: the law-table strip (L5 tool census). */
const fpRlawstripSvg = (): string =>
  fphysR(760, 260, 'Law table strip: five laws with formulas and honest caveats — first law, Hess, second law, Gibbs, and the heat-capacity gap', [
    prTxt(380, 24, 'the law-table strip: five laws, five honest edges', 13.5, fpR.tealInk),
    ...[
      ['first law', 'ΔU = q + w', 'q and w are path functions'],
      ['Hess', 'ΔH adds over routes', 'same standard states only'],
      ['second law', 'ΔS(total) > 0', 'system drop can still run'],
      ['Gibbs', 'ΔG = ΔH − TΔS', 'a verdict holds at its T'],
      ['Cp − Cv = R', 'the gap = 8.314 J K⁻¹ mol⁻¹', 'ideal gases only'],
    ].map((r, i) => [
      prBox(24, 44 + i * 36, 712, 36, i % 2 === 0 ? fpR.white : fpR.paper, fpR.sep, 0),
      prTxt(36, 44 + i * 36 + 23, r[0], 12.5, fpR.ink, 'start', '700'),
      prTxt(180, 44 + i * 36 + 23, r[1], 12.5, fpR.ink, 'start'),
      prTxt(470, 44 + i * 36 + 23, r[2], 12.5, fpR.mid, 'start'),
    ]).flat(),
    prTxt(380, 244, 'match the exam question to its row — then quote the witness, never a slogan', 12.5, fpR.ink),
  ])

export const lessonFphys1R: Lesson = {
  id: 'pchem-unit-1-review',
  number: '1.R',
  title: 'Unit 1 Completion Review',
  concepts: ['the five-station arc', 'state functions versus path functions', 'Hess additivity re-run', 'entropy as direction', 'the Gibbs flip temperature', 'calorimetry receipts', 'the craft census', 'honest hand-offs'],
  objectives: [
    'Re-run the chapter\u2019s flagship witnesses cold: $\\\Delta U = 701 - 394 = +307$ J, the three expansion works (0 / \u2212810.6 / \u22123988 J), $\\\Delta_f H$(C\u2086H\u2086,l) = +48.51 kJ mol\u207b\u00b9 endothermic, $\\\Delta_f H$(CH\u2084) = \u221274.8, the bond estimate \u2212241 against \u2212241.8, and the freezing path \u22127151 J',
    'Read the law table as a tool bench: for each law (first law, Hess, second law, Gibbs, Cp \u2212 Cv = R) state its formula, what it computes, and the honest caveat that trims it',
    'Re-run the Gibbs mini-cycle on pinned limestone numbers: \u0394H +178.3, \u0394S +160.6, \u0394G(298) +130.4, flip 1110 K \u2014 and cross-check through the \u0394fG table at +131.4',
    'Match exam question shapes to tools in the craft census \u2014 state function, route, direction, spontaneity, heat size \u2014 each with its pinned witness and its caveat',
    'Name the honest hand-offs: equilibrium owns the Q register, kinetics owns speed, and the advanced fold reopens the books at the graduate register',
  ],
  prerequisites: ['pchem-enthalpy-ledger', 'pchem-hesss-craft', 'pchem-entropys-direction', 'pchem-the-gibbs-engine', 'pchem-thermochemistry-ledger'],
  sources: ['ncert-class11-chem-thermo', 'atkins-physical-chemistry'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* Section 1 · the chapter map                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Chapter Map: Five Stations, One Arc' },
    { kind: 'para', text: 'Unit 1 asked one question in five moves: where does the energy go, and which way does the change run? The ledger (1.1) opened the books — $\\\Delta U = q + w$, $H = U + pV$, state functions separated from path functions — and its opening witness still stands: a system absorbs 701 J, pays out 394 J of work, and ΔU closes at $701 - 394 = +307$ J whichever route connects the same two states. The craft (1.2) made enthalpy movable, adding reactions like signed quantities until benzene’s formation closed at +48.51 kJ mol⁻¹ from combustion data alone. The direction lesson (1.3) mounted the arrow — entropy — and priced it: +13.4 J K⁻¹ for a reversible expansion, −242.8 J K⁻¹ mol⁻¹ for methane’s burning. The engine (1.4) merged both books into one verdict, ΔG = ΔH − TΔS, and found limestone’s flip at 1110 K. The register (1.5) logged the heat — 1067 J into an aluminium block, −7.15 kJ down a freezing path. This review walks the arc again, station by station.' },
    { kind: 'para', text: 'The method is the same at every station, and it is the method the examiner rewards: re-run, never re-state. A slogan (“enthalpy is a state function”) proves nothing on its own; the same slogan with its witness — ΔU closes at +307 J by any of the three expansion routes, whose works run 0, −810.6 and −3988 J — proves the machinery works in your hands. So each station below re-runs the flagship witnesses with their pinned numbers, no new arithmetic, because the pin register is already green. And each law is quoted with its honest edge, the caveat that keeps the tool from lying when it is pushed past its design. Read the map above, then the table: the chapter’s five laws with their one-line statements and their one-line trims — the whole review in ninety words.' },
    { kind: 'table', head: ['The law', 'Its one-line statement', 'Its honest edge'], rows: [
      ['first law — ΔU = q + w', 'energy is booked: heat and work in, ΔU the balance', 'q and w are path functions; only ΔU is a state property'],
      ['Hess’s law', 'ΔH adds over independent routes; the route forgets itself', 'every route must open and close on the same standard states'],
      ['second law', 'ΔS(total) = ΔS(sys) + ΔS(surr) > 0 for anything that runs', 'a negative ΔS(sys) can still run — the surroundings carry it'],
      ['Gibbs energy', 'ΔG = ΔH − TΔS: negative runs, zero is the flip', 'a verdict holds only at the temperature you quoted it'],
      ['Cp − Cv = R', 'the two heat capacities of an ideal gas differ by exactly R', 'ideal gases only — real gases keep a small correction'],
    ] },
    { kind: 'callout', tone: 'insight', title: 'How to run this review', text: 'Cover each re-run and attempt it cold, then check against the pinned value. The witnesses are the same arithmetic the lessons used, so if your run lands elsewhere the error is in your run, not in the register. Signs carry the marks everywhere: work out is negative, heat in is positive, entropy products-minus-reactants, ΔG = ΔH − TΔS with T in kelvin. Finish at the craft census and the doorstep — they are the compression the exam actually asks for, and the doors the next chapters walk through.' },
    { kind: 'figure', caption: 'The chapter map: five stations on one reading line — the ledger books the energy (307 J, three expansion works), the craft moves enthalpy across routes (+48.51), the direction lesson mounts the arrow (−242.8 against +13.4), the engine merges the books (the 1110 K flip), and the register logs the heat (1067 J, −7.15 kJ).', svg: fpRmapSvg() },

    /* -------------------------------------------------------------- */
    /* Section 2 · every witness re-run                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Every Witness, Re-run Cold' },
    { kind: 'para', text: 'A witness, for this chapter’s purposes, is a number you can rebuild from rawer numbers — heat and work from the first law, an enthalpy from formation sums, a direction from an entropy census, a verdict from the Gibbs engine, a heat receipt from calorimetry. The pin register has already checked every rebuild; a review’s job is to make the rebuilds runnable from memory. Two rules govern the re-runs below. First, no new arithmetic: every value is the chapter’s own, quoted with its sign and its conditions. Second, the conditions are part of the answer — a ΔG without its temperature, a ΔS without its standard states, a work term without its opposing pressure are all half-answers, and half-answers are how marks leak.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-1R-tea.webp', alt: 'A stoneware cup of tea on a sunlit windowsill, steam curling upward as the tea cools toward the morning-cool room — heat flowing downhill with a receipt worth logging', caption: 'The chapter in one kitchen image: heat flows downhill from tea to room, $q = mc\\\Delta T$ logs the receipt, and entropy signs the direction — the cup cools because ΔS(total) > 0, never the reverse.' },
    { kind: 'para', text: 'The photograph above is the whole chapter in one kitchen scene. The tea is hotter than the room, so heat flows one way — downhill — and never back on its own; that is the second law wearing a morning robe. The size of the flow is a register question: $q = mc\\\Delta T$, the 1.5 receipt, priced in joules per kelvin of cool-down. The direction is a 1.3 question: the tea loses entropy as it cools, but the room gains more, so ΔS(total) > 0 and the cooling runs. The engine would attach a Gibbs number to the verdict; the ledger books the energy leaving the cup as heat, q — not work, because nothing moves. Five lessons, one cooling cup.' },
    { kind: 'para', text: 'Witness one, the ledger’s opening entry: a system absorbs 701 J of heat and does 394 J of work on its surroundings. The first law books it in one line — $\\\Delta U = q + w = 701 - 394 = +307$ J — and the sign discipline is the whole exam: heat IN is positive, work BY the system is negative. ΔU is a state function, so by any route between the same states the balance reads +307 J; q and w are path functions and change with the route, which is exactly what the expansion registers show next.' },
    { kind: 'para', text: 'Witness two, the three expansion registers — one mole of ideal gas, one volume change (2 L to 10 L), three routes. Free expansion into vacuum: the external pressure is zero, so w = 0, and for the ideal gas at constant temperature q = 0 too — nothing opposes, nothing bills. Constant external pressure at 1 atm: w = −pΔV = −8 L·atm, and $8 \\\times 101.325 = 810.6$, so w = −810.6 J. Reversible isothermal at 298 K: $w = -2.303\\\,nRT\\\log(V_f/V_i)$ = −39.37 L·atm = −3988 J ≈ −3.99 kJ — the reversible path does the most work, and its heat receipt prices the entropy: $\\\Delta S = q_{rev}/T = +13.4$ J K⁻¹.' },
    { kind: 'para', text: 'Witness three converts between the two books. Water vapourising at 373 K: ΔH = 41.00 kJ mol⁻¹ and Δng = −1, so $\\\Delta U = \\\Delta H - \\\Delta n_g RT$ gives $41.00 - 3.096 = 37.904$ kJ mol⁻¹ (NCERT’s R = 8.3; 8.314 lands a hair lower at 37.899). The swimmer at 298 K: ΔvapH° = 44.01 kJ mol⁻¹, one mole evaporating off the skin, Δng = −1 again — ΔU = $44.01 - 2.478 = 41.53$ kJ mol⁻¹. The gas-mole census Δng is the entire difference between the books; when it is zero — graphite’s burning, one gas mole in and one out — ΔH and ΔU coincide.' },
    { kind: 'para', text: 'Witness four is the craft’s flagship cycle, and the sign deserves a full stop. Benzene burns with ΔcH(C₆H₆,l) = −3267.0 kJ mol⁻¹. Its combustion products assemble from the elements for 6 × (−393.5) + 3 × (−285.83) = −3218.49 kJ mol⁻¹. Hess closes the loop: $-3218.49 + 3267.0 = +48.51$ kJ mol⁻¹, so ΔfH(C₆H₆,l) = +48.51 kJ mol⁻¹ — ENDOTHERMIC. The engine wins over the tired slogan: formation enthalpies are not always negative, and benzene is the standing counter-example. The forward check seals it — rebuild the combustion from formation sums and $-3218.49 - 48.51 = -3267.0$, exact.' },
    { kind: 'para', text: 'Witness five re-runs methane the same way. The element plate: graphite to CO₂ for −393.5, two hydrogens to liquid water for 2 × (−285.8) = −571.6, then methane’s own combustion reversed for +890.3. The sum: $-393.5 - 571.6 + 890.3 = -74.8$ kJ mol⁻¹, so ΔfH(CH₄,g) = −74.8 kJ mol⁻¹. The forward check rebuilds the burning from the formation table: (−965.1) − (−74.8) = −890.3, matching the tabulated ΔcH exactly — the register closes in both directions, which is what makes it a register.' },
    { kind: 'para', text: 'Witness six, ethanol: products 2 × (−393.5) + 3 × (−285.83) = −1644.49, then reverse the combustion (ΔcH = −1366.8) and add: $-1644.49 + 1366.8 = -277.69$ kJ mol⁻¹, quoted −277.7. The honesty label rides along: some tables round the combustion to −1367, which would land at −277.5 — a 0.2 kJ wobble born in the input rounding, not in the method. Rounding is honest when you say where it happened.' },
    { kind: 'para', text: 'Witness seven is the honest estimate. For H₂ + ½O₂ → H₂O(g): break H–H (436) and half an O=O (498/2 = 249), charge 685; make two O–H (2 × 463 = 926), pay out; $685 - 926 = -241$ kJ mol⁻¹ against the table’s −241.8 — within 1 kJ. The caveat is the lesson: bond enthalpies are AVERAGES taken across many compounds, so the estimate is honest to about a kilojoule and nothing finer; formation sums are the exact book, the bond route the quick sketch.' },
    { kind: 'para', text: 'Witness eight prices phase changes in entropy at the change itself. Fusion at 0 °C: $6030/273 = 22.1$ J K⁻¹ mol⁻¹. Vapourisation at 100 °C: $41000/373 = 109.9$ J K⁻¹ mol⁻¹ — the larger enthalpy per kelvin, and vapourising wins the entropy census the way it should. At 298 K the S° table tells the same story in kind: 188.8 − 69.9 = 118.9 J K⁻¹ mol⁻¹ for liquid to gas — a different route to the same direction, and the two routes agree on the sign, which is the point.' },
    { kind: 'para', text: 'Witness nine reads direction from the S° table. Methane’s combustion collapses three gas moles into one gas mole plus a liquid: ΔS = (213.7 + 2 × 69.9) − (186.3 + 2 × 205.0) = −242.8 J K⁻¹ mol⁻¹. Negative — yet the burning runs, because the surroundings take the released 890.3 kJ mol⁻¹ and gain more entropy than the system lost. Ammonia’s formation tells the same story from the stoichiometry alone: 2 × 192.8 − (191.6 + 3 × 130.7) = −198.1 J K⁻¹ mol⁻¹, four gas moles to two. The system’s column alone never decides; ΔS(total) does.' },
    { kind: 'para', text: 'Witness ten is the engine’s flagship, run as one chain. CaCO₃ → CaO + CO₂: ΔH = (−635.1 − 393.5) − (−1206.9) = +178.3 kJ mol⁻¹; ΔS = 39.8 + 213.7 − 92.9 = +160.6 J K⁻¹ mol⁻¹; ΔG(298) = $178.3 - 298.15 \\\times 0.1606 = +130.4$ kJ mol⁻¹ — sealed shut at room temperature. The ΔfG table route lands at (−603.3 − 394.4) − (−1129.1) = +131.4 kJ mol⁻¹: two independent routes inside 1 kJ of each other, exactly the agreement Hess’s law demands. And the flip: ΔG = 0 at $T = 178300/160.6 \\\approx 1110$ K — above it, the decomposition runs. Lime kilns held that temperature for centuries before anyone wrote a Gibbs energy.' },
    { kind: 'para', text: 'Witness eleven reads spontaneity backwards through K. Ozone’s formation sits at Kp = 2.47 × 10⁻²⁹ — a vanishing equilibrium — and $\\\Delta G^\\\circ = -2.303\\\,RT\\\,\\\log K_p$ turns that into +163 kJ mol⁻¹ (Lange’s table says 163.2: corroboration, not coincidence). Run the bridge the other way and ΔG° = −13.6 kJ mol⁻¹ opens into log K = 2.38, K = 2.4 × 10². The K register is the doorstep to the equilibrium chapter, and the engine already walks it in both directions.' },
    { kind: 'para', text: 'Witness twelve is the register’s workhorse: $q = nC\\\Delta T$. The aluminium block: 60.0 g is 2.222 mol, molar capacity 24 J K⁻¹ mol⁻¹, warmed through 20 K — $q = 2.222 \\\times 24 \\\times 20 = +1067$ J. Its honesty label comes from the bomb calorimeter: the toy method (20.7 kJ K⁻¹ jacket, 1 g graphite, 1 K rise) prices graphite at −248.4 kJ mol⁻¹, while the true ΔcH is −393.5 — the same jacket would read 1.58 K, not 1. The instrument bills what it sees; the standard states must match before two numbers may be compared.' },
    { kind: 'para', text: 'Witness thirteen walks a path. One mole of water: cool the liquid 10 K (753 J out), freeze it at 0 °C (6030 J out), cool the ice 10 K more (368 J out). The path total: $-753 - 6030 - 368 = -7151$ J ≈ −7.15 kJ. Three different legs — two at capacities 75.3 and 36.8 J K⁻¹ mol⁻¹, one at the 6.03 kJ mol⁻¹ phase change — add cleanly only because the endpoints are fixed states; the legs are the route’s business, the total the state’s. That is witness one’s lesson, executed at the register.' },
    { kind: 'callout', tone: 'exam', title: 'The sign register (how the marks are earned)', text: 'Four conventions grade every re-run, and each has killed a full solution. Work: positive INTO the system, negative BY it — the expansion works 0 / −810.6 / −3988 J all carry minus because the gas pushes out. Heat: positive in, negative out — the freezing path’s legs are all negative because the water pays. Entropy: products minus reactants from the S° table, in J K⁻¹ mol⁻¹, converted with T in kelvin before it touches ΔG. Gibbs: ΔG = ΔH − TΔS, never ΔH + TΔS — the minus is the engine. And one trap with a name: benzene’s +48.51, the endothermic formation the “always negative” slogan will not survive.' },
    { kind: 'figure', caption: 'The witness table: the flagship re-runs compressed to ten rows — one row per register, each value straight from the green pin register with sign and units intact. Cover the middle column and call each number cold before you read on.', svg: fpRwitnessSvg() },

    /* -------------------------------------------------------------- */
    /* Section 3 · the law table                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Law Table' },
    { kind: 'para', text: 'Laws earn their place on a tool bench by what they compute and by where they honestly stop. The table below lays the chapter’s five laws out that way: the formula, the job it does, and the caveat that keeps it from being quoted past its design. Notice the shape of the caveats — they are nearly all about SCOPE, which quantities, which states, which temperatures, not about correctness. A law misused is almost never a wrong law; it is the right law read outside its borders, and the examiner’s trick questions live exactly on those borders.' },
    { kind: 'table', head: ['The law', 'Its formula', 'What it computes', 'The honest caveat'], rows: [
      ['first law', 'ΔU = q + w; ΔH = ΔU + ΔngRT', 'the energy balance; the heat at constant pressure', 'q and w are path functions; Δng needs a gas census'],
      ['Hess’s law', 'ΔH adds over independent routes', 'enthalpies no instrument measures directly (benzene +48.51)', 'same standard states at both ends of every route'],
      ['second law', 'ΔS(total) = ΔS(sys) + ΔS(surr) > 0', 'the direction arrow for any real change', 'ΔS(sys) alone misleads: combustion runs at −242.8 J K⁻¹ mol⁻¹'],
      ['Gibbs energy', 'ΔG = ΔH − TΔS', 'spontaneity at a stated T; the flip where ΔG = 0 (1110 K)', 'a verdict holds only at the temperature quoted'],
      ['Cp − Cv = R', 'Cp − Cv = 8.314 J K⁻¹ mol⁻¹', 'one capacity from the other, for gases', 'ideal gases only — the atmosphere’s exact charge'],
    ] },
    { kind: 'para', text: 'The rows chain, and the chain is the arc. The first law defines the books and separates state from path; Hess inherits route-independence for enthalpy because ΔH rides on state functions; the second law supplies the direction arrow the first law cannot; the Gibbs engine merges the two ledgers into one temperature-dependent verdict; and Cp − Cv = R closes the register with the atmosphere’s exact charge on the gas books. Read downward, each law uses the one above it; read upward, each caveat explains why the law below was needed.' },
    { kind: 'callout', tone: 'historical', title: 'One minute for the bench’s history', text: 'Hess announced the additivity in 1840, from measured heats, decades before anyone could explain it. Gibbs forged the energy that now carries his name in the papers of 1873–1878, and chemists took decades to notice. The 1110 K flip needed no theory at all — lime kilns ran above it for centuries because the mortar business demanded it. The laws were pinned by instruments and use before they were pinned by derivations; the review’s re-runs honour that order.' },

    /* -------------------------------------------------------------- */
    /* Section 4 · the craft census                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Craft Census: Which Tool for Which Question' },
    { kind: 'para', text: 'The exam rarely names the law it wants; it dresses the question until you recognise the shape. Five shapes own this unit’s paper. “Does the route change the bill?” is a state-function question wearing work clothes. “Find the enthalpy you cannot measure” is Hess in a lab coat. “Which way does it run?” hands you the S° table. “Will it run at THIS temperature?” is the Gibbs engine with a thermometer. “How big is the heat?” is calorimetry with a receipt pad. The census below maps each shape to its tool and to the pinned witness that proves the tool works — quote the witness, and the answer stops being a slogan.' },
    { kind: 'table', head: ['The question shape', 'The tool', 'The pinned witness that proves it'], rows: [
      ['Does the route change the bill?', 'first-law bookkeeping; state versus path', 'one ΔU = +307 J against works 0 / −810.6 / −3988 J'],
      ['Find the enthalpy you cannot measure', 'Hess’s craft over formation or combustion routes', 'ΔfH(C₆H₆,l) = +48.51; ΔfH(CH₄) = −74.8; ethanol −277.7'],
      ['Which way does it run?', 'second law: the S° census, ΔS(total)', '−242.8 J K⁻¹ mol⁻¹ for CH₄ burning, carried by the surroundings'],
      ['Will it run at this temperature?', 'Gibbs: ΔG = ΔH − TΔS, the flip', 'limestone +130.4 kJ mol⁻¹ at 298 K; flip 1110 K; ozone +163 from Kp'],
      ['How big is the heat?', 'calorimetry: q = nCΔT and staged legs', 'Al 1067 J; water 7845 J; freezing path −7151 J'],
    ] },
    { kind: 'para', text: 'The full-mark answer has three parts at every shape, and the parts are checkable. Name the tool — not the topic, the tool. Quote the witness: number, sign, units, conditions. State the caveat that trims the tool — path functions, standard states, the surroundings’ share, the quoted temperature, the ideal-gas border. Three parts, one line each, and the examiner can see the machinery rather than the memory. Half of this unit’s lost marks are not wrong numbers; they are right numbers without their conditions.' },
    { kind: 'callout', tone: 'exam', title: 'Run the census against your own revision', text: 'Take five questions from any past paper on this unit and tag each with its shape before solving it. If a question resists tagging, it is usually two shapes stapled together — a heat size feeding a Gibbs verdict, or a formation sum feeding a direction read. Untangle the staple, run the two tools in order, and the stapled question collapses into two easy ones. The census doubles as the revision plan: one cold re-run per row is the unit reviewed.' },

    /* -------------------------------------------------------------- */
    /* Section 5 · the doorstep                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Doorstep: What the Unit Hands Forward' },
    { kind: 'para', text: 'Door one leads to chemical equilibrium, and the unit has already knocked on it. The engine’s bridge ΔG° = −2.303RT log K ran one way here — ozone’s +163 kJ mol⁻¹ read out of a vanishing Kp, and ΔG° = −13.6 kJ mol⁻¹ opened into K = 2.4 × 10². The equilibrium chapter runs the same bridge as a working tool in the other direction: ΔG = ΔG° + RT ln Q, the Q register, where every ΔG verdict becomes a position statement about where the reaction stands right now, not only at standard states. The witness values stay the same; the book they are written in gets wider.' },
    { kind: 'para', text: 'Door two is the speed book, and the unit’s most useful honesty lives here. Gibbs signs the direction; it never stamps a date. Iron’s oxidation owns ΔG ≈ −1484.3 kJ mol⁻¹ — about as decisive as the engine gets — and yet the chain on the riverside rusts over years, because the pace of a change is kinetic ground, not Gibbs ground. The same reserve applies everywhere in this review: methane’s burning is ΔG-decisive and still waits for a spark; limestone’s decomposition needs the flip at 1110 K and then a furnace that can feed the molecules fast enough to matter.' },
    { kind: 'callout', tone: 'warn', title: 'Never answer “how fast” with a Gibbs number', text: 'A large negative ΔG promises the change is downhill, not that it arrives before the exam does; iron rusts under a decisive ΔG for years, and a sealed flask of hydrogen and oxygen sits at ΔG < 0 indefinitely until a spark arrives. When a question asks for rate, the marks live in kinetics; when it asks for direction or extent, the marks live here. Two different books — the strongest candidates keep the covers straight.' },
    { kind: 'para', text: 'Door three is the advanced fold, and it is honest about being a door rather than a wall. Chapter 2 reopens the books at the graduate register: partial molar quantities — what each component of a mixture contributes to a shared property like volume or enthalpy — and activity, the dress that makes ΔG = ΔG° + RT ln Q tell the truth in real solutions rather than ideal ones. Neither idea breaks unit 1; both generalise it. The ledger’s state functions, Hess’s route-independence, entropy’s census and the Gibbs engine all survive the widening — which is what it means for a foundation to be honest.' },
    { kind: 'figure', caption: 'The doorstep: three doors out of unit 1 — equilibrium owns the Q register, kinetics owns the speed book, and the advanced fold reopens the ledger at the graduate register. Each door keeps what the five stations built.', svg: fpRdoorsSvg() },
    { kind: 'para', text: 'One line per station, then, and the review is compressed: the ledger books energy and separates state from path (307 J by any route); the craft moves enthalpy across legal routes (+48.51, −74.8, −277.7); the direction lesson reads the arrow off the S° table and the reversible receipt (+13.4, −242.8, 22.1, 109.9); the engine merges the books into ΔG and finds the flips (130.4 at 298 K, 1110 K at the turn, +163 for ozone); the register prices the heat (1067 J, −7.15 kJ). Five lessons built the books; the re-run keeps them honest; the doors keep them moving.' },

    { kind: 'quiz', items: [
      { q: 'One mole of ideal gas expands from 2 L to 10 L at 298 K. Which option states the three expansion registers correctly?', options: [
        'All three routes bill the same work, because ΔV is the same 8 L in each',
        'Free expansion does the most work because nothing opposes it, then constant pressure (−810.6 J), then reversible (−3988 J)',
        'w = −810.6 J for the reversible route and −3988 J for the constant-pressure route — the two are swapped',
        'Free expansion w = 0 (nothing opposes it); constant 1 atm pressure w = −810.6 J; reversible isothermal w = −3988 J — the reversible path does the most work',
      ], answer: 3, explain: 'The bill depends on the opposing pressure, not on ΔV alone: into vacuum nothing opposes (w = 0), at 1 atm the push prices at 8 L·atm = −810.6 J, and along the reversible path the opposing pressure is maximal at every step, so |w| peaks at −3988 J ≈ −3.99 kJ. Options A and B mis-rank the registers, and option C swaps the two billed routes.' },
      { q: 'The benzene cycle closes at ΔfH(C₆H₆,l) = −3218.49 + 3267.0. The verdict, with its sign, is…', options: [
        '−48.51 kJ mol⁻¹, because formation enthalpies are always negative',
        '−3218.49 kJ mol⁻¹, the products-of-combustion sum itself',
        '+48.51 kJ mol⁻¹ — ENDOTHERMIC formation: benzene burns (−3267.0) more strongly than its elements burn to the same products (−3218.49), so building benzene costs energy',
        '+3267.0 kJ mol⁻¹, the combustion enthalpy reused as the formation value',
      ], answer: 2, explain: 'Hess closes the loop: ΔfH + ΔcH(benzene) = the element-to-products route, giving ΔfH = −3218.49 + 3267.0 = +48.51 kJ mol⁻¹ — positive, and the forward check (−3218.49 − 48.51 = −3267.0) seals it. Option A is the standing trap: the engine wins over the “always negative” slogan, and benzene is its classic counter-example.' },
      { q: 'For CaCO₃(s) → CaO(s) + CO₂(g), ΔH = +178.3 kJ mol⁻¹ and ΔS = +160.6 J K⁻¹ mol⁻¹. The verdict at 298 K and the flip temperature are…', options: [
        'spontaneous at 298 K, because +178.3 kJ mol⁻¹ of heat drives it uphill',
        'ΔG(298) = +130.4 kJ mol⁻¹, and the reaction turns favourable BELOW the flip at 1110 K',
        'ΔG(298) = 178.3 − 160.6 = +17.7 kJ mol⁻¹, because T is negligible at room temperature',
        'ΔG(298) = 178.3 − 298.15 × 0.1606 = +130.4 kJ mol⁻¹ — unfavourable now; ΔG = 0 at T = 178300/160.6 ≈ 1110 K, above which the decomposition runs',
      ], answer: 3, explain: 'The engine needs T inside the entropy term: ΔG = ΔH − TΔS = 178.3 − 298.15 × 0.1606 = +130.4 kJ mol⁻¹, so the kiln stays cold at 298 K. Setting ΔG = 0 gives the flip T = ΔH/ΔS = 178300/160.6 ≈ 1110 K — favourable only ABOVE it, which is option B’s reversed inequality and option C’s missing kelvin conversion.' },
      { q: 'Which re-run states a direction correctly, with its pinned number?', options: [
        'ΔS for CH₄ combustion: (213.7 + 2 × 69.9) − (186.3 + 2 × 205.0) = −242.8 J K⁻¹ mol⁻¹ — three gas moles collapse to one gas mole plus liquid',
        'S°(diamond) = 2.4 beats S°(graphite) = 5.7 J K⁻¹ mol⁻¹, because the harder crystal holds more entropy',
        'ΔS for vapourisation at 373 K is 109.9 J K⁻¹ mol⁻¹ but NEGATIVE, because condensing is the natural direction',
        'The reversible expansion logs ΔS_sys = +13.4 J K⁻¹ and the surroundings lose more, so ΔS(total) > 0 — that is why it runs',
      ], answer: 0, explain: 'Products minus reactants on the S° table gives (213.7 + 139.8) − (186.3 + 410.0) = −242.8 J K⁻¹ mol⁻¹ — the census matches the mole collapse. Option B reverses the rigid-crystal census (graphite wins), option C flips the sign (vapourising stores entropy, +109.9), and option D misstates the reversible signature: ΔS(total) = 0 exactly when the path is reversible.' },
      { q: 'One mole of water: cool the liquid 10 K, freeze it at 0 °C, then cool the ice 10 K more (Cp liquid 75.3, ice 36.8 J K⁻¹ mol⁻¹; ΔfusH = 6.03 kJ mol⁻¹). The path total is…', options: [
        '−6030 J — the freezing step alone; the two cooling legs cancel because both run 10 K',
        '−753 − 6030 − 368 = −7151 J ≈ −7.15 kJ — every leg bills the ledger along the path',
        '+7151 J — freezing stores energy, so the solid ends richer than the liquid started',
        '−6783 J — the ice-cooling leg is dropped because ice needs no heat capacity below 0 °C',
      ], answer: 1, explain: 'The legs price differently because the capacities differ: liquid leg 75.3 × 10 = 753 J, the freeze releases 6030 J, ice leg 36.8 × 10 = 368 J — all signed as heat leaving, summing to −7151 J. Option A forgets that the cooling legs bill at their own capacities and do not cancel, option C flips the sign, and option D invents a zero capacity for ice.' },
    ] },

    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Recall-and-sign run. (a) One mole of ideal gas expands from 2 L to 10 L three ways — into vacuum, against a constant 1 atm, and reversibly and isothermally at 298 K. Give w for each register in joules. (b) A system absorbs 701 J and does 394 J of work on its surroundings: give ΔU.', solution: [
          'Split the question: route first, sign second — the work term carries minus when the system expands, by the system-centred convention.',
          'Free expansion: the external pressure is zero, so w = −pΔV = 0 J — nothing opposes the push, nothing is billed (and for the ideal gas at constant T, q = 0 too).',
          'Constant pressure: w = −pΔV = −1 atm × 8 L = −8 L·atm, and $8 \\\times 101.325 = 810.6$, so w = −810.6 J.',
          'Reversible isothermal at 298 K: $w = -2.303\\\,nRT\\\log(V_f/V_i) = -39.37$ L·atm ≈ −3988 J — the reversible path does the most work.',
          'Check: $\\\Delta U = q + w = 701 + (-394) = +307$ J — heat in positive, work out negative, and the sum is the state-function balance.',
        ], answer: 'w = 0 / −810.6 J / −3988 J for the three registers; ΔU = +307 J.' },
        { q: 'The entropy sign census, cold. State, with pinned values: (a) S° for graphite against diamond; (b) S° for H₂O(g) against H₂O(l); (c) ΔS_sys for one mole expanding reversibly and isothermally, 2 L to 10 L at 298 K; (d) the sign and value of ΔS for methane combustion.', solution: [
          'Rigid-crystal census: diamond is the more rigid lattice, so it owns the smaller entropy — S°(graphite) = 5.7 > S°(diamond) = 2.4 J K⁻¹ mol⁻¹.',
          'Phase census: gas beats liquid for the same substance — S°(H₂O,g) = 188.8 > S°(H₂O,l) = 69.9 J K⁻¹ mol⁻¹.',
          'Reversible expansion: $\\\Delta S = q_{rev}/T = 3988/298 = +13.4$ J K⁻¹ — and the surroundings return exactly that, so ΔS(total) = 0, the reversible signature.',
          'Methane combustion: three gas moles collapse to one gas mole plus liquid — ΔS = (213.7 + 2 × 69.9) − (186.3 + 2 × 205.0) = −242.8 J K⁻¹ mol⁻¹, negative yet running, because the surroundings carry it.',
        ], answer: '5.7 > 2.4; 188.8 > 69.9; ΔS_sys = +13.4 J K⁻¹ (total 0, reversible); ΔS = −242.8 J K⁻¹ mol⁻¹ for CH₄ combustion.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Re-run the benzene cycle from combustion data — ΔcH(C₆H₆,l) = −3267.0 kJ mol⁻¹, ΔfH(CO₂,g) = −393.5, ΔfH(H₂O,l) = −285.83 kJ mol⁻¹ — and state ΔfH(C₆H₆,l) with its sign. Then run the forward check.', solution: [
          'Write the combustion: C₆H₆(l) + 15/2 O₂ → 6 CO₂ + 3 H₂O(l). The element shelf assembles the same products: 6 C + 3 H₂ releases 6 × (−393.5) = −2361.0 and 3 × (−285.83) = −857.49.',
          'Sum the products-of-combustion plate: $-2361.0 - 857.49 = -3218.49$ kJ mol⁻¹.',
          'Hess closes the loop — formation plus combustion equals the direct route: ΔfH + (−3267.0) = −3218.49, so $\\\Delta_f H = -3218.49 + 3267.0 = +48.51$ kJ mol⁻¹.',
          'Read the sign: POSITIVE — benzene’s formation from its elements is endothermic, and the engine wins over any slogan that formation enthalpies are always negative.',
          'Forward check: rebuild the combustion from formation sums, $-3218.49 - (+48.51) = -3267.0$ — matching the tabulated ΔcH exactly, so the cycle closes both ways.',
        ], answer: 'ΔfH(C₆H₆,l) = +48.51 kJ mol⁻¹ (endothermic); forward check −3267.0 exact.' },
        { q: 'The Gibbs read on iron’s oxidation: 4 Fe + 3 O₂ → 2 Fe₂O₃ carries ΔS = −549.4 J K⁻¹ mol⁻¹ and ΔrH° = −1648 kJ mol⁻¹ at 298 K. Compute ΔG, state the verdict, and name which term dominates.', solution: [
          'Assemble the engine: $\\\Delta G = \\\Delta H - T\\\Delta S$ at 298 K.',
          'Convert the entropy term: $298 \\\times (-549.4)/1000 = -163.7$ kJ mol⁻¹, so −TΔS contributes +163.7 kJ mol⁻¹.',
          'Sum: $-1648 + 163.7 = -1484.3$ kJ mol⁻¹.',
          'Verdict: ΔG is strongly negative — the oxidation runs — DESPITE the system’s entropy drop, because the enthalpy term (−1648) dominates the entropy term (+163.7) by an order of magnitude.',
          'The honest edge: the verdict is silent on speed — rust’s pace belongs to kinetics, the doorstep’s second door.',
        ], answer: 'ΔG = −1484.3 kJ mol⁻¹ at 298 K — spontaneous; ΔH dominates the ΔS term.' },
      ] },
      { level: 'L5', questions: [
        { q: 'The synthesis monster — a full mini-cycle on limestone. For CaCO₃(s) → CaO(s) + CO₂(g): (i) ΔH from formation sums (ΔfH: CaCO₃ −1206.9, CaO −635.1, CO₂ −393.5 kJ mol⁻¹); (ii) ΔS from the S° table (CaCO₃ 92.9, CaO 39.8, CO₂ 213.7 J K⁻¹ mol⁻¹); (iii) ΔG at 298 K; (iv) the ΔfG-table cross-check (CaCO₃ −1129.1, CaO −603.3, CO₂ −394.4 kJ mol⁻¹); (v) the flip temperature; (vi) the verdict above and below the flip.', solution: [
          'Formation sums: ΔH = (−635.1 − 393.5) − (−1206.9) = $-1028.6 + 1206.9 = +178.3$ kJ mol⁻¹ — endothermic, as a decomposition should be.',
          'Table census: ΔS = 39.8 + 213.7 − 92.9 = +160.6 J K⁻¹ mol⁻¹ — a gas is born, so the entropy rises.',
          'The engine at 298 K: $\\\Delta G = 178.3 - 298.15 \\\times 0.1606 = 178.3 - 47.9 = +130.4$ kJ mol⁻¹ — sealed shut at room temperature.',
          'Cross-check through the ΔfG table: (−603.3 − 394.4) − (−1129.1) = +131.4 kJ mol⁻¹ — two independent routes inside 1 kJ, exactly the agreement Hess’s law demands.',
          'The flip: ΔG = 0 at $T = 178300/160.6 \\\approx 1110$ K, and the engine confirms it — $1110 \\\times 0.1606 \\\approx 178.3$, so ΔG closes on zero.',
          'Verdict: below 1110 K the decomposition is non-spontaneous (ΔG > 0); above it the +TΔS term overtakes the +ΔH charge and the reaction runs — limestone calcines in the kiln, not on the bench.',
        ], answer: 'ΔH = +178.3, ΔS = +160.6, ΔG(298) = +130.4, cross-check +131.4, flip ≈ 1110 K — favourable only above the flip.', figures: [
          { caption: 'The synthesis ladder for limestone: four pinned steps — ΔH +178.3 from formation sums, ΔS +160.6 from the S° table, ΔG(298) +130.4 from the engine, and the flip at ≈1110 K where ΔG closes on zero.', svg: fpRladderSvg() },
        ] },
        { q: 'The tool census. Five exam questions arrive — (a) “does the route change the bill?” (b) “find the enthalpy you cannot measure” (c) “which way does it run?” (d) “will it run at this temperature?” (e) “how big is the heat?” — name the law that answers each, quote its pinned witness, and state the law’s honest caveat.', solution: [
          '(a) The first law’s bookkeeping: state functions forget the route — witness: one ΔU = +307 J against three expansion works 0 / −810.6 / −3988 J; caveat: q and w are path functions and bill differently.',
          '(b) Hess’s craft: add independent routes — witness: ΔfH(C₆H₆,l) = +48.51 kJ mol⁻¹ from combustion data; caveat: every route runs between the same standard states.',
          '(c) The second law: ΔS(total) > 0 — witness: CH₄ combustion’s ΔS = −242.8 J K⁻¹ mol⁻¹, carried by the surroundings; caveat: the system’s ΔS alone misleads.',
          '(d) The Gibbs engine: ΔG = ΔH − TΔS — witness: limestone at ΔG(298) = +130.4 kJ mol⁻¹ with the flip at 1110 K; caveat: a verdict holds only at the temperature quoted.',
          '(e) Calorimetry: q = nCΔT and staged legs — witness: Al 1067 J; freezing path −7151 J; caveat: the instrument must match the register (cup reads ΔH, bomb reads ΔU).',
        ], answer: 'First law (307 J against three works); Hess (+48.51); second law (−242.8, carried by the surroundings); Gibbs (130.4, flip 1110 K); calorimetry (1067 J; −7151 J) — each with its own caveat.', figures: [
          { caption: 'The law-table strip: five laws with their formulas and honest edges — the census card for shapes (a) through (e), one row per tool.', svg: fpRlawstripSvg() },
        ] },
      ] },
    ] },
  ],
}
