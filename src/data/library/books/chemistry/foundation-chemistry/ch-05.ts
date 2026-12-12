import type { Chapter, Lesson } from '../../../types'

/**
 * Foundation Chemistry — chapter 5 "Chemical Bonding at First Pass"
 * (OPENED by the CHEMISTRY LANE RUN 10 swarm, banked seat-by-seat across
 * RUNS 10-11, and CLOSED COMPLETE by the CHEMISTRY LANE RUN 12, 2026-12-12 —
 * the 05:35 IST fire; the whole chapter as a six-seat swarm, one lesson per
 * seat, helper families C/D/E/F/G/H disjoint).
 *
 * The six seats: 5.1 'The Octet Rule' (fchem501 — 9/9 + 25/25, 6,674 words);
 * 5.2 'The Ionic Dress' (fchem502 — 9/9 + 25/25, 6,202 words, orchestrator-
 * written per the second-empty-death sanction in RUN 11, floor-expanded at
 * source in RUN 12); 5.3 'The Covalent Ledger' (fchem503 — 9/9 + 25/25,
 * 7,561 words); 5.4 'Metallic Bonding' (fchem504 — 9/9 + 25/25, 6,103 words,
 * orchestrator-written, floor-expanded); 5.5 'Hydrogen's Weak Glue'
 * (fchem505 — 9/9 + 25/25, 6,027 words, orchestrator-written, floor-expanded);
 * 5.R 'Unit 5 Completion Review' (fchem5R — 8/8 + 25/25, 4,795 words) —
 * ~37,400 chapter words.
 *
 * THE PIN REGISTER: docs/research/fchem-ch05-wip (pin_check_fchem5.py 81/81
 * ALL GREEN before any prose; the six seat harnesses v-fchem501..5R all
 * ENGINE + PINS green). THE RASTER REGISTER: six instrument-mixed rasters —
 * the Lewis portrait is an instrument-(c) real photograph (Science History
 * Institute's The Chemists' Club credit), the five scenes are instrument-(b)
 * z-ai generations (the generation wall BROKEN this run after three runs of
 * 401/429) — every one cleared the NO-WATERMARK GATE by native-resolution
 * inspection + corner zooms; provenance + prompts in SOURCE_LOG.md.
 * Engine law held: verify-first, every engine green before assembly. The
 * assembler keeps each seat's prefixed helpers (fcC/fcD/fcE/fcF/fcG/fcH —
 * no shared consts); the shipped lesson objects are byte-pass-through from
 * the parts. Ch.5's plannedLessons block was trimmed at the chapter open
 * (the RUN 10 step-(a) bank commit): the five spine titles fold as the
 * written lessons 5.1-5.5 and 5.R completes the unit.
 */


// Seat 5.1 · 'The Octet Rule' · helper family C (fcC / fcC2 / fchemC / cc*)
// — names disjoint from every sibling seat's helpers, per the chapter contract.

const fcC = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fcC2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fchemC = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const ccTxt = (x: number, y: number, s: string, size = 13, color = fcC.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fcC2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const ccLine = (x1: number, y1: number, x2: number, y2: number, color = fcC.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const ccBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const ccCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const ccArrow = (x1: number, y1: number, x2: number, y2: number, color = fcC.ink, w = 1.8): string =>
  ccLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`
const ccDot = (cx: number, cy: number, fill = fcC.orange): string => ccCircle(cx, cy, 4.5, fill)

/* Figure A geometry: Lewis-symbol ladder — 3 columns of 250 px from x=30, cards 200×150. */
const laX = (col: number): number => 30 + col * 250
const laCX = (col: number): number => laX(col) + 100


// Seat 5.2 · 'The Ionic Dress' · helper family D (fcD / fcD2 / fchemD / cd*)
// — names disjoint from every sibling seat's helpers, per the chapter contract.

const fcD = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fcD2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fchemD = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const cdTxt = (x: number, y: number, s: string, size = 13, color = fcD.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fcD2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const cdLine = (x1: number, y1: number, x2: number, y2: number, color = fcD.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const cdBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const cdCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const cdArrow = (x1: number, y1: number, x2: number, y2: number, color = fcD.ink, w = 1.8): string =>
  cdLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`
const cdDot = (cx: number, cy: number, fill = fcD.orange): string => cdCircle(cx, cy, 4.5, fill)

/* Figure A geometry: the transfer ladder — Na card x 40-260, Cl card x 500-720,
   transfer arrow zone x 280-480, bracket row y 292-392. */
/* Figure B geometry: Born-Haber bars from baseline y=240, px-per-kJ = 260/788. */
const bhH = (v: number): number => Math.abs(v) * 260 / 788
const bhX = (i: number): number => 60 + i * 130

/* Figure C geometry: 4x4 ion grid, spacing 110, origin (185, 90). */
const latX = (c: number): number => 185 + c * 110
const latY = (r: number): number => 90 + r * 110
const latIon = (c: number, r: number): 'Na' | 'Cl' => (c + r) % 2 === 0 ? 'Na' : 'Cl'


const fcE = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fcE2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fchemE = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const ceTxt = (x: number, y: number, s: string, size = 13, color = fcE.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fcE2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const ceLine = (x1: number, y1: number, x2: number, y2: number, color = fcE.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const ceBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const ceCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const ceArrow = (x1: number, y1: number, x2: number, y2: number, color = fcE.ink, w = 1.8): string =>
  ceLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`
const ceBadge = (cx: number, cy: number, s: string, ink = fcE.ink): string =>
  ceCircle(cx, cy, 13, fcE.white, ink, 1.6) + ceTxt(cx, cy + 4.5, s, 12.5, ink, 'middle', '700')
const ceDots = (cx: number, cy: number, color = fcE.orange): string =>
  ceCircle(cx - 4.5, cy, 3.5, color) + ceCircle(cx + 4.5, cy, 3.5, color)
/* a lone pair: two dots riding on a small light disc — visibly distinct from any bond line */
const ceLone = (cx: number, cy: number, color = fcE.orange): string =>
  ceCircle(cx, cy, 10, fcE.panel, color, 1.2) + ceDots(cx, cy, color)


// Seat 5.4 · 'Metallic Bonding' · helper family F (fcF / fcF2 / fchemF / cf*)
// — names disjoint from every sibling seat's helpers, per the chapter contract.

const fcF = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fcF2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fchemF = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const cfTxt = (x: number, y: number, s: string, size = 13, color = fcF.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fcF2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const cfLine = (x1: number, y1: number, x2: number, y2: number, color = fcF.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const cfBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const cfCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const cfArrow = (x1: number, y1: number, x2: number, y2: number, color = fcF.ink, w = 1.8): string =>
  cfLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`
const cfDot = (cx: number, cy: number, fill = fcF.teal): string => cfCircle(cx, cy, 3.6, fill)

/* Figure A geometry: 5x4 cation grid, spacing 135 x-wise / 95 y-wise, origin (95, 105). */
const coreX = (c: number): number => 95 + c * 135
const coreY = (r: number): number => 105 + r * 95

/* Figure B geometry: three strength bars from baseline y=330, px-per-K = 230/3683. */
const slH = (v: number): number => v * 230 / 3683
const slX = (i: number): number => 110 + i * 220


// Seat 5.5 · 'Hydrogen's Weak Glue' · helper family G (fcG / fcG2 / fchemG / cg*)
// — names disjoint from every sibling seat's helpers, per the chapter contract.

const fcG = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fcG2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fchemG = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const cgTxt = (x: number, y: number, s: string, size = 13, color = fcG.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fcG2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const cgLine = (x1: number, y1: number, x2: number, y2: number, color = fcG.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const cgBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const cgCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const cgArrow = (x1: number, y1: number, x2: number, y2: number, color = fcG.ink, w = 1.8): string =>
  cgLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`
const cgDot = (cx: number, cy: number, fill = fcG.teal): string => cgCircle(cx, cy, 4, fill)

/* Figure B geometry: four bp bars from baseline y=340, px-per-K = 240/373. */
const bpH = (v: number): number => v * 240 / 373
const bpX = (i: number): number => 90 + i * 170


// Seat 5.R · 'Unit 5 Completion Review' · helper family H (fcH / fcH2 / fchemH / ch*)
// — names disjoint from every sibling seat's helpers, per the chapter contract.

const fcH = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fcH2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fchemH = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const chTxt = (x: number, y: number, s: string, size = 13, color = fcH.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fcH2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const chLine = (x1: number, y1: number, x2: number, y2: number, color = fcH.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const chBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const chCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const chArrow = (x1: number, y1: number, x2: number, y2: number, color = fcH.ink, w = 1.8): string =>
  chLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`
const chDot = (cx: number, cy: number, fill = fcH.orange): string => chCircle(cx, cy, 4.5, fill)

/* Figure A geometry: five stations on a looped route. */
const stX = (i: number): number => [130, 380, 630, 380, 130][i]
const stY = (i: number): number => [110, 110, 110, 250, 250][i]

/* Figure B geometry: four dress cards on one strip. */
const cardX = (i: number): number => 40 + i * 180

export const lessonFchem501: Lesson = {
  id: 'fchem-octet-rule',
  number: '5.1',
  title: 'The Octet Rule',
  concepts: ['octet rule', 'Lewis symbols', 'valence electrons', 'noble-gas census', 'incomplete octet', 'expanded octet', 'odd-electron radical', 'electron transfer and sharing'],
  objectives: [
    'State the energy reason atoms bond: the bonded, noble-gas-census arrangement sits lower in energy, and bond formation releases energy',
    'Draw correct Lewis dot symbols for H, Na, Mg, C, N, O, F and Cl — singles on the four sides first, then pairs — and read each symbol’s valence census at sight',
    'Run the octet as a first-pass bookkeeping machine: count the gap from each outer census to the nearest noble census and predict transfer, single share or double share',
    'Recite the exception censuses — BeCl₂ 4 and BF₃ 6 (incomplete), PCl₅ 10 and SF₆ 12 (expanded), NO 11, NO₂ 17 and ClO₂ 19 (odd-electron radicals) — and classify each honestly',
    'Explain the He₂ non-bond on census grounds — helium is complete at two, so no vacancy, no drive — and contrast it with the H₂ drive',
  ],
  prerequisites: ['fchem-family-census', 'fchem-first-trends'],
  sources: ['ncert-class11-chem-bonding', 'jdlee-concise-inorganic'],
  blocks: [

    /* -------------------------------------------------------------- */
    /* Section 1 · Why Atoms Bond                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Why Atoms Bond' },
    { kind: 'para', text: 'Every chemistry you have ever watched — rust spreading on iron, salt vanishing into soup, a match flaring — is atoms rearranging their partnerships. Lesson 4.4 gave you the families and their faces; this chapter asks the question those families exist to answer: WHY do atoms bond at all? The honest first-pass answer has two layers. The surface layer is bookkeeping: atoms arrange themselves so that each carries a complete outer census, the electron count of a noble gas. The layer underneath is energy: the arrangement with complete outer censuses is also the arrangement that sits LOWER in energy, and everything in physics slides downhill toward lower energy. This lesson builds the bookkeeping layer carefully, names it the octet rule, and keeps the energy layer visible underneath — because bookkeeping taken as magic is exactly the misread this chapter exists to prevent.' },
    { kind: 'para', text: 'Start with the energy layer, because it is the part you can weigh. When bonds form, energy is released — the products sit in a lower-energy valley than the separated atoms did, and the difference leaves as heat and light. The numbers are pinned and reproducible. Break one mole of H–H bonds (436 kJ) and one mole of Cl–Cl bonds (242 kJ), let the atoms re-pair into two moles of H–Cl bonds (431 kJ each), and the ledger closes at $436 + 242 - 2 \\times 431 = -184$ kJ for the equation as written — 184 kJ released, 92 kJ for every mole of HCl formed. Nobody has to instruct the mixture; hydrogen and chlorine release the energy spontaneously, sometimes explosively. Bond formation pays out energy. That single experimental fact is the whole "why" of bonding, and every rule in this chapter is an attempt to predict WHEN the payout happens.' },
    { kind: 'para', text: 'Now the bookkeeping layer. If bonded arrangements are lower in energy, which arrangements do atoms pick? The empirical clue had been sitting on the map all along: the noble gases — helium, neon, argon and the rest — are the famously reluctant family, outer censuses complete, chemistry nearly nil. Atoms of every other element, the pattern suggested, behave as if they WANT what the nobles already have: a complete outer census — eight electrons in the outermost shell for most atoms, or the two-electron pair for the atoms small enough that helium is their nearest reference. Bond formation, on this reading, is the atoms’ joint route to a noble census: each atom in the product can count eight outer electrons (or two) as its own, either by taking electrons outright or by sharing them, and the completed arrangement is the one that releases the energy.' },
    { kind: 'para', text: 'Two roads lead to the same destination, and the road an atom takes is decided by its starting census. GIVE: an atom with a sparse outer census — sodium’s lone outer electron, magnesium’s pair — can empty its outer shell by transfer, dropping to the complete census of the shell beneath, which already belongs to a noble gas. TAKE: an atom with a nearly full census — chlorine’s seven, oxygen’s six — can fill the last seats by taking or sharing. Between the givers on the map’s left and the takers on its right, the two roads meet: metals hand electrons to non-metals (the ionic road), non-metals share with non-metals (the covalent road). The octet rule is the traffic law both roads obey; the roads themselves get their own lessons later in the chapter.' },
    { kind: 'para', text: 'One honesty note before the rule is even stated, in this book’s register: the noble-census drive is a bookkeeping rule, not a force. No atom reaches out wanting eight of anything; electrons rearrange because the resulting arrangement is lower in energy, and the census language is the human shorthand that predicts WHICH arrangements win. The shorthand is astonishingly good for the main-group elements this chapter cares about — and it has famous, teachable failures, which section 4 owns honestly rather than hides. Rule first, exceptions second, energy underneath: that is the order the rest of this lesson runs in.' },
    { kind: 'callout', tone: 'insight', title: 'The energy why, in one breath', text: 'Atoms bond because the bonded arrangement is lower in energy, and the surplus leaves as released heat — the H₂ + Cl₂ ledger above closes at −184 kJ per equation, 92 kJ per mole of HCl. The noble-gas census is the reliable SIGNPOST of those low arrangements: products in which every atom counts eight outer electrons (or the helium pair) are overwhelmingly the ones that pay out. When a later question asks you to judge whether a bond will form, you are really asking whether the route lowers the energy — and the census gap is how you estimate it without a calorimeter.' },

    /* -------------------------------------------------------------- */
    /* Section 2 · The Octet as the Working Rule                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Octet as the Working Rule' },
    { kind: 'para', text: 'State the rule the way the textbooks do, then immediately unpack it. THE OCTET RULE: atoms combine in such a way that each atom attains eight electrons in its outer shell — or, for the lightest atoms, the two-electron census of helium. The name is arithmetic, not mysticism: octet is Latin-flavored for "group of eight", the outer census neon and argon carry. The rule was framed in the 1910s, when the electron had been discovered but the quantum atom was still being drafted; chemists needed a rule that could predict formulas from the periodic table they already owned, and the noble-gas census was the most stubborn pattern on that table. The Kossel–Lewis electronic picture of valence — Kossel pushing the transfer road, Lewis the sharing road — built the whole first-pass theory of bonding on this one census claim.' },
    { kind: 'para', text: 'The reference shelf makes the rule concrete. Helium’s single shell closes at two — the 1s pair, a census so complete that helium forms no compounds at all. Neon closes its second shell at (2,8): two inner electrons plus the full outer eight. Argon closes at (2,8,8): the same outer eight, one shell deeper. These three censuses are the octet rule’s targets. Fluorine, oxygen, nitrogen and carbon on the second row aim at neon’s (2,8); sodium, magnesium and chlorine on the third row aim outward at argon’s (2,8,8) by filling up — or, for the sparse metals, inward at neon’s (2,8) by emptying down. The rule’s phrase "nearest noble census" is doing real work here: which noble an atom targets depends on which direction is cheaper, and the outer census decides.' },
    { kind: 'para', text: 'As a working rule, the octet earns its keep the moment you let it compute. Count each atom’s outer census, find the gap to its nearest noble census, and close the gap — by transfer or by share. Chlorine: census 7, gap 1, so chlorine takes or shares exactly one electron. Oxygen: census 6, gap 2, so oxygen forms exactly two bonds. Carbon: census 4, gap 4, so carbon shares four pairs. Sodium: census 1, and the cheap closure is to give that one away. Run the machine over the main-group table and the classic formulas fall out: water H₂O (oxygen’s gap of two, filled by two hydrogens), methane CH₄ (carbon’s gap of four, filled by four hydrogens), ammonia NH₃ (nitrogen’s gap of three), carbon dioxide CO₂ (two oxygens’ gaps of two, filled by one carbon sharing two pairs with each). The valence censuses of those molecules — 8, 8, 8 and 16 — are this chapter’s pinned arithmetic, and the next lesson draws every one of the dot structures.' },
    { kind: 'para', text: 'Notice what the rule does NOT claim, because the misreads begin there. The octet rule is not a law of physics about the number eight; it is a bookkeeping entry that records, in census language, which arrangements release energy. It says nothing about WHY eight works (the shell arithmetic of lesson 3.3 and the quantum book beneath this chapter answer that), it does not apply cleanly to the transition bridge, and it fails outright for a short, famous list of species — section 4’s entire subject. Treat it as you treat the shell model itself: a first-pass instrument, spectacularly effective on the main-group road, to be carried with its edges marked. Every exam question on exceptions is, at bottom, a test of whether you kept those edges marked.' },
    { kind: 'table', head: ['Noble atom', 'Shell census', 'Outer census', 'Who aims here'], rows: [
      ['helium', 'one shell', 'complete at 2 — the 1s pair', 'H, by giving or sharing 1; every H in every hydride'],
      ['neon', 'two shells', '(2,8) — the first full octet', 'C, N, O, F by sharing; Na, Mg by emptying down'],
      ['argon', 'three shells', '(2,8,8) — the octet one shell deeper', 'Cl, S, P by filling their outer census to eight'],
    ] },
    { kind: 'para', text: 'Read the table row by row and the rule’s economy shows itself: three censuses — 2, (2,8) and (2,8,8) — are the destinations of every main-group bonding decision this chapter makes. When you later meet the exceptions, notice that they cluster exactly where the shelf runs out: the second-row atoms (beryllium, boron) that cannot reach eight, and the third-row atoms (phosphorus, sulfur) whose outer shell can hold more than eight. The exceptions are not random scattered trouble; they are the census shelf’s edges, and section 4 walks them one card at a time.' },

    /* -------------------------------------------------------------- */
    /* Section 3 · Lewis Symbols: the Electron Bookkeeper              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Lewis Symbols: the Electron Bookkeeper' },
    { kind: 'para', text: 'A rule about outer electrons needs a way to write outer electrons down, and the American chemist Gilbert Newton Lewis supplied it in 1916: the Lewis symbol, the simplest bookkeeping device in chemistry. Take the element’s letter — the one- or two-letter symbol you already own — and set dots around it, one dot for each OUTER electron. The letter stands for the kernel: the nucleus plus every completed inner shell, all the electrons no ordinary reaction can reach. The dots stand for the outer census: the only electrons that bond, the only electrons chemistry ever trades. Valence electrons, dots, outer census — one idea under three names, and the Lewis symbol is how it is drawn.' },
    { kind: 'para', text: 'The significance of the symbol is bigger than its sketch. Read a Lewis symbol and you are reading the atom’s working face: how many hands it can extend (its singles), how many pairs it keeps to itself (its lone pairs), how far it sits from a noble census. Sodium’s one dot says: a giver, one electron away from a complete census underneath. Chlorine’s seven dots say: a taker, one electron away from a full shell. Carbon’s four singles say: neither — a sharer, with exactly four hands to extend. The family portrait of lesson 4.4 becomes portable here: you can carry the whole left-to-right chemistry of a period in eight little drawings, and every structure lesson after this one — dot structures, shapes, polarities — begins by writing these symbols down.' },
    { kind: 'para', text: 'The drawing convention has one rule and one refinement, and both matter for what follows. THE RULE: the dots reproduce the outer census — for the second- and third-row elements that means the ns² np⁶ sweep, drawn with whatever census the atom actually carries. THE REFINEMENT: before any two dots sit together as a PAIR, each of the four sides of the symbol gets one SINGLE dot; pairing starts only once every side is occupied. The refinement is not decoration — it is the rule’s predictive engine, because the singles are precisely the hands an atom extends to partners. Oxygen, with six dots, therefore draws as two singles and two pairs (two hands, two kept pairs); nitrogen, with five, as three singles and one pair; fluorine, with seven, as one single and three pairs. The dots you see are the bonds you can predict.' },
    { kind: 'para', text: 'Figure A walks the ladder across six pinned censuses, each card drawn by the convention: hydrogen alone with its single dot; carbon with one single on each of its four sides; nitrogen with its pair on top and three singles; oxygen, fluorine and chlorine completing the climb to seven. Two reads come free with the drawing. First, the climb 1 → 4 → 5 → 6 → 7 across a period is the outer census filling, seat by seat — the map’s avenue grammar drawn in dots. Second, chlorine’s card looks exactly like fluorine’s: same seven dots, one shell deeper — the family repetition that lesson 4.4 named, now visible at the level of the symbol itself. When two symbols show the same dots, the rule expects the same chemistry.' },
    { kind: 'figure', caption: 'The Lewis-symbol ladder: six element cards with the dots computed from each outer census — H 1, C 4, N 5, O 6, F 7, Cl 7. Orange dots are singles (the bonding hands); teal dots are pairs. Singles sit on the four sides first and pair up only when a side must take a second dot.', svg: fchemC(760, 470, 'Six Lewis-symbol cards: hydrogen with one single dot, carbon with four singles, nitrogen with one pair and three singles, oxygen with two pairs and two singles, fluorine and chlorine each with three pairs and one single', [
        ccTxt(380, 36, 'the Lewis-symbol ladder: dots are the outer electrons', 14, fcC.tealInk),
        ccTxt(380, 56, 'one card per element: the letter is the kernel, the dots are the outer census', 12, fcC.mid),
        ccBox(laX(0), 74, 200, 150, fcC.paper, fcC.sep, 10),
        ccTxt(laCX(0), 156, 'H', 20, fcC.ink, 'middle', '700'),
        ccTxt(laCX(0), 177, 'hydrogen', 12, fcC.mid),
        ccDot(laCX(0), 105),
        ccTxt(laCX(0), 240, 'H · 1 outer electron', 12, fcC.ink),
        ccBox(laX(1), 74, 200, 150, fcC.paper, fcC.sep, 10),
        ccTxt(laCX(1), 156, 'C', 20, fcC.ink, 'middle', '700'),
        ccTxt(laCX(1), 177, 'carbon', 12, fcC.mid),
        ccDot(laCX(1), 105),
        ccDot(laCX(1) + 62, 149),
        ccDot(laCX(1), 199),
        ccDot(laCX(1) - 62, 149),
        ccTxt(laCX(1), 240, 'C · 4 outer electrons', 12, fcC.ink),
        ccBox(laX(2), 74, 200, 150, fcC.paper, fcC.sep, 10),
        ccTxt(laCX(2), 156, 'N', 20, fcC.ink, 'middle', '700'),
        ccTxt(laCX(2), 177, 'nitrogen', 12, fcC.mid),
        ccDot(laCX(2) - 8, 105, fcC.teal),
        ccDot(laCX(2) + 8, 105, fcC.teal),
        ccDot(laCX(2) + 62, 149),
        ccDot(laCX(2), 199),
        ccDot(laCX(2) - 62, 149),
        ccTxt(laCX(2), 240, 'N · 5 outer electrons', 12, fcC.ink),
        ccBox(laX(0), 258, 200, 150, fcC.paper, fcC.sep, 10),
        ccTxt(laCX(0), 340, 'O', 20, fcC.ink, 'middle', '700'),
        ccTxt(laCX(0), 361, 'oxygen', 12, fcC.mid),
        ccDot(laCX(0) - 8, 289, fcC.teal),
        ccDot(laCX(0) + 8, 289, fcC.teal),
        ccDot(laCX(0) + 62, 333),
        ccDot(laCX(0) - 8, 383, fcC.teal),
        ccDot(laCX(0) + 8, 383, fcC.teal),
        ccDot(laCX(0) - 62, 333),
        ccTxt(laCX(0), 426, 'O · 6 outer electrons', 12, fcC.ink),
        ccBox(laX(1), 258, 200, 150, fcC.paper, fcC.sep, 10),
        ccTxt(laCX(1), 340, 'F', 20, fcC.ink, 'middle', '700'),
        ccTxt(laCX(1), 361, 'fluorine', 12, fcC.mid),
        ccDot(laCX(1), 289),
        ccDot(laCX(1) + 62, 325, fcC.teal),
        ccDot(laCX(1) + 62, 341, fcC.teal),
        ccDot(laCX(1) - 8, 383, fcC.teal),
        ccDot(laCX(1) + 8, 383, fcC.teal),
        ccDot(laCX(1) - 62, 325, fcC.teal),
        ccDot(laCX(1) - 62, 341, fcC.teal),
        ccTxt(laCX(1), 426, 'F · 7 outer electrons', 12, fcC.ink),
        ccBox(laX(2), 258, 200, 150, fcC.paper, fcC.sep, 10),
        ccTxt(laCX(2), 340, 'Cl', 20, fcC.ink, 'middle', '700'),
        ccTxt(laCX(2), 361, 'chlorine', 12, fcC.mid),
        ccDot(laCX(2), 289),
        ccDot(laCX(2) + 62, 325, fcC.teal),
        ccDot(laCX(2) + 62, 341, fcC.teal),
        ccDot(laCX(2) - 8, 383, fcC.teal),
        ccDot(laCX(2) + 8, 383, fcC.teal),
        ccDot(laCX(2) - 62, 325, fcC.teal),
        ccDot(laCX(2) - 62, 341, fcC.teal),
        ccTxt(laCX(2), 426, 'Cl · 7 outer electrons', 12, fcC.ink),
        ccTxt(380, 446, 'the convention: one single on each of the four sides first, then pair', 12.5, fcC.ink),
        ccTxt(380, 464, 'the singles are the hands an atom extends to partners', 12.5, fcC.ink),
      ]) },
    { kind: 'table', head: ['Element', 'Outer census', 'Lewis symbol (dots around the letter)', 'Valence count'], rows: [
      ['H', 'one electron, shell 1', 'one single dot', '1'],
      ['Na', 'one outer electron above (2,8)', 'one single dot', '1'],
      ['Mg', 'two outer electrons above (2,8)', 'two singles (a filled s pair, drawn apart by convention)', '2'],
      ['C', 'four outer electrons', 'four singles, one per side', '4'],
      ['N', 'five outer electrons', 'three singles + one pair', '5'],
      ['O', 'six outer electrons', 'two singles + two pairs', '6'],
      ['F', 'seven outer electrons', 'one single + three pairs', '7'],
      ['Cl', 'seven outer electrons, shell 3', 'one single + three pairs (the same face as F)', '7'],
    ] },
    { kind: 'para', text: 'Scan the pinned table’s valence column and the give/take geography of section 1 reappears in dots. One or two dots (Na, Mg): the givers, whose road is transfer — hand the whole outer census to a partner and expose the complete census beneath. Six or seven dots (O, F, Cl): the takers, whose road is taking or sharing enough singles to complete the sweep. Four dots (C): the pure middle, too far from both edges to transfer cheaply, so carbon’s road is sharing, almost always. The dot count IS the strategy; the octet rule reads it off without any experiment. That is the quiet magic of Lewis’s device: a drawing convention that doubles as a prediction machine.' },
    { kind: 'para', text: 'One more read before the portrait: the kernel/dot split is what makes the symbol honest. The inner electrons are not forgotten; they are out of the game — sealed inside the letter, already living in complete censuses of their own. Why do only the dots trade? Because every inner shell of every main-group atom is already at noble-census peace, with no vacancy a partner could fill and no surplus a partner would want; the outer census is the only census with both a gap and hands. A Lewis symbol is small precisely because it draws the electrons that CAN change hands and no others. When much later chapters strike the kernel itself with high-energy light and the inner shells finally answer, the game changes — but that is physics beyond the reach of any ordinary bond, and the dot convention draws exactly the ordinary game.' },
    { kind: 'para', text: 'The portrait below shows the device’s author. Gilbert Newton Lewis was, by every account, a chemist’s chemist — and the single idea his name now anchors is this lesson’s subject: that the bond is electrons shared in pairs, written as dots. His 1916 paper drew the first dot structures this book teaches; his name also anchors the electron-pair bond itself, the Lewis bond, and the Lewis acids and bases of a later chapter. When this lesson’s symbols feel too simple to be important, remember the portrait: a drawing simple enough for a school notebook turned out to organize all of structural chemistry.' },
    { kind: 'image', src: '/figures/foundation-chemistry/fchem-5-1-lewis.webp', alt: 'Black-and-white portrait of Gilbert Newton Lewis, the American chemist whose 1916 shared-electron-pair paper and dot symbols became the bookkeeping of the chemical bond', caption: 'Gilbert Newton Lewis — the chemist whose dots became chemistry’s electron bookkeeping. His 1916 paper proposed the shared-electron-pair picture of the bond, the idea the Lewis symbol draws one dot at a time.' },
    { kind: 'callout', tone: 'historical', title: '1916: the dots arrive', text: 'Lewis’s paper "The Atom and the Molecule" (1916) proposed the shared electron-pair bond, drawn on a cubical model of the atom; Irving Langmuir’s 1919 papers developed and popularized the picture so effectively that the register remembers the pair of them together — the Lewis–Langmuir theory of valence. The name octet came with the picture: eight as the filled outer census. One line of honesty travels with the story: Lewis knew the dots were bookkeeping, not mechanism — the quantum mechanics that explains WHY pairs and octets work was still a decade away, and this book’s own deeper chapters reopen the question exactly where Lewis left it.' },

    /* -------------------------------------------------------------- */
    /* Section 4 · The Octet's Honest Exceptions                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Octet’s Honest Exceptions' },
    { kind: 'para', text: 'A rule this useful earns its exceptions, and the octet’s are famous enough to anchor exam papers. Three families break the rule of eight, and all three live near the census shelf’s edges. The INCOMPLETE OCTETS: atoms that stop short of eight because they bring too few electrons to close the sweep. The EXPANDED OCTETS: atoms that sail past eight because their outer shell has room to spare. And the ODD-ELECTRON SPECIES: molecules whose total electron count is odd, so that no arrangement — however clever — can pair everything. Each family is a small, pinned census, and each teaches the same lesson: the octet rule predicts the strong majority of main-group structures, and it names its own failures precisely.' },
    { kind: 'para', text: 'Start with the shortfalls. Beryllium brings two outer electrons and, in beryllium chloride, ends with FOUR electrons around it — its own pair plus one shared pair from each of two chlorines, a census of 4 where the rule demanded 8. Boron brings three and, in boron trifluoride, ends with SIX around it — three shared pairs, a census of 6. Both central atoms are second-row elements: their shells are small, their valence counts are low, and completing an octet would demand more electron traffic than their thin outer censuses can pay for. The compounds exist and are stable — BeCl₂ and BF₃ are real, working chemicals — and that is the point: the octet rule is a strong tendency, not a prison. First-pass bookkeeping records the shortfall honestly: 4 around Be, 6 around B, incomplete.' },
    { kind: 'para', text: 'Now the overflows. Phosphorus brings five outer electrons and, in phosphorus pentachloride, shares one pair with each of five chlorines: 10 electrons around P — five of its own plus five shared pairs. Sulfur brings six and, in sulfur hexafluoride, shares with six fluorines: 12 around S. Both atoms stand in the third row, where the outer census of eight does NOT exhaust the shell — the third shell’s full capacity is eighteen seats (lesson 3.3’s $2n^2$ arithmetic at n = 3), and the extra room lets the shared pairs stack past the octet. Second-row atoms have no such room, which is why oxygen never expands but sulfur does: the shelf above the octet exists on row 3 and simply does not exist on row 2. The rule of eight is the row-2 story; row 3 can extend it.' },
    { kind: 'para', text: 'The third family fails differently: not by falling short or overflowing, but by being ODD. Nitric oxide, NO, carries eleven valence electrons — nitrogen’s five plus oxygen’s six, $5 + 6 = 11$. Eleven cannot be arranged entirely in pairs; however the dots are pushed, one electron must remain unpaired. Nitrogen dioxide, NO₂, carries seventeen (five plus twelve from two oxygens); chlorine dioxide, ClO₂, nineteen (seven plus twelve). The unpaired electron has a name — such species are RADICALS — and a consequence: an unpaired electron is a dangling hand, forever ready to grab a partner, which is why NO is so eagerly reactive. Odd-electron species cannot obey the octet rule even on paper; the census arithmetic forbids it before chemistry even begins.' },
    { kind: 'para', text: 'Put the three families side by side and the meta-lesson writes itself. The rule of eight fails low on row 2 (Be, B), fails high on row 3 (P, S), and fails odd wherever an odd census walks in (NO, NO₂, ClO₂). None of these failures is hidden or embarrassing; each is a PINNED census you can recite — 4, 6, 10, 12, 11, 17, 19 — and each marks where the first-pass bookkeeping hands off to the deeper theory this book builds later. When an examiner asks why BF₃ violates the octet rule, the full-mark answer has two moves: the census (six around boron, because boron brings only three) and the classification (an incomplete octet, a row-2 shortfall). Figure C strips the four headline electron counts onto one card row; the quiz and the exercises drill all seven.' },
    { kind: 'figure', caption: 'The exception census strip: electrons around the named central atom — BeCl₂ 4 and BF₃ 6 (incomplete octets), PCl₅ 10 and SF₆ 12 (expanded octets). Each light disc carries the count that breaks the rule of eight.', svg: fchemC(760, 300, 'Four exception cards: BeCl2 with 4 electrons around Be, BF3 with 6 around B, PCl5 with 10 around P, SF6 with 12 around S, each count on a light disc', [
        ccTxt(380, 36, 'the exception census strip: electrons around the central atom', 14, fcC.tealInk),
        ccBox(24, 58, 170, 200, fcC.paper, fcC.sep, 10),
        ccTxt(109, 88, 'BeCl₂', 15, fcC.ink, 'middle', '700'),
        ccTxt(109, 110, 'around Be', 12, fcC.mid),
        ccTxt(109, 140, 'Be', 18, fcC.ink, 'middle', '700'),
        ccCircle(109, 190, 19, fcC.white, fcC.amber, 2),
        ccTxt(109, 196, '4', 16, fcC.ink, 'middle', '700'),
        ccTxt(109, 236, 'incomplete octet', 12, fcC.orange),
        ccBox(210, 58, 170, 200, fcC.paper, fcC.sep, 10),
        ccTxt(295, 88, 'BF₃', 15, fcC.ink, 'middle', '700'),
        ccTxt(295, 110, 'around B', 12, fcC.mid),
        ccTxt(295, 140, 'B', 18, fcC.ink, 'middle', '700'),
        ccCircle(295, 190, 19, fcC.white, fcC.amber, 2),
        ccTxt(295, 196, '6', 16, fcC.ink, 'middle', '700'),
        ccTxt(295, 236, 'incomplete octet', 12, fcC.orange),
        ccBox(396, 58, 170, 200, fcC.panel2, fcC.orange, 10),
        ccTxt(481, 88, 'PCl₅', 15, fcC.ink, 'middle', '700'),
        ccTxt(481, 110, 'around P', 12, fcC.mid),
        ccTxt(481, 140, 'P', 18, fcC.ink, 'middle', '700'),
        ccCircle(481, 190, 19, fcC.white, fcC.orange, 2),
        ccTxt(481, 196, '10', 16, fcC.ink, 'middle', '700'),
        ccTxt(481, 236, 'expanded octet', 12, fcC.orange),
        ccBox(582, 58, 170, 200, fcC.panel2, fcC.orange, 10),
        ccTxt(667, 88, 'SF₆', 15, fcC.ink, 'middle', '700'),
        ccTxt(667, 110, 'around S', 12, fcC.mid),
        ccTxt(667, 140, 'S', 18, fcC.ink, 'middle', '700'),
        ccCircle(667, 190, 19, fcC.white, fcC.orange, 2),
        ccTxt(667, 196, '12', 16, fcC.ink, 'middle', '700'),
        ccTxt(667, 236, 'expanded octet', 12, fcC.orange),
        ccTxt(380, 286, 'the count is electrons AROUND the named central atom — one shared pair contributes two', 12.5, fcC.ink),
      ]) },
    { kind: 'callout', tone: 'exam', title: 'What the examiner asks about exceptions', text: 'The exception census is a memorise-and-justify item: name the species, give the count around the central atom, classify the family. The pinned seven: BeCl₂ 4 and BF₃ 6 (incomplete); PCl₅ 10 and SF₆ 12 (expanded); NO 11, NO₂ 17 and ClO₂ 19 (odd-electron radicals). Two traps recur: quoting a count for the WHOLE molecule instead of around the named central atom — PCl₅’s forty total electrons are not the answer, 10 around P is — and calling odd-electron species "expanded octets". Eleven is not more-than-eight in the rule’s sense; it is unpairable, a radical. Say the count, name the family, and the marks follow.' },

    /* -------------------------------------------------------------- */
    /* Section 5 · Why He₂ Does Not Exist                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Why He₂ Does Not Exist' },
    { kind: 'para', text: 'Helium sits at the rule’s edge and refuses every bond — and the census argument for why is the cleanest piece of logic in this chapter. A helium atom’s single shell is ALREADY complete: two electrons, the 1s pair, the census of a noble gas with nothing missing. To bond, an atom needs a vacancy — a gap between its census and a noble census that a partner’s electron can close. Helium has no gap. It cannot take an electron (nowhere to put it without opening a costly new shell), and it has nothing to give (handing over either electron would strip a complete shell). Two helium atoms meet, each complete, and each has precisely nothing to offer the other: no vacancy to fill, no surplus to share. The drive that pulls other atoms together — the energy payout of completing a census — simply does not exist here. He₂ is not unstable; it is UNMOTIVATED.' },
    { kind: 'para', text: 'Hydrogen makes the contrast perfect, because it is helium minus exactly one electron. Each H carries census 1, one short of the helium pair; two H atoms each contribute their single to one shared pair, and BOTH now count two — the helium census — around themselves. The vacancy exists, the sharing closes it, and the arrangement pays out energy (the pinned H–H bond energy of 436 kJ/mol is the payout’s size). The same logic ran the ladder in Figure A: hydrogen’s one dot is the whole story of hydrogen chemistry. One dot, one vacancy, one bond: H₂. No vacancy: no bond. The two lightest atoms, neighbours on the first row, split cleanly into the rule’s best case and its cleanest refusal.' },
    { kind: 'para', text: 'The refusal is as informative as the formation. He₂’s nonexistence is not a footnote; it is the rule’s control experiment — the one pair of atoms in which every driving term is absent by census arithmetic alone. Because the gap is zero, no amount of crowding, cooling or coaxing changes the first-pass verdict: the vacancies that bond formation is supposed to fill simply are not there. Notice what this buys the rule’s credibility: it predicts the strongest everyday molecule (H₂) and the cleanest non-molecule (He₂) from the same two questions — where is the vacancy, and can a shared pair close it? A bookkeeping scheme that answers both directions from one census gap has earned its place as the chapter’s working engine, and the quiz’s last item holds the misread up for inspection one more time.' },
    { kind: 'para', text: 'An honesty note in the book’s register: this census argument is the first-pass answer, and it is genuinely the right first pass — the vacancy logic predicts every hydride’s existence and helium’s silence. But the deeper bookkeeping, molecular-orbital theory, returns to this question later in the book and re-derives the result with sharper tools: it counts electrons in molecule-wide orbitals and shows that in He₂ the filling and the emptying balance to exactly zero bond order, while in H₂ the balance tips to one. Same verdict, deeper mechanism. When you meet that chapter, today’s argument still stands as the fast read; the MO book is the slow, exact read beneath it.' },
    { kind: 'callout', tone: 'warn', title: 'The misread: "helium wants eight"', text: 'The single most common octet-rule error is applying the rule to helium: "helium wants eight electrons like every noble gas, so He₂ fails because helium cannot reach eight." False, and in a specific way. Helium does NOT want eight: it is COMPLETE at two, its nearest noble census being itself. No vacancy means no drive, and no drive means no molecule — the rule predicts nonexistence, not frustration. Fix the misread by always asking the rule’s real question: what is the gap between this atom’s census and its NEAREST noble census? For helium the gap is zero, and a zero gap is the rule’s strongest possible verdict: nothing to do, nothing to bond.' },

    /* -------------------------------------------------------------- */
    /* Section 6 · Reading Bonds from Symbols                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Reading Bonds from Symbols' },
    { kind: 'para', text: 'Everything this lesson built — the census gap, the dot convention, the give/take geography — compresses into a three-line reading drill you can run on any pair of main-group atoms. Line one: write each Lewis symbol and its valence census. Line two: find each atom’s gap to its nearest noble census. Line three: close the gaps in the cheapest way the two censuses allow — transfer when a giver meets a taker, sharing when both need small credits. Figure B runs the machine on three pinned rows before you try it on anything new; the three worked reads below are the same machine at full length.' },
    { kind: 'figure', caption: 'The octet-gap machine on three pinned censuses: sodium gives one (transfer), chlorine takes or shares one (single share), oxygen shares two (double share) — one machine, three bond predictions.', svg: fchemC(760, 340, 'Three-row machine: element census cards for Na, Cl and O leading through gap statements to bond predictions NaCl, Cl2 and H2O', [
        ccTxt(380, 36, 'the octet-gap machine: census → gap → prediction', 14, fcC.tealInk),
        ccTxt(140, 64, 'element + census', 12, fcC.mid),
        ccTxt(400, 64, 'gap to the noble census', 12, fcC.mid),
        ccTxt(655, 64, 'bond prediction', 12, fcC.mid),
        ccBox(50, 80, 180, 62, fcC.paper, fcC.sep, 8),
        ccTxt(140, 104, 'Na', 14, fcC.ink, 'middle', '700'),
        ccTxt(140, 126, 'one outer electron', 12, fcC.mid),
        ccArrow(232, 111, 266, 111),
        ccBox(270, 80, 260, 62, fcC.panel, fcC.amber, 8),
        ccTxt(400, 104, 'give 1 → the outer shell empties', 12.5, fcC.ink),
        ccTxt(400, 126, 'the (2,8) beneath is complete — Na⁺', 12.5, fcC.ink),
        ccArrow(532, 111, 566, 111),
        ccBox(570, 80, 170, 62, fcC.panel2, fcC.orange, 8),
        ccTxt(655, 104, 'ionic: hand 1 to Cl', 12.5, fcC.ink),
        ccTxt(655, 126, 'Na⁺ · Cl⁻ → NaCl', 12.5, fcC.ink),
        ccBox(50, 160, 180, 62, fcC.paper, fcC.sep, 8),
        ccTxt(140, 184, 'Cl', 14, fcC.ink, 'middle', '700'),
        ccTxt(140, 206, 'one short of full', 12, fcC.mid),
        ccArrow(232, 191, 266, 191),
        ccBox(270, 160, 260, 62, fcC.panel, fcC.amber, 8),
        ccTxt(400, 184, 'needs 1 → 7 + 1 = 8', 12.5, fcC.ink),
        ccTxt(400, 206, 'the argon census (2,8,8)', 12.5, fcC.ink),
        ccArrow(532, 191, 566, 191),
        ccBox(570, 160, 170, 62, fcC.panel2, fcC.orange, 8),
        ccTxt(655, 184, 'take or share 1', 12.5, fcC.ink),
        ccTxt(655, 206, 'NaCl · Cl₂ · HCl', 12.5, fcC.ink),
        ccBox(50, 240, 180, 62, fcC.paper, fcC.sep, 8),
        ccTxt(140, 264, 'O', 14, fcC.ink, 'middle', '700'),
        ccTxt(140, 286, 'two short of full', 12, fcC.mid),
        ccArrow(232, 271, 266, 271),
        ccBox(270, 240, 260, 62, fcC.panel, fcC.amber, 8),
        ccTxt(400, 264, 'needs 2 → 6 + 2 = 8', 12.5, fcC.ink),
        ccTxt(400, 286, 'the neon census (2,8)', 12.5, fcC.ink),
        ccArrow(532, 271, 566, 271),
        ccBox(570, 240, 170, 62, fcC.panel2, fcC.orange, 8),
        ccTxt(655, 264, 'share 2 with two H', 12.5, fcC.ink),
        ccTxt(655, 286, 'H₂O, two lone pairs left', 12.5, fcC.ink),
        ccTxt(380, 326, 'one machine, three outputs: transfer, single share, double share', 12.5, fcC.ink),
      ]) },
    { kind: 'para', text: 'READ ONE, the ionic preview: sodium meets chlorine. Sodium’s symbol carries one dot — census 1, with the census beneath its outer shell already complete at (2,8). Chlorine’s carries seven — census 7, one short of (2,8,8). The cheapest closure is a handoff: sodium gives its single to chlorine, and both atoms land on noble censuses simultaneously — sodium at neon’s (2,8) as Na⁺, chlorine at argon’s (2,8,8) as Cl⁻. Opposite charges now attract, and the ionic road begins; the full ledger of what that attraction pays — the lattice enthalpy, the −411 kJ/mol formation energy of NaCl — is the coming lesson’s arithmetic. For now, bookkeeping’s verdict is enough: the transfer closes both gaps at once, which is why it happens.' },
    { kind: 'para', text: 'READ TWO, the single share: two chlorine atoms meet. Both carry census 7, both one short — and there is no giver in sight, no atom with a spare electron to hand over. When givers are unavailable, takers pair with takers: each chlorine extends its single, the two singles pair up into one SHARED pair sitting between the letters, and each atom counts the shared pair as its own. Both censuses close at eight ($7 + 1$), the shared pair is the covalent bond, and Cl₂ is the molecule every structure lesson uses as its first example. Notice the bookkeeping symmetry the transfer read lacked: here NEITHER atom gives anything up permanently — each lends one electron to a pair both own.' },
    { kind: 'para', text: 'READ THREE, the double share: hydrogen meets oxygen. Oxygen’s symbol shows six dots — two singles, two pairs — census 6, a gap of two. Hydrogen shows one — census 1, one short of the helium pair. Oxygen needs two credits; each hydrogen can supply exactly one; so oxygen extends both of its singles, pairing one with each of two hydrogens. Two shared pairs form, and the count closes on both sides at once: oxygen reads $6 + 2 = 8$ (two bond pairs, two lone pairs), and each hydrogen reads its helium pair of 2. That molecule is water — the pinned H₂O census of 8 — and its two leftover pairs are not trivia: they are the crowded negative side of the molecule that later lessons use to explain water’s shape and its hydrogen-bonding habits. The exercise set rebuilds this read step by step with the full dot ladder.' },
    { kind: 'example', title: 'Three gap-reads on new pairs', steps: [
      'Magnesium meets oxygen. Mg carries two dots (census 2, complete shell beneath); O carries six (gap 2). Transfer: Mg hands both outer electrons over — Mg²⁺ at (2,8) beneath, O²⁻ at (2,8) complete. Both noble censuses close at once: the ionic road, MgO.',
      'Hydrogen meets chlorine. H census 1 (gap 1 to the helium pair); Cl census 7 (gap 1 to argon). Neither side is a cheap giver, so they share: one bond pair, H reads 2, Cl reads 8. That is HCl — and the pair sits slightly closer to chlorine than to hydrogen, an unequal sharing this chapter prices later.',
      'Carbon meets hydrogen. C carries four singles (census 4, gap 4); H carries one (gap 1). Carbon extends all four singles, pairing with four hydrogens: four shared pairs, C reads 8, each H reads 2. That is CH₄ — the pinned census of 8 — and four hands is why carbon builds four-link cages, the skeleton of all organic chemistry.',
    ], answer: 'MgO by double transfer; HCl by single share; CH₄ by four-way share — the gap machine names the road, and the octet rule closes every census.' },
    { kind: 'para', text: 'Sharpen the read with one distinction the machine cannot make alone. HCl and Cl₂ close the same censuses with the same single shared pair — H reads its helium pair in both, each Cl reads eight in both — yet the two molecules are not the same thing, because the census machine is silent on where the shared pair chooses to sit. The pinned electronegativity gaps say it: Cl₂’s gap is 0 (identical atoms, an even bet), while HCl’s is 0.9 (chlorine pulls the pair slightly toward itself). Same bookkeeping, different molecule — and that is exactly why the chapter continues: census closure is the first pass, and the lessons ahead price the lopsidedness, the shapes and the strengths that the dots alone do not carry.' },
    { kind: 'para', text: 'The drill generalizes, and that is the lesson’s real deliverable. Any main-group pair you can draw symbols for, the machine reads: symbols, gaps, closure. The rest of the chapter deepens each road — the ionic road’s lattices and enthalpies, the covalent road’s shapes and polarities — and every one of those lessons begins exactly here: write the symbols, count the gap, close the census. The octet rule is not the deepest statement of why atoms bond; it is the sharpest first pass, and a first pass you can now run in three lines is worth more, on every exam and every unfamiliar molecule, than a deep theory you cannot yet carry.' },

    { kind: 'quiz', items: [
      { q: 'Two layers explain why atoms bond. Which statement is the honest PAIRING of them?', options: ['Atoms bond to obey the octet rule, which is a law of physics about the number eight', 'The bonded arrangement with complete noble-gas censuses sits lower in energy, and the census bookkeeping is the shorthand that predicts it', 'Atoms bond because sharing electrons creates magnetism between the kernels', 'Atoms bond to use up spare protons that would otherwise attract each other'], answer: 1, explain: 'The energy layer is the cause — bond formation releases energy (the H₂ + Cl₂ ledger closes at −184 kJ per equation) — and the octet census is the reliable bookkeeping signpost of which arrangements pay out. The octet rule is not a physics law about eight; that is the misread section 2 warns about, and the other two options invent forces nobody measures.' },
      { q: 'Chlorine’s Lewis symbol shows seven dots. How many electrons must it take or share to reach the nearest noble census, and which census is that?', options: ['Three — to complete a census of ten', 'Seven — the dots themselves are the gap', 'One — reaching the argon census (2,8,8)', 'Zero — chlorine is already a noble gas'], answer: 2, explain: 'Chlorine’s outer census is 7, so the gap is $8 - 7 = 1$: one taken electron makes Cl⁻ at argon’s (2,8,8), or one shared pair closes the same census in Cl₂ or HCl. "Seven" confuses the dot count with the gap, "three" invents a census of ten, and "zero" is helium’s verdict, not chlorine’s.' },
      { q: 'How many electrons surround the central atom in SF₆, and what is the classification?', options: ['Twelve — an expanded octet, allowed because the third shell has room past eight', 'Eight — a normal octet, since sulfur shares only four pairs', 'Six — an incomplete octet, because fluorine hoards the electrons', 'Ten — an odd-electron census with one electron unpaired'], answer: 0, explain: 'Sulfur brings six outer electrons and shares one pair with each of six fluorines: $6 + 6 = 12$ around S, the expanded-octet signature. The third shell’s capacity (eighteen by the 2n² arithmetic) is what licenses the overflow on row 3 — row-2 oxygen has no such room. "Ten" also miscounts, and odd-electron radicals like NO are a different family entirely.' },
      { q: 'Why is BeCl₂ called an incomplete-octet exception?', options: ['Because the chlorine atoms run out of electrons to share', 'Because beryllium ends with twelve electrons around it', 'Because the molecule carries an odd total of valence electrons', 'Because beryllium stops at four electrons around it — its own pair plus one shared pair from each chlorine'], answer: 3, explain: 'Beryllium brings only two outer electrons, so BeCl₂ closes with a census of 4 around Be — two from its own pair plus two from the two shared pairs — far short of eight. That is the incomplete family, a row-2 shortfall; the odd-electron family (NO, NO₂, ClO₂) is about unpairable ODD counts, and nothing here is odd.' },
      { q: 'He₂ does not form. Which census statement is the correct reason?', options: ['Each helium atom is already complete at two — there is no vacancy to fill, so nothing drives the bond', 'Each helium atom wants eight electrons and cannot get them from another helium', 'Two complete atoms repel because their electron clouds are both negatively charged', 'A helium atom would need to give away both electrons, which costs more than any bond pays'], answer: 0, explain: 'Helium’s nearest noble census is itself: complete at the 1s pair. Bonding needs a gap between an atom’s census and a noble census, and helium’s gap is zero — no vacancy, no sharing, no payout, no molecule. "Helium wants eight" is the classic misread: the two-electron census is helium’s DESTINATION, not a shortfall, and H₂ works precisely because hydrogen is one short of that same pair.' },
    ] },

    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Water is H₂O. Build its Lewis dot structure from the Lewis symbols, and show by counting that oxygen reaches an octet while each hydrogen reaches the helium pair.', solution: [
          'Write the symbols first: O carries six dots (two singles, two pairs); each H carries one single.',
          'Count the census: $6 + 1 + 1 = 8$ electrons in play — even, so a fully paired arrangement is possible.',
          'O needs 2 to reach 8 and each H needs 1 to reach 2, so oxygen extends both of its singles, pairing one with each hydrogen.',
          'Check the finished structure: two bond pairs sit between O and the two H; O’s original two pairs remain as lone pairs. Oxygen counts $4 + 4 = 8$ (four shared electrons, four lone); each hydrogen counts the shared pair as 2 — the helium census.',
        ], answer: 'H₂O: two O–H bond pairs plus two lone pairs on oxygen — O reads 8, each H reads 2.', figures: [{ caption: 'The H₂O dot-construction ladder in three steps: count oxygen’s six, invite the two hydrogens carrying one each, then share — two bond pairs plus two lone pairs close oxygen’s census at eight and each hydrogen’s at two.', svg: fchemC(760, 300, 'Three-step ladder: oxygen with six dots, oxygen plus two hydrogen symbols, then the shared structure with two bond pairs and two lone pairs', [
              ccTxt(380, 34, 'building H₂O from Lewis symbols: count → invite → share', 14, fcC.tealInk),
              ccBox(18, 56, 224, 180, fcC.paper, fcC.sep, 8),
              ccTxt(130, 76, 'STEP 1 · count', 12.5, fcC.mid),
              ccTxt(130, 148, 'O', 18, fcC.ink, 'middle', '700'),
              ccDot(122, 110, fcC.teal), ccDot(138, 110, fcC.teal),
              ccDot(84, 144, fcC.teal), ccDot(84, 156, fcC.teal),
              ccDot(176, 148), ccDot(130, 182),
              ccTxt(130, 214, 'O brings 6 — two singles ready', 12, fcC.ink),
              ccArrow(244, 146, 266, 146),
              ccBox(268, 56, 224, 180, fcC.paper, fcC.sep, 8),
              ccTxt(380, 76, 'STEP 2 · invite', 12.5, fcC.mid),
              ccTxt(380, 148, 'O', 18, fcC.ink, 'middle', '700'),
              ccDot(372, 110, fcC.teal), ccDot(388, 110, fcC.teal),
              ccDot(334, 144, fcC.teal), ccDot(334, 156, fcC.teal),
              ccDot(426, 148), ccDot(380, 182),
              ccTxt(302, 110, 'H', 16, fcC.ink, 'middle', '700'), ccDot(302, 92),
              ccTxt(458, 110, 'H', 16, fcC.ink, 'middle', '700'), ccDot(458, 92),
              ccTxt(380, 214, 'each H is 1 short of helium', 12, fcC.ink),
              ccArrow(494, 146, 516, 146),
              ccBox(518, 56, 224, 180, fcC.paper, fcC.sep, 8),
              ccTxt(630, 76, 'STEP 3 · share', 12.5, fcC.mid),
              ccTxt(630, 148, 'O', 18, fcC.ink, 'middle', '700'),
              ccTxt(556, 104, 'H', 16, fcC.ink, 'middle', '700'),
              ccTxt(704, 104, 'H', 16, fcC.ink, 'middle', '700'),
              ccLine(612, 136, 570, 116), ccDot(599, 130, fcC.amber), ccDot(587, 124, fcC.amber),
              ccLine(648, 136, 690, 116), ccDot(661, 130, fcC.amber), ccDot(673, 124, fcC.amber),
              ccDot(588, 152, fcC.teal), ccDot(588, 164, fcC.teal),
              ccDot(622, 182, fcC.teal), ccDot(638, 182, fcC.teal),
              ccTxt(630, 214, 'O reads 8; each H reads 2', 12, fcC.ink),
              ccTxt(380, 272, 'each shared pair counts for both atoms — O reads 4 shared + 4 lone = 8, each H reads 2', 12.5, fcC.ink),
            ]) }] },
        { q: 'Write the Lewis symbols of Na, Mg, C and F, and state the valence census each symbol encodes.', solution: [
          'Na: one outer electron above the complete (2,8) — one single dot; valence census 1, a giver.',
          'Mg: two outer electrons above (2,8) — two singles drawn apart by convention; census 2, also a giver.',
          'C: four outer electrons, no pairs yet — four singles, one per side; census 4, the sharer with four hands.',
          'F: seven outer electrons — one single plus three pairs; census 7, one short of full, a taker. The dot count IS the strategy: few dots give, many dots take, four dots share.',
        ], answer: 'Na 1, Mg 2, C 4, F 7 — few dots give, many dots take, four dots share.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Show the electron transfer when sodium meets chlorine: write both Lewis symbols, the transfer, and the noble census each ion lands on.', solution: [
          'Symbols: Na carries one single dot (census 1 above a complete (2,8)); Cl carries seven dots (census 7, one short of (2,8,8)).',
          'The cheapest closure is a handoff: Na gives its single to Cl — Na now reads (2,8) complete below an empty outer shell, and Cl now reads $7 + 1 = 8$.',
          'Name the ions: Na⁺ (neon’s census beneath) and Cl⁻ (argon’s census complete). Both gaps closed by one transfer.',
          'Opposite charges then hold the pair together in the lattice — the ionic road, whose full ledger the next lesson prices. Check: electrons are conserved — one dot moved, none vanished.',
        ], answer: 'Na gives 1 → Na⁺ at (2,8); Cl takes 1 → Cl⁻ at (2,8,8); the transfer closes both noble censuses at once.' },
        { q: 'BF₃ is a real, stable molecule that breaks the octet rule. Count the electrons around boron, and explain which exception family it belongs to and why.', solution: [
          'Boron brings three outer electrons — three singles, one per side (its pinned valence count).',
          'Three fluorines each carry seven dots (one single, three pairs) and extend their singles to pair with boron.',
          'Three shared pairs form: around B the count is six — three shared pairs carrying three electrons from boron and three from the fluorines — two short of an octet.',
          'Classification: an INCOMPLETE octet, a row-2 shortfall — boron’s thin census cannot pay for more bonding. The molecule exists anyway, which shows the rule is a strong tendency, not a prison; the deeper books explain why the shortfall is tolerated.',
        ], answer: '6 electrons around B (three shared pairs) — an incomplete octet, caused by boron’s valence census of 3.' },
      ] },
      { level: 'L5', questions: [
        { q: 'NO (nitric oxide) exists and is reactive. Run the full census: total valence electrons, why no dot arrangement can close both octets, and what such species are called. Where do NO₂ and ClO₂ sit on the same list?', solution: [
          'Count the census: N brings 5, O brings 6, so NO carries $5 + 6 = 11$ valence electrons.',
          'Ask the pairing question: 11 is ODD, so an all-pairs arrangement is arithmetically impossible — pairs consume electrons two at a time, and eleven cannot divide into pairs.',
          'The best structures leave one electron unpaired somewhere in the molecule; that dangling hand grabs partners eagerly, which is why NO is so reactive.',
          'Name the family: odd-electron species, or radicals. The pinned list also carries NO₂ ($5 + 12 = 17$) and ClO₂ ($7 + 12 = 19$) — the same odd-count logic at 17 and 19.',
        ], answer: 'NO: 11 valence electrons, odd and unpairable — one electron stays unpaired, so NO is a radical; NO₂ (17) and ClO₂ (19) sit on the same list.', figures: [{ caption: 'The NO census strip: nitrogen brings five, oxygen brings six, and eleven is odd — no arrangement of pairs can close both octets, so one electron stays unpaired and NO is a radical.', svg: fchemC(760, 250, 'Census strip: N brings 5 plus O brings 6 equals 11 total, one electron unpaired, NO is a radical', [
              ccTxt(380, 34, 'the NO census: five plus six is eleven — an odd number', 14, fcC.tealInk),
              ccBox(30, 58, 170, 110, fcC.paper, fcC.sep, 8),
              ccTxt(115, 108, 'N', 18, fcC.ink, 'middle', '700'),
              ccTxt(115, 140, 'brings 5 outer electrons', 12, fcC.mid),
              ccTxt(218, 118, '+', 16, fcC.ink, 'middle', '700'),
              ccBox(246, 58, 170, 110, fcC.paper, fcC.sep, 8),
              ccTxt(331, 108, 'O', 18, fcC.ink, 'middle', '700'),
              ccTxt(331, 140, 'brings 6 outer electrons', 12, fcC.mid),
              ccArrow(424, 113, 462, 113),
              ccCircle(510, 113, 24, fcC.panel, fcC.amber, 2),
              ccTxt(510, 119, '11', 18, fcC.ink, 'middle', '700'),
              ccTxt(510, 152, 'total', 12, fcC.mid),
              ccArrow(544, 113, 582, 113),
              ccBox(590, 58, 150, 110, fcC.panel2, fcC.orange, 8),
              ccTxt(665, 88, 'one electron stays', 12.5, fcC.ink),
              ccTxt(665, 112, 'unpaired → a radical', 12.5, fcC.ink),
              ccTxt(665, 140, 'why NO reacts', 12, fcC.tealInk),
              ccTxt(380, 222, 'an even census pairs completely; eleven cannot — the odd electron makes NO restless', 12.5, fcC.ink),
            ]) }] },
        { q: 'Contrast H₂ and He₂ in the octet bookkeeping: why does one form and the other never does? State what the deeper molecular-orbital treatment later re-derives.', solution: [
          'H carries census 1: one short of the helium pair — a real vacancy. Two H atoms pool their singles into one shared pair, and each then counts 2, the noble census: the drive exists and pays out (the pinned H–H bond energy is 436 kJ/mol).',
          'He carries census 2: ALREADY the noble census — no vacancy below, no surplus above. A second He offers nothing the first can accept, and vice versa.',
          'The drive is therefore zero: no gap to close means no energy payout means no molecule. He₂ is unmotivated, not merely unstable.',
          'Deeper bookkeeping: molecular-orbital theory re-derives the same verdict by counting molecule-wide orbitals — He₂ balances to zero bond order while H₂ tips to one. Same conclusion, exact mechanism.',
        ], answer: 'H₂: vacancy + shared pair + payout — it forms; He₂: census complete at 2, zero gap, zero drive — it never forms.' },
      ] },
    ] },
  ],
}

export const lessonFchem502: Lesson = {
  id: 'fchem-ionic-dress',
  number: '5.2',
  title: 'The Ionic Dress',
  concepts: ['ionic bond', 'electron transfer', 'cation', 'anion', 'crystal lattice', 'lattice enthalpy', 'Born-Haber cycle', 'Fajans polarisation', 'brittle cleavage', 'molten conduction'],
  objectives: [
    'Trace the transfer trade: sodium hands its single outer electron to chlorine, and both ions land on complete noble censuses (Na⁺ at (2,8), Cl⁻ at (2,8,8)) in one move',
    'Explain why the formula NaCl is a census ratio of an infinite three-dimensional lattice and not a molecule, with each Na⁺ surrounded by six Cl⁻ and each Cl⁻ by six Na⁺',
    'Run the Born-Haber audit line by line — sub 108.4 + ionisation 496 + ½D 121 + electron affinity −348.6 + lattice −788.0 = −411.2 kJ/mol against the measured −411 — and name which term dominates',
    'Read the property ladder honestly: NaCl melts at 1074 K and boils at 1686 K while Cl₂ melts at 172 K — a 902 K gap that splits the ionic register from the molecular one',
    'Apply the charge-and-size pricing rule: KCl (r₀ 314 pm) releases 715 kJ/mol against NaCl (r₀ 276 pm) at 788, and MgO with charge product 4 releases far more — while marking honestly where the crude model overshoots',
  ],
  prerequisites: ['fchem-octet-rule'],
  sources: ['ncert-class11-chem-bonding', 'jdlee-concise-inorganic'],
  blocks: [

    /* -------------------------------------------------------------- */
    /* Section 1 · The Transfer Trade                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Transfer Trade' },
    { kind: 'para', text: 'Lesson 5.1 left you with a machine: count the outer census, find the gap to the nearest noble census, close the gap. This lesson runs the machine on the fastest route it knows — outright transfer. Sodium arrives with the census (2,8,1): a complete inner (2,8) and a lone outer electron with nowhere useful to sit. Chlorine arrives with (2,8,7): one seat short of the full outer eight. The cheapest closure for BOTH atoms is a single handoff — sodium gives its one outer electron away and reads the complete (2,8) of neon underneath; chlorine takes that electron into its seven and reads the complete (2,8,8) of argon. One dot moves; two noble censuses close at once. That double closure is why the transfer route pays out so heavily, and why sodium and chlorine react so violently when they first meet.' },
    { kind: 'para', text: 'After the handoff, the atoms are no longer atoms — they are IONS. Sodium, having lost one negative electron while its eleven protons stayed put, carries a net charge of +1: the cation Na⁺. Chlorine, having gained it, carries −1: the anion Cl⁻. The superscripts record the arithmetic — Na has 11 protons and 10 electrons, so $11 - 10 = +1$; Cl has 17 protons and 18 electrons, so $17 - 18 = -1$. And opposite charges attract with a force Coulomb described long before anyone knew what an electron was: the attraction grows with the size of the charges and shrinks with the square of the distance between them. That electrostatic pull IS the ionic bond. No electrons are being shared here; the glue is not a pair parked between two atoms but the raw +1-pulls-−1 attraction of two bodies carrying opposite charge. Figure A draws the whole trade — the two Lewis symbols, the handoff, and the bracket notation chemists use to show where each electron census ended.' },
    { kind: 'para', text: 'The bracket notation deserves one careful read, because it encodes the bookkeeping. Inside each square bracket stands the Lewis symbol of the ION: for Na⁺, the letter with NO dots, because the outer shell is now empty — the complete (2,8) beneath is the kernel, untouchable; for Cl⁻, the letter with EIGHT dots, four pairs filling all four sides, the complete (2,8,8) drawn out. The charge sits outside the bracket as a superscript, and the brackets themselves mean: this census is complete, this ion is finished, nothing more trades. Read the pair together — [Na]⁺ [Cl]⁻ with the eight dots — and you are reading the entire transaction in one line: one electron moved left-to-right, both censuses closed, both charges fixed. Every ionic formula you will ever write is an audit of that same ledger at scale.' },
    { kind: 'figure', caption: 'The transfer trade, end to end: sodium (census 1) hands its single outer dot to chlorine (census 7); Na⁺ lands on the neon census (2,8), Cl⁻ on the argon census (2,8,8), and the bracket notation below records the finished bookkeeping — empty bracket for Na⁺, eight dots for Cl⁻, charges outside.', svg: fchemD(760, 440, 'Sodium hands one outer electron to chlorine; Na plus lands on the neon census 2,8; Cl minus lands on the argon census 2,8,8; bracket notation below shows empty bracket Na plus and eight dots on Cl minus', [
        cdTxt(380, 30, 'the transfer trade: one dot moves, two noble censuses close', 14, fcD.tealInk),
        cdTxt(380, 50, 'sodium is the giver (census 1); chlorine is the taker (census 7)', 12, fcD.mid),
        cdBox(40, 70, 220, 170, fcD.paper, fcD.sep, 10),
        cdDot(150, 104, fcD.orange),
        cdTxt(150, 138, 'Na', 22, fcD.ink, 'middle', '700'),
        cdTxt(150, 196, 'census 1 — a giver', 12.5, fcD.ink),
        cdTxt(150, 218, 'gives 1 → outer shell empties', 12, fcD.mid),
        cdBox(500, 70, 220, 170, fcD.paper, fcD.sep, 10),
        cdDot(610, 103, fcD.orange),
        cdDot(596, 128, fcD.orange), cdDot(582, 128, fcD.orange),
        cdDot(624, 128, fcD.orange), cdDot(638, 128, fcD.orange),
        cdDot(610, 152, fcD.orange), cdDot(610, 166, fcD.orange),
        cdTxt(610, 138, 'Cl', 22, fcD.ink, 'middle', '700'),
        cdTxt(610, 196, 'census 7 — a taker', 12.5, fcD.ink),
        cdTxt(610, 218, 'takes 1 → outer shell full', 12, fcD.mid),
        cdArrow(282, 150, 478, 150, fcD.orange, 2.2),
        cdTxt(380, 132, 'one electron transferred', 12.5, fcD.ink),
        cdTxt(380, 176, 'Coulomb pull then holds Na⁺ to Cl⁻', 12, fcD.orange),
        cdTxt(380, 280, 'the bracket notation: the censuses after the trade', 13, fcD.tealInk),
        cdBox(120, 296, 170, 100, fcD.panel, fcD.orange, 8),
        cdTxt(205, 330, '[Na]⁺', 17, fcD.ink, 'middle', '700'),
        cdTxt(205, 356, 'no dots — outer shell empty', 12, fcD.ink),
        cdTxt(205, 378, 'reads (2,8): neon, complete', 12, fcD.tealInk),
        cdBox(310, 296, 170, 100, fcD.panel, fcD.teal, 8),
        cdTxt(395, 330, '[Cl]⁻', 17, fcD.ink, 'middle', '700'),
        cdTxt(395, 356, 'eight dots, four pairs', 12, fcD.ink),
        cdTxt(395, 378, 'reads (2,8,8): argon, complete', 12, fcD.tealInk),
        cdBox(500, 296, 200, 100, fcD.panel2, fcD.sep, 8),
        cdTxt(600, 326, 'the glue afterwards:', 12, fcD.ink),
        cdTxt(600, 348, 'the +1 pulls the −1', 12.5, fcD.orange),
        cdTxt(600, 372, 'no sharing — pure attraction', 12, fcD.mid),
        cdTxt(380, 424, 'one dot moves; both censuses close; the charge difference does the holding', 12.5, fcD.ink),
      ]) },

    /* -------------------------------------------------------------- */
    /* Section 2 · The Lattice Is the Real Product                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Lattice Is the Real Product' },
    { kind: 'para', text: 'Here comes the misread this lesson exists to kill: the picture of a "NaCl molecule" — one sodium ion bonded to one chlorine ion, floating as a discrete pair the way one O₂ molecule floats beside another. No such object exists. When sodium burns in chlorine, the product is a CRYSTAL: a rigid, three-dimensional array in which Na⁺ and Cl⁻ ions alternate in every direction, each cation parked among six anions and each anion among six cations. Count a single Na⁺ ion\u2019s neighbours in Figure C: two along the row, two down the column, and — off the plane of the drawing — one above and one below. Six in all. The same count runs for every Cl⁻. Nobody in the crystal can say which partner "belongs" to which; the attraction is collective, from every ion to all its opposite neighbours at once.' },
    { kind: 'image', src: '/figures/foundation-chemistry/fchem-5-2-halite.webp', alt: 'A cluster of translucent cubic halite rock-salt crystals, each face a flat square — the macroscopic shape that the invisible alternating lattice of sodium and chlorine ions builds up at the atomic scale', caption: 'Halite, rock salt: the cubic crystal faces you can hold are the macroscopic shadow of the alternating Na⁺/Cl⁻ lattice drawn in Figure C — the lattice is the product; the cube is its receipt.' },
    { kind: 'para', text: 'So what does the formula NaCl mean, if not one molecule? It is a CENSUS RATIO. Walk anywhere through the infinite crystal and count: for every sodium ion there is exactly one chlorine ion — the ratio 1:1 holds over the whole crystal no matter how far you walk, because each ion of one kind is surrounded by exactly six of the other and the accounting must balance. The formula records that ratio, nothing more. The same logic gives CaF₂ its 1:2 and MgCl₂ its 1:2: the subscripts are the charge-balance arithmetic made visible (section 6 runs the magnesium case line by line). This is why ionic formulas carry no "molecular mass" talk at school depth — we speak instead of formula units — and why the crystal, not the pair, is the honest product of every transfer reaction. The halite crystal in the photograph above grew cubic for exactly this reason: the alternating six-around-six arrangement repeats as a cube at every scale, from a grain of salt to a geological seam.' },
    { kind: 'para', text: 'The lattice also explains where the energy went. Pulling an electron off sodium and pressing the resulting ions into the array releases an enormous total: the LATTICE ENTHALPY, defined as the energy released when one mole of the crystal forms from one mole of gaseous Na⁺ and one mole of gaseous Cl⁻ — for NaCl, the pinned figure is 788 kJ/mol. (Some books define the same quantity in reverse, as the energy needed to tear the lattice apart; check which sign convention a given question uses before you answer.) Lattice enthalpy is the dress\u2019s price tag: it is the single largest term in the whole formation ledger, and section 3 audits exactly how it dominates. The deeper point to carry: the ionic bond is not one bond but a NETWORK of attractions, and the network\u2019s total — not any single pair\u2019s — is what the calorimeter measures.' },
    { kind: 'callout', tone: 'insight', title: 'The lattice is the product — say it twice', text: 'Every wrong ionic answer at exam time traces back to one slip: treating NaCl as a molecule with a single bond. The truth: the product of the transfer trade is an infinite alternating array, each ion six-coordinate, the formula a 1:1 census ratio, and the measured energy (788 kJ/mol for NaCl) is the WHOLE network\u2019s release, not one pair\u2019s. When a question asks "why is the lattice enthalpy so large", it is asking about the network — billions of attractions summed — never about one Na-Cl pair.' },

    /* -------------------------------------------------------------- */
    /* Section 3 · Born-Haber: Auditing the Lattice                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Born-Haber: Auditing the Lattice' },
    { kind: 'para', text: 'Hess\u2019s law — lesson 2.4\u2019s result that enthalpy changes are path-independent — earns its keep here. The formation of NaCl from its elements has one measured value, ΔHf = −411 kJ/mol; but you can also walk the SAME overall change along a made-up staircase of steps that are each individually measurable. The staircase is the Born-Haber cycle, and it is the examiner\u2019s favourite audit because every stair is a different, named process. Stair one: SUBLIMATION — vaporise one mole of solid sodium into gaseous atoms, +108.4 kJ. Stair two: IONISATION — strip the outer electron off each gaseous Na atom, +496 kJ. Stair three: DISSOCIATION — split one mole of Cl₂ molecules into two moles of Cl atoms; the bond energy is 242 kJ per mole of Cl₂, so half a mole\u2019s worth of splitting costs +121 kJ. Stair four: ELECTRON AFFINITY — each gaseous Cl atom takes the electron, releasing 348.6 kJ, so the stair reads −348.6. Stair five: LATTICE FORMATION — the gaseous ions condense into the crystal, releasing 788.0 kJ, the stair reading −788.0. Sum the staircase and compare with the direct path.' },
    { kind: 'para', text: 'The sum closes, as it must: $108.4 + 496 + 121 - 348.6 - 788.0 = -411.2$ kJ/mol, against the measured −411 — agreement to within a rounding, which is exactly what a first-pass census treatment should deliver. Figure B draws the five stairs as a bar ladder from the zero line, with the running total carried under each bar so you can watch the ledger close: +108.4, then +604.4 after ionisation, +725.4 after dissociation, back down to +376.8 after electron affinity, and finally to −411.2 when the lattice stair lands. Two reads come free. First, the lattice stair (−788.0) is by far the largest single term — the network release of section 2 is what pulls the whole ledger negative. Second, the two biggest POSITIVE stairs (ionisation +496, sublimation +108.4) are the price of making the free ions; the cycle exists precisely because the lattice payout must cover that price with change to spare. If a hypothetical lattice were weaker — say KCl\u2019s 715 — the ledger would close less comfortably, and section 5 prices exactly that comparison.' },
    { kind: 'figure', caption: 'The Born-Haber audit for NaCl as a bar ladder from the zero line: sub 108.4, ionisation 496, ½D 121, electron affinity −348.6, lattice −788.0. The running total walks +108.4 → +604.4 → +725.4 → +376.8 → −411.2 kJ/mol, closing against the measured ΔHf of −411.', svg: fchemD(760, 600, 'Born-Haber bar ladder for NaCl: five bars 108.4, 496, 121, minus 348.6 and minus 788.0 from a zero line, running total ending at minus 411.2', [
        cdTxt(380, 28, 'the Born-Haber audit: five stairs, one ledger', 14, fcD.tealInk),
        cdTxt(380, 48, 'each bar is one measurable step; the staircase total must equal the direct path', 12, fcD.mid),
        cdLine(40, 240, 720, 240, fcD.mid, 2),
        cdTxt(30, 244, '0', 12, fcD.mid, 'end'),
        cdBox(bhX(0), 240 - bhH(108.4), 90, bhH(108.4), fcD.panel, fcD.amber, 4),
        cdTxt(bhX(0) + 45, 240 - bhH(108.4) - 10, '+108.4', 12, fcD.ink),
        cdBox(bhX(1), 240 - bhH(496), 90, bhH(496), fcD.panel2, fcD.orange, 4),
        cdTxt(bhX(1) + 45, 240 - bhH(496) - 10, '+496', 12, fcD.ink),
        cdBox(bhX(2), 240 - bhH(121), 90, bhH(121), fcD.panel, fcD.amber, 4),
        cdTxt(bhX(2) + 45, 240 - bhH(121) - 10, '+121', 12, fcD.ink),
        cdBox(bhX(3), 240, 90, bhH(348.6), fcD.panel, fcD.teal, 4),
        cdTxt(bhX(3) + 45, 240 + bhH(348.6) + 18, '−348.6', 12, fcD.ink),
        cdBox(bhX(4), 240, 90, bhH(788), fcD.panel2, fcD.teal, 4),
        cdTxt(bhX(4) + 45, 240 + bhH(788) + 18, '−788.0', 12, fcD.ink),
        cdTxt(bhX(0) + 45, 232, 'sub', 12.5, fcD.ink),
        cdTxt(bhX(1) + 45, 232, 'ionise', 12.5, fcD.ink),
        cdTxt(bhX(2) + 45, 232, '½D', 12.5, fcD.ink),
        cdTxt(bhX(3) + 45, 232, 'affinity', 12.5, fcD.ink),
        cdTxt(bhX(4) + 45, 232, 'lattice', 12.5, fcD.ink),
        cdTxt(bhX(0) + 45, 262, 'total +108.4', 12, fcD.mid),
        cdTxt(bhX(1) + 45, 262, 'total +604.4', 12, fcD.mid),
        cdTxt(bhX(2) + 45, 262, 'total +725.4', 12, fcD.mid),
        cdTxt(bhX(3) + 45, 396, 'total +376.8', 12, fcD.mid),
        cdTxt(bhX(4) + 45, 540, 'total −411.2', 12, fcD.orange, 'middle', '700'),
        cdTxt(380, 576, 'the lattice stair (−788.0) is the giant: it must cover the +725.4 of ion-making and leave 411.2 over', 12.5, fcD.ink),
      ]) },
    { kind: 'para', text: 'One fold rides inside this seat because the audit would be dishonest without it: the transfer route is not perfectly pure. Cations of small size and high charge pull on the anion\u2019s electron cloud hard enough to DISTORT it — to drag the anion\u2019s electrons visibly off-centre — and a distorted anion is behaving partly covalently. This is the Fajans fold (Fajans framed the rules in 1923): the smaller and more highly charged the cation, the more polarising it is; the larger and softer the anion, the more polarised it becomes. The pinned ladder shows it: Li⁺ (60 pm) polarises far harder than Na⁺ (95 pm), which out-polarises K⁺ (133 pm). So LiCl is measurably more covalent than NaCl, which is more covalent than KCl — and covalent character lowers the melting point, the pinned ladder LiCl 878 K < NaCl 1074 K. The Born-Haber audit assumes clean spheres; the Fajans fold marks where the spheres start to smear. Both facts are exam staples, and both live here honestly at school depth — the deeper quantum treatment is the inorganic book\u2019s to reopen.' },
    { kind: 'callout', tone: 'exam', title: 'The Born-Haber classics, and how they are asked', text: 'Three question shapes cover nearly every exam appearance. (1) THE MISSING TERM: given four stairs and the measured ΔHf, find the fifth — rearrange the sum, mind the signs. (2) THE DOMINANT TERM: name the lattice enthalpy as the largest single stair and explain why (the network of attractions, six neighbours per ion). (3) THE DIRECTION QUESTION: compare two lattices by charge product and radii — KCl 715 < NaCl 788 because r₀ grows from 276 to 314 pm when Na⁺ is swapped for the larger K⁺. Every variant is the same audit wearing different clothes; practice the signs until they are reflex.' },
    { kind: 'callout', tone: 'historical', title: 'One line of history', text: 'Kasimir Fajans framed his polarisation rules in 1923 — the same decade the octet rule was being drafted — from precise measurements of which salts melted high and which dissolved oddly; his fold is the first honest crack anyone found in the pure-sphere picture of the ionic bond, and it pointed exactly where the covalent story of lesson 5.3 picks up.' },

    /* -------------------------------------------------------------- */
    /* Section 4 · The Property Ladder                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Property Ladder' },
    { kind: 'para', text: 'A bond type you cannot see is still testable through what it does to bulk matter, and the ionic register announces itself through a set of properties that are as reliable as fingerprints. The headline number is the melting-point gap: NaCl melts at 1074 K and boils at 1686 K, while molecular chlorine melts at 172 K — a gap of 902 K between neighbours on the same shelf. Naphthalene, the mothball compound, melts at just 353 K despite being a hefty 10-carbon molecule. Why the enormous spread? To melt an ionic crystal you must tear the NETWORK loose — dislodge ions from the six-around-six web that 788 kJ/mol says is deeply glued — while to melt a molecular solid like naphthalene or chlorine you only need to nudge whole molecules past one another; the bonds INSIDE those molecules survive melting untouched. The property ladder is the network\u2019s shadow, and no exam paper on bonding is complete without it.' },
    { kind: 'para', text: 'Conductivity gives the second fingerprint, and it comes in three states. Solid NaCl does NOT conduct: the ions are locked into their lattice sites — each one six-coordinate, unable to wander — so no charge carriers can move. Melt the crystal and the conductance switches on: the lattice is torn open but the ions survive intact, and now the Na⁺ and Cl⁻ can slide through the liquid, carrying current to the electrodes. Dissolve the crystal in water and the conductance stays on for the same reason — the ions are simply ferried apart and kept mobile. This three-state pattern (off as solid, on when molten, on in solution) is diagnostic: it is how the molten-electrolysis experiments historically PROVED that ionic solids contain ready-made ions rather than forming them on dissolving. A covalent molecular liquid like pure water or ethanol conducts essentially not at all, because it owns no mobile charged carriers in the first place.' },
    { kind: 'para', text: 'The third fingerprint is the crack. Hit an ionic crystal with a sharp blow and it cleaves along clean flat planes instead of denting — salt crystals shatter like brittle glass. The mechanism is pure Coulomb bookkeeping: sliding one layer of the lattice along another brings ions of the SAME charge face to face along the slip plane — rows of Na⁺ suddenly staring at rows of Na⁺ — and the like charges repel so hard the crystal falls apart along that plane. Hold this up against the metals of lesson 5.4, where layers slide WITHOUT any such crack because the electron sea between them never stops attracting. Brittle cleavage versus malleable slide: same-size blow, opposite verdict, entirely because of what sits between the sliding layers. Figure C\u2019s lattice, pushed along its own rows, shows exactly the plane where the repulsion would ignite.' },
    { kind: 'callout', tone: 'warn', title: 'The two misreads that cost marks', text: 'MISREAD ONE: "a NaCl molecule contains one Na-Cl bond." Nothing of the sort exists — the product is an infinite six-around-six lattice and the formula is a 1:1 census ratio; there is no pair to point at. MISREAD TWO: "the lattice enthalpy is one bond\u2019s strength." It is the summed release of the whole network — 788 kJ/mol for a mole of crystal — which is why it dwarfs any single-pair number. Both misreads die the same way: remember that the lattice, not the pair, is the product, and that the measured energy prices the network.' },

    /* -------------------------------------------------------------- */
    /* Section 5 · Charge and Size Set the Price                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Charge and Size Set the Price' },
    { kind: 'para', text: 'If the lattice enthalpy is the network\u2019s total Coulomb attraction, two variables should set its size: how big the charges are, and how far apart they sit. The pinned comparisons let you test both. SIZE FIRST: swap Na⁺ (radius 95 pm) for the larger K⁺ (133 pm) and r₀ — the ion-to-ion spacing — grows from 276 pm (95 + 181) to 314 pm (133 + 181); the same +1/−1 attraction now acts across a longer lever arm, and the lattice payout drops from 788 to 715 kJ/mol. The direction holds exactly as Coulomb\u2019s law predicts: bigger ions, farther charges, weaker lattice. Note the discipline of the arithmetic — the anion is unchanged, the cation alone grew by 38 pm, and 38 pm of extra separation cost 73 kJ/mol of glue. The radius ladder of lesson 4.3 was training for precisely this kind of read.' },
    { kind: 'para', text: 'CHARGE SECOND, and the effect is bigger by an order of magnitude. Magnesium oxide MgO pairs a +2 cation with a −2 anion — a charge product of 4 against NaCl\u2019s 1 — AND its ions are small (r₀ about 205 pm). The crude Coulomb model, scaling NaCl\u2019s 788 by the charge product 4 and the tighter distance, predicts a lattice enthalpy in the rough neighbourhood of 5.4 to 5.5 times NaCl\u2019s. The MEASURED lattice enthalpy of MgO is 3795 kJ/mol — about 4.8 times NaCl\u2019s. Look at what the honesty ledger records: the direction is dead right (charge product 4 ⇒ a vastly stronger lattice), the magnitude is close but the model OVERSHOOTS. Why? Because the crude model treats ions as point charges in tidy spheres, while the real Mg²⁺ and O²⁻ are polarising each other — the Fajans fold again — and the simple scaling law was never entitled to exactness. A model that predicts 5.4× and lands at 4.8× is a model working exactly as a first-pass model should: direction certain, magnitude approximate, edges marked.' },
    { kind: 'table', head: ['Crystal', 'Ions (charge product)', 'r₀ (pm)', 'Lattice enthalpy (kJ/mol)', 'The read'], rows: [
      ['NaCl', 'Na⁺/Cl⁻ (1×1)', '276', '788', 'the baseline audit — the largest stair in the Born-Haber sum'],
      ['KCl', 'K⁺/Cl⁻ (1×1)', '314', '715', 'same charges, bigger cation → farther apart → 73 kJ/mol weaker'],
      ['MgO', 'Mg²⁺/O²⁻ (2×2 = 4)', '205', '3795 (measured)', 'charge product 4 ⇒ ~4.8× the baseline; crude model predicts ~5.4× — overshoot, honestly marked'],
    ] },
    { kind: 'para', text: 'Read the table as a pricing menu and the whole seat compresses into one rule: the lattice charges by charge product first and by distance second. One row — MgO — carries the honesty chip explicitly, and that chip is itself examinable: questions routinely ask you to state whether a crude Coulomb prediction over- or under-shoots and to name the neglected effect (polarisation, the Fajans fold). Also notice what the menu does NOT contain: any claim that lattice enthalpy alone sets melting points across DIFFERENT crystal structures. MgO\u2019s 3795 kJ/mol does not translate linearly into a melting point 4.8× NaCl\u2019s, because melting depends on structure as well as glue. The register is a direction instrument, not a conversion table — keep that edge marked and the whole section stays safe.' },

    /* -------------------------------------------------------------- */
    /* Section 6 · Reading Ionic Formation Like a Chemist              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Reading Ionic Formation Like a Chemist' },
    { kind: 'para', text: 'Three worked reads, each a full walk of one skill. READ ONE — THE CHARGE-BALANCE LEDGER: magnesium (2,8,2) must lose TWO electrons to reach neon\u2019s (2,8); chlorine (2,8,7) needs ONE to reach argon\u2019s. One Mg cannot dump two electrons on one Cl — the Cl census would overfill — so one Mg²⁺ pairs with TWO Cl⁻, and the formula MgCl₂ writes the balance: $2 + (-1) \\times 2 = 0$. The subscript 2 is not decoration; it is the audit line that the charges cancel exactly. The same machine gives CaO from Ca²⁺ + O²⁻ (1:1), AlCl₃ from Al³⁺ + three Cl⁻ (1:3), and Na₂O from two Na⁺ + one O²⁻ (2:1). Every ionic formula in the subject is this arithmetic with different numbers; do the charge sum and the formula writes itself.' },
    { kind: 'para', text: 'READ TWO — THE AUDIT RE-RUN ON THE LATTICE LINE: suppose the examiner swaps the lattice stair of the NaCl cycle for KCl\u2019s pinned 715 and asks which term moved and why. The answer is pure section 5: the cation grew (K⁺ 133 pm against Na⁺ 95 pm), r₀ grew from 276 to 314 pm, the same charges act across the longer gap, and 73 kJ/mol of glue evaporated (788 → 715). The other four stairs are untouched by the swap — sublimation, ionisation, dissociation and affinity belong to the atoms\u2019 own bookkeeping, and only the lattice line prices the packing. This is the shape of a good audit answer: name the line that moved, quote the two radii, state the direction, stop. No new measurements invented, no hand-waving — the pinned ladder does all the work.' },
    { kind: 'para', text: 'READ THREE — THE FAJANS ORDERING ON THREE HALIDES: given LiCl, NaCl and KCl, order them by covalent character and by melting point, then say WHY in one sentence each. Covalent character runs LiCl > NaCl > KCl, because the cation shrinks K⁺ 133 > Na⁺ 95 > Li⁺ 60 pm and the SMALLEST cation polarises the anion hardest — Li⁺ digs its +1 deep into the chloride cloud. Melting points run the OPPOSITE way, LiCl 878 < NaCl 1074 < (KCl higher still), because covalent character softens the ionic network: the more the anion\u2019s cloud smears toward the cation, the less cleanly the +/− network pulls, and the easier the crystal comes apart. One sentence, one ladder, two pinned numbers — and the lesson\u2019s whole argument (transfer, lattice, audit, fold) walks through a single exam question.' },
    { kind: 'example', title: 'Worked example: the full formation audit of MgCl₂', steps: [
      'Census the atoms: Mg (2,8,2) has two outer electrons to give; Cl (2,8,7) needs one. The noble targets are neon for Mg and argon for Cl.',
      'Balance the charges: one Mg gives 2, but each Cl takes only 1 — so the 2 electrons land on TWO chlorines, giving Mg²⁺ and 2 Cl⁻. The charge sum closes: $+2 + (-1) + (-1) = 0$, and the formula is MgCl₂.',
      'Name the product honestly: an infinite lattice with each Mg²⁺ six-coordinate among Cl⁻ — the formula MgCl₂ is the 1:2 census ratio of that lattice, not a molecule.',
      'Price the glue directionally: charge product 2×1 = 2 against NaCl\u2019s 1, and the small Mg²⁺ (66 pm) packs the lattice tighter — so the lattice enthalpy sits WELL above NaCl\u2019s 788 kJ/mol, and the crystal is stubbornly high-melting.',
      'Mark the fold: small, doubly charged Mg²⁺ polarises Cl⁻ noticeably (the Fajans edge) — the glue is slightly softened by covalent character, exactly as LiCl\u2019s 878 K melting point advertised for the smallest cation of all.',
    ] },

    { kind: 'heading', text: 'The Lattice Ladder Reads Both Ways' },
    { kind: 'para', text: 'The lattice enthalpy ladder from the last section rewards a second, slower read, because the ladder runs in TWO directions at once. Read one way, the r\u2080 register says NaCl packs its ions 276 pm apart while KCl stretches to 314 pm \u2014 the smaller the gap, the tighter the grip, and the ledger agrees: 788 kJ/mol against 715 kJ/mol. Read the other way, each register is a receipt for a whole lattice, not a single pair: 788 kJ/mol is the price of unbuilding one mole of the entire three-dimensional network into free gas ions. That double meaning \u2014 gap read and receipt read \u2014 is what makes lattice enthalpy such a strong audit tool: it prices both the geometry you can see and the network you cannot.' },
    { kind: 'table', caption: 'The lattice ladder, both readings side by side', head: ['Pair', 'r\u2080 (pm)', 'Lattice enthalpy (kJ/mol)', 'The two-line read'], rows: [
      ['NaCl', '95 + 181 = 276', '788', 'smaller gap, tighter grip'],
      ['KCl', '133 + 181 = 314', '715', 'bigger gap, gentler grip'],
    ] },
    { kind: 'para', text: 'Why does the direction hold? The Coulomb pull between opposite charges grows as the gap shrinks, and it grows AGAIN when either charge grows. NaCl and KCl carry the same charge product \u2014 one times one \u2014 so the only difference in the pair is the ionic gap, and the smaller gap wins the tighter binding. MgO plays the other variable: the charge product jumps to four (2+ and 2\u2212), and r\u2080 drops to 205 pm \u2014 a double win, charge and gap pulling the same way. That is why MgO\u2019s lattice sits near 3795 kJ/mol, in a different league from the alkali halides entirely.' },
    { kind: 'callout', tone: 'insight', title: 'The honesty label the model earns', text: 'The crude charge-over-gap model \u2014 charge product divided by r\u2080 \u2014 predicts MgO should sit about 5.4 times NaCl\u2019s lattice enthalpy. Measurement says closer to 4.8 times. The overshoot is not an error to hide: it is the model\u2019s receipt for what it ignores \u2014 ion repulsion at short range and the packing details of the real lattice. The direction survives, the number does not, and a good chemist writes both facts down. When a model and the world disagree by a fixed fraction, thank the model for the trend and label the number honest.' },
    { kind: 'example', title: 'READ FOUR \u2014 THE MODEL-AUDIT WALK', steps: [
      'State the model\u2019s claim for MgO versus NaCl: strength scales as charge product over r\u2080 \u2014 4/205 for MgO against 1/276 for NaCl.',
      'Run the division the model asks for: (4/205) \u00f7 (1/276) \u2248 5.4. The model predicts MgO\u2019s lattice should be roughly 5.4 times NaCl\u2019s.',
      'Bring in the measured registers: MgO \u2248 3795 kJ/mol and NaCl 788 kJ/mol, a ratio of 3795/788 \u2248 4.8.',
      'Write the verdict with its honesty label: the direction the model promised (much stronger, same order of ranking) holds; the exact factor overshoots because the crude model carries no repulsion term. Direction kept, number labelled.',
    ] },
    { kind: 'para', text: 'The Born-Haber audit deserves one more walk before the ledger closes, because it is the chapter\u2019s finest piece of accounting. Five stairs carry one mole of sodium metal and half a mole of chlorine gas to one mole of solid NaCl: sublimation lifts the metal (+108.4), ionisation strips the outer electron (+496), half a bond dissociation splits Cl\u2082 (242/2 = +121), electron gain pays back (\u2212348.6), and the lattice enthalpy pays the rest (\u2212788.0). Sum the stairs and the ledger lands on \u2212411.2 kJ/mol \u2014 against a measured \u0394H\u1da0 of \u2212411. Change any stair and the sum moves; the audit is closed only when the books balance. That is the ionic dress\u2019s birth certificate, signed by arithmetic.' },
    { kind: 'para', text: 'There is a final wearing of the dress worth naming: in water. When the crystal meets the liquid the network can be unbuilt a different way \u2014 not into gas ions but into ions embraced one by one by water molecules, and this second embrace (hydration) pays part of the unbuilding bill. That is why the cube you hold dissolves even though its lattice is strong: the lattice enthalpy is the price of unbuilding, and hydration is a payment plan the water offers. The full arithmetic of that payment plan waits for chapter 8, where water and solutions get a whole chapter; what the ionic dress gives you today is the honest direction \u2014 strong lattice, strong price, and water is a serious buyer.' },
    { kind: 'callout', tone: 'exam', title: 'How the ladder is asked', text: 'The exam pattern for this section is a two-line answer. Line one names the two registers and their direction: r\u2080(NaCl) 276 pm is smaller than r\u2080(KCl) 314 pm, so NaCl\u2019s lattice enthalpy 788 kJ/mol beats KCl\u2019s 715. Line one-bis adds the charge product when the pair is MgO versus NaCl: 4 against 1, the same direction twice over. Line two carries the honesty label when the question says \u201cpredict\u201d: the crude model gives the trend, not the exact factor. Two lines, both registers, one label \u2014 full marks.' },
    { kind: 'para', text: 'And the Fajans thread ties the whole seat together if you pull it once more: the dress is never purely ionic at its edges. Li\u207a at 60 pm grips Cl\u2212\u2019s cloud hard enough to distort it \u2014 covalent character creeping into an ionic network \u2014 and the melting register records the creep: LiCl melts at 878 K, well below NaCl\u2019s 1074 K. The lesson\u2019s title was a metaphor, but the chemistry is literal: the ionic dress is worn over a covalent body, and the smaller the cation, the more the body shows through. Keep that spectrum in view and no ionic compound will ever surprise you.' },
    { kind: 'heading', text: 'The Seat\u2019s Ledger, Closed' },
    { kind: 'para', text: 'What this lesson bought, line by line: the transfer trade closes two noble censuses in one handoff (Na⁺ at (2,8), Cl⁻ at (2,8,8)); the product is an infinite six-around-six lattice and the formula is its census ratio; the Born-Haber staircase audits formation — $108.4 + 496 + 121 - 348.6 - 788.0 = -411.2$ against a measured −411 — with the lattice stair doing the heavy lifting; the property ladder (NaCl 1074/1686 K against Cl₂\u2019s 172 K, gap 902 K; conduction off-solid/on-molten/on-dissolved; brittle cleavage from aligned like charges) is the network\u2019s fingerprint; and the pricing rule — charge product first, distance second — lands on the pinned menu NaCl 788, KCl 715, MgO 3795 with the crude model\u2019s overshoot marked honestly. The next lesson takes the OTHER road: what happens when neither atom will give — when the only route to a noble census is sharing. The covalent ledger has its own arithmetic, and it is even more audible in the shapes of molecules.' },

    { kind: 'quiz', items: [
      { q: 'When a sodium atom transfers its outer electron to chlorine, which noble-gas census does the resulting Na⁺ actually carry?', options: ['helium\u2019s — complete at two electrons', 'argon\u2019s — (2,8,8)', 'neon\u2019s — (2,8)', 'krypton\u2019s — (2,8,18,8)'], answer: 2, explain: 'Na⁺ is what is LEFT after the outer shell empties: the complete (2,8) underneath is neon\u2019s census. Argon\u2019s (2,8,8) is what Cl⁻ lands on, not Na⁺ — the two ions read DIFFERENT nobles, which is exactly why the bracket notation draws them separately.' },
      { q: 'The formula NaCl is best read as…', options: ['one molecule holding one Na-Cl bond', 'a ratio that only holds while dissolved', 'a chain of alternating ion pairs', 'the 1:1 census ratio of an infinite lattice in which each Na⁺ touches six Cl⁻ and each Cl⁻ six Na⁺'], answer: 3, explain: 'No NaCl molecule exists: the crystal is a three-dimensional alternating array, six-coordinate in both directions, and the formula records the walking-audit ratio 1:1 of that lattice. Every "NaCl molecule" answer throws away the lattice — the actual product of the transfer trade.' },
      { q: 'In the Born-Haber audit of NaCl, which single stair releases the largest magnitude of energy?', options: ['sublimation of sodium, +108.4 kJ', 'the lattice stair, −788.0 kJ', 'ionisation of sodium, +496 kJ', 'electron affinity of chlorine, −348.6 kJ'], answer: 1, explain: 'The lattice formation step releases 788.0 kJ/mol — the summed release of the whole six-around-six network — which dwarfs electron affinity\u2019s 348.6 and everything else on the staircase. It has to be the giant: the ion-making stairs charge +725.4, and only a 788 payout leaves the ledger comfortably negative at −411.2.' },
      { q: 'KCl\u2019s lattice enthalpy (715 kJ/mol) sits below NaCl\u2019s (788) mainly because…', options: ['potassium carries a smaller charge than sodium', 'chlorine shrinks inside KCl\u2019s lattice', 'K⁺ is larger than Na⁺ — r₀ grows from 276 to 314 pm, so the same charges act across a longer gap', 'KCl is covalent, so its lattice barely holds'], answer: 2, explain: 'The charges are identical (+1/−1); what changed is the distance — K⁺ (133 pm) against Na⁺ (95 pm) pushes r₀ from 276 to 314 pm, and Coulomb attraction weakens with distance. 73 kJ/mol of glue is the price of those 38 pm. The covalent-character fold runs the other way round (LiCl, smallest cation), so option D is the Fajans misread.' },
      { q: 'Solid NaCl does not conduct electricity, but molten NaCl does. The correct explanation is…', options: ['in the solid the ions are locked in lattice sites and cannot move; melting frees them to carry current', 'the solid has no ions at all until it melts', 'the electron sea in solid NaCl is frozen, and melting unfreezes it', 'chlorine gas dissolved in the melt carries the current'], answer: 0, explain: 'The ions exist in the solid — the lattice is BUILT from them — but each is six-coordinate and locked, so no carrier can move. Melting does not create ions; it unjails them. The electron sea belongs to metals (lesson 5.4), and NaCl owns no sea — that is precisely why the solid-off/molten-on switch is the ionic fingerprint.' },
    ] },

    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Magnesium meets chlorine: show the transfer, land each ion on its noble census, and derive the formula MgCl₂ by charge balance.', solution: [
          'Census the givers and takers: Mg (2,8,2) has two outer electrons; Cl (2,8,7) needs exactly one. Noble targets: neon for Mg, argon for each Cl.',
          'Balance the handoff: one Mg cannot give two electrons to one Cl (the census would overfill), so the two electrons land on two separate chlorines — Mg²⁺ and 2 Cl⁻.',
          'Audit the sum: $+2 + (-1) + (-1) = 0$ — charges cancel exactly, which is what the subscript 2 records.',
          'Write the product honestly: MgCl₂ is the 1:2 census ratio of an infinite lattice (each Mg²⁺ six-coordinate among Cl⁻), not a molecule of three atoms.',
        ], answer: 'Mg gives 2 (→ neon census), each of two Cl takes 1 (→ argon census); the +2/−1−1 balance gives MgCl₂.', figures: [{ caption: 'The MgCl₂ charge-balance ladder: one Mg²⁺ (+2) against two Cl⁻ (−1 each); the sum closes at exactly zero, and the formula writes the audit.', svg: fchemD(760, 210, 'Charge balance ladder: Mg two plus against two Cl minus, sum zero, formula MgCl2', [
              cdTxt(380, 30, 'the charge-balance ledger: the formula is the audit line', 14, fcD.tealInk),
              cdBox(80, 55, 190, 100, fcD.panel, fcD.orange, 8),
              cdTxt(175, 95, 'Mg²⁺', 18, fcD.ink, 'middle', '700'),
              cdTxt(175, 122, '+2 — gave 2 electrons', 12, fcD.ink),
              cdTxt(175, 143, 'neon census (2,8) beneath', 12, fcD.tealInk),
              cdTxt(295, 110, '+', 16, fcD.ink, 'middle', '700'),
              cdBox(320, 55, 170, 100, fcD.panel, fcD.teal, 8),
              cdTxt(405, 95, 'Cl⁻', 18, fcD.ink, 'middle', '700'),
              cdTxt(405, 122, '−1 — took 1 electron', 12, fcD.ink),
              cdTxt(405, 143, 'argon census (2,8,8)', 12, fcD.tealInk),
              cdTxt(510, 110, '+', 16, fcD.ink, 'middle', '700'),
              cdBox(535, 55, 170, 100, fcD.panel, fcD.teal, 8),
              cdTxt(620, 95, 'Cl⁻', 18, fcD.ink, 'middle', '700'),
              cdTxt(620, 122, '−1 — took 1 electron', 12, fcD.ink),
              cdTxt(620, 143, 'argon census (2,8,8)', 12, fcD.tealInk),
              cdArrow(640, 170, 520, 170),
              cdTxt(380, 196, 'sum: +2 − 1 − 1 = 0 → the charges cancel → MgCl₂', 12.5, fcD.orange, 'middle', '700'),
            ]) }] },
        { q: 'State the noble census each ion lands on, and the charge it carries: Na⁺, Mg²⁺, O²⁻, Cl⁻.', solution: [
          'Na⁺: the outer shell emptied, leaving the complete (2,8) — neon\u2019s census; charge +1 (11 protons, 10 electrons).',
          'Mg²⁺: two outer electrons gone, the (2,8) beneath complete — also neon\u2019s census; charge +2 (12 protons, 10 electrons).',
          'O²⁻: six outer electrons topped up to eight — the full (2,8) — neon\u2019s census reached by FILLING rather than emptying; charge −2 (8 protons, 10 electrons).',
          'Cl⁻: seven topped to eight, (2,8,8) complete — argon\u2019s census; charge −1 (17 protons, 18 electrons).',
        ], answer: 'Na⁺ neon (2,8), Mg²⁺ neon (2,8), O²⁻ neon (2,8), Cl⁻ argon (2,8,8) — three roads, one noble shelf.' },
      ] },
      { level: 'L3', questions: [
        { q: 'The Born-Haber audit swaps its lattice stair: NaCl\u2019s 788 kJ/mol is replaced by KCl\u2019s 715. Name the term that changed, quote the two r₀ values, and state the direction and size of the change.', solution: [
          'Identify the moved line: only the LATTICE stair belongs to the packing — sublimation, ionisation, ½D and electron affinity price the atoms\u2019 own bookkeeping and are untouched by swapping Na⁺ for K⁺.',
          'Quote the radii: Na⁺ 95 pm against K⁺ 133 pm (both against the same Cl⁻, 181 pm) — so r₀ grows from 276 pm (95+181) to 314 pm (133+181).',
          'State the physics: identical +1/−1 charges acting across a LONGER gap attract less — Coulomb\u2019s distance law, straight into the lattice line.',
          'Size the change: 788 → 715 kJ/mol, a 73 kJ/mol weakening — the price of 38 pm of extra separation. The other four stairs would not notice the swap.',
        ], answer: 'Only the lattice line moved: r₀ 276 → 314 pm as Na⁺ (95) gave way to K⁺ (133), weakening the network 788 → 715 kJ/mol (−73).', figures: [{ caption: 'The lattice line, swapped: NaCl\u2019s network releases 788 kJ/mol across r₀ 276 pm; KCl\u2019s identical charges sit 38 pm farther apart (r₀ 314) and release 715 — the distance price, 73 kJ/mol.', svg: fchemD(760, 240, 'Lattice swap bars: NaCl 788 at r zero 276 pm against KCl 715 at r zero 314 pm', [
              cdTxt(380, 28, 'the lattice line under the swap: same charges, longer gap', 14, fcD.tealInk),
              cdBox(110, 70, 90, 150, fcD.panel2, fcD.orange, 4),
              cdTxt(155, 60, '788.0', 12.5, fcD.ink),
              cdTxt(155, 240, 'NaCl', 12.5, fcD.ink, 'middle', '700'),
              cdTxt(155, 260, 'r₀ 276 pm', 12, fcD.mid),
              cdBox(430, 95, 90, 125, fcD.panel, fcD.amber, 4),
              cdTxt(475, 85, '715.0', 12.5, fcD.ink),
              cdTxt(475, 240, 'KCl', 12.5, fcD.ink, 'middle', '700'),
              cdTxt(475, 260, 'r₀ 314 pm', 12, fcD.mid),
              cdLine(300, 220, 400, 220, fcD.mid, 2),
              cdTxt(350, 208, 'K⁺ +38 pm', 12, fcD.orange),
              cdTxt(350, 285, 'the +38 pm of separation costs 73 kJ/mol of glue — direction certain, magnitude honest', 12.5, fcD.ink),
            ]) }] },
        { q: 'Order LiCl, NaCl and KCl by covalent character and by melting point, and explain each direction in one sentence.', solution: [
          'The cation ladder: Li⁺ 60 pm < Na⁺ 95 pm < K⁺ 133 pm — lithium\u2019s +1 is packed into the smallest sphere.',
          'Covalent character runs LiCl > NaCl > KCl: the smaller the cation, the harder it polarises the chloride cloud (the Fajans fold), and Li⁺ digs deepest — so LiCl is measurably the most covalent of the three.',
          'Melting points run the OPPOSITE way: LiCl 878 K < NaCl 1074 K — covalent character softens the ionic network, so the most-covalent salt melts lowest.',
          'One-sentence summaries: "small cation, hard polarisation, more covalent" and "more covalent, softer network, lower melting point" — the two ladders are the same fold read from two ends.',
        ], answer: 'Covalent character LiCl > NaCl > KCl; melting point LiCl 878 < NaCl 1074 — the smallest cation polarises hardest, and covalent character lowers the melt.' },
      ] },
      { level: 'L5', questions: [
        { q: 'MgO\u2019s measured lattice enthalpy is 3795 kJ/mol. The crude Coulomb model — scaling NaCl\u2019s 788 by the charge product (4 against 1) and the tighter r₀ (205 against 276 pm) — predicts roughly 5.4 to 5.5 times NaCl\u2019s. Compare prediction with measurement, and state the honesty lesson the comparison carries.', solution: [
          'Set up the model\u2019s claim: charge product 4× the baseline, plus a shorter r₀ (205 pm against 276 pm) pushing the attraction higher still — the crude scaling lands near 5.4× NaCl\u2019s 788.',
          'Convert to a number: 5.4 × 788 ≈ 4,255 kJ/mol predicted, against 3,795 measured.',
          'Read the ratio: measured 3795 ÷ 788 ≈ 4.8 — the DIRECTION (vastly stronger than NaCl) is dead right, and the magnitude is close but the model OVERSHOOTS by about 12%.',
          'Name the neglected effect: the model treats ions as tidy point-charge spheres, but Mg²⁺ — small and doubly charged — polarises O²⁻ hard (the Fajans fold), and real crystals are not pure Coulomb sums.',
          'State the lesson: a first-pass model is entitled to the direction and a rough magnitude, never to exactness; the honest answer names the overshoot AND its cause, which is precisely what the examiner wants to hear.',
        ], answer: 'Predicted ≈ 4,255 vs measured 3,795 kJ/mol (≈4.8×, against ~5.4×): direction right, model overshoots — polarisation and beyond-point-charge effects are the neglected causes.' },
        { q: 'The property gap: NaCl melts at 1074 K while Cl₂ melts at 172 K and naphthalene at 353 K. Build the full explanation of the 902 K gap — what is being broken in each case — and add the conductivity and brittleness fingerprints that complete the ionic register.', solution: [
          'Melting NaCl means dislodging ions from the six-around-six network — the same network whose summed release is 788 kJ/mol — so the melt point sits high at 1074 K.',
          'Melting Cl₂ or naphthalene breaks NO covalent bond: whole molecules are nudged past one another, and only the weak BETWEEN-molecule attractions give way — hence 172 K and 353 K, far below any network price.',
          'The gap 1074 − 172 = 902 K is therefore not a small curiosity but the shadow of two entirely different rupture jobs: a network torn loose versus molecules nudged apart.',
          'Conductivity seals the diagnosis: solid NaCl off (ions locked), molten on (ions freed), solution on (ions ferried) — a fingerprint molecular liquids cannot show, owning no mobile ions at all.',
          'Brittleness completes the set: a sharp blow aligns like charges along a slip plane and the crystal cleaves — the anti-metal verdict that lesson 5.4\u2019s electron sea will answer with a slide instead of a crack.',
        ], answer: 'The 902 K gap is network-versus-nudge: NaCl pays 788 kJ/mol\u2019s network price (mp 1074 K); Cl₂ and naphthalene pay only weak intermolecular change (172/353 K) — sealed by the off/on/on conductivity and the brittle crack.' },
      ] },
    ] },
  ],
}

export const lessonFchem503: Lesson = {
  id: 'fchem-covalent-ledger',
  number: '5.3',
  title: 'The Covalent Ledger',
  concepts: ['covalent bond', 'Lewis structure', 'lone pair', 'bond order and bond length', 'bond enthalpy', 'formal charge', 'resonance hybrid', 'polarity and dipoles'],
  objectives: [
    'Build the Lewis structure of any first-pass molecule in four moves: count the valence census, draw the skeleton, exhaust the lone pairs, and borrow pairs into multiple bonds until every octet closes',
    'Read the three bond parameters — length, enthalpy and order — as one story: more shared pairs make shorter, stronger bonds, and the pinned ladder N₂ 109.8 pm < O₂ 121 pm < F₂ 143 pm is that story told in numbers',
    'Compute formal charges from the ledger rule FC = valence − lone − half the shared, and use resonance to explain bond orders like ozone’s 1.5 and the carbonate ion’s 4/3',
    'Explain the coordinate (dative) bond as a both-electrons-from-one-partner origin — ammonia hosting H⁺ — and state the honesty line that the finished bond is identical to any other covalent bond',
    'Give polarity verdicts from geometry plus ΔEN together, including the symmetric cancellation that makes CO₂ nonpolar despite two strongly polar bonds',
    'Estimate a reaction’s enthalpy change from pinned bond enthalpies with the broken-minus-formed ledger, and read the sign honestly',
  ],
  prerequisites: ['fchem-octet-rule'],
  sources: ['ncert-class11-chem-bonding', 'jdlee-concise-inorganic'],
  blocks: [
    { kind: 'heading', text: 'Sharing Is the Other Trade' },
    { kind: 'para', text: 'Lesson 5.2 closed its books on the ionic trade: an atom short of a full shell takes electrons outright from an atom with some to spare, and the ledger settles in opposite charges — a magnificent arrangement when the two partners have different appetites. But what happens when the partners are the SAME? Two chlorine atoms meet, each carrying the octet-rule census (2,8,7), each exactly one electron short of argon’s closed shell. Neither can give without ruining itself: a chlorine that hands away its seventh outer electron does not reach a full shell — it simply strips its own outer floor bare. Identical appetites cannot settle by transfer, and identical partners cannot out-bid each other either. Chemistry’s second trade exists for precisely this case: instead of handing electrons over, the two atoms hold one pair jointly.' },
    { kind: 'para', text: 'That joint holding is the covalent bond — one pair of outer electrons owned by two atoms at once. Count what happens to each chlorine when the pair is shared: seven electrons of its own plus its half of the shared pair lands it on the argon census (2,8,8), and the same count holds for its partner. Both octets close without a single electron changing owners — the octet rule served by co-operation instead of transfer. The shared pair spends its time in the region between the two nuclei, where it is pulled by both positive charges simultaneously, and that double pull is the glue. Written in Lewis’s dot language the molecule is Cl–Cl: one dash between two symbols, the dash being the shared pair — a single ledger line entered into two accounts at once.' },
    { kind: 'para', text: 'The trade releases energy, and that is the deepest reason the bond holds. Pulling two bonded chlorine atoms apart means lifting the shared pair out of the between-region where both nuclei tug on it — work, and therefore energy. The pinned enthalpies of section 3 will price this precisely; the qualitative point belongs here: bond formation releases energy, and bond breaking costs the same amount back. A molecule sits in an energy valley relative to its separated atoms, and the valley’s depth is the bond’s strength. Every "stronger bond" claim in this lesson is a claim about a deeper valley; every bond-length claim is a claim about how tightly the two nuclei are roped together inside it.' },
    { kind: 'callout', tone: 'historical', title: 'A name from 1919', text: 'G. N. Lewis drew the shared pair in 1916; Irving Langmuir named the trade in 1919 — covalent, "co-valent", valence by co-operation. One honest line, as promised: the picture is Lewis’s, the word is Langmuir’s, and the word stuck because the ledger metaphor is exact.' },
    { kind: 'callout', tone: 'insight', title: 'One pair, two ledgers', text: 'Hold both bookkeeping rules at once and the whole lesson opens. Rule one: when you audit SHELLS, the shared pair counts for both atoms — each chlorine claims a full eight, and that double-count is not a cheat but the definition of sharing. Rule two: when you count electrons to DRAW structures, count each pair once — the census is the molecule’s total stock, and every pair in it, shared or lone, gets spent exactly one time. Shell audits double-count; electron censuses never do. Nearly every drawing error this lesson’s exercises catch comes from mixing those two rules up.' },
    { kind: 'para', text: 'The simplest ledger of all is hydrogen’s. Each hydrogen atom owns one electron and stands one short of helium’s complete pair of two. Two hydrogens pool their electrons into one joint pair, and each atom now audits to the helium census of 2 — the duet, the first shell’s entire capacity. The bond is written H–H, and it is the shortest bond in this lesson’s pinned table at 74 picometres, because two nuclei roped by a single shared pair have almost nothing standing between them. Small atoms, short bonds, deep valleys: keep that pattern in view, because section 3 turns it into arithmetic.' },
    { kind: 'para', text: 'Scale the idea up and it builds worlds. The photograph below shows a cut diamond throwing light — and that glitter is covalent bookkeeping made visible. Diamond is carbon’s giant covalent lattice: every carbon atom shares one pair with each of four neighbours, line item after line item, until the crystal is one continuous network with no separate molecules anywhere. An honesty line, as this book prefers: the four-neighbour network belongs to the deeper carbon chapter, and its geometry has tools of its own waiting there. Here the diamond stands for one thing only — the shared-pair idea at macroscopic scale. Most covalent substances come as discrete molecules (Cl₂, H₂O, CO₂) whose units drift past each other, which is why molecular chlorine melts at a chilly 172 K; a network solid like diamond must tear actual bonds to melt, which is why no kitchen can persuade it.' },
    { kind: 'image', src: '/figures/foundation-chemistry/fchem-5-3-diamond.webp', alt: 'A brilliant-cut clear diamond held up to the light, its faceted carbon crystal glittering — the macroscopic face of a giant covalent lattice in which every carbon atom shares electron pairs with four neighbours', caption: 'The diamond: carbon’s giant covalent lattice made visible. Every carbon shares electron pairs with four neighbours — the shared-pair idea of this lesson written at macroscopic scale, in the strongest everyday hold chemistry knows.' },
    { kind: 'para', text: 'The ruler that separates this lesson’s two trades is electronegativity — an atom’s pull on shared electrons, which your periodic-table lessons ranked from caesium’s 0.7 up to fluorine’s 4.0. Two identical atoms have identical pulls: the difference ΔEN across a Cl–Cl bond is 0, and a difference of zero means the shared pair sits exactly midway — equal sharing, the pure covalent case. Every non-zero difference tilts the pair toward the greedier atom, and section 5 will follow that tilt all the way to molecular polarity. Keep the ruler in view from here on: for any two atoms it decides whether the ledger records an even split, a leaning split, or a full handover back to the ionic trade.' },

    { kind: 'heading', text: 'Drawing the Ledger: Lewis Structures' },
    { kind: 'para', text: 'A Lewis structure is the covalent ledger drawn on paper: every valence electron accounted for, every pair placed — either as a dash between two symbols (a shared pair, a bond) or as a sitting heap of dots beside one symbol (a lone pair, owned outright by that atom). Gilbert Lewis’s dot language is more than shorthand; it is an audit form. A correct drawing proves, atom by atom, that the census was spent without waste and that every shell rule is satisfied. This section builds the craft as a four-move procedure, and once your hands know the moves you will produce correct structures for nearly every first-pass molecule an exam can name.' },
    { kind: 'para', text: 'Move one: COUNT THE CENSUS. Before a single dot is drawn, add up the molecule’s total stock of valence electrons — each atom contributes the outer census its group gave it, exactly as the octet-rule lesson tabulated. The census is the budget: every bond pair and every lone pair in the finished drawing must be paid for out of this stock, and nothing may be left over. The pinned table below carries the seven censuses this lesson and its exercises run on; learn to produce them, because a wrong census quietly ruins every move that follows.' },
    { kind: 'table', caption: 'The pinned valence censuses: the budget each Lewis build must spend exactly.', head: ['Molecule', 'Atom-by-atom valence', 'Census total', 'Where every electron goes'], rows: [
      ['CO₂', 'C 4 · O 6 · O 6', '16', 'two C=O double bonds; two lone pairs on each O'],
      ['H₂O', 'O 6 · H 1 · H 1', '8', 'two O–H bonds; two lone pairs on O'],
      ['CH₄', 'C 4 · H 1 · H 1 · H 1 · H 1', '8', 'four C–H bonds; nothing left over'],
      ['NH₃', 'N 5 · H 1 · H 1 · H 1', '8', 'three N–H bonds; one lone pair on N'],
      ['O₂', 'O 6 · O 6', '12', 'one O=O double bond; two lone pairs on each O'],
      ['N₂', 'N 5 · N 5', '10', 'one N≡N triple bond; one lone pair on each N'],
      ['HCN', 'H 1 · C 4 · N 5', '10', 'one H–C bond; one C≡N triple; one lone pair on N'],
    ] },
    { kind: 'para', text: 'Read the arithmetic column once, slowly, because it is the octet lesson’s valence table doing the work: carbon brings 4, oxygen 6, nitrogen 5, hydrogen 1. So CO₂ opens with $4 + 6 + 6 = 16$; water with $6 + 1 + 1 = 8$; methane with $4 + 1 + 1 + 1 + 1 = 8$; ammonia with $5 + 1 + 1 + 1 = 8$; the oxygen molecule with $6 + 6 = 12$; nitrogen with $5 + 5 = 10$; and hydrogen cyanide with $1 + 4 + 5 = 10$. Notice the two pairs of twins: water and methane and ammonia all carry 8, and N₂ and HCN both carry 10 — but identical budgets buy different drawings, because the atoms they feed are different. The census starts the build; it never finishes it.' },
    { kind: 'para', text: 'Move two: DRAW THE SKELETON. Connect the atoms with single bonds — one shared pair per connection — spending the census as you go. Two seating rules pick the arrangement. First, hydrogen is NEVER the central atom: it owns one electron and can host only one bond, so it always sits at an edge. Second, the least electronegative atom takes the centre, because the central seat donates its pairs into every connection and the greedier atoms prefer to keep their lone pairs. In CO₂ carbon sits between the two oxygens; in HCN carbon sits between hydrogen and nitrogen; in H₂O, NH₃ and CH₄ the oxygen, nitrogen and carbon each carry all the hydrogens. Each single bond costs 2 from the budget — CO₂’s skeleton of O–C–O spends 4, and 12 remain.' },
    { kind: 'para', text: 'Move three: EXHAUST THE REST AS LONE PAIRS. Take whatever the skeleton left and deal it out in pairs to the outer atoms first, completing their octets before the central atom receives anything. The logic is seating priority: terminal atoms can hold no more than one bond’s worth of sharing, so whatever they need to reach eight must arrive as lone pairs; the central atom, by contrast, can still grow more bonds — which is exactly the flexibility move four will exploit. In CO₂ the remaining 12 deal out as three lone pairs on each oxygen; in H₂O the remaining 4 land as two lone pairs on the central oxygen; in CH₄ nothing remains at all, and the drawing is already complete.' },
    { kind: 'para', text: 'Move four: CHECK, THEN BORROW. Audit every atom: a terminal atom with its full octet is settled, but a central atom short of eight has a remedy — move one lone pair from a neighbour INTO the gap between them, promoting the single bond to a double. A borrowed pair is not new money: it is a RE-SPEND of electrons already counted, so the census never changes. If the central atom is still short, borrow again — a second promotion makes a triple bond. Multiple bonds are not exotic; they are the standard repair the ledger performs whenever one pass cannot close every octet. The three cards below show the repair at work on the three most famous builds in first-pass chemistry.' },
    { kind: 'para', text: 'Walk the CO₂ card with the numbers. Census 16; skeleton O–C–O spends 4; the remaining 12 complete the terminals at three lone pairs each — and now carbon audits only 4 electrons around itself, two shared pairs’ worth, four short of an octet. Borrow one pair from the left oxygen: the left bond becomes a double and carbon audits 6. Borrow one from the right: carbon audits 8, each oxygen holds four electrons of bonding plus four as two lone pairs, and the census still reads $16 = 8 + 4 + 4$ spent. The finished drawing — O=C=O with two lone pairs riding each oxygen — is on the first card of the figure, exactly as built.' },
    { kind: 'figure', caption: 'Three Lewis builds on one ladder: CO₂ spends its census of 16 as two double bonds plus two lone pairs on each oxygen; H₂O spends 8 as two O–H bonds plus two lone pairs on oxygen; N₂ spends 10 as a triple bond plus one lone pair on each nitrogen. Lone pairs ride their own light discs so they can never be mistaken for bonds.', svg: fchemE(760, 360, 'Three Lewis structure cards: CO2 with two double bonds and two lone pairs on each oxygen, H2O bent with two bonds and two lone pairs on oxygen, and N2 with a triple bond and one lone pair on each nitrogen', [
        ceTxt(380, 34, 'the Lewis build ladder: CO₂ · H₂O · N₂', 14, fcE.tealInk),
        ceBox(20, 60, 230, 250, fcE.paper, fcE.sep, 8),
        ceTxt(135, 86, 'CO₂ · census 16', 13, fcE.ink, 'middle', '700'),
        ceTxt(75, 190, 'O', 16, fcE.ink, 'middle', '700'),
        ceTxt(135, 190, 'C', 16, fcE.ink, 'middle', '700'),
        ceTxt(195, 190, 'O', 16, fcE.ink, 'middle', '700'),
        ceLine(88, 185, 122, 185, fcE.ink, 2),
        ceLine(88, 195, 122, 195, fcE.ink, 2),
        ceLine(148, 185, 182, 185, fcE.ink, 2),
        ceLine(148, 195, 182, 195, fcE.ink, 2),
        ceLone(75, 163), ceLone(75, 217), ceLone(195, 163), ceLone(195, 217),
        ceTxt(135, 256, 'census 4 + 6 + 6 = 16', 12, fcE.mid),
        ceTxt(135, 280, 'each O holds two lone pairs', 12, fcE.mid),
        ceBox(265, 60, 230, 250, fcE.paper, fcE.sep, 8),
        ceTxt(380, 86, 'H₂O · census 8', 13, fcE.ink, 'middle', '700'),
        ceTxt(380, 195, 'O', 16, fcE.ink, 'middle', '700'),
        ceTxt(330, 238, 'H', 16, fcE.ink, 'middle', '700'),
        ceTxt(430, 238, 'H', 16, fcE.ink, 'middle', '700'),
        ceLine(371, 206, 340, 227, fcE.ink, 2),
        ceLine(389, 206, 420, 227, fcE.ink, 2),
        ceLone(362, 160), ceLone(398, 160),
        ceTxt(380, 272, 'census 6 + 1 + 1 = 8', 12, fcE.mid),
        ceTxt(380, 296, 'two lone pairs ride on O', 12, fcE.mid),
        ceBox(510, 60, 230, 250, fcE.paper, fcE.sep, 8),
        ceTxt(625, 86, 'N₂ · census 10', 13, fcE.ink, 'middle', '700'),
        ceTxt(585, 190, 'N', 16, fcE.ink, 'middle', '700'),
        ceTxt(665, 190, 'N', 16, fcE.ink, 'middle', '700'),
        ceLine(597, 182, 653, 182, fcE.ink, 2),
        ceLine(597, 190, 653, 190, fcE.ink, 2),
        ceLine(597, 198, 653, 198, fcE.ink, 2),
        ceLone(553, 190, fcE.tealInk), ceLone(697, 190, fcE.tealInk),
        ceTxt(625, 150, 'three shared pairs', 12, fcE.mid),
        ceTxt(625, 256, 'census 5 + 5 = 10', 12, fcE.mid),
        ceTxt(625, 280, 'one lone pair on each N', 12, fcE.mid),
        ceTxt(380, 336, 'skeleton first, lone pairs next, then lend lone pairs into bonds until every octet closes', 12.5, fcE.ink),
      ]) },
    { kind: 'para', text: 'The other two cards run the same engine. H₂O: census $6 + 1 + 1 = 8$; the H–O–H skeleton spends 4; the last 4 sit on oxygen as two lone pairs; no atom is short, so no borrowing — and notice the shape the dots dictate. Two bonds plus two lone pairs around one oxygen cannot arrange in a straight line, and the drawing already shows the kink that section 5 will turn into water’s polarity verdict. N₂: census $5 + 5 = 10$; the N–N skeleton spends 2; the remaining 8 deal out two lone pairs to each nitrogen — and both atoms audit one pair short. Each lends a lone pair into the middle, the single bond swells to a triple, and each nitrogen keeps exactly one lone pair for itself. The oxygen molecule O₂ repairs the same way with a census of $6 + 6 = 12$: one borrowed pair turns its single bond into the O=O double of the pinned table.' },
    { kind: 'para', text: 'The count of shared pairs in a bond has a name you will use for the rest of your chemical life: the bond ORDER. A single bond is order 1, a double bond order 2, a triple bond order 3 — one, two, three pairs held jointly. Order is the dial that links this section to the next: it will set bond lengths (more shared pairs pull the nuclei closer) and bond strengths (a triple bond is the strongest single line item chemistry’s light elements regularly write), and in section 4 it will even learn to take fractional values like 1.5 and 4/3. For now the definition is all you need: count the dashes between two symbols, and you have read the bond’s order.' },
    { kind: 'callout', tone: 'exam', title: 'The Lewis-build classics', text: 'Examiners test this section with the same five moves every year: state the census (show the addition); seat the skeleton (hydrogen never central, least electronegative atom central); place lone pairs on terminals first; borrow pairs to close a short CENTRAL octet; and audit every atom against the census — the drawing must spend it exactly. The classic builds are H₂O, NH₃, CH₄ (the three 8-census twins), CO₂, O₂ and N₂, with HCN waiting as the synthesiser. The incomplete-octet and odd-electron exceptions your octet-rule lesson catalogued (BeCl₂’s four, BF₃’s six, NO’s eleven) are exactly that — exceptions; at first pass, build the full-octet cases perfectly and quote the exceptions when asked.' },
    { kind: 'example', title: 'The ammonia build, start to finish', steps: [
      'Census: nitrogen brings 5, each hydrogen brings 1, so the ledger opens with $5 + 1 + 1 + 1 = 8$.',
      'Skeleton: nitrogen takes the centre (hydrogen never does), three N–H single bonds spend 6.',
      'The remaining 2 go onto nitrogen as one lone pair — each hydrogen is already complete at its duet of 2.',
      'Audit: nitrogen holds 6 shared plus 2 lone = 8, octet closed; nothing is short, so no borrowing is needed — one pass, done.',
    ], answer: 'NH₃: three N–H bonds and one lone pair on nitrogen — and that lone pair is the exact seat that will host H⁺ in section 5’s coordinate fold.' },

    { kind: 'heading', text: 'The Bond Parameters' },
    { kind: 'para', text: 'A bond drawn on paper is a dash; a bond in the world carries three measurable dials — its LENGTH, its ENTHALPY and its ORDER — and the three tell one story from three sides. Order you already own: the number of shared pairs the ledger writes between the two atoms. Length is the distance the two nuclei settle at. Enthalpy is the price of tearing the bond apart. This section pins the numbers, walks the ladder that connects the dials, and then does what a working chemist does with a parameter table: estimates a reaction’s heat from nothing but the line items.' },
    { kind: 'para', text: 'Start with length. The bond length of H–H is 74 picometres — a picometre being 10⁻¹² of a metre, the scale at which nuclei live — and H–Cl comes in at 127 pm. The difference is size doing the talking: hydrogen is a one-shell atom whose nucleus can be roped in close, while chlorine’s valence shell is a whole period deeper, so its nucleus simply cannot approach as near. Every pinned length in this lesson is a nucleus-to-nucleus distance, and every comparison of two lengths is a comparison of how tightly the shared pairs are reeling the partners in. Hold the two pinned values — 74 and 127 — as your anchors; the ladder below adds three more.' },
    { kind: 'para', text: 'Now the cleanest experiment in first-pass bonding: three second-period elements, each bonded to itself, at three different orders. Triple-bonded N₂ draws its nuclei to 109.8 pm. Double-bonded O₂ sits at 121 pm. Single-bonded F₂, with one shared pair, comes to rest at 143 pm. Same neighbourhood of the periodic table, same outer shell in play — the only dial turned is the bond order, and the lengths answer in a perfectly ordered ladder: more shared pairs, shorter bond. Three shared pairs grip harder than two; two grip harder than one; the nuclei feel the difference and move accordingly.' },
    { kind: 'figure', caption: 'The pinned ladder drawn to scale: N₂ at 109.8 pm with order 3, O₂ at 121 pm with order 2, F₂ at 143 pm with order 1. The length bars fall as the order badges climb — more shared pairs pull the nuclei closer.', svg: fchemE(760, 360, 'Bar chart to scale of bond lengths in picometers: N2 at 109.8 with order badge 3, O2 at 121 with badge 2, F2 at 143 with badge 1 — more shared pairs give shorter bonds', [
        ceTxt(380, 36, 'more shared pairs, shorter bond: the order-length ladder', 14, fcE.tealInk),
        ceTxt(150, 70, 'pm scale', 12, fcE.mid),
        ceLine(150, 78, 150, 292, fcE.ink, 2),
        ceTxt(138, 113, 'N₂', 14, fcE.ink, 'end', '700'),
        ceBox(150, 88, 330, 40, fcE.panel, fcE.amber, 3),
        ceBadge(172, 108, '3', fcE.amber),
        ceTxt(200, 113, 'triple bond · three shared pairs', 12.5, fcE.ink, 'start'),
        ceTxt(494, 113, '109.8 pm', 13, fcE.ink, 'start'),
        ceTxt(138, 183, 'O₂', 14, fcE.ink, 'end', '700'),
        ceBox(150, 158, 363, 40, fcE.panel2, fcE.orange, 3),
        ceBadge(172, 178, '2', fcE.orange),
        ceTxt(200, 183, 'double bond · two shared pairs', 12.5, fcE.ink, 'start'),
        ceTxt(527, 183, '121 pm', 13, fcE.ink, 'start'),
        ceTxt(138, 253, 'F₂', 14, fcE.ink, 'end', '700'),
        ceBox(150, 228, 429, 40, fcE.faint, fcE.tealInk, 3),
        ceBadge(172, 248, '1', fcE.tealInk),
        ceTxt(200, 253, 'single bond · one shared pair', 12.5, fcE.ink, 'start'),
        ceTxt(593, 253, '143 pm', 13, fcE.ink, 'start'),
        ceTxt(380, 312, 'bars drawn to scale: 1 pm = 3 drawing units', 12.5, fcE.mid),
        ceTxt(380, 336, 'longer bond = weaker bond: every extra shared pair pulls the nuclei in', 12.5, fcE.ink),
      ]) },
    { kind: 'para', text: 'Read the figure as a single sentence: the bars fall as the badges climb. The working rule on its bottom line — longer bond, weaker bond — is the valley picture of section 1 said in lengths: nuclei held farther apart are gripped more loosely, so prising them apart costs less. The pinned table prices the direction honestly where it can: H–H at 74 pm holds with 436 kJ/mol while the longer H–Cl at 127 pm holds with 431 — the same direction, barely. Cross-couple comparisons deserve exactly that much caution, and the warning callout below draws the line properly; within one family, like the N₂–O₂–F₂ ladder, the length read is trustworthy without qualification.' },
    { kind: 'para', text: 'The second dial is bond enthalpy: the energy needed to break one mol of the named bonds, priced in kilojoules per mol. Three values are pinned for this lesson’s arithmetic: H–H at 436, Cl–Cl at 242 and H–Cl at 431 kJ/mol. Notice the spread among three order-1 bonds — breaking a hydrogen pair costs nearly twice what breaking a chlorine pair costs — and notice again the pattern: the short, tight H–H bond is the deepest valley of the three, the long Cl–Cl the shallowest. Bond enthalpy is always quoted as a COST, a breaking price; forming the bond pays the same amount back. That sign convention is what lets the next paragraph balance a whole reaction like a ledger.' },
    { kind: 'para', text: 'Here is the ledger at full power. Take the reaction H₂ + Cl₂ → 2HCl and price it purely from line items. The left side must first BREAK one H–H and one Cl–Cl: $436 + 242 = 678$ kJ paid out. The right side FORMS two H–Cl bonds, each paying back: $2 \\times 431 = 862$ kJ returned. The net is $678 - 862 = -184$ kJ per equation as written — and since the equation produces two mol of HCl, that is $-184 / 2 = -92$ kJ for each mol of hydrogen chloride formed. No calorimeter, no measurement: the estimate is pure table arithmetic, broken minus formed.' },
    { kind: 'para', text: 'Read the sign like a chemist. Negative means the reaction RELEASES heat — the two new H–Cl valleys are jointly deeper than the two old bonds it tore, and the surplus leaves as warmth; −184 kJ per equation, −92 per mol, is hydrogen and chlorine combining quietly into the deeper valley. Run the identical ledger backwards — 2HCl → H₂ + Cl₂ — and every line item flips: breaking two H–Cl costs $2 \\times 431 = 862$, forming H–H and Cl–Cl pays back $436 + 242 = 678$, and the net is $862 - 678 = +184$ kJ, or +92 per mol of HCl decomposed. Decomposition is uphill by exactly what formation paid; the ledger closes both ways, always.' },
    { kind: 'table', caption: 'The pinned parameter table: the lengths and enthalpies this lesson’s reads and exercises price with; dashes mark values this book does not pin.', head: ['Bond', 'Length (pm)', 'Order', 'Enthalpy (kJ/mol)'], rows: [
      ['H–H', '74', '1', '436'],
      ['Cl–Cl', '—', '1', '242'],
      ['H–Cl', '127', '1', '431'],
      ['N–N in N₂', '109.8', '3', '—'],
      ['O–O in O₂', '121', '2', '—'],
      ['F–F in F₂', '143', '1', '—'],
    ] },
    { kind: 'callout', tone: 'warn', title: 'Misread one: a double bond means twice the energy', text: 'No. Order counts shared PAIRS, but bond enthalpy is not billed per pair at a flat rate — it prices the whole valley two particular atoms sit in together. Nothing in the pinned table lets you multiply your way from order 2 to double the strength: the only enthalpies pinned are H–H 436, Cl–Cl 242 and H–Cl 431, all order-1 bonds of different couples, and they differ among themselves by nearly a factor of two. What order DOES predict cleanly — and what the pinned ladder N₂ 109.8 < O₂ 121 < F₂ 143 confirms — is LENGTH: more shared pairs pull the nuclei in. Keep every energy estimate inside the pinned table’s rows and the misread dies on contact.' },

    { kind: 'heading', text: 'Formal Charge and Resonance' },
    { kind: 'para', text: 'Some molecules admit several perfectly legal Lewis drawings — same census, same octets, different places for the double bonds. If the drawings disagree, which is the molecule’s truth? Chemistry answers with an audit tool: the FORMAL CHARGE, a per-atom score that asks, for each atom in a given drawing, whether it came out of the deal holding the electrons its neutrality demands. Formal charge does not measure real charge on real atoms — the name oversells it — but as an audit of DRAWINGS it is exact, and it is the tool that turns "several legal drawings" from a confusion into a method.' },
    { kind: 'para', text: 'The audit rule, in ledger language: for each atom in a drawing, formal charge = the valence of the free atom − the lone-pair electrons it owns outright − half the shared electrons it touches. In symbols, $\\mathrm{FC} = V - L - \\tfrac{1}{2}S$, where V is the free atom’s valence census, L its lone-pair electrons in this drawing, and S the bonding electrons touching it — half-credited because a shared pair is joint property, and the audit charges each partner only its half. Lone pairs are owned outright, so they count in full against the atom. If the atom’s books balance — it kept exactly what neutrality requires — the formal charge is 0; surplus books show as +, deficits as −.' },
    { kind: 'para', text: 'Run the audit on ozone, O₃, in the drawing with a double bond on the left and a single bond on the right. The central oxygen owns one lone pair (2 electrons) and touches a double bond and a single — 6 shared electrons: $\\mathrm{FC} = 6 - 2 - \\tfrac{1}{2}(6) = 6 - 2 - 3 = +1$. The double-bonded terminal oxygen owns two lone pairs (4) and touches 4 shared: $6 - 4 - 2 = 0$. The single-bonded terminal owns three lone pairs (6) and touches 2 shared: $6 - 6 - 1 = -1$. The three scores are +1, 0 and −1 — the pinned values — and they sum to $+1 + 0 + (-1) = 0$, exactly the charge of a neutral ozone molecule.' },
    { kind: 'para', text: 'That sum is the audit’s bite: formal charges must total the charge of the species — zero for a neutral molecule, the ion’s charge for an ion. The reason is honest bookkeeping: formal charge re-sorts the SAME electrons, and sorting cannot create or destroy charge. Flip ozone’s drawing — double on the right — and the scores flip onto the other terminal: −1, +1, 0, still summing to 0. Draw ozone with two double bonds and the arithmetic exposes the fraud: a central oxygen then audits to $\\mathrm{FC} = 6 - 2 - 4 = 0$ with terminals at 0, but the census check fails because a 20-electron drawing has been built from an 18-electron budget. Legal drawings pass BOTH checks — the sum, and the census.' },
    { kind: 'para', text: 'So which ozone drawing is the molecule? Neither — and both. The two drawings are equally legal, equally good, and the real ozone is their average, the RESONANCE HYBRID: both O–O bonds identical, each intermediate between single and double, at bond order 1.5; the −1 formal charge averaged to a half on each terminal oxygen. Experiments agree — both ozone bonds measure the same, and neither behaves as a full double nor a full single. Resonance is chemistry’s way of saying the dots cannot draw a half-bond: we write two drawings and mean their average. The exercises put the full ozone strip under your pencil; here, hold the pattern — equivalent drawings, one averaged truth.' },
    { kind: 'callout', tone: 'warn', title: 'Misread two: resonance means the molecule is flipping', text: 'It does not. Ozone does not vibrate between two structures, alternately double-bonded left then right — nothing in the molecule is oscillating, and no measurement catches it mid-flip. The flipping is in OUR drawings, not the molecule: dot-on-paper cannot render a 1.5 bond or a half charge, so we write the two limiting drawings and the molecule quietly is their average, all the time, everywhere. Read every resonance statement this way — "the hybrid is what exists; the drawings are our honest approximations of it" — and the misread dies on contact.' },
    { kind: 'para', text: 'The same honesty scales to the carbonate ion CO₃²⁻, the chapter’s most famous fractional ledger. Its census counts carbon 4, three oxygens 18, plus the 2 the charge brings: $4 + 18 + 2 = 24$. A skeleton of three C–O bonds and a standard build leaves carbon one pair short, repaired by borrowing from one of the three oxygens — so there are THREE legal drawings, the double bond taking a turn at each of the three C–O positions, with the two single-bonded oxygens carrying the ion’s −2 between them. Average the three drawings and every C–O bond is the same: one double and two singles spread over three positions prices each bond at $\\frac{2 + 1 + 1}{3} = \\frac{4}{3}$ — bond order 4/3, one and one-third. No single drawing suffices; measurements see three equal bonds, and only the hybrid tells that truth.' },
    { kind: 'example', title: 'The audit that passes: carbon dioxide', steps: [
      'Take the section 2 drawing — O=C=O with two lone pairs on each oxygen — and run the formal-charge rule on every atom.',
      'Carbon: owns no lone pairs, touches two double bonds = 8 shared electrons → $\\mathrm{FC} = 4 - 0 - \\tfrac{1}{2}(8) = 4 - 0 - 4 = 0$.',
      'Either oxygen: owns two lone pairs (4 electrons), touches one double bond (4 shared, half-credited as 2) → $\\mathrm{FC} = 6 - 4 - 2 = 0$.',
      'Sum the scores: $0 + 0 + 0 = 0$, matching the neutral molecule — and the census of 16 was spent exactly.',
    ], answer: 'Every formal charge is 0: CO₂’s Lewis drawing passes the audit clean and needs no resonance — one drawing tells the whole truth.' },

    { kind: 'heading', text: 'The Coordinate Fold and the Polarity Fold' },
    { kind: 'heading', text: 'The Coordinate Fold' },
    { kind: 'para', text: 'Every bond so far has been built from two contributions of one electron each. But the ledger records a second way a shared pair can come into being, and you have already met its key: the lone pair. A coordinate bond — older books say dative bond, from the giving — is a shared pair in which BOTH electrons come from one partner. The donor brings a filled lone pair; the acceptor brings an empty shelf, a vacancy with nothing to contribute. When the pair settles between them, the books look exactly like any covalent bond — one pair, two claimants. The fold is worth its own name only because of how the pair was assembled; the finished article is an ordinary shared pair.' },
    { kind: 'para', text: 'The classic assembly is ammonia meeting a bare proton. H⁺ is hydrogen with its only electron gone — zero electrons, a pure vacancy, the emptiest shelf chemistry offers. Ammonia, built in section 2, carries exactly the article a vacancy wants: one lone pair riding on the nitrogen. When NH₃ and H⁺ meet, the lone pair swings into the space between them and the proton is hosted: a fourth N–H bond forms whose both electrons came from nitrogen. Run the census to check the books: NH₃ holds 8 valence electrons, the proton adds none, so the ammonium ion NH₄⁺ still counts 8 — the electron stock did not change; what changed is the charge, because a bare +1 rode in on the empty shelf.' },
    { kind: 'para', text: 'Water performs the identical fold: one of its two lone pairs (the section 2 build shows both) hosts H⁺ to make the hydronium ion H₃O⁺ — census still 8, charge +1, the proton riding on an oxygen whose lone pair became a third O–H bond. Now the honesty line this fold owes you: once formed, a coordinate bond is indistinguishable from any other covalent bond. In NH₄⁺ all four N–H bonds are equivalent — the ion has no memory of which one was assembled datively, and no measurement could find a difference. The labels coordinate and dative describe an ORIGIN, a bookkeeping of who brought what; they do not name a third kind of bond. The periodic table’s hydrogen ion spends its chemical life doing this one fold, which is why acids, water and ammonia open every deeper chemistry book with it.' },
    { kind: 'heading', text: 'The Polarity Fold' },
    { kind: 'para', text: 'Now tilt the sharing. Electronegativity — the pull an atom exerts on shared electrons — turned every couple into a number in section 1, and the pinned ladder reads: Cl–Cl 0, C–H 0.4, H–Cl 0.9, O–H 1.4, H–F 1.9, Na–Cl 2.1. A difference of 0 is the even split of the pure covalent case; a difference of 2.1 is the ionic handover of lesson 5.2; everything between is the middle country chemistry calls POLAR COVALENT — shared, but leaning. And the country is continuous, not fenced: 0.4, 0.9 and 1.4 are shades of the same leaning, with the "ionic boundary" a convention examiners agree on rather than a cliff nature drew. For any couple on the map, subtract the two electronegativities — fluorine 4.0 down to caesium 0.7 — and you know how hard the pair leans.' },
    { kind: 'para', text: 'The leaning pair spends more of its time near the greedier nucleus, so that end of the bond runs slightly negative — written δ⁻ — while the partner runs slightly positive, δ⁺. A bond with a lean is drawn with its own little arrow, the BOND DIPOLE, pointing through the bond toward the δ⁻ end. Hydrogen chloride carries exactly one: ΔEN of 0.9 puts δ⁺ on the hydrogen, δ⁻ on the chlorine, and one arrow along the H–Cl line. A molecule with such arrows in it may or may not end up polar overall — which is the question the next figure answers twice, once yes and once no, with geometry as the judge.' },
    { kind: 'para', text: 'Carbon dioxide first. Each C=O bond leans hard — ΔEN 1.0 pinned — so CO₂ carries two bond dipoles, each pointing from the carbon toward its oxygen. But read the section 2 build: carbon holds two double bonds and no lone pairs, so the drawing draws the molecule as a straight rod, O=C=O. Two equal dipoles aimed exactly opposite along one line cancel to a perfect zero — the pull toward the left oxygen and the pull toward the right oxygen are the same size and the same line. So CO₂ is a molecule made of strongly polar bonds that is, overall, NONPOLAR. The bonds never stopped being polar; the geometry simply made their sums agree to cancel.' },
    { kind: 'para', text: 'Water is the counter-verdict, and its build already decided it. The H₂O drawing — two bonds and two lone pairs on oxygen — cannot straighten: the kink you saw in the Lewis card is water’s real bent shape. Each O–H bond carries its dipole toward the oxygen (ΔEN 1.4), but aimed along the kink the two arrows oppose each other only PARTLY; a residual survives, and it points toward the oxygen’s side. Water is polar — a net molecular dipole, the small charge separation that lets it cling to salts, to skin, to itself. The figure below sets the two verdicts side by side; study how the arrows behave differently in the two panels, because that difference is the whole of molecular polarity at first pass.' },
    { kind: 'figure', caption: 'The polarity map: in linear CO₂ the two equal bond dipoles aim exactly opposite and cancel to zero — a nonpolar molecule built from polar bonds; in bent H₂O the dipoles oppose only partly and a net dipole survives, pointing toward the oxygen.', svg: fchemE(760, 340, 'Two panels comparing net dipoles: linear CO2 with two equal opposite bond dipoles cancelling to zero, and bent H2O whose two dipoles add to a nonzero net dipole pointing toward the oxygen', [
        ceTxt(380, 32, 'geometry decides the verdict: CO₂ cancels, H₂O does not', 14, fcE.tealInk),
        ceBox(30, 52, 340, 244, fcE.paper, fcE.sep, 8),
        ceTxt(200, 76, 'CO₂ · linear · net dipole zero', 13, fcE.ink, 'middle', '700'),
        ceTxt(120, 165, 'O', 16, fcE.ink, 'middle', '700'),
        ceTxt(200, 165, 'C', 16, fcE.ink, 'middle', '700'),
        ceTxt(280, 165, 'O', 16, fcE.ink, 'middle', '700'),
        ceLine(132, 161, 188, 161, fcE.ink, 2),
        ceLine(132, 169, 188, 169, fcE.ink, 2),
        ceLine(212, 161, 268, 161, fcE.ink, 2),
        ceLine(212, 169, 268, 169, fcE.ink, 2),
        ceArrow(172, 140, 134, 140, fcE.orange),
        ceArrow(228, 140, 266, 140, fcE.orange),
        ceTxt(122, 132, 'δ−', 12, fcE.tealInk),
        ceTxt(178, 132, 'δ+', 12, fcE.orange),
        ceTxt(222, 132, 'δ+', 12, fcE.orange),
        ceTxt(278, 132, 'δ−', 12, fcE.tealInk),
        ceTxt(200, 232, 'two equal C–O dipoles (ΔEN 1.0)', 12, fcE.mid),
        ceTxt(200, 256, 'opposite directions in a straight line', 12, fcE.mid),
        ceTxt(200, 280, 'sum: zero — nonpolar molecule', 12.5, fcE.ink, 'middle', '700'),
        ceBox(390, 52, 340, 244, fcE.paper, fcE.sep, 8),
        ceTxt(560, 76, 'H₂O · bent · net dipole nonzero', 13, fcE.ink, 'middle', '700'),
        ceTxt(560, 150, 'O', 16, fcE.ink, 'middle', '700'),
        ceTxt(505, 205, 'H', 16, fcE.ink, 'middle', '700'),
        ceTxt(615, 205, 'H', 16, fcE.ink, 'middle', '700'),
        ceLine(548, 160, 516, 194, fcE.ink, 2),
        ceLine(572, 160, 604, 194, fcE.ink, 2),
        ceTxt(560, 126, 'δ−', 12, fcE.tealInk),
        ceTxt(505, 232, 'δ+', 12, fcE.orange),
        ceTxt(615, 232, 'δ+', 12, fcE.orange),
        ceArrow(560, 240, 560, 180, fcE.tealInk, 2.2),
        ceTxt(560, 258, 'the two dipoles only partly oppose', 12, fcE.mid),
        ceTxt(560, 282, 'net dipole: nonzero — polar molecule', 12.5, fcE.ink, 'middle', '700'),
        ceTxt(380, 322, 'polar bonds are not enough: only geometry decides whether the dipoles cancel', 12.5, fcE.ink),
      ]) },
    { kind: 'callout', tone: 'insight', title: 'The symmetric-cancellation read', text: 'Polar bonds do not guarantee a polar molecule — that is this fold’s deepest read, and CO₂ proves it with two ΔEN-1.0 bonds summing to zero. The working ritual is always two questions in order: first, are the bonds polar at all (ΔEN ≠ 0)? Second, does the geometry cancel them — equal dipoles aimed exactly opposite on one straight line cancel, and anything less symmetric leaves a residual? Bond dipoles are vectors: size from ΔEN, direction from the drawing. Molecules that pass question one but fail question two — CO₂ is the exam’s favourite — are the reward for holding both questions separately.' },
    { kind: 'para', text: 'Two more verdicts close the fold, both by the ritual. Methane: each C–H bond leans only a little (ΔEN 0.4), and the four small dipoles spread symmetrically through space — methane’s famous tetrahedron, whose full shape rules wait in the book ahead — so they cancel and CH₄ is nonpolar. Hydrogen chloride: one bond dipole of size 0.9 and nothing to cancel it against — one arrow, no partner, the verdict is polar on sight. And chlorine is zero twice over: no lean (ΔEN 0) and no arrows to sum. Four molecules, four clean verdicts, one ritual — and the ritual is exactly the skill the final section drills.' },

    { kind: 'heading', text: 'Reading the Ledger Like a Chemist' },
    { kind: 'para', text: 'Everything this lesson built — the census, the four-move construction, the parameter table, the audit, the two folds — assembles into a working loop a chemist runs without thinking: BUILD the drawing, PRICE the bonds, JUDGE the molecule. Three worked reads now run the loop end to end, each on fresh material, each using nothing but tools you have already paid for. Then the exercises hand you the loop for solo runs.' },
    { kind: 'para', text: 'READ ONE — build a stranger: hydrogen cyanide, HCN. Census: $1 + 4 + 5 = 10$. Skeleton: hydrogen never takes the centre, and carbon (2.5) is less electronegative than nitrogen (3.0), so the frame is H–C–N, spending 4. The remaining 6 deal onto nitrogen as three lone pairs — and carbon audits only 4, four short. Nitrogen lends one pair: the C–N bond doubles, carbon audits 6, nitrogen still 8. Carbon is still short, so nitrogen lends a second pair: the bond triples, carbon audits 8, nitrogen keeps exactly one lone pair. Final: H–C≡N, all 10 placed — 8 in bonds, 2 in the lone pair. The exercise set draws this ladder for you; run it yourself first, then check.' },
    { kind: 'para', text: 'READ TWO — price a reaction from the table: the decomposition 2HCl → H₂ + Cl₂. Break the left side’s two H–Cl bonds: $2 \\times 431 = 862$ kJ paid. Form the right side’s H–H and Cl–Cl: $436 + 242 = 678$ kJ returned. Net: $862 - 678 = +184$ kJ per equation — endothermic, +92 per mol of HCl pulled apart, the exact mirror of section 3’s formation estimate, as the ledger promised. This is the chemist’s estimate in its purest form: no experiment, just broken-minus-formed arithmetic on pinned rows. It also carries a warning the parameter table makes visible: the estimate is only as good as the table, and this one prices no solvent, no pressure, no temperature — it is the bond ledger alone, and says so honestly.' },
    { kind: 'para', text: 'READ THREE — judge a molecule: run the two-question ritual on the day’s suspects. Hydrogen chloride: bonds polar (0.9), geometry is one bond with nothing to cancel — polar. Carbon dioxide: bonds polar (1.0), geometry linear and symmetric — cancels, nonpolar. Water: bonds polar (1.4), geometry bent — residual survives, polar. Methane: bonds only faintly polar (0.4), geometry symmetric through and through — cancels, nonpolar. Two questions, four verdicts, no measurement: the ritual is fast because the Lewis build already drew the geometry, and ΔEN prices the arrows. Build, then price, then judge — the loop closes.' },
    { kind: 'example', title: 'The verdict chain on ammonia, end to end', steps: [
      'Bonds: each N–H leans by $3.0 - 2.1 = 0.9$ on the pinned electronegativity ladder — the bonds are polar, question one answered yes.',
      'Geometry: the section 2 build shows three bonds AND one lone pair on nitrogen; the lone pair pushes the three N–H arrows into a squat pyramid, stacked toward the nitrogen side.',
      'Verdict: three equal dipoles aimed pyramid-wise never fully cancel — ammonia carries a net dipole and is polar.',
      'Thought experiment to finish: three equal dipoles spread evenly at 120° in a flat triangle WOULD cancel exactly; the lone pair is the whole difference. Geometry is the hinge of every verdict.',
    ], answer: 'NH₃ is polar: polar N–H bonds (ΔEN 0.9) arranged pyramid-wise by the lone pair leave a net dipole pointing toward the nitrogen.' },
    { kind: 'para', text: 'Step back and see the chapter’s shape from here. Lesson 5.2 recorded the ionic trade and this lesson its twin: transfer versus sharing, lattice versus molecule — and the same ledger now explains how molecules differ among themselves, through bond order, length and enthalpy; through the audit that polices our drawings and the resonance that forgives them; through the fold that assembles a pair from one side and the fold that tilts it. One honest hand-off before the covers close: when a central atom’s bonds seem to demand several different geometries from one electron census — carbon writing four equal bonds, water’s kink, ammonia’s pyramid — the deeper books re-cast the seats as hybrids and speak of hybridisation. Park the word. Everything a first pass needs runs on the ledger you now own, and the next lessons build on this ledger, not beyond it.' },
    { kind: 'para', text: 'A closing discipline, the working chemist’s ten-second habits. When a formula lands on your bench: run the census aloud, seat the skeleton with hydrogen at the edges, spend lone pairs outward, borrow into the middle until every octet closes — then audit formally if any drawing had a choice. When a reaction lands: price it broken-minus-formed from the pinned rows and read the sign before touching a calorimeter. When a polarity question lands: two questions in order — lean, then cancellation. Drill the loop on the seven pinned molecules until each read is a reflex; fluency here is what every later chapter — solutions, acids, the organic book — silently assumes you already own.' },

    { kind: 'quiz', items: [
      { q: 'Oxygen brings 6 valence electrons and hydrogen 1. What is the valence census of H₂O — the budget a correct Lewis drawing must spend exactly?', options: ['8', '6', '10', '16'], answer: 0, explain: 'The census is the sum of every atom’s valence contribution: $6 + 1 + 1 = 8$. Six counts only the oxygen and forgets the hydrogens; 10 is N₂ or HCN’s budget; 16 belongs to CO₂. A wrong census silently ruins every later move of the build, which is why counting it is always move one.' },
      { q: 'Which sequence orders the three diatomic molecules by INCREASING bond length?', options: ['O₂ < F₂ < N₂', 'F₂ < O₂ < N₂', 'N₂ < O₂ < F₂', 'N₂ < F₂ < O₂'], answer: 2, explain: 'More shared pairs pull the nuclei closer: triple-bonded N₂ is shortest at 109.8 pm, double-bonded O₂ next at 121 pm, single-bonded F₂ longest at 143 pm. Length runs opposite to bond order, so the ladder climbs N₂ → O₂ → F₂; any other sequence swaps a rung.' },
      { q: 'In the ozone drawing with a double bond on the left and a single bond on the right, the formal charge of the single-bonded terminal oxygen is:', options: ['−1', '0', '+1', '+2'], answer: 0, explain: 'The audit charges it three lone pairs (6 electrons) against its valence of 6 and half of its one shared pair: $6 - 6 - 1 = -1$. The double-bonded terminal audits to 0 and the central oxygen to +1, and the three scores sum to 0 — the consistency check every legal drawing of a neutral molecule must pass.' },
      { q: 'Ammonia meets H⁺ and becomes NH₄⁺. In the NEW fourth N–H bond, the two shared electrons:', options: ['come one from nitrogen and one from the proton', 'both come from the nitrogen’s lone pair', 'both come from the bare proton', 'appear from stored bond energy'], answer: 1, explain: 'The proton arrives with zero electrons — an empty shelf — so the pair it shares must come entirely from ammonia’s lone pair; that both-from-one-side origin is what the name coordinate records. The honesty line afterwards: the finished bond is identical to the other three, and all four N–H bonds in NH₄⁺ are equivalent.' },
      { q: 'Which molecule contains strongly polar bonds yet has ZERO net dipole?', options: ['H₂O', 'HCl', 'NH₃', 'CO₂'], answer: 3, explain: 'Each C=O bond leans by ΔEN 1.0, but CO₂’s linear geometry aims the two equal dipoles exactly opposite, so their vector sum is zero — polar bonds, nonpolar molecule. H₂O is bent and nets a dipole; HCl has a single uncancellable dipole; NH₃’s pyramidal arrangement leaves a residual. Geometry, not ΔEN alone, closes every verdict.' },
    ] },
    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Build the Lewis structure of N₂ from its census of 10, naming all four moves, and state the final drawing in words.', solution: [
          'Split the census: nitrogen brings 5 each, so the budget is $5 + 5 = 10$.',
          'Skeleton: one N–N single bond spends 2, leaving 8.',
          'Deal the 8 as lone pairs, two on each nitrogen: each atom now audits 2 shared plus 4 lone = 6 — one pair short of an octet on both sides.',
          'Now borrow: each nitrogen lends one lone pair into the middle, the single bond swells to a triple, and each atom keeps one lone pair — 6 shared plus 2 lone = 8 around each, and the books close at $6 + 2 + 2 = 10$.',
        ], answer: 'N₂ is N≡N with one lone pair on each nitrogen: all 10 electrons placed, both octets full.' },
        { q: 'The pinned lengths are H–H 74 pm and H–Cl 127 pm. Which bond is longer, which should be stronger, and do the pinned enthalpies agree?', solution: [
          'Compare lengths: 74 < 127, so H–Cl is the longer bond, by 53 pm.',
          'Apply the working rule — longer bond, weaker bond — and predict H–H should hold more strongly.',
          'Check the pinned enthalpies: H–H 436 kJ/mol against H–Cl 431 — H–H is indeed the stronger, by a narrow $436 - 431 = 5$ kJ/mol.',
          'Hence the direction agrees; the closeness of the two values is a reminder that cross-couple strength comparisons need caution, not that the rule failed.',
        ], answer: 'H–Cl is longer (127 vs 74 pm) and weaker: the pinned enthalpies agree, 431 vs 436 kJ/mol.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Build CO₂ from its census of 16, then verify the finished drawing with a formal-charge audit of all three atoms.', solution: [
          'Census: $4 + 6 + 6 = 16$. Skeleton O–C–O (carbon central: the least electronegative atom present) spends 4, leaving 12.',
          'Deal lone pairs to the terminals: three on each oxygen uses all 12 — but carbon now audits only 4, four short of an octet.',
          'Borrow one pair from each oxygen: two double bonds form, each oxygen keeps two lone pairs, and the census still closes at $8 + 4 + 4 = 16$.',
          'Audit: carbon $\\mathrm{FC} = 4 - 0 - \\tfrac{1}{2}(8) = 0$; either oxygen $\\mathrm{FC} = 6 - 4 - 2 = 0$; the sum is 0 — the drawing passes clean, no resonance needed.',
        ], answer: 'O=C=O with two lone pairs on each O; every formal charge is 0.' },
        { q: 'From the pinned bond enthalpies, compute ΔH for 2HCl → H₂ + Cl₂ per equation and per mol of HCl, and read the sign.', solution: [
          'Split the ledger: breaking two H–Cl bonds costs $2 \\times 431 = 862$ kJ.',
          'Forming one H–H and one Cl–Cl returns $436 + 242 = 678$ kJ.',
          'So the net is $862 - 678 = +184$ kJ per equation as written.',
          'Per mol of HCl decomposed: $184 / 2 = +92$ kJ — positive, so decomposition is endothermic, the exact mirror of the −184 kJ formation estimate of section 3.',
        ], answer: '+184 kJ per equation, +92 kJ per mol of HCl — endothermic, and the ledger closes both ways.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Draw both resonance drawings of ozone, compute all three formal charges in each, and state what the real molecule is — including the bond order each O–O bond carries in the hybrid.', solution: [
          'Census: $6 + 6 + 6 = 18$. Skeleton O–O–O spends 4; deal lone pairs to the terminals (6 each) and the last 2 to the centre — the central oxygen audits 6, one pair short, so borrow from one side. Two equivalent drawings result: double bond left, or right.',
          'Audit drawing one (double left): central $\\mathrm{FC} = 6 - 2 - \\tfrac{1}{2}(6) = +1$; double-bonded terminal $6 - 4 - 2 = 0$; single-bonded terminal $6 - 6 - 1 = -1$ — sum 0, legal.',
          'Audit drawing two (double right): the scores mirror to −1, +1, 0 — sum again 0, equally legal.',
          'Hence neither drawing alone is the molecule: the hybrid holds both O–O bonds identical at bond order 1.5, with the −1 averaged to a half on each terminal. The strip below shows both drawings with their badges.',
        ], answer: 'Both drawings carry +1 on the central O, 0 on the double-bonded terminal, −1 on the single-bonded terminal (sum 0); the real ozone is the resonance hybrid — two equal O–O bonds of order 1.5.', figures: [{ caption: 'The ozone formal-charge strip: both resonance drawings with their per-atom badges — +1 on the central oxygen, 0 and −1 split between the terminals, summing to zero in each drawing.', svg: fchemE(760, 280, 'Ozone formal charge strip: two resonance drawings with formal charge badges plus 1 on the central oxygen, 0 on the double bonded terminal and minus 1 on the singly bonded terminal, summing to zero', [
              ceTxt(380, 34, 'the ozone ledger: formal charges sum to zero', 14, fcE.tealInk),
              ceTxt(380, 62, 'FC = V − lone pairs − half the shared', 12.5, fcE.mid),
              ceTxt(160, 130, 'O', 16, fcE.ink, 'middle', '700'),
              ceTxt(250, 130, 'O', 16, fcE.ink, 'middle', '700'),
              ceTxt(340, 130, 'O', 16, fcE.ink, 'middle', '700'),
              ceLine(172, 126, 236, 126, fcE.ink, 2),
              ceLine(172, 134, 236, 134, fcE.ink, 2),
              ceLine(264, 130, 326, 130, fcE.ink, 2),
              ceLone(160, 100), ceLone(160, 160), ceLone(250, 100),
              ceLone(340, 100), ceLone(320, 160), ceLone(360, 160),
              ceBadge(160, 200, '0', fcE.green),
              ceBadge(250, 200, '+1', fcE.orange),
              ceBadge(340, 200, '−1', fcE.red),
              ceTxt(250, 244, 'drawing one', 12, fcE.mid),
              ceArrow(388, 130, 410, 130, fcE.ink),
              ceArrow(412, 130, 390, 130, fcE.ink),
              ceTxt(430, 130, 'O', 16, fcE.ink, 'middle', '700'),
              ceTxt(520, 130, 'O', 16, fcE.ink, 'middle', '700'),
              ceTxt(610, 130, 'O', 16, fcE.ink, 'middle', '700'),
              ceLine(444, 130, 506, 130, fcE.ink, 2),
              ceLine(532, 126, 596, 126, fcE.ink, 2),
              ceLine(532, 134, 596, 134, fcE.ink, 2),
              ceLone(430, 100), ceLone(410, 160), ceLone(450, 160),
              ceLone(520, 100), ceLone(610, 100), ceLone(610, 160),
              ceBadge(430, 200, '−1', fcE.red),
              ceBadge(520, 200, '+1', fcE.orange),
              ceBadge(610, 200, '0', fcE.green),
              ceTxt(520, 244, 'drawing two', 12, fcE.mid),
              ceTxt(380, 268, 'the two drawings flip; the real ozone is their average — each O–O bond order 1.5', 12.5, fcE.ink),
            ]) }] },
        { q: 'Run the full loop on hydrogen cyanide: build HCN from its census of 10, then give the polarity verdict from geometry plus ΔEN.', solution: [
          'Census: $1 + 4 + 5 = 10$. Skeleton H–C–N — hydrogen never takes the centre, and carbon (2.5) is less electronegative than nitrogen (3.0) — spends 4.',
          'Deal the remaining 6 onto nitrogen as three lone pairs; carbon audits only 4, so nitrogen lends two pairs in turn: the C–N bond triples and nitrogen keeps one lone pair. Final: H–C≡N, all 10 placed — 8 in bonds and 2 in the lone pair.',
          'Geometry: carbon carries just two electron groups (the H–C and C≡N connections) and no lone pairs, so the ledger draws a straight rod — H, C and N in one line.',
          'Polarity: the H–C lean is ΔEN 0.4 and the C–N lean is $3.0 - 2.5 = 0.5$ — both small, both pointing along the rod toward the nitrogen, so they add rather than cancel. HCN is polar, with the δ− end at the nitrogen. The ladder below tracks the whole build.',
        ], answer: 'H–C≡N with one lone pair on N (census of 10 spent); linear, polar, δ− end at the nitrogen.', figures: [{ caption: 'The HCN build ladder: census 1 + 4 + 5 = 10 carried through the four steps to H–C≡N with one lone pair on nitrogen — every duet and octet full.', svg: fchemE(760, 300, 'HCN Lewis build ladder: four steps from a census of 10 to the structure hydrogen single bonded to carbon triple bonded to nitrogen with one lone pair on the nitrogen', [
              ceTxt(380, 34, 'the HCN build: census 1 + 4 + 5 = 10', 14, fcE.tealInk),
              ceBox(36, 62, 232, 44, fcE.panel, fcE.amber, 6),
              ceTxt(152, 90, 'census: H 1, C 4, N 5 = 10', 12.5, fcE.ink),
              ceBox(36, 114, 232, 44, fcE.paper, fcE.sep, 6),
              ceTxt(152, 142, 'skeleton H–C–N spends 4', 12.5, fcE.ink),
              ceBox(36, 166, 232, 44, fcE.panel2, fcE.orange, 6),
              ceTxt(152, 194, 'N takes the remaining 6', 12.5, fcE.ink),
              ceBox(36, 218, 232, 44, fcE.panel, fcE.teal, 6),
              ceTxt(152, 246, 'C is short: N lends 2 pairs', 12.5, fcE.ink),
              ceArrow(276, 150, 310, 150, fcE.ink),
              ceTxt(350, 150, 'H', 16, fcE.ink, 'middle', '700'),
              ceTxt(420, 150, 'C', 16, fcE.ink, 'middle', '700'),
              ceTxt(490, 150, 'N', 16, fcE.ink, 'middle', '700'),
              ceLine(362, 150, 408, 150, fcE.ink, 2),
              ceLine(432, 142, 478, 142, fcE.ink, 2),
              ceLine(432, 150, 478, 150, fcE.ink, 2),
              ceLine(432, 158, 478, 158, fcE.ink, 2),
              ceLone(528, 150, fcE.tealInk),
              ceTxt(560, 120, 'duet at H, octets at C and N', 12, fcE.tealInk, 'start'),
              ceTxt(560, 210, 'one lone pair stays on N', 12, fcE.mid, 'start'),
              ceTxt(520, 268, 'all 10 electrons placed — every duet and octet full', 12.5, fcE.ink),
            ]) }] },
      ] },
    ] },
  ],
}

export const lessonFchem504: Lesson = {
  id: 'fchem-metallic-sea',
  number: '5.4',
  title: 'Metallic Bonding',
  concepts: ['metallic bond', 'electron sea', 'delocalised electrons', 'cation core', 'malleability', 'ductility', 'electrical conductivity', 'thermal conductivity', 'lustre', 'alloy', 'interstitial alloy', 'substitutional alloy'],
  objectives: [
    'Draw the electron-sea model: a lattice of metal cation cores parked in a shared pool of delocalised outer electrons that belongs to the WHOLE crystal, not to any pair',
    'Explain how one picture accounts for the whole metallic property register — malleability and ductility, electrical conductivity, thermal conduction and lustre — and mark where the first-pass model stops',
    'Read the strength ladder as sea density: Na melts at 371 K and boils at 1156 K with one sea electron per atom, Cu melts at 1356 K with a fuller sea and tighter packing, W holds to 3683 K',
    'Contrast the metallic slide with the ionic crack of lesson 5.2: layers of cations slide through the sea without any like-charge alignment ever forming',
    'Describe both alloy architectures — steel\u2019s interstitial carbon and brass\u2019s substitutional zinc — and why the bump in the lattice hardens the metal',
  ],
  prerequisites: ['fchem-ionic-dress'],
  sources: ['ncert-class11-chem-bonding', 'jdlee-concise-inorganic'],
  blocks: [

    /* -------------------------------------------------------------- */
    /* Section 1 · The Third Dress                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Third Dress' },
    { kind: 'para', text: 'Two roads to a noble census are now on the table: the transfer trade of lesson 5.2, where a metal hands electrons outright to a non-metal, and the sharing pacts of lesson 5.3, where non-metals pool pairs. But the map\u2019s left side poses a question neither road answers: what holds a block of PURE sodium together? Every atom in that block is a giver with the same sparse census — one outer electron each, no takers anywhere, nobody willing to receive. Transfer is impossible (both partners want to give), and outright sharing between two atoms fixes nothing (each Na pair would still be one electron short of a full octet between them). Yet the block holds: solid sodium sits on the shelf at room temperature, melts only at 371 K, and no sieve can separate it into atoms. The metals demand a third dress, and the dress is the strangest of the three.' },
    { kind: 'para', text: 'The answer: the metals SHARE WITH EVERYTHING AT ONCE. Every atom in the crystal lets go of its outer electron(s), and those electrons do not pair off two-by-two between neighbours — they delocalise into a single mobile POOL that flows through the entire crystal, belonging to no atom and to all of them. What remains visible is a lattice of cation cores: sodium\u2019s (2,8) kernels, each carrying its +1 charge, parked in fixed positions like oranges in a crate — while the shed outer electrons wash between them as a continuous sea. The metallic bond is the collective attraction of the positive cores for the negative sea that surrounds and permeates them. No single Na-Na "bond line" can be drawn, any more than you can point to one strand of glue holding a laminated sheet; the glue is the whole pool acting on the whole lattice. Figure A draws the picture honestly: fixed cores, mobile dots, no pair lines anywhere.' },
    { kind: 'para', text: 'Notice the census bookkeeping underneath. Each sodium atom arrived with (2,8,1); after donating to the sea, its core reads (2,8) — complete, noble-censused, stable as a kernel. The electron that left is not lost; it is IN the sea, and the sea in turn floods around every core, so every core sits embedded in more than enough negative charge to satisfy the attraction that the lost electron used to provide. The octet rule is still running the show — the cores ARE noble-censused — but the completion is collective rather than pairwise. This is also the honest answer to why metals cannot form discrete molecules: any single pair of sodium atoms, sharing one pair between two, would leave both cores competing for the same two electrons; only the crowd solution works. One honesty chip per this book\u2019s register: the sea is a FIRST-PASS model. The deeper truth — energy bands, the reason copper conducts and sulfur does not — belongs to the physical-chemistry book; here the sea earns its keep as the picture that explains the property register, and its edges are marked where it leaves off.' },
    { kind: 'figure', caption: 'The electron-sea map: a lattice of cation cores (each a noble-censused kernel with its + charge) parked in fixed rows, washed by a pool of delocalised outer electrons (the small teal dots) that belong to the whole crystal. No bond lines connect pairs — the attraction is collective, core-to-sea.', svg: fchemF(760, 560, 'Electron sea map: a four by five grid of sodium cation cores in fixed rows, small teal sea electrons scattered in every channel between them, no bond lines between pairs', [
        cfTxt(380, 28, 'the third dress: cores in a crate, electrons in a sea', 14, fcF.tealInk),
        cfTxt(380, 48, 'every core reads the noble census beneath; the shed electrons belong to everyone', 12, fcF.mid),
        cfCircle(coreX(0), coreY(0), 17, fcF.panel, fcF.amber, 2),
        cfTxt(coreX(0), coreY(0) + 5, '+', 13, fcF.orange, 'middle', '700'),
        cfCircle(coreX(1), coreY(0), 17, fcF.panel, fcF.amber, 2),
        cfTxt(coreX(1), coreY(0) + 5, '+', 13, fcF.orange, 'middle', '700'),
        cfCircle(coreX(2), coreY(0), 17, fcF.panel, fcF.amber, 2),
        cfTxt(coreX(2), coreY(0) + 5, '+', 13, fcF.orange, 'middle', '700'),
        cfCircle(coreX(3), coreY(0), 17, fcF.panel, fcF.amber, 2),
        cfTxt(coreX(3), coreY(0) + 5, '+', 13, fcF.orange, 'middle', '700'),
        cfCircle(coreX(4), coreY(0), 17, fcF.panel, fcF.amber, 2),
        cfTxt(coreX(4), coreY(0) + 5, '+', 13, fcF.orange, 'middle', '700'),
        cfCircle(coreX(0), coreY(1), 17, fcF.panel, fcF.amber, 2),
        cfTxt(coreX(0), coreY(1) + 5, '+', 13, fcF.orange, 'middle', '700'),
        cfCircle(coreX(1), coreY(1), 17, fcF.panel, fcF.amber, 2),
        cfTxt(coreX(1), coreY(1) + 5, '+', 13, fcF.orange, 'middle', '700'),
        cfCircle(coreX(2), coreY(1), 17, fcF.panel, fcF.amber, 2),
        cfTxt(coreX(2), coreY(1) + 5, '+', 13, fcF.orange, 'middle', '700'),
        cfCircle(coreX(3), coreY(1), 17, fcF.panel, fcF.amber, 2),
        cfTxt(coreX(3), coreY(1) + 5, '+', 13, fcF.orange, 'middle', '700'),
        cfCircle(coreX(4), coreY(1), 17, fcF.panel, fcF.amber, 2),
        cfTxt(coreX(4), coreY(1) + 5, '+', 13, fcF.orange, 'middle', '700'),
        cfCircle(coreX(0), coreY(2), 17, fcF.panel, fcF.amber, 2),
        cfTxt(coreX(0), coreY(2) + 5, '+', 13, fcF.orange, 'middle', '700'),
        cfCircle(coreX(1), coreY(2), 17, fcF.panel, fcF.amber, 2),
        cfTxt(coreX(1), coreY(2) + 5, '+', 13, fcF.orange, 'middle', '700'),
        cfCircle(coreX(2), coreY(2), 17, fcF.panel, fcF.amber, 2),
        cfTxt(coreX(2), coreY(2) + 5, '+', 13, fcF.orange, 'middle', '700'),
        cfCircle(coreX(3), coreY(2), 17, fcF.panel, fcF.amber, 2),
        cfTxt(coreX(3), coreY(2) + 5, '+', 13, fcF.orange, 'middle', '700'),
        cfCircle(coreX(4), coreY(2), 17, fcF.panel, fcF.amber, 2),
        cfTxt(coreX(4), coreY(2) + 5, '+', 13, fcF.orange, 'middle', '700'),
        cfCircle(coreX(0), coreY(3), 17, fcF.panel, fcF.amber, 2),
        cfTxt(coreX(0), coreY(3) + 5, '+', 13, fcF.orange, 'middle', '700'),
        cfCircle(coreX(1), coreY(3), 17, fcF.panel, fcF.amber, 2),
        cfTxt(coreX(1), coreY(3) + 5, '+', 13, fcF.orange, 'middle', '700'),
        cfCircle(coreX(2), coreY(3), 17, fcF.panel, fcF.amber, 2),
        cfTxt(coreX(2), coreY(3) + 5, '+', 13, fcF.orange, 'middle', '700'),
        cfCircle(coreX(3), coreY(3), 17, fcF.panel, fcF.amber, 2),
        cfTxt(coreX(3), coreY(3) + 5, '+', 13, fcF.orange, 'middle', '700'),
        cfCircle(coreX(4), coreY(3), 17, fcF.panel, fcF.amber, 2),
        cfTxt(coreX(4), coreY(3) + 5, '+', 13, fcF.orange, 'middle', '700'),
        cfDot(coreX(0) + 65, coreY(0) + 55), cfDot(coreX(1) + 65, coreY(0) + 55), cfDot(coreX(2) + 65, coreY(0) + 55), cfDot(coreX(3) + 65, coreY(0) + 55),
        cfDot(coreX(0) + 45, coreY(0) + 80), cfDot(coreX(1) + 85, coreY(0) + 80), cfDot(coreX(2) + 50, coreY(0) + 80), cfDot(coreX(3) + 90, coreY(0) + 80),
        cfDot(coreX(0) + 65, coreY(1) + 55), cfDot(coreX(1) + 65, coreY(1) + 55), cfDot(coreX(2) + 65, coreY(1) + 55), cfDot(coreX(3) + 65, coreY(1) + 55),
        cfDot(coreX(0) + 90, coreY(1) + 80), cfDot(coreX(1) + 40, coreY(1) + 80), cfDot(coreX(2) + 85, coreY(1) + 80), cfDot(coreX(3) + 50, coreY(1) + 80),
        cfDot(coreX(0) + 65, coreY(2) + 55), cfDot(coreX(1) + 65, coreY(2) + 55), cfDot(coreX(2) + 65, coreY(2) + 55), cfDot(coreX(3) + 65, coreY(2) + 55),
        cfDot(coreX(0) + 50, coreY(2) + 80), cfDot(coreX(1) + 90, coreY(2) + 80), cfDot(coreX(2) + 45, coreY(2) + 80), cfDot(coreX(3) + 85, coreY(2) + 80),
        cfDot(coreX(0) + 65, coreY(3) + 45), cfDot(coreX(1) + 65, coreY(3) + 45), cfDot(coreX(2) + 65, coreY(3) + 45), cfDot(coreX(3) + 65, coreY(3) + 45),
        cfCircle(60, 505, 13, fcF.panel, fcF.amber, 2),
        cfTxt(60, 510, '+', 13, fcF.orange, 'middle', '700'),
        cfTxt(96, 510, 'a cation core: the (2,8) kernel with its +1', 12, fcF.mid, 'start'),
        cfDot(452, 505, fcF.teal),
        cfDot(464, 505, fcF.teal),
        cfTxt(492, 510, 'a sea electron: mobile, unpaired', 12, fcF.mid, 'start'),
        cfTxt(380, 548, 'the sea floods every channel — pull any core and the sea follows; slide a row and the sea follows', 12.5, fcF.ink),
      ]) },
    { kind: 'image', src: '/figures/foundation-chemistry/fchem-5-4-copper.webp', alt: 'Bright copper wire strands twisted together and partially stripped of insulation, showing the metal drawn into flexible cable — the everyday face of the delocalised electron sea at work', caption: 'Copper wire: strand after strand drawn through dies without breaking — the sea lets rows of cores glide past one another (ductility) while the same pool carries the current (conductivity). One pool, two properties, one photograph.' },
    { kind: 'para', text: 'One misread dies here before it can form: the metallic bond is NOT an ionic bond with electron donors standing by. In the ionic crystal of lesson 5.2, the electrons changed OWNERS — Na⁺ and Cl⁻ are distinct charged bodies, and the attraction runs between fixed opposite charges. In the metal, the electrons changed CITIZENSHIP: they belong to no owner at all, and the attraction runs between every core and the shared pool. There are no anions in a metal — nothing negative is stationary — and there are no pairs. When this lesson\u2019s exam questions ask you to "state the nature of the metallic bond", the earning answer names the delocalised pool and the collective core-to-sea attraction, and explicitly denies both the pair-bond picture and the ionic picture. The sea is the whole point; lose the sea and you have lost the model.' },

    /* -------------------------------------------------------------- */
    /* Section 2 · The Sea Explains the Metal Properties               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Sea Explains the Metal Properties' },
    { kind: 'para', text: 'A model earns its place by explaining what was already known, and the sea explains the entire metallic property register in one sweep — which is why the malleability-and-cohesive-force fold and the structure-and-bonding fold of the chapter plan both live in this one section. Start with the property that gave the sea its name. Metals conduct electricity superbly — sodium\u2019s conductivity is about 2.1×10⁷ siemens per metre at room temperature, copper\u2019s better still — because conduction IS mobile charge carriers, and the sea is an ocean of them: push electrons in one end of a wire and sea electrons flow out the other, while the cation cores never move at all. Solid ionic NaCl (ions locked), solid iodine (no carriers at all) and solid copper (a full sea) make the three-way comparison every exam paper reaches for. The same mobility answers heat: jiggle the cores at the flame-end of a spoon and the sea electrons pick up the jiggling and ferry it down the length far faster than the slow core-to-core vibration alone — which is why metals feel cold to the touch and why pans wear metal bottoms.' },
    { kind: 'para', text: 'The malleability-and-cohesive-force fold is the sea\u2019s second victory, and it is best told as the direct opposite of lesson 5.2\u2019s crack. Strike an ionic crystal and layers must slide — and sliding aligns like charges along the slip plane, repulsion ignites, the crystal cleaves. Strike a metal bar and layers slide TOO — but sliding through the sea breaks nothing: as one row of cores glides over the next, the sea simply flows along, and the cores remain bathed in negative charge on every side throughout the slide. The attraction never switches off, so the metal DENTS (malleable) and DRAWS into wire (ductile) instead of shattering. The cohesive force — the sum of every core\u2019s pull on the shared sea — survives the deformation wholesale. Gold hammered into leaf, copper drawn into cable: both are the sea refusing to let go, while salt crystals split along flat planes under the same treatment. One picture, two opposite verdicts, and the verdict is diagnostic of the bond type underneath.' },
    { kind: 'para', text: 'The register\u2019s remaining members fall the same way. LUSTRE: the sea\u2019s mobile electrons respond to incident light and re-emit it, giving the characteristic metallic sheen — the reason polished iron and silver act as mirrors while sulfur sits matte. (The full optics is band-theory territory; the sea gives the honest first-pass version, marked as such.) THERMAL conduction was covered above — the sea ferries the jiggling. And the structure-and-bonding fold closes the trio: metals, like ionic crystals, are held in extended lattices rather than molecules, so their melting points sit in the network register (section 3\u2019s ladder) rather than the molecular one — but unlike the ionic lattice, the metal lattice conducts as a SOLID, because the sea is already mobile at room temperature. That single contrast — solid conductor versus solid insulator — is the fastest exam-safe way to tell a metal from an ionic solid without melting anything.' },
    { kind: 'figure', caption: 'The slide-versus-crack split: a metal\u2019s rows glide through the sea and the attraction never switches off (left); an ionic lattice\u2019s rows slide into like-charge alignment and the plane blows apart (right). Same blow, opposite verdicts.', svg: fchemF(760, 380, 'Slide versus crack: left panel shows metal core rows gliding through the sea with attraction intact, right panel shows ionic rows aligned like charge to like charge along a crack', [
        cfTxt(380, 26, 'the slide-versus-crack split: what happens mid-deformation', 14, fcF.tealInk),
        cfBox(40, 50, 330, 280, fcF.paper, fcF.sep, 10),
        cfTxt(205, 78, 'the metallic slide', 13, fcF.ink, 'middle', '700'),
        cfCircle(95, 140, 15, fcF.panel, fcF.amber, 2),
        cfTxt(95, 145, '+', 12, fcF.orange, 'middle', '700'),
        cfCircle(205, 140, 15, fcF.panel, fcF.amber, 2),
        cfTxt(205, 145, '+', 12, fcF.orange, 'middle', '700'),
        cfCircle(315, 140, 15, fcF.panel, fcF.amber, 2),
        cfTxt(315, 145, '+', 12, fcF.orange, 'middle', '700'),
        cfCircle(130, 210, 15, fcF.panel, fcF.amber, 2),
        cfTxt(130, 215, '+', 12, fcF.orange, 'middle', '700'),
        cfCircle(240, 210, 15, fcF.panel, fcF.amber, 2),
        cfTxt(240, 215, '+', 12, fcF.orange, 'middle', '700'),
        cfDot(160, 140), cfDot(173, 152), cfDot(250, 140), cfDot(283, 152),
        cfDot(185, 210), cfDot(198, 222), cfDot(275, 210), cfDot(308, 222),
        cfDot(160, 290), cfDot(250, 290), cfDot(198, 302),
        cfTxt(205, 258, 'rows glide; the sea flows along', 12.5, fcF.ink),
        cfTxt(205, 308, 'attraction never switches off → DENT', 12.5, fcF.green, 'middle', '700'),
        cfBox(390, 50, 330, 280, fcF.panel2, fcF.orange, 10),
        cfTxt(555, 78, 'the ionic crack', 13, fcF.ink, 'middle', '700'),
        cfCircle(430, 140, 15, fcF.white, fcF.orange, 2),
        cfTxt(430, 145, '+', 12, fcF.orange, 'middle', '700'),
        cfCircle(530, 140, 15, fcF.white, fcF.orange, 2),
        cfTxt(530, 145, '+', 12, fcF.orange, 'middle', '700'),
        cfCircle(630, 140, 15, fcF.white, fcF.orange, 2),
        cfTxt(630, 145, '+', 12, fcF.orange, 'middle', '700'),
        cfCircle(470, 210, 15, fcF.white, fcF.orange, 2),
        cfTxt(470, 215, '+', 12, fcF.orange, 'middle', '700'),
        cfCircle(570, 210, 15, fcF.white, fcF.orange, 2),
        cfTxt(570, 215, '+', 12, fcF.orange, 'middle', '700'),
        cfCircle(666, 210, 15, fcF.white, fcF.orange, 2),
        cfTxt(666, 215, '+', 12, fcF.orange, 'middle', '700'),
        cfCircle(470, 290, 15, fcF.white, fcF.teal, 2),
        cfTxt(470, 295, '−', 12, fcF.tealInk, 'middle', '700'),
        cfCircle(570, 290, 15, fcF.white, fcF.teal, 2),
        cfTxt(570, 295, '−', 12, fcF.tealInk, 'middle', '700'),
        cfLine(400, 176, 428, 170, fcF.red, 2),
        cfLine(428, 170, 456, 182, fcF.red, 2),
        cfLine(456, 182, 484, 170, fcF.red, 2),
        cfLine(484, 170, 512, 182, fcF.red, 2),
        cfLine(512, 182, 540, 170, fcF.red, 2),
        cfLine(540, 170, 568, 182, fcF.red, 2),
        cfLine(568, 182, 596, 170, fcF.red, 2),
        cfLine(596, 170, 624, 182, fcF.red, 2),
        cfLine(624, 182, 652, 170, fcF.red, 2),
        cfLine(652, 170, 680, 176, fcF.red, 2),
        cfTxt(555, 250, 'a half-slide: + faces + → REPULSION', 12.5, fcF.red, 'middle', '700'),
        cfTxt(555, 308, 'the plane blows apart → CLEAVE', 12.5, fcF.orange, 'middle', '700'),
        cfTxt(380, 360, 'the sea flows with the slide; the ionic lattice\u2019s attraction switches sides mid-slide', 12.5, fcF.ink),
      ]) },
    { kind: 'callout', tone: 'insight', title: 'One sea, four properties, zero exceptions at school depth', text: 'Conductivity (the sea IS mobile charge), malleability and ductility (slides never switch the attraction off), lustre (the sea re-emits light), thermal conduction (the sea ferries the jiggle) — every classic metallic property is the same delocalised pool doing a different job. When a question hands you a property and asks for the bond type, run the sea check first: "does the sea explain this in one move?" For the four register properties, the answer is always yes — and for brittleness it is always no, which is exactly how the ionic crack stays diagnostic.' },

    /* -------------------------------------------------------------- */
    /* Section 3 · The Strength Ladder                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Strength Ladder' },
    { kind: 'para', text: 'If the glue is core-attracting-sea, the glue\u2019s strength should scale with two variables: how many electrons each atom contributes to the sea, and how tightly the cores pack. The pinned strength ladder tests the logic. Sodium: one sea electron per atom, big core, loose packing — melting point 371 K (a hair above room temperature; sodium is the metal you can cut with a knife), boiling point 1156 K. Copper: more sea electrons per atom from its richer outer census, smaller core, much tighter packing — melting point 1356 K. Tungsten: the ladder\u2019s summit — melting point 3683 K, the metal that survives white-hot in a lamp filament. The direction is strictly rising, and the sea-density argument is the honest first-pass read: more delocalised electrons per core means more attraction per core; smaller cores packed tighter means shorter core-to-sea distances and stronger Coulomb pull throughout. Same law as the ionic menu of lesson 5.2 — charge product and distance — wearing metallic clothes.' },
    { kind: 'figure', caption: 'The strength ladder on one scale: Na melts at 371 K (one sea electron, loose packing), Cu at 1356 K (a richer sea, tighter cores), W at 3683 K (the school-ladder summit). Rising melting point tracks rising sea density and packing tightness.', svg: fchemF(760, 430, 'Strength ladder: three melting point bars, sodium 371 K, copper 1356 K, tungsten 3683 K, on a common scale', [
        cfTxt(380, 28, 'the strength ladder: melting point tracks sea density', 14, cfF_tealInk()),
        cfTxt(380, 48, 'same scale for all three bars — the rise is strictly Na < Cu < W', 12, cfF_mid()),
        cfLine(50, 330, 700, 330, fcF.mid, 2),
        cfBox(slX(0), 330 - slH(371), 110, slH(371), fcF.panel, cfF_amber(), 4),
        cfTxt(slX(0) + 55, 330 - slH(371) - 12, '371 K', 12.5, fcF.ink),
        cfBox(slX(1), 330 - slH(1356), 110, slH(1356), fcF.panel2, cfF_orange(), 4),
        cfTxt(slX(1) + 55, 330 - slH(1356) - 12, '1356 K', 12.5, fcF.ink),
        cfBox(slX(2), 330 - slH(3683), 110, slH(3683), fcF.panel, cfF_teal(), 4),
        cfTxt(slX(2) + 55, 330 - slH(3683) - 12, '3683 K', 12.5, fcF.ink),
        cfTxt(slX(0) + 55, 352, 'Na', 13, fcF.ink, 'middle', '700'),
        cfTxt(slX(0) + 55, 374, '1 sea e⁻, loose pack', 12, cfF_mid()),
        cfTxt(slX(1) + 55, 352, 'Cu', 13, fcF.ink, 'middle', '700'),
        cfTxt(slX(1) + 55, 374, 'richer sea, tight pack', 12, cfF_mid()),
        cfTxt(slX(2) + 55, 352, 'W', 13, fcF.ink, 'middle', '700'),
        cfTxt(slX(2) + 55, 374, 'the school summit', 12, cfF_mid()),
        cfTxt(380, 416, 'more sea electrons + tighter cores = stronger core-to-sea attraction = higher melting point', 12.5, fcF.ink),
      ]) },
    { kind: 'para', text: 'Two edges keep the ladder honest. First, the ladder ranks STRENGTH, not conductivity: tungsten\u2019s towering melting point does not make it a better wire — copper\u2019s combination of a rich sea with excellent ductility is why cables are copper, and tungsten\u2019s claim to fame is refusing to melt, which is why filaments are tungsten. The properties answer different questions, and the sea explains both without ranking them. Second, the ladder\u2019s arithmetic is directional, not convertible: "three and a half times the sea contribution" does not mean "three and a half times the melting point", because packing geometry, core size and the deeper band structure all share the billing. The ladder is another direction instrument — this chapter is full of them, and by now the pattern should be familiar: direction certain from the pinned numbers, magnitude approximate, edges marked. The exam respects that discipline precisely because it is the honest one.' },
    { kind: 'callout', tone: 'exam', title: 'The property-ladder classics, and how they are asked', text: 'Four shapes cover the metals at exam depth. (1) THE REGISTRATION QUESTION: given melting points and conductivity readings, classify the solid as ionic, molecular or metallic — the solid-conductor verdict (melts high AND conducts as a solid) is the metallic fingerprint. (2) THE SLIDE QUESTION: explain malleable-versus-brittle by what happens to the attraction during a layer slide — sea flows (metal dents), like-charge alignment ignites (salt cracks). (3) THE LADDER QUESTION: order Na, Cu, W by melting point and justify with sea density and packing — quote 371 < 1356 < 3683 K. (4) THE ALLOY QUESTION: name the architecture (interstitial or substitutional) and why hardness rises. Every shape is the sea model answering in one move; practice until each answer is a reflex, not an essay.' },

    /* -------------------------------------------------------------- */
    /* Section 4 · Alloys: Tuning the Sea                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Alloys: Tuning the Sea' },
    { kind: 'para', text: 'The sea\u2019s tolerance is the metals\u2019 superpower: because the glue is collective rather than pairwise, the lattice accepts FOREIGN atoms without the whole structure collapsing — and that acceptance is the alloy. Two architectures cover the school register. INTERSTITIAL: the guest atom is small enough to sit in the GAPS between host cores — carbon in iron is the flagship, steel\u2019s carbon wedged into the iron lattice\u2019s interstices without displacing any iron. SUBSTITUTIONAL: the guest atom is similar in size and simply REPLACES a host atom on its lattice site — zinc standing in for copper in brass, one atom at a time. Either way the sea absorbs the newcomer: the guest contributes (or borrows) from the shared pool, the cores stay parked, and the crystal remains a metal. No ionic lattice could survive such casual editing — displace a Cl⁻ with a sodium-sized stranger and the charge balance collapses; the sea simply renegotiates.' },
    { kind: 'para', text: 'Why does alloying HARDEN the metal? The malleability story of section 2 holds the answer: pure metals dent because rows of cores slide through the sea unimpeded — the plane between two rows is a smooth glide track. Drop a foreign atom onto that track and the glide meets a BUMP: an interstitial carbon sits IN the slip plane\u2019s path (steel), or a substitutional zinc is bigger or smaller than the copper it replaced, warping the plane locally (brass). Every bump forces the sliding rows to climb over it or detour around it, and enough bumps lock the glide entirely — which is why steel out-hardens pure iron and brass out-hardens pure copper. The strength-for-ductility trade is the alloy\u2019s ledger: you exchange some of the pure metal\u2019s glide for hardness, and the exact exchange rate is metallurgy\u2019s business. The carbon census of steel — how much carbon, which phases — is taught properly later in its own book; here the honest one-line register is: small guest in the gaps, glide meets bumps, hardness rises.' },
    { kind: 'para', text: 'The daily register makes the architecture visible. Stainless steel (iron + carbon interstitial, plus chromium for the rust resistance) builds bridges and knife blades; brass (copper + zinc substitutional) makes instruments and fittings; bronze (copper + tin, substitutional again) named an entire age of human history. In every case the alloy\u2019s achievement is the same negotiation: keep the sea\u2019s conductivity and workability where wanted, buy hardness with bumps where needed. And the register cuts both ways — pure metals are prized precisely where glide is the point (copper wire drawn mile after mile, gold leaf hammered thin), alloys where locks are the point (rails, springs, armour). Choosing between them is section 5\u2019s third worked read.' },
    { kind: 'callout', tone: 'warn', title: 'The misread that costs the alloy marks', text: 'An alloy is NOT a compound and NOT a solution in the ionic sense: there is no fixed small formula (steel\u2019s carbon varies continuously), no charge-balance ledger to audit, and no new substance with its own melting point in the molecular register — an alloy is a MIXTURE at the lattice scale, the sea renegotiated around guests. Writing "Fe₃C is the formula of steel" earns nothing; writing "carbon sits interstitially, the glide meets bumps, hardness rises" earns the marks. Keep the architecture words — interstitial and substitutional — precise, and the question is yours.' },

    /* -------------------------------------------------------------- */
    /* Section 5 · Reading Metals Like a Chemist                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Reading Metals Like a Chemist' },
    { kind: 'para', text: 'Three worked reads, each a full walk of one skill. READ ONE — PREDICT THE HARDER METAL FROM SEA DENSITY: magnesium versus sodium. Both are group metals with parked cores, but magnesium\u2019s outer census carries TWO electrons against sodium\u2019s one, and the Mg²⁺ core is smaller and doubly charged besides. So magnesium\u2019s sea is denser and the core-to-sea attraction runs harder on both terms — prediction: magnesium is harder, higher-melting, less glide-friendly than sodium. The register confirms: sodium is the knife-cuttable metal that must be stored under oil, while magnesium holds shape as a structural metal. Note the double counting — charge AND sea contribution point the same way here, which is why the prediction is safe; when the two terms disagree, the honest answer is "directions conflict, deeper book needed".' },
    { kind: 'figure', caption: 'The sea-density verdict: Na donates one sea electron to a +1 core; Mg donates two to a +2 core of smaller radius. Two terms of the attraction both rise — sodium cuts, magnesium holds.', svg: fchemF(760, 250, 'Sea density comparison: sodium one sea electron plus one core charge, magnesium two sea electrons plus two core charge, magnesium the harder metal', [
        cfTxt(380, 28, 'read one: the sea-density verdict, Na versus Mg', 14, cfF_tealInk()),
        cfBox(60, 55, 280, 120, fcF.paper, fcF.sep, 10),
        cfTxt(200, 90, 'Na', 16, fcF.ink, 'middle', '700'),
        cfTxt(200, 116, '1 sea electron · core +1 · big core', 12, cfF_mid()),
        cfTxt(200, 140, 'cuts with a knife; stored under oil', 12.5, fcF.orange),
        cfBox(420, 55, 280, 120, fcF.paper, fcF.sep, 10),
        cfTxt(560, 90, 'Mg', 16, fcF.ink, 'middle', '700'),
        cfTxt(560, 116, '2 sea electrons · core +2 · small core', 12, cfF_mid()),
        cfTxt(560, 140, 'structural metal; holds shape', 12.5, fcF.green),
        cfArrow(348, 115, 412, 115, fcF.orange, 2.2),
        cfTxt(380, 205, 'both attraction terms rise together → the sea grips harder → magnesium out-hardens sodium', 12.5, fcF.ink),
      ]) },
    { kind: 'para', text: 'READ TWO — THE CONDUCTIVITY VERDICT: a lab hands you three unlabelled solids, X (conducts as a solid, melts above 1300 K, dents under a hammer), Y (insulates as a solid, conducts when molten, cleaves cleanly under a blow) and Z (insulates always, melts near room temperature). Run the fingerprints in order. X conducts as a SOLID — only the sea is mobile in a solid — so X is metallic; the high melt and the dent agree (Cu-register). Y\u2019s solid-off/molten-on switch is the ionic signature of lesson 5.2\u2019s locked lattice, and the clean cleavage is the like-charge crack — Y is ionic (NaCl-register). Z never conducts and melts low — no carriers, no network, only nudge-apart molecules — Z is molecular (the Cl₂ register). Three solids, three bond types, three one-move verdicts: the whole chapter\u2019s property logic compressed into a single exam question, which is exactly why the question is popular.' },
    { kind: 'para', text: 'READ THREE — THE ALLOY-CHOICE REGISTER: a school workshop needs (a) wire that draws smoothly for a circuit practical, (b) a hammer face that never dents, (c) a coil that survives a red-hot burner. Reason each choice in one move. (a) Glide is the requirement — pure copper, substitution-free, its slip planes uncut; alloying would add bumps and stiffen the draw. (b) Locks are the requirement — a hardened alloy (a steel face), its interstitial carbon locking every glide track. (c) Refusal to melt is the requirement — the ladder\u2019s summit, tungsten (3683 K), the filament metal. Three choices, three different properties, all read off the same sea model: glide for the wire, bumps for the hammer, sea density plus packing for the coil. The register\u2019s power is precisely this — one picture, every shopping decision.' },
    { kind: 'example', title: 'Worked example: the alloy bump, drawn and read', steps: [
      'Set the pure-metal baseline: in pure copper, the plane between two core rows is a smooth glide track — a hammer blow slides rows through the sea, the attraction never switches off, the metal DENTS.',
      'Introduce the guest: substitutional zinc atoms (slightly different size) replace some copper atoms ON lattice sites; interstitial carbon (in steel) wedges into the gaps ALONG the glide paths.',
      'Re-run the slide: a gliding row now meets each guest as a bump — the rows must climb or detour, and with enough guests the glide locks.',
      'Read the ledger: hardness rises (the blow cannot glide), ductility falls (the wire-draw fights the same bumps), conductivity dips slightly (guests scatter the sea) — the alloy\u2019s three-way trade in one sentence.',
      'Name the architecture honestly: brass = substitutional (like-for-like on sites); steel = interstitial (carbon in the gaps); both are lattice-scale MIXTURES, never compounds with fixed formulas.',
    ], }, 

    { kind: 'heading', text: 'The Sea Reads the Census Book' },
    { kind: 'para', text: 'The sea model earns one deeper read before the worked finds: it reads the electron census of the whole periodic table. Every metal atom arrives at the pool carrying its outer census \u2014 sodium parks one electron in the sea, magnesium parks two \u2014 and the core that remains is a positive ion of predictable charge. The glue is then census arithmetic: a two-electron sea held by a +2 core pool pulls harder per atom than a one-electron sea held by a +1 core pool, which is the sea-density argument the strength ladder already made. The same bookkeeping explains why the metals live where they do on the map you walked in chapter 4: small outer censuses (one, two, three) with roomy cores are the sea\u2019s natural tenants \u2014 hand over the few, share the pool, and the whole block coheres.' },
    { kind: 'para', text: 'Conductivity re-reads through the same census. The pool is delocalised \u2014 no electron belongs to any particular core \u2014 so a battery\u2019s pull at one end of a wire nudges the whole pool, and electrons flow out the other end without any single bond having to break. Sodium\u2019s register of roughly 2.1 \u00d7 10\u2077 siemens per metre is the receipt for that flow: compare it with the ionic lattice from lesson 5.2, where the electrons are LOCKED into their transfer trade and the solid conducts nothing at all. One dress pools its electrons, the other imprisons them \u2014 and the conductivity ladder separates the dresses more cleanly than any single measurement you could name.' },
    { kind: 'callout', tone: 'exam', title: 'Conductivity versus temperature', text: 'The exam loves the direction question: what happens to a metal\u2019s conductivity as it warms? The sea explains it in one line \u2014 the cores vibrate harder, the pool scatters off the rattling cores, and the current meets more traffic. So conductivity FALLS as temperature rises, a direction every metal follows. Contrast the ionic route: an ionic solid conducts nothing when cold and solid, then jumps when melted or dissolved because the ions themselves become the mobile carriers. Two different carriers, two different directions \u2014 name the carrier and the answer writes itself.' },
    { kind: 'heading', text: 'Alloy Architects, Continued' },
    { kind: 'para', text: 'The alloy section\u2019s two architectures deserve their full names and their full logic. The INTERSTITIAL build slots small guests into the gaps between parked cores: carbon atoms living in iron\u2019s gaps make steel, and the guests jam the glide planes \u2014 the rows of cores can no longer slide past one another freely, so the metal hardens and the ductility drops. The SUBSTITUTIONAL build swaps guests onto the seats themselves: zinc atoms standing where copper atoms would stand make brass, and the odd-sized substitutes also snag the glide \u2014 more gently, so brass bends without shattering. Either way the sea tolerates the intrusion: a guest of almost any size still contributes or borrows pool electrons, which is exactly why metals alone among the bond types can be blended freely. Try the same trick on an ionic lattice and the charge book explodes; try it on a covalent network and the shared-pair geometry breaks. The sea\u2019s tolerance is the alloy\u2019s licence.' },
    { kind: 'example', title: 'READ FOUR \u2014 THE ALLOY-ARCHITECT AUDIT', steps: [
      'Name the guests and their seats: carbon sits in the GAPS of iron\u2019s lattice (interstitial) because carbon atoms are small enough to fit between the parked cores.',
      'Predict the consequence through the glide: gap guests jam the sliding planes hardest, so steel should be hard and notably less ductile than pure iron.',
      'Contrast the second build: zinc REPLACES copper on the seats (substitutional) because zinc atoms are close to copper in size \u2014 the snag on glide is gentler.',
      'Verdict with the sea\u2019s licence: brass stays workable and steel stays hard, and both exist only because the delocalised pool does not care which core donates it \u2014 the architecture is tuned by seat choice, and the glue survives every swap.',
    ] },
    { kind: 'example', title: 'READ FIVE \u2014 THE DUCTILITY WALK', steps: [
      'Re-walk the seat\u2019s slide-versus-crack figure: strike a metal and one plane of cores shifts a half-row sideways while the sea simply follows \u2014 the glue never needed any particular pair to stay put.',
      'Run the same strike on the ionic lattice of lesson 5.2: shifting one plane brings like-charged ions face to face, the repulsion tears the crystal, and the lattice cleaves \u2014 brittleness is the transfer trade\u2019s receipt.',
      'Compare with the covalent dress of lesson 5.3: shifting a plane there would have to break actual shared pairs mid-bond, so covalent networks resist until they snap.',
      'Write the one-line verdict: ductility belongs to the dress whose glue is not attached to any neighbour-pair \u2014 the sea is the only glue that survives a slide, and that is why the copper wire in this lesson\u2019s photograph was drawn through dies without breaking.',
    ] },
    { kind: 'para', text: 'The strength ladder also reads backward, and the backward read prices the alkali metals honestly. Run the ladder Na 371, Cu 1356, W 3683 K and ask what a ONE-electron sea over a roomy, low-charge core would feel like: the glue is the weakest the sea can be, the cores glide at the slightest warmth, and the metal is soft enough to cut with a knife \u2014 that is sodium, the ladder\u2019s bottom step. The same backward read explains the softness trend down group 1 that chapter 4\u2019s map promised: the census stays at one while the core grows roomier, the grip per atom thins, and the metal softens. The sea model did not just explain conductivity and ductility \u2014 it quietly explained a trend the periodic map had been showing all along.' },
    { kind: 'callout', tone: 'insight', title: 'Where the sea ends', text: 'Every model has a border, and the sea\u2019s border is the metalloid line. Move across a period from aluminium toward silicon and the outer electrons stop pooling: silicon\u2019s four outer electrons lock into a covalent network instead, and the free pool thins to almost nothing \u2014 silicon conducts, but barely, which is exactly why the computer industry could build semiconductors on it. The sea model does not fail at that border; it hands over honestly, the way the octet rule handed over to its exceptions in lesson 5.1. Metals where the pool is deep, metalloids where it is thin, nonmetals where it never forms \u2014 the sea\u2019s depth is the map\u2019s metalness.' },
    { kind: 'para', text: 'With the third dress fitted, the chapter\u2019s wardrobe stands complete: the transfer trade for the electron-hungry meeting the electron-loose, the shared-pair ledger for the gentler mutual grip, and now the pooled sea for the crowd of identical cores. Three dresses, one machine behind them all \u2014 count the outer census, find the gap to the nearest noble, and ask which wearing closes that gap most cheaply. The next lesson adds the dress that lives BETWEEN molecules rather than inside any particle, and it will be the weakest glue in the chapter with the loudest consequences.' },
    { kind: 'para', text: 'The strength ladder also wears an exam coat worth trying on. Coat one orders the metals: sodium 371, copper 1356, tungsten 3683 kelvin \u2014 and the answer is the sea-density read, one electron per roomy core against two per smaller core against the packed multi-electron pool of tungsten. Coat two asks the DIRECTION question: would a metal\u2019s melting point rise or fall moving left-to-right across a period, as the outer census grows from one toward four? The sea first deepens (more donors per core, the glue strengthens, the register climbs) and then the census turns covalent and the sea drains \u2014 the climb-and-fall shape chapter 4\u2019s map drew without explaining. Both coats hang on one hook: the glue is census arithmetic, and the ladder is its receipt.' },

    { kind: 'heading', text: 'The Seat\u2019s Ledger, Closed' },
    { kind: 'para', text: 'What this lesson bought, line by line: the third dress — cation cores parked in a delocalised sea that belongs to the whole crystal, the glue collective and ownerless; the property register read in one sweep (conductivity 2.1×10⁷ S/m-class for sodium\u2019s sea, malleable slide against the ionic crack, lustre, thermal ferry); the strength ladder Na 371 < Cu 1356 < W 3683 K read as sea density and packing; the alloy architectures — interstitial carbon in steel, substitutional zinc in brass — hardening the metal by bumping the glide; and the three worked reads turning the model into predictions. The final lesson of the chapter takes the glue OUTSIDE the bonds altogether: the weak, collective, utterly essential attractions BETWEEN molecules — hydrogen\u2019s weak glue, the reason water is liquid and ice floats.' },

    { kind: 'quiz', items: [
      { q: 'In the electron-sea model, the mobile electrons of a metal belong to…', options: ['the pair of atoms they came from', 'the individual cation cores nearest them', 'the whole crystal — a delocalised pool shared by every core', 'fixed positions between four neighbouring cores'], answer: 3, explain: 'Delocalisation IS the model: the shed outer electrons form one mobile pool flooding the entire lattice, owned by no atom. The moment the electrons belong to a pair or a fixed site, the picture has collapsed back into covalent or ionic bonding — and none of the metallic properties would follow.' },
      { q: 'Which property combination is the reliable fingerprint of a METALLIC solid at school depth?', options: ['insulates as a solid, conducts when molten, brittle', 'conducts as a solid, malleable, high melting point in the network register', 'insulates always, melts near room temperature, soft', 'conducts as a solid but shatters under a hammer'], answer: 0, explain: 'Only the sea is mobile in a SOLID, so solid-state conduction is the metallic fingerprint — and it pairs with malleability (the slide never switches the attraction off) and a network-register melting point. Option A is the ionic signature (locked ions, molten-on, cleaves), option C the molecular one.' },
      { q: 'Sodium melts at 371 K while copper melts at 1356 K and tungsten at 3683 K. The honest first-pass explanation for the strictly rising ladder is…', options: ['richer sea contribution per atom and tighter-packed, smaller cores strengthen the core-to-sea attraction', 'copper and tungsten have heavier atoms, and weight alone sets melting point', 'tungsten is an alloy, so its bumps lock the glide', 'sodium\u2019s electrons are lazier than tungsten\u2019s'], answer: 0, explain: 'The sea-density read: more delocalised electrons per core plus smaller, tighter cores means more attraction acting over shorter distances — Na (one sea electron, loose) < Cu (richer sea, tight) < W (the school summit). Mass alone fails (sodium\u2019s atoms are heavier than copper\u2019s per the map, yet it melts lowest), and tungsten is an element, not an alloy.' },
      { q: 'Steel is harder than pure iron because the interstitial carbon…', options: ['forms ionic bonds with the iron cores', 'replaces iron atoms on lattice sites', 'sits in the gaps along the glide planes, so sliding rows must climb bumps and the glide locks', 'dissolves the electron sea and stops all sliding'], answer: 2, explain: 'Interstitial architecture: small carbon atoms wedge into the gaps between iron cores — directly in the slip planes — so every layer slide meets a bump. Enough bumps and the glide locks: hardness up, ductility down. Option B describes the OTHER architecture (substitutional, as in brass), and option C would make steel an insulator — it is not.' },
      { q: 'An aluminium power line and a cast-iron hammer face make opposite demands on the same sea model. The correct pairing of demand and material logic is…', options: ['the line needs locks; the face needs glide', 'the line needs glide (drawn wire: pure metal, uncut slip planes); the face needs locks (hardened alloy: glide meets bumps)', 'both need maximum sea density, so both should be tungsten', 'the line conducts by ion migration, the face by electron pairs'], answer: 1, explain: 'Glide for the wire: pure metal, slip planes uncut by guests, the sea lets rows slide while the wire draws. Locks for the hammer: an alloy\u2019s bumps stop the glide, so the face dents not. Tungsten\u2019s summit answers a THIRD demand (refusing to melt), not these two — and conduction in metals is sea-electron drift, never ion migration or pair bonds.' },
    ] },

    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'State the three sentences of the electron-sea model: what the cores are, what the sea is, and what the glue is.', solution: [
          'The cores: every atom sheds its outer electron(s), leaving cation kernels that each read a complete noble census beneath — Na\u2019s core is the (2,8) kernel carrying +1.',
          'The sea: the shed outer electrons delocalise into one mobile pool that floods the whole crystal, owned by no atom and attracted to every core.',
          'The glue: the collective attraction of every positive core for the shared negative pool — no pair lines, no fixed partners, the network\u2019s total holds the metal together.',
        ], answer: 'Noble-censused cation cores parked in a lattice; a delocalised electron pool flooding the crystal; the collective core-to-sea attraction is the glue.' },
        { q: 'A hammer strikes a copper sheet and a salt crystal with the same force. Predict each outcome and name the one-line reason for each.', solution: [
          'Copper: DENTS. The rows of cores slide through the sea; during the slide every core stays bathed in the pool, the attraction never switches off, so the deformation is absorbed without fracture.',
          'Salt: CLEAVES. Sliding aligns like charges along the slip plane — rows of Na⁺ face rows of Na⁺ — and the like-charge repulsion blows the crystal apart along that plane.',
          'The contrast in one line: the sea flows with the slide; the ionic lattice\u2019s attraction switches sides mid-slide. Same blow, opposite verdicts, both diagnostic.',
        ], answer: 'Copper dents (the sea flows with the slide); salt cleaves (like charges align along the slip plane and repel).' },
      ] },
      { level: 'L3', questions: [
        { q: 'Magnesium and sodium sit side by side as group metals. Predict which is harder and higher-melting, and justify from the two attraction terms — then state the honest edge of the prediction.', solution: [
          'Term one, sea contribution: Mg\u2019s outer census donates TWO electrons per atom to the sea against Na\u2019s one — magnesium\u2019s pool is denser.',
          'Term two, cores: the Mg core is doubly charged (+2) AND smaller in radius than Na\u2019s +1 core — shorter core-to-sea distances, harder pull per core.',
          'Verdict: both terms point the same way, so magnesium out-hardens and out-melts sodium — which the register confirms (sodium cuts with a knife and stores under oil; magnesium works as a structural metal).',
          'The honest edge: when the two terms DISAGREE (a small core but a thin sea, say), the first-pass model cannot rank them confidently — direction instruments, not conversion tables; the deeper band-structure book owns the tie-breaks.',
        ], answer: 'Mg (2 sea electrons, +2 small core) beats Na (1, +1 big) on both attraction terms — harder and higher-melting; the edge: the model ranks confidently only when both terms agree.', figures: [{ caption: 'The Mg-vs-Na ladder: sea contribution (2 against 1) and core charge (+2 against +1) both favour magnesium, whose smaller core shortens every core-to-sea distance — sodium yields to the knife.', svg: fchemF(760, 240, 'Magnesium versus sodium ladder: two sea electrons against one, core plus two against plus one, magnesium harder', [
              cfTxt(380, 28, 'the sea-density verdict: two terms, one direction', 14, cfF_tealInk()),
              cfLine(380, 60, 380, 200, fcF.mid, 1.5, '6 5'),
              cfBox(80, 70, 250, 110, fcF.paper, fcF.sep, 10),
              cfTxt(205, 100, 'Na: 1 sea e⁻ · core +1 · larger core', 12.5, cfF_mid()),
              cfTxt(205, 128, 'both terms LOW → glue soft', 12.5, fcF.orange),
              cfTxt(205, 152, 'cuts with a knife', 12.5, fcF.ink),
              cfBox(430, 70, 250, 110, fcF.paper, fcF.sep, 10),
              cfTxt(555, 100, 'Mg: 2 sea e⁻ · core +2 · smaller core', 12.5, cfF_mid()),
              cfTxt(555, 128, 'both terms HIGH → glue firm', 12.5, fcF.green),
              cfTxt(555, 152, 'a structural metal', 12.5, fcF.ink),
              cfTxt(380, 226, 'when both attraction terms agree, the first-pass verdict is safe', 12.5, fcF.ink),
            ]) }] },
        { q: 'Brass hardens copper; steel hardens iron. Name each alloy\u2019s architecture, explain the hardening in one move each, and state the one misread to avoid about what an alloy IS.', solution: [
          'Brass: SUBSTITUTIONAL — zinc atoms, similar in size, stand in for copper atoms on lattice sites; each replacement locally warps the slip plane.',
          'Steel: INTERSTITIAL — carbon atoms, small, wedge into the GAPS between iron cores, sitting directly along the glide paths.',
          'The hardening move (both cases): a gliding row meets the guest as a bump — climb or detour — and with enough bumps the glide locks; hardness up, ductility down.',
          'The misread: an alloy is NOT a compound — no fixed formula (steel\u2019s carbon varies continuously), no charge-balance audit, a lattice-scale MIXTURE the sea renegotiates around guests.',
        ], answer: 'Brass substitutional, steel interstitial; guests bump the glide and lock it (hardness up); the misread — calling the alloy a compound with a formula.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Three unlabelled solids: X conducts as a solid, melts above 1300 K, dents under a hammer; Y insulates as a solid, conducts when molten, cleaves on flat planes; Z never conducts, melts near 400 K. Classify each with its bond type and full chain of fingerprints.', solution: [
          'X — METALLIC: solid-state conduction means mobile carriers in a solid, and only the sea qualifies; the network-register melt (above 1300 K, the Cu register) and the dent (the slide never switches the attraction off) both agree.',
          'Y — IONIC: solid-off/molten-on is the locked-lattice signature (ions exist but cannot move until the lattice tears open), and flat-plane cleavage is the like-charge crack of lesson 5.2 — the NaCl register complete.',
          'Z — MOLECULAR: no carriers ever (no ions, no sea), a low melt near the molecular register (naphthalene\u2019s 353 K neighbourhood) — only weak between-molecule attractions to break.',
          'Cross-check the triad against this chapter\u2019s ladders: X reads the sea\u2019s conductivity plus the strength ladder; Y reads the property ladder\u2019s ionic end (1074 K) plus the crack; Z reads the 172–353 K molecular floor.',
          'The discipline: run the fingerprints in fixed order (solid conduction → molten conduction → melt register → mechanical verdict) and each classification is a one-move read, no guessing.',
        ], answer: 'X metallic (solid conduction + high melt + dent), Y ionic (solid-off/molten-on + cleaves), Z molecular (never conducts + low melt) — the chapter\u2019s three registers in one question.' },
        { q: 'Build the full sea-density argument that tungsten (3683 K) outlasts copper (1356 K) in a lamp filament, and then explain why copper — not tungsten — is the wiring metal. Two different questions, one model.', solution: [
          'The filament question is REFUSAL TO MELT: the coil runs white-hot, so the metal must survive far above 1300 K — tungsten\u2019s dense sea and tightly packed small cores hold the lattice to 3683 K, the school ladder\u2019s summit.',
          'Copper at 1356 K would fail a white-hot filament — but the filament question never asked about drawing or ductility, so tungsten wins it outright.',
          'The wiring question is DRAWING plus CONDUCTION: miles of wire must DRAW through dies (glide must survive — copper\u2019s slip planes stay uncut) while the sea carries the current (rich sea, excellent conductivity).',
          'Tungsten would fail the wiring job not on conductivity but on workability — its locked-strong glide is the very property that made it the filament champion.',
          'The model\u2019s discipline: one sea, properties read off it SEPARATELY — melting (sea density + packing), ductility (uncut glide), conduction (pool mobility). Properties answer different questions; the model never ranks them for you.',
        ], answer: 'Tungsten wins the filament on sea density and packing (3683 K refusal to melt); copper wins the wiring on uncut glide (drawing) plus its rich mobile sea — one model, two different questions.', figures: [{ caption: 'The alloy-and-choice strip: pure metal, uncut slip planes — glide wins (wire); guest atoms as bumps along the same planes — locks win (hammer face); the two demands never mix.', svg: fchemF(760, 230, 'Alloy bump sketch: pure metal smooth glide track versus alloy glide track with guest bumps locking the slide', [
              cfTxt(380, 26, 'the alloy bump: what guests do to the glide track', 14, cfF_tealInk()),
              cfLine(80, 90, 340, 90, fcF.mid, 2.4),
              cfDot(120, 90, fcF.orange), cfDot(200, 90, fcF.orange), cfDot(280, 90, fcF.orange),
              cfTxt(210, 60, 'pure metal: a smooth glide track', 12.5, fcF.ink),
              cfTxt(210, 118, 'rows slide; the metal dents and draws', 12, cfF_mid()),
              cfLine(420, 90, 680, 90, fcF.mid, 2.4),
              cfDot(450, 90, fcF.orange), cfDot(490, 78, fcF.amber), cfDot(530, 90, fcF.orange), cfDot(570, 102, fcF.amber), cfDot(610, 90, fcF.orange), cfDot(650, 78, fcF.amber),
              cfTxt(550, 60, 'alloy: guests ride the track as bumps', 12.5, fcF.ink),
              cfTxt(550, 118, 'rows climb or lock; hardness rises', 12, cfF_mid()),
              cfArrow(360, 90, 412, 90, fcF.orange, 2),
              cfTxt(380, 165, 'guests on lattice sites = substitutional (brass) · guests in the gaps = interstitial (steel)', 12.5, fcF.ink),
              cfTxt(380, 205, 'same sea, edited lattice: glide for the wire, bumps for the hammer', 12.5, fcF.ink),
            ]) }] },
      ] },
    ] },
  ],
}

function cfF_mid(): string { return fcF.mid }
function cfF_tealInk(): string { return fcF.tealInk }
function cfF_amber(): string { return fcF.amber }
function cfF_orange(): string { return fcF.orange }
function cfF_teal(): string { return fcF.teal }

export const lessonFchem505: Lesson = {
  id: 'fchem-hydrogen-glue',
  number: '5.5',
  title: 'Hydrogen\u2019s Weak Glue',
  concepts: ['hydrogen bond', 'intermolecular force', 'intramolecular hydrogen bond', 'donor', 'acceptor', 'lone pair', 'electronegativity', 'boiling-point anomaly', 'surface tension', 'ice lattice'],
  objectives: [
    'Locate the hydrogen bond BETWEEN molecules: the H already dressed to one electronegative partner (O, N or F) leaves a bare positive tip that a lone pair on a neighbouring molecule can embrace',
    'Price the glue honestly: 10-40 kJ/mol against the covalent O-H bond\u2019s 463 — weak per bond, mighty in crowds',
    'Read the group-16 boiling-point ladder H₂O 373 > H₂Te 271 > H₂Se 232 > H₂S 213 K as the anomaly it is — the LIGHT hydride boils HIGHEST — and run the same read on group 17 (HF 293 > HI 237 > HBr 207 > HCl 188, the +105 K HF gap) and the group-15 taster (NH₃ 240 > PH₃ 186)',
    'Count ice\u2019s four hydrogen bonds per water — 2 donated from its own H atoms + 2 accepted on its lone pairs — and connect the open tetrahedral lattice to ice\u2019s density 0.93 against water\u2019s 1.00',
    'Classify bridges as intra- or intermolecular through the o-nitrophenol versus p-nitrophenol register, and name the daily consequences (surface tension, mixing, DNA\u2019s pairs) the glue buys',
  ],
  prerequisites: ['fchem-covalent-ledger'],
  sources: ['ncert-class11-chem-bonding', 'jdlee-concise-inorganic'],
  blocks: [

    /* -------------------------------------------------------------- */
    /* Section 1 · The Glue Between Molecules                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Glue Between Molecules' },
    { kind: 'para', text: 'Every bond this chapter has priced so far lives INSIDE a particle: the ionic network\u2019s +/− lattice, the covalent pair parked between two atoms, the metal\u2019s core-to-sea web. But the world you live in is full of particles sitting BESIDE one another — water molecules crowding in a glass, ethanol molecules mixing with water, one DNA strand hugging its partner — and something must hold THOSE arrangements together. The between-molecules attractions are the intermolecular forces, and they are feeble cousins of the bonds inside: melt ice or boil water and every covalent O-H bond inside every molecule survives untouched — only the BETWEEN-molecule glue gives way. That division of labour is this lesson\u2019s first fact: boiling water breaks no chemical bond at all. The strongest member of the intermolecular family is the hydrogen bond, and it is strong enough — barely — to organise the matter of life.' },
    { kind: 'para', text: 'The hydrogen bond\u2019s mechanism is a three-body story, and every word matters. Body one: a hydrogen atom already bonded COVALENTLY to a small, strongly electronegative atom — oxygen, nitrogen or fluorine are the only three that qualify. The electronegative partner pulls the shared pair hard toward itself (the ΔEN bookkeeping of lesson 5.3: H-O 1.4, H-N 0.9, H-F 1.9), leaving the hydrogen — a bare proton wearing almost no electron clothes — with a pronounced positive tip. Body two: a LONE PAIR on the electronegative atom of a NEIGHBOURING molecule — oxygen, nitrogen or fluorine again, sitting exposed on the molecule\u2019s outside. Body three: the embrace itself — the bare H tip of molecule one nestles into the lone pair of molecule two, and an electrostatic attraction closes the gap. That attraction IS the hydrogen bond: donor (the X-H side) to acceptor (the lone-pair side), drawn as a dashed bridge in every diagram this lesson ships.' },
    { kind: 'para', text: 'Now the price tag, and the honesty it demands. A single hydrogen bond carries roughly 10-40 kJ/mol — against the covalent O-H bond\u2019s 463 kJ/mol, roughly a tenth to a twentieth of the strength. Weak, per bond. But the glue\u2019s power was never in single bonds; it is in CROWDS. One water molecule can grip several neighbours at once (section 3 counts exactly four in ice), a mole of water runs bonds by the mole, and the summed embrace is what holds oceans together and proteins folded. Figure A draws the canonical two-molecule bridge with donor and acceptor marked: follow the dashed line and you are looking at the single most consequential weak interaction in science. The figure\u2019s dashed bridge is deliberately thinner than any covalent line — the drawing itself keeps the strength register honest.' },
    { kind: 'figure', caption: 'The water dimer, the glue\u2019s minimal unit: the H of the left water (donor, covalently dressed to its own O) embraces a lone pair on the right water\u2019s O (acceptor). The dashed bridge is the hydrogen bond — 10-40 kJ/mol against the covalent O-H\u2019s 463. Both O atoms keep their lone pairs drawn; the bridge never breaks either covalent bond.', svg: fchemG(760, 400, 'Water dimer hydrogen bond: left water donates one H to a lone pair on the right water oxygen, dashed bridge between them, lone pairs drawn as dot pairs, covalent bonds solid', [
        cgTxt(380, 28, 'the glue between molecules: donor H → acceptor lone pair', 14, fcG.tealInk),
        cgTxt(380, 48, 'the covalent bonds stay solid; the dashed bridge is the hydrogen bond', 12, fcG.mid),
        cgCircle(235, 205, 30, fcG.panel, fcG.teal, 2.5),
        cgTxt(235, 212, 'O', 17, fcG.ink, 'middle', '700'),
        cgLine(258, 190, 300, 155, fcG.ink, 2.4),
        cgCircle(308, 149, 12, fcG.white, fcG.ink, 1.6),
        cgTxt(308, 154, 'H', 12.5, fcG.ink, 'middle', '700'),
        cgLine(212, 190, 175, 152, fcG.ink, 2.4),
        cgCircle(167, 146, 12, fcG.white, fcG.ink, 1.6),
        cgTxt(167, 151, 'H', 12.5, fcG.ink, 'middle', '700'),
        cgDot(215, 175, fcG.teal), cgDot(227, 168, fcG.teal),
        cgDot(248, 240, fcG.teal), cgDot(236, 247, fcG.teal),
        cgTxt(235, 272, 'donor water', 12.5, fcG.tealInk, 'middle', '700'),
        cgTxt(235, 292, '2 lone pairs kept, 2 H to give', 12, fcG.mid),
        cgCircle(475, 205, 30, fcG.panel, fcG.orange, 2.5),
        cgTxt(475, 212, 'O', 17, fcG.ink, 'middle', '700'),
        cgLine(498, 190, 540, 155, fcG.ink, 2.4),
        cgCircle(548, 149, 12, fcG.white, fcG.ink, 1.6),
        cgTxt(548, 154, 'H', 12.5, fcG.ink, 'middle', '700'),
        cgLine(452, 190, 415, 152, fcG.ink, 2.4),
        cgCircle(407, 146, 12, fcG.white, fcG.ink, 1.6),
        cgTxt(407, 151, 'H', 12.5, fcG.ink, 'middle', '700'),
        cgDot(513, 232, fcG.teal), cgDot(523, 222, fcG.teal),
        cgDot(440, 240, fcG.teal), cgDot(452, 247, fcG.teal),
        cgTxt(475, 272, 'acceptor water', 12.5, fcG.orange, 'middle', '700'),
        cgTxt(475, 292, 'the embraced lone pair does the gripping', 12, fcG.mid),
        cgLine(320, 149, 435, 196, fcG.amber, 2.6, '7 5'),
        cgTxt(377, 122, 'the hydrogen bond (dashed)', 12.5, fcG.amber),
        cgTxt(377, 330, '10-40 kJ/mol across this bridge — vs 463 inside each covalent O-H', 12.5, fcG.ink),
        cgTxt(380, 376, 'boiling water breaks bridges like this one — never the solid O-H lines', 12.5, fcG.tealInk),
      ]) },
    { kind: 'image', src: '/figures/foundation-chemistry/fchem-5-5-strider.webp', alt: 'A water strider insect standing on the surface of a pond, its legs dimpling the water skin without breaking through — surface tension in action, the collective pull of countless hydrogen-bonded water molecules', caption: 'The water strider walks on a pond the way the glue predicts: every leg sits on a skin of water molecules gripped to their neighbours by hydrogen bonds in crowds — the collective strength of weak bridges made visible.' },
    { kind: 'para', text: 'The strider in the photograph above is the register\u2019s daily receipt. Each of its legs rests on a "skin" that forms because surface water molecules grip their neighbours sideways, pulling the surface taut — the same collective grip that rounds a dripping tap into beads. One weak bond could never hold an insect; billions gripping sideways at once hold it effortlessly. Keep the two scales separate in your head — weak per bridge, mighty per crowd — and the whole lesson follows. The misread to pre-kill here, before it forms: the hydrogen bond does NOT break or replace the covalent O-H bonds inside any molecule. The water molecule survives every bridge intact; the glue works strictly BETWEEN molecules (with one elegant exception, section 4\u2019s intramolecular fold) and never rewrites their insides.' },

    /* -------------------------------------------------------------- */
    /* Section 2 · The Water Anomaly                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Water Anomaly' },
    { kind: 'para', text: 'Boiling points across a family of similar hydrides should climb smoothly with molecular mass — bigger electron clouds, stronger between-molecule attractions, higher boil. Group 16 obliges for three of its four members: H₂Te boils at 271 K, H₂Se at 232 K, H₂S at 213 K — a strictly rising (downward in mass) staircase. Then water shatters the pattern: H₂O, the LIGHTEST hydride of the family, boils at 373 K — a hundred degrees and more above the trend line, above every heavier sibling. Figure B draws the four bars and marks the anomaly: water\u2019s bar towers where it should sink lowest. The counterfactual makes the stakes vivid: extrapolate the S-to-Se-to-Te staircase back to water\u2019s mass and the trend predicts a boil near 200 K — below H₂S\u2019s 213. Without the glue, water would boil far below room temperature and the liquid-water register — oceans, blood, rain, the whole biosphere\u2019s solvent — would not exist.' },
    { kind: 'figure', caption: 'The group-16 boiling-point ladder: H₂S 213, H₂Se 232, H₂Te 271 K climb with mass as the trend expects — then H₂O at 373 K towers 160 K above the next sibling, the lightest hydride boiling HIGHEST. The anomaly badge marks the glue\u2019s work.', svg: fchemG(760, 450, 'Group 16 boiling point ladder: four bars, H2S 213 K, H2Se 232 K, H2Te 271 K, H2O 373 K with an anomaly badge on the water bar', [
        cgTxt(380, 28, 'the group-16 ladder: mass climbs, then water breaks the rule', 14, fcG.tealInk),
        cgTxt(380, 48, 'three bars obey the trend; the lightest hydride towers 160 K above the next', 12, fcG.mid),
        cgLine(50, 340, 700, 340, fcG.mid, 2),
        cgBox(bpX(0), 340 - bpH(213), 100, bpH(213), fcG.panel, fcG.amber, 4),
        cgTxt(bpX(0) + 50, 340 - bpH(213) - 12, '213 K', 12.5, fcG.ink),
        cgBox(bpX(1), 340 - bpH(232), 100, bpH(232), fcG.panel, fcG.amber, 4),
        cgTxt(bpX(1) + 50, 340 - bpH(232) - 12, '232 K', 12.5, fcG.ink),
        cgBox(bpX(2), 340 - bpH(271), 100, bpH(271), fcG.panel, fcG.amber, 4),
        cgTxt(bpX(2) + 50, 340 - bpH(271) - 12, '271 K', 12.5, fcG.ink),
        cgBox(bpX(3), 340 - bpH(373), 100, bpH(373), fcG.panel2, fcG.orange, 4),
        cgTxt(bpX(3) + 50, 340 - bpH(373) - 12, '373 K', 12.5, fcG.ink),
        cgTxt(bpX(0) + 50, 362, 'H₂S', 13, fcG.ink, 'middle', '700'),
        cgTxt(bpX(1) + 50, 362, 'H₂Se', 13, fcG.ink, 'middle', '700'),
        cgTxt(bpX(2) + 50, 362, 'H₂Te', 13, fcG.ink, 'middle', '700'),
        cgTxt(bpX(3) + 50, 362, 'H₂O', 13, fcG.ink, 'middle', '700'),
        cgTxt(bpX(0) + 50, 384, 'mass 34', 12, fcG.mid),
        cgTxt(bpX(1) + 50, 384, 'mass 79', 12, fcG.mid),
        cgTxt(bpX(2) + 50, 384, 'mass 128', 12, fcG.mid),
        cgTxt(bpX(3) + 50, 384, 'mass 18 — the lightest', 12, fcG.mid),
        cgCircle(726, 150, 28, fcG.white, fcG.orange, 2.4),
        cgTxt(726, 146, 'the', 12, fcG.orange, 'middle', '700'),
        cgTxt(726, 161, 'glue', 12, fcG.orange, 'middle', '700'),
        cgTxt(380, 424, 'without the glue the trend predicts a boil near 200 K — no liquid water register at all', 12.5, fcG.ink),
      ]) },
    { kind: 'para', text: 'Why water, and why only water? Because among the group-16 hydrides only water\u2019s hydrogens hang on an oxygen small and electronegative enough to run the glue hard — each molecule donating two H-bonds and accepting two more on its lone pairs, gripping a crowd instead of a neighbour. The same story re-runs across the periodic table\u2019s other glue-capable families. Group 17: the ladder HF 293 > HI 237 > HBr 207 > HCl 188 K runs DOWNWARD with mass for three members, and then HF — lightest of all — towers 105 K above its own trend (293 against the extrapolated ≈188-200). Group 15 gives the taster: NH₃ boils at 240 K against PH₃\u2019s 186, the same lightest-member bump, gentler because nitrogen carries just one lone pair and donates fewer bridges. Three families, three anomalies, one cause: N, O and F are the only atoms small enough AND electronegative enough to run the glue — the ΔEN register (H-F 1.9, H-O 1.4, H-N 0.9) draws the qualification line, and chlorine\u2019s H-Cl at 0.9-equivalent grip but big, diffuse Cl lone pairs explains why HCl stays on the plain trend.' },
    { kind: 'para', text: 'The exam-facing read compresses to one discipline: WHEN you see a hydride boiling-point ladder, check two things in order. First, which member is the lightest — it should boil LOWEST if only mass mattered. Second, does it sit ABOVE the trend instead? If yes, the glue is running, and the explanation names the mechanism (bare H tips embracing lone pairs) plus the qualification (small, electronegative partner atoms: N, O, F only). If the ladder shows no anomaly — HCl against HI, or CH₄ against the heavier alkanes — the answer says so honestly: no glue-capable partner, mass trend rules. The anomaly is not decoration on the ladder; it is the single sharpest evidence the intermolecular family exists at all, and examiners know it.' },
    { kind: 'callout', tone: 'exam', title: 'The bp-ladder classics, and how they are asked', text: 'Three shapes cover the register. (1) THE ANOMALY READ: given the group-16 ladder (373/271/232/213), explain why water — lightest — boils highest; the earning answer names hydrogen bonding AND the counterfactual (≈200 K without it, no liquid water). (2) THE GAP ARITHMETIC: quote the +105 K HF gap (293 against HCl\u2019s 188) and attribute it to F\u2019s smallness and electronegativity. (3) THE QUALIFICATION QUESTION: why HF and H₂O yes but HCl no — N, O, F only; small AND electronegative; chlorine\u2019s lone pairs are big and diffuse. Every shape is the same mechanism wearing a different ladder; practise the numbers until the ladders are reflex.' },

    /* -------------------------------------------------------------- */
    /* Section 3 · Ice: the Glue at Work                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Ice: the Glue at Work' },
    { kind: 'para', text: 'Freeze water and the glue reveals its architecture. Each water molecule owns exactly four grip-points: TWO hydrogen atoms to donate (each H a bare tip) and TWO lone pairs on its oxygen to accept with. In ice, every molecule uses all four — each water hydrogen-bonded to FOUR neighbours, two through its own hydrogens and two through its lone pairs — and the geometry the four directions impose is tetrahedral, the lone pairs pushing the bond frame into the 109-degree-class arrangement lesson 5.3\u2019s VSEPR work already taught. The result is an OPEN lattice: a crystal full of six-sided channels, every molecule holding its neighbours at arm\u2019s length because the four bridges demand the space. Figure C draws the fragment and the census — count any molecule\u2019s dashed bridges in the drawing and the total is four, 2+2, exactly as the census demands.' },
    { kind: 'para', text: 'The open lattice has a measurable consequence, and it is one of chemistry\u2019s famous numbers: ice floats. The rigid four-bridge network holds the molecules FARTHER apart than the rowdy, partially-collapsed arrangement liquid water keeps at the same temperature — density of ice 0.93 g/cm³ against water\u2019s 1.00. Water is one of the very few substances whose SOLID is less dense than its liquid, and the consequences run the biosphere: lakes freeze from the TOP, the floating ice lid insulates the water beneath, and the winter lake bottom stays liquid at 4 degrees — fish survive; the ecosystem\u2019s solvent never locks solid from the floor up. Melt the ice and the lattice partially collapses — the 2+2 bridges loosen, molecules slip into the open channels, and the liquid DENSIFIES (the maximum-density register near 4 °C, one line here — the deeper structure belongs to the physical book). The glue built the openness; melting merely unbuilt it.' },
    { kind: 'figure', caption: 'The ice lattice fragment: the central water holds FOUR dashed bridges \u2014 2 donated through its own H atoms (the small circles mid-bridge) and 2 accepted on its lone pairs \u2014 the open tetrahedral network full of channels. The density chips read the consequence: ice 0.93 g/cm\u00b3 against water 1.00 \u2014 the solid floats.', svg: fchemG(760, 470, 'Ice lattice fragment: a central water molecule with four dashed hydrogen bond bridges to four neighbouring water molecules, two bridges carrying the donated hydrogen circles, density chips showing ice 0.93 against water 1.00', [
        cgTxt(380, 28, 'ice: the glue\u2019s architecture \u2014 four bridges per water, 2 donated + 2 accepted', 14, fcG.tealInk),
        cgTxt(380, 48, 'the tetrahedral frame opens channels; the open crystal floats on its own melt', 12, fcG.mid),
        cgCircle(380, 210, 26, fcG.panel, fcG.orange, 2.4),
        cgTxt(380, 216, 'O', 15, fcG.ink, 'middle', '700'),
        cgCircle(190, 130, 26, fcG.panel, fcG.teal, 2.2),
        cgTxt(190, 136, 'O', 15, fcG.ink, 'middle', '700'),
        cgCircle(570, 130, 26, fcG.panel, fcG.teal, 2.2),
        cgTxt(570, 136, 'O', 15, fcG.ink, 'middle', '700'),
        cgCircle(190, 300, 26, fcG.panel, fcG.teal, 2.2),
        cgTxt(190, 306, 'O', 15, fcG.ink, 'middle', '700'),
        cgCircle(570, 300, 26, fcG.panel, fcG.teal, 2.2),
        cgTxt(570, 306, 'O', 15, fcG.ink, 'middle', '700'),
        cgLine(362, 190, 216, 146, fcG.amber, 2.4, '7 5'),
        cgCircle(300, 172, 9, fcG.white, fcG.ink, 1.4),
        cgTxt(300, 176, 'H', 10.5, fcG.ink, 'middle', '700'),
        cgLine(398, 190, 544, 146, fcG.amber, 2.4, '7 5'),
        cgCircle(460, 172, 9, fcG.white, fcG.ink, 1.4),
        cgTxt(460, 176, 'H', 10.5, fcG.ink, 'middle', '700'),
        cgLine(362, 228, 216, 282, fcG.amber, 2.4, '7 5'),
        cgLine(398, 228, 544, 282, fcG.amber, 2.4, '7 5'),
        cgTxt(75, 90, 'donated: the central water\u2019s own H rides each upper bridge', 12, fcG.mid, 'start'),
        cgTxt(75, 380, 'accepted: its 2 lone pairs grip the lower bridges', 12, fcG.mid, 'start'),
        cgTxt(380, 245, 'the central water', 12, fcG.orange),
        cgTxt(380, 340, '4 bridges per water \u2014 the census 2 + 2 \u2014 each neighbour held at arm\u2019s length', 12.5, fcG.orange, 'middle', '700'),
        cgTxt(380, 364, 'the open tetrahedral lattice full of channels', 12, fcG.mid),
        cgBox(80, 396, 270, 40, fcG.paper, fcG.sep, 8),
        cgTxt(215, 421, 'ice: 0.93 g/cm\u00b3 \u2014 floats', 12.5, fcG.tealInk, 'middle', '700'),
        cgBox(410, 396, 270, 40, fcG.paper, fcG.sep, 8),
        cgTxt(545, 421, 'water: 1.00 g/cm\u00b3 \u2014 denser', 12.5, fcG.ink, 'middle', '700'),
        cgTxt(380, 458, 'lakes freeze from the top; the lid insulates the living water beneath', 12.5, fcG.ink),
      ]) },
    { kind: 'callout', tone: 'insight', title: 'Weak but collective — the lesson\u2019s one-line spine', text: 'No single hydrogen bond (10-40 kJ/mol) can fight a covalent O-H (463) and win; no crowd of them can be beaten by anything the molecular world owns. Four bridges per molecule organise ice into an open lattice that floats on its own melt; a pond\u2019s worth of sideways grips carries an insect; three families\u2019 boiling ladders bend 100 K out of line. Whenever a question asks "how can something SO weak matter SO much", the answer is the census: weak per bridge, multiplied by bridges per molecule, multiplied by molecules per mole.' },

    /* -------------------------------------------------------------- */
    /* Section 4 · Inside versus Between                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Inside versus Between' },
    { kind: 'para', text: 'The bridge\u2019s home is usually BETWEEN molecules — but one elegant exception proves the mechanism by breaking the rule: the INTRAMOLECULAR hydrogen bond, where donor and acceptor sit on the SAME molecule. The textbook pair is the two nitrophenols — near-identical molecules differing only in WHERE the nitro group sits. In o-nitrophenol (ortho: adjacent), the OH\u2019s hydrogen sits close enough to reach the nitro group\u2019s OWN oxygen: the H bridges two atoms of one molecule, closing a six-membered chelation ring — the glue folded inside, gripping nobody else. In p-nitrophenol (para: opposite corner), the OH and the nitro face sit too far apart for any internal reach; the molecule\u2019s H instead bridges the NEXT molecule\u2019s atoms — the glue working outward in the standard intermolecular way. Same formula-adjacent structures, same bond types inside, one bridge redirected.' },
    { kind: 'para', text: 'The consequences are measurable and examinable at school depth, and the direction is the point: o-nitrophenol, its grip folded inward, offers its neighbours almost nothing — molecules slide apart easily, so it is the MORE volatile of the pair and rides steam distillation (the classroom separation where the o-form carries over with the vapour while the p-form stays behind, its intermolecular bridges gripping it into the pot). p-Nitrophenol, gripping outward, packs tighter, boils higher, dissolves differently. One bridge\u2019s redirection — inside versus outside — flips a whole separation behaviour, which is why the pair is the register\u2019s favourite exam contrast. Figure D (in the solutions) draws the two arrangements side by side; learn to DRAW the distinction, not just quote it.' },
    { kind: 'para', text: 'The glue\u2019s daily register, honestly summarised: water\u2019s high surface tension (the strider\u2019s skin, the bead\u2019s roundness); alcohol-and-water mixing freely in all proportions (the two glues interlock); DNA\u2019s two strands pairing (each bridge weak, the summed grip precise enough to unzip for copying and re-zip intact); protein folding, soap\u2019s work, the dew on morning grass — all the same bridges at different scales. And the register closes with the discipline this chapter keeps teaching: the glue is BETWEEN-particle bookkeeping, never INSIDE-particle chemistry. Water boiled stays water; ice melted stays H₂O; DNA unzipped stays paired. No covalent ledger changes under the glue\u2019s influence — which is exactly what makes the glue a bonding CHAPTER\u2019s closing instrument rather than a chemistry of new substances.' },
    { kind: 'callout', tone: 'warn', title: 'The misread that costs the glue marks', text: 'MISREAD: "the hydrogen bond breaks the covalent O-H and forms a new bond instead." It does nothing of the sort — the covalent O-H line survives at full strength (463 kJ/mol, unchanged); the bridge is an ADDITIONAL, weaker (10-40) attraction running from that already-dressed H to a NEIGHBOUR\u2019s lone pair. Boiling water, melting ice, unzipping DNA: every glue event breaks BRIDGES only. If an answer implies the molecule itself is altered, the marks are gone — the glue works strictly between particles (the o-nitrophenol fold being the one sanctioned exception, and even there no covalent line breaks).' },
    { kind: 'callout', tone: 'historical', title: 'One line of history', text: 'The glue that makes life\u2019s solvent liquid was controversial well into the twentieth century — chemists argued over whether water\u2019s strange numbers (the 373 K boil, the floating ice, the 4 °C density peak) needed a new interaction at all; the hydrogen-bond picture won because it explained ALL THREE with one mechanism, and biology\u2019s whole architecture — from DNA\u2019s paired strands to protein folds — turned out to be written in it.' },

    /* -------------------------------------------------------------- */
    /* Section 5 · Reading the Glue Like a Chemist                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Reading the Glue Like a Chemist' },
    { kind: 'para', text: 'Three worked reads, each a full walk of one skill. READ ONE — PREDICT THE BOILING LADDER: given the hydrides H₂O, H₂S, H₂Se and H₂Te unranked, order them by boiling point and justify. The mass instinct ranks them H₂Te > H₂Se > H₂S > H₂O — and gets three of four right but the medal wrong. The glue-corrected read: mass ranks the middle three (271 > 232 > 213), then the glue lifts the lightest member ABOVE them all (373) because only oxygen among the four is small and electronegative enough to run bridges. The discipline: mass FIRST as the baseline trend, glue SECOND as the correction, qualification (N, O, F) THIRD as the reason the correction applies here and not to H₂S. Three steps, one ladder, every mark earned.' },
    { kind: 'para', text: 'READ TWO — THE GAP ARITHMETIC: the group-17 register asks how far HF sits above its own trend, and the answer is pure subtraction on the pinned ladder. HF boils at 293 K; HCl — the next member, beyond glue\u2019s reach — boils at 188 K. The gap is $293 - 188 = +105$ K, and the honest attribution runs: fluorine is the most electronegative element on the map (4.0 against chlorine\u2019s 3.0, the pinned ΔEN H-F 1.9), the smallest atom that runs the glue, so HF\u2019s bridges are the strongest in the whole register — strong enough that HF, a molecule of mass 20, boils ABOVE water\u2019s heavier H₂S-neighbours\u2019 territory and 105 K over its own family trend. The read teaches the arithmetic AND its limit: the +105 K is a direction chip measured against the family\u2019s own trend line, not a conversion factor for anything else.' },
    { kind: 'para', text: 'READ THREE — CLASSIFY THE BRIDGE: a structure shows an H sitting between two electronegative atoms. Intra or inter? The machine: find the PARTICLE boundary first. If donor and acceptor atoms belong to the SAME molecule — the o-nitrophenol arrangement, H bridging its own OH\u2019s O to its own nitro-O — the bridge is intramolecular, the grip folded inward, volatility UP. If the two atoms belong to DIFFERENT molecules — water\u2019s dimer, ice\u2019s lattice, DNA\u2019s paired strands, p-nitrophenol\u2019s outward reach — the bridge is intermolecular, the grip collective, cohesion UP and volatility DOWN. Then state the consequence the classification predicts (intra: more volatile, steam-distillable; inter: tighter packing, higher boil). Boundary first, name second, consequence third — the three-step read turns any bridge diagram into marks.' },
    { kind: 'example', title: 'Worked example: the full glue audit of HF versus HCl', steps: [
      'Draw both molecules\u2019 working faces: HF is H dressed to F (ΔEN 1.9 — the strongest H-tip in the register); HCl is H dressed to Cl (grip weaker, and Cl\u2019s lone pairs big and diffuse).',
      'Run the qualification: F is small AND electronegative — glue-capable; Cl, though electronegative enough to polarise, is too large and diffuse to concentrate charge at a lone pair — glue effectively off for HCl\u2019s ladder position.',
      'Predict the ladders: group 17 runs DOWN with mass (HI 237 > HBr 207 > HCl 188) for the glueless three; HF lifts ABOVE the trend at 293 — the anomaly member.',
      'Do the gap arithmetic: $293 - 188 = +105$ K — the size of the glue\u2019s lift on the family\u2019s own scale.',
      'State the consequence honestly: HF\u2019s bridges raise its boil, its acidity register\u2019s quirks and its hydrogen-fluoride dangers alike — one mechanism, several ledgers; the school-depth promise stops at the boiling-point read.',
    ] },

    { kind: 'heading', text: 'Crowds, Not Singles: How Weak Bridges Build Strong Stuff' },
    { kind: 'para', text: 'Before the anomaly section, stop on the number that makes the whole lesson possible: one hydrogen bond carries 10 to 40 kJ/mol \u2014 the covalent O\u2013H bond inside the same molecule carries 463. The glue is an order of magnitude weaker than any proper bond, and that weakness is not a defect; it is the design. Because each bridge is cheap to make and cheap to break, water can rearrange its grip millions of times a second, flowing, spilling, and welcoming every polar guest. And because the bridges come in CROWDS \u2014 each water molecule gripping several neighbours at once \u2014 the crowd\u2019s total invoice is enormous. Singly the glue is a whisper; by the crowd it is a shout, and every consequence this lesson teaches is the shout priced in boiling points and densities.' },
    { kind: 'table', caption: 'The two hydride ladders side by side \u2014 the anomaly rides the top row of both', head: ['Hydride (group 16)', 'bp (K)', 'Hydride (group 17)', 'bp (K)'], rows: [
      ['H\u2082O', '373', 'HF', '293'],
      ['H\u2082Te', '271', 'HI', '237'],
      ['H\u2082Se', '232', 'HBr', '207'],
      ['H\u2082S', '213', 'HCl', '188'],
    ] },
    { kind: 'para', text: 'Read the table one row at a time and the anomaly stops being a curiosity and becomes a signature. Below the top row, both ladders descend smoothly as the molecules lighten \u2014 H\u2082Te 271 down to H\u2082S 213, HI 237 down to HCl 188 \u2014 exactly what mass-and-electrons boiling physics predicts. Then the top rows snap the pattern: the LIGHTEST hydride of each family boils HIGHEST, water at 373 and HF at 293. The break is the glue\u2019s fingerprint: only the top-row hydrides partner their hydrogens with the small, greedy atoms \u2014 O at 3.5 and F at 4.0 on the electronegativity register \u2014 so only the top rows grow crowds of bridges. The anomaly is not water being strange; it is the glue being counted.' },
    { kind: 'callout', tone: 'insight', title: 'Why the anomaly sits at the top', text: 'Ask the question the exam actually asks: why the LIGHTEST hydride? The polarity pull does the answering. Fluorine\u2019s 4.0 against hydrogen\u2019s 2.1 leaves H almost bare (a \u0394EN of 1.9, the chapter\u2019s largest outside the ionic pairs), oxygen\u2019s 3.5 leaves it nearly as bare (1.4), nitrogen\u2019s 3.0 next (0.9) \u2014 and the bare, +polarised hydrogen is exactly the rider the lone-pair bridge wants. The heavier cousins pair hydrogen with sulfur (2.5) and chlorine\u2019s neighbours down the family, where the pull thins and the bridges stop forming. Small and greedy at the top, roomy and lax below: the anomaly rides where the polarity is.' },
    { kind: 'heading', text: 'Melting versus Boiling: Two Different Escapes' },
    { kind: 'para', text: 'Here is a distinction the lesson\u2019s registers make easy to miss and easy to fix once seen: melting and boiling are two DIFFERENT escapes from the glue, priced differently because they break different amounts of it. Melting ice into liquid water loosens the crowd \u2014 some bridges let go, the scaffold collapses into a fluid, but most water molecules in the liquid still grip several neighbours most of the time; the glue survives melting in a loosened form. Boiling is the total escape: single water riders tear completely out of the crowd, paying for every bridge they held. That is why the boiling register of a hydrogen-bonded liquid moves so dramatically when the glue appears (the +105 K HF gap, the water anomaly) while melting registers move far more gently \u2014 the melt only renovates the crowd, the boil auctions it.' },
    { kind: 'para', text: 'The same two-escape logic explains the kitchen at a glance. Warm a kettle and the crowd at the surface never stops gripping \u2014 right up to 373 K, where single riders can tear free faster than the crowd re-grips, and the boil begins. Chill the same water and the crowd tightens into the ice scaffold at 273 K without ANY rider leaving the liquid \u2014 freezing is a re-architecture, not an escape. And the steam that leaves a boiling kettle is the one state with no bridges at all: single H\u2082O units flying free, which is why steam must be cooled enormously before it re-enters the crowd \u2014 the glue it regains is the burn\u2019s hidden price.' },
    { kind: 'example', title: 'READ FOUR \u2014 THE HF GAP AUDIT', steps: [
      'Set the no-glue model seat for HF: without bridges it should sit near its family\u2019s mass floor, at or below HCl\u2019s 188 K register.',
      'Place the measured register: HF boils at 293 K \u2014 the model seat misses by 293 \u2212 188 = 105 K.',
      'Audit the miss through the glue: HF\u2019s \u0394EN of 1.9 grows the densest bridge crowds in the family, and the crowd\u2019s invoice is exactly the 105 K.',
      'Cross-check the same audit on ammonia: NH\u2083 at 240 K against PH\u2083\u2019s 186 K floor \u2014 a +54 K gap on the weaker (0.9) polarity pull, precisely the ladder the dEN register ordered: F 1.9 > O 1.4 > N 0.9.',
    ] },
    { kind: 'example', title: 'READ FIVE \u2014 THE FREEZE-FROM-TOP LEDGER', steps: [
      'Carry the ice census into the pond: each water in the scaffold holds four bridges (two donated H, two accepted lone pairs), locking the molecules a fixed arm-span apart.',
      'Read the density receipt: the locked scaffold wastes space, so ice at 0.93 g/cm\u00b3 floats on water at 1.00 \u2014 the glue\u2019s architecture is the float.',
      'Follow the winter pond: the surface cools first, freezes first, and the floating ice LID insulates the water beneath \u2014 the pond freezes from the top down.',
      'Verdict: the fish keep their liquid winter under the lid \u2014 a whole ecosystem parked on the fact that 0.93 < 1.00, the census\u2019s quietest consequence and the glue\u2019s largest.',
    ] },
    { kind: 'callout', tone: 'exam', title: 'The two-word classifier', text: 'The unit\u2019s classifier deserves its exam drill: any bridge question is answered with INTRA or INTER first. Inside one molecule \u2014 o-nitrophenol\u2019s chelating grip \u2014 is intra; the bridge satisfies the molecule alone, so the molecules stay unacquainted and the crystal boils soft (the steam-distillation register this seat already banked). Between molecules \u2014 p-nitrophenol, water, HF, ammonia \u2014 is inter; each molecule grips its neighbours and the boiling register climbs. Write the classifier before any number: it decides the whole answer, and the numbers only follow it.' },
    { kind: 'para', text: 'One widening glance before the ledger closes, because the glue\u2019s reach honestly deserves it: the same bridge that lifts water\u2019s boiling point holds together the molecules of life. The rungs of the DNA ladder are hydrogen-bonded pairs \u2014 cheap enough to unzip for copying, strong enough (by crowd) to hold the code; the folded shapes of proteins are pinned by the same bridges along their backbones. Biology does not use a different chemistry \u2014 it uses THIS chapter\u2019s weakest glue, selected by census and polarity exactly as this lesson taught, repeated until the whisper becomes the loudest structure in the cell. Study-never-reproduce, but study-and-marvel: the water anomaly and the DNA rung are one idea.' },
    { kind: 'para', text: 'And the hand-off writes itself: chapter 6 will pour acids and bases into exactly this liquid \u2014 the glue-crowded, ion-welcoming water this lesson finally explained \u2014 and the ionic dress of lesson 5.2 will meet its payment plan there. When that happens you will already know why water is the universal stage: not because it is a passive liquid, but because it is the most actively hydrogen-bonded liquid a school syllabus can name. The glue priced every page of this seat; the next chapter simply spends the credit.' },
    { kind: 'para', text: 'The dEN register prices one last surprise worth naming before the ledger closes: water boils HIGHER than HF (373 against 293) even though HF carries the STRONGER individual bridge \u2014 its 1.9 polarity pull beats water\u2019s 1.4. The census resolves it. Each water molecule owns TWO donor hydrogens AND two acceptor lone pairs \u2014 the 2+2 census the ice section counted \u2014 so every molecule grips four neighbours at once, a full four-armed handshake. HF can only chain: each molecule offers one donor hydrogen and a few lone pairs, roughly two grips per molecule, and a chain is a thinner crowd than a web. Stronger bridge, thinner crowd against a weaker bridge, denser crowd \u2014 and the crowd wins. This is the unit\u2019s softest lesson said twice: counting the census beats admiring the strongest single grip, in ice, in liquid water, and in the exam answer.' },
    { kind: 'para', text: 'And the melt-versus-boil distinction earns its closing drill, because it is the lesson\u2019s most re-asked question in disguise. When a register moves a little \u2014 ice melting near where no-glue solvents melt \u2014 the escape only LOOSENED the crowd, and the glue survived into the liquid. When a register moves enormously \u2014 water\u2019s 373 against its model seat near 200, HF\u2019s 105 K gap \u2014 the escape BROKE the crowd entirely, and the invoice is the glue\u2019s. So the examiner\u2019s line \u201cexplain the difference between the melting and boiling behaviour\u201d is really asking one thing: which escape disrupts the bridges, and by how much of the crowd? Melt = renovate the crowd; boil = auction it. Two verbs, one census, full marks.' },

    { kind: 'heading', text: 'The Seat\u2019s Ledger, Closed' },
    { kind: 'para', text: 'What this lesson bought, line by line: the between-molecules family and its strongest member, the hydrogen bond — donor H-tip to acceptor lone pair, 10-40 kJ/mol against the covalent 463; the three family ladders (group 16: 373/271/232/213; group 17: 293/237/207/188 with the +105 K HF gap; group 15: NH₃ 240 > PH₃ 186) read as mass-trend-plus-glue-correction with the N-O-F qualification; ice\u2019s four-bridge census (2 donated + 2 accepted) and the open lattice that floats (0.93 against 1.00) freezing lakes from the top; the intramolecular fold — o-nitrophenol inward, p-nitrophenol outward — and the volatility consequence; and the three worked reads turning ladders, gaps and bridge diagrams into marks. The chapter now owns all four of its dressings — ionic, covalent, metallic and the glue between — and the review seat walks every register once more before the book\u2019s next chapter opens.' },

    { kind: 'quiz', items: [
      { q: 'The hydrogen bond forms when…', options: ['a hydrogen molecule shares an electron pair with another molecule', 'an H already covalently bonded to O, N or F is attracted to a lone pair on a neighbouring molecule', 'two hydrogen atoms transfer electrons to oxygen', 'any two molecules with hydrogens attract each other equally'], answer: 1, explain: 'The mechanism needs BOTH conditions: the H already dressed to a small electronegative partner (the bare-tip donor) AND an exposed lone pair to receive it (the acceptor). Plain H₂ molecules or hydrogens on carbon carry no such tips — option D is the every-hydrogen misread the qualification kills.' },
      { q: 'H₂O boils at 373 K while the heavier H₂S boils at 213 K. The correct explanation is…', options: ['water\u2019s covalent O-H bonds are stronger than H₂S\u2019s, so it boils harder', 'oxygen runs hydrogen bonds between molecules, so a crowd of extra bridges must be broken before water boils', 'water is lighter, and light things boil higher', 'sulfur\u2019s lone pairs are smaller than oxygen\u2019s'], answer: 1, explain: 'Boiling breaks BETWEEN-molecule bridges only — the covalent O-H lines survive untouched (killing option A, the classic misread). Water\u2019s O runs the glue; H₂S\u2019s S does not qualify; so water pays the extra bridge-breaking bill at 373 K against the mass trend\u2019s ≈200 K prediction. Lightness alone would put water BELOW H₂S, never above.' },
      { q: 'Ice floats on water because…', options: ['ice contains trapped air bubbles by definition', 'ice\u2019s covalent bonds stretch when frozen', 'cold water sinks, so ice must rise', 'hydrogen bonds in ice are stronger than in water, pushing molecules apart into an open lattice of lower density 0.93 against 1.00'], answer: 3, explain: 'The four-bridge census (2 donated + 2 accepted) locks each water into the open tetrahedral lattice — molecules held at arm\u2019s length, density 0.93 g/cm³ against the liquid\u2019s 1.00. Melt the lattice and bridges loosen, molecules slip into the channels, the liquid densifies. The floating lid is the glue\u2019s architecture, not trapped air.' },
      { q: 'Which hydride shows the EXAM-QUOTED family gap of +105 K, and against which member is it measured?', options: ['HF \u2014 293 against HCl\u2019s 188', 'H\u2082O \u2014 373 against H\u2082S\u2019s 213', 'NH\u2083 \u2014 240 against PH\u2083\u2019s 186', 'HI \u2014 237 against HBr\u2019s 207'], answer: 0, explain: 'The pinned gap arithmetic: HF 293 \u2212 HCl 188 = +105 K \u2014 the exam\u2019s quoted family gap, earned by fluorine\u2019s extreme electronegativity (\u0394EN 1.9, the map\u2019s strongest H-tips). Water\u2019s lift is larger in absolute K but the REGISTER\u2019S quoted gap is HF\u2019s +105 against its own next member.' },
      { q: 'o-Nitrophenol steam-distils while p-nitrophenol stays in the pot. The mechanism is\u2026', options: ['p-nitrophenol is heavier, and mass alone decides volatility', 'o-nitrophenol\u2019s covalent bonds are weaker', 'o-nitrophenol\u2019s bridge folds INSIDE its own molecule (intramolecular), leaving little grip for neighbours \u2014 it volatilises easily; p-nitrophenol grips OUTWARD (intermolecular) and packs tight', 'both form identical intermolecular bridges; the difference is impurity'], answer: 2, explain: 'One bridge redirected: the ortho arrangement puts the nitro oxygen within reach of the OH hydrogen, so the grip closes inward (the chelation ring) and the molecules offer each other almost nothing \u2014 easy vapour carry-over. The para arrangement cannot reach itself; it grips the NEXT molecule, packs tight, stays behind. Same bonds, same masses\u2019-neighbourhood \u2014 bridge DIRECTION decides.' },
    ] },

    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Name the three atoms that can run the hydrogen bond as donors, and the three that can serve as acceptors — and state the TWO properties each must have.', solution: [
          'Donors: any X-H where X is oxygen, nitrogen or fluorine — O-H, N-H, F-H tips.',
          'Acceptors: a lone pair ON oxygen, nitrogen or fluorine — exposed on the molecule\u2019s outside.',
          'Property one, ELECTRONEGATIVE: the atom must pull the shared pair hard enough to bare the H tip (the ΔEN register: H-F 1.9, H-O 1.4, H-N 0.9).',
          'Property two, SMALL: the atom must concentrate that pull into a tiny volume — chlorine\u2019s lone pairs, though on an electronegative atom, are big and diffuse, which is why HCl stays glueless in practice.',
        ], answer: 'Donors O-H/N-H/F-H; acceptors O, N, F lone pairs; both roles need small AND strongly electronegative atoms — N, O, F only.' },
        { q: 'Quote the two numbers that price the glue against the covalent bond, and state what boiling water actually breaks.', solution: [
          'The glue: roughly 10-40 kJ/mol per hydrogen bond — the BETWEEN-molecules bridge.',
          'The covalent O-H bond: 463 kJ/mol — the INSIDE-molecule line.',
          'Boiling water breaks ONLY the bridges: every molecule leaves the liquid with its two O-H bonds intact and its census unchanged — H₂O out of the kettle is still H₂O.',
          'The strength ratio (a twentieth to a tenth) is why glue events happen at 373 K while covalent events need flame-scale energy — two separate ledgers, never mixed.',
        ], answer: 'Bridge 10-40 vs covalent O-H 463 kJ/mol; boiling breaks bridges only — no covalent line is touched.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Draw the group-17 boiling ladder from the pinned numbers (HF 293, HI 237, HBr 207, HCl 188 K), identify the anomaly member, and compute the gap it sits above the trend.', solution: [
          'Plot the four bars on one scale: HCl 188, HBr 207, HI 237 climb WITH mass as the glueless trend expects.',
          'Identify the anomaly: HF — the LIGHTEST member — sits at 293 K, above every heavier sibling, breaking the mass rule exactly as water broke group 16\u2019s.',
          'Compute the gap: $293 - 188 = +105$ K — the lift above the family\u2019s own next-member baseline.',
          'Attribute: fluorine — the smallest, most electronegative glue-runner (ΔEN H-F 1.9) — concentrates the H-tip hardest, so HF\u2019s bridges are the register\u2019s strongest.',
        ], answer: 'Ladder 188/207/237 rising with mass; HF at 293 is the anomaly, +105 K above HCl — F\u2019s smallness plus electronegativity.', figures: [{ caption: 'The group-17 ladder: HCl 188, HBr 207, HI 237 K obey the mass trend; HF at 293 K towers +105 K above its own next member — the strongest glue-lift in the register.', svg: fchemG(760, 300, 'Group 17 boiling ladder: four bars HCl 188, HBr 207, HI 237, HF 293 K, the HF bar highlighted with a plus 105 K gap chip', [
              cgTxt(380, 28, 'the group-17 ladder: three obey mass, HF breaks it', 14, fcG.tealInk),
              cgLine(60, 240, 700, 240, fcG.mid, 2),
              cgBox(110, 240 - (188 * 150 / 293), 100, 188 * 150 / 293, fcG.panel, fcG.amber, 4),
              cgTxt(160, 240 - (188 * 150 / 293) - 12, '188 K', 12.5, fcG.ink),
              cgBox(300, 240 - (207 * 150 / 293), 100, 207 * 150 / 293, fcG.panel, fcG.amber, 4),
              cgTxt(350, 240 - (207 * 150 / 293) - 12, '207 K', 12.5, fcG.ink),
              cgBox(490, 240 - (237 * 150 / 293), 100, 237 * 150 / 293, fcG.panel, fcG.amber, 4),
              cgTxt(540, 240 - (237 * 150 / 293) - 12, '237 K', 12.5, fcG.ink),
              cgBox(650, 240 - (293 * 150 / 293), 90, 293 * 150 / 293, fcG.panel2, fcG.orange, 4),
              cgTxt(695, 90, '293 K', 12.5, fcG.ink),
              cgTxt(160, 262, 'HCl', 13, fcG.ink, 'middle', '700'),
              cgTxt(350, 262, 'HBr', 13, fcG.ink, 'middle', '700'),
              cgTxt(540, 262, 'HI', 13, fcG.ink, 'middle', '700'),
              cgTxt(695, 262, 'HF', 13, fcG.ink, 'middle', '700'),
              cgTxt(695, 284, '+105 K', 12.5, fcG.orange, 'middle', '700'),
              cgTxt(380, 296, 'the lightest member boils highest — F runs the glue hardest (ΔEN 1.9)', 12.5, fcG.ink),
            ]) }] },
        { q: 'Classify each bridge as intra- or intermolecular and predict the consequence: (a) two water molecules in a raindrop; (b) the OH hydrogen of o-nitrophenol reaching its own nitro group; (c) a DNA base pair across two strands.', solution: [
          '(a) INTERmolecular: donor and acceptor sit on DIFFERENT molecules — the raindrop\u2019s cohesion, its surface tension, its roundness all follow from the outward grip.',
          '(b) INTRAmolecular: both bridge atoms belong to the SAME molecule (the six-membered chelation ring) — grip folded inward, little offered to neighbours, volatility UP, steam-distillable.',
          '(c) INTERmolecular: the bridge runs ACROSS the strand boundary — weak singly, but the summed grip pairs the strands precisely, strong enough to hold and weak enough to unzip for copying.',
          'The machine: particle boundary FIRST (same molecule or different), name SECOND, consequence THIRD (intra: volatility up; inter: cohesion up).',
        ], answer: '(a) inter — cohesion; (b) intra — volatility up, steam-distillable; (c) inter across strands — precise, reversible pairing.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Build the full counterfactual argument for water\u2019s anomaly: what would water\u2019s boiling point be WITHOUT the glue, what follows for the liquid register, and why does H₂S sit on the trend while H₂O does not?', solution: [
          'The baseline: mass trends say the lightest hydride boils lowest — extrapolate H₂S 213 → H₂Se 232 → H₂Te 271 backwards and water lands near 200 K.',
          'The counterfactual: at ≈200 K water would be a gas at every life-relevant temperature — no oceans, no rain, no blood solvent, no biosphere register at all.',
          'The correction: oxygen is small AND electronegative (ΔEN H-O 1.4), so each water runs bridges to a crowd — the extra bridges must break before boiling, lifting the observed boil to 373 K, 160 K above the next sibling H₂Te\u2019s 271.',
          'Why H₂S obeys: sulfur is bigger and its lone pairs diffuse — no glue-capable grip — so H₂S rides the plain mass trend at 213 K.',
          'The discipline: trend (mass) → correction (glue) → qualification (N, O, F) — the three-step read that earns every mark on any hydride ladder.',
        ], answer: 'Without glue water boils ≈200 K — a gas, no liquid register; O\u2019s bridges lift it to 373 K; H₂S stays on trend because S\u2019s lone pairs cannot grip.', figures: [{ caption: 'The counterfactual strip: the mass trend (dashed) predicts water near 200 K; the glue lifts the real bar to 373 K — the 160 K lift is the biosphere\u2019s margin.', svg: fchemG(760, 280, 'Counterfactual strip: dashed trend bar to 200 K versus real water bar 373 K, the lift marked as the biosphere margin', [
              cgTxt(380, 28, 'water\u2019s anomaly: the trend line against the real bar', 14, fcG.tealInk),
              cgLine(70, 220, 700, 220, fcG.mid, 2),
              cgBox(150, 220 - (200 * 130 / 373), 110, 200 * 130 / 373, fcG.white, fcG.mid, 3),
              cgLine(150, 220 - (200 * 130 / 373), 260, 220 - (200 * 130 / 373), fcG.mid, 2, '6 4'),
              cgTxt(205, 238, 'the no-glue water: ≈200 K', 12, fcG.mid),
              cgTxt(205, 258, 'a gas at every life temperature', 12, fcG.mid),
              cgBox(460, 220 - (373 * 130 / 373), 110, 373 * 130 / 373, fcG.panel2, fcG.orange, 4),
              cgTxt(515, 76, '373 K', 12.5, fcG.ink),
              cgTxt(515, 238, 'the real water: glue lifts it', 12, fcG.ink),
              cgArrow(300, 130, 440, 130, fcG.orange, 2.2),
              cgTxt(370, 112, '+≈160 K of glue', 12.5, fcG.orange),
              cgTxt(380, 272, 'the margin between ≈200 K and 373 K is where oceans, rain and blood live', 12.5, fcG.ink),
            ]) }] },
        { q: 'The o- versus p-nitrophenol separation: state which form steam-distils, draw the bridge distinction in words, and connect the outcome to the intra/inter classification machine.', solution: [
          'The outcome: o-NITROphenol distils (carried over with steam); p-nitrophenol stays in the pot.',
          'The o-form\u2019s bridge: the OH hydrogen reaches the nitro group\u2019s oxygen ON THE SAME molecule — a six-membered chelation ring, the INTRAmolecular fold; the molecule\u2019s grip is spent on itself, so neighbours feel almost nothing.',
          'The p-form\u2019s bridge: OH and nitro sit at opposite corners — no internal reach — so the H bonds to the NEXT molecule\u2019s atoms, the INTERmolecular grip; molecules pack tight, volatility low.',
          'The machine re-run: particle boundary first (same molecule → intra; different → inter), name second, consequence third (intra: volatility up, steam-distillable; inter: cohesion up, stays behind).',
          'The chapter\u2019s seal: one bridge, redirected inside versus outside, flips an entire separation behaviour — the glue\u2019s between-particles law (with its one sanctioned exception) is the whole story.',
        ], answer: 'o-form distils (bridge folded intra, grip spent internally); p-form stays (bridge outward, inter, packs tight) — boundary, name, consequence.' },
      ] },
    ] },
  ],
}

export const lessonFchem5R: Lesson = {
  id: 'fchem-unit-5-review',
  number: '5.R',
  title: 'Unit 5 Completion Review',
  concepts: ['octet census re-derivation', 'Born-Haber audit re-run', 'Lewis build rehearsal', 'formal-charge re-derivation', 'sea-density verdict', 'hydrogen-bond census', 'bond-type synthesis', 'school-depth limits'],
  objectives: [
    'Re-derive, never re-state: run the gap-to-noble census machine on fresh elements (Na, S, Al), each with its Lewis symbol drawn and its route named',
    'Re-run the Born-Haber audit with the pinned five-bar ladder (108.4 / 496 / 121 / −348.6 / −788.0 → −411.2) and re-read the property ladder (NaCl 1074 K against Cl₂\u2019s 172) and the Fajans ordering (Li⁺ 60 < Na⁺ 95 < K⁺ 133 pm; LiCl 878 < NaCl 1074 K)',
    'Re-build water stepwise from its 8-electron census, re-read the order/length ladder (N₂ 109.8 < O₂ 121 < F₂ 143 pm), re-run the bond-energy arithmetic (−184 per equation, −92 per mol) and re-derive O₃\u2019s formal charges (+1 / 0 / −1, sum 0)',
    'Re-read the metallic strength ladder (Na 371 < Cu 1356 < W 3683 K) as sea density, and re-check the malleable-versus-brittle split against 5.2\u2019s like-charge crack',
    'Re-read both glue ladders (373/271/232/213 and 293/237/207/188), recompute the +105 K HF gap, re-count ice\u2019s 4-bond census (2+2) and classify bridges intra versus inter',
  ],
  prerequisites: ['fchem-octet-rule', 'fchem-ionic-dress', 'fchem-covalent-ledger', 'fchem-metallic-sea', 'fchem-hydrogen-glue'],
  sources: ['ncert-class11-chem-bonding', 'jdlee-concise-inorganic'],
  blocks: [

    /* -------------------------------------------------------------- */
    /* Opening · the reviewer\u2019s bench                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Reviewer\u2019s Bench' },
    { kind: 'image', src: '/figures/foundation-chemistry/fchem-5R-specimens.webp', alt: 'A reviewer\u2019s bench of bonding specimens arranged together — cubic halite crystals, a coil of copper wire, a chunk of sulphur and a small ice-like crystal — one object per bond type the unit covered', caption: 'The bench: one specimen per register the unit dressed — halite for the ionic lattice, copper for the sea, sulfur for the covalent pairs, ice for the glue. Every station of this review walks one of them.' },
    { kind: 'para', text: 'The bench above sets the review\u2019s rules: five specimens, five stations, and at every station the register is RE-DERIVED from the pinned numbers — never re-stated as a slogan. The unit\u2019s promise was machine-readable chemistry: count a census, close a gap, price a network, and the property falls out. A review that only repeats adjectives proves nothing; a review that re-runs the machines on the same pinned arithmetic proves the reader owns them. So each station below re-derives one register\u2019s spine results, the tables collect what each register honestly carries at school depth, and the closing unit map folds the three dresses plus the glue into one comparison — with every depth-limit marked, because knowing where a model STOPS is as examinable as knowing where it runs.' },
    { kind: 'callout', tone: 'insight', title: 'How to use this review', text: 'Attempt each station\u2019s re-derivation BEFORE reading its worked walk — cover the solution column, run the numbers, then check. The five stations follow the chapter\u2019s order (octet, ionic, covalent, metallic, glue), and every number in them is the same pinned arithmetic the lessons used: if your re-derivation lands elsewhere, the error is in your run, not in the register. Finish at the unit map and the exam register; they are the compression the exam actually asks for.' },

    /* -------------------------------------------------------------- */
    /* Station One · the Octet Register                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Station One: the Octet Register' },
    { kind: 'para', text: 'The machine, restated once and then run three times: count the outer census, find the gap to the nearest noble census, close the gap by give, take or share. FRESH RUN A — Na: (2,8,1), outer census 1; the nearest noble closure is EMPTYING down to the (2,8) beneath — one electron given, sodium reads neon underneath, so Na is a GIVER with a Lewis symbol of one single dot. FRESH RUN B — S: (2,8,6), outer census 6, gap 2 to the full eight; sulfur closes by TAKING or SHARING two — two hands extended, Lewis symbol two singles plus two pairs. FRESH RUN C — Al: (2,8,3), outer census 3; the cheap closure is GIVING all three (emptying down), which is why aluminium forms Al³⁺ and why its chloride is AlCl₃ — three chlorines each taking one. Three elements, three verdicts, one machine: the same arithmetic that built the chapter\u2019s first lesson, re-run cold.' },
    { kind: 'table', head: ['Fresh run', 'Census', 'Gap', 'Route', 'Lands on'], rows: [
      ['Na (2,8,1)', 'outer 1', 'give 1', 'transfer — emptying down', 'neon\u2019s (2,8) beneath'],
      ['S (2,8,6)', 'outer 6', 'take/share 2', 'two hands extended', 'argon\u2019s (2,8,8) when filled'],
      ['Al (2,8,3)', 'outer 3', 'give 3', 'transfer ×3', 'neon\u2019s (2,8) beneath'],
    ] },
    { kind: 'para', text: 'The exception census re-runs in one breath, because it is the register\u2019s honest edge: BeCl₂ leaves beryllium with FOUR electrons around it (two shared pairs, an incomplete octet — row 2\u2019s thin census cannot pay for more); BF₃ leaves boron with SIX (three pairs, incomplete again); PCl₅ puts TEN around phosphorus and SF₆ TWELVE (expanded octets — row 3\u2019s outer shell simply holds more); and the odd-electron radicals NO (11), NO₂ (17) and ClO₂ (19) carry one unpaired electron each because odd censuses cannot pair completely. Six species, three failure families, one lesson: the octet rule is a census RULE with census EDGES, and the examiner\u2019s exception question is always asking whether you kept the edges marked.' },
    { kind: 'callout', tone: 'exam', title: 'Station One\u2019s exam register', text: 'Two shapes cover the station. (1) THE PREDICTION: given a fresh element\u2019s position, state the gap and the route (Na gives 1; S takes 2; Al gives 3) — the Lewis symbol\u2019s dot count IS the answer\u2019s spine. (2) THE EXCEPTION CLASSIFICATION: given BeCl₂ / BF₃ / PCl₅ / SF₆ / NO, name the family (incomplete 4, incomplete 6, expanded 10, expanded 12, odd-electron 11/17/19) and the reason each lands there (row-2 shortfall, row-3 room, odd count). Practise the censuses as a six-item chant; they are the unit\u2019s most-quoted list.' },

    /* -------------------------------------------------------------- */
    /* Station Two · the Ionic Register                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Station Two: the Ionic Register' },
    { kind: 'para', text: 'The Born-Haber audit re-runs line by line: sublimation +108.4 (vaporise the sodium), ionisation +496 (strip the outer electron), half-dissociation +121 (split half a mole of Cl₂ — the bond energy 242 per mole, half a mole\u2019s worth), electron affinity −348.6 (chlorine takes the electron), lattice formation −788.0 (the network condenses). Sum: $108.4 + 496 + 121 - 348.6 - 788.0 = -411.2$ kJ/mol against the measured −411 — the staircase closes because Hess\u2019s law says it must. The re-derivation\u2019s discipline is the SIGNS: two stairs charge you (making gaseous ions costs), two pay you (taking the electron, building the lattice), and the lattice stair pays by far the most — 788 against the +725.4 the ion-making charged, leaving 411.2 over. Any audit question is this sum wearing different clothes.' },
    { kind: 'para', text: 'The property ladder re-read: NaCl melts at 1074 K, molecular Cl₂ at 172 K — the 902 K gap is the network-versus-nudge divide, tearing the six-around-six lattice versus nudging whole molecules past each other. The fingerprints re-check: solid NaCl conducts NOT (ions locked), molten conducts (ions freed), solution conducts (ions ferried); the sharp blow cleaves (like charges align along the slip plane). And the Fajans ordering re-runs: Li⁺ 60 < Na⁺ 95 < K⁺ 133 pm — the smallest cation polarises hardest, so covalent character runs LiCl > NaCl > KCl while melting point runs LiCl 878 < NaCl 1074 < — the same fold read from both ends. Five pinned facts, one station, all of them the RUN not the slogan.' },
    { kind: 'callout', tone: 'warn', title: 'Station Two\u2019s two classic misreads, re-collected', text: 'MISREAD ONE: "a NaCl molecule." No — an infinite lattice, formula as 1:1 census ratio, each ion six-coordinate. MISREAD TWO: "lattice enthalpy is one bond." No — the summed release of a mole of network, 788 kJ/mol, which is why it dwarfs every single-pair number. Both die the same way: the lattice, not the pair, is the product; price the network, never the pair.' },

    /* -------------------------------------------------------------- */
    /* Station Three · the Covalent Register                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Station Three: the Covalent Register' },
    { kind: 'para', text: 'A fresh Lewis build, stepwise, on water — the census first: H brings 1 each (2 total), O brings 6, so H₂O carries 8 valence electrons. Build: O takes the centre; the two H\u2019s bond to it with one pair each (2 pairs, 4 electrons spent); the remaining 4 electrons land as TWO lone pairs on O; every atom closes its noble census — O reads 4 shared + 4 lone = 8, each H reads 2. The build explains the shape for free: two lone pairs push the two bond pairs down, the bent 104.5°-class geometry the VSEPR work taught. Then the ladders re-read: bond order runs N₂ (3) < O₂ (2) < F₂ (1) DOWN while length runs 109.8 < 121 < 143 pm UP — more shared pairs pull the nuclei closer; H–H 74 and H–Cl 127 pm sit the same way (more order, shorter bond).' },
    { kind: 'para', text: 'The enthalpy arithmetic re-runs: break H–H (436) and Cl–Cl (242), form two H–Cl (2 × 431): $436 + 242 - 2 \\times 431 = -184$ kJ for the equation as written — 92 per mole of HCl. Signs discipline: bonds BROKEN charge the ledger, bonds FORMED pay it, and the payout proves the products sit lower. The formal charges re-derive on ozone: central O carries 6 − 2 − 3 = +1 (six valence, two non-bonding, three from the half-shared bonds), the double-bond terminal 6 − 4 − 2 = 0, the single-bond terminal 6 − 6 − 1 = −1; the sum closes at zero, as it must for a neutral molecule. And the resonance re-read: the two bonding patterns draw equally valid structures, the REAL ozone a blend of both — the formal-charge ladder tells you which pattern carries the burden where.' },
    { kind: 'table', head: ['Re-derivation', 'Machine', 'Pinned result'], rows: [
      ['H₂O census build', '8 electrons → 2 bond pairs + 2 lone pairs', 'bent geometry; every census closed'],
      ['Order/length ladder', 'N₂ 3 / O₂ 2 / F₂ 1 against 109.8 / 121 / 143 pm', 'more order → shorter bond'],
      ['Bond-energy ledger', '436 + 242 − 2 × 431', '−184 per equation, −92 per mol HCl'],
      ['O₃ formal charges', 'central 6−2−3, double 6−4−2, single 6−6−1', '+1 / 0 / −1, sum 0'],
    ] },
    { kind: 'callout', tone: 'exam', title: 'Station Three\u2019s exam register', text: 'The station\u2019s four questions are the unit\u2019s four machines: BUILD a Lewis structure from the valence census (spend pairs on bonds first, park the rest as lone pairs, check every noble census); READ the order/length ladder; RUN the bond-energy ledger with signs discipline; DERIVE formal charges with the 6−X−Y formula and close the sum at zero. Each is arithmetic on pinned numbers — no slogans required, no partial marks for hand-waving.' },

    /* -------------------------------------------------------------- */
    /* Station Four · the Metallic Register                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Station Four: the Metallic Register' },
    { kind: 'para', text: 'The strength ladder re-reads as sea density: Na melts at 371 K (one sea electron per atom, big loose cores), Cu at 1356 K (a richer sea, tighter packing), W at 3683 K (the school summit) — strictly rising, and the re-derivation names BOTH terms: more delocalised electrons per core and shorter core-to-sea distances. The sea-density verdict re-runs on the fresh pair Mg versus Na: Mg donates TWO sea electrons to a doubly charged, smaller core — both attraction terms rise together — so magnesium out-hardens sodium, which the register confirms (sodium cuts with a knife; magnesium builds). The honest edge re-marks: when the two terms DISAGREE, the first-pass model declines to rank — direction instruments, not conversion tables.' },
    { kind: 'para', text: 'The malleable-versus-brittle split re-checks against Station Two\u2019s crack: the metal\u2019s rows glide through the sea and the core-to-sea attraction never switches off mid-slide (DENT), while the ionic lattice\u2019s rows slide into like-charge alignment and the plane blows apart (CLEAVE). Same blow, opposite verdicts, both diagnostic — and the alloy register re-quotes: guests on lattice sites (brass\u2019s zinc, substitutional) or in the gaps (steel\u2019s carbon, interstitial) bump the glide track, so hardness rises as ductility falls. The station\u2019s compression: one sea, every metallic property in one move, and the crack left to the ionic neighbours as the contrast that proves the model.' },
    { kind: 'figure', caption: 'The five-station route: octet census → ionic audit → covalent build → metallic sea → glue census, each station re-deriving its register\u2019s spine results from the same pinned arithmetic. The bench specimens ride the stations: halite (2), sulfur (3), copper (4), ice (5).', svg: fchemH(760, 330, 'Five station route map: octet, ionic, covalent, metallic and glue stations connected by a path, each with a numbered badge and its specimen named', [
        chTxt(380, 26, 'the five-station route: every register re-derived, never re-stated', 14, fcH.tealInk),
        chLine(190, 110, 320, 110, fcH.mid, 2.2),
        chLine(440, 110, 570, 110, fcH.mid, 2.2),
        chLine(630, 132, 630, 210, fcH.mid, 2.2),
        chLine(630, 210, 470, 250, fcH.mid, 2.2),
        chLine(290, 250, 220, 250, fcH.mid, 2.2),
        chCircle(stX(0), stY(0), 24, fcH.panel, fcH.orange, 2.2),
        chTxt(stX(0), stY(0) + 6, '1', 15, fcH.ink, 'middle', '700'),
        chTxt(stX(0), stY(0) + 44, 'the octet census', 12.5, fcH.ink),
        chTxt(stX(0), stY(0) + 62, 'sulfur\u2019s gap of two', 12, fcH.mid),
        chCircle(stX(1), stY(1), 24, fcH.panel, fcH.teal, 2.2),
        chTxt(stX(1), stY(1) + 6, '2', 15, fcH.ink, 'middle', '700'),
        chTxt(stX(1), stY(1) + 44, 'the ionic audit', 12.5, fcH.ink),
        chTxt(stX(1), stY(1) + 62, 'halite and the −411.2 close', 12, fcH.mid),
        chCircle(stX(2), stY(2), 24, fcH.panel, fcH.green, 2.2),
        chTxt(stX(2), stY(2) + 6, '3', 15, fcH.ink, 'middle', '700'),
        chTxt(stX(2), stY(2) + 44, 'the covalent build', 12.5, fcH.ink),
        chTxt(stX(2), stY(2) + 62, 'water\u2019s 8-electron census', 12, fcH.mid),
        chCircle(stX(3), stY(3), 24, fcH.panel, fcH.amber, 2.2),
        chTxt(stX(3), stY(3) + 6, '4', 15, fcH.ink, 'middle', '700'),
        chTxt(stX(3), stY(3) + 40, 'the metallic sea', 12.5, fcH.ink),
        chTxt(stX(3), stY(3) + 58, 'copper\u2019s glide and W\u2019s 3683', 12, fcH.mid),
        chCircle(stX(4), stY(4), 24, fcH.panel, fcH.red, 2.2),
        chTxt(stX(4), stY(4) + 6, '5', 15, fcH.ink, 'middle', '700'),
        chTxt(stX(4), stY(4) + 40, 'the glue census', 12.5, fcH.ink),
        chTxt(stX(4), stY(4) + 58, 'ice\u2019s 2+2 and the +105 K gap', 12, fcH.mid),
        chTxt(380, 44, 'attempt each re-derivation before reading its walk — the machines, not the slogans', 12.5, fcH.ink),
      ]) },

    /* -------------------------------------------------------------- */
    /* Station Five · the Glue Register                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Station Five: the Glue Register' },
    { kind: 'para', text: 'The two ladders re-read: group 16 runs H₂O 373 > H₂Te 271 > H₂Se 232 > H₂S 213 K — the LIGHTEST hydride boils highest, 160 K above the next sibling; group 17 runs HF 293 > HI 237 > HBr 207 > HCl 188, and the gap arithmetic re-runs: $293 - 188 = +105$ K, the exam\u2019s quoted family gap, fluorine\u2019s ΔEN 1.9 earning it. The group-15 taster re-quotes: NH₃ 240 > PH₃ 186. The qualification re-checks: donors O-H/N-H/F-H, acceptors lone pairs on O/N/F — small AND electronegative, which is why HCl (big diffuse Cl lone pairs) stays on the plain trend. The mechanism re-runs in one sentence: the H already dressed to an electronegative partner leaves a bare positive tip, and a neighbour\u2019s lone pair embraces it — 10-40 kJ/mol against the covalent O-H\u2019s 463, weak per bridge, mighty in crowds.' },
    { kind: 'para', text: 'Ice\u2019s census re-counts: every water holds FOUR bridges — 2 donated from its own H atoms, 2 accepted on its lone pairs — the open tetrahedral lattice, density 0.93 against water\u2019s 1.00, lakes freezing from the top. The bridge classifier re-runs: find the particle boundary first — same molecule (o-nitrophenol\u2019s inward chelation ring) is INTRAmolecular, grip folded, volatility up, steam-distillable; different molecules (water\u2019s dimer, ice, DNA\u2019s pairs, p-nitrophenol\u2019s outward reach) is INTERmolecular, grip collective, cohesion up. And the misread re-kills: the glue NEVER breaks the covalent O-H — boiling water breaks bridges only, 463 kJ/mol\u2019s worth of covalent line untouched. Five re-derivations, one station, and the unit\u2019s last machine hums.' },
    { kind: 'callout', tone: 'historical', title: 'One line for the bench', text: 'Every number on this bench was fought over before it was pinned — the ionic lattice\u2019s audit (Born and Haber, 1919), the sea (Drude, 1900), the glue (contested into the 1930s) — and the unit\u2019s models survived because they explained REGISTERS, not anecdotes; the review\u2019s discipline of re-derivation is the same discipline that pinned them.' },

    /* -------------------------------------------------------------- */
    /* The Unit Map                                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Misreads the Unit Killed' },
    { kind: 'para', text: 'A review earns its place by killing misreads, and this unit killed three that ride through a whole chemistry course if left alive. Misread one: the NaCl MOLECULE \u2014 the unit\u2019s first station showed the formula unit is a census line, not an object; the lattice is the product and the cube is its receipt, and no single pair owns 788 kJ/mol. Misread two: the sea as a bag of loose atoms \u2014 the metallic glue is the POOL, and the pool belongs to no core; that is why it conducts, glides, and alloys. Misread three: the glue that breaks bonds \u2014 10 to 40 kJ/mol against the covalent O\u2013H 463 means hydrogen bonds reshape crowds, never snap the covalent ledger. Name each misread, name its correction, and the unit\u2019s five dresses stay honest.' },
    { kind: 'para', text: 'The unit also carried its honesty labels well, and a reviewer should count them the way the censuses were counted. The crude lattice model predicted 5.4 and the world said 4.8 \u2014 direction kept, number labelled. The no-glue model seat for water sat near 200 K and the real register reads 373 \u2014 the anomaly is the glue\u2019s invoice, not a data error. The octet rule itself was never sold as a law: BeCl\u2082 at 4, BF\u2083 at 6, PCl\u2085 at 10, SF\u2086 at 12, and the odd-electron crowd NO 11, NO\u2082 17, ClO\u2082 19 keep it a RULE with a fixed exception census. A student who can recite the labels has learned the chapter\u2019s deepest habit \u2014 models are hired for their direction and fired for their dishonesty.' },
    { kind: 'callout', tone: 'exam', title: 'The four shapes the exam wears', text: 'The unit\u2019s exam-visible shapes repeat four ways. Shape one: predict the tighter lattice from r\u2080 and the charge product (NaCl 276 pm / 788 kJ/mol against KCl 314 / 715; MgO\u2019s product of four). Shape two: place the hydride ladder\u2019s anomaly and price it (water 373 over H\u2082Te 271; the HF gap of 105 K; ammonia\u2019s 240 over 186). Shape three: classify a bond from the dEN register (0.9 covalent-leaning polar, 2.1 ionic dress, 1.4 and 1.9 the glue\u2019s polarity pulls). Shape four: read a property ladder and name the dress it proves (mp 1074 against 172; the metallic 371 < 1356 < 3683 climb). Four shapes, one machine \u2014 every question is the machine wearing a different coat.' },
    { kind: 'para', text: 'The reviewer\u2019s bench photograph earns its final read now that every station has walked: one specimen per register, arranged in the order the unit taught them. The halite cube is the ionic dress \u2014 the lattice you can hold; the copper coil is the sea \u2014 drawn through dies because the glue survives the glide; the sulfur chunk is the covalent ledger\u2019s crowd \u2014 S\u2088 rings holding a molecular solid that melts soft; the ice cube is the glue \u2014 four bridges per molecule, floating at 0.93. The bench is the unit\u2019s map in objects, and any one of them can open any one of the five stations when the revision clock is short.' },
    { kind: 'para', text: 'The machine, finally, is yours to re-run on any species the next chapter or the exam hall offers. Four questions, always in order: what is the outer census of each atom; how far is each from its nearest noble census; which dress closes the gap most cheaply \u2014 transfer, share, pool, or none of the three; and what does the property ladder say when the prediction is audited. Run it on NaCl and you get the lattice; on H\u2082O you get the glue and its anomaly; on Cu you get the sea; on He you get the empty drive that keeps He\u2082 from ever forming. The unit taught five lessons; the machine is the sixth, and it travels.' },
    { kind: 'para', text: 'Where the unit hands its load forward: chapter 6 pours acids, bases and salts into the liquid this unit finally explained, and the ionic dress meets water\u2019s payment plan there; chapter 8 builds solutions on the same lattice-and-glue ground; the covalent ledger waits for carbon\u2019s chapter to grow into its giant networks. Nothing this unit taught ends here \u2014 the dresses are the working wardrobe of every chapter ahead, and the bench stays set.' },
    { kind: 'heading', text: 'The Unit Map' },
    { kind: 'figure', caption: 'The unit map on one strip: four cards — ionic, covalent, metallic, the glue — each with who holds the electrons, its typical melting register, and the school-depth limit it honestly carries.', svg: fchemH(760, 330, 'Unit map strip: four dress cards comparing electron holding, melting register and depth limit for ionic, covalent, metallic and hydrogen glue bonding', [
        chTxt(380, 26, 'the unit map: three dresses + the glue, one strip', 14, fcH.tealInk),
        chBox(cardX(0), 50, 165, 220, fcH.paper, fcH.orange, 10),
        chTxt(cardX(0) + 82, 76, 'IONIC', 13.5, fcH.orange, 'middle', '700'),
        chTxt(cardX(0) + 82, 102, 'transfer: ions own', 12, fcH.ink),
        chTxt(cardX(0) + 82, 122, 'the electrons', 12, fcH.ink),
        chTxt(cardX(0) + 82, 150, 'mp: network register', 12, fcH.mid),
        chTxt(cardX(0) + 82, 170, 'NaCl 1074 K', 12.5, fcH.ink, 'middle', '700'),
        chTxt(cardX(0) + 82, 200, 'limit: the crude model', 12, fcH.red),
        chTxt(cardX(0) + 82, 218, 'overshoots (MgO 5.4x vs 4.8x)', 12, fcH.red),
        chBox(cardX(1), 50, 165, 220, fcH.paper, fcH.green, 10),
        chTxt(cardX(1) + 82, 76, 'COVALENT', 13.5, fcH.green, 'middle', '700'),
        chTxt(cardX(1) + 82, 102, 'sharing: pairs owned', 12, fcH.ink),
        chTxt(cardX(1) + 82, 122, 'by the two atoms', 12, fcH.ink),
        chTxt(cardX(1) + 82, 150, 'mp: molecular floor', 12, fcH.mid),
        chTxt(cardX(1) + 82, 170, 'H₂O 373 (glue-lifted)', 12.5, fcH.ink, 'middle', '700'),
        chTxt(cardX(1) + 82, 200, 'limit: no shapes,', 12, fcH.red),
        chTxt(cardX(1) + 82, 218, 'no polarities at this depth', 12, fcH.red),
        chBox(cardX(2), 50, 165, 220, fcH.paper, fcH.amber, 10),
        chTxt(cardX(2) + 82, 76, 'METALLIC', 13.5, fcH.amber, 'middle', '700'),
        chTxt(cardX(2) + 82, 102, 'the sea: owned by', 12, fcH.ink),
        chTxt(cardX(2) + 82, 122, 'the whole crystal', 12, fcH.ink),
        chTxt(cardX(2) + 82, 150, 'mp: sea-density ladder', 12, fcH.mid),
        chTxt(cardX(2) + 82, 170, '371 → 1356 → 3683 K', 12.5, fcH.ink, 'middle', '700'),
        chTxt(cardX(2) + 82, 200, 'limit: no band theory —', 12, fcH.red),
        chTxt(cardX(2) + 82, 218, 'why Cu conducts, S does not', 12, fcH.red),
        chBox(cardX(3), 50, 165, 220, fcH.paper, fcH.teal, 10),
        chTxt(cardX(3) + 82, 76, 'THE GLUE', 13.5, fcH.teal, 'middle', '700'),
        chTxt(cardX(3) + 82, 102, 'bridges: no owner,', 12, fcH.ink),
        chTxt(cardX(3) + 82, 122, 'between molecules', 12, fcH.ink),
        chTxt(cardX(3) + 82, 150, 'lift: 10-40 kJ/mol', 12, fcH.mid),
        chTxt(cardX(3) + 82, 170, '+105 K on HF', 12.5, fcH.ink, 'middle', '700'),
        chTxt(cardX(3) + 82, 200, 'limit: one sanctioned', 12, fcH.red),
        chTxt(cardX(3) + 82, 218, 'exception (o-nitrophenol)', 12, fcH.red),
        chTxt(380, 300, 'read the strip column by column: who holds, what melts, where the model stops', 12.5, fcH.ink),
      ]) },
    { kind: 'para', text: 'Read the map\u2019s rows and the unit compresses to one sentence per row. WHO HOLDS: ionic electrons change owners outright, covalent pairs are owned by two atoms, the metallic sea belongs to everyone, and the glue\u2019s bridges belong to nobody — four holdings, one census language. WHAT MELTS: the ionic network and the metallic sea sit in the high network register (1074 K; 371-3683 K by sea density), molecules melt at the floor (172-353 K) unless glue-lifted (water\u2019s 373), and the glue\u2019s own price is the 10-40 bridge. WHERE THE MODEL STOPS: each card\u2019s red line is the honest edge — the crude lattice model overshoots MgO, the covalent register defers shapes and polarities, the sea defers band theory, and the glue carries exactly one intramolecular exception. The exam asks the map\u2019s rows more often than any single lesson.' },
    { kind: 'table', head: ['The register', 'Its spine numbers', 'The exam\u2019s favourite question', 'The deeper book that reopens it'], rows: [
      ['octet census', 'gaps to noble; exceptions 4/6/10/12; odd 11/17/19', 'predict the formula; classify the exception', 'quantum-chemistry shell bookkeeping'],
      ['ionic lattice', '−411.2 audit; 788 vs 715 vs 3795; 1074 vs 172 K', 'find the missing stair; the like-charge crack', 'physical-chemistry thermodynamic cycle'],
      ['covalent ledger', '−184/−92; 109.8<121<143 pm; O₃ +1/0/−1', 'build the Lewis structure; run the ledger', 'organic + physical re-derivations'],
      ['metallic sea', '371<1356<3683 K; 2.1×10⁷ S/m; alloys', 'the slide-versus-crack verdict', 'physical-chemistry band theory'],
      ['the glue', '373/271/232/213; 293/237/207/188; +105 K; 2+2; 0.93', 'the anomaly read; intra versus inter', 'biochemistry\u2019s folded world'],
    ] },
    { kind: 'para', text: 'The unit\u2019s promise versus the deeper books, stated once and honestly: this chapter promised the FIRST PASS — census machines that predict formulas, ladders that rank strengths, fingerprints that classify solids — and it delivered exactly that, with every number pinned and every edge marked. What it explicitly did NOT deliver: why eight works (the shell arithmetic\u2019s quantum spine), the shapes-and-polarities of the covalent world, band theory\u2019s conductor census, the thermodynamic cycle\u2019s exact algebra, the glue\u2019s role in the molecules of life. Those are the physical, organic, inorganic and biochemistry books\u2019 to reopen — the hand-offs are printed in the table above, and the honest first pass is what makes the deeper passes learnable.' },
    { kind: 'callout', tone: 'exam', title: 'The unit-final register: what the paper will ask', text: 'Five questions own the unit\u2019s exam face, and this review has re-run all five: (1) PREDICT from a census (Na gives 1, S takes 2, Al gives 3 — formula out). (2) AUDIT the lattice (the five-stair sum to −411.2, signs disciplined). (3) BUILD and PRICE covalently (Lewis build from the census; −184/−92 ledger; formal charges closing at zero). (4) CLASSIFY the solid (solid-conductor ⇒ metal; solid-off/molten-on ⇒ ionic; never-conducts-low-melt ⇒ molecular). (5) READ the glue ladders (the anomaly member, the +105 K gap, the 2+2 ice census, intra versus inter). Run each once more cold and the unit is owned.' },

    { kind: 'quiz', items: [
      { q: 'Fresh run: aluminium (2,8,3) meets chlorine. What does the census machine predict, and why?', options: ['Al gives all three outer electrons (emptying down to neon\u2019s census) and each of THREE chlorines takes one — the formula is AlCl₃', 'Al shares three pairs with one Cl, giving AlCl', 'Al gives one electron to each of three chlorines is wrong — Al TAKES three electrons from Cl₂', 'Al and Cl form a metallic alloy because both are metals'], answer: 0, explain: 'The census: Al\u2019s outer 3 empties DOWN to the complete (2,8) beneath — giving is cheaper than taking five; each Cl (gap 1) takes one. The charge balance +3 with 3 × (−1) closes at zero, and AlCl₃ writes the audit. Option A breaks the census (one Cl cannot take three), option D misreads the map (aluminium is a metal, chlorine is not).' },
      { q: 'The Born-Haber staircase sums to −411.2 kJ/mol for NaCl. Which single term does the heavy lifting, and why?', options: ['ionisation (+496) — the biggest number on the stairs', 'electron affinity (−348.6) — the only negative stair besides the lattice', 'the lattice stair (−788.0) — the summed release of the whole six-around-six network, covering the +725.4 ion-making charge and leaving 411.2 over', 'sublimation (+108.4) — vaporising the metal first'], answer: 2, explain: 'The lattice stair prices the NETWORK — every core attracting every neighbour — so it dwarfs the single-pair numbers. The audit\u2019s logic: ion-making charges +725.4 total; only a −788 payout closes the ledger negative at −411.2 against the measured −411. Option A is the biggest POSITIVE stair — it charges, it does not pay.' },
      { q: 'Ozone\u2019s formal charges, re-derived: the central O carries…', options: ['−1 (it holds the lone pairs)', '0 on all three atoms — ozone is symmetric', '+2 on the central atom because it bonds twice', '+1 (6 − 2 − 3: six valence, two non-bonding, three from its half-shared bonds), with the double-bond terminal 0 and the single-bond terminal −1 — sum zero'], answer: 3, explain: 'The 6−X−Y machine: central 6−2−3 = +1 (two lone electrons, three shared halves), double-terminal 6−4−2 = 0, single-terminal 6−6−1 = −1 — the sum closes at zero for the neutral molecule, and the resonance blend shares the burden. Option C confuses symmetry of the BLEND with equality of the DRAWN structures.' },
      { q: 'The re-run sea-density verdict on Mg versus Na says magnesium is the harder metal because…', options: ['magnesium is heavier, and weight grips', 'magnesium\u2019s sea is colder', 'both attraction terms rise together — Mg donates TWO sea electrons to a doubly charged, smaller core, against Na\u2019s one electron to a +1 big core', 'sodium\u2019s electrons are delocalised but magnesium\u2019s are not'], answer: 2, explain: 'The two-term read: sea contribution (2 against 1) AND core terms (+2 small against +1 big) point the SAME way, so the first-pass verdict is safe — and the register confirms (sodium cuts with a knife). Option D is the model\u2019s misread: ALL metals\u2019 electrons are delocalised; that is the definition of the sea, not sodium\u2019s peculiarity.' },
      { q: 'The glue station\u2019s gap arithmetic: HF boils at 293 K and HCl at 188 K. The read is…', options: ['a +105 K gap caused by HF\u2019s greater mass', 'a +105 K gap (293 − 188) — F\u2019s small, strongly electronegative grip (ΔEN 1.9) runs the register\u2019s strongest bridges, lifting HF above its own family trend', 'no gap — both sit on the same trend', 'a −105 K gap because HF is lighter'], answer: 1, explain: '$293 - 188 = +105$ K, and the attribution is the qualification: F is the smallest, most electronegative glue-runner, so HF\u2019s bridges are the strongest in the register — the exam\u2019s quoted family gap. Mass runs the WRONG way (HF is the lighter), which is exactly why the gap is diagnostic of the glue.' },
    ] },

    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Re-run the gap machine on phosphorus (2,8,5) and magnesium (2,8,2): state each gap, each route, and the formula their union writes.', solution: [
          'P: outer census 5, gap 3 to the full eight — P takes or shares THREE, three hands extended (its Lewis symbol: three singles + one pair).',
          'Mg: outer census 2, and the cheap closure is GIVING both — emptying down to neon\u2019s (2,8), Mg²⁺.',
          'The union: three chlorines (gap 1 each) take magnesium\u2019s two given electrons? No — the balance: Mg²⁺ (+2) pairs with TWO Cl⁻ (−1 each), sum zero → MgCl₂; phosphorus\u2019s gap of 3 pairs with three Cl⁻ → PCl₃.',
          'The discipline: gap FIRST, route SECOND (give if ≤3 and a noble sits beneath; take/share if the gap is small), formula THIRD by charge balance — every formula is the audit line.',
        ], answer: 'P gap 3 (takes/shares 3) → PCl₃; Mg gap 2 (gives 2, emptying down) → MgCl₂.' },
        { q: 'State the three fingerprints that classify an unknown solid as metallic, ionic or molecular — one line each.', solution: [
          'METALLIC: conducts as a SOLID (the sea is already mobile) + malleable (the slide never switches the attraction off) + network-register melt.',
          'IONIC: solid off / molten ON (locked ions freed by the torn lattice) + brittle cleavage (like charges align along the slip plane) + high network melt.',
          'MOLECULAR: never conducts (no carriers at all) + low melt in the 172-353 K floor (only between-molecule nudges to break).',
          'Run them in order — solid conduction first, molten conduction second, melt register third — and the classification is a one-move read.',
        ], answer: 'Solid-conductor = metallic; solid-off/molten-on + cleaves = ionic; never-conducts + low-melt = molecular.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Re-run the Born-Haber audit\u2019s lattice-line swap: Na⁺ (95 pm) → K⁺ (133 pm) in the chloride lattice. Name the moved stair, quote both r₀ values, and size the change.', solution: [
          'The moved stair: LATTICE only — sublimation, ionisation, ½D and affinity price the atoms\u2019 own bookkeeping and never notice the cation swap.',
          'The radii: r₀(NaCl) = 95 + 181 = 276 pm; r₀(KCl) = 133 + 181 = 314 pm — 38 pm of extra separation.',
          'The physics: identical +1/−1 charges across a LONGER gap attract less — Coulomb\u2019s distance law lands on the lattice stair.',
          'The size: 788 → 715 kJ/mol, −73 kJ/mol of glue — the distance price, direction certain.',
        ], answer: 'Only the lattice stair moved: r₀ 276 → 314 pm, glue 788 → 715 kJ/mol (−73).', figures: [{ caption: 'The audit bar re-run: NaCl\u2019s lattice stair at 788 (r₀ 276 pm) against KCl\u2019s 715 (r₀ 314 pm) — the +38 pm of separation prices at −73 kJ/mol of glue.', svg: fchemH(760, 260, 'Lattice audit bars: NaCl 788 at 276 pm against KCl 715 at 314 pm, the 73 kJ per mol distance price marked', [
              chTxt(380, 28, 'the lattice stair under the swap: same charges, longer gap', 14, fcH.tealInk),
              chBox(120, 80, 100, 130, fcH.panel2, fcH.orange, 4),
              chTxt(170, 68, '788.0', 12.5, fcH.ink),
              chTxt(170, 232, 'NaCl · r₀ 276 pm', 12.5, fcH.ink, 'middle', '700'),
              chBox(450, 105, 100, 105, fcH.panel, fcH.amber, 4),
              chTxt(500, 93, '715.0', 12.5, fcH.ink),
              chTxt(500, 232, 'KCl · r₀ 314 pm', 12.5, fcH.ink, 'middle', '700'),
              chArrow(300, 170, 420, 170, fcH.orange, 2),
              chTxt(360, 152, '+38 pm', 12, fcH.orange),
              chTxt(380, 252, 'the +38 pm of separation costs 73 kJ/mol of glue — the audit\u2019s distance read', 12.5, fcH.ink),
            ]) }] },
        { q: 'Re-derive ozone\u2019s formal-charge ladder from scratch, and state what the sum closing at zero certifies.', solution: [
          'The machine per atom: formal charge = valence − non-bonding − half the bonding electrons.',
          'Central O (one double, one single bond, one lone pair): 6 − 2 − 3 = +1.',
          'Double-bond terminal (two lone pairs): 6 − 4 − 2 = 0; single-bond terminal (three lone pairs): 6 − 6 − 1 = −1.',
          'The sum: +1 + 0 + (−1) = 0 — exactly the neutral molecule\u2019s charge, certifying the bookkeeping is internally consistent; the resonance blend spreads the burden across both drawn patterns.',
        ], answer: 'Central +1, double-terminal 0, single-terminal −1, sum 0 — the neutral molecule\u2019s audit closes.' },
      ] },
      { level: 'L5', questions: [
        { q: 'The full unit walk in one question: a solid X melts at 1074 K, conducts when molten but not as a solid, cleaves under a blow; its lattice stair prices at 788 kJ/mol with r₀ 276 pm. Identify the register, run the audit\u2019s five stairs, and state the two misreads the identification must avoid.', solution: [
          'The register: solid-off/molten-on plus flat cleavage plus 1074 K — the IONIC register (NaCl itself); the like-charge crack is the confirmation.',
          'The audit re-run: sub +108.4, ionise +496, ½D +121, affinity −348.6, lattice −788.0 → $108.4 + 496 + 121 - 348.6 - 788.0 = -411.2$ against the measured −411 — the staircase closes.',
          'MISREAD ONE avoided: X is not "a molecule with one bond" — an infinite six-around-six lattice, the formula a 1:1 census ratio.',
          'MISREAD TWO avoided: the 788 kJ/mol is not one bond\u2019s strength — the summed network release, which is why the stair dwarfs everything else.',
          'The cross-checks: Fajans\u2019 fold on the neighbours (Li⁺ 60 < Na⁺ 95 < K⁺ 133 pm; LiCl 878 < NaCl 1074 K) and the crude model\u2019s honest overshoot on MgO (5.4× predicted, 4.8× = 3795 measured) mark the register\u2019s edges.',
        ], answer: 'Ionic (NaCl): the five-stair audit closes at −411.2; the lattice is the product (misread one) and 788 prices the network (misread two).', figures: [{ caption: 'The audit\u2019s five bars re-walked: +108.4, +496, +121 up; −348.6, −788.0 down; the running total lands at −411.2 against the measured −411.', svg: fchemH(760, 300, 'Born-Haber five bars re-walked: sub 108.4, ionise 496, half D 121 up, affinity minus 348.6 and lattice minus 788 down, total minus 411.2', [
              chTxt(380, 26, 'the audit re-walked: five stairs, one ledger', 14, fcH.tealInk),
              chLine(50, 130, 700, 130, fcH.mid, 2),
              chBox(80, 130 - (108.4 * 90 / 788), 80, 108.4 * 90 / 788, fcH.panel, fcH.amber, 3),
              chTxt(120, 130 - (108.4 * 90 / 788) - 10, '+108.4', 12, fcH.ink),
              chBox(210, 130 - (496 * 90 / 788), 80, 496 * 90 / 788, fcH.panel2, fcH.orange, 3),
              chTxt(250, 130 - (496 * 90 / 788) - 10, '+496', 12, fcH.ink),
              chBox(340, 130 - (121 * 90 / 788), 80, 121 * 90 / 788, fcH.panel, fcH.amber, 3),
              chTxt(380, 130 - (121 * 90 / 788) - 10, '+121', 12, fcH.ink),
              chBox(470, 130, 80, 348.6 * 90 / 788, fcH.panel, fcH.teal, 3),
              chTxt(510, 130 + (348.6 * 90 / 788) + 16, '−348.6', 12, fcH.ink),
              chBox(600, 130, 80, 788 * 90 / 788, fcH.panel2, fcH.teal, 3),
              chTxt(640, 130 + 100 + 16, '−788.0', 12, fcH.ink),
              chTxt(120, 250, 'total −411.2', 12.5, fcH.orange, 'middle', '700'),
              chTxt(380, 286, 'the lattice stair covers the +725.4 ion-making charge and leaves 411.2 over — against measured −411', 12.5, fcH.ink),
            ]) }] },
        { q: 'The glue station\u2019s synthesis: from the two pinned ladders and the ice census, build the complete "weak but collective" argument — mechanism, qualification, anomaly arithmetic, and the floating-ice consequence — in five steps.', solution: [
          'MECHANISM: the H already dressed to O/N/F leaves a bare positive tip; a neighbour\u2019s lone pair embraces it — the bridge at 10-40 kJ/mol against the covalent O-H\u2019s 463.',
          'QUALIFICATION: donors and acceptors must be small AND electronegative — O, N, F only; chlorine\u2019s diffuse lone pairs leave HCl on the plain trend.',
          'ANOMALY ARITHMETIC: group 16 — H₂O 373 > H₂Te 271 > H₂Se 232 > H₂S 213 (the lightest highest); group 17 — HF 293 > HI 237 > HBr 207 > HCl 188, gap $293 - 188 = +105$ K; group 15 — NH₃ 240 > PH₃ 186.',
          'THE ICE CENSUS: 4 bridges per water (2 donated + 2 accepted) open a tetrahedral lattice — density 0.93 against 1.00, ice floats, lakes freeze from the top.',
          'THE COLLECTIVE SEAL: no single bridge fights a covalent bond; crowds of them bend three families\u2019 ladders, carry insects, and open the lattice that floats — weak per bridge, mighty per census.',
        ], answer: 'Tip-plus-lone-pair at 10-40; O/N/F only; 373-ladder and +105 K; ice\u2019s 2+2 opens and floats; crowds do the mighty work.' },
      ] },
    ] },
  ],
}


export const chapter5: Chapter = {
  number: 5,
  slug: 'bonding-first-pass',
  title: 'Chemical Bonding at First Pass',
  summary:
    'Why atoms bond — the octet as the working rule with its honest exceptions; the ionic dress with lattice arithmetic and the Born‑Haber audit; the covalent ledger of shared pairs drawn dot by dot; the metallic sea and its alloys; and hydrogen’s weak glue priced through the water anomaly.',
  status: 'complete',
  lessons: [lessonFchem501, lessonFchem502, lessonFchem503, lessonFchem504, lessonFchem505, lessonFchem5R],
}
