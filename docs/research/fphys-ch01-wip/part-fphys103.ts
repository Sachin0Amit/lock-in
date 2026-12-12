import type { Lesson } from '../../../src/data/library/types'
// Seat 1.3 · 'Entropy's Direction' · helper family C (fpC / fpC2 / fphysC / pc*)
// — names disjoint from every sibling seat's helpers, per the chapter contract.

const fpC = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fpC2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphysC = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pcTxt = (x: number, y: number, s: string, size = 13, color = fpC.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fpC2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pcLine = (x1: number, y1: number, x2: number, y2: number, color = fpC.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pcBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pcCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pcArrow = (x1: number, y1: number, x2: number, y2: number, color = fpC.ink, w = 1.8): string =>
  pcLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`
const pcDot = (cx: number, cy: number, fill = fpC.orange, r = 4.5): string => pcCircle(cx, cy, r, fill)

/* Figure A geometry: three-phase census strip — three 216-px panels from x=26. */
const paX = (col: number): number => 26 + col * 248
const paCX = (col: number): number => paX(col) + 108
/* Figure A scatters: solid lattice — 5 columns × 6 rows, computed */
const pcLattice = (x0: number, y0: number, dx = 36, dy = 30): string => {
  const out: string[] = []
  for (let r = 0; r < 6; r++) for (let c = 0; c < 5; c++) out.push(pcDot(x0 + c * dx, y0 + r * dy, fpC.teal, 4))
  return out.join('')
}
/* Figure A scatters: liquid crowd (22 particles, absolute coords in panel 2) */
const pcLiquidDots: string = [[50, 106], [88, 100], [124, 110], [160, 102], [196, 106], [66, 132], [104, 138], [140, 128], [178, 134], [52, 160], [92, 164], [128, 156], [166, 162], [202, 158], [68, 190], [106, 192], [142, 184], [180, 192], [84, 216], [120, 210], [156, 218], [188, 212]].map((p) => pcDot(274 + p[0], p[1], fpC.teal, 4)).join('')
/* Figure A scatters: gas sparse nine (absolute coords in panel 3) */
const pcGasDots: string = [[16, 106], [92, 120], [176, 104], [44, 158], [128, 176], [192, 156], [24, 230], [108, 244], [182, 238]].map((p) => pcDot(522 + p[0], p[1], fpC.teal, 4)).join('')

export const lessonFphys103: Lesson = {
  id: 'pchem-entropys-direction',
  number: '1.3',
  title: 'Entropy’s Direction',
  concepts: ['entropy', 'second law', 'spontaneous change', 'microstate census', 'standard molar entropy', 'phase-change entropy', 'reaction entropy change', 'surroundings share', 'third law'],
  objectives: [
    'State the second law in its ledger form — a process runs only when the system-plus-surroundings census widens — and show why the first law alone cannot supply direction',
    'Read S° tables as particle censuses: predict the ordering diamond < graphite, H₂O(l) < H₂O(g), He < Ne, and the gas ladder H₂ < N₂ < O₂ from rigidity, phase, mass and complexity',
    'Compute phase entropies from ΔH/T at the transition temperature (fusion 6030/273 = 22.1, vapourisation 41000/373 = 109.9 J K⁻¹ mol⁻¹) and explain the five-fold census gap between them',
    'Compute reaction entropies ΔS_r = Σν·S(products) − Σν·S(reactants) for methane combustion (−242.8) and ammonia formation (−198.1) and connect each sign to the gas-mole census',
    'Run the universe ledger ΔS_total = ΔS_sys + ΔS_surr on the iron-oxidation witness and the reversible expansion, and preview ΔG = ΔH − TΔS as the ledger’s compressed form',
    'State the third law S(0 K, perfect crystal) = 0 and use it to explain why entropies are absolute while enthalpies are differences',
  ],
  prerequisites: ['pchem-enthalpy-ledger', 'fchem-particulate-nature'],
  sources: ['ncert-class11-chem-thermo', 'atkins-physical-chemistry'],
  blocks: [

    /* -------------------------------------------------------------- */
    /* Section 1 · Why Heat Needs a Hill                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Why Heat Needs a Hill' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-1-3-inkdrop.webp', alt: 'A single drop of dark ink dispersing through a clear glass of water, spreading from a dense blob into a uniform pale haze', caption: 'The direction you can watch: a drop of ink released into water spreads on its own and never gathers itself back — the one-way widening this lesson turns into a law.' },
    { kind: 'para', text: 'Set a hot cup of tea on the bench and no one needs a law to predict the outcome: the tea cools, the room warms by an unmeasurable whisker, and the two settle at one temperature. Lesson 1.1 taught the bookkeeping for every stage of that handover — the first law, $\\\Delta U = q + w$, energy shifted between system and surroundings but never created or destroyed. Now run the film backwards. The room gives up its whisker of energy, the tea draws it home and re-warms itself, and the ledger still balances: every joule accounted for, the round trip nets $\\\Delta U = 0$. The first law has nothing to say against this reverse showing — it balances just as the real one does. Yet you have never seen a cold tea warm itself on a cold bench, and no one ever will. Energy conservation alone, it turns out, cannot tell you which way anything runs.' },
    { kind: 'para', text: 'The rule that carries direction is the second law, and its vocabulary starts with one word: spontaneous. A spontaneous change is one that, once started, runs on its own toward equilibrium with no outside help — the tea cooling, sugar dissolving in stirred tea, iron rusting in damp air. Spontaneous says nothing about speed: rust takes seasons, the tea takes minutes, and both are spontaneous because they run one way and finish there. The honest experimental fact underneath the second law is that every change ever observed runs in one direction and settles; the reverse showings — tea re-warming, sugar un-dissolving, rust un-rusting — are never observed, not once, not slowly, not secretly. Direction is data, as stubborn as any enthalpy you have ever weighed.' },
    { kind: 'para', text: 'Look at the spontaneous set again and one signature repeats. In every case, something that started concentrated ends up spread out. The tea’s energy, crowded into one cup, ends up distributed through the whole room. The sugar, stacked in a cube, ends up dispersed through the solution. The ink, dropped as a dense blob, ends up as an even pale haze. The second law converts that signature into a bookkeeping rule: a change runs in the direction that widens the total census of arrangements — the arrangements available to the system AND its surroundings counted together. A new quantity is needed to keep that count, and the name it carries is entropy.' },
    { kind: 'para', text: 'You can watch the count work in the image above. Shrink yourself to molecule scale inside that glass and watch one collision: one ink particle striking one water molecule bounces off in a way a reversed film would show equally well — nothing one-way anywhere in the collision. The one-way direction lives in the count, not the collision. The dense drop heads one narrow family of arrangements; the spread haze heads an immensely wider family; and random collisions walk the system into the wider family overwhelmingly more often than the reverse. The film never runs backwards because there is no drive to gather the ink back into a drop. When an exam question asks you for the direction of a change, it is asking about this count — nothing more mysterious and nothing less.' },
    { kind: 'para', text: 'Entropy, symbol $S$, is the bookkeeper for the count, and the definition is a division. For heat exchanged reversibly at temperature $T$, the entropy change is $\\\Delta S = q_{rev}/T$ — reversible heat divided by temperature, with units of joules per kelvin, J K⁻¹, and per mole when substances are compared, J K⁻¹ mol⁻¹. The subscript rev is doing honest work: $q_{rev}$ is the heat exchanged on the perfectly balanced road, the road lesson 1.1 walked when it computed 3989 J for one mole of gas expanding reversibly and isothermally from 2 L to 10 L at 298 K. Divide that reversible heat by the temperature and the system’s share opens up: $\\\Delta S_{sys} = 3989/298 = 13.4$ J K⁻¹ for that expansion. The gas ended more spread out than it began, and the number says by how much.' },
    { kind: 'para', text: 'Two properties of $S$ to carry forward. First, entropy is a state function, like $U$ and $H$ from lesson 1.1: its change depends only on the start and finish, never on the road taken — which is exactly why the reversible road, a bookkeeping convenience no real process quite achieves, is allowed to define it. Second, the definition only hands you the SYSTEM’s share. The surroundings collect their own share of the same heat with the opposite sign, and the two shares added together — the universe’s ledger, section 5’s whole subject — are what actually decide direction. The tea cools because spreading its energy through the room widens the surroundings’ census far more than the tea’s own census narrows. Keep both ledgers in view and every paradox in this chapter dissolves.' },
    { kind: 'callout', tone: 'insight', title: 'Direction is a count, not a push', text: 'Keep the hierarchy straight: the first law audits energy, the second law audits arrangement. No force pushes the tea to cool; there is simply an overwhelming majority of arrangements with the energy spread through the room, and a vanishing minority with it gathered back in the cup. Entropy is the instrument that measures the size gap between those majorities, and $\\\Delta S$ is its read-out. When the later sections compute entropies for phase changes and reactions, they are measuring exactly this — the widening or narrowing of the census — never hunting for a hidden push.' },

    /* -------------------------------------------------------------- */
    /* Section 2 · The Census of Disorder                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Census of Disorder' },
    { kind: 'para', text: 'The census needs a unit of account, and the unit is the microstate: one complete specification of the system with every particle placed and every share of energy assigned. Nothing more detailed exists to describe — a microstate is one full frame of the molecular film. What makes the second law quantitative is sheer number. Even a thimbleful of air carries more microstates than any census could ever list, and different starting situations carry different list sizes: the dense ink drop heads one short list, the spread haze heads an immense one. The honest first-pass move in this book is not to count the list — nobody can — but to compare list sizes: which family of arrangements is bigger, and by which dial does the size turn. Every entropy statement you will ever use is a statement about those dial turns.' },
    { kind: 'para', text: 'The first dial is phase, and Figure A draws it with particles you can see. In the solid, every molecule owns a lattice site: it vibrates about one home and never visits another, so the arrangement list is the smallest of the three. In the liquid, molecules still touch but they slide — neighbours change from moment to moment, sites are exchanged, and the list widens. In the gas, the box itself is the home: molecules roam the whole container, and the list widens again by an enormous margin. The particle count never changed across the three panels — only the room the particles own. Solid < liquid < gas is the census reading of the phases, and it is the most-used prediction in this lesson.' },
    { kind: 'figure', caption: 'The particle census across the three phases: the same molecules drawn in a rigid lattice (solid), a sliding crowd (liquid) and a near-empty box (gas). The count of particles never changes; what changes is the number of distinct arrangements the particles can occupy.', svg: fphysC(760, 430, 'Three-phase census strip: a solid panel with a tight five by six particle lattice, a liquid panel with twenty-two particles loosely scattered, a gas panel with nine particles spread across the whole box', [
        pcTxt(380, 30, 'the particle census: same molecules, three homes', 14, fpC.tealInk),
        pcTxt(380, 50, 'the particle COUNT never changes — what changes is the room the particles own', 12, fpC.mid),
        pcBox(paX(0), 70, 216, 270, fpC.paper, fpC.sep, 10),
        pcTxt(paCX(0), 90, 'solid — the lattice', 13, fpC.ink, 'middle', '700'),
        pcLattice(52, 106),
        pcTxt(paCX(0), 318, 'fewest homes · S° lowest', 12, fpC.mid),
        pcBox(paX(1), 70, 216, 270, fpC.paper, fpC.sep, 10),
        pcTxt(paCX(1), 90, 'liquid — the crowd', 13, fpC.ink, 'middle', '700'),
        pcLiquidDots,
        pcTxt(paCX(1), 318, 'sliding crowd · census grows', 12, fpC.mid),
        pcBox(paX(2), 70, 216, 270, fpC.paper, fpC.sep, 10),
        pcTxt(paCX(2), 90, 'gas — the open box', 13, fpC.ink, 'middle', '700'),
        pcGasDots,
        pcTxt(paCX(2), 318, 'whole box home · S° highest', 12, fpC.mid),
        pcArrow(244, 205, 270, 205),
        pcArrow(492, 205, 518, 205),
        pcTxt(380, 368, 'melting widens the census a little; vaporising widens it a lot', 13, fpC.ink),
        pcTxt(380, 392, 'entropy counts the ways the molecules can sit — the census of homes', 12, fpC.mid),
      ]) },
    { kind: 'para', text: 'Tables make the reading numerical. The standard molar entropy S° of a substance is the census per mole in its standard state — pure, at 1 bar, usually tabulated at 298 K — with units J K⁻¹ mol⁻¹. Two things about the tables deserve emphasis before any value is read. First, they are ABSOLUTE numbers, not differences: unlike enthalpies, which can only be measured as changes, entropies have a true zero to measure from, and section 6 explains it — the perfect crystal at absolute zero. Second, the tabulated census already includes everything the substance can do at 298 K: its translations, its rotations, its vibrations, its phase. When you read S° = 188.8 for steam and 69.9 for liquid water, you are reading two complete census accounts, and their difference is the widening from liquid to gas.' },
    { kind: 'para', text: 'Read the pinned ladder one rung at a time and the dials become usable. Diamond sits at S° = 2.4 J K⁻¹ mol⁻¹ — among the smallest standard entropies on any table — and its rung-mate graphite, the very same element, sits higher at 5.7. Both are solids; both are carbon; the difference is RIGIDITY. Diamond locks every atom into a stiff tetrahedral cage with nowhere to go but a tight vibration, so its arrangement list is minimal. Graphite stacks flat sheets that slide over one another and flex more freely, so more arrangements exist even at the same temperature. The rigid crystal takes the lower census — a lesson worth marking, because it repeats across every solid table you will ever read.' },
    { kind: 'para', text: 'The phase dial next, at full strength. Liquid water carries 69.9 J K⁻¹ mol⁻¹; steam carries 188.8 — a census nearly three times wider, same molecules, same temperature, purely because the gas owns the whole container. Then the mass dial, isolated in the noble gases: helium 126.2, neon 146.3. Same phase, same single-atom shape, same census rules — and the heavier atom carries the wider census, because heavier particles pack their allowed energies more closely together and offer more ways to hold the same total energy. Phase first, then mass: two dials, one reading order, and the table starts predicting itself.' },
    { kind: 'para', text: 'The gas ladder finishes the dials. H₂ sits at 130.7, N₂ at 191.6, O₂ at 205.0 — mass and complexity rising together up the rungs, heavier and more-atomed molecules carrying wider censuses. Complexity is its own dial: CO₂ at 213.7 tops the diatomic register not by mass alone but by architecture — three atoms offer more ways to store and shuffle energy than two. NH₃ at 192.8 and CH₄ at 186.3 sit between their lighter and heavier neighbours exactly as their atom counts suggest. The condensed register closes the table: Cl₂ at 223.1, NaCl at 72.1, Na at 51.2, CaO at 39.8, CaCO₃ at 92.9, liquid ethanol at 160.7 — stiff ionic lattices low, mobile molecular liquids higher. Two dials and the phase override: that is the whole reading skill, and the exercise set drills it.' },
    { kind: 'table', head: ['Substance', 'Phase at 298 K', 'S° (J K⁻¹ mol⁻¹)', 'The census reading'], rows: [
      ['diamond', 'solid', '2.4', 'the most rigid crystal tabulated — fewest arrangements'],
      ['graphite', 'solid', '5.7', 'same atoms as diamond; sliding sheets widen the census'],
      ['Na', 'solid', '51.2', 'metal lattice — soft vibrations, still a solid census'],
      ['CaO', 'solid', '39.8', 'stiff ionic lattice, compact formula unit — very low'],
      ['NaCl', 'solid', '72.1', 'ionic lattice sitting between CaO and CaCO₃'],
      ['CaCO₃', 'solid', '92.9', 'many atoms per formula unit — the widest solid census here'],
      ['H₂O(l)', 'liquid', '69.9', 'sliding crowd of small molecules'],
      ['C₂H₅OH(l)', 'liquid', '160.7', 'bigger molecule, more ways to hold energy'],
      ['He', 'gas', '126.2', 'lightest atom — the mass dial at its minimum'],
      ['Ne', 'gas', '146.3', 'same shape as He, heavier — wider census'],
      ['H₂', 'gas', '130.7', 'lightest molecule'],
      ['O₂', 'gas', '205.0', 'heavier diatomic — wider census than H₂'],
      ['CO₂', 'gas', '213.7', 'three atoms — the complexity dial on top of mass'],
      ['Cl₂', 'gas', '223.1', 'heaviest in this register — widest census of the table'],
    ] },
    { kind: 'callout', tone: 'historical', title: 'Boltzmann counts the census', text: 'The census reading has an exact ancestor: Ludwig Boltzmann’s formula $S = k \\\log W$, engraved on his tombstone in Vienna. Here $W$ is the number of microstates — the census itself — and $k$ is Boltzmann’s constant, the per-particle bridge between energy and temperature. The logarithm is the quiet genius of the formula: it makes the count behave like an energy ledger, adding when two systems are combined, so entropies can be tabulated per substance and summed over reactions. This book works at first-pass census level and never needs to count $W$ directly; but every S° value you read above is, at bottom, that logarithm evaluated by calorimetry, one careful heating measurement at a time.' },
    { kind: 'callout', tone: 'warn', title: 'Retire the messy-desk metaphor', text: '“Entropy is disorder — like a messy desk” is the most durable bad metaphor in science, and it fails precisely where it matters. A messy desk is not a particle census; it is one macroscopic arrangement among a handful, not a count of molecular arrangements. The metaphor also reverses under pressure: a crystal’s “neat” order is low in census because RIGIDITY narrows the list, not because tidiness is a virtue; and a gas spread evenly through a room — which looks maximally untidy to nobody — is the widest census there is. Replace the word disorder, wherever you are tempted by it, with the census spread: where can the particles and their energy be, and how many answers are there? That question, not the desk, is what every S° value in this lesson reports.' },

    /* -------------------------------------------------------------- */
    /* Section 3 · Phase Entropies                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Phase Entropies' },
    { kind: 'para', text: 'Phase changes give the cleanest window into the definition, because at the change-over temperature the two phases sit in equilibrium and the heat exchange is reversible by construction. Melt ice at exactly 273 K: add heat and some ice becomes water; remove heat and some water freezes — the system balanced on a knife edge, the definition’s $q_{rev}$ honest at last. With the temperature pinned at the transition, every joule that arrives goes straight into widening the census — none of it speeds the molecules along, because the temperature does not move. The entropy change of a transition is therefore one division: $\\\Delta S = \\\Delta H_{trans}/T_{trans}$, the latent heat already tabulated in lesson 1.1’s register, paid out per kelvin of transition temperature.' },
    { kind: 'para', text: 'Run the division for melting. Ice melts at 273 K (0 °C) with a fusion enthalpy of 6030 J per mole, so $\\\Delta S_{fus} = 6030/273 = 22.1$ J K⁻¹ mol⁻¹. The number is modest, and Figure B’s short bar draws it honestly: melting unlocks the lattice into a sliding crowd, but the molecules stay shoulder to shoulder — one home site traded for a crowded neighbourhood. The census widens, but only by the distance between rigid and touching. It is the smallest entropy bill a phase change ever presents, which is why ice can melt in your hand without drama.' },
    { kind: 'figure', caption: 'The two transition entropies of water drawn to scale on one axis: melting bills 22.1 J K⁻¹ mol⁻¹ while vaporising bills 109.9 — a census jump of nearly five times, because steam opens the whole room while melting only unlocks the lattice.', svg: fphysC(760, 380, 'Two-bar entropy chart to scale: the fusion bar reaches 22.1 J K per mole while the vapourisation bar reaches 109.9, with the fusion height marked as a dashed line on the taller bar', [
        pcTxt(380, 30, 'two transition entropies, drawn to scale', 14, fpC.tealInk),
        pcTxt(380, 44, 'ΔS = ΔH ÷ T at the change-over temperature — one census bill per phase change', 12, fpC.mid),
        pcLine(100, 310, 680, 310, fpC.ink, 2),
        pcTxt(100, 330, '0', 12, fpC.mid),
        pcBox(180, 258, 130, 52, fpC.faint, fpC.teal, 6),
        pcTxt(245, 245, '22.1', 16, fpC.ink, 'middle', '700'),
        pcTxt(245, 332, 'fusion · ice → water', 13, fpC.ink),
        pcTxt(245, 350, '273 K · 6030 ÷ 273', 12, fpC.mid),
        pcBox(450, 50, 130, 260, fpC.panel2, fpC.orange, 6),
        pcTxt(515, 78, '109.9', 16, fpC.ink, 'middle', '700'),
        pcTxt(515, 332, 'vapourisation · water → steam', 13, fpC.ink),
        pcTxt(515, 350, '373 K · 41000 ÷ 373', 12, fpC.mid),
        pcLine(310, 258, 450, 258, fpC.mid, 1.5, '4 4'),
        pcTxt(595, 262, 'fusion height, marked', 12, fpC.mid, 'start'),
        pcTxt(380, 372, 'nearly five times the entropy bill: steam owns the whole room; liquid water owns only its box', 12.5, fpC.ink),
      ]) },
    { kind: 'para', text: 'Boiling runs the same division and lands far higher. Water vaporises at 373 K (100 °C) with a vapourisation enthalpy of 41000 J per mole: $\\\Delta S_{vap} = 41000/373 = 109.9$ J K⁻¹ mol⁻¹. The census story explains the gap without any new physics. Vaporising does not unlock a lattice into a crowd — it empties the crowd into the open box, the widest jump Figure A drew, nearly five times the fusion bill even though the transition temperature is higher and dividing by a larger number shrinks the result. Steam’s molecules own the whole container; the arrangement list explodes; the entropy bill follows. Figure B’s two bars, drawn to one scale, are the whole argument in one glance: the steam bar towers over the ice bar because a gas owns a room a liquid never sees.' },
    { kind: 'para', text: 'The S° table offers a second route to a vapourisation entropy, and comparing the two routes is an honesty exercise worth doing once. At 298 K the tables carry S°(H₂O, g) = 188.8 and S°(H₂O, l) = 69.9, so the census gap between liquid water at 298 K and steam at 298 K is $188.8 - 69.9 = 118.9$ J K⁻¹ mol⁻¹. That is NOT a rival to the 109.9 above — the two numbers answer two different questions. The 109.9 is the bill for the actual boiling transition at 373 K: latent heat divided by boiling temperature. The 118.9 is the census difference between the two tabulated 298 K states, which bundles the vaporisation itself with the wider steam census carried down to 298 K. Both numbers are pinned; neither substitutes for the other; exam questions routinely test whether you know which question each one answers.' },
    { kind: 'para', text: 'Notice what the denominator did. The vapourisation enthalpy is nearly seven times the fusion enthalpy — $41000/6030 = 6.8$ — yet the entropy ratio is only 4.98, because boiling happens at a higher temperature and each joule counts for less. That denominator is the honest voice of the definition: the same heat buys less census widening in a hot system than in a cold one. Hold that thought for section 5, where it becomes the engine of direction itself — energy leaving a hot system widens the surroundings’ census by more than it narrows the system’s, and the total keeps widening until the temperatures meet.' },
    { kind: 'para', text: 'One unit note before the example, because exams probe it. The fusion and vapourisation bills above are PER MOLE — J K⁻¹ mol⁻¹ — and the per-mole matters the way it did for enthalpy in lesson 1.1: ΔS is extensive, scaling with the amount that melts or boils. Melt two moles of ice and the universe’s census widens by $2 \\\times 22.1 = 44.2$ J K⁻¹; the kelvin in the denominator is the intensive part, the same widening counting for less at high temperature. Every transition-entropy number you write should carry all three tickets: joules, kelvin, and the mole it was priced for.' },
    { kind: 'example', title: 'One transition, one division', steps: [
      'Write the rule: at a phase transition the temperature is pinned, so $\\\Delta S = \\\Delta H_{trans}/T_{trans}$ — latent heat divided by the transition temperature in kelvin.',
      'Fusion: $\\\Delta H_{fus} = 6030$ J mol⁻¹ at $T = 273$ K, so $\\\Delta S_{fus} = 6030/273 = 22.1$ J K⁻¹ mol⁻¹.',
      'Vapourisation: $\\\Delta H_{vap} = 41000$ J mol⁻¹ at $T = 373$ K, so $\\\Delta S_{vap} = 41000/373 = 109.9$ J K⁻¹ mol⁻¹.',
      'Read the ratio: $109.9/22.1 = 4.98$ — vaporising widens the census nearly five times as far as melting, because steam owns the whole box.',
      'Check the direction: both bills are positive — every arrow solid → liquid → gas widens the census, and the reverse transitions carry the same numbers negative.',
    ], answer: 'ΔS_fus = 22.1 J K⁻¹ mol⁻¹; ΔS_vap = 109.9 J K⁻¹ mol⁻¹; ratio 4.98 — one division each, direction read off the phase arrow.' },
    { kind: 'callout', tone: 'exam', title: 'Transition entropy is division with dressed-up data', text: 'Examiners dress the division in costumes — a latent heat quoted in kilojoules, a temperature quoted in Celsius, a mass quoted instead of a mole — but the machine never changes. Convert kilojoules to joules, Celsius to kelvin, mass to moles; then divide heat by temperature. The classic trap is the kelvin conversion: dividing by 0 °C is meaningless, and dividing by 273 is what 0 °C actually means. The second trap is sign drift: melting is +22.1 and freezing is −22.1, always, because the sign reads the direction of the arrow. Quote the units J K⁻¹ mol⁻¹ in the final line and the mark is yours.' },

    /* -------------------------------------------------------------- */
    /* Section 4 · Reaction Entropies                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Reaction Entropies' },
    { kind: 'para', text: 'Reactions carry the census arithmetic from substances to equations, and the bookkeeping rule is the one lesson 1.2 taught for enthalpies, transplanted whole: $\\\Delta S_r = \\\Sigma \\\nu S(products) - \\\Sigma \\\nu S(reactants)$ — every product’s standard entropy multiplied by its stoichiometric coefficient, every reactant’s likewise, products minus reactants. The coefficients matter because each S° is per mole: one mole of O₂ carries 205.0 J K⁻¹ mol⁻¹, so two moles carry 410.0. The result comes out in J K⁻¹ mol⁻¹ for the equation AS WRITTEN — scale the equation and you scale the entropy change, exactly as you scaled enthalpies through the Hess cycles. One new honesty point: the values inside the sum are absolute (section 6), so unlike formation enthalpies there is no element shelf to build; you simply add and subtract.' },
    { kind: 'para', text: 'Before computing anything, make the first guess, because the guess is right remarkably often. The gas register sits tens of units above the condensed register — O₂ at 205.0 against H₂O(l) at 69.9 and graphite at 5.7 — so a reaction’s census is usually decided by one question: how many moles of GAS does each side carry? Fewer gas moles on the product side means a collapsed census and a negative ΔS; more gas moles means a widened census and a positive ΔS. Gas moles are the first dial of reaction direction — the phase dial of section 2 in its most consequential costume.' },
    { kind: 'para', text: 'Run the machine on the biggest everyday reaction on the books. Methane burns as CH₄ + 2 O₂ → CO₂ + 2 H₂O(l), and Figure C counts both sides card by card. Reactants: one mole of methane at 186.3 plus two moles of oxygen at 205.0 each — $186.3 + 2 \\\times 205.0 = 596.3$ J K⁻¹ mol⁻¹ of census going in. Products: one mole of CO₂ gas at 213.7 plus two moles of LIQUID water at 69.9 each — $213.7 + 2 \\\times 69.9 = 353.5$ coming out. The subtraction closes the ledger: $\\\Delta S_r = 353.5 - 596.3 = -242.8$ J K⁻¹ mol⁻¹. Three gas molecules walk in; one gas molecule and two parcels of liquid walk out. The census collapses, and the read-out on Figure C’s light disc is that collapse measured: −242.8, pinned.' },
    { kind: 'figure', caption: 'The methane combustion census: one methane and two oxygen molecules (three gas molecules, S° summing to 596.3) become one carbon dioxide gas molecule plus two liquid waters (353.5). The read-out on the light disc is the pinned collapse: −242.8 J K⁻¹ mol⁻¹.', svg: fphysC(760, 400, 'Reaction census strip for methane combustion: three reactant gas cards worth 596.3 J K per mole become two product cards worth 353.5, with a light disc carrying the read-out minus 242.8', [
        pcTxt(380, 30, 'the methane combustion census: 3 gas molecules in → 1 gas out + liquid', 14, fpC.tealInk),
        pcTxt(380, 50, 'CH₄ + 2 O₂ → CO₂ + 2 H₂O(l) — count each side, subtract, keep the sign', 12, fpC.mid),
        pcBox(46, 84, 128, 100, fpC.paper, fpC.sep, 8),
        pcTxt(110, 118, 'CH₄', 15, fpC.ink, 'middle', '700'),
        pcTxt(110, 142, 'gas · S° 186.3', 12, fpC.ink),
        pcTxt(110, 166, '1 molecule', 12, fpC.mid),
        pcTxt(186, 132, '+', 16, fpC.ink, 'middle', '700'),
        pcBox(198, 84, 128, 100, fpC.paper, fpC.sep, 8),
        pcTxt(262, 118, '2 O₂', 15, fpC.ink, 'middle', '700'),
        pcTxt(262, 142, 'gas · S° 205.0 each', 12, fpC.ink),
        pcTxt(262, 166, '2 × 205.0 = 410.0', 12, fpC.mid),
        pcArrow(338, 132, 378, 132),
        pcBox(388, 84, 128, 100, fpC.paper, fpC.sep, 8),
        pcTxt(452, 118, 'CO₂', 15, fpC.ink, 'middle', '700'),
        pcTxt(452, 142, 'gas · S° 213.7', 12, fpC.ink),
        pcTxt(452, 166, '1 molecule', 12, fpC.mid),
        pcTxt(528, 132, '+', 16, fpC.ink, 'middle', '700'),
        pcBox(540, 84, 128, 100, fpC.panel2, fpC.orange, 8),
        pcTxt(604, 118, '2 H₂O(l)', 15, fpC.ink, 'middle', '700'),
        pcTxt(604, 142, 'liquid · S° 69.9 each', 12, fpC.ink),
        pcTxt(604, 166, '2 × 69.9 = 139.8', 12, fpC.mid),
        pcCircle(380, 260, 42, fpC.panel, fpC.amber, 2),
        pcTxt(380, 266, '−242.8', 17, fpC.ink, 'middle', '700'),
        pcTxt(380, 318, 'J K⁻¹ mol⁻¹ for the equation as written', 12, fpC.mid),
        pcTxt(380, 348, '(213.7 + 139.8) − (186.3 + 410.0) = 353.5 − 596.3 = −242.8', 13, fpC.ink),
        pcTxt(380, 376, 'three gas molecules in, one gas molecule out plus liquid: the census collapses, ΔS is negative', 12.5, fpC.ink),
      ]) },
    { kind: 'para', text: 'Ammonia formation runs the same arithmetic on a subtler cast: N₂ + 3 H₂ → 2 NH₃, every species a gas, no phase change anywhere to blame. Reactants: $191.6 + 3 \\\times 130.7 = 583.7$; products: $2 \\\times 192.8 = 385.6$; the difference is $\\\Delta S_r = 385.6 - 583.7 = -198.1$ J K⁻¹ mol⁻¹. Four gas molecules enter, two leave — and the mole collapse swamps everything else. Notice the honest subtlety: two ammonia molecules are bigger and more complex than the four small ones they replace, and the complexity dial alone would have guessed the census wider. It is not. Four homes collapsing into two is the bigger fact, and −198.1 is its size. The exercise set rebuilds this ledger step by step with its census drawn.' },
    { kind: 'para', text: 'The guess earns its keep by being checkable — and by having edges you can name. When the gas-mole count TIES, the first dial goes silent and the smaller dials take over: equal gas moles with heavier or more-atomed products usually push ΔS positive, a revision the mass and complexity registers of section 2 price. When the count moves against a phase change, the phase override dominates — H₂ + ½O₂ → H₂O(l) sheds one and a half gas moles into a liquid and lands at $69.9 - (130.7 + 205.0/2) = -163.3$ J K⁻¹ mol⁻¹, negative on sight. And when a solid simply exhales a gas — CaCO₃ → CaO + CO₂ — the guess and the table agree at $39.8 + 213.7 - 92.9 = +160.6$: zero gas moles become one, and the census widens. Guess, then compute; never trust the guess past the subtraction.' },
    { kind: 'para', text: 'The equation-as-written rule has two consequences worth naming, because exams test both. Scale the equation and you scale the census: write the methane combustion with integer-free halves — ½ CH₄ + O₂ → ½ CO₂ + H₂O(l) — and every term in the ledger halves, landing at $-242.8/2 = -121.4$ J K⁻¹ mol⁻¹. Same reaction, different scaling, and the convention of the moment decides which number is the correct one to quote. Reverse the equation and the sign flips, for the same reason every Hess cycle in lesson 1.2 flipped: the reverse of a census collapse is a census widening, so CO₂(g) + 2 H₂O(l) → CH₄(g) + 2 O₂(g) carries $+242.8$ J K⁻¹ mol⁻¹. Signs belong to directions, never to substances — there is no such thing as methane having a negative entropy, only differences carrying the arrow’s sign. The table gives the census sizes; the equation gives the arrow; the subtraction gives the sign.' },
    { kind: 'callout', tone: 'exam', title: 'Predict the sign in three lines', text: 'Sign-prediction items are free marks if you run the drill: one, count gas moles on each side of the equation. Two, apply the phase override — any liquid or solid forming from gas pushes negative; any gas exhaling from a condensed phase pushes positive. Three, only when gas moles tie, weigh mass and complexity. Run the three lines on this lesson’s witnesses: vaporising water, one gas mole more, positive (+118.9 by the S-route). Ammonia formation, four gas moles to two, negative (−198.1). Limestone decomposition, zero gas moles to one, positive (+160.6). Sodium burning in chlorine, one gas mole to none with a lattice forming, negative. Every one of these is a subtraction you can now check.' },

    /* -------------------------------------------------------------- */
    /* Section 5 · The Universe's Ledger                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Universe’s Ledger' },
    { kind: 'para', text: 'Everything so far audited the system alone, and the audit is incomplete — that is the second law’s sharpest edge. The surroundings are the rest of the universe; for the everyday reactions of this book they are a heat bath held at temperature T. When the system’s enthalpy changes by $\\\Delta H_{sys}$ at constant temperature, the bath absorbs the opposite heat, and its census change is one division again: $\\\Delta S_{surr} = -\\\Delta H_{sys}/T$. Exothermic systems (ΔH negative) dump heat into the bath and widen its census; endothermic systems suck heat out and narrow it. The surroundings’ ledger needs no molecular detail at all — just the enthalpy you already know, divided by the temperature, with a sign flip.' },
    { kind: 'para', text: 'Add the two ledgers and the second law takes its bookkeeping form: $\\\Delta S_{total} = \\\Delta S_{sys} + \\\Delta S_{surr}$, and a change runs spontaneously only when the total is positive. Reversible exchanges — the balanced knife-edge roads of section 3 — sit exactly at zero: whatever census the system gains, the surroundings lose, to the last decimal. No process anywhere leaves the total negative; a proposal that does is impossible, not merely difficult. This one inequality is the whole content of direction: the tea cools because the total widens, the reverse showing would narrow it, and nothing in the universe negotiates with that count.' },
    { kind: 'para', text: 'Now the witness that makes the ledger unforgettable. Iron rusts on a grand scale in the register NCERT problem 5.11 carries: the oxidation written as 4 Fe + 3 O₂ → 2 Fe₂O₃ with $\\\Delta_r H° = -1648$ kJ per equation and $\\\Delta S_{sys} = -549.4$ J K⁻¹ at 298 K. The system’s census collapses enormously — three gas moles of oxygen vanish into a solid oxide — and a census-only verdict would call rusting impossible. The surroundings disagree loudly: $\\\Delta S_{surr} = -(-1648000)/298 = +5530$ J K⁻¹, the bath’s census widening under 1648 kJ of released heat. The universe’s total is $+5530 - 549.4 = +4981$ J K⁻¹ — overwhelmingly positive, so the rusting runs. Lesson 1.4 will compress this exact accounting into one subtraction: $T \\\Delta S_{sys} = -163.7$ kJ, so $\\\Delta G = \\\Delta H - T \\\Delta S = -1648 + 163.7 = -1484.3$ kJ per equation — the same verdict at one glance.' },
    { kind: 'para', text: 'The reversible expansion from section 1 closes the loop from the other side. The system gained $+13.4$ J K⁻¹ (3989 divided by 298); the bath that supplied the heat lost exactly the same: $\\\Delta S_{surr} = -13.4$ J K⁻¹. The total is zero, to the last decimal — the signature of the reversible road. No real process sits on that knife edge; every actual expansion, reaction and rusting runs with the total strictly positive, and the further from zero, the more relentlessly one-way. Reversibility is not a kind of process you will meet in the lab; it is the boundary line the second law draws between possible and impossible, and every entropy number in this lesson is measured against it.' },
    { kind: 'para', text: 'The ledger also explains the temperature stories of section 3 with no new machinery. Ice melting above 0 °C is endothermic — the bath pays — yet spontaneous, because the system’s census gain (+22.1 per mole) outgrows the bath’s narrowing loss ($-6030/T$) once T is high enough that the division shrinks it. Below 0 °C the bath is colder, the loss per kelvin grows, and the narrowing wins: freezing runs. Same numbers, two temperatures, two directions — the denominator doing the deciding. The worked example below runs the ledger twice; the exercise set returns to the same ledger for the reversible expansion’s zero.' },
    { kind: 'para', text: 'Why can the surroundings’ share be computed from enthalpy alone, with no molecular detail? Because the bath is enormous: it absorbs or releases the system’s heat with almost no temperature change, so its census change is the same division that defined entropy — reversible heat over temperature — with the heat actually exchanged standing in for $q_{rev}$. At the contact surface the exchange is effectively reversible, the bath’s temperature barely moving, which is what licenses $\\\Delta S_{surr} = -\\\Delta H_{sys}/T$ as an honest number rather than an estimate. One honest limit: the universe itself has no bath around it and no vantage point outside, so “the entropy of the universe increases” is a verdict about every ledger you can actually write — system plus surroundings — not one more number you can compute.' },
    { kind: 'callout', tone: 'warn', title: 'ΔS_sys alone is never the verdict', text: 'The classic exam disaster: compute a negative ΔS for a reaction and declare it impossible. Iron oxidation is the standing counterexample — ΔS_sys = −549.4 J K⁻¹ and the rusting runs anyway, because the surroundings gained +5530. The system’s entropy is one column of a two-column ledger; spontaneity lives in the SUM. Whenever a question hands you an entropy change with no enthalpy, you are looking at an incomplete audit — say so, and reach for the surroundings’ share before saying anything about direction.' },
    { kind: 'example', title: 'The ice knife edge, worked twice', steps: [
      'Write the two shares: melting is endothermic, $\\\Delta H_{fus} = 6030$ J mol⁻¹, so the system gains $\\\Delta S_{sys} = +6030/273 = +22.1$ J K⁻¹ mol⁻¹ and the bath pays $\\\Delta S_{surr} = -6030/T$.',
      'Above the melting point, T = 298 K: the bath loses $6030/298 = 20.2$ J K⁻¹ mol⁻¹. Total: $+22.1 - 20.2 = +1.9$ J K⁻¹ mol⁻¹ — positive, so ice melts.',
      'Below the melting point, T = 263 K: the bath loses $6030/263 = 22.9$ J K⁻¹ mol⁻¹. Total: $+22.1 - 22.9 = -0.8$ J K⁻¹ mol⁻¹ — negative, so melting is impossible and freezing runs.',
      'Check the boundary: at exactly 273 K the two shares cancel, the total sits at zero, and ice and water coexist — the reversible knife edge in your freezer.',
      'Honesty note: carrying the 273 K transition value across a few degrees is the first-pass approximation — the heat-capacity correction is smaller than the verdict, and later chapters own it. The mechanism is the point: one division, $\\\Delta S_{surr} = -\\\Delta H/T$, turns one latent heat into a verdict that flips with temperature.',
    ], answer: 'Above 273 K the total is +1.9 J K⁻¹ mol⁻¹ and ice melts; below it the total is −0.8 and water freezes; at 273 K the total is zero and the phases coexist.' },

    /* -------------------------------------------------------------- */
    /* Section 6 · The Third Law and the Zero                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Third Law and the Zero' },
    { kind: 'para', text: 'The last law of the lesson sets the floor everything stands on. Cool a perfect crystal toward absolute zero and its arrangements drain away one by one — vibrations still, positions locked — until at 0 K exactly one arrangement remains: every particle in its place, every energy share at its minimum. A census with a single member sits at the logarithm’s floor, and the third law states it outright: the entropy of a perfect crystal at absolute zero is zero. $S(0) = 0$. A crystal with one microstate has no census to widen, and the whole direction bookkeeping of this lesson rests on that floor.' },
    { kind: 'para', text: 'The zero is what makes the S° tables ABSOLUTE — the property that separates them from every enthalpy table you have met. Enthalpies can only be measured as differences; lesson 1.2 needed an element shelf of formation values because there is no known zero of enthalpy to stand on. Entropy has its zero, so each substance’s census can be measured from the floor up: warm the crystal in measured steps, add up $q/T$ slice by slice, through every phase change with its $\\\Delta H/T$, up to 298 K. The tabulated S° is that accumulation. When the table says graphite carries 5.7 and diamond 2.4, those are absolute census sizes measured from the same floor — which is exactly why you may add and subtract them across reactions with no shelf-building.' },
    { kind: 'para', text: 'The floor also polices the readings. No tabulated value can come out negative, because no substance can carry fewer arrangements than the one the perfect crystal owns; and every value in section 2’s table is bigger than zero because every real substance at 298 K sits above the floor. The dials of section 2 — rigidity, phase, mass, complexity — all measure the climb away from that single floor state, which is why the values behave so consistently once you know what they are counting. Even diamond, the most rigid crystal tabulated, is a measurable step above the floor at 2.4 J K⁻¹ mol⁻¹; nothing is ever all the way back down.' },
    { kind: 'callout', tone: 'definition', title: 'The third law, in one line', text: 'S(0 K, perfect crystal) = 0 — a perfect crystal at absolute zero owns exactly one arrangement, so its census is empty and its entropy is zero. Everything the S° tables report is measured upward from this floor, which is why standard entropies are absolute where standard enthalpies are only differences. One line of law buys the whole table’s additivity.' },
    { kind: 'para', text: 'Honesty note, because the floor has a known soft edge: a few real crystals freeze their disorder in place and arrive at 0 K still carrying a census — carbon monoxide is the classic witness, its C and O ends so nearly identical that the molecules orient randomly as they solidify and never quite settle. Such leftover width is called residual entropy, and it does not break the third law: the law speaks of a PERFECT crystal, and a crystal with frozen-in orientations is not perfect. The tables you use simply carry the small excess inside their values — one more reason the census dials of section 2 are measurements, not pure arithmetic.' },
    { kind: 'para', text: 'The zero also explains why this chapter’s language could be so confident. When section 2 said steam’s census is 188.8 wide, that was not a comparison dressed up as a measurement — it was a measurement from a shared floor, the same floor every other value in the table stood on. Differences of absolute numbers are honest differences; differences of arbitrary registers, like the element shelf that formation enthalpies needed in lesson 1.2, are bookkeeping conventions. Direction deserves the honest kind, because direction is what the universe actually keeps.' },
    { kind: 'para', text: 'The exam register closes the lesson by re-running its witnesses as sign predictions, the way NCERT’s own exercises do. Vaporising water at 298 K: liquid census to gas census, $188.8 - 69.9 = +118.9$ — positive, gas wins. Freezing water: the fusion ledger reversed, −22.1 per mole at 273 K — negative, census collapses. Decomposing limestone, CaCO₃ → CaO + CO₂: $39.8 + 213.7 - 92.9 = +160.6$ — a solid exhales a gas, the widest positive a table can hand you. Burning sodium, 2 Na + Cl₂ → 2 NaCl: $144.2 - 325.5 = -181.3$ — a gas swallowed into a lattice. Four predictions, four subtractions, all checkable — and every one of them a direction the universe actually keeps.' },
    { kind: 'para', text: 'Stand back and the lesson is one machine with five moving parts. Direction is a count: the second law says a change runs when the total census widens. Entropy $S$ keeps the count, defined by the reversible division $\\\Delta S = q_{rev}/T$, and the tables report each substance’s census absolutely from the third law’s floor. Phase changes bill the widening by one division, reactions by one subtraction, and the universe’s ledger adds the surroundings’ share to decide what actually runs. Lesson 1.4 compresses the whole ledger into the Gibbs engine, $\\\Delta G = \\\Delta H - T \\\Delta S$ — you have already watched it price iron rusting at −1484.3 kJ per equation. The census is the machine; the engine is its compression; direction is what both are for.' },
    { kind: 'quiz', items: [
      { q: 'A cup of hot tea stands on a cold bench and cools. What does the FIRST law alone say about the reverse showing — the tea warming itself by drawing energy from the room?', options: ['Nothing against it — the reverse balances energy perfectly; direction lies outside the first law, in the second', 'It forbids the reverse, because energy cannot flow from a colder body to a hotter one', 'It permits the reverse and even predicts how fast the tea re-warms', 'It forbids the reverse unless the room is warmer than the tea'], answer: 0, explain: 'Run the books on the reverse showing: every joule is still accounted for, ΔU nets zero, and no conservation law complains. The first law audits energy only; direction is the second law’s census verdict — which is why the tea’s reverse showing, though perfectly legal on energy, never happens.' },
      { q: 'Which set of standard-molar-entropy comparisons is correct at 298 K?', options: ['diamond (2.4) > graphite (5.7), because a tetrahedral cage packs atoms more tightly', 'H₂O(g) (69.9) > H₂O(l) (188.8), because gas molecules move faster', 'He (146.3) > Ne (126.2), because helium is the lighter atom', 'graphite (5.7) > diamond (2.4), H₂O(g) (188.8) > H₂O(l) (69.9), and Ne (146.3) > He (126.2)'], answer: 3, explain: 'Rigidity puts graphite above diamond — sliding sheets widen the census beyond a rigid tetrahedral cage. Phase puts steam far above liquid water — owning the whole container beats owning one lattice site. Mass puts neon above helium — heavier particles pack more arrangements into the same energy window. Option 3 is the only choice that reads all three dials the right way.' },
      { q: 'Water vaporises at 373 K with ΔH_vap = 41000 J mol⁻¹. What is ΔS_vap, and what does the number measure?', options: ['41000/373 = 109.9 J K⁻¹ mol⁻¹ — the census widening when the liquid’s crowd empties into the whole box', '41000 × 373 = 15.3 million J K⁻¹ mol⁻¹ — heat multiplied by temperature', '41000/298 = 137.6 J K⁻¹ mol⁻¹ — the latent heat divided by room temperature', '−41000/373 = −109.9 J K⁻¹ mol⁻¹ — negative because vaporising loses order'], answer: 0, explain: 'At the transition temperature the two phases sit in equilibrium, the exchange is reversible, and the whole latent heat goes into widening the census at pinned T — one division: 41000/373 = 109.9 J K⁻¹ mol⁻¹. Dividing by 298 answers a different question, multiplying is not the machine, and the sign is positive because vaporising widens the census.' },
      { q: 'For CH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(l), ΔS_r = −242.8 J K⁻¹ mol⁻¹. Which census statement is the honest reason for the sign?', options: ['The reaction is exothermic, and exothermic reactions always carry negative entropy changes', 'Carbon dioxide is heavier than methane, so the products carry less entropy', 'The water product sits at a higher temperature than the reactants, which collapses the census', 'Three gas molecules on the left become one gas molecule plus liquid on the right — the census collapses, and liquid water’s 69.9 each cannot replace two oxygens at 205.0 each'], answer: 3, explain: 'Count the census: three gas molecules go in, one comes out, and the two product waters are liquid at 69.9 each — far below the 205.0 each the two oxygens carried. The subtraction (213.7 + 139.8) − (186.3 + 410.0) lands at −242.8. Exothermicity prices the SURROUNDINGS’ share, not the system’s; the system’s sign here is read straight off the phase and mole counts.' },
      { q: 'Iron oxidation (4 Fe + 3 O₂ → 2 Fe₂O₃) carries ΔS_sys = −549.4 J K⁻¹ at 298 K, yet rusting runs. Why?', options: ['Because the system’s entropy only looks negative — oxides are actually more disordered than metals', 'Because the surroundings gain ΔS_surr = −(−1648000)/298 = +5530 J K⁻¹, and the universe’s total of +4981 J K⁻¹ is positive — spontaneity lives in the total', 'Because the reaction is fast enough to overcome the negative entropy change', 'Because the negative ΔS_sys only applies above 298 K and reverses at room temperature'], answer: 1, explain: 'The second law’s verdict is the universe’s ledger: the bath widens by 1648 kJ ÷ 298 K = +5530 J K⁻¹, swamping the system’s −549.4, and the total of +4981 J K⁻¹ is decisively positive. Speed has nothing to do with direction, the census collapse of the system is real, and lesson 1.4 compresses the same audit into ΔG = −1648 + 163.7 = −1484.3 kJ per equation.' },
    ] },

    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Use the standard entropy table to compute ΔS for H₂O(l) → H₂O(g) at 298 K by the S-route, and state what the number measures.', solution: [
          'Read the two accounts: S°(H₂O, l) = 69.9 J K⁻¹ mol⁻¹ and S°(H₂O, g) = 188.8 J K⁻¹ mol⁻¹.',
          'Apply the reaction rule: ΔS = S(products) − S(reactants) = 188.8 − 69.9.',
          'Subtract: 188.8 − 69.9 = 118.9 J K⁻¹ mol⁻¹.',
          'Read the number: it is the census gap between liquid water and steam at 298 K — the room a gas owns that a liquid never sees. The bill for boiling at 373 K is the different pinned number 109.9; the two answer different questions, so never mix them in one sum.',
        ], answer: 'ΔS = 188.8 − 69.9 = +118.9 J K⁻¹ mol⁻¹ — the liquid-to-steam census gap at 298 K.' },
        { q: 'Compute the entropy of fusion and the entropy of vapourisation of water from the transition data (6030 J mol⁻¹ at 273 K; 41000 J mol⁻¹ at 373 K), and explain why the second is nearly five times the first.', solution: [
          'Fusion: divide latent heat by transition temperature — ΔS_fus = 6030/273 = 22.1 J K⁻¹ mol⁻¹.',
          'Vapourisation: ΔS_vap = 41000/373 = 109.9 J K⁻¹ mol⁻¹.',
          'Ratio: 109.9/22.1 = 4.98 — just under five.',
          'Explain the gap: melting only unlocks the lattice into a touching crowd; vaporising empties the crowd into the whole container. The room a gas owns is nearly five censuses wider than the crowd a liquid forms — and the higher transition temperature actually shrank the second bill, since each joule counts for less at 373 K than at 273 K.',
        ], answer: 'ΔS_fus = 22.1 J K⁻¹ mol⁻¹; ΔS_vap = 109.9 J K⁻¹ mol⁻¹; ratio 4.98 — vaporising opens the whole box, melting only unlocks the lattice.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Compute ΔS_r for N₂(g) + 3 H₂(g) → 2 NH₃(g) using S°(N₂) = 191.6, S°(H₂) = 130.7 and S°(NH₃) = 192.8 J K⁻¹ mol⁻¹, and connect the sign to the gas-mole census.', solution: [
          'Products first: 2 NH₃ carries 2 × 192.8 = 385.6 J K⁻¹ mol⁻¹.',
          'Reactants: 1 N₂ + 3 H₂ carries 191.6 + 3 × 130.7 = 191.6 + 392.1 = 583.7 J K⁻¹ mol⁻¹.',
          'Subtract: ΔS_r = 385.6 − 583.7 = −198.1 J K⁻¹ mol⁻¹ for the equation as written.',
          'Read the sign: four gas molecules become two — the mole collapse decides, even though two NH₃ molecules are more complex than the four small reactants. Complexity loses to mole count here: the first dial does the work, and −198.1 is its size.',
        ], answer: 'ΔS_r = 385.6 − 583.7 = −198.1 J K⁻¹ mol⁻¹ — four gas moles collapse to two, and the census narrows.', figures: [{ caption: 'The ammonia-formation census: one N₂ and three H₂ carry 583.7 J K⁻¹ mol⁻¹ between them; two NH₃ carry 385.6. Four gas molecules collapse to two, and the pinned read-out is −198.1 J K⁻¹ mol⁻¹.', svg: fphysC(760, 250, 'Ammonia formation census: N2 at 191.6 plus three H2 at 130.7 each total 583.7, two NH3 total 385.6, read-out minus 198.1 J K per mole', [
              pcTxt(380, 30, 'the ammonia-formation census: 4 gas molecules in → 2 out', 14, fpC.tealInk),
              pcTxt(380, 50, 'N₂ + 3 H₂ → 2 NH₃ — count each side, subtract, keep the sign', 12, fpC.mid),
              pcBox(40, 64, 120, 96, fpC.paper, fpC.sep, 8),
              pcTxt(100, 96, 'N₂', 15, fpC.ink, 'middle', '700'),
              pcTxt(100, 118, 'gas · S° 191.6', 12, fpC.ink),
              pcTxt(172, 112, '+', 16, fpC.ink, 'middle', '700'),
              pcBox(184, 64, 140, 96, fpC.paper, fpC.sep, 8),
              pcTxt(254, 96, '3 H₂', 15, fpC.ink, 'middle', '700'),
              pcTxt(254, 118, 'gas · S° 130.7 each', 12, fpC.ink),
              pcTxt(254, 142, '3 × 130.7 = 392.1', 12, fpC.mid),
              pcArrow(336, 112, 372, 112),
              pcBox(380, 64, 150, 96, fpC.panel2, fpC.orange, 8),
              pcTxt(455, 96, '2 NH₃', 15, fpC.ink, 'middle', '700'),
              pcTxt(455, 118, 'gas · S° 192.8 each', 12, fpC.ink),
              pcTxt(455, 142, '2 × 192.8 = 385.6', 12, fpC.mid),
              pcArrow(540, 112, 576, 112),
              pcCircle(640, 112, 38, fpC.panel, fpC.amber, 2),
              pcTxt(640, 118, '−198.1', 16, fpC.ink, 'middle', '700'),
              pcTxt(380, 196, '385.6 − 583.7 = −198.1 J K⁻¹ mol⁻¹', 13, fpC.ink),
              pcTxt(380, 224, 'four gas molecules in, two out — the census narrows, mole count beats complexity', 12.5, fpC.ink),
            ]) }] },
        { q: 'Compute ΔS_r for 2 Na(s) + Cl₂(g) → 2 NaCl(s) using S°(Na) = 51.2, S°(Cl₂) = 223.1 and S°(NaCl) = 72.1 J K⁻¹ mol⁻¹, and predict the sign from the gas-mole census before you subtract.', solution: [
          'Predict first: the left side carries one mole of gas (Cl₂ at 223.1); the right carries none — a gas swallowed into an ionic lattice. Guess: negative.',
          'Products: 2 NaCl carries 2 × 72.1 = 144.2 J K⁻¹ mol⁻¹.',
          'Reactants: 2 Na + 1 Cl₂ carries 2 × 51.2 + 223.1 = 102.4 + 223.1 = 325.5 J K⁻¹ mol⁻¹.',
          'Subtract: ΔS_r = 144.2 − 325.5 = −181.3 J K⁻¹ mol⁻¹ for the equation as written — the guess confirmed, and its size is the census the chlorine gas gave up by locking into the lattice.',
        ], answer: 'ΔS_r = 144.2 − 325.5 = −181.3 J K⁻¹ mol⁻¹ — one gas mole swallowed into a lattice, exactly as the census guess said.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Run the full universe ledger on iron oxidation: 4 Fe + 3 O₂ → 2 Fe₂O₃ with ΔrH° = −1648 kJ per equation and ΔS_sys = −549.4 J K⁻¹ at 298 K. Compute the surroundings’ share, the total, and the compressed ΔG verdict; then state why the reaction runs despite the census collapse.', solution: [
          'System’s column: ΔS_sys = −549.4 J K⁻¹ — three gas moles of oxygen vanish into a solid oxide, and a census-only audit would call the change impossible.',
          'Surroundings’ column: ΔS_surr = −ΔH_sys/T = −(−1648000)/298 = +5530 J K⁻¹ — the bath’s census widens under 1648 kJ of released heat.',
          'Total: ΔS_total = +5530 − 549.4 = +4981 J K⁻¹ — decisively positive, so the second law’s verdict is RUN.',
          'Compressed form: T ΔS_sys = 298 × (−549.4)/1000 = −163.7 kJ, so ΔG = ΔH − TΔS = −1648 + 163.7 = −1484.3 kJ per equation — negative at a glance, the same ledger in one subtraction (lesson 1.4’s engine).',
          'Read the witness: the enthalpy drive dominates the census collapse. The surroundings’ +5530 swamps the system’s −549.4 roughly tenfold — the pattern that makes almost every strongly exothermic reaction spontaneous.',
        ], answer: 'ΔS_surr = +5530 J K⁻¹; ΔS_total = +4981 J K⁻¹ > 0, so the rusting runs; ΔG = −1648 + 163.7 = −1484.3 kJ per equation — ΔH dominates ΔS.', figures: [{ caption: 'The iron-oxidation universe ledger: the system’s census collapses by −549.4 J K⁻¹ while the bath gains +5530 from 1648 kJ of released heat; the total +4981 J K⁻¹ runs the reaction, and the compressed ΔG reads −1484.3 kJ per equation.', svg: fphysC(760, 300, 'Universe ledger for iron oxidation: system column minus 549.4 J K per mole, surroundings column plus 5530, total disc plus 4981, compressed verdict minus 1484.3 kJ', [
              pcTxt(380, 30, 'the universe ledger: two columns, one verdict', 14, fpC.tealInk),
              pcTxt(380, 50, 'ΔS_total = ΔS_sys + ΔS_surr — positive runs, zero balances, negative never', 12, fpC.mid),
              pcBox(40, 70, 300, 120, fpC.paper, fpC.sep, 8),
              pcTxt(190, 92, 'SYSTEM', 12.5, fpC.mid, 'middle', '700'),
              pcTxt(190, 116, 'ΔS_sys = −549.4 J K⁻¹', 13, fpC.ink),
              pcTxt(190, 140, '3 gas mol → solid oxide', 12, fpC.mid),
              pcTxt(190, 162, 'the census collapses', 12, fpC.mid),
              pcTxt(357, 130, '+', 16, fpC.ink, 'middle', '700'),
              pcBox(375, 70, 300, 120, fpC.paper, fpC.sep, 8),
              pcTxt(525, 92, 'SURROUNDINGS', 12.5, fpC.mid, 'middle', '700'),
              pcTxt(525, 116, 'ΔS_surr = +5530 J K⁻¹', 13, fpC.ink),
              pcTxt(525, 140, '1648 kJ ÷ 298 K', 12, fpC.mid),
              pcTxt(525, 162, 'the census widens', 12, fpC.mid),
              pcArrow(380, 196, 380, 214),
              pcCircle(380, 250, 34, fpC.panel, fpC.amber, 2),
              pcTxt(380, 256, '+4981', 16, fpC.ink, 'middle', '700'),
              pcTxt(430, 246, 'total > 0 → the rusting runs', 12.5, fpC.ink, 'start'),
              pcTxt(430, 268, 'ΔG = −1648 + 163.7 = −1484.3 kJ', 12.5, fpC.tealInk, 'start'),
            ]) }] },
        { q: 'One mole of an ideal gas expands reversibly and isothermally at 298 K from 2 L to 10 L, absorbing 3989 J on the reversible road (lesson 1.1’s witness). Compute ΔS_sys, ΔS_surr and ΔS_total, and explain why reversibility puts the process exactly on the second law’s boundary.', solution: [
          'System’s share: ΔS_sys = q_rev/T = 3989/298 = +13.4 J K⁻¹ — the gas’s census widens with the volume, on the pinned arithmetic.',
          'Surroundings’ share: the bath supplies the 3989 J reversibly, so ΔS_surr = −3989/298 = −13.4 J K⁻¹ — its census narrows by exactly what the gas gained.',
          'Total: ΔS_total = +13.4 − 13.4 = 0, to the last decimal.',
          'Read the boundary: reversible means every stage balanced — no census wasted anywhere, the system’s gain and the bath’s loss cancelling exactly. The total sits at zero, the knife edge between the positive totals that run and the negative totals that never happen; a real expansion runs the total positive, and its distance from zero measures how one-way the real road is.',
        ], answer: 'ΔS_sys = +13.4 J K⁻¹, ΔS_surr = −13.4 J K⁻¹, ΔS_total = 0 — the reversible road rides the second law’s boundary exactly.' },
      ] },
    ] },
  ],
}
