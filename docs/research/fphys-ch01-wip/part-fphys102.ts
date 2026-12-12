import type { Lesson } from '../../../src/data/library/types'
// Seat 1.2 · 'Hess's Craft' · helper family B (fpB / fpB2 / fphysB / pb*)
// — names disjoint from every sibling seat's helpers, per the chapter contract.

const fpB = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fpB2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphysB = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pbTxt = (x: number, y: number, s: string, size = 13, color = fpB.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fpB2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pbLine = (x1: number, y1: number, x2: number, y2: number, color = fpB.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pbBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pbCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pbArrow = (x1: number, y1: number, x2: number, y2: number, color = fpB.ink, w = 1.8): string =>
  pbLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

/* Figure A geometry — the benzene Hess cycle, a two-route loop.
 * Elements shelf (30,316,204×92) → benzene shelf (278,56,204×92) → products shelf (526,316,204×92).
 * Route 1 = the direct bottom arrow (−3218.49). Route 2 = up the left edge (x = +48.51) then
 * down the right edge (−3267.0). Edge labels are offset perpendicular from each arrow so no
 * text touches a line or a box (clearance ≥ 18 px everywhere). */
const benzeneCycleSvg = fphysB(760, 480, 'The benzene Hess cycle loop: the element shelf climbs to benzene with unknown formation enthalpy x, benzene burns to carbon dioxide and water releasing 3267.0, and the direct route from elements to the same products releases 3218.49, so x closes at plus 48.51 kJ per mole', [
  pbTxt(380, 26, 'the benzene Hess cycle: two routes, one total', 14, fpB.tealInk, 'middle', '700'),
  pbTxt(380, 44, 'route 1 is measurable; route 2 carries the formation step no lab can run', 12, fpB.mid),
  pbBox(278, 56, 204, 92, fpB.panel, fpB.amber, 10),
  pbTxt(380, 80, 'C₆H₆(l) + 15/2 O₂(g)', 13, fpB.ink, 'middle', '700'),
  pbTxt(380, 102, 'one mole of benzene', 12, fpB.mid),
  pbTxt(380, 122, 'formation is the unknown x', 12.5, fpB.orange),
  pbBox(30, 316, 204, 92, fpB.paper, fpB.sep, 10),
  pbTxt(132, 340, 'THE ELEMENT SHELF', 12.5, fpB.tealInk, 'middle', '700'),
  pbTxt(132, 362, '6 C(graphite) + 3 H₂(g)', 12.5, fpB.ink),
  pbTxt(132, 384, '+ 15/2 O₂(g)', 12.5, fpB.ink),
  pbBox(526, 316, 204, 92, fpB.paper, fpB.sep, 10),
  pbTxt(628, 340, 'COMBUSTION PRODUCTS', 12.5, fpB.tealInk, 'middle', '700'),
  pbTxt(628, 362, '6 CO₂(g) + 3 H₂O(l)', 12.5, fpB.ink),
  pbTxt(628, 384, 'the same shelf either way', 12, fpB.mid),
  pbArrow(200, 312, 316, 152, fpB.teal, 2),
  pbTxt(252, 202, 'route 2 · step 1', 12, fpB.mid, 'end'),
  pbTxt(252, 220, 'form benzene: x = +48.51 kJ/mol', 12.5, fpB.ink, 'end'),
  pbArrow(446, 152, 560, 312, fpB.teal, 2),
  pbTxt(508, 202, 'route 2 · step 2', 12, fpB.mid, 'start'),
  pbTxt(508, 220, 'combust benzene: −3267.0', 12.5, fpB.ink, 'start'),
  pbArrow(238, 362, 522, 362, fpB.orange, 2.2),
  pbTxt(380, 350, 'route 1 · combust the elements directly', 12.5, fpB.mid),
  pbTxt(380, 382, '−3218.49 kJ/mol', 12.5, fpB.ink),
  pbTxt(380, 440, 'Hess closes the loop: x + (−3267.0) = −3218.49', 13, fpB.tealInk, 'middle', '700'),
  pbTxt(380, 462, 'x = −3218.49 + 3267.0 = +48.51 kJ/mol — endothermic formation', 13, fpB.ink),
])

/* Figure B geometry — the methane formation-sum plate, two ledgers side by side.
 * Bars scale at 0.2 px per kJ: 393.5→79, 571.6→114, 890.3→178, 74.8→15, 965.1→193.
 * Left panel (30,62,344×300): the derivation stack. Right panel (390,62,340×300): the forward check. */
const methanePlateSvg = fphysB(760, 420, 'Two ledger panels: the left stacks the element combustions, minus 393.5 for carbon dioxide, minus 571.6 for two waters, plus 890.3 for the reversed methane combustion, netting minus 74.8; the right rebuilds the combustion as minus 965.1 minus minus 74.8, landing on minus 890.3 exactly', [
  pbTxt(380, 26, 'the methane register: build the formation, then run the forward check', 14, fpB.tealInk, 'middle', '700'),
  pbTxt(380, 44, 'left: combust the elements and reverse the compound — right: rebuild the combustion from formation sums', 12, fpB.mid),
  pbBox(30, 62, 344, 300, fpB.paper, fpB.sep, 10),
  pbTxt(202, 86, 'route A · build CH₄ from element combustions', 12.5, fpB.tealInk),
  pbTxt(46, 113, 'C(graphite) + O₂ → CO₂', 12, fpB.ink, 'start'),
  pbBox(46, 122, 79, 24, fpB.red, fpB.red, 4),
  pbTxt(133, 139, '−393.5', 12.5, fpB.ink, 'start'),
  pbTxt(46, 161, '2 H₂ + O₂ → 2 H₂O(l)', 12, fpB.ink, 'start'),
  pbBox(46, 170, 114, 24, fpB.red, fpB.red, 4),
  pbTxt(168, 187, '2 × −285.8 = −571.6', 12.5, fpB.ink, 'start'),
  pbTxt(46, 209, 'reverse of CH₄ combustion', 12, fpB.ink, 'start'),
  pbBox(46, 218, 178, 24, fpB.green, fpB.green, 4),
  pbTxt(232, 235, '+890.3', 12.5, fpB.ink, 'start'),
  pbLine(46, 258, 358, 258, fpB.sep, 1.2, '4 4'),
  pbTxt(46, 280, 'ΔfH(CH₄) — the net of the stack', 12.5, fpB.orange, 'start'),
  pbBox(46, 288, 15, 24, fpB.red, fpB.red, 4),
  pbTxt(69, 305, '−74.8 kJ/mol', 12.5, fpB.ink, 'start'),
  pbBox(390, 62, 340, 300, fpB.paper, fpB.sep, 10),
  pbTxt(560, 86, 'route B · rebuild the combustion from ΔfH sums', 12.5, fpB.tealInk),
  pbTxt(406, 113, 'products: CO₂ + 2 H₂O(l)', 12, fpB.ink, 'start'),
  pbBox(406, 122, 193, 24, fpB.red, fpB.red, 4),
  pbTxt(607, 139, '−965.1', 12.5, fpB.ink, 'start'),
  pbTxt(406, 161, 'subtract the reactant: − (−74.8)', 12, fpB.ink, 'start'),
  pbBox(406, 170, 15, 24, fpB.green, fpB.green, 4),
  pbTxt(429, 187, '+74.8', 12.5, fpB.ink, 'start'),
  pbLine(406, 210, 714, 210, fpB.sep, 1.2, '4 4'),
  pbTxt(406, 232, 'ΔcH(CH₄) — the forward check', 12.5, fpB.orange, 'start'),
  pbBox(406, 240, 178, 24, fpB.red, fpB.red, 4),
  pbTxt(592, 257, '−890.3 kJ/mol', 12.5, fpB.ink, 'start'),
  pbBox(406, 280, 308, 56, fpB.panel, fpB.amber, 8),
  pbTxt(560, 302, 'matches the tabulated −890.3 EXACTLY', 12.5, fpB.ink),
  pbTxt(560, 322, 'two routes, one number — the register closes', 12, fpB.mid),
  pbTxt(380, 396, 'the sum law: ΔcH = Σν·ΔfH(products) − Σν·ΔfH(reactants) — the same law, run in both directions', 12.5, fpB.ink),
])

/* Figure C geometry — the bond-enthalpy bridge: estimate vs register.
 * Left panel: bars at 0.18 px per kJ (685→123, 926→167, 241→43). Right panel: the two-bar
 * comparison at 0.6 px per kJ (241→145, 241.8→145). */
const bondBridgeSvg = fphysB(760, 400, 'The bond-enthalpy bridge for steam formation: breaking one H-H bond and half an O=O bond costs 685, making two O-H bonds pays out 926, so the estimate is minus 241 kJ per mole; the table value minus 241.8 sits beside it, a gap under one kJ', [
  pbTxt(380, 26, 'the bond-enthalpy estimate against the formation register', 14, fpB.tealInk, 'middle', '700'),
  pbTxt(380, 44, 'H₂(g) + ½ O₂(g) → H₂O(g): count bonds broken, count bonds made, subtract', 12, fpB.mid),
  pbBox(30, 62, 344, 280, fpB.paper, fpB.sep, 10),
  pbTxt(202, 86, 'route · count the bonds', 12.5, fpB.tealInk),
  pbTxt(46, 113, 'break 1 H–H + ½ O=O', 12, fpB.ink, 'start'),
  pbBox(46, 122, 123, 24, fpB.amber, fpB.amber, 4),
  pbTxt(177, 139, '685 kJ in', 12.5, fpB.ink, 'start'),
  pbTxt(46, 161, 'make 2 O–H', 12, fpB.ink, 'start'),
  pbBox(46, 170, 167, 24, fpB.red, fpB.red, 4),
  pbTxt(221, 187, '926 kJ out', 12.5, fpB.ink, 'start'),
  pbLine(46, 210, 358, 210, fpB.sep, 1.2, '4 4'),
  pbTxt(46, 232, 'estimate: 685 − 926', 12.5, fpB.orange, 'start'),
  pbBox(46, 240, 43, 24, fpB.green, fpB.green, 4),
  pbTxt(97, 257, '−241 kJ/mol', 12.5, fpB.ink, 'start'),
  pbTxt(202, 320, 'bond enthalpies are averages over many molecules', 12, fpB.mid),
  pbBox(390, 62, 340, 280, fpB.paper, fpB.sep, 10),
  pbTxt(560, 86, 'the check against the register', 12.5, fpB.tealInk),
  pbTxt(406, 113, 'bond estimate', 12, fpB.ink, 'start'),
  pbBox(406, 122, 145, 24, fpB.teal, fpB.teal, 4),
  pbTxt(559, 139, '−241.0', 12.5, fpB.ink, 'start'),
  pbTxt(406, 161, 'table: ΔfH of H₂O(g)', 12, fpB.ink, 'start'),
  pbBox(406, 170, 145, 24, fpB.green, fpB.green, 4),
  pbTxt(559, 187, '−241.8', 12.5, fpB.ink, 'start'),
  pbBox(406, 210, 308, 66, fpB.panel, fpB.amber, 8),
  pbTxt(560, 234, 'the gap: 0.8 kJ — under 1 kJ', 12.5, fpB.ink),
  pbTxt(560, 256, 'the averages caught the truth', 12, fpB.tealInk),
  pbTxt(560, 320, 'when they disagree, the table wins', 12, fpB.mid),
  pbTxt(380, 376, 'estimates navigate; formation sums decide — never present the estimate as the measurement', 12.5, fpB.ink),
])

/* Solution figure 1 — the ethanol derivation ladder: four cards, one net.
 * Cards 164 wide at x = 18/202/386/570, arrows in the 20 px gaps at y = 121. */
const ethanolLadderSvg = fphysB(760, 250, 'The ethanol derivation ladder in four cards: two carbon dioxides sum to minus 787.0, three waters to minus 857.49, the products total minus 1644.49, and reversing the combustion adds plus 1366.8 for a formation enthalpy of minus 277.69 kJ per mole', [
  pbTxt(380, 32, 'the ethanol derivation ladder: combustion data → formation register', 14, fpB.tealInk, 'middle', '700'),
  pbBox(18, 56, 164, 130, fpB.paper, fpB.sep, 8),
  pbTxt(100, 84, 'products', 12, fpB.mid),
  pbTxt(100, 112, '2 CO₂', 13, fpB.ink, 'middle', '700'),
  pbTxt(100, 140, '2 × −393.5 = −787.0', 12, fpB.ink),
  pbBox(202, 56, 164, 130, fpB.paper, fpB.sep, 8),
  pbTxt(284, 84, 'products', 12, fpB.mid),
  pbTxt(284, 112, '3 H₂O(l)', 13, fpB.ink, 'middle', '700'),
  pbTxt(284, 140, '3 × −285.83 = −857.49', 12, fpB.ink),
  pbBox(386, 56, 164, 130, fpB.paper, fpB.sep, 8),
  pbTxt(468, 84, 'products sum', 12, fpB.mid),
  pbTxt(468, 112, '−787.0 + (−857.49)', 12, fpB.ink),
  pbTxt(468, 140, '−1644.49', 13, fpB.orange, 'middle', '700'),
  pbBox(570, 56, 164, 130, fpB.panel2, fpB.orange, 8),
  pbTxt(652, 84, 'reverse the combustion', 12, fpB.orange),
  pbTxt(652, 112, '+1366.8 − 1644.49', 12, fpB.ink),
  pbTxt(652, 140, 'ΔfH = −277.69', 13, fpB.ink, 'middle', '700'),
  pbArrow(186, 121, 198, 121, fpB.teal),
  pbArrow(370, 121, 382, 121, fpB.teal),
  pbArrow(554, 121, 566, 121, fpB.teal),
  pbTxt(380, 216, 'the ladder re-derives the table value −277.7 from one calorimeter number and the register', 12.5, fpB.ink),
])

/* Solution figure 2 — the CO two-route strip: nodes at (10/295/580, 56, 170×76),
 * step arrows in the gaps at y = 94, the direct route on stubs at y = 170. */
const coStripSvg = fphysB(760, 250, 'The CO two-route strip: carbon burns directly to carbon dioxide releasing 393.5 kJ per mole, or stepwise through carbon monoxide releasing 110.5 then 283.0, the two routes summing to the same total', [
  pbTxt(380, 32, 'the CO two-route strip: the direct burn vs the stepwise climb', 14, fpB.tealInk, 'middle', '700'),
  pbBox(10, 56, 170, 76, fpB.paper, fpB.sep, 8),
  pbTxt(95, 86, 'C(graphite) + O₂(g)', 12.5, fpB.ink, 'middle', '700'),
  pbTxt(95, 110, 'direct route start', 12, fpB.mid),
  pbBox(295, 56, 170, 76, fpB.paper, fpB.sep, 8),
  pbTxt(380, 86, 'CO(g) + ½ O₂(g)', 12.5, fpB.ink, 'middle', '700'),
  pbTxt(380, 110, 'after step 1', 12, fpB.mid),
  pbBox(580, 56, 170, 76, fpB.panel2, fpB.orange, 8),
  pbTxt(665, 86, 'CO₂(g)', 12.5, fpB.ink, 'middle', '700'),
  pbTxt(665, 110, 'the product shelf', 12, fpB.mid),
  pbArrow(186, 94, 289, 94, fpB.teal),
  pbTxt(237, 78, 'C + ½O₂ → CO', 12, fpB.tealInk),
  pbTxt(237, 116, '−110.5', 12.5, fpB.orange, 'middle', '700'),
  pbArrow(471, 94, 574, 94, fpB.teal),
  pbTxt(517, 78, 'CO + ½O₂ → CO₂', 12, fpB.tealInk),
  pbTxt(517, 116, '−283.0', 12.5, fpB.orange, 'middle', '700'),
  pbLine(95, 132, 95, 170, fpB.orange, 1.6),
  pbLine(665, 132, 665, 170, fpB.orange, 1.6),
  pbArrow(95, 170, 665, 170, fpB.orange, 2),
  pbTxt(380, 192, 'the direct route: C + O₂ → CO₂ — −393.5 kJ/mol', 12.5, fpB.ink),
  pbBox(120, 208, 520, 30, fpB.panel, fpB.amber, 8),
  pbTxt(380, 228, 'Hess: −110.5 + (−283.0) = −393.5 — the loop closes exactly', 12, fpB.ink),
])

export const lessonFphys102: Lesson = {
  id: 'pchem-hesss-craft',
  number: '1.2',
  title: 'Hess’s Craft',
  concepts: [
    'Hess’s law of constant heat summation',
    'path independence of enthalpy',
    'standard enthalpy of formation',
    'the zero census of elements in standard states',
    'enthalpy of combustion cycles',
    'bond enthalpy estimates and averages',
    'atomisation enthalpies',
    'flip-and-scale equation algebra',
  ],
  objectives: [
    'State Hess’s law from the route-blindness of enthalpy and justify it as a corollary of the first law',
    'Run the formation register: define ΔfH, apply the zero census to elements in their standard states, and compute reaction enthalpies as the formation sums of products minus reactants',
    'Derive formation enthalpies the calorimeter cannot measure directly — benzene +48.51, methane −74.8, ethanol −277.69 kJ/mol — by cycling combustion data through Hess’s law',
    'Verify a register with the forward check: rebuild a combustion enthalpy from formation sums and confirm the exact match (−890.3 kJ/mol for methane)',
    'Price bonds honestly: estimate reaction enthalpies from average bond enthalpies (−241 vs the table’s −241.8 kJ/mol for steam formation) and extract average bond strengths from atomisation enthalpies (416.25 kJ/mol for C–H)',
    'Execute the four-step exam craft: write the target, arrange the data equations, flip-and-scale with sign discipline, sum and check',
  ],
  prerequisites: ['pchem-enthalpy-ledger', 'fchem-covalent-ledger'],
  sources: ['ncert-class11-chem-thermo', 'atkins-physical-chemistry'],
  blocks: [

    /* -------------------------------------------------------------- */
    /* Section 1 · Paths That Cost the Same                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Paths That Cost the Same' },
    { kind: 'para', text: 'Before any law is named, look at the photograph below. Several switchback trails climb the same mountain face, each one longer and gentler than the last, all of them ending at the identical summit. The trails disagree about distance, about gradient, about how many times they double back on themselves; they agree, exactly and always, about one thing — the height you gain between trailhead and top. Altitude is a property of where you stand, never of how you walked there. Hold that picture for the whole lesson: every number this lesson computes is that photograph doing arithmetic.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-1-2-mountain.webp', alt: 'Several switchback trails climbing one steep mountain face toward the same high summit, each path different in length and steepness yet ending at the identical peak', caption: 'One mountain, one summit, many switchbacks: whichever trail you take, the net rise is identical — path independence made visible before Hess’s law is even named.' },
    { kind: 'para', text: 'The picture is chosen deliberately, because this book’s habit is to earn each law with a counted witness before naming it, and here the witness costs nothing to believe. You have climbed stairs; you know the top floor sits at the same height whichever staircase you use, and you know the elevator does not cheat the building by skipping floors. Some physical quantities behave like the floor’s height: fixed by the state you occupy, indifferent to the path that brought you. Others behave like the effort of climbing, which depends on every step of the route. Sorting the world’s quantities into those two shelves is the previous lesson’s chief deliverable, and this lesson spends the whole inheritance in one afternoon.' },
    { kind: 'para', text: 'The ledger lesson pinned the sorting: internal energy U and enthalpy H are STATE FUNCTIONS — fixed by the system’s boundaries, blind to mechanism — while heat q and work w are PATH FUNCTIONS, the tolls that vary with the road. The pin that powers everything here is enthalpy’s: at constant pressure, $\\\Delta H = q_p$, the enthalpy change equals the heat the reaction actually exchanges. One number per pair of boundary states, whichever mechanism connects them. If you trust that line, you already believe everything that follows; the lesson’s job is to make you USE it, with a straight face, on reactions no calorimeter can touch.' },
    { kind: 'para', text: 'Now the leverage. If ΔH between two fixed states is one number, then you may measure it along any route you can actually run and CLAIM that value for every route between the same states. The measurable detour and the impossible direct path are interchangeable bookkeeping. This is not an approximation and not a mathematical trick; it is what a state function means, applied without flinching. The craft of this lesson is precisely that substitution: reactions that cannot be isolated — warm graphite in hydrogen and you collect soot and tar, not benzene — become computable, because a clean detour between identical endpoints delivers their enthalpy.' },
    { kind: 'para', text: 'The law, stated only after its witness: HESS’S LAW OF CONSTANT HEAT SUMMATION. When a reaction can be written as the sum of steps, its enthalpy change is the sum of the steps’ enthalpy changes, whatever route the steps take, provided every route starts and ends in the same states. In symbols, $\\\Delta H_{total} = \\\Delta H_1 + \\\Delta H_2 + \\\cdots$ across any number of steps. The boundary condition is not decoration: additivity is legitimate only between identical endpoints, which is why careful writers say ‘the same initial and final states’ and mean it. Write your equations so the endpoints match, and the law does the rest.' },
    { kind: 'para', text: 'Two mechanical rules run the machine, and the ledger lesson earned both. FLIP: reversing an equation negates its ΔH — walking the trail backwards undoes the forward trip exactly, because a state function must return to its start with nothing left over. SCALE: multiplying an equation by any factor multiplies its ΔH by the same factor — enthalpy is extensive, pinned when double the amount released double the heat. Flip-and-scale is the entire algebra of this craft: arrange the given equations so species sit on matching sides, flip them, scale them, add them, and the unwanted species cancel like terms in an algebra class while the target equation survives.' },
    { kind: 'callout', tone: 'insight', title: 'Path independence, in one breath', text: 'The mountain says it all: the summit does not care which switchback carried you, so every trail’s altitude log closes at the same net rise. The laboratory version: ΔH is a state function, so every route between fixed start and end states totals the same number. The working consequence is bold — you may add and subtract whole chemical equations like numbers, because their enthalpies ARE numbers. When an exam hands you three equations and asks for a fourth, it is not testing memory; it is testing whether you trust additivity enough to cancel terms and let the target fall out.' },
    { kind: 'callout', tone: 'historical', title: '1840: the sum rule before the first law', text: 'Germain Henri Hess, a Swiss-born physician-chemist working in St Petersburg, published the constant heat summation rule in 1840, built on meticulous calorimetry of neutralisation and related reactions. The dates carry the honesty: Hess measured the additivity BEFORE the first law it follows from had been articulated — before Joule’s paddle wheel churned water, before the conservation of energy was a named principle. He could report that enthalpy totals summed consistently; he could not yet say why, because ‘enthalpy’ was not yet his to say. Once the first law stood, the rule fell out of it as an immediate corollary: state functions are additive between fixed boundaries. Hess’s law is thus a rare thing in science — an empirical sum rule that ran for years ahead of its own justification, and never needed correcting when the justification arrived.' },
    { kind: 'para', text: 'One more piece of shelf before the registers, and it is notation. ΔrH names a reaction’s enthalpy change. ΔfH, the formation enthalpy, is section 2’s subject. ΔcH, the combustion enthalpy, is the raw data of sections 3 and 4. ΔaH, the atomisation enthalpy, enters in section 5’s bond work. The four names ride on one verb — enthalpy — and one law — additivity between fixed states. The equipment list for the whole lesson is short: three registers (formation, combustion, bond) and one machine (the cycle). The formation register comes first, because every cycle that follows ends by reading an entry out of it.' },

    /* -------------------------------------------------------------- */
    /* Section 2 · The Formation Register                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Formation Register' },
    { kind: 'para', text: 'The standard enthalpy of formation, ΔfH, is the enthalpy change when ONE MOLE of a compound forms from its elements, each element taken in its STANDARD STATE — the pure substance’s most stable form at 1 bar, with data conventionally reported at 298 K, the standard-state conditions the ledger lesson pinned. Water forms from hydrogen gas and oxygen gas; carbon dioxide from graphite and oxygen gas; methane from graphite and hydrogen gas. Two phrases in the definition carry all the load. ONE MOLE: the register is per mole, always, which is what makes entries comparable and what the scale rule of the ledger lesson demands. ELEMENTS: the reactants must be the elements themselves — not oxides, not mixtures, not convenient stand-ins.' },
    { kind: 'para', text: 'Read the definition backwards and the register’s reference shelf appears. Forming an element from itself is no reaction at all, so every element in its standard state carries ΔfH = 0 BY CONVENTION: graphite, zero; O₂ gas, zero; H₂ gas, zero. The zero is not a measurement and not a claim that elements are ‘stable’; it is where the scale is tared — the datum the trailhead sign prints. And the convention has teeth, which is where careless readers slip: carbon’s standard state is graphite, NOT diamond, so diamond does not get the free zero. Turning graphite into diamond is a real reaction with a real, positive enthalpy of formation. Tare the scale at the wrong shelf and every reading in the register shifts; the convention exists so nobody does.' },
    { kind: 'para', text: 'The zeros earn their keep the moment a reaction involves two compounds. To compute any reaction’s ΔrH from the register, route the bookkeeping through the element shelf: DECOMPOSE the reactants into their elements — each reactant’s formation run in reverse, sign flipped by the flip rule — then FORM the products from those elements at their formation enthalpies. Hess additivity closes the loop between the two routes, and the sum law falls out: ΔrH = Σν·ΔfH(products) − Σν·ΔfH(reactants), with ν each species’ stoichiometric coefficient from the balanced equation. Notice what the route does to the elements: they appear on both sides of the cycle and cancel, so the shelf itself contributes nothing but zeros — the law’s machinery runs on the compounds alone.' },
    { kind: 'table', head: ['Substance', 'ΔfH (kJ/mol)', 'Register note'], rows: [
      ['C(graphite)', '0', 'element in its standard state — the tared shelf'],
      ['O₂(g)', '0', 'element in its standard state'],
      ['H₂(g)', '0', 'element in its standard state'],
      ['CO₂(g)', '−393.5', 'graphite burning cleanly — the register’s workhorse datum'],
      ['H₂O(l)', '−285.83', 'hydrogen burning to liquid water (NCERT table value)'],
      ['H₂O(g)', '−241.8', 'the steam entry — sits 44.01 kJ/mol (the pinned ΔvapH°) above the liquid, within table rounding'],
    ] },
    { kind: 'para', text: 'Two of the table’s entries deserve a paragraph of their own, because exam papers hunt there. Liquid water and gaseous water are DIFFERENT register entries: −285.83 and −241.8 kJ/mol. The gap between them is the enthalpy of vapourisation — the 44.01 kJ/mol the ledger lesson pinned at 298 K — because turning liquid into steam is a real step on the route, with a real toll. Which entry a calculation needs is decided by the state of the water your reaction actually produces. Confuse the pair and every downstream number drifts by 44 kJ; the combustion cycles of sections 3 and 4 pin the liquid value, section 5’s bond estimate needs the gas value, and the reason is exactly this paragraph.' },
    { kind: 'para', text: 'Now run the zero arithmetic once, slowly, so the machine is seen working rather than trusted blindly. Take H₂(g) + ½ O₂(g) → H₂O(l). The sum law reads: ΔrH equals the product side’s formation sum minus the reactant side’s formation sum; the product side carries −285.83, the reactant side carries $0 + 0 = 0$ because hydrogen and oxygen are elements in their standard states. So $\\\Delta_r H = -285.83 - 0 = -285.83$ kJ/mol. The reaction enthalpy and the formation enthalpy coincide here for a visible reason: the reactants happen to BE the tared shelf. The same read gives graphite combustion, C(graphite) + O₂(g) → CO₂(g), as −393.5. Those two coincidences are why combustion data builds the register — burning things to CO₂ and H₂O measures formation-shaped routes with one clean calorimeter run.' },
    { kind: 'example', title: 'Zero arithmetic on the water pair', steps: [
      'Write the target in register form: H₂(g) + ½ O₂(g) → H₂O(l), with ΔrH the unknown.',
      'Take formation sums: the product side contributes −285.83 kJ/mol; the reactant side is an element and half an element, $0 + 0 = 0$.',
      'Subtract: $\\\Delta_r H = -285.83 - 0 = -285.83$ kJ/mol — the reaction is the formation itself, so the table entry and the reaction enthalpy are the same number.',
      'Repeat against steam: the same arithmetic with H₂O(g) returns −241.8 kJ/mol, and the pair differ by about 44 kJ/mol — the pinned ΔvapH° at 298 K, with the residual 0.02 kJ being table rounding, not physics.',
    ], answer: 'Liquid water: −285.83 kJ/mol. Steam: −241.8 kJ/mol. The 44 kJ gap is vapourisation — the state of the water decides which entry your calculation must read.' },
    { kind: 'para', text: 'Stand back and see what the register promises. Once a table of ΔfH values exists, EVERY reaction between registered species is computable by subtraction — no calorimeter, no new experiment, just the sum law and the balanced equation. The promise has a catch, and the next section faces it head-on: the table itself must be BUILT, and the definition of ΔfH demands a reaction — compound from elements — that the laboratory often cannot run. Benzene from graphite and hydrogen will not proceed cleanly; methane will not either. Every hard-won entry in the register rides on a route that goes around the impossible reaction, and those routes are Hess’s law doing measurable work.' },
    { kind: 'callout', tone: 'exam', title: 'The zero-census trap', text: 'Examiners ask for ΔfH of O₂(g) precisely because the answer is zero BY CONVENTION, and ‘because oxygen is very stable’ scores nothing: the zero is a taring convention, not a stability claim, and it attaches ONLY to the standard state. Two misses recur. Quoting a zero for a non-standard allotrope — ozone is not oxygen’s standard state, so its formation register is not zero. Quoting a zero for a compound — no compound ever carries ΔfH = 0; only elements in their standard states sit on the tared shelf. Say ‘zero by convention, the register’s reference shelf’ and both traps close.' },

    /* -------------------------------------------------------------- */
    /* Section 3 · The Benzene Cycle                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Benzene Cycle' },
    { kind: 'para', text: 'Write benzene’s formation reaction exactly as the definition demands: 6 C(graphite) + 3 H₂(g) → C₆H₆(l), with enthalpy change x, unknown. No calorimeter can run it. Warm graphite in hydrogen and the flask gives you soot, tar, and a soup of hydrocarbons — everything except one clean mole of benzene. The reaction is chemically meaningful and experimentally impossible, and the register still demands its number, because ΔfH is the entry every benzene calculation will be read from. The way forward is the mountain route from section 1: find a measurable detour between the same two states, and let path independence hand over the value.' },
    { kind: 'para', text: 'What the laboratory measures beautifully is combustion, and NCERT’s Problem 5.9 supplies the pinned register: ΔcH of benzene(l) = −3267.0 kJ/mol, ΔfH of CO₂(g) = −393.5, ΔfH of H₂O(l) = −285.83. Route 1 combusts the ELEMENTS directly: 6 C + 3 H₂ + 15/2 O₂ → 6 CO₂ + 3 H₂O(l). Its enthalpy is the formation sum of the products, because the reactants are the tared shelf: $6 \\\times (-393.5) = -2361.0$ for the carbon dioxide and $3 \\\times (-285.83) = -857.49$ for the water, totalling $-2361.0 + (-857.49) = -3218.49$ kJ/mol. Every piece of this route is a clean burn — graphite burns to CO₂, hydrogen burns to water — and a bomb calorimeter holds each one without complaint.' },
    { kind: 'para', text: 'Route 2 climbs through benzene. Step 1 is the impossible formation itself: 6 C + 3 H₂ → C₆H₆(l), enthalpy x. Unmeasured is fine; x is just a name for what the cycle will extract. Step 2 is the measured combustion: C₆H₆(l) + 15/2 O₂ → 6 CO₂ + 3 H₂O(l), ΔH = −3267.0. Route 2’s total is $x + (-3267.0) = x - 3267.0$. Both routes start on the element shelf and end on the identical product shelf, so path independence forces the totals equal — and the figure below draws exactly this: one loop, two edges, one unknown.' },
    { kind: 'figure', caption: 'The benzene Hess cycle: two routes from the element shelf to the same combustion products. Route 1 burns the elements directly (−3218.49 kJ/mol); route 2 climbs through benzene with the unknown formation enthalpy x, then burns it (−3267.0). Hess closes the loop at x = +48.51 kJ/mol — endothermic formation.', svg: benzeneCycleSvg },
    { kind: 'para', text: 'Set the routes equal and solve: $x - 3267.0 = -3218.49$, so $x = -3218.49 + 3267.0 = +48.51$ kJ/mol. The loop closes with one unknown and the unknown comes out POSITIVE. Read that sign honestly rather than smoothing it away: ΔfH(C₆H₆, l) = +48.51 kJ/mol means benzene’s formation is ENDOTHERMIC — a mole of benzene sits 48.51 kJ above its element shelf, one of the rare common compounds arranged that way. The molecule is enthalpy-rich relative to its elements, and that surplus joins the combustion payout when benzene burns, which is part of why the fuel register treats benzene as heavyweight stock. The cycle measured what the lab cannot: that is the whole sentence this lesson exists to teach.' },
    { kind: 'para', text: 'One honesty note on the decimals, because the register’s precision is part of its discipline. The arithmetic above uses the NCERT table’s H₂O(l) at −285.83; the exercise data elsewhere in the unit round water to −285.8, and that rounding moves the answer: $3 \\\times (-285.8) = -857.4$, giving $x = -3218.4 + 3267.0 = +48.6$ kJ/mol. The table keeps two decimals on liquid water precisely so the last digit of ΔfH survives the cycle. If an exam supplies −285.8, carry −285.8 through every step and report +48.6 — the method is identical, and the marker wants the arithmetic of YOUR data, not the table’s.' },
    { kind: 'para', text: 'Return to the loop diagram and read it as a machine, because section 4 runs the same machine three more times. Two routes, one total. The measurable route calibrates the diagram; the impossible route carries the unknown; subtraction isolates the unknown. Nothing in the computation ever touched a calorimeter reading for benzene’s FORMATION — the value was extracted from three combustions, exactly as the altitude between two valleys can be extracted from trail maps that never cross the direct path. The general recipe deserves one line before the worked chain: for a compound with a carbons and b hydrogens, ΔfH = [a·ΔfH(CO₂) + (b/2)·ΔfH(H₂O, l)] − ΔcH(compound). Benzene just ran a = 6, b = 6.' },
    { kind: 'example', title: 'The benzene cycle as an equation chain', steps: [
      'Target: 6 C(graphite) + 3 H₂(g) → C₆H₆(l), ΔH = x.',
      'Measured: C₆H₆(l) + 15/2 O₂(g) → 6 CO₂(g) + 3 H₂O(l), ΔH = −3267.0 kJ/mol.',
      'Measured: 6 C(graphite) + 3 H₂(g) + 15/2 O₂(g) → 6 CO₂(g) + 3 H₂O(l), ΔH = $6 \\\times (-393.5) + 3 \\\times (-285.83) = -3218.49$ kJ/mol.',
      'Flip the benzene combustion (its ΔH becomes +3267.0) and add it to the elements’ combustion: the products and the 15/2 O₂ cancel term by term, leaving the target with $x = -3218.49 + 3267.0 = +48.51$ kJ/mol.',
    ], answer: 'ΔfH(C₆H₆, l) = +48.51 kJ/mol — endothermic formation, extracted from three clean burns and one flip.' },
    { kind: 'para', text: 'Check the chain against the figure and notice how literally it reads: route 1 plus the right edge walked backwards equals the left edge. The loop closed without the left edge ever being run, and the cancellation was term-by-term — species appearing on both sides vanish, which is the visual proof that the endpoints matched and the additivity was legitimate. Every cycle you will ever draw lives or dies on that check: if the cancellation leaves a stray species behind, some equation was flipped or scaled wrongly, and the arithmetic will lie to you with perfect confidence. Cancel first, compute second.' },

    /* -------------------------------------------------------------- */
    /* Section 4 · Combustion Routes                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Combustion Routes' },
    { kind: 'para', text: 'Section 3 built one formation value by hand; this section runs the recipe until it hums. NCERT’s exercise 5.11 supplies the methane register: ΔcH of methane = −890.3 kJ/mol, of graphite = −393.5, of dihydrogen to liquid water = −285.8. Route 1 combusts the elements: C(graphite) + O₂(g) → CO₂(g) carries −393.5, and 2 H₂(g) + O₂(g) → 2 H₂O(l) carries $2 \\\times (-285.8) = -571.6$; the elements’ route totals $-393.5 - 571.6 = -965.1$ kJ/mol. Route 2 climbs through methane: the unknown formation, then the combustion, reversed to +890.3. Hess closes the loop: ΔfH(CH₄) = $-965.1 + 890.3 = -74.8$ kJ/mol — a negative formation, methane sitting just below its element shelf.' },
    { kind: 'para', text: 'The forward check is the step that turns arithmetic into a register entry, and it runs the sum law in the OTHER direction: rebuild the combustion from formation sums and see whether the original calorimeter number comes back. Products first: CO₂ + 2 H₂O(l) carries $-393.5 + (-571.6) = -965.1$. The reactant methane carries −74.8. Subtract: $\\\Delta_r H = -965.1 - (-74.8) = -965.1 + 74.8 = -890.3$ kJ/mol — EXACT, digit for digit, against the tabulated ΔcH. Two independent routes through Hess’s law agreeing to the last decimal is the self-test that separates a register from a wish list; the plate below draws the deal in both directions.' },
    { kind: 'figure', caption: 'The methane formation-sum plate: route A stacks the element combustions (−393.5, −571.6) and the reversed compound combustion (+890.3) to net −74.8 kJ/mol; route B rebuilds the combustion from formation sums, (−965.1) − (−74.8) = −890.3, matching the tabulated value exactly.', svg: methanePlateSvg },
    { kind: 'para', text: 'Read the plate as one object with two faces. The left ledger BUILDS the register: element combustions stacked, the compound’s combustion reversed, the net is a formation value no methane-formation experiment ever produced directly. The right ledger AUDITS it: the finished register entry goes back into the sum law, and the combustion it came from is reassembled exactly. Every formation value this lesson computes will pass through both faces, and the discipline generalises beyond chemistry — a ledger you cannot run backwards is a ledger you cannot trust forwards.' },
    { kind: 'para', text: 'Ethanol runs the same ladder with three waters. ΔcH(C₂H₅OH, l) = −1366.8 kJ/mol — the CRC/NIST register’s value; many texts round it to −1367, and the rounding’s consequences are the next paragraph’s honesty note. The combustion products are 2 CO₂ + 3 H₂O(l). Their formation sums: $2 \\\times (-393.5) = -787.0$ and $3 \\\times (-285.83) = -857.49$, totalling −1644.49 kJ/mol. Reverse the combustion and add: ΔfH(C₂H₅OH, l) = $-1644.49 + 1366.8 = -277.69$ ≈ −277.7 kJ/mol — the table value, built from one calorimeter number and the register’s two workhorses.' },
    { kind: 'para', text: 'Watch what rounding does to the last digit, because the register is honest about its seams. Using the rounded combustion −1367 instead of −1366.8 gives $-1644.49 + 1367.0 = -277.49$, which reports as −277.5 — a 0.2 kJ wobble that lands on a DIFFERENT final digit. Neither result is wrong; each is the honest arithmetic of its own inputs. The register’s rule: carry every digit you were given, round once at the end, and say which data you used. A marker who sees −277.7 from −1366.8 and −277.5 from −1367 is looking at two correct answers, not one right and one wrong — and the reverse check works identically for both.' },
    { kind: 'example', title: 'The ethanol ladder', steps: [
      'Formation sums of the combustion products: $2 \\\times (-393.5) = -787.0$ for the CO₂; $3 \\\times (-285.83) = -857.49$ for the water; total −1644.49 kJ/mol.',
      'Reverse the measured combustion: ΔcH(C₂H₅OH, l) = −1366.8 becomes +1366.8 when the equation flips.',
      'Add the reversed combustion to the products’ sum: ΔfH(C₂H₅OH, l) = $-1644.49 + 1366.8 = -277.69$ kJ/mol.',
      'Forward check: rebuild the combustion from the register — $-1644.49 - (-277.69) = -1366.8$ kJ/mol, the exact input value; the ladder is self-consistent end to end.',
    ], answer: 'ΔfH(C₂H₅OH, l) = −277.69 ≈ −277.7 kJ/mol, and the forward check returns −1366.8 exactly.' },
    { kind: 'para', text: 'Two more combustion numbers anchor the fuel shelf, pinned straight from the NCERT chapter text: glucose burns at ΔcH = −2802.0 kJ/mol, butane at −2658.0 kJ/mol. Per MOLE, a mole of glucose oxidising fully to CO₂ and H₂O(l) releases slightly more enthalpy than a mole of butane — and per mole is the only comparison the register licenses. The per-gram question needs molar masses and is a different calculation with different units; resist dividing until a problem actually asks. What the two numbers do show at a glance: the body’s sugar and the camping stove’s gas live on the same fuel shelf, measured by the same calorimetry, entered in the same register.' },
    { kind: 'table', head: ['Fuel', 'ΔcH (kJ/mol)', 'Route note'], rows: [
      ['methane CH₄(g)', '−890.3', 'the forward-check witness of this section; formation −74.8 rides on it'],
      ['benzene C₆H₆(l)', '−3267.0', 'section 3’s route data; formation +48.51 was extracted from it'],
      ['ethanol C₂H₅OH(l)', '−1366.8', 'the ladder above; formation −277.69 rides on it'],
      ['butane C₄H₁₀(g)', '−2658.0', 'fuel-shelf entry, NCERT chapter text'],
      ['glucose C₆H₁₂O₆(s)', '−2802.0', 'fuel-shelf entry, NCERT chapter text'],
    ] },
    { kind: 'para', text: 'Step back and the division of labour is visible. Combustion owns data collection, because everything burns to the same two shelves — CO₂ and H₂O — and a bomb calorimeter reduces even a messy fuel to one clean number. The formation register owns storage, because its entries compose through the sum law into reaction enthalpies for every reaction anyone will ever ask about. The dependency chain is worth saying out loud, because it disciplines how much you trust each table: formation values are exactly as good as the combustion data they were built from, and every ΔfH in this lesson was a combustion number wearing a different label.' },
    { kind: 'callout', tone: 'exam', title: 'The two recipes and their sign traps', text: 'Two recipes cover every Hess question. GIVEN FORMATIONS: apply the sum law directly, ν-scaled — products minus reactants. GIVEN COMBUSTIONS: sum the elements’ combustions (a·ΔcH of C plus b/2·ΔcH of H₂) and SUBTRACT the compound’s combustion — the subtraction is the reversed combustion, the step examiners watch you drop. Three traps grade half the class down: forgetting to flip the compound’s combustion; forgetting the stoichiometric scaling (two waters for methane, three for ethanol, six for benzene); and reading the H₂O(g) entry where the reaction actually made H₂O(l) — a silent 44 kJ error. Write the target equation first, every time; the coefficients ARE the recipe.' },

    /* -------------------------------------------------------------- */
    /* Section 5 · The Bond-Enthalpy Estimate                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Bond-Enthalpy Estimate' },
    { kind: 'para', text: 'A third register works without any compound at all: the bond enthalpy, the enthalpy change to break ONE MOLE of a named bond in the GAS PHASE, everything gaseous. The pinned table reads H–H 436 kJ/mol, O=O 498, O–H 463. The route it licenses is counting: ΔH ≈ (bonds broken) − (bonds made). Broken bonds take energy IN — positive contributions; made bonds pay energy OUT — negative contributions. No formation data, no combustion data, just a census of who holds which bond before and after the reaction — the covalent-ledger skill list, redeployed as enthalpy bookkeeping.' },
    { kind: 'para', text: 'Run the witness: H₂(g) + ½ O₂(g) → H₂O(g), the formation of steam. Broken: one H–H and half an O=O, $436 + 498/2 = 685$ kJ/mol in. Made: two O–H bonds, $2 \\\times 463 = 926$ kJ/mol out. Subtract: ΔH = $685 - 926 = -241$ kJ/mol. The only data read were bond entries; no formation table, no calorimeter, no cycle diagram — a two-line estimate from the census of bonds.' },
    { kind: 'para', text: 'Now the check, and it is the paragraph’s whole point: the formation register lists ΔfH of H₂O(g) as −241.8 kJ/mol. The estimate missed the table by 0.8 kJ — under one. Water is the estimate’s home ground: a small molecule, two chemically identical O–H bonds, every species gaseous, no solid lattice and no solution in sight. The two registers agree because nothing in the averaging had room to drift. The figure below draws the bridge — 685 minus 926 on the estimate side, the table’s −241.8 on the register side, and the gap between them smaller than the rounding inside either number.' },
    { kind: 'figure', caption: 'The bond-enthalpy bridge for H₂ + ½ O₂ → H₂O(g): bonds broken (685 kJ in) minus bonds made (926 kJ out) estimates −241 kJ/mol, and the formation register’s −241.8 sits within 1 kJ — the averages caught the truth.', svg: bondBridgeSvg },
    { kind: 'para', text: 'The agreement is partly the luck of the molecule, and the honesty law of this section says so plainly: bond enthalpies are AVERAGES. The 463 kJ/mol for O–H is averaged across water, methanol, sugars and every other O–H-bearing molecule the tables have surveyed; the FIRST O–H bond you break in water costs more than the second, and the single tabulated number smooths that spread into one figure. Methanol’s O–H is not water’s; a sugar’s is neither. Averaging is what makes the register usable — one number per bond name — and it is also what caps its precision. The estimate is a compass, not a map: excellent for orientation, wrong by a few kJ whenever the molecule is not average.' },
    { kind: 'table', head: ['Register entry', 'Value (kJ/mol)', 'What it counts'], rows: [
      ['H–H bond enthalpy', '436', 'break one mole of H–H bonds in H₂(g)'],
      ['O=O bond enthalpy', '498', 'break one mole of O=O bonds in O₂(g)'],
      ['O–H bond enthalpy', '463', 'an AVERAGE over many molecules — the honesty seam of this section'],
      ['ΔaH of H₂', '435.0', 'atomisation of H₂ — note the 1 kJ seam against the 436 entry; registers are human tables'],
      ['ΔaH of CH₄', '1665', 'atomise methane: all four C–H bonds of one mole broken to gaseous atoms'],
      ['average C–H from CH₄', '416.25', '1665 ÷ 4 — methane is the rare case where the average is exact'],
    ] },
    { kind: 'para', text: 'Atomisation is the register’s purest entry: ΔaH is the enthalpy to break ALL the bonds of one mole of a substance, delivering gaseous atoms. The pinned values: ΔaH of H₂ = 435.0 — one mole of H–H broken in the gas phase; ΔaH of CH₄ = 1665 — all four C–H bonds of a mole of methane. Divide the atomisation by the number of bonds and the AVERAGE bond enthalpy falls out: $1665/4 = 416.25$, which the tables quote as about 416 kJ/mol for the average C–H. Methane is the rare honest case — its four C–H bonds are chemically equivalent, so the average IS the truth rather than a smoothing over differences. And notice the register’s own seam, reported without embarrassment: the atomisation table carries H–H at 435.0 while the bond table carries 436 — the same bond, one kJ of rounding between two reference tables. Registers are human artefacts; the discipline is knowing which table your exam wants.' },
    { kind: 'para', text: 'So when does the estimate serve, and when must the formation sums answer? The estimate serves at design time: a reaction with no table entries, a gas-phase feasibility check, a homework molecule the register never met — counting bonds gives an honest number in a minute. The formation sums answer whenever the number will be USED: final answers, exam marks, and any cycle whose output feeds another calculation, because the sum law carries exact register values, not smoothed averages. The hierarchy, top to bottom: measured cycles (section 3), formation sums (section 4), bond estimates (here). Use the estimate to navigate; use the register to decide; never hand in the estimate as if it were the measurement.' },
    { kind: 'callout', tone: 'warn', title: 'Averages carry a spread — say “estimate”', text: 'Two failure modes live in bond-enthalpy work, and both are grade-killers. The first: presenting the estimate AS the measured value — write ‘estimate’ beside the number, because mark schemes distinguish the bond route’s −241 from the register’s −241.8 and reward labelling the method. The second, quieter and more expensive: checking the gas-phase estimate against the WRONG table entry — ΔfH of water is −285.83 for the LIQUID and −241.8 for the GAS, and this estimate legitimately computes steam. Compare −241 with −285.83 and you will diagnose a 45 kJ error that is really the 44 kJ vapourisation gap wearing a lab coat. Gas against gas, liquid against liquid; the state column decides.' },

    /* -------------------------------------------------------------- */
    /* Section 6 · Hess in the Exam Register                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Hess in the Exam Register' },
    { kind: 'para', text: 'The exam version of this craft compresses to four steps, and every question in the exercises below runs them. ONE: write the TARGET equation, balanced, with the states your data support — the coefficients are the recipe and the states are the safety rail. TWO: arrange the GIVEN equations beneath it so each species stands on the same side as it does in the target. THREE: flip-and-scale — reverse an equation and its ΔH changes sign; multiply an equation by ν and its ΔH multiplies by ν. FOUR: sum the enthalpies and CHECK the cancellation: every species except the target’s must vanish, and a survivor is a flipped or scaled equation confessing. The check is not decoration; it is how you catch your own error before the marker does.' },
    { kind: 'para', text: 'Ground the two mechanical rules in one counted instance each, straight from the register. FLIP: graphite’s combustion C + O₂ → CO₂ carries −393.5 kJ/mol; run backwards, six moles at a time, 6 CO₂ → 6 C + 6 O₂ carries $6 \\\times (+393.5) = +2361.0$ kJ/mol — decomposing six moles of carbon dioxide costs exactly what forming them released, scaled by the coefficient six. The flip changed the sign, the scale changed the size, and both together are the state-function promise made arithmetic: the round trip cancels to zero, $-393.5$ per mole out and $+2361.0$ for six moles back. Any cycle that violates that cancellation is mis-flipped somewhere, and the numbers will say so.' },
    { kind: 'para', text: 'The section’s worked cycle is the classical CO witness, and its punchline is a value no calorimeter measured directly. The direct burn C(graphite) + O₂(g) → CO₂(g) is pinned at −393.5 kJ/mol. The stepwise route starts with C(graphite) + ½ O₂(g) → CO(g), the formation of carbon monoxide, pinned at −110.5 kJ/mol. What no calorimeter cleanly measures is the second step, CO + ½ O₂ → CO₂: burn carbon in limited oxygen and you collect a MIX of CO and CO₂ with soot, not one clean reaction. Hess measures the step by subtraction instead: $-393.5 - (-110.5) = -283.0$ kJ/mol. The step was never run; the cycle ran it.' },
    { kind: 'para', text: 'Verify the closure, because verification is the craft: $-110.5 + (-283.0) = -393.5$ — the stepwise route lands exactly on the direct route, to the decimal. This subtraction is the classical route by which the oxidation enthalpy of CO entered the tables, and fuel-gas chemistry leaned on it, because its working ingredient was carbon monoxide burned at the point of use. One subtraction, carefully justified, and an unmeasurable step became a table entry — the same move as benzene’s +48.51 and methane’s −74.8, wearing industrial overalls.' },
    { kind: 'example', title: 'The four-step craft on the CO cycle', steps: [
      'Target: CO(g) + ½ O₂(g) → CO₂(g), ΔH = x.',
      'Given: C(graphite) + O₂(g) → CO₂(g), ΔH = −393.5 kJ/mol; and C(graphite) + ½ O₂(g) → CO(g), ΔH = −110.5 kJ/mol.',
      'Flip the formation: CO(g) → C(graphite) + ½ O₂(g), ΔH = +110.5 kJ/mol — the sign changed, nothing else did.',
      'Add it to the direct burn: the C cancels, the O₂ sheds half a mole, and the target stands with $x = 110.5 - 393.5 = -283.0$ kJ/mol; check by the two-route sum, $-110.5 + (-283.0) = -393.5$, exact.',
    ], answer: 'ΔH for CO(g) + ½ O₂(g) → CO₂(g) is −283.0 kJ/mol — measured by subtraction, the cycle not the calorimeter.' },
    { kind: 'callout', tone: 'exam', title: 'The craft, graded', text: 'Markers grade three things, in order: the target equation written with correct states (one glance); the flip signs (the single most common casualty); the ν scaling (the second). A cycle that cancels cleanly with consistent signs earns the method marks even if the final arithmetic slips; a cycle with a survivor species earns nothing after step one, because every later number is compromised. The professional habit is checking the cancellation BEFORE multiplying out any enthalpy — cancellation is cheap to verify and expensive to fake. And when a question says ‘hence’ or ‘show that’, it is inviting exactly this craft: the target sits one subtraction away from the given register.' },
    { kind: 'para', text: 'The lesson compresses to one sentence now, and it is worth writing in your own hand at the top of your notes: enthalpy is route-blind, so equations are interchangeable algebra and the registers are the data. Formation, combustion, bond — three shelves, one machine. When a reaction can be run, the calorimeter speaks; when it cannot, the cycle speaks, and it has been speaking since 1840 with a perfect record. The next lesson turns from how much enthalpy a route carries to which way the enthalpy actually drives — entropy enters, and the arithmetic of direction begins.' },

    /* -------------------------------------------------------------- */
    /* Quiz                                                            */
    /* -------------------------------------------------------------- */
    { kind: 'quiz', items: [
      { q: 'Hess’s law lets you add and subtract chemical equations like numbers. What property of enthalpy makes that legitimate?', options: [
        'Enthalpy is a path function, so its value depends on the route taken between the states',
        'Enthalpy is a state function — it depends only on the initial and final states, so every route between them totals the same ΔH',
        'Hess measured the additivity in 1840 and it has simply never failed in a laboratory since',
        'At constant volume, the enthalpy change equals the heat exchanged, which is always additive',
      ], answer: 1, explain: 'The legitimate ground is route-blindness: U and H are state functions (the ledger lesson’s pin), so between fixed boundaries every route must total identically, and Hess’s 1840 measurements were the empirical confirmation of exactly that. Option 1 states the property; option 0 is its opposite, option 2 is a true historical fact but not the justification, and option 3 misstates the condition — ΔH = qp holds at constant pressure, not constant volume.' },
      { q: 'What is the standard enthalpy of formation of O₂(g), and why?', options: [
        'A large negative number — oxygen is a very stable element',
        'It depends on how much oxygen you take, because the register is extensive',
        'Exactly zero, by the taring convention that sets elements in their standard states as the register’s reference shelf',
        'A positive number, because energy must be supplied to separate oxygen from air',
      ], answer: 2, explain: 'Forming an element from itself is no reaction at all, so ΔfH = 0 by convention for every element in its standard state — and oxygen’s standard state is O₂ gas. Option 3’s stability language is not the reason and scores nothing; option 1 confuses the per-mole register with total amounts; option 4 invents a separation toll that the definition never charges.' },
      { q: 'Given ΔcH(C₆H₆, l) = −3267.0 kJ/mol and the elements’ combustion route totalling −3218.49 kJ/mol, what is ΔfH(C₆H₆, l)?', options: [
        '−6485.49 kJ/mol — the two routes add',
        '−48.51 kJ/mol — the combustion reverses, so the answer must stay negative',
        '+48.51 kJ/mol — the cycle reads x + (−3267.0) = −3218.49, so x = −3218.49 + 3267.0, an endothermic formation',
        '0 kJ/mol — benzene, like carbon, is an element in its standard state',
      ], answer: 2, explain: 'The loop forces route 2 (x − 3267.0) to equal route 1 (−3218.49), so x = −3218.49 + 3267.0 = +48.51 kJ/mol: benzene sits above its element shelf and its formation is endothermic. Option 0 double-counts by adding the routes, option 1 drops the sign that the positive 3267.0 forces, and option 3 forgets that compounds never carry the zero — only elements in standard states do.' },
      { q: 'Using bond enthalpies (H–H 436, O=O 498, O–H 463 kJ/mol), the estimate for H₂(g) + ½ O₂(g) → H₂O(g) is:', options: [
        '+241 kJ/mol — the bonds made outweigh the bonds broken',
        '−1711 kJ/mol — all three bond energies added together',
        '−926 kJ/mol — the cost of making the two O–H bonds',
        '−241 kJ/mol, from 685 broken minus 926 made — within 1 kJ of the table’s −241.8 for the gas',
      ], answer: 3, explain: 'Broken bonds cost 436 + 498/2 = 685 kJ/mol in; made bonds pay 2 × 463 = 926 out; the estimate is 685 − 926 = −241 kJ/mol, and the formation register lists −241.8 for steam — agreement within 1 kJ. Option 0 flips the sign of the whole estimate, option 1 adds energies that should subtract, and option 2 counts only the made side while ignoring the 685 paid in.' },
      { q: 'From ΔcH for C(graphite) + O₂(g) → CO₂(g) of −393.5 kJ/mol and ΔfH for C(graphite) + ½ O₂(g) → CO(g) of −110.5 kJ/mol, the enthalpy of CO(g) + ½ O₂(g) → CO₂(g) is:', options: [
        '−503.5 kJ/mol — the two data values sum',
        '−283.0 kJ/mol — subtract: −393.5 − (−110.5), because the stepwise route must close onto the direct one',
        '+283.0 kJ/mol — the second step must undo the first',
        '−393.5 kJ/mol — each partial step releases the same heat as the direct burn',
      ], answer: 1, explain: 'Hess forces the stepwise total (−110.5 + x) to equal the direct route (−393.5), so x = −393.5 − (−110.5) = −283.0 kJ/mol. Option 0 sums two enthalpies whose equations do not compose into the target, option 2 invents an undoing the target never asks for, and option 3 assigns the whole direct burn to every partial step — the mixing error the state column exists to catch.' },
    ] },

    /* -------------------------------------------------------------- */
    /* Exercises                                                       */
    /* -------------------------------------------------------------- */
    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Using the formation register only (ΔfH: H₂O(l) −285.83 kJ/mol, H₂(g) 0, O₂(g) 0), compute the reaction enthalpy for H₂(g) + ½ O₂(g) → H₂O(l), and state which terms contribute nothing.', solution: [
          'Split by the sum law: $\\\Delta_r H = \\\Delta_f H(H_2O, l) - [\\\Delta_f H(H_2) + \\\frac{1}{2}\\\, \\\Delta_f H(O_2)]$.',
          'Substitute the register entries: the product side carries −285.83 kJ/mol; the reactant shelf carries $0 + 0 = 0$ — hydrogen and oxygen are elements in their standard states, the tared shelf.',
          'Subtract: $\\\Delta_r H = -285.83 - 0 = -285.83$ kJ/mol.',
          'Check the state column: the reaction makes LIQUID water, so the liquid entry is the right one — the steam entry −241.8 would misread the reaction by the 44.01 kJ/mol vapourisation gap.',
        ], answer: 'ΔrH = −285.83 kJ/mol; the element terms contribute zero by convention — the tared shelf.' },
        { q: 'State ΔfH for C(graphite), O₂(g) and H₂(g), and explain in one line each why the zero is a convention rather than a measurement. Then say why diamond does NOT carry the zero.', solution: [
          'Each of the three is an element in its standard state — graphite for carbon, O₂ gas for oxygen, H₂ gas for hydrogen — so each carries ΔfH = 0 by the taring convention.',
          'Why a convention, not a measurement: forming an element from itself is no reaction at all, so there is nothing to measure; the zero is the register’s chosen datum, the height printed on the trailhead sign.',
          'The convention attaches to the STANDARD STATE only: carbon’s standard state is graphite, so diamond does not get the free zero — turning graphite into diamond is a real reaction with a real, positive enthalpy.',
          'Practical upshot: any cycle that quietly substitutes diamond for graphite shifts every reading by the size of that reaction; the state column of the register decides, every time.',
        ], answer: 'C(graphite), O₂(g), H₂(g): all ΔfH = 0 by convention — the tared shelf; diamond is not carbon’s standard state, so its formation register is not zero.' },
      ] },
      { level: 'L3', questions: [
        { q: 'From the combustion register (ΔcH: C₂H₅OH(l) −1366.8 kJ/mol; ΔfH: CO₂(g) −393.5, H₂O(l) −285.83), derive ΔfH of ethanol and close the circle with the forward check.', solution: [
          'Stack the combustion products’ formations: $2 \\\times (-393.5) = -787.0$ for the CO₂ and $3 \\\times (-285.83) = -857.49$ for the water, totalling −1644.49 kJ/mol.',
          'Flip the ethanol combustion: −1366.8 becomes +1366.8 when the equation is reversed — the flip rule changes the sign and nothing else.',
          'Add: ΔfH(C₂H₅OH, l) = $-1644.49 + 1366.8 = -277.69$ kJ/mol, reported as −277.7.',
          'Forward check: run the sum law forward — $-1644.49 - (-277.69) = -1366.8$ kJ/mol, the exact input combustion; the ladder closes and the register entry is trustworthy.',
        ], answer: 'ΔfH(C₂H₅OH, l) = −277.69 ≈ −277.7 kJ/mol; the forward check rebuilds −1366.8 exactly.', figures: [{ caption: 'The ethanol derivation ladder: two CO₂ sum to −787.0, three H₂O(l) to −857.49, the products total −1644.49, and reversing the combustion adds +1366.8 — net −277.69 kJ/mol.', svg: ethanolLadderSvg }] },
        { q: 'A classmate computes ΔfH(CH₄) as −74.8 kJ/mol using water at −285.8, and another carries −285.83 throughout. Reconcile the two answers honestly and state which inputs each used.', solution: [
          'Methane’s cycle: the elements’ route is −393.5 plus twice the water value. With −285.8: $-393.5 + (-571.6) = -965.1$, so ΔfH = $-965.1 + 890.3 = -74.8$ kJ/mol.',
          'With the fuller table value −285.83: $2 \\\times (-285.83) = -571.66$, elements’ route −965.16, so ΔfH = $-965.16 + 890.3 = -74.86$ kJ/mol, reported −74.9.',
          'Both are honest arithmetic on their own inputs; the 0.06 kJ difference is the table’s rounding of water, not a method error — neither student flipped or scaled anything wrongly.',
          'The register’s discipline: carry the digits you were given, round once at the end, and name your inputs — a marker wants YOUR data’s arithmetic, consistently applied, not the table’s decimals recited.',
        ], answer: '−74.8 (water at −285.8) and −74.86, reported −74.9 (water at −285.83): same cycle, different table rounding — both honest, both declared.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Carbon burned in limited oxygen gives a mixture, so the step C(graphite) + ½ O₂(g) → CO(g) is measurable (−110.5 kJ/mol) but the step CO(g) + ½ O₂(g) → CO₂(g) is not directly measurable. Using the direct burn (−393.5 kJ/mol), extract the second step’s enthalpy by the four-step craft, verify the two-route closure, and explain why the subtraction is legitimate.', solution: [
          'Target: CO(g) + ½ O₂(g) → CO₂(g), ΔH = x — the step the soot problem makes unmeasurable.',
          'Arrange the given register: the direct burn C + O₂ → CO₂ at −393.5 kJ/mol, and the formation C + ½ O₂ → CO at −110.5 kJ/mol.',
          'Flip the formation: CO → C + ½ O₂ carries +110.5; add it to the direct burn — the C cancels, the O₂ sheds half a mole, and the target stands with $x = 110.5 - 393.5 = -283.0$ kJ/mol.',
          'Verify the closure: $-110.5 + (-283.0) = -393.5$ — the stepwise route lands exactly on the direct route, to the decimal.',
          'Why legitimate: both routes share identical endpoints (elements plus oxygen on the way in, CO₂ on the way out), enthalpy is a state function, so the difference of two state functions is itself a state function — the subtraction MEASURES the step no calorimeter ever ran.',
        ], answer: 'CO(g) + ½ O₂(g) → CO₂(g) carries −283.0 kJ/mol, extracted by subtraction and verified by the exact closure −110.5 + (−283.0) = −393.5.', figures: [{ caption: 'The CO two-route strip: the direct burn releases −393.5 kJ/mol; the stepwise climb releases −110.5 then −283.0, and the two routes sum to the same total.', svg: coStripSvg }] },
        { q: 'The benzene register reads ΔfH(C₆H₆, l) = +48.51, ΔfH(CO₂, g) = −393.5, ΔfH(H₂O, l) = −285.83 kJ/mol. WITHOUT using the tabulated ΔcH, reconstruct the combustion enthalpy of benzene from the formation sums, confirm it reproduces −3267.0, and state what this reverse run demonstrates about the register.', solution: [
          'Write the combustion: C₆H₆(l) + 15/2 O₂(g) → 6 CO₂(g) + 3 H₂O(l), ΔH = x.',
          'Formation sums of the products: $6 \\\times (-393.5) = -2361.0$ and $3 \\\times (-285.83) = -857.49$, totalling −3218.49 kJ/mol.',
          'The reactant benzene carries +48.51 and the 15/2 O₂ carries 0 — an element on the tared shelf.',
          'Subtract: $x = -3218.49 - (+48.51) = -3267.0$ kJ/mol — the tabulated combustion returns digit for digit.',
          'What the reverse run demonstrates: the register is closed under its own sum law — the formation values rebuild the very combustion they were extracted from, so the cycle works in BOTH directions and the +48.51 entry is consistent with the data that produced it.',
        ], answer: 'ΔcH(C₆H₆, l) reconstructed as −3218.49 − (+48.51) = −3267.0 kJ/mol, exact — the register closes in both directions.' },
      ] },
    ] },
  ],
}
