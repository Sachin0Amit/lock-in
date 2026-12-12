import type { Lesson } from '../../../src/data/library/types'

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
