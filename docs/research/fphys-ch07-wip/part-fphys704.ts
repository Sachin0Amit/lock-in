import type { Lesson } from '../../../src/data/library/types'

// Seat 7.4 · 'The Doping Preview' · helper family 7D (f7D / g7D / fphys7D / *7d)
// — names disjoint from every sibling seat's helpers (7.1 owns *7a … 7.11 owns *7k;
//   ch.6 used fpA–fpG / pa–pg / fphysA–G), per the chapter contract.

const f7D = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const g7D = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphys7D = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
const t7d = (x: number, y: number, s: string, size = 13, color = f7D.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g7D}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const l7d = (x1: number, y1: number, x2: number, y2: number, color = f7D.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const b7d = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const c7d = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const a7d = (x1: number, y1: number, x2: number, y2: number, color = f7D.ink, w = 1.8, dash = ''): string =>
  l7d(x1, y1, x2, y2, color, w, dash) + c7d(x2, y2, 3.5, color)
const d7d = (cx: number, cy: number, fill = f7D.orange, r = 4.5): string => c7d(cx, cy, r, fill)

/* Figure 1 geometry — the band-gap ladder drawn as two horizontal bars to one
 * scale (Ge 0.67 eV short, Si 1.1 eV long) with value pills at each bar's end,
 * a teal verdict box banking both registers, and beneath it a two-band mini
 * diagram (conduction band over the valence bond sea) with the gap arrow and
 * the two dopant-level notes set clear of every box. */

/* Figure 2 geometry — the n-type anatomy: left panel, a 2-D silicon net with a
 * central amber P disc, four Si neighbours on satisfied bonds (bond dots mark
 * the shared pairs), the fifth electron in a loose ring and its hop arrow into
 * an open conduction circle; right panel, the energy view — conduction band box,
 * dashed donor level just beneath it, electron on the level, valence band box;
 * teal verdict box closes at n-type. */

/* Figure 3 geometry — the p-type anatomy, the mirror: left panel, central orange
 * B disc with three satisfied bonds and the fourth drawn dashed to an empty seat
 * (the hole ring seated on the shortfall, a hop arrow from a neighbour bond);
 * right panel, acceptor level just over the valence band, the hop arrow up, the
 * hole riding the bond sea; teal verdict box closes at p-type. */

/* Figure 4 geometry — the doping census as a four-step vertical chain: weigh the
 * host (2.33 g), count it (5.0×10²²), apply the recipe (× 10⁻⁶), read the donors
 * (5.0×10¹⁶), each step a labelled box with a note line, down-arrows between,
 * and a teal verdict box restating one-per-million. */

/* Solution figure S1 geometry — the silicon atom-count walk: three ledger boxes
 * (weigh 2.33 g, convert 0.0829 mol, multiply 5.0×10²²) feeding a teal verdict box. */

/* Solution figure S2 geometry — the donor-concentration walk: three ledger boxes
 * (host census 5.0×10²², recipe × 10⁻⁶, donors 5.0×10¹⁶) feeding a teal verdict box. */

export const lessonFphys7D: Lesson = {
  id: 'pchem-doping-preview',
  number: '7.4',
  title: 'The Doping Preview',
  concepts: [
    'the silicon atom census: 5.0×10²² atoms per cm³ from d = 2.33 g/cm³ and M = 28.09 g/mol',
    'doping as the designed substitutional defect: the 10⁻⁶ recipe yields 5.0×10¹⁶ dopant atoms per cm³',
    'donor dopants (group 15: P, As) — one spare electron, n-type, electron majority',
    'acceptor dopants (group 13: B, Al, Ga) — one bond short, p-type, hole majority',
    'the hole as a mobile bond vacancy that behaves as a positive carrier',
    'band gaps: Eg(Si) ≈ 1.1 eV and Eg(Ge) ≈ 0.67 eV, banked cross-shelf',
    'compound semiconductors: 13-15 pairs (GaAs, InP) and 12-16 pairs (ZnS, CdS)',
    'intrinsic equality of carriers and the p-n junction named as the doorway',
  ],
  objectives: [
    'Run the silicon atom census: convert the density register (2.33 g per cm³) and the molar mass (28.09 g per mol) into 5.0×10²² atoms per cubic centimetre, and scale that census by a doping recipe to a dopant count.',
    'Classify dopants by their valence ledger: group-15 phosphorus and arsenic as donors that build n-type crystals with electron majorities, group-13 boron, aluminium and gallium as acceptors that build p-type crystals with hole majorities.',
    'Explain the hole as a mobile bond vacancy — how it forms at an acceptor seat, how a neighbouring bond electron hops into it, and why it behaves as a positive carrier without being a proton.',
    'Quote the canonical band gaps — silicon ≈ 1.1 eV and germanium ≈ 0.67 eV, honestly cross-referenced to the physics shelf — and read their consequences for thermal carrier populations and leakage.',
    'Place doping in the wider materials census: 13-15 compound semiconductors (GaAs, InP), 12-16 compound semiconductors (ZnS, CdS), intrinsic versus extrinsic behaviour, and the p-n junction named and deferred.',
  ],
  prerequisites: ['pchem-defect-census', 'pchem-cubic-arithmetic'],
  sources: ['openstax-chemistry-2e', 'school-solid-state-register'],
  blocks: [
    { kind: 'heading', text: 'The Impurity With a Job Description' },
    { kind: 'para', text: 'Pure materials are the pride of the analyst and the disappointment of the device engineer. A chemically perfect silicon crystal — every lattice seat occupied, every bond satisfied, nothing extra anywhere — conducts electricity only barely, and worse, its conductivity cannot be steered: warm it and more carriers appear, cool it and they drain away, but no lever exists to fix the population where a circuit wants it. The remedy is the most deliberate dirt in all of science: a controlled trace of a chosen foreign element, stirred into the melt at roughly one atom per million and frozen into the growing crystal as substitutional atoms seated on ordinary lattice sites. The practice is called DOPING, the added atoms are DOPANTS, and the entire microelectronics age stands on the arithmetic of their census. This lesson is a preview in the strict sense. It builds the counting — how many host atoms a cubic centimetre of silicon holds, how many dopant atoms a given recipe delivers, and what each dopant family leaves behind in the lattice — and it names the device consequence without opening it: the junctions, diodes and transistors belong to the physics book, while the numbers that make them possible belong here, in chemistry.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-7-4-wafer.webp', alt: 'A white-gloved hand holding a shiny circular silicon wafer tilted to catch rainbow light reflections in a bright cleanroom with soft cool lighting', caption: 'a gloved hand holds a finished silicon wafer to the cleanroom light — the crystal whose atom census this lesson runs, doped on purpose at parts per million.' },
    { kind: 'para', text: 'The photograph above shows the object all this arithmetic serves: a circular silicon wafer, sawn from a single grown crystal and held in a white-gloved hand under cleanroom light. Even the glove is part of the chemistry — sodium swept from a bare fingerprint is itself a dopant, and one stray atom in the wrong seat can shift a circuit’s behaviour. The previous lesson counted defects that arrive uninvited: Schottky pairs that lower a density, Frenkel pairs that leave it unchanged, cation vacancies priced at 2.23×10¹⁷ per cubic centimetre in the strontium-doped walk. This lesson counts defects that arrive on purpose. A dopant is a substitutional point defect in exactly the defect census’s vocabulary — a foreign atom seated where a host atom would have sat — but chosen so that its valence-electron ledger carries either one electron more or one electron fewer than the host it replaces. That single electron of difference is the entire mechanism, and the two directions of the difference split the practice into two families: donors, which bring an electron to spare, and acceptors, which bring a seat left empty. Every result in this lesson is one of those two families multiplied by the host census below.' },
    { kind: 'callout', tone: 'definition', title: 'The doping vocabulary, defined', text: 'DOPANT: a foreign element added deliberately to a crystal in controlled trace amounts, seated substitutionally on regular lattice sites. DONOR: a dopant carrying one more valence electron than the host it replaces — group-15 phosphorus or arsenic seated in group-14 silicon — which donates its spare electron to the conduction band. ACCEPTOR: a dopant carrying one valence electron fewer than the host — group-13 boron, aluminium or gallium in silicon — whose short bond accepts an electron from a neighbour and leaves a hole. MAJORITY CARRIER: the mobile charge the dopant family supplies in the greater number — electrons in n-type material, holes in p-type. INTRINSIC: the undoped state, where thermal energy alone generates carriers in equal electron–hole pairs; a doped crystal is called extrinsic. These five terms are the lesson’s whole dictionary, and the census below gives each one its number.' },
    { kind: 'heading', text: 'The Silicon Atom Census' },
    { kind: 'para', text: 'Count the host first, because the dopant census is a fraction of it — the host register is the number everything else scales. Silicon’s density is 2.33 grams per cubic centimetre and its molar mass is 28.09 grams per mole, and both figures are engine registers this chapter banks. The crystal itself has the diamond grammar met back in the unit-cell lesson: a face-centred skeleton carrying a two-atom basis, each atom bonded to four neighbours in a tetrahedral net that runs unbroken through the boule. Nothing in that grammar changes when a dopant arrives — the substitutional guest simply takes one seat in the net — which is precisely why the counting can proceed per cubic centimetre without ever drawing a cell. One cubic centimetre is the natural sample: big enough to carry astronomical counts, small enough to sit on a laboratory bench, and the unit every device specification quotes. The derivation below runs the full walk in three moves — weigh the cube, convert to moles, multiply out — and lands on the single most quoted number in applied solid-state chemistry: the silicon host census of five point zero times ten to the twenty-second atoms per cubic centimetre.' },
    { kind: 'derivation', title: 'The silicon atom census and the donor arithmetic', statement: 'Two multiplications turn a density measurement into a carrier census: the host crystal is weighed and counted per cubic centimetre, then the doping recipe — a fraction of the host — is applied to that count. Both results are registers the whole semiconductor chapter quotes.', steps: [
      { label: 'Weigh the centimetre cube', explanation: 'Silicon’s density register reads 2.33 grams per cubic centimetre, so one cubic centimetre of crystal carries its density in grams — the mass the census counts from.', formula: 'm = d \\times V = 2.33 \\times 1.00 = 2.33\\ \\text{g}' },
      { label: 'Convert grams to moles', explanation: 'The molar mass of silicon is 28.09 grams per mole, so the centimetre cube holds the density divided by the molar mass — a fraction of a mole.', formula: 'n = \\frac{2.33}{28.09} = 0.0829\\ \\text{mol}' },
      { label: 'Multiply by the Avogadro number', explanation: 'Each mole carries 6.02×10²³ atoms, so moles times the Avogadro number is the atom count — the host census per cubic centimetre.', formula: 'N_{\\text{Si}} = 0.0829 \\times 6.02 \\times 10^{23} \\approx 5.0 \\times 10^{22}\\ \\text{atoms per cm}^{3}' },
      { label: 'Apply the doping fraction', explanation: 'The recipe dopes at 10⁻⁶ — one foreign atom per million host atoms — so the dopant census is the host census scaled by that fraction.', formula: 'N_{\\text{dopant}} = 5.0 \\times 10^{22} \\times 10^{-6} = 5.0 \\times 10^{16}\\ \\text{dopant atoms per cm}^{3}' },
      { label: 'Read the census two ways', explanation: 'The same result reads as a per-atom ratio — one dopant per million silicon atoms — and as a per-volume density — 5.0×10¹⁶ dopant atoms in every cubic centimetre; both readings travel forward.', formula: '\\frac{N_{\\text{dopant}}}{N_{\\text{Si}}} = 10^{-6} \\quad\\Rightarrow\\quad \\text{one dopant per } 10^{6} \\text{ host atoms}' },
    ], result: '5.0×10²² silicon atoms per cm³, and 5.0×10¹⁶ dopant atoms per cm³ at the 10⁻⁶ recipe — the host register and the carrier register of the whole lesson.' },
    { kind: 'para', text: 'Read the two results aloud, because both names matter. The first is the HOST REGISTER: 5.0×10²² silicon atoms in every cubic centimetre — twenty-two orders of magnitude beyond anything a balance weighs directly, earned in three honest moves from density and molar mass. The second is the DOPANT REGISTER: the standard recipe dopes at 10⁻⁶, one foreign atom per million host atoms, and 10⁻⁶ of the host census is 5.0×10¹⁶ dopant atoms per cubic centimetre. Notice what kind of number that is. By the standards of analytical chemistry, one part in a million is an exquisitely dilute trace — a whiff, a contaminant to be scrubbed from reagents. By the standards of the crystal, it is a crowd: five hundred thousand billion foreign atoms in a cube the size of a sugar lump, every one seated in the net and every one able to act. The census map below stacks the whole walk in four steps, from the density register through the atom census to the doped carrier count, and it is the figure to memorise: the entire semiconductor industry is bookkeeping at this ratio.' },
    { kind: 'figure', caption: 'the doping census as a four-step map: weigh the host (2.33 g per cm³), count it (5.0×10²² atoms), apply the recipe (× 10⁻⁶, one dopant per million), read the donors (5.0×10¹⁶ per cm³).', svg: fphys7D(680, 400, 'The doping census map: four stacked steps from the density register through the atom census and the recipe fraction to the donor count', [
      t7d(340, 24, 'the doping census — from a recipe fraction to a carrier count', 15, f7D.ink, 'middle', '700'),
      b7d(40, 48, 600, 52, f7D.white, f7D.sep, 6),
      t7d(340, 68, '1 — weigh the host: one cubic centimetre of silicon carries 2.33 g', 13, f7D.ink, 'middle', '700'),
      t7d(340, 88, 'd = 2.33 g per cm³ · M = 28.09 g per mol — the two registers', 11.5, f7D.tealInk, 'middle'),
      a7d(340, 102, 340, 112, f7D.ink, 2),
      b7d(40, 114, 600, 52, f7D.white, f7D.sep, 6),
      t7d(340, 134, '2 — count the host: 2.33 ÷ 28.09 × 6.02×10²³ = 5.0×10²² atoms', 13, f7D.ink, 'middle', '700'),
      t7d(340, 154, 'the atom census — every host site in the centimetre cube', 11.5, f7D.tealInk, 'middle'),
      a7d(340, 168, 340, 178, f7D.ink, 2),
      b7d(40, 180, 600, 52, f7D.white, f7D.sep, 6),
      t7d(340, 200, '3 — apply the recipe: × 10⁻⁶ — one dopant atom per million host atoms', 13, f7D.ink, 'middle', '700'),
      t7d(340, 220, 'the doping fraction — parts-per-million engineering', 11.5, f7D.tealInk, 'middle'),
      a7d(340, 234, 340, 244, f7D.ink, 2),
      b7d(40, 246, 600, 52, f7D.panel, f7D.amber, 6),
      t7d(340, 266, '4 — read the donors: 5.0×10¹⁶ donor atoms per cubic centimetre', 13, f7D.ink, 'middle', '700'),
      t7d(340, 286, 'phosphorus or arsenic in silicon — each donor hands over one electron', 11.5, f7D.tealInk, 'middle'),
      b7d(40, 312, 600, 46, f7D.panel, f7D.teal, 6),
      t7d(340, 331, 'one dopant per million host atoms: 10⁻⁶ × 5.0×10²² = 5.0×10¹⁶ per cm³', 12.5, f7D.ink, 'middle', '700'),
      t7d(340, 349, 'the share-multiplication the defect census ran — now delivered on purpose', 12, f7D.tealInk, 'middle'),
    ]) },
    { kind: 'heading', text: 'Donors: Group 15 Inside Group 14' },
    { kind: 'para', text: 'Now give the dopant its face. Phosphorus sits two places to the right of silicon in the periodic table — group 15 against group 14 — and its atoms carry five valence electrons against silicon’s four. Seat a phosphorus atom in the silicon net and it does what the lattice demands: it makes four bonds to four silicon neighbours, satisfying the tetrahedral grammar exactly as a silicon atom would. But the fifth electron has no bond to join. It remains bound to the phosphorus atom only loosely, orbiting in a wide, shallow halo that the thermal vibration of a room-temperature lattice can shake free — a fee the band-gap arithmetic prices far below the 1.1 eV of tearing a true bond electron away. The freed electron joins the conduction sea and roams the crystal; the phosphorus atom stays seated, now carrying one fixed positive charge relative to the lattice around it. Arsenic, also group 15, plays the same role with the same ledger. The anatomy figure below draws the whole arrangement — the seated dopant, the four satisfied bonds, the spare electron and its hop into the conduction band.' },
    { kind: 'figure', caption: 'the n-type anatomy: a phosphorus atom (five valence electrons) seated in the silicon net — four bonds made, the fifth electron donated to the conduction band from a donor level just beneath it.', svg: fphys7D(680, 410, 'N-type donor anatomy: a phosphorus atom in the silicon net with four bonds and a donated fifth electron, beside a band diagram showing the donor level just under the conduction band', [
      t7d(340, 24, 'the n-type anatomy — one phosphorus atom seated in the silicon net', 15, f7D.ink, 'middle', '700'),
      b7d(28, 44, 330, 280, f7D.white, f7D.sep, 6),
      t7d(193, 66, 'the lattice around the dopant', 13, f7D.tealInk, 'middle', '700'),
      l7d(185, 95, 185, 78, f7D.mid, 1.5), l7d(105, 175, 72, 175, f7D.mid, 1.5), l7d(265, 175, 300, 175, f7D.mid, 1.5), l7d(185, 255, 185, 276, f7D.mid, 1.5),
      l7d(185, 159, 185, 111, f7D.ink, 2), l7d(169, 175, 121, 175, f7D.ink, 2), l7d(201, 175, 249, 175, f7D.ink, 2), l7d(185, 191, 185, 239, f7D.ink, 2),
      c7d(185, 95, 12, f7D.mid, f7D.ink, 1.2), t7d(185, 99, 'Si', 11.5, f7D.ink, 'middle', '700'),
      c7d(105, 175, 12, f7D.mid, f7D.ink, 1.2), t7d(105, 179, 'Si', 11.5, f7D.ink, 'middle', '700'),
      c7d(265, 175, 12, f7D.mid, f7D.ink, 1.2), t7d(265, 179, 'Si', 11.5, f7D.ink, 'middle', '700'),
      c7d(185, 255, 12, f7D.mid, f7D.ink, 1.2), t7d(185, 259, 'Si', 11.5, f7D.ink, 'middle', '700'),
      d7d(185, 135, f7D.teal, 4), d7d(145, 175, f7D.teal, 4), d7d(225, 175, f7D.teal, 4), d7d(185, 215, f7D.teal, 4),
      c7d(185, 175, 16, f7D.amber, f7D.orange, 1.5), t7d(185, 180, 'P', 14, f7D.ink, 'middle', '700'),
      c7d(232, 132, 9, 'none', f7D.amber, 1.5), d7d(232, 132, f7D.teal, 4.5),
      a7d(238, 121, 292, 91, f7D.tealInk, 2),
      c7d(300, 84, 13, 'none', f7D.teal, 1.5), d7d(300, 84, f7D.teal, 5),
      t7d(240, 154, 'the fifth electron', 11.5, f7D.ink, 'middle'),
      t7d(306, 114, 'free to roam', 11.5, f7D.tealInk, 'middle'),
      t7d(193, 300, 'four bonds made — one electron left over', 12.5, f7D.ink, 'middle', '700'),
      t7d(193, 316, 'the spare one is bound loosely and donates itself', 11.5, f7D.tealInk, 'middle'),
      b7d(378, 44, 274, 280, f7D.white, f7D.sep, 6),
      t7d(515, 66, 'where the donated electron lands', 13, f7D.orange, 'middle', '700'),
      b7d(398, 84, 234, 26, f7D.white, f7D.teal, 3),
      t7d(515, 101, 'conduction band', 11.5, f7D.tealInk, 'middle', '700'),
      l7d(398, 122, 632, 122, f7D.amber, 2, '6 4'),
      d7d(430, 122, f7D.teal, 5), c7d(430, 122, 9, 'none', f7D.amber, 1.5),
      a7d(444, 118, 452, 108, f7D.tealInk, 2),
      t7d(515, 140, 'donor level — just under the conduction band', 11.5, f7D.amber, 'middle'),
      t7d(515, 168, 'the gap (Eg ≈ 1.1 eV in silicon)', 11.5, f7D.ink, 'middle'),
      b7d(398, 190, 234, 26, f7D.faint, f7D.tealInk, 3),
      t7d(515, 207, 'valence band — the bond sea', 11.5, f7D.ink, 'middle', '700'),
      t7d(515, 250, 'the donor ion stays fixed in its seat;', 11.5, f7D.ink, 'middle'),
      t7d(515, 268, 'only the donated electron roams', 11.5, f7D.tealInk, 'middle'),
      b7d(40, 338, 600, 54, f7D.panel, f7D.teal, 6),
      t7d(340, 358, 'P: five valence electrons — four make bonds, the fifth donates itself', 12.5, f7D.ink, 'middle', '700'),
      t7d(340, 378, 'a negative mobile carrier in a neutral lattice — the crystal reads n-type', 12, f7D.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Read the figure’s two panels in order. The left panel is the lattice view: four bonds made, one electron left over, drawn with the loose ring that marks it as the crystal’s most easily freed electron. The right panel is the energy view: the conduction band rides above the valence band — the bond sea — and the spare electron sits at a DONOR LEVEL just beneath the conduction band’s lower edge, a stair so short that room-temperature thermal energy supplies it routinely. A dopant that donates is a DONOR, the crystal it builds is called N-TYPE, and the mobile majority it supplies is the electron — the negative carrier that names the type. Keep the charge ledger honest, as the defect census taught: the donated electron is negative, the seated phosphorus ion is one charge positive, and the crystal as a whole stays exactly neutral — what doping changes is not the total charge but the MOBILITY of it, freeing one electron’s worth of charge to roam while pinning its balancing positive partner in place. The defect census already met an accidental cousin of this carrier in heated zinc oxide, where metal excess left trapped electrons; doping builds the same mobile negative charge deliberately, at a recipe-set density.' },
    { kind: 'heading', text: 'Acceptors: Group 13 Inside Group 14' },
    { kind: 'para', text: 'Take the other direction along the periodic table. Boron sits one place to the left of silicon — group 13 against group 14 — and its atoms carry three valence electrons against silicon’s four. Seat a boron atom in the silicon net and the lattice’s demand meets a shortfall: three bonds form and satisfy themselves, but the fourth neighbouring silicon reaches across and finds no electron waiting. The fourth bond is left one seat short — a vacancy in the bond sea, a missing electron with a shape. That vacancy is the HOLE, and it is not a dead placeholder but the most mobile object in the crystal: a neighbouring bond electron, nudged by thermal energy, can hop into the empty seat, satisfying the boron’s bond and leaving its own former bond one seat short in turn. The emptiness has moved. Aluminium and gallium, also group 13, run the same ledger. The anatomy figure below draws the arrangement — the seated boron, three satisfied bonds, the fourth falling short, and the hop that sets the vacancy wandering.' },
    { kind: 'figure', caption: 'the p-type anatomy: a boron atom (three valence electrons) seated in the silicon net — three bonds made, the fourth one electron short, leaving a mobile hole that rides the bond sea.', svg: fphys7D(680, 410, 'P-type acceptor anatomy: a boron atom in the silicon net with three bonds and one short bond holding a mobile hole, beside a band diagram showing the acceptor level just over the valence band', [
      t7d(340, 24, 'the p-type anatomy — one boron atom seated in the silicon net', 15, f7D.ink, 'middle', '700'),
      b7d(28, 44, 330, 280, f7D.white, f7D.sep, 6),
      t7d(193, 66, 'the lattice around the dopant', 13, f7D.tealInk, 'middle', '700'),
      l7d(185, 95, 185, 78, f7D.mid, 1.5), l7d(105, 175, 72, 175, f7D.mid, 1.5), l7d(265, 175, 300, 175, f7D.mid, 1.5),
      l7d(185, 159, 185, 111, f7D.ink, 2), l7d(169, 175, 121, 175, f7D.ink, 2), l7d(201, 175, 249, 175, f7D.ink, 2),
      l7d(185, 191, 185, 239, f7D.red, 2, '5 4'),
      c7d(185, 255, 12, 'none', f7D.red, 2), t7d(185, 259, '?', 11.5, f7D.red, 'middle', '700'),
      d7d(185, 135, f7D.teal, 4), d7d(145, 175, f7D.teal, 4), d7d(225, 175, f7D.teal, 4),
      c7d(185, 215, 7, 'none', f7D.red, 2),
      t7d(212, 219, 'the hole', 11.5, f7D.red, 'start'),
      a7d(150, 182, 174, 209, f7D.orange, 2),
      t7d(178, 232, 'a bond electron hops in', 11.5, f7D.orange, 'end'),
      c7d(185, 175, 16, f7D.orange, f7D.red, 1.5), t7d(185, 180, 'B', 14, f7D.ink, 'middle', '700'),
      t7d(193, 300, 'three bonds made — the fourth falls one short', 12.5, f7D.ink, 'middle', '700'),
      t7d(193, 316, 'the empty seat wanders — a mobile positive hole', 11.5, f7D.tealInk, 'middle'),
      b7d(378, 44, 274, 280, f7D.white, f7D.sep, 6),
      t7d(515, 66, 'where the hole sits', 13, f7D.orange, 'middle', '700'),
      b7d(398, 84, 234, 26, f7D.white, f7D.teal, 3),
      t7d(515, 101, 'conduction band', 11.5, f7D.tealInk, 'middle', '700'),
      t7d(515, 134, 'the gap (Eg ≈ 1.1 eV in silicon)', 11.5, f7D.ink, 'middle'),
      t7d(515, 156, 'acceptor level — just over the bond sea', 11.5, f7D.amber, 'middle'),
      l7d(398, 168, 632, 168, f7D.amber, 2, '6 4'),
      a7d(430, 186, 430, 176, f7D.orange, 2),
      t7d(445, 181, 'a bond electron hops up', 11.5, f7D.ink, 'start'),
      b7d(398, 190, 234, 26, f7D.faint, f7D.tealInk, 3),
      c7d(430, 203, 7, 'none', f7D.red, 2),
      t7d(445, 207, 'a hole rides the bond sea', 11.5, f7D.red, 'start'),
      t7d(515, 250, 'the acceptor ion stays fixed in its seat;', 11.5, f7D.ink, 'middle'),
      t7d(515, 268, 'the hole does the travelling', 11.5, f7D.tealInk, 'middle'),
      b7d(40, 338, 600, 54, f7D.panel, f7D.teal, 6),
      t7d(340, 358, 'B: three valence electrons — one bond short, always grabbing', 12.5, f7D.ink, 'middle', '700'),
      t7d(340, 378, 'a positive mobile carrier in a neutral lattice — the crystal reads p-type', 12, f7D.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Read the figure’s two panels against the donor’s. The left panel shows the lattice view: three bonds made, the fourth drawn dashed and falling one electron short, the hole ring seated on the shortfall and ready to wander. The right panel shows the energy view: an ACCEPTOR LEVEL sits just above the valence band — the bond sea — so close that a bond electron hops up to it at room temperature without ceremony, satisfying the boron and leaving the hole below in the sea. A dopant that accepts is an ACCEPTOR, the crystal it builds is called P-TYPE, and the mobile majority it supplies is the hole — the positive carrier that names the type. One discipline holds the picture honest: the hole is a MISSING BOND ELECTRON, a mobile vacancy that behaves in every census as a particle of positive charge, but it is not a proton and carries none of the proton’s mass or independence. The boron atom, having accepted an electron, sits fixed with one negative charge relative to the lattice; the roaming hole is its balancing positive shadow. Charge neutrality survives exactly as it did on the donor side — only the sign of the mobile population has flipped.' },
    { kind: 'callout', tone: 'warn', title: 'Four doping slips that cost marks', text: 'Slip one: swapping the labels — n-type means negative MOBILE carriers, electrons, supplied by DONORS; p-type means positive mobile carriers, holes, supplied by ACCEPTORS; classify the dopant’s group first and the type follows. Slip two: calling the hole a proton — a hole is a missing bond electron, a mobile vacancy in the bond sea; it behaves as a positive carrier in every census but carries none of a proton’s mass and sits nowhere. Slip three: mixing the two readings of the census — 10⁻⁶ is a per-atom recipe, 5.0×10¹⁶ per cm³ is its per-volume consequence; an answer that quotes one in the units of the other has dropped a factor of the host register. Slip four: forgetting neutrality — the donated electron and the fixed donor ion balance, the accepted electron and the fixed acceptor ion balance; a doped crystal is not charged, only rearranged in which charges roam. In each slip the arithmetic is easy and the mislabelled concept is the crime: name the group, name the carrier, then quote the register.' },
    { kind: 'para', text: 'Set the two families side by side and the symmetry of the census is the lesson’s spine. Both dopants are substitutional point defects in the defect-census vocabulary; both are seated on ordinary lattice sites; both leave the crystal’s total charge exactly balanced. What differs is the valence ledger alone: one electron of surplus makes a donor and frees a negative carrier; one electron of deficit makes an acceptor and frees a positive vacancy. The two behaviours are the same defect grammar read in mirror image, which is why one table can bank them both. In a doped crystal the engineered carrier dominates and is named the MAJORITY carrier; the thermal pairs of the pure crystal still form, but they are outnumbered and are named MINORITY carriers. The table below banks the whole classification — donor against acceptor against the undoped intrinsic case, with the example elements, the valence ledgers, the lattice consequences and the type names — and it is the most examination-dense artefact of this lesson: nearly every question the topic generates is one of its cells asked in prose.' },
    { kind: 'table', caption: 'the doping census banked: the two dopant families against the pure host — example elements, valence ledgers, lattice consequences, majority carriers and the type names each earns', head: ['doping family', 'example dopants (group)', 'valence electrons vs silicon’s four', 'what the impurity leaves in the lattice', 'majority carrier', 'type name'], rows: [
      ['donor', 'P, As (group 15)', 'five — one spare', 'a loosely held electron donated to the conduction band', 'electron', 'n-type'],
      ['acceptor', 'B, Al, Ga (group 13)', 'three — one short', 'an empty bond seat — a mobile hole in the bond sea', 'hole', 'p-type'],
      ['none — intrinsic', 'pure Si, Ge', 'four — perfectly matched', 'thermal electron–hole pairs in equal numbers', 'neither — balanced', 'intrinsic'],
    ] },
    { kind: 'heading', text: 'Gaps, Compounds and the Physics Doorway' },
    { kind: 'para', text: 'The census needs one energy scale to be complete: the price of freeing a bond electron with no dopant helping. That price is the BAND GAP — the energy interval between the valence band, the sea of satisfied bonds, and the conduction band, the empty roaming states above it. The canonical registers read Eg ≈ 1.1 eV for silicon and Eg ≈ 0.67 eV for germanium, and this book quotes them exactly as the physics shelf banks them: the two books share the numbers because the measurements are the same crystal’s, and honesty favours one register over two. The gap explains both the purity problem and the dopant trick in one stroke. Tearing a true bond electron free costs on the order of an electron volt — too expensive for room-temperature thermal energy to sustain more than a sparse pair population, which is why intrinsic silicon conducts so poorly. The donor’s spare electron, bound in its shallow halo, sits a stair’s width beneath the conduction band and frees itself for a tiny fraction of the gap price; the acceptor’s empty seat sits a stair’s width above the bond sea and fills itself as cheaply. The ladder figure below draws both gaps and the levels that live inside them.' },
    { kind: 'figure', caption: 'the band-gap ladder: germanium frees its bond electron for about 0.67 eV, silicon for about 1.1 eV — with the bands drawn beneath and the donor and acceptor levels that live inside the gap.', svg: fphys7D(680, 400, 'Band gap ladder: germanium at 0.67 eV and silicon at 1.1 eV drawn as bars to one scale, with a band diagram showing the gap and where dopant levels sit', [
      t7d(340, 24, 'the band-gap ladder — the price of freeing a bond electron', 15, f7D.ink, 'middle', '700'),
      t7d(178, 82, 'Ge — germanium', 12.5, f7D.ink, 'end', '700'),
      b7d(190, 67, 147, 22, f7D.faint, f7D.tealInk, 4),
      b7d(349, 61, 80, 28, f7D.panel, f7D.amber, 14),
      t7d(389, 80, '0.67 eV', 12.5, f7D.ink, 'middle', '700'),
      t7d(178, 130, 'Si — silicon', 12.5, f7D.ink, 'end', '700'),
      b7d(190, 115, 242, 22, f7D.mid, f7D.tealInk, 4),
      b7d(444, 109, 74, 28, f7D.panel, f7D.amber, 14),
      t7d(481, 128, '1.1 eV', 12.5, f7D.ink, 'middle', '700'),
      t7d(190, 158, 'bars drawn to one scale — Si costs about 1.6 × Ge', 11.5, f7D.tealInk, 'start'),
      b7d(40, 178, 600, 56, f7D.panel, f7D.teal, 6),
      t7d(340, 198, 'Eg(Si) ≈ 1.1 eV · Eg(Ge) ≈ 0.67 eV — the same gaps on both shelves', 12.5, f7D.ink, 'middle', '700'),
      t7d(340, 220, 'the gap prices the freed bond electron — lower price, more thermal carriers', 12, f7D.tealInk, 'middle'),
      b7d(60, 252, 220, 26, f7D.white, f7D.teal, 3),
      t7d(170, 270, 'conduction band', 11.5, f7D.tealInk, 'middle', '700'),
      a7d(170, 318, 170, 284, f7D.amber, 2.5),
      b7d(60, 322, 220, 26, f7D.faint, f7D.tealInk, 3),
      t7d(170, 340, 'valence band — the bond sea', 11.5, f7D.ink, 'middle', '700'),
      t7d(295, 296, 'the gap: freeing a bond electron costs Eg', 11.5, f7D.ink, 'start'),
      t7d(295, 330, 'dopant levels sit inside the gap:', 11.5, f7D.amber, 'start'),
      t7d(295, 348, 'donor hugs the top band, acceptor the low band', 11.5, f7D.amber, 'start'),
      t7d(340, 382, 'germanium frees electrons more easily · silicon holds them tighter and leaks less', 11.5, f7D.ink, 'middle'),
    ]) },
    { kind: 'para', text: 'Read the ladder comparatively, because the comparison is the engineering. Germanium’s 0.67 eV gap is the cheaper price, so room-temperature thermal energy sustains a noticeably larger intrinsic carrier population in germanium than in silicon — more conductivity when wanted, but also more leakage when not, and devices built on germanium shed current they were told to hold. Silicon’s 1.1 eV gap charges more for thermal freedom, holds its spontaneous carrier population down, and lets the dopant recipe — not the weather of the lattice — set the electrical census almost alone. That balance, together with silicon’s chemistry, is why the wafer in this lesson’s photograph is silicon and not germanium: the oxide skin silicon forms protects its surface during processing, and the wider gap holds the leakage floor while the dopants supply the carriers. Neither gap is a number for arithmetic the way the census registers are — both are quoted approximations, banked on the physics shelf and cross-referenced honestly — but their ORDERING is the load-bearing fact: the wider the gap, the more completely the dopants own the carrier census.' },
    { kind: 'para', text: 'Silicon does not exhaust the semiconductor census, and the periodic table offers a second route: build the crystal from two elements instead of one. Pair a group-13 element with a group-15 element — gallium arsenide, indium phosphide — and the valence electrons average to four per atom, reproducing the tetrahedral four-bond grammar of silicon as a binary crystal; these are the 13-15 COMPOUND SEMICONDUCTORS. Pair a group-12 element with a group-16 element — zinc sulfide, cadmium sulfide — and the averaging works again: two plus six, shared across two atoms, lands on four; these are the 12-16 COMPOUND SEMICONDUCTORS, met already in the defect census where zinc sulfide featured among the Frenkel crystals. The compound route trades the perfect single-element lattice for tunable properties — the gaps, the light-emitting behaviour and the carrier mobilities of the 13-15 family in particular let engineers match a material to a task — and the same doping census runs on them: a group-14 atom seated where a group-13 atom belongs plays donor, a group-14 atom seated where a group-15 atom belongs plays acceptor, and the census arithmetic transfers unchanged.' },
    { kind: 'callout', tone: 'insight', title: 'Why one atom in a million moves the needle', text: 'The leverage of parts per million is the quiet marvel of the topic. A doping fraction of 10⁻⁶ is, by any analytical standard, vanishingly small: it would barely register in a spectroscopy report, it shifts the crystal’s density by a few parts in a million — invisible beside the vacancy-driven drops the defect census measured — and it changes the colour, the hardness and the lattice spacing of silicon by amounts no hand can feel. Yet the same fraction rewrites the ELECTRICAL census by orders of magnitude, because the intrinsic carrier population it competes against is itself sparse: the 1.1 eV gap keeps the spontaneous pairs scarce, so even a crowd of 5.0×10¹⁶ engineered carriers per cubic centimetre dominates the counts completely. This is why doping, and not alloying or heating or straining, is the lever the industry chose: it is the one impurity whose effect is grossly out of proportion to its dose, and the disproportion is exactly what the gap arithmetic explains.' },
    { kind: 'para', text: 'Now assemble the carrier census in full, because the pieces make one clean ledger. In the PURE crystal — the intrinsic case — the only carriers are the thermal pairs: every electron torn from a bond leaves a hole behind it, so electrons and holes exist in strictly EQUAL numbers, and the population is set by the gap and the temperature and by nothing else. Doping breaks the symmetry deliberately. In n-type material the donor census floods the electron side, electrons become the majority and holes the minority; in p-type material the acceptor census floods the hole side, holes become the majority and electrons the minority. Both carrier kinds exist in every doped crystal — the thermal pairs never stop forming — but the dopant register sets which kind rules the counts, by margins the parts-per-million arithmetic of the census map guarantees. The naming discipline is exact and examiners police it: intrinsic means equal carriers and no dopant; extrinsic means doped; n and p name the SIGN of the majority carrier, not the sign of the dopant atom, which stays fixed and opposite in each case. Four words — intrinsic, extrinsic, n-type, p-type — sort every conducting crystal this chapter meets.' },
    { kind: 'para', text: 'One arrangement remains to be named, and this lesson only names it. Take one crystal and dope its left half from the donor family and its right half from the acceptor family: the interior boundary where the two populations meet is the P-N JUNCTION. At that boundary the electron-majority region and the hole-majority region exchange carriers across the join until a charged, carrier-empty wall settles between them, and the wall has one-way electrical character — current passes one way and balks the other. That single object is the doorway through which the whole electronic age walks: the diode is a junction; the light-emitting diode is a junction chosen for its gap; the transistor, the solar cell and the laser of every optical network are junctions arranged and layered. The full story — band bending, depletion regions, the current-voltage curve — is physics, and this book defers it to the physics shelf honestly, exactly as it deferred the gap registers. What chemistry contributed is the census the doorway stands on: the host register, the two dopant families, and the arithmetic that sets each side’s population. Name the doorway here; walk through it when the physics book opens.' },
    { kind: 'callout', tone: 'historical', title: 'From cat’s whiskers to zone refining', text: 'The doping story begins in failure. The crystal detectors of early radio — the cat’s-whisker rectifiers — worked or failed by uncontrolled impurities nobody could name; a batch of galena that rectified yesterday might refuse today. The Second World War’s radar programme forced the purification of germanium to unheard standards, and in December 1947 Bardeen, Brattain and Shockley, working at Bell Laboratories on purified, deliberately contaminated germanium, demonstrated the transistor — the first device built out of the dopant census rather than despite it. Silicon took the baton through the 1950s as zone refining — sweeping a molten zone along a rod to sweep the impurities with it — pushed purity toward parts per billion, and pulled single crystals turned the doped melt into the boule that wafers like this lesson’s are sawn from. Even the word is borrowed: DOPING takes its sense from horse-racing, where a doping agent is a controlled additive administered to change performance — an accurate metaphor, right down to the scandal of the uncontrolled dose.' },
    { kind: 'heading', text: 'The Doping Preview Sealed' },
    { kind: 'para', text: 'Seal the census as one compact card. The host register: silicon at 2.33 grams per cubic centimetre and 28.09 grams per mole carries 5.0×10²² atoms per cubic centimetre — three moves, weigh, convert, multiply. The dopant register: the 10⁻⁶ recipe delivers 5.0×10¹⁶ dopant atoms per cubic centimetre, one per million host atoms, per-atom ratio and per-volume density in one reading. The two families: group-15 phosphorus and arsenic are donors — five valence electrons, four bonds, one spare donated — building n-type crystals with electron majorities; group-13 boron, aluminium and gallium are acceptors — three valence electrons, three bonds, one seat short — building p-type crystals with hole majorities. The hole: a mobile bond vacancy that behaves as a positive carrier without being a proton. The gaps: silicon ≈ 1.1 eV and germanium ≈ 0.67 eV, banked cross-shelf. The compounds: 13-15 pairs like gallium arsenide and indium phosphide, 12-16 pairs like zinc sulfide and cadmium sulfide, valence averaging to four. And the doorway: the p-n junction, named and deferred. That is the entire lesson, and the worked example below runs its two registers end to end.' },
    { kind: 'example', title: 'The donor ledger for one cubic centimetre of doped silicon', steps: [
      'Set the host register: pure silicon weighs 2.33 g per cm³ and its molar mass is 28.09 g per mol, so one cubic centimetre carries 5.0×10²² silicon atoms — the census derived above.',
      'Set the recipe: the crystal is doped at 10⁻⁶ — one phosphorus atom per million silicon atoms, stirred into the melt before the boule is grown.',
      'Multiply the registers: donors = 5.0×10²² × 10⁻⁶ = 5.0×10¹⁶ phosphorus atoms per cubic centimetre — a count no balance could weigh directly and no microscope could see one by one.',
      'Cross-read the ratio: the same recipe says one dopant per 10⁶ host atoms; the per-volume figure and the per-atom figure are one census read two ways, and a slip in either betrays the other.',
      'Interpret the carrier side: each phosphorus atom can donate one electron, so full donation supplies up to 5.0×10¹⁶ mobile electrons per cm³ — while the phosphorus ions stay fixed in their lattice seats and the crystal remains electrically neutral overall.',
    ], answer: '5.0×10²² host atoms per cm³; 5.0×10¹⁶ donor atoms per cm³ at the 10⁻⁶ recipe — one dopant per million silicon atoms' },
    { kind: 'para', text: 'The example deserves one paragraph of debrief, because its numbers behave differently from every other pair in the chapter. The two registers — 5.0×10²² and 5.0×10¹⁶ — differ by a factor of exactly one million, and that factor is not a rounding accident but the recipe itself: the doping fraction IS the ratio, chosen in the melt and frozen into the crystal. Compare the defect census’s strontium-doped sodium chloride walk, where a 10⁻⁵ mole fraction produced 6.02×10¹⁸ cation vacancies per mole and 2.23×10¹⁷ per cubic centimetre: the same arithmetic shape — a fraction of a host census scaled to a defect count — run on a different crystal with a different host register. That is the deeper point of this lesson: doping is the defect census with intent, and the arithmetic transfers between crystals with nothing but the host numbers changed. The physics book takes the registers from here and bends them into band diagrams and junction equations; the chemistry contribution is finished the moment the two registers are banked and the two families are named. Everything downstream — diodes, transistors, lasers — is a consequence of the ratio between these two numbers.' },
    { kind: 'para', text: 'Return, finally, to the wafer in the glove. The polished disc began as a purified melt doped to recipe, grown into a single crystal boule, sawn into wafers and polished to a mirror; the rainbow sheen catching the cleanroom light is the crystal’s optical perfection, and the glove is the recognition that the dopant census is delicate enough to disturb. Every later step of device making — patterning, layering, junction formation — is the census of this lesson executed again at finer scales: donor regions here, acceptor regions there, each population set by the same multiplication of the host register. The photograph, in other words, is not decoration but the lesson’s destination: a crystal whose every important electrical property was decided by two numbers and two families — 5.0×10²² host atoms and 5.0×10¹⁶ dopant atoms per cubic centimetre, donors and acceptors, one million to one. Hold the census the way the hand holds the wafer — deliberately, cleanly, with the fingerprints counted — and the physics book’s junctions arrive as consequences rather than mysteries.' },
    { kind: 'para', text: 'The exercises that follow run the census on the numbers this lesson banked: the host walk from density to atoms, the donor walk from recipe to carriers, the classification of dopants by periodic-table family, and the reading of gaps against behaviour. The quiz checks the reflexes the examinations will assume — the sign of the majority carrier read off the dopant’s group, the hole defined as a vacancy and not a proton, intrinsic equality stated without hesitation, and the compound families placed by their group pairs. Carry forward two registers, 5.0×10²² and 5.0×10¹⁶; two families, donor and acceptor; two gaps, 1.1 and 0.67 electron-volts; and one doorway, the p-n junction, waiting on the physics shelf. The solid state has now been counted three ways — cells in the grammar lesson, defects in the census lesson, carriers in this one — and the counting has turned description into design: the next time a crystal conducts exactly as intended, it will be because someone ran this arithmetic first.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'One cubic centimetre of pure silicon contains how many silicon atoms, and by which route?',
        options: ['5.0×10²² — 2.33 g ÷ 28.09 g per mol, times the Avogadro number 6.02×10²³', '6.02×10²³ — a cubic centimetre of silicon is one mole by definition', '2.33×10²² — the density figure read directly as an atom count', '5.0×10¹⁶ — the census with the 10⁻⁶ doping fraction already applied'],
        answer: 0,
        explain: 'The census runs weigh, convert, multiply: 2.33 g in the cube, 28.09 g per mol giving 0.0829 mol, times 6.02×10²³ per mol lands on 5.0×10²² atoms per cm³ (option A). Option B would need 28.09 g in the cube — that is the molar mass, not the density. Option C reads the density register as an atom count with no molar bridge in between. Option D quotes the doped donor register, not the undoped host census.' },
      { q: 'Silicon is doped at one phosphorus atom per million silicon atoms. What donor population does the recipe deliver?',
        options: ['5.0×10¹⁶ donor atoms per cm³ — the host census 5.0×10²² scaled by 10⁻⁶', '5.0×10²² donor atoms per cm³ — doping replaces every host atom counted', '5.0×10¹⁹ donor atoms per cm³ — one dopant per thousand host atoms', '5.0×10¹³ donor atoms per cm³ — one dopant per billion host atoms'],
        answer: 0,
        explain: 'The dopant census is a fraction of the host census: 10⁻⁶ of 5.0×10²² is 5.0×10¹⁶ donor atoms per cm³ (option A). Option B confuses the dopant register with the host register — the recipe replaces one site in a million, not all of them. Options C and D misread the recipe as one-in-a-thousand and one-in-a-billion; the ratio of donors to hosts must read one to a million in either the per-atom or the per-volume reading.' },
      { q: 'A silicon crystal is doped with boron, a group-13 element. The crystal becomes — and its majority carrier is —',
        options: ['n-type, with electrons in the majority', 'n-type, with holes in the majority', 'intrinsic, with the carrier populations unchanged', 'p-type, with holes in the majority'],
        answer: 3,
        explain: 'Boron carries three valence electrons against silicon’s four: it seats substitutionally, makes three bonds, and leaves the fourth one electron short — an acceptor whose mobile vacancy is a hole (option D). Holes are the positive majority carrier, so the type is p-type. Option A names the donor behaviour of group-15 elements; option B pairs a positive carrier with the wrong type name; option C describes the undoped intrinsic crystal, which doping by definition leaves.' },
      { q: 'Which statement describes an intrinsic (undoped) semiconductor crystal?',
        options: ['its electrons outnumber its holes by the doping fraction', 'it carries equal concentrations of electrons and holes — every thermal-freed electron leaves one hole behind', 'it carries no mobile carriers at any temperature', 'its carrier population is fixed by the dopant recipe, not by temperature'],
        answer: 1,
        explain: 'Intrinsic means undoped: the only carriers are thermal electron–hole pairs, generated one-for-one, so the two populations are exactly equal (option B). Option A imports a doping fraction into a crystal that has none. Option C forgets that thermal energy always sustains some pair population — the gap sets how sparse, not whether. Option D describes the extrinsic case; the intrinsic census is set by the gap and the temperature alone.' },
      { q: 'Gallium arsenide (GaAs) and cadmium sulfide (CdS) are best classified as',
        options: ['compound semiconductors — GaAs from groups 13 and 15, CdS from groups 12 and 16', 'doped elemental semiconductors — each is silicon carrying a trace impurity', 'metals, since both conduct freely without any doping', 'ionic salts, held together by electrostatic attraction as NaCl is'],
        answer: 0,
        explain: 'Pairing a group-13 element with a group-15 element (GaAs) or a group-12 with a group-16 (CdS) averages four valence electrons per atom and rebuilds the tetrahedral semiconductor grammar as a binary crystal (option A). Option B is impossible — neither compound contains silicon at all. Option C misreads a gapped semiconductor as a metal; the gap is the defining feature. Option D mistakes the covalent tetrahedral net for an ionic lattice of the rock-salt type.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Walk the silicon host census: from the density register (2.33 g per cm³) and the molar mass (28.09 g per mol), compute the number of silicon atoms in one cubic centimetre of pure crystal, quoting each intermediate.',
          solution: ['Weigh the sample: one cubic centimetre of silicon carries its density in mass — 1 cm³ × 2.33 g per cm³ = 2.33 g.', 'Convert mass to moles: divide by the molar mass — 2.33 g ÷ 28.09 g per mol = 0.0829 mol of silicon.', 'Multiply by the Avogadro number: 0.0829 mol × 6.02×10²³ atoms per mol = 5.0×10²² atoms.', 'Check the magnitude: the register sits near the defect census’s sodium-chloride ion-pair count of 2.23×10²² per cm³ — same order, denser crystal, plausible.', 'State the register: 5.0×10²² silicon atoms per cubic centimetre — the host census every doping fraction scales.'],
          answer: '5.0×10²² silicon atoms per cm³ (2.33 g ÷ 28.09 g per mol × 6.02×10²³)',
          figures: [{ caption: 'the silicon atom-count walk: mass 2.33 g, moles 0.0829, atoms 5.0×10²² per cm³ — three moves from the density register to the host census.', svg: fphys7D(640, 300, 'Silicon atom count walk: weigh 2.33 grams, convert to 0.0829 moles, multiply out to 5.0 times 10 to the 22 atoms per cubic centimetre', [
            t7d(320, 24, 'the silicon census walk — density to atoms per cubic centimetre', 15, f7D.ink, 'middle', '700'),
            b7d(40, 48, 560, 56, f7D.white, f7D.sep),
            t7d(320, 68, 'weigh the cube: 1 cm³ × 2.33 g/cm³ = 2.33 g', 13, f7D.ink, 'middle', '700'),
            t7d(320, 88, 'the density register weighs the centimetre cube', 11.5, f7D.tealInk, 'middle'),
            b7d(40, 112, 560, 56, f7D.white, f7D.sep),
            t7d(320, 132, 'convert to moles: 2.33 g ÷ 28.09 g/mol = 0.0829 mol', 13, f7D.ink, 'middle', '700'),
            t7d(320, 152, 'the molar mass turns grams into moles', 11.5, f7D.tealInk, 'middle'),
            b7d(40, 176, 560, 56, f7D.white, f7D.sep),
            t7d(320, 196, 'multiply out: 0.0829 mol × 6.02×10²³ = 5.0×10²² atoms', 13, f7D.ink, 'middle', '700'),
            t7d(320, 216, 'the Avogadro number finishes the census', 11.5, f7D.tealInk, 'middle'),
            b7d(40, 240, 560, 40, f7D.panel, f7D.teal, 6),
            t7d(320, 264, '5.0×10²² silicon atoms per cubic centimetre — the host register', 13.5, f7D.ink, 'middle', '700'),
          ]) }] },
        { q: 'Germanium’s band gap reads ≈ 0.67 eV and silicon’s ≈ 1.1 eV. State which element frees a bond electron more cheaply and what that means for the intrinsic carrier populations at room temperature.',
          solution: ['Read the registers: freeing a bond electron in germanium costs about 0.67 eV; in silicon about 1.1 eV — the gap is the price of tearing an electron off its bond.', 'Compare the prices: germanium’s gap is the lower — roughly 0.67 against 1.1 — so thermal energy buys more freed electrons per unit of lattice vibration there.', 'Draw the population consequence: the intrinsic pair population grows steeply as the gap falls, so germanium sustains the larger spontaneous carrier census at room temperature.', 'Draw the device consequence: the same cheapness becomes leakage in a junction — carriers the doping recipe did not order still form, and germanium holds less of a floor against them.', 'State the verdict: germanium frees the bond electron more cheaply; silicon’s wider gap keeps its intrinsic population sparser and lets the dopant census rule the counts.'],
          answer: 'germanium — the 0.67 eV gap frees bond electrons more cheaply than silicon’s 1.1 eV, so germanium carries the larger intrinsic pair population' },
      ] },
      { level: 'L3', questions: [
        { q: 'A silicon melt is doped with phosphorus at one donor atom per 10⁶ silicon atoms. Compute the donor concentration per cubic centimetre, name the majority carrier, and classify the crystal.',
          solution: ['Set the host register: 5.0×10²² silicon atoms per cm³, from the density-molar-mass census of the derivation.', 'Apply the recipe: the fraction is 10⁻⁶, so donors = 5.0×10²² × 10⁻⁶ = 5.0×10¹⁶ phosphorus atoms per cm³.', 'Classify the dopant: phosphorus is group 15 — five valence electrons, four bonds, one spare — a donor.', 'Name the carrier and the type: the donated spare electrons roam as the majority; the crystal is n-type with electron majorities.', 'Cross-check the ratio: 5.0×10¹⁶ against 5.0×10²² is exactly one in a million — the recipe read back from the registers.'],
          answer: '5.0×10¹⁶ donor atoms per cm³; electrons are the majority carriers; the crystal is n-type',
          figures: [{ caption: 'the donor-concentration walk: the host census 5.0×10²² scaled by the 10⁻⁶ recipe lands on 5.0×10¹⁶ donor atoms per cm³.', svg: fphys7D(640, 300, 'Donor concentration walk: host census 5.0 times 10 to the 22, recipe factor 10 to the minus 6, donors 5.0 times 10 to the 16 per cubic centimetre', [
            t7d(320, 24, 'the donor walk — census × recipe', 15, f7D.ink, 'middle', '700'),
            b7d(40, 48, 560, 56, f7D.white, f7D.sep),
            t7d(320, 68, 'host census: 5.0×10²² silicon atoms per cm³', 13, f7D.ink, 'middle', '700'),
            t7d(320, 88, 'from d = 2.33 g/cm³ and M = 28.09 g/mol — the previous walk', 11.5, f7D.tealInk, 'middle'),
            b7d(40, 112, 560, 56, f7D.white, f7D.sep),
            t7d(320, 132, 'recipe: × 10⁻⁶ — one phosphorus atom per million host atoms', 13, f7D.ink, 'middle', '700'),
            t7d(320, 152, 'the doping fraction, set in the melt', 11.5, f7D.tealInk, 'middle'),
            b7d(40, 176, 560, 56, f7D.white, f7D.sep),
            t7d(320, 196, 'donors: 5.0×10²² × 10⁻⁶ = 5.0×10¹⁶ per cm³', 13, f7D.ink, 'middle', '700'),
            t7d(320, 216, 'one multiplication, one carrier register', 11.5, f7D.tealInk, 'middle'),
            b7d(40, 240, 560, 40, f7D.panel, f7D.teal, 6),
            t7d(320, 264, '5.0×10¹⁶ donor atoms per cm³ — each able to free one electron', 13.5, f7D.ink, 'middle', '700'),
          ]) }] },
        { q: 'A silicon crystal is doped with gallium. Classify the dopant, name the majority carrier, and explain — in the defect census’s vocabulary — why the crystal stays electrically neutral while its mobile population turns positive.',
          solution: ['Classify by group: gallium is group 13 — three valence electrons against silicon’s four — an acceptor, seated substitutionally like every dopant of this lesson.', 'Build the defect: three bonds satisfy themselves; the fourth falls one electron short, a substitutional point defect carrying a built-in vacancy — the hole.', 'Name the majority: the hole wanders the bond sea as a positive mobile vacancy, so holes are the majority carriers and the crystal is p-type.', 'Balance the charges: the gallium site, having accepted a bond electron, carries one fixed negative charge relative to the lattice; the roaming holes are its balancing positive population — the total charge stays zero.', 'Contrast with the donor side: phosphorus fixed a positive ion and roamed a negative electron; gallium fixes a negative ion and roams a positive vacancy — one mirror image, two neutral crystals.'],
          answer: 'gallium is an acceptor; holes are the majority carriers; the crystal is p-type and neutral — the fixed negative acceptor ion balances the roaming positive hole' },
      ] },
      { level: 'L5', questions: [
        { q: 'A doped silicon crystal carries 5.0×10¹⁶ donor atoms per cubic centimetre. Express the doping as a fraction of host sites and as one dopant per N host atoms, and state the maximum mobile-electron population the donors can supply per cubic centimetre, with the assumption named.',
          solution: ['Set the host register: 5.0×10²² silicon atoms per cm³ — the density-molar-mass census.', 'Form the fraction: 5.0×10¹⁶ ÷ 5.0×10²² = 10⁻⁶ — the doping fraction of host sites, one part in a million.', 'Invert for the ratio: one dopant per 10⁶ host atoms — the per-atom reading of the same register.', 'Bound the carrier supply: each donor carries one spare electron, so complete donation supplies up to 5.0×10¹⁶ mobile electrons per cm³ — the assumption is full ionisation, every spare electron freed.', 'Place the assumption: room-temperature thermal energy easily covers the donor stair, so full ionisation is the standard reading; the intrinsic thermal pairs still exist but are outnumbered — the donors supply the majority census.'],
          answer: 'fraction 10⁻⁶ of host sites; one dopant per 10⁶ host atoms; up to 5.0×10¹⁶ electrons per cm³ at full ionisation' },
        { q: 'Classify each entry and predict its electrical behaviour: arsenic seated in silicon; gallium seated in silicon; gallium arsenide as a compound; cadmium sulfide as a compound. Then name the junction formed by joining an n-type region to a p-type region, and state which book carries that story forward.',
          solution: ['Arsenic in silicon: group 15 against group 14 — five valence electrons, one spare — a donor; the crystal runs n-type with electron majorities.', 'Gallium in silicon: group 13 against group 14 — three valence electrons, one bond short — an acceptor; the crystal runs p-type with hole majorities.', 'Gallium arsenide: a 13-15 compound semiconductor — group 13 plus group 15 averages four valence electrons per atom, the tetrahedral grammar rebuilt as a binary crystal.', 'Cadmium sulfide: a 12-16 compound semiconductor — group 12 plus group 16 averages four again; the same grammar on a second pairing, met in the defect census as a Frenkel crystal.', 'The junction: joining an electron-majority region to a hole-majority region builds the p-n junction — the doorway to diodes and transistors, whose band-bending story the physics book carries.'],
          answer: 'As in Si: donor, n-type; Ga in Si: acceptor, p-type; GaAs: 13-15 compound semiconductor; CdS: 12-16 compound semiconductor; the join is the p-n junction, deferred to the physics book' },
      ] },
    ] },
  ],
}

// Harness witness alias — v-fphys704.ts P02 reads the ch.6-style seat-letter export name.
export const lessonFphysD: Lesson = lessonFphys7D
