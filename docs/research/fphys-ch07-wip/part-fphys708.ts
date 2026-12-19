import type { Lesson } from '../../../src/data/library/types'

// Seat 7.8 · 'Calculation of the Density of a Metal by Using Unit Cell Dimensions'
// · helper family H (f7H / g7H / fphys7H / *7h) — names disjoint from every
//   sibling seat's helpers (A–G own f7A..f7G, I–K own f7I..f7K), per the chapter
//   contract. Pin engine: scripts/pin_check_fphys7.py section 7.8 (E1–E8).

const f7H = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const g7H = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphys7H = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
const t7h = (x: number, y: number, s: string, size = 13, color = f7H.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g7H}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const l7h = (x1: number, y1: number, x2: number, y2: number, color = f7H.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const b7h = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const c7h = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const a7h = (x1: number, y1: number, x2: number, y2: number, color = f7H.ink, w = 1.8, dash = ''): string =>
  l7h(x1, y1, x2, y2, color, w, dash) + c7h(x2, y2, 3.5, color)
const d7h = (cx: number, cy: number, fill = f7H.orange): string => c7h(cx, cy, 4.5, fill)

/* Figure 1 geometry — the master-formula anatomy: three input cards on the left
 * (z counted, M from the periodic table, a in picometres, each with a numbered
 * disc badge), the fraction d = z × M over a³ × NA in the centre with its
 * verdict line, the pm→cm unit ladder worked once on the right (564 pm →
 * 5.64×10⁻⁸ cm → a³ = 1.794×10⁻²² cm³), and three rearrangement pills along
 * the foot (M, a, z in reverse). Labels never cross card borders. */

/* Figure 2 geometry — the NaCl walk as four numbered stations in a 2×2 grid
 * (edge→cm, cube→volume, z·M÷NA→mass, mass÷volume→density), arrows along the
 * station order, a verdict band carrying d = 2.165 g cm⁻³ with the measured
 * band note, and an OpenStax-metals footer strip. */

/* Figure 3 geometry — the reverse-M walk as three horizontal bars on one scale
 * (1.85 px per g mol⁻¹): Nb 92.5 teal (171 px), Al 27.2 mid (50 px), Au 195.9
 * amber (362 px), each bar labelled at its end with its honest-rounding note
 * beneath, and a bottom band seating the three verdicts. */

/* Figure 4 geometry — the census of 1.00 g NaCl as a four-station funnel
 * (weigh → ÷58.44 → ×6.022×10²³ → ÷4) down the left, a drawn rock-salt cube
 * panel on the right explaining the ÷4, and a verdict band with the two census
 * numbers 1.03×10²² and 2.58×10²¹. */

/* Solution figure S1 geometry — the Ca edge back-computation walk: input strip,
 * the a³ = zM ÷ (d × NA) division box (160.312 ÷ 9.214×10²³ → 1.740×10⁻²² cm³),
 * the cube-root verdict chip at 558.6 pm, and the register-agreement band. */

/* Solution figure S2 geometry — the Ag edge back-computation walk: input strip,
 * the division box (431.472 ÷ 6.323×10²⁴ → 6.823×10⁻²³ cm³), the cube-root
 * verdict chip at 409.5 pm, and the register/radius cross-check band. */

export const lessonFphys7H: Lesson = {
  id: 'pchem-metal-density-calculation',
  number: '7.8',
  title: 'Calculation of the Density of a Metal by Using Unit Cell Dimensions',
  concepts: ['the master density formula d = zM/(a³NA)', 'the pm→cm unit ladder', 'forward walk: density from the cell', 'reverse walk: molar mass from the cell', 'the edge back-computation', 'the census of unit cells in a weighed sample', 'occupancy z counted from the structure', 'honest rounding and the measured bracket'],
  objectives: [
    'Build the master formula d = zM/(a³NA) from cell mass and cell volume, and run the pm→cm unit ladder so every verdict emerges honestly in g cm⁻³.',
    'Walk the formula forward: compute the density of rock salt (2.165 g cm⁻³) from a = 564 pm, z = 4 and M = 58.44 g mol⁻¹, and name the measured band that brackets the verdict.',
    'Run the reverse walk M = d·a³·NA/z on niobium, aluminium and gold, and apply the honest-rounding read to the gaps against the periodic table (92.5 vs 92.91; 27.2 vs 26.98; 195.9 vs 197.0).',
    'Count the census of a weighed sample — 1.03×10²² formula units and 2.58×10²¹ unit cells in 1.00 g of NaCl — and scale it per cubic centimetre to the defect and doping registers.',
    'Back-compute the edge as the cube root of zM/(d·NA) for calcium (≈ 558.6 pm) and silver (≈ 409.5 pm), and cross-check both against their X-ray registers and the 7.2 radius reads.',
  ],
  prerequisites: ['pchem-f-centres', 'pchem-cubic-arithmetic'],
  sources: ['openstax-chemistry-2e', 'school-solid-state-register'],
  blocks: [
    { kind: 'heading', text: 'From the Balance to the Cell: Why Density Is the Bridge' },
    { kind: 'para', text: 'The two prerequisite lessons built the machinery this one finally cashes in. The unit-cell grammar counted the occupants — a corner particle worth 1/8 to its cell, an edge-centre 1/4, a face-centre 1/2, a body-centre the whole 1 — and the cubic arithmetic priced the geometry: packing efficiencies of 52.4, 68.0 and 74.0 per cent for the simple, body-centred and face-centred cubes, and the radius relations r = a/2, r = 0.4330a and r = 0.3536a. What neither lesson did was weigh anything. Weighing is the payoff, and it begins at a piece of laboratory furniture every bench owns: the analytical balance shown below, its glass doors shut against drafts, weighing out grams of a metal or a salt. The balance cannot see a unit cell — no instrument can — yet the cell is where the mass lives. This lesson builds the bridge between the two scales, and the bridge turns out to carry traffic in four directions: density forward from the cell, molar mass backward, the edge backward, and the census of cells out of any weighed sample.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-7-8-balance.webp', alt: 'A precision laboratory analytical balance with its glass doors open, weighing a small polished silver metal cube on the clean pan under soft laboratory lighting', caption: 'the analytical balance — the only instrument in this lesson that ever touches the crystal, weighing the grams that the unit-cell arithmetic must agree with.' },
    { kind: 'para', text: 'Start with the scale problem, because it dictates the whole method. A single unit cell of rock salt measures 564 pm along each edge and carries just four formula units; its mass works out near 3.9×10⁻²² g — a number no balance was ever built to read. The balance reads grams of CRYSTAL, and a gram of crystal contains not one cell but something like 10²¹ of them. The exchange rate between the two scales is Avogadro’s number, $N_{A} = 6.022\\times10^{23}$ per mole, and the molar mass M converts moles into grams. So the strategy writes itself: compute the mass of ONE cell from the occupancy census (z occupants, each worth M ÷ NA grams), compute the volume of ONE cell from the edge (a³, once a has run the picometre-to-centimetre ladder), and divide. Density — the grams per cubic centimetre the balance would quote for the bulk crystal — falls out of arithmetic performed on a cell no instrument can weigh. That is the entire trick; everything else in this lesson is bookkeeping discipline.' },
    { kind: 'para', text: 'The master formula is worth writing large and keeping large for the rest of the chapter: $d = \\frac{zM}{a^{3}N_{A}}$, with z the occupancy of one cell, M the molar mass, a the cell edge and NA Avogadro’s number. Three of its four symbols arrive as measurements — M from the periodic table, a from X-ray crystallography or from a back-computation, z counted off the structure — and the formula converts them into the one property the balance measures directly. The unit bookkeeping is not decoration; it is the first station of every walk. Cell edges are measured in picometres: 1 pm = 10⁻¹² m = 10⁻¹⁰ cm, so an edge quoted as 564 pm must be rewritten as 564 × 10⁻¹⁰ cm = 5.64×10⁻⁸ cm BEFORE it is cubed, because the verdict must carry the units g cm⁻³. OpenStax annotates its own worked example with exactly this conversion note. The figure below lays the whole instrument on the bench: three inputs on the left, the fraction in the middle, the unit ladder worked once on the right, and the reverse-read chips along the foot.' },
    { kind: 'figure', caption: 'the master-formula anatomy: the three inputs (z counted from the structure, M from the periodic table, a in picometres), the fraction d = z × M ÷ (a³ × NA) with the cell’s own mass over the cell’s own volume, the pm→cm unit ladder worked once on 564 pm, and the three rearrangement chips — the same law read forward and backward.', svg: fphys7H(680, 430, 'Master formula anatomy with three input cards, the density fraction, the picometre to centimetre unit ladder and three rearrangement chips', [
      t7h(340, 24, 'the master formula — density from the unit cell', 15, f7H.ink, 'middle', '700'),
      b7h(30, 58, 236, 92, f7H.white, f7H.sep, 8),
      c7h(52, 80, 11, f7H.panel, f7H.amber, 2),
      t7h(52, 84.5, '1', 12, f7H.ink, 'middle', '700'),
      t7h(74, 84, 'z — occupants per cell', 13, f7H.tealInk, 'start', '700'),
      t7h(46, 110, 'atoms for a metal, formula units for a salt', 11.5, f7H.ink, 'start'),
      t7h(46, 130, 'sc 1 · bcc 2 · fcc 4 · rock salt 4', 11.5, f7H.amber, 'start', '700'),
      b7h(30, 162, 236, 74, f7H.white, f7H.sep, 8),
      c7h(52, 184, 11, f7H.panel, f7H.amber, 2),
      t7h(52, 188.5, '2', 12, f7H.ink, 'middle', '700'),
      t7h(74, 188, 'M — molar mass (g mol⁻¹)', 13, f7H.tealInk, 'start', '700'),
      t7h(46, 214, 'the balance-side input, from the table', 11.5, f7H.ink, 'start'),
      b7h(30, 248, 236, 74, f7H.white, f7H.sep, 8),
      c7h(52, 270, 11, f7H.panel, f7H.amber, 2),
      t7h(52, 274.5, '3', 12, f7H.ink, 'middle', '700'),
      t7h(74, 270, 'a — cell edge, quoted in pm', 13, f7H.tealInk, 'start', '700'),
      t7h(46, 296, 'X-ray ruler, or the reverse walk below', 11.5, f7H.ink, 'start'),
      t7h(300, 152, 'd =', 21, f7H.ink, 'middle', '700'),
      b7h(328, 84, 176, 44, f7H.panel2, f7H.amber, 6),
      t7h(416, 112, 'z × M', 17, f7H.ink, 'middle', '700'),
      l7h(328, 152, 504, 152, f7H.ink, 2.5),
      b7h(328, 158, 176, 44, f7H.panel, f7H.teal, 6),
      t7h(416, 186, 'a³ × NA', 17, f7H.ink, 'middle', '700'),
      t7h(416, 230, 'grams per cubic centimetre', 11.5, f7H.ink, 'middle'),
      t7h(416, 250, 'mass of one cell ÷ volume of one cell', 11.5, f7H.tealInk, 'middle', '700'),
      b7h(520, 58, 132, 264, f7H.panel, f7H.teal, 8),
      t7h(586, 82, 'the pm → cm ladder', 12, f7H.tealInk, 'middle', '700'),
      t7h(586, 106, 'a = 564 pm', 12, f7H.ink, 'middle'),
      t7h(586, 124, '1 pm = 10⁻¹⁰ cm', 11, f7H.amber, 'middle'),
      a7h(586, 132, 586, 156, f7H.amber, 2),
      t7h(586, 174, '5.64×10⁻⁸ cm', 12, f7H.ink, 'middle'),
      t7h(586, 192, 'cube it', 11, f7H.amber, 'middle'),
      a7h(586, 200, 586, 224, f7H.amber, 2),
      t7h(586, 242, 'a³ = 1.794×10⁻²² cm³', 11.5, f7H.ink, 'middle'),
      t7h(586, 266, 'volume in cm³ —', 11, f7H.ink, 'middle'),
      t7h(586, 284, 'the unit density wears', 11, f7H.ink, 'middle'),
      b7h(40, 336, 206, 34, f7H.white, f7H.teal, 17),
      t7h(143, 357, 'reverse: M = d × a³ × NA ÷ z', 11.5, f7H.tealInk, 'middle', '700'),
      b7h(258, 336, 268, 34, f7H.white, f7H.amber, 17),
      t7h(392, 357, 'edge: a = cube root of zM ÷ (d × NA)', 11.5, f7H.amber, 'middle', '700'),
      b7h(538, 336, 114, 34, f7H.white, f7H.sep, 17),
      t7h(595, 357, 'z = d × a³ × NA ÷ M', 11.5, f7H.ink, 'middle', '700'),
      t7h(340, 396, 'one census, four directions: density forward, molar mass and edge in reverse — z counted, never guessed', 12.5, f7H.tealInk, 'middle', '700'),
      t7h(340, 416, 'the ladder is run first because cubing is unforgiving: skip it and every verdict lands 10³⁰ times off', 11.5, f7H.ink, 'middle'),
    ]) },
    { kind: 'para', text: 'Reading the figure is reading the method. The left column stocks the three inputs. z is the occupancy census — 1 for a simple-cubic metal cell, 2 for body-centred, 4 for face-centred, and 4 formula units for the rock-salt cell (4 chloride ions on the face-centred array, 4 sodium ions in the octahedral holes, the 7.5 census) — and it is COUNTED from the structure, never guessed from a chemical formula. M comes from the periodic table. a comes from the X-ray ruler or, when the density is known instead, from the reverse walk the third chip promises. The centre fraction divides the mass of one cell by the volume of ONE AND THE SAME cell — that sameness is the definition of density, and losing it is the classic wreck. The right column runs the unit ladder once, so the cube lands in cubic centimetres, the unit density is quoted in. The derivation below assembles the same fraction from scratch, and it is worth watching how few moves it takes.' },
    { kind: 'derivation', title: 'The master formula, built from the cell', statement: 'One unit cell is far too light for any balance — but its mass can be written down from the occupancy census and the molar mass, and its volume from the edge. Density is simply the one divided by the other; the derivation assembles the ledger and carries the units honestly at every station.', steps: [
      { label: 'Weigh one cell on paper', explanation: 'A cell carries z occupants — atoms for a metal, formula units for an ionic salt. A mole of them weighs M grams and holds NA of them, so the cell’s mass is z shares of M spread over Avogadro’s number.', formula: '\\text{cell mass} = \\frac{z\\,M}{N_{A}}\\ \\text{g}' },
      { label: 'Volume from the edge', explanation: 'A cubic cell of edge a fills a cube, so its volume is the edge cubed — carried in cubic centimetres once the pm→cm ladder has run.', formula: 'V_{\\text{cell}} = a^{3}\\ \\text{cm}^{3}' },
      { label: 'Divide mass by volume', explanation: 'Density is mass over volume for the same object — here the same cell — so the single Avogadro factor sits in the mass and the fraction collapses to the master form.', formula: 'd = \\frac{\\text{cell mass}}{\\text{cell volume}} = \\frac{zM/N_{A}}{a^{3}} = \\frac{zM}{a^{3}N_{A}}' },
      { label: 'Carry the pm→cm bookkeeping', explanation: 'The edge is measured in picometres and the verdict is quoted in g cm⁻³, so the ladder must run BEFORE the cube; otherwise a³ inherits an error of 10³⁰ and every digit after it is theatre.', formula: 'a\\ (\\text{pm}) \\times 10^{-10} = a\\ (\\text{cm}) \\quad\\Longrightarrow\\quad a^{3}\\ \\text{in cm}^{3}' },
      { label: 'Read the engine backwards', explanation: 'Three unknowns and one law means three rearrangements: molar-mass recovery, edge back-computation, and an occupancy check — each served by its own examination register later in this lesson.', formula: 'M = \\frac{d\\,a^{3}N_{A}}{z}, \\qquad a = \\sqrt[3]{\\frac{zM}{d\\,N_{A}}}, \\qquad z = \\frac{d\\,a^{3}N_{A}}{M}' },
      { label: 'Audit the units', explanation: 'Grams over cubic centimetres is the definition of g cm⁻³; the formula returns exactly the unit the balance quotes, which is the final proof the bookkeeping is honest.', formula: 'd = \\frac{\\text{g}}{\\text{cm}^{3}} = \\text{g\\,cm}^{-3}' },
    ], result: 'd = zM/(a³NA) — cell mass z·M ÷ NA in grams over cell volume a³ in cm³, the pm→cm ladder run before cubing; reverse reads: M = d·a³·NA ÷ z, a = cube root of zM ÷ (d·NA), z = d·a³·NA ÷ M.' },
    { kind: 'callout', tone: 'insight', title: 'One law, four unknowns — the examination’s favourite engine', text: 'The master formula has four symbols and one equals sign, so any three inputs determine the fourth: density forward (d), molar mass in reverse (M), the edge back-computed (a), the occupancy checked (z). Examiners serve the same ledger in all four costumes, and a student who memorises only the forward costume forfeits three-quarters of the marks. The discipline that unlocks every direction is the same two-move ritual: convert the edge to centimetres before cubing, and multiply or divide by z only AFTER deciding what one cell carries. With those two habits fixed, this is not four formulas but one — and the same one the defect, doping and nanoscience lessons downstream will quietly reuse.' },
    { kind: 'heading', text: 'The Forward Walk: Density from the Cell' },
    { kind: 'para', text: 'The anchor register for the whole lesson is the salt already sitting in the chapter’s ledger: rock salt itself. Sodium chloride crystallizes with the chloride ions in a face-centred cubic array and the sodium ions slipped into every octahedral hole — the 6:6 structure the radius-ratio lesson won from the 0.525 window. Count the occupants: 4 chloride on the fcc lattice, 4 sodium in the holes, z = 4 formula units per cell. The edge is a = 564 pm, measured crystallographically; the molar mass is M = 58.44 g mol⁻¹. Three inputs, one law, and the walk is the worked register below: convert the edge, cube it, price the cell mass from z and M, divide. Nothing in the walk is new — every move is the 7.1 contribution census or the 7.2 arithmetic — but the verdict is a property the balance can check, which is what makes the census testable rather than merely tidy.' },
    { kind: 'example', title: 'The NaCl walk — density from a = 564 pm, z = 4, M = 58.44', steps: [
      'Read off the census: rock salt carries z = 4 formula units per cell — 4 Cl⁻ on the fcc array and 4 Na⁺ in the octahedral holes (the 7.5 count) — with a = 564 pm and M = 58.44 g mol⁻¹.',
      'Run the pm→cm ladder first: a = 564 pm = 564 × 10⁻¹⁰ cm = 5.64×10⁻⁸ cm — cubing before converting would wreck every digit that follows.',
      'Volume: a³ = (5.64×10⁻⁸)³ = 1.794×10⁻²² cm³ — the cell’s volume in the units density is quoted in.',
      'Mass: zM ÷ NA = (4 × 58.44) ÷ 6.022×10²³ = 233.76 ÷ 6.022×10²³ = 3.882×10⁻²² g — the balance-side of one cell.',
      'Divide: d = 3.882×10⁻²² g ÷ 1.794×10⁻²² cm³ — grams landing on cubic centimetres, no patching needed.',
      'Verdict: d = 2.165 g cm⁻³ on the register, bracketed by the measured 2.16–2.17 g cm⁻³ band — the crystal weighs out exactly as its cell arithmetic says.',
    ], answer: 'd = 2.165 g cm⁻³ — the forward walk from a = 564 pm, z = 4, M = 58.44 g mol⁻¹, bracketed by the measured band 2.16–2.17 g cm⁻³' },
    { kind: 'para', text: 'The verdict seats the lesson: d = 2.165 g cm⁻³, and a real crystal of rock salt on a real balance reads between 2.16 and 2.17 g cm⁻³ — the arithmetic brackets the measurement, which is the strongest agreement the census can earn. The figure below draws the walk as four stations; note where the discipline lives. Station 1 is the unit ladder, and it comes FIRST because cubing is unforgiving: an edge carried as 564 instead of 5.64×10⁻⁸ cm poisons a³ by a factor of 10³⁰. Station 3 assembles the cell mass from the occupancy — 4 formula units × 58.44 g mol⁻¹ ÷ 6.022×10²³ — and it is the step where the 7.1 counting finally touches the balance. Station 4 divides mass by volume and the units land as g cm⁻³ with nothing patched at the end. One more cross-check, borrowed from the defect lesson: dividing the verdict by the molar mass and multiplying by NA prices 2.23×10²² ion pairs per cubic centimetre — the very census the 7.3 defect arithmetic stood on.' },
    { kind: 'figure', caption: 'the NaCl walk to 2.165: four numbered stations — 564 pm to 5.64×10⁻⁸ cm, a³ = 1.794×10⁻²² cm³, cell mass 3.882×10⁻²² g from z = 4 and M = 58.44, then the division — with the measured band 2.16–2.17 g cm⁻³ bracketing the verdict.', svg: fphys7H(680, 410, 'The sodium chloride density walk drawn as four numbered stations from edge conversion to the density verdict', [
      t7h(340, 24, 'the NaCl walk — 564 pm, z = 4, M = 58.44 → the density', 15, f7H.ink, 'middle', '700'),
      b7h(36, 56, 296, 86, f7H.white, f7H.sep, 8),
      c7h(58, 78, 11, f7H.panel, f7H.teal, 2),
      t7h(58, 82.5, '1', 12, f7H.ink, 'middle', '700'),
      t7h(80, 82, 'edge → centimetres', 12.5, f7H.tealInk, 'start', '700'),
      t7h(56, 106, 'a = 564 pm = 5.64×10⁻⁸ cm', 12.5, f7H.ink, 'start', '700'),
      t7h(56, 126, '1 pm = 10⁻¹⁰ cm — the ladder first, always', 11.5, f7H.amber, 'start'),
      b7h(348, 56, 296, 86, f7H.white, f7H.sep, 8),
      c7h(370, 78, 11, f7H.panel, f7H.teal, 2),
      t7h(370, 82.5, '2', 12, f7H.ink, 'middle', '700'),
      t7h(392, 82, 'cube the edge — cell volume', 12.5, f7H.tealInk, 'start', '700'),
      t7h(368, 106, 'a³ = (5.64×10⁻⁸)³ = 1.794×10⁻²² cm³', 12.5, f7H.ink, 'start', '700'),
      t7h(368, 126, 'the volume must carry cm³ units', 11.5, f7H.amber, 'start'),
      b7h(36, 168, 296, 86, f7H.white, f7H.sep, 8),
      c7h(58, 190, 11, f7H.panel, f7H.teal, 2),
      t7h(58, 194.5, '3', 12, f7H.ink, 'middle', '700'),
      t7h(80, 194, 'mass of one cell: z × M ÷ NA', 12.5, f7H.tealInk, 'start', '700'),
      t7h(56, 218, '233.76 ÷ 6.022×10²³ = 3.882×10⁻²² g', 12.5, f7H.ink, 'start', '700'),
      t7h(56, 238, 'z = 4 formula units per rock-salt cell', 11.5, f7H.amber, 'start'),
      b7h(348, 168, 296, 86, f7H.white, f7H.sep, 8),
      c7h(370, 190, 11, f7H.panel, f7H.teal, 2),
      t7h(370, 194.5, '4', 12, f7H.ink, 'middle', '700'),
      t7h(392, 194, 'divide mass by volume', 12.5, f7H.tealInk, 'start', '700'),
      t7h(368, 218, 'd = cell mass ÷ cell volume', 12.5, f7H.ink, 'start', '700'),
      t7h(368, 238, 'grams landing on cubic centimetres', 11.5, f7H.amber, 'start'),
      a7h(334, 99, 346, 99, f7H.mid, 2),
      a7h(184, 144, 184, 166, f7H.mid, 2),
      a7h(496, 144, 496, 166, f7H.mid, 2),
      a7h(334, 211, 346, 211, f7H.mid, 2),
      b7h(60, 282, 560, 56, f7H.panel, f7H.teal, 8),
      t7h(340, 306, 'verdict: d = 2.165 g cm⁻³', 15, f7H.ink, 'middle', '700'),
      t7h(340, 326, 'the measured density of rock salt, 2.16–2.17 g cm⁻³, brackets the walk', 11.5, f7H.tealInk, 'middle'),
      t7h(340, 366, 'the same walk served OpenStax’s metals: alpha-Po 9.16 (sc), Ca 1.53 (fcc), Ag 10.5 (fcc)', 12, f7H.ink, 'middle'),
      t7h(340, 388, 'only z and a change — the ledger never does', 11.5, f7H.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The metals walk the same road with different z, and the published registers are worth quoting because they are this lesson in its book costume. OpenStax’s Example 10.14 takes alpha-polonium: simple cubic, a = 336 pm, z = 1; the cell mass works out to 3.47×10⁻²² g, the volume to 3.79×10⁻²³ cm³, and the density to 9.16 g cm⁻³ — with the pm→cm conversion note printed in the book itself. Example 10.15 takes calcium: face-centred, a = 558.8 pm, z = 4; cell mass 2.662×10⁻²² g, volume 1.745×10⁻²² cm³, density 1.53 g cm⁻³. Silver’s check-your-learning runs the fcc cell at a = 409 pm and lands at 10.5 g cm⁻³. And the falsification register that closed the 7.2 lesson — nickel would read 2.23 g cm⁻³ IF it were simple cubic, against a measured 8.90, so it is not — is this very formula used as a lie detector. The table below stacks the chapter’s worked registers in one grid.' },
    { kind: 'table', caption: 'the chapter’s worked-density census: the ionic anchor (NaCl), the three molar-mass recoveries (Nb, Al, Au) and the two edge back-computations (Ca, Ag) — every verdict inside rounding of its register', head: ['substance', 'structure', 'a (pm)', 'z per cell', 'the inputs', 'the verdict'], rows: [
      ['NaCl', 'rock salt, 6:6', '564', '4 formula units', 'M = 58.44 g mol⁻¹', 'd = 2.165 g cm⁻³'],
      ['Nb', 'bcc', '330', '2 atoms', 'd = 8.55 g cm⁻³', 'M = 92.5 (register ~93, true 92.91)'],
      ['Al', 'fcc (ccp)', '405', '4 atoms', 'd = 2.72 g cm⁻³', 'M = 27.2 (true 26.98)'],
      ['Au', 'fcc (ccp)', '407', '4 atoms', 'd = 19.3 g cm⁻³', 'M = 195.9 (register 197.0)'],
      ['Ca', 'fcc (ccp)', 'back-computed', '4 atoms', 'd = 1.53 g cm⁻³, M = 40.078', 'a ≈ 558.6 pm (register 558.8)'],
      ['Ag', 'fcc (ccp)', 'back-computed', '4 atoms', 'd = 10.5 g cm⁻³, M = 107.868', 'a ≈ 409.5 pm (register 409)'],
    ] },
    { kind: 'para', text: 'Read the table by its z column and it teaches the lesson’s quiet moral: the formula is one, but the census is local. The three cubic metal cells carry z = 1, 2 and 4 — counted from the corner (1/8), face (1/2) and body (1) shares of the 7.1 grammar — while rock salt carries 4 formula units because the fcc anion array plus the octahedral-hole cations happen to seat four Na⁺Cl⁻ pairs per cell. Nickel’s falsification (2.23 against 8.90) shows what happens when z is guessed instead of counted: the wrong z is off by a factor of 4, and the density verdict misses the truth by the same factor — that is the whole detection mechanism. No examination can catch a student who carries the wrong z with confident consistency; only the measured density can. The census is checked against the balance, or it is not checked at all.' },
    { kind: 'callout', tone: 'warn', title: 'The three classic slips of the forward walk', text: 'Slip one: cubing before converting. An edge of 564 pm cubed as “564³” carries units of pm³, and the verdict that falls out is smaller than the truth by 10³⁰ — the single most expensive omission in the chapter. Slip two: guessing z. Rock salt is NOT z = 2 because its formula holds two ions; it is z = 4 because four formula units occupy one cell. Niobium is not z = 8 because bcc shows eight corners; it is z = 2 after the 1/8 shares are taken. Slip three: abandoning the units midway — the verdict must emerge as grams over cubic centimetres with nothing patched at the end; if the units do not come out as g cm⁻³, an earlier station is wrong and the walk must be re-run, not the unit “fixed”. Three slips, one cure: ladder first, census counted, units carried.' },
    { kind: 'heading', text: 'The Reverse Walk: Molar Mass from the Cell' },
    { kind: 'para', text: 'Turn the formula around and it becomes an identification engine. Solve $d = \\frac{zM}{a^{3}N_{A}}$ for the molar mass: $M = \\frac{d\\,a^{3}N_{A}}{z}$. Every symbol on the right is measurable without knowing the metal’s name — the density from the balance, the edge from X-ray diffraction, z from the structure the same diffraction photographs reveal. A mole of cells weighs d × a³ × NA grams (the balance-side scaled to Avogadro’s census), and one cell carries z atoms, so the quotient is the atomic mass. This is not a classroom trick; it is close to how the first crystallographers actually cross-checked atomic masses against crystal densities, and it remains the standard “unknown metal” register on examinations: a density, an edge, a structure type, and the question “which metal is this?”. The next three registers run the engine on three metals the chapter has already met — one body-centred, two close-packed — and each verdict lands within rounding of the periodic table.' },
    { kind: 'para', text: 'Niobium first, the body-centred case. Inputs: a = 330 pm, d = 8.55 g cm⁻³, and z = 2 because the bcc census counts 8 × 1/8 from the corners plus 1 wholly inside. The walk: a = 3.30×10⁻⁸ cm, so a³ = 3.594×10⁻²³ cm³; the cell mass is d × a³ = 8.55 × 3.594×10⁻²³ = 3.07×10⁻²² g; a mole of cells weighs 3.07×10⁻²² × 6.022×10²³ = 185.0 g; and since one cell carries 2 atoms, M = 185.0 ÷ 2 = 92.5 g mol⁻¹. The periodic table reads 92.91 for niobium and the school register rounds to ~93 — the walk’s 92.5 sits inside a rounding hair of both. That closing comparison is the honest-rounding habit in action: three-digit inputs (330 pm, 8.55) cannot manufacture a fourth digit of truth, so the verdict is quoted at the precision the inputs earned and the identification is accepted, not “corrected”.' },
    { kind: 'figure', caption: 'the reverse-M walk as bars on one scale: Nb 92.5 (bcc, z = 2), Al 27.2 (fcc, z = 4) and Au 195.9 (fcc, z = 4) — each recovered from nothing but a density, an edge and a counted occupancy, each inside rounding of its periodic-table value.', svg: fphys7H(680, 400, 'Reverse walk bar chart recovering molar masses of niobium, aluminium and gold from densities and cell edges', [
      t7h(340, 24, 'the reverse walk — M = d × a³ × NA ÷ z, three metals', 15, f7H.ink, 'middle', '700'),
      t7h(340, 46, 'density and edge measured, molar mass recovered — the identification engine', 12, f7H.tealInk, 'middle', '700'),
      t7h(30, 70, 'Nb · bcc · a = 330 pm · d = 8.55', 11.5, f7H.ink, 'start', '700'),
      b7h(150, 74, 171, 24, f7H.teal, f7H.tealInk, 4),
      t7h(330, 91, 'M = 92.5 g mol⁻¹', 12.5, f7H.tealInk, 'start', '700'),
      t7h(150, 114, 'register ~93 · true 92.91 — the honest rounding read', 11, f7H.amber, 'start'),
      t7h(30, 140, 'Al · fcc · a = 405 pm · d = 2.72', 11.5, f7H.ink, 'start', '700'),
      b7h(150, 144, 50, 24, f7H.mid, f7H.tealInk, 4),
      t7h(210, 161, 'M = 27.2 g mol⁻¹', 12.5, f7H.tealInk, 'start', '700'),
      t7h(150, 184, 'true 26.98 — inside 1% with three-digit inputs', 11, f7H.amber, 'start'),
      t7h(30, 210, 'Au · fcc · a = 407 pm · d = 19.3', 11.5, f7H.ink, 'start', '700'),
      b7h(150, 214, 362, 24, f7H.amber, f7H.orange, 4),
      t7h(522, 231, 'M = 195.9 g mol⁻¹', 12.5, f7H.orange, 'start', '700'),
      t7h(150, 254, 'register 197.0 — the 0.55% gap is the rounding of the three-digit inputs', 11, f7H.amber, 'start'),
      b7h(40, 292, 600, 66, f7H.panel, f7H.teal, 8),
      t7h(340, 316, 'Nb 92.5 (bcc, z = 2) · Al 27.2 (fcc, z = 4) · Au 195.9 (fcc, z = 4)', 13, f7H.ink, 'middle', '700'),
      t7h(340, 340, 'one law in reverse: the cell’s geometry and the balance agree on the periodic table', 12, f7H.tealInk, 'middle'),
      t7h(340, 374, 'bar lengths share one scale (1.85 px per g mol⁻¹) — gold runs the frame, aluminium barely leaves the gate', 11.5, f7H.ink, 'middle'),
    ]) },
    { kind: 'para', text: 'Aluminium runs the close-packed case: fcc (ccp), a = 405 pm, d = 2.72 g cm⁻³, z = 4 (8 × 1/8 plus 6 × 1/2). The walk: a³ = (4.05×10⁻⁸)³ = 6.643×10⁻²³ cm³; cell mass = 2.72 × 6.643×10⁻²³ = 1.807×10⁻²² g; a mole of cells = 1.807×10⁻²² × 6.022×10²³ = 108.8 g; M = 108.8 ÷ 4 = 27.2 g mol⁻¹. The periodic table reads 26.98 — a gap of 0.8%, larger than niobium’s, and instructive because of WHERE it lives: an edge quoted to three digits (405 pm) carries a rounding of up to 0.05%, and cubing triples it, while the density 2.72 adds its own three-digit slack. The bars in the figure above make the three verdicts comparable at a glance — gold’s bar runs the width of the frame, niobium’s reaches half, aluminium’s barely leaves the gate — one scale, three metals, one law.' },
    { kind: 'para', text: 'Gold closes the trio and stresses the honesty note hardest. Inputs: fcc, a = 407 pm, d = 19.3 g cm⁻³, z = 4. The walk: a³ = (4.07×10⁻⁸)³ = 6.742×10⁻²³ cm³; cell mass = 19.3 × 6.742×10⁻²³ = 1.301×10⁻²¹ g; a mole of cells = 1.301×10⁻²¹ × 6.022×10²³ = 783.6 g; M = 783.6 ÷ 4 = 195.9 g mol⁻¹. The register reads 197.0 — the walk is 0.55% light. The temptation is to “fix” the verdict toward the table value; the discipline is to locate the gap instead: d = 19.3 is quoted to three significant figures (its next digit alone can move the verdict by roughly 0.3%), and the edge 407 pm rounds in the same band. Quote 195.9, name gold, and record the residual as rounding — the identification was never in doubt at half a per cent. Three walks, three verdicts inside one per cent: the reverse engine works.' },
    { kind: 'callout', tone: 'historical', title: 'From a hypothesis about gases to the X-ray ruler', text: 'The ledger this lesson walks rests on two centuries of scaffolding. Avogadro’s 1811 hypothesis — equal volumes of gas hold equal numbers of molecules — made the very idea of a fixed Avogadro number thinkable, and Cannizzaro’s campaign after the 1860 Karlsruhe Congress used it to sort the atomic masses into the modern periodic table. But the unit cell itself stayed invisible until 1912, when von Laue’s X-rays diffracted through a copper sulphate crystal, and the Braggs — father and son, Nobel Prize 1915 — turned the diffraction pattern into a ruler for a. Once the edge could be MEASURED, the density formula ran in every direction, and crystal-density arithmetic became one of the classic routes to measuring Avogadro’s number itself. Every verdict in this lesson — 92.5, 27.2, 195.9 — is that history compressed into one division.' },
    { kind: 'heading', text: 'Counting Cells: the Census of a Weighed Sample' },
    { kind: 'para', text: 'One more direction remains, and it is the one students underestimate: from the balance to the CELLS. Given any weighed sample of a known crystal, the census of its unit cells is three moves down the mole ladder — the funnel the figure below draws for 1.00 g of sodium chloride. Divide by the molar mass: 1.00 ÷ 58.44 = 1.711×10⁻² mol. Multiply by Avogadro’s number: 1.711×10⁻² × 6.022×10²³ = 1.03×10²² formula units, each a Na⁺Cl⁻ pair. Then divide by the occupancy, because the rock-salt cell carries four formula units, not one: 1.03×10²² ÷ 4 = 2.58×10²¹ unit cells. That last division is the step most often skipped, and it is exactly the move the nickel falsification warns about in reverse: the cell’s occupancy decides what “per cell” means, whether the occupant is an atom (z = 1, 2 or 4) or a formula unit (z = 4 here).' },
    { kind: 'figure', caption: 'the unit-cell census of 1.00 g of NaCl: ÷ 58.44 → 1.711×10⁻² mol, × 6.022×10²³ → 1.03×10²² formula units, ÷ 4 per rock-salt cell → 2.58×10²¹ unit cells, with the four-formula-units-per-cell geometry drawn at the right.', svg: fphys7H(680, 400, 'Census funnel from one gram of sodium chloride down to unit cells with a drawn rock salt cube panel', [
      t7h(340, 24, 'the census of 1.00 g of NaCl — from the balance to the cells', 15, f7H.ink, 'middle', '700'),
      b7h(60, 52, 340, 54, f7H.white, f7H.sep, 8),
      c7h(82, 74, 11, f7H.panel, f7H.teal, 2),
      t7h(82, 78.5, '1', 12, f7H.ink, 'middle', '700'),
      t7h(104, 70, 'weigh: 1.00 g of NaCl', 12.5, f7H.ink, 'start', '700'),
      t7h(104, 90, 'the balance side of the ledger', 11, f7H.amber, 'start'),
      a7h(230, 108, 230, 122, f7H.teal, 2),
      b7h(60, 124, 340, 54, f7H.white, f7H.sep, 8),
      c7h(82, 146, 11, f7H.panel, f7H.teal, 2),
      t7h(82, 150.5, '2', 12, f7H.ink, 'middle', '700'),
      t7h(104, 142, '÷ 58.44 g mol⁻¹ → 1.711×10⁻² mol', 12.5, f7H.ink, 'start', '700'),
      t7h(104, 162, 'the mole ladder, run downward', 11, f7H.amber, 'start'),
      a7h(230, 180, 230, 194, f7H.teal, 2),
      b7h(60, 196, 340, 54, f7H.white, f7H.sep, 8),
      c7h(82, 218, 11, f7H.panel, f7H.teal, 2),
      t7h(82, 222.5, '3', 12, f7H.ink, 'middle', '700'),
      t7h(104, 214, '× 6.022×10²³ → 1.03×10²² formula units', 12.5, f7H.ink, 'start', '700'),
      t7h(104, 234, 'Avogadro’s exchange rate', 11, f7H.amber, 'start'),
      a7h(230, 252, 230, 266, f7H.teal, 2),
      b7h(60, 268, 340, 54, f7H.white, f7H.sep, 8),
      c7h(82, 290, 11, f7H.panel, f7H.teal, 2),
      t7h(82, 294.5, '4', 12, f7H.ink, 'middle', '700'),
      t7h(104, 286, '÷ 4 per cell → 2.58×10²¹ unit cells', 12.5, f7H.ink, 'start', '700'),
      t7h(104, 306, 'the rock-salt cell carries 4 formula units', 11, f7H.amber, 'start'),
      b7h(430, 52, 220, 270, f7H.panel, f7H.teal, 8),
      t7h(540, 76, 'one rock-salt cell', 12.5, f7H.tealInk, 'middle', '700'),
      b7h(492, 88, 90, 90, f7H.panel2, f7H.tealInk, 2),
      l7h(468, 110, 492, 88, f7H.tealInk, 1.6),
      l7h(558, 110, 582, 88, f7H.tealInk, 1.6),
      l7h(468, 200, 492, 178, f7H.tealInk, 1.6),
      l7h(558, 200, 582, 178, f7H.tealInk, 1.6),
      b7h(468, 110, 90, 90, f7H.white, f7H.tealInk, 2),
      d7h(478, 120, f7H.orange),
      d7h(548, 120, f7H.orange),
      d7h(478, 190, f7H.orange),
      d7h(548, 190, f7H.orange),
      d7h(513, 155, f7H.teal),
      t7h(540, 226, '4 Na⁺Cl⁻ pairs sit in it', 11.5, f7H.ink, 'middle'),
      t7h(540, 246, 'so cells = pairs ÷ 4', 11.5, f7H.tealInk, 'middle', '700'),
      t7h(540, 270, 'and pairs = mass ÷ M × NA', 11.5, f7H.ink, 'middle'),
      t7h(540, 290, 'the whole census in two divisions', 11.5, f7H.amber, 'middle'),
      b7h(60, 344, 590, 40, f7H.panel2, f7H.amber, 8),
      t7h(355, 369, '1.00 g of NaCl = 1.03×10²² formula units = 2.58×10²¹ unit cells', 13, f7H.ink, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'The census scales honestly in both directions, which is why it powers the whole chapter. Per cubic centimetre: the verdict d = 2.165 g cm⁻³ says 1 cm³ of rock salt carries 2.165 ÷ 58.44 × 6.022×10²³ = 2.23×10²² ion pairs — the exact census the defect lesson (7.3) stood on when it priced 2.23×10¹⁷ cation vacancies per cm³ at a 10⁻⁵ vacancy fraction, and 2.2×10⁷ Schottky pairs at one-in-10¹⁵. Per gram: the 2.58×10²¹ cells of the funnel above. Per doping level: the semiconductor lesson ahead (7.4) runs the identical engine on silicon — 2.33 g cm⁻³ ÷ 28.09 g mol⁻¹ × 6.022×10²³ = 5.0×10²² atoms per cm³ — and every donor concentration in that lesson is a fraction OF this base. The density formula is quietly the chapter’s unit converter: grams to cells, cells to atoms, atoms to vacancies, vacancies to properties. And the census is per MASS, not per crystal: crush the sample, powder it, dissolve it — the count does not blink, because it tracks amount of substance, not shape. That invariance is what makes the census usable; when an examination quotes “a 1.00 g sample”, the funnel — ÷ M, × NA, ÷ z — is already the answer’s skeleton, and every extra fact (a doping fraction, a vacancy rate) is one multiplication on top.' },
    { kind: 'heading', text: 'The Edge Back-Computation' },
    { kind: 'para', text: 'The third direction answers the examination’s most elegant question: what if the X-ray measurement is missing? Solve the master law for the edge: $a = \\sqrt[3]{\\frac{zM}{d\\,N_{A}}}$ — the numerator assembled from the occupancy and the periodic table, the denominator from the balance alone. The physical picture is worth pausing on: zM ÷ NA is the mass of one cell computed on paper; dividing by the density converts that mass into a volume, the same divide the balance would perform; and the cube root converts the cubic volume back into the edge that generated it. Every input except the crystallographic one is an ordinary laboratory property — and the crystallographic one is exactly what falls out. The chapter’s own registers make the classic pair: calcium and silver, both face-centred, both with densities already on the table, both edges recovered to within a rounding hair of the X-ray values the 7.2 lesson pinned.' },
    { kind: 'para', text: 'Calcium’s walk, station by station — the solution figure in the exercise set below draws the same ledger. Inputs: fcc (ccp), z = 4, M = 40.078 g mol⁻¹, d = 1.53 g cm⁻³ — the very register OpenStax’s Example 10.15 built forward. Assemble the numerator: zM = 4 × 40.078 = 160.312. Build the denominator: d × NA = 1.53 × 6.022×10²³ = 9.214×10²³. Divide: a³ = 160.312 ÷ 9.214×10²³ = 1.740×10⁻²² cm³. Cube root: a ≈ 558.6 pm. The OpenStax forward register reads a = 558.8 pm — agreement inside 0.1%, the gap being nothing but the rounding of d = 1.53, whose next digit moves the verdict by a few tenths of a picometre on its own. Then close the loop with the 7.2 geometry: the fcc contact relation r = a ÷ 2√2 applied to the forward edge returns r ≈ 197.6 pm — the exact radius the 7.2 lesson pinned. Density, edge and radius: three censuses, one consistent crystal.' },
    { kind: 'para', text: 'Silver’s walk is the companion read. Inputs: fcc, z = 4, M = 107.868 g mol⁻¹, d = 10.5 g cm⁻³ — the density OpenStax’s check-your-learning handed over. Assemble: zM = 4 × 107.868 = 431.472. Denominator: 10.5 × 6.022×10²³ = 6.323×10²⁴. Divide: a³ = 6.823×10⁻²³ cm³. Cube root: a ≈ 409.5 pm, against the 7.2 register a = 409 pm — the same crystal seen from the balance side and the X-ray side, agreeing within the rounding the three-digit density allows. Feed the verdict into the contact relation and r = a ÷ 2√2 returns about 145 pm, the read the 7.2 lesson pinned as 144.6 pm from the forward edge. The examination pattern is exactly this pair: a density and a structure on the question paper, an identity and an edge on the answer sheet — and the guard rails are the ones this lesson has drilled all along: ladder before cube, z counted not guessed, verdicts quoted at the precision the inputs earned.' },
    { kind: 'callout', tone: 'warn', title: 'Cube-root slips: the reverse walk’s own traps', text: 'The back-computation fails in characteristic ways, and each failure has a signature. Slip one: forgetting z in the numerator — cube-rooting M ÷ (d × NA) instead of zM ÷ (d × NA) returns an edge short by the cube root of 4, about 37% for a face-centred crystal, a discrepancy no rounding can excuse. Slip two: mishandling the units at the root — a³ computed from zM ÷ (d × NA) lands in cm³, so the cube root is a length in centimetres; multiplying by 10¹⁰ converts to picometres AFTER the root, never before. Slip three: quoting the verdict beyond its inputs — three-digit densities cannot license four-digit edges; 558.6 pm is a register verdict, not a promise about the fifth decimal. Check every back-computation by running it forward: an edge that refuses to reproduce the given density within rounding is announcing a slip.' },
    { kind: 'heading', text: 'The Ledger Sealed' },
    { kind: 'para', text: 'Seal the ledger by walking it once in every direction, because the formula only becomes an instrument when all four roads are open. Forward: density from the cell — 2.165 for rock salt, 9.16 for alpha-polonium, 1.53 for calcium. Reverse: molar mass from the cell — 92.5 for niobium, 27.2 for aluminium, 195.9 for gold, each inside rounding of the periodic table. Back-computation: the edge from the balance — 558.6 pm for calcium, 409.5 pm for silver, each against its X-ray register. Census: cells from the balance — 2.58×10²¹ in a gram of rock salt, 1.03×10²² formula units beneath them. The habits that make it all hold are three, and they are short: run the pm→cm ladder before cubing; count z from the structure, never from the formula; quote verdicts at the precision the inputs earned. The next lesson shrinks this same cube arithmetic to the nanoscale, where a 1 nm crystal owns so little volume that surface atoms crowd out bulk ones — and the surface-to-volume census, 6 ÷ L per centimetre of edge, is this lesson’s geometry wearing a smaller ruler. The balance, meanwhile, stays on the bench: it was never measuring the crystal, only agreeing with it.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'In the master formula d = zM/(a³NA), the symbol z counts —',
        options: ['the number of atoms (or formula units) packed into ONE unit cell — counted from the structure, never guessed', 'the number of unit cells contained in one gram of the crystal', 'the coordination number of the lattice — 6, 8 or 12', 'the charge carried by the ions in the formula unit'],
        answer: 0,
        explain: 'z is the occupancy census of one cell: 1 for simple cubic, 2 for bcc, 4 for fcc (ccp), and 4 formula units for rock salt (option A). Option B confuses z with the cell census of a weighed sample (the 2.58×10²¹ walk); option C is the coordination number, a different census entirely; option D is the ionic charge, which sits inside M through the formula mass. Getting z wrong wrecks every direction of the ledger, which is exactly why the nickel simple-cubic falsification (2.23 against 8.90) works at all.' },
      { q: 'A unit-cell edge is quoted as a = 405 pm. Before it can be cubed in a density walk, it must be rewritten as —',
        options: ['405 × 10⁻⁷ cm', '4.05 × 10⁻⁷ cm', '4.05 × 10⁻⁸ cm — 1 pm = 10⁻¹⁰ cm, so 405 pm = 405 × 10⁻¹⁰ cm', '4.05 × 10⁻¹⁰ cm'],
        answer: 2,
        explain: 'The pm→cm ladder is the first station of every walk: 1 pm = 10⁻¹⁰ cm, so 405 pm = 405 × 10⁻¹⁰ = 4.05 × 10⁻⁸ cm (option C). Option A drops two powers of ten; option B keeps only one; option D treats picometres as if they were femtometres. Skip the ladder and a³ carries the error cubed — a factor of 10³⁰ in the worst slip — which is why OpenStax annotates its own Example 10.15 with the conversion note printed beside the cube.' },
      { q: 'A metal crystallizes in a body-centred cubic lattice. The z to carry into the density walk is —',
        options: ['2 — 8 corner atoms each shared by 8 cells, plus 1 body-centre atom wholly inside', '4 — as in every cubic metal cell', '8 — one per corner, all counted whole', '1 — only the body-centre atom belongs to the cell'],
        answer: 0,
        explain: 'The 7.1 contribution census: bcc carries 8 × 1/8 = 1 atom from the corners plus the body-centre atom, for z = 2 (option A). Option C counts corner atoms without their 1/8 shares; option D ignores the corners; option B is the fcc census (8 × 1/8 + 6 × 1/2 = 4). Since z feeds the ledger as a multiplier, an occupancy slip moves the recovered molar mass by a whole factor — the difference between niobium at 92.5 and a nonsense 46.25 or 185.' },
      { q: 'Niobium is bcc with a = 330 pm and d = 8.55 g cm⁻³. The reverse walk M = d × a³ × NA ÷ z lands at —',
        options: ['92.5 g mol⁻¹ — against the register’s ~93 and niobium’s true 92.91, an honest rounding read', '185 g mol⁻¹ — the cell census forgotten, z never divided out', '46.25 g mol⁻¹ — z applied twice', '2.165 g mol⁻¹ — the NaCl verdict carried into the wrong register'],
        answer: 0,
        explain: 'a = 3.30×10⁻⁸ cm, a³ = 3.594×10⁻²³ cm³; d × a³ = 3.07×10⁻²² g per cell; × 6.022×10²³ = 185.0 g per mole of cells; ÷ z = 2 → 92.5 (option A), inside rounding of the true 92.91. Option B stops one division early — 185 is the mass of a mole of CELLS, not of a mole of atoms; option C divides by 4 as if niobium were face-centred; option D quotes the rock-salt density verdict as a molar mass. The register quotes ~93; both readings carry the same physics.' },
      { q: 'A 1.00 g sample of NaCl (M = 58.44 g mol⁻¹, rock-salt structure) is crushed from a single crystal to powder. Its census of unit cells is —',
        options: ['1.03×10²² — the formula units themselves', '2.58×10²¹ — the formula units ÷ 4, one rock-salt cell per four Na⁺Cl⁻ pairs', '6.022×10²³ — a full mole of cells, whatever the mass', '2.23×10²² — the per-cm³ census, quoted per gram'],
        answer: 1,
        explain: 'The funnel runs ÷ M, × NA, ÷ z: 1.00 ÷ 58.44 = 1.711×10⁻² mol; × 6.022×10²³ = 1.03×10²² formula units; ÷ 4 = 2.58×10²¹ unit cells (option B). Option A stops at the pairs and forgets that each rock-salt cell carries four; option C is Avogadro’s number itself, a per-mole census, not a per-gram one; option D quotes the per-cubic-centimetre pair census (2.165 ÷ 58.44 × 6.022×10²³) against a gram sample. Crushing changes nothing: the census is per mass, not per crystal.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Rock salt (NaCl) crystallizes in the rock-salt structure with cell edge a = 564 pm, z = 4 formula units per cell and M = 58.44 g mol⁻¹. Walk the master formula forward and compute the density of NaCl in g cm⁻³.',
          solution: ['Convert the edge first: 1 pm = 10⁻¹⁰ cm, so a = 564 pm = 5.64×10⁻⁸ cm — the pm→cm ladder before anything is cubed.', 'Cube for the cell volume: a³ = (5.64×10⁻⁸)³ = 1.794×10⁻²² cm³.', 'Price the cell mass from the census: zM ÷ NA = (4 × 58.44) ÷ 6.022×10²³ = 233.76 ÷ 6.022×10²³ = 3.882×10⁻²² g.', 'Divide mass by volume: d = 3.882×10⁻²² g ÷ 1.794×10⁻²² cm³ — grams landing on cubic centimetres, the units already honest.', 'Seat the verdict on the register: d = 2.165 g cm⁻³, with the measured density of rock salt, 2.16–2.17 g cm⁻³, bracketing the walk.'],
          answer: 'd = 2.165 g cm⁻³ (register verdict; the measured band 2.16–2.17 g cm⁻³ brackets it)' },
        { q: 'Using the same NaCl register (M = 58.44 g mol⁻¹, z = 4 formula units per rock-salt cell), count the formula units and the unit cells in a 1.00 g sample, and cross-check the count through the density.',
          solution: ['Convert mass to moles: 1.00 ÷ 58.44 = 1.711×10⁻² mol of NaCl.', 'Exchange moles for formula units: 1.711×10⁻² × 6.022×10²³ = 1.03×10²² Na⁺Cl⁻ pairs.', 'Divide by the occupancy: each rock-salt cell carries z = 4 formula units, so the cells number 1.03×10²² ÷ 4 = 2.58×10²¹.', 'Cross-check by density: 1.00 g occupies 1.00 ÷ 2.165 = 0.462 cm³, and the per-cm³ census (2.165 ÷ 58.44 × 6.022×10²³ ÷ 4 ≈ 5.58×10²¹ cells per cm³) × 0.462 cm³ returns 2.58×10²¹ — the two routes agree.', 'State the invariance: crushing the crystal changes nothing — the census is per mass, not per crystal shape.'],
          answer: '1.03×10²² formula units and 2.58×10²¹ unit cells in 1.00 g of NaCl, confirmed through the density route' },
      ] },
      { level: 'L3', questions: [
        { q: 'Aluminium crystallizes in the fcc (ccp) structure with cell edge a = 405 pm and density d = 2.72 g cm⁻³. Run the reverse walk to recover the molar mass of aluminium and compare it honestly with the periodic table.',
          solution: ['Edge to centimetres first: a = 405 pm = 4.05×10⁻⁸ cm, so a³ = 6.643×10⁻²³ cm³.', 'Cell mass from the balance: d × a³ = 2.72 × 6.643×10⁻²³ = 1.807×10⁻²² g — one cell weighed without weighing it.', 'Scale to a mole of cells: 1.807×10⁻²² × 6.022×10²³ = 108.8 g — the mass of 4 Avogadro aluminium atoms.', 'Divide out the occupancy: M = 108.8 ÷ 4 (fcc, z = 4) = 27.2 g mol⁻¹.', 'Compare honestly: the periodic table reads 26.98 — the 0.8% gap is the rounding of the three-digit inputs d = 2.72 and a = 405, not new physics, so the identification stands at the precision earned.'],
          answer: 'M = 27.2 g mol⁻¹ against the true 26.98 g mol⁻¹ — aluminium confirmed, the gap being input rounding' },
        { q: 'Silver is fcc with z = 4, M = 107.868 g mol⁻¹ and a measured density of 10.5 g cm⁻³. Back-compute the unit-cell edge and check it against the 7.2 register (a = 409 pm, r = 144.6 pm).',
          solution: ['Assemble the back-computation: a = cube root of zM ÷ (d × NA) = cube root of (4 × 107.868) ÷ (10.5 × 6.022×10²³).', 'Work the ledger: zM = 431.472, and d × NA = 10.5 × 6.022×10²³ = 6.323×10²⁴.', 'Divide: a³ = 6.823×10⁻²³ cm³ — the cell volume implied by the balance and the periodic table.', 'Take the cube root: a ≈ 409.5 pm — the register verdict, inside rounding of the forward read.', 'Check against the 7.2 register: the forward edge a = 409 pm gives r = a ÷ 2√2 = 144.6 pm, and feeding the back-computed 409.5 pm into the same relation returns ≈ 145 pm — same lattice, same story, the residue being the three-digit density.'],
          answer: 'a ≈ 409.5 pm (register 409 pm; r = 144.6 pm from the forward edge) — the density route and the crystallographic route agree',
          figures: [{ caption: 'the silver edge back-computation: 431.472 ÷ 6.323×10²⁴ → a³ = 6.823×10⁻²³ cm³ → cube root → a ≈ 409.5 pm, checked against the forward register a = 409 pm and r = 144.6 pm.', svg: fphys7H(640, 330, 'Silver edge back-computation walk from the inputs through the cube of the edge to the verdict chip', [
            t7h(320, 24, 'the edge back-computation — silver, the walk to 409.5 pm', 14.5, f7H.ink, 'middle', '700'),
            b7h(40, 44, 560, 40, f7H.panel, f7H.sep, 8),
            t7h(320, 69, 'inputs: Ag fcc (ccp) · z = 4 · M = 107.868 g mol⁻¹ · d = 10.5 g cm⁻³', 12.5, f7H.ink, 'middle', '700'),
            a7h(320, 90, 320, 102, f7H.teal, 2),
            b7h(40, 104, 560, 92, f7H.white, f7H.sep, 8),
            t7h(320, 128, 'a³ = z × M ÷ (d × NA) = 431.472 ÷ 6.323×10²⁴', 13, f7H.ink, 'middle', '700'),
            t7h(320, 152, '= 6.823×10⁻²³ cm³', 13, f7H.tealInk, 'middle', '700'),
            t7h(320, 176, 'the cell volume implied by the balance — no X-ray ruler needed', 11, f7H.amber, 'middle'),
            a7h(320, 202, 320, 214, f7H.teal, 2),
            b7h(40, 216, 560, 44, f7H.white, f7H.sep, 8),
            t7h(320, 243, 'cube root → a ≈ 409.5 pm — the register verdict', 13.5, f7H.tealInk, 'middle', '700'),
            b7h(40, 272, 560, 40, f7H.panel, f7H.teal, 8),
            t7h(320, 290, 'forward register: a = 409 pm, r = 144.6 pm (the 7.2 read)', 11.5, f7H.ink, 'middle'),
            t7h(320, 306, 'r = a ÷ 2√2 on the verdict returns ≈ 145 pm — same lattice, same story', 11, f7H.tealInk, 'middle'),
          ]) }] },
      ] },
      { level: 'L5', questions: [
        { q: 'Gold is fcc with a = 407 pm and density 19.3 g cm⁻³. Recover the molar mass by the reverse walk, quantify the gap against the register value 197.0, and argue which input’s rounding eats it.',
          solution: ['Edge first: a = 407 pm = 4.07×10⁻⁸ cm, so a³ = 6.742×10⁻²³ cm³.', 'Cell mass: d × a³ = 19.3 × 6.742×10⁻²³ = 1.301×10⁻²¹ g.', 'A mole of cells: 1.301×10⁻²¹ × 6.022×10²³ = 783.6 g — four gold atoms’ worth, since the cell is face-centred.', 'Divide out z = 4: M = 783.6 ÷ 4 = 195.9 g mol⁻¹.', 'Quantify and place the gap: the register reads 197.0, so the walk is 0.55% light; d = 19.3 is quoted to three significant figures (its next digit alone moves the verdict by roughly 0.3%) and a = 407 pm rounds in the same band, cubed — together they account for the gap, which is why the honest read stops at 195.9 and calls gold identified, not corrected.'],
          answer: 'M = 195.9 g mol⁻¹ against register 197.0 — a 0.55% rounding gap from the three-digit inputs, gold confirmed fcc' },
        { q: 'Calcium is fcc (ccp) with density 1.53 g cm⁻³ and M = 40.078 g mol⁻¹. Back-compute the unit-cell edge, compare it with the OpenStax forward register (a = 558.8 pm), and recover the atomic radius the 7.2 lesson pinned.',
          solution: ['Assemble: a = cube root of zM ÷ (d × NA), with z = 4, M = 40.078 g mol⁻¹ and d = 1.53 g cm⁻³.', 'Work the ledger: zM = 4 × 40.078 = 160.312, and d × NA = 1.53 × 6.022×10²³ = 9.214×10²³.', 'Divide: a³ = 160.312 ÷ 9.214×10²³ = 1.740×10⁻²² cm³.', 'Cube root: a ≈ 558.6 pm — the register verdict, agreeing with the OpenStax forward walk (558.8 pm) inside 0.1%, the gap being the rounding of d = 1.53.', 'Recover the radius: r = a ÷ 2√2 (fcc contact along the face diagonal) gives ≈ 197.6 pm from the forward edge — the 7.2 pin, now cross-checked from the density side.'],
          answer: 'a ≈ 558.6 pm (register 558.8 pm); r ≈ 197.6 pm — the density route and the X-ray route agree',
          figures: [{ caption: 'the calcium edge back-computation: zM = 160.312 ÷ 9.214×10²³ → a³ = 1.740×10⁻²² cm³ → cube root → a ≈ 558.6 pm, against the OpenStax forward register 558.8 pm.', svg: fphys7H(640, 330, 'Calcium edge back-computation walk from the inputs through the cube of the edge to the verdict chip', [
            t7h(320, 24, 'the edge back-computation — calcium, the walk to 558.6 pm', 14.5, f7H.ink, 'middle', '700'),
            b7h(40, 44, 560, 40, f7H.panel, f7H.sep, 8),
            t7h(320, 69, 'inputs: Ca fcc (ccp) · z = 4 · M = 40.078 g mol⁻¹ · d = 1.53 g cm⁻³', 12.5, f7H.ink, 'middle', '700'),
            a7h(320, 90, 320, 102, f7H.teal, 2),
            b7h(40, 104, 560, 92, f7H.white, f7H.sep, 8),
            t7h(320, 128, 'a³ = z × M ÷ (d × NA) = 160.312 ÷ 9.214×10²³', 13, f7H.ink, 'middle', '700'),
            t7h(320, 152, '= 1.740×10⁻²² cm³', 13, f7H.tealInk, 'middle', '700'),
            t7h(320, 176, 'the cell volume priced from the balance and the periodic table', 11, f7H.amber, 'middle'),
            a7h(320, 202, 320, 214, f7H.teal, 2),
            b7h(40, 216, 560, 44, f7H.white, f7H.sep, 8),
            t7h(320, 243, 'cube root → a ≈ 558.6 pm — the register verdict', 13.5, f7H.tealInk, 'middle', '700'),
            b7h(40, 272, 560, 40, f7H.panel, f7H.teal, 8),
            t7h(320, 290, 'crystallographic register: 558.8 pm (OpenStax forward read)', 11.5, f7H.ink, 'middle'),
            t7h(320, 306, 'agreement inside 0.1% — the gap is the rounding of d = 1.53; r ≈ 197.6 pm (7.2)', 11, f7H.tealInk, 'middle'),
          ]) }] },
      ] },
    ] },
  ],
}

// Seat-name alias: the run’s harness (v-fphys708.ts) reads the ch.6-style letter
// export `lessonFphysH`, while SPEC_CORE pins the numbered `lessonFphys7H`.
// Both names are exported and refer to the SAME lesson object.
export const lessonFphysH: Lesson = lessonFphys7H
