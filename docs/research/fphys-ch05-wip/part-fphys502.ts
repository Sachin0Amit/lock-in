import type { Lesson } from '../../../src/data/library/types'

// Seat 5.2 · 'The EMF Ledger' · helper family W (fpW / fpW2 / fphysW / pw*)
// — names disjoint from every sibling seat's helpers (V owns pv*, X owns px*,
//   Y owns py*, Z owns pz*; ch.4 used O-U: po/pp/pq/pr/ps/pt/pu), per the chapter contract.

const fpW = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fpW2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphysW = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
const pwTxt = (x: number, y: number, s: string, size = 13, color = fpW.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fpW2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pwLine = (x1: number, y1: number, x2: number, y2: number, color = fpW.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pwBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pwCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pwArrow = (x1: number, y1: number, x2: number, y2: number, color = fpW.ink, w = 1.8, dash = ''): string =>
  pwLine(x1, y1, x2, y2, color, w, dash) + pwCircle(x2, y2, 3.5, color)
const pwDot = (cx: number, cy: number, fill = fpW.orange): string => pwCircle(cx, cy, 4.5, fill)

/* Figure 1 geometry — the sign-teller gauge: three lens panels (electrical, Gibbs,
 * equilibrium) with mirrored sign rows, over one wide verdict box carrying the
 * equivalence chain and the two conversions. No cross-panel arrows. */

/* Figure 2 geometry — the ΔG° = −nFE° anatomy strip: the conversion line in one
 * wide box, the Daniell numbers riding in a read-out box beneath (n = 2, F = 96487,
 * E° 1.10 → −212.27 kJ mol⁻¹), and a caption line seating the units story. */

/* Figure 3 geometry — the E° → K converter ladder: the converter line in a box,
 * two worked stations beneath (the Daniell at log Kc 37.288, the Cu | Ag⁺ register
 * at log Kc 15.6), each station a panel with its two-line read-out. */

/* Figure 4 geometry — the EMF arithmetic anatomy: the cathode chip and the anode
 * chip with their pinned rows, the minus disc between them, the 1.10 V read-out
 * box beneath, no leader lines. */

/* Solution figure S1 geometry — the 0.4596 → 0.46 rounding walk: three columns
 * (NCERT rows, OpenStax finer rows, the rounding verdict) over a ledger box. */

/* Solution figure S2 geometry — the Zn | Ag⁺ ledger construction: three lens boxes
 * (electrical 1.56 V, Gibbs −301.04, equilibrium log K 52.88) chained by arrows
 * over a summary box. */

export const lessonFphysW: Lesson = {
  id: 'pchem-emf-ledger',
  number: '5.2',
  title: 'The EMF Ledger',
  concepts: ['ΔrG° = −nFE°cell', 'the Faraday as an exchange rate', 'the spontaneity teller in three lenses', 'log Kc = nE°cell/0.059 at 298 K', 'the same-n law', 'the twin constants 96487/0.059 and 96485/0.0592', 'the ledger run three ways'],
  objectives: [
    'Convert a standard potential into a Gibbs energy with ΔrG° = −nFE°cell — the Daniell register −2 × 96487 × 1.10 = −212.27 kJ mol⁻¹ — and explain every factor: the electron count, the Faraday constant, the sign that spontaneity stamps.',
    'Read spontaneity through three interchangeable lenses — E°cell > 0, ΔG° < 0, K > 1 — and convert between any two of them without hesitation.',
    'Derive and use the equilibrium converter log Kc = nE°cell/0.059 at 298 K: the Daniell cell lands at log Kc = 37.288 (Kc = 2 × 10³⁷) and the copper-silver cell at log Kc = 15.6 (Kc = 3.92 × 10¹⁵).',
    'Enforce the same-n law — both half-reactions scaled to one shared electron count before any subtraction or conversion — and carry the twin constants honestly (NCERT’s F = 96487 C mol⁻¹ with 0.059; OpenStax’s F = 96485 C mol⁻¹ with 0.0592).',
    'Run one cell through the whole ledger three ways — the Zn + 2Ag⁺ register at 1.56 V, −301.04 kJ mol⁻¹ and log K = 52.88 — and price the OpenStax registers (Fe + 2Ag⁺: −240.6 kJ mol⁻¹, K = 1.3 × 10⁴²; Sn + 2Cu²⁺: −56.2 kJ mol⁻¹, K = 6.8 × 10⁹) with the same three moves.',
  ],
  prerequisites: ['pchem-cell-architecture', 'pchem-the-gibbs-engine'],
  sources: ['ncert-class12-chem-electrochemistry', 'openstax-chemistry-2e'],
  blocks: [
    { kind: 'heading', text: 'From Volts to Joules: the Ledger Opens' },
    { kind: 'para', text: 'The architecture lesson built the machine and taught it to report one number: 1.10 V for the Daniell cell under standard conditions. A voltage, however, is a promise stated in the wrong currency for chemistry. Reactions are booked per mole — kilojoules per mole of run — and equilibrium constants are booked as pure ratios. This lesson is the exchange office between those three currencies: the electrical (volts), the thermodynamic (kilojoules per mole), and the equilibrium (a dimensionless constant). The conversion in each direction is one multiplication or one division, and every conversion passes through one constant — the Faraday, F = 96487 C mol⁻¹, the charge carried by one mole of electrons. By the end of the lesson a single standard potential will have been priced three ways for three different cells, and the sign census that connects them — positive potential, negative Gibbs energy, equilibrium buried in products — will read as one verdict spoken in three languages.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-5-2-emf.webp', alt: 'A classic analog voltmeter with a round dial and two wire leads ending in alligator clips resting on a laboratory bench beside a row of shiny metal electrode strips', caption: 'the dial reads volts; the ledger behind the needle books kilojoules per mole and an equilibrium constant — three currencies, one instrument.' },
    { kind: 'para', text: 'The photograph carries the lesson’s premise in one object. An analog voltmeter moves a needle across a scale printed in volts — but the deflection of that needle is torque from a coil carrying current, and the current came from the cell’s own chemical energy being spent. The dial is the visible top layer of a ledger whose deeper pages no instrument prints: how many kilojoules per mole the run can deliver, and how far toward products the run will ultimately drive. Those pages are what this lesson turns. The conversions are not approximations or laboratory tricks — they are identities, exact consequences of the Gibbs engine the prerequisite lesson built, and once they are owned, every table of standard potentials becomes three tables at once: a table of voltages, a table of Gibbs energies, and a table of equilibrium constants.' },
    { kind: 'heading', text: 'The Conversion: ΔrG° = −nFE°cell' },
    { kind: 'para', text: 'The master conversion prices a cell in Gibbs energy, and every symbol earns its place. The charge delivered by one mole of a cell’s run is nF coulombs — n is the electron count of the balanced run (the same-n law of the previous lesson: both halves scaled to a common electron count) and F = 96487 C mol⁻¹ is the Faraday constant, the charge of a mole of electrons. Push that charge through a potential difference of E°cell volts and the electrical work available is charge × potential: nF × E°cell joules. The minus sign is the ledger’s signature of spontaneity: a spontaneous run DELIVERS work to the surroundings, so its Gibbs energy change must be negative — the run gives energy up as it goes. NCERT’s register carries F = 96487 C mol⁻¹; OpenStax’s carries F = 96485 C mol⁻¹, a fifth-digit difference the two books inherit from different measurements of the same charge. This lesson carries both honestly, exactly as the previous lesson carried the twin magnesium rows, and every worked number below says which Faraday it used.' },
    { kind: 'derivation', title: 'The conversion, built from the Gibbs engine', statement: 'ΔrG° = −nFE°cell is the Gibbs engine’s own definition of available work, worn in electrical units: the maximum electrical work a cell can deliver equals the Gibbs energy it gives up.', steps: [
      { label: 'Price the charge the run moves', explanation: 'One mole of run moves n moles of electrons; each mole of electrons carries F = 96487 coulombs. Moving that charge through the cell’s potential difference E°cell yields the electrical work the run can deliver.', formula: 'w_{\\text{elec, max}} = nFE^{\\circ}_{\\text{cell}}' },
      { label: 'Invoke the Gibbs engine’s definition', explanation: 'The Gibbs energy change of a run IS the maximum non-expansion work the run can deliver at reversible conditions — the prerequisite lesson’s engine, quoted verbatim. Work delivered by the run is work the system gives up, so it enters with a minus sign.', formula: '\\Delta_r G^{\\circ} = -w_{\\text{elec, max}}' },
      { label: 'Assemble the conversion', explanation: 'Substitute the electrical work into the Gibbs identity: the standard Gibbs energy of the run is minus n times F times the standard cell potential. The minus sign is spontaneity’s signature, not a convention to memorize.', formula: '\\Delta_r G^{\\circ} = -nFE^{\\circ}_{\\text{cell}}' },
      { label: 'Seat the Daniell register', explanation: 'n = 2 (both halves carry two electrons), F = 96487 C mol⁻¹, E°cell = 1.10 V — and the volt is a joule per coulomb, so the product lands directly in kilojoules per mole of run. NCERT’s own line, priced exactly.', formula: '\\Delta_r G^{\\circ} = -2 \\times 96487 \\times 1.10 = -212.27\\,\\text{kJ mol}^{-1}' },
    ], result: 'ΔrG° = −nFE°cell: one multiplication prices any cell in Gibbs energy; the Daniell register reads −212.27 kJ mol⁻¹, and a positive potential can only produce a negative Gibbs change — the spontaneity teller in its two electrical and thermodynamic coats' },
    { kind: 'para', text: 'Read the Daniell register slowly, because it repays the attention. Two hundred and twelve kilojoules per mole of run: for every mole of zinc dissolved (65 grams), two moles of copper ions plated, the world receives 212.27 kJ of work — enough to lift a one-kilogram mass more than twenty kilometres, if the delivery were perfect. The per-mole bookkeeping is the point: chemistry books prices per mole, and the n factor is what makes the price intensive — double the size of the cell and you double the total charge and total work, but the kilojoules-per-mole figure never moves. That is why a D-cell and a coin cell can both claim zinc-copper chemistry at the same voltage: the potential is intensive, the ledger is per-mole, and only the total energy stored scales with size. The Faraday is the exchange rate that keeps the books honest between the coulomb-world the meter sees and the mole-world the chemist writes.' },
    { kind: 'figure', caption: 'the conversion anatomy: ΔrG° = −nFE°cell in one wide box with the Daniell numbers riding beneath — n = 2, F = 96487 C mol⁻¹, E°cell = 1.10 V — landing at −212.27 kJ mol⁻¹.', svg: fphysW(680, 280, 'Conversion anatomy of Delta G naught equals minus n F E naught with the Daniell numbers riding to minus 212.27 kilojoules per mole', [
      pwTxt(340, 26, 'the conversion: Gibbs energy from a standard potential', 15, fpW.ink, 'middle', '700'),
      pwBox(60, 60, 560, 60, fpW.white, fpW.sep),
      pwTxt(340, 97, 'ΔrG° = −nFE°cell', 17, fpW.tealInk, 'middle', '700'),
      pwBox(60, 144, 560, 72, fpW.panel, fpW.teal),
      pwTxt(340, 170, 'Daniell: −2 × 96487 C mol⁻¹ × 1.10 V = −212.27 kJ mol⁻¹', 14, fpW.ink, 'middle', '700'),
      pwTxt(340, 196, 'n = 2 (the same-n law) · F = 96487 C mol⁻¹ · E°cell = 1.10 V', 12.5, fpW.ink, 'middle'),
      pwTxt(340, 246, 'the volt is a joule per coulomb — the units assemble themselves into kJ per mole of run', 12.5, fpW.tealInk, 'middle'),
      pwTxt(340, 270, 'the Faraday is the exchange rate between the mole-world and the coulomb-world', 12.5, fpW.amber, 'middle'),
    ]) },
    { kind: 'para', text: 'One reading habit makes the conversion safe at examination speed: check the units, every time, because the units are the derivation. Coulombs (from nF) times volts (from E°cell) — and a volt is defined as one joule per coulomb — so coulombs cancel and the product is joules, per mole because F was per mole. The habit catches the two classic slips before they cost anything: forgetting n (which halves the price for a two-electron run — the register would read −106.14 kJ mol⁻¹, a different reaction’s ledger), and dropping the minus sign (which books a spontaneous run as an energy consumer). A third slip lives in the calculator, not the ledger: quoting the result in joules instead of kilojoules. Write the units beside the arithmetic and none of the three survives the first line.' },
    { kind: 'para', text: 'The minus sign deserves a slow look of its own, because students often file it as a convention and miss the physics it carries. The Gibbs energy measures what a run CAN DELIVER: a spontaneous run hands work to the surroundings — turning a motor, lifting a weight, charging a phone — and anything delivered leaves the system, which is why delivered work enters the ledger with a minus. A positive E°cell describes electrons falling downhill through the cell’s potential, and falling charge delivers work exactly as falling water delivers work to a mill wheel. Write the conversion without the minus and you have described a run that CONSUMES work to go forward — which is precisely what a non-spontaneous run, E°cell < 0, would need from an outside source. The sign is not bookkeeping taste; it is the difference between the battery and the electrolysis tank, between the mill and the pump. Every other sign in this lesson’s census inherits from this one, and the gauge of the next section is this paragraph drawn in three panels.' },
    { kind: 'para', text: 'The Faraday constant also deserves a paragraph of its own, because it is the one new constant this lesson introduces and the one the whole electrical side of the subject leans on. It is not an independent number to memorize but a product of two constants the shelf already carries: one Avogadro’s number of electrons, each bearing the elementary charge — roughly 6.02 × 10²³ mol⁻¹ multiplied by 1.6021 × 10⁻¹⁹ C — landing on 96487 C mol⁻¹ in NCERT’s register and 96485 C mol⁻¹ in the modern measurement OpenStax quotes. The Faraday is the exchange rate between the mole-world, where chemistry books its reactions, and the coulomb-world, where wires and meters book their charge. Every conversion in this lesson crosses that exchange exactly once: the Gibbs conversion multiplies by nF to turn volts into kilojoules per mole; the equilibrium converter divides the same product out to turn volts into decades. Later in the chapter the Faraday returns as the electrolysis ledger’s unit — the charge it takes to deposit a mole of metal — and every battery capacity figure quoted in ampere-hours converts to Faradays in one division. One constant, minted from two older ones, running the whole subject’s electrical side.' },
    { kind: 'callout', tone: 'insight', title: 'One verdict, three languages', text: 'E°cell, ΔrG° and K are not three facts about a run — they are one fact written three ways. The conversions between them are exact and cheap: one multiplication (ΔrG° = −nFE°cell) and one logarithm (log Kc = nE°cell/0.059 at 298 K). This is why examiners can hide the same question in three costumes: “is this run spontaneous?”, “what is ΔrG°?”, “is K greater or less than one?” are the same mark. Own the two conversions and the sign census, and every costume reads through on sight — the verdict travels with the run, and the lenses only change the units.' },
    { kind: 'heading', text: 'The Sign Census: the Spontaneity Teller' },
    { kind: 'para', text: 'The sign of each currency tells the same story, and the census that connects them is short enough to own outright. A run written as a cell is spontaneous exactly when E°cell > 0; exactly when ΔrG° < 0 (the conversion’s minus sign guarantees it); and exactly when K > 1 (the equilibrium converter below guarantees it). The three conditions are equivalent — any one implies the other two — because they are the same Gibbs verdict wearing three coats. A negative potential means the run as written goes backward (and the backward run, with its positive potential, is the spontaneous one); a positive Gibbs change means the run must be driven; an equilibrium constant below one means reactants dominate at equilibrium. The gauge below seats the whole census in one figure, and the examination tests it constantly — usually by handing you one lens and asking for the other two.' },
    { kind: 'figure', caption: 'the spontaneity teller: three lens panels with mirrored sign rows — electrical, Gibbs, equilibrium — over one verdict box seating the equivalence chain and the two conversions that connect them.', svg: fphysW(680, 360, 'Spontaneity gauge with three lens panels electrical Gibbs and equilibrium and the equivalence chain beneath', [
      pwTxt(340, 26, 'the spontaneity teller: one verdict, three lenses', 15, fpW.ink, 'middle', '700'),
      pwBox(40, 58, 190, 152, fpW.panel, fpW.teal),
      pwTxt(135, 84, 'the electrical lens', 13, fpW.tealInk, 'middle', '700'),
      pwTxt(135, 112, 'E°cell > 0 → runs', 12.5, fpW.ink, 'middle', '700'),
      pwTxt(135, 138, 'E°cell < 0 → runs backward', 12, fpW.ink, 'middle'),
      pwTxt(135, 164, 'E°cell = 0 → equilibrium', 12, fpW.ink, 'middle'),
      pwTxt(135, 192, 'the meter’s verdict', 12, fpW.tealInk, 'middle'),
      pwBox(250, 58, 190, 152, fpW.panel2, fpW.amber),
      pwTxt(345, 84, 'the Gibbs lens', 13, fpW.amber, 'middle', '700'),
      pwTxt(345, 112, 'ΔG° < 0 → runs', 12.5, fpW.ink, 'middle', '700'),
      pwTxt(345, 138, 'ΔG° > 0 → must be driven', 12, fpW.ink, 'middle'),
      pwTxt(345, 164, 'ΔG° = 0 → equilibrium', 12, fpW.ink, 'middle'),
      pwTxt(345, 192, 'the thermodynamic verdict', 12, fpW.tealInk, 'middle'),
      pwBox(460, 58, 190, 152, fpW.white, fpW.sep),
      pwTxt(555, 84, 'the equilibrium lens', 13, fpW.ink, 'middle', '700'),
      pwTxt(555, 112, 'K > 1 → runs', 12.5, fpW.ink, 'middle', '700'),
      pwTxt(555, 138, 'K < 1 → runs backward', 12, fpW.ink, 'middle'),
      pwTxt(555, 164, 'K = 1 → equilibrium', 12, fpW.ink, 'middle'),
      pwTxt(555, 192, 'the quotient’s verdict', 12, fpW.tealInk, 'middle'),
      pwBox(40, 234, 610, 62, fpW.white, fpW.sep),
      pwTxt(345, 258, 'E°cell > 0 ⟺ ΔG° < 0 ⟺ K > 1 — the same spontaneous run, three ways', 13, fpW.ink, 'middle', '700'),
      pwTxt(345, 282, 'the conversions: ΔG° = −nFE°cell · log Kc = nE°cell/0.059 at 298 K', 12.5, fpW.ink, 'middle'),
      pwTxt(340, 330, 'hand the examiner one lens, return the other two — the census is the whole trick', 12.5, fpW.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The gauge also prices the boundary case honestly. E°cell = 0 means ΔG° = 0 means K = 1: the run as written and its reverse are equally matched — the standard state IS the equilibrium state, and the cell delivers nothing. That boundary is rarer than the syllabus implies (it would need two couples with identical table rows), but it anchors the scale: every real cell sits on one side or the other, and the distance from the boundary is the drive. The previous lesson’s subtraction already hands over the electrical verdict; the conversions in this lesson translate it to the other two lenses whenever the question asks in their units. No new chemistry is involved anywhere in the translation — the run’s verdict is fixed at the table; only the currency moves.' },
    { kind: 'heading', text: 'The Equilibrium Converter: log Kc = nE°cell/0.059' },
    { kind: 'para', text: 'The second conversion connects the electrical lens to the equilibrium lens, and it is worth deriving once because the derivation reuses everything already owned. The Gibbs engine says a run’s standard Gibbs energy fixes its equilibrium constant: ΔrG° = −RT ln K. The electrical conversion says the same Gibbs energy is −nFE°cell. Set the two expressions equal — they describe one run — and the minus signs cancel: RT ln K = nFE°cell. Divide by RT, convert natural log to base-10 by dividing by 2.303, and evaluate 2.303RT/F at 298 K: the same handshake of constants that built the Nernst slope, landing on 0.059 volts. The result is the converter this chapter will use again and again: log Kc = nE°cell/0.059, with the twin 0.0592 from OpenStax’s finer Faraday. One division converts any standard potential into the depth of its equilibrium.' },
    { kind: 'derivation', title: 'From the Gibbs engine to the equilibrium converter', statement: 'Setting the Gibbs reading of a run equal to its electrical reading turns the standard potential into an equilibrium constant through one division by 0.059.', steps: [
      { label: 'The Gibbs engine at equilibrium', explanation: 'A run whose standard Gibbs change is ΔrG° settles at equilibrium with constant K fixed by that change — the quotient-teller’s register, quoted from the prerequisite lesson.', formula: '\\Delta_r G^{\\circ} = -RT\\,\\ln K' },
      { label: 'The electrical reading of the same run', explanation: 'Substitute the conversion just derived; the two runs are one run, so the two expressions describe the same quantity and may be set equal. The minus signs sit on both sides and cancel.', formula: '-RT\\,\\ln K = -nFE^{\\circ}_{\\text{cell}}' },
      { label: 'Convert to base-10 at 298 K', explanation: 'Divide by RT, then by 2.303 (natural log to base-10), and evaluate 2.303RT/F at 298 K — the gas constant 8.314 J mol⁻¹ K⁻¹ against the Faraday 96487 C mol⁻¹ — to land the 0.059 V slope (OpenStax’s F = 96485 gives the twin 0.0592).', formula: '\\log K = \\frac{nE^{\\circ}_{\\text{cell}}}{0.059} \\quad (298\\,\\text{K})' },
      { label: 'Seat the Daniell register', explanation: 'Two electrons, 1.10 volts: the division lands at 37.288 decades — the Daniell cell’s equilibrium sits thirty-seven decades toward products, Kc = 2 × 10³⁷, as close to complete as aqueous chemistry gets.', formula: '\\log K_{c} = \\frac{2 \\times 1.10}{0.059} = 37.288' },
    ], result: 'log Kc = nE°cell/0.059 at 298 K — one division converts any standard potential into its equilibrium depth; the Daniell register reads 37.288 decades, Kc = 2 × 10³⁷' },
    { kind: 'figure', caption: 'the E° → K converter ladder: the converter line in one box and two worked stations beneath — the Daniell register at log Kc = 37.288 and the copper-silver register at log Kc = 15.6 — each landing decades deep in products.', svg: fphysW(640, 360, 'Converter ladder with the log K formula box and two worked stations at 37.288 and 15.6 decades', [
      pwTxt(320, 26, 'the converter: from volts to equilibrium decades', 15, fpW.ink, 'middle', '700'),
      pwBox(60, 60, 520, 52, fpW.white, fpW.sep),
      pwTxt(320, 92, 'log Kc = nE°cell / 0.059   (298 K, base-10)', 14.5, fpW.tealInk, 'middle', '700'),
      pwBox(60, 132, 520, 84, fpW.panel, fpW.teal),
      pwTxt(320, 158, 'the Daniell station: log Kc = 2 × 1.10 / 0.059 = 37.288', 13, fpW.ink, 'middle', '700'),
      pwTxt(320, 182, 'Kc = 2 × 10³⁷ — thirty-seven decades into products', 12.5, fpW.ink, 'middle'),
      pwTxt(320, 204, 'zinc reduces copper ions essentially completely', 12, fpW.tealInk, 'middle'),
      pwBox(60, 232, 520, 84, fpW.panel2, fpW.amber),
      pwTxt(320, 258, 'the Cu | Ag⁺ station: log Kc = 2 × 0.46 / 0.059 = 15.6', 13, fpW.ink, 'middle', '700'),
      pwTxt(320, 282, 'Kc = 3.92 × 10¹⁵ — fifteen and a half decades deep', 12.5, fpW.ink, 'middle'),
      pwTxt(320, 304, 'copper displaces silver from its salts, for good', 12, fpW.amber, 'middle'),
      pwTxt(320, 344, 'one division per run — the meter’s promise priced in equilibrium depth', 12.5, fpW.tealInk, 'middle'),
    ]) },
    { kind: 'example', title: 'NCERT Example 2.2 — the copper-silver ledger run end to end', steps: [
      'Name the run: Cu(s) + 2Ag⁺(aq) → Cu²⁺(aq) + 2Ag(s). Anode copper (oxidized), cathode silver ions (reduced); the notation reads Cu(s)|Cu²⁺(1 M)||Ag⁺(1 M)|Ag(s).',
      'Balance the electron ledger first: the silver half carries one electron, so double it — 2Ag⁺ + 2e⁻ → 2Ag — and the whole run moves n = 2 electrons on both sides (the same-n law).',
      'Price the standard seat: E°cell = 0.80 − 0.34 = 0.46 V from NCERT’s rows. OpenStax’s finer rows give 0.7996 − 0.3400 = 0.4596, which rounds to the same 0.46 — the register’s carried figure.',
      'Run the converter: log Kc = nE°cell/0.059 = 2 × 0.46/0.059 = 15.6 — fifteen and a half decades toward products.',
      'Read the constant: Kc = 3.92 × 10¹⁵ (NCERT’s own carry) — copper strips silver ions from solution essentially completely; the reverse run holds almost nothing.',
      'Complete the ledger with the Gibbs lens: ΔrG° = −nFE°cell = −2 × 96487 × 0.46 = −88.77 kJ mol⁻¹ — the same verdict in joules; three lenses, one run, all three priced from one subtraction and two conversions.',
    ], answer: 'E°cell = 0.46 V → log Kc = 15.6 → Kc = 3.92 × 10¹⁵ (and ΔrG° = −88.77 kJ mol⁻¹) — the copper-silver ledger run three ways' },
    { kind: 'para', text: 'A constant like Kc = 3.92 × 10¹⁵ is easy to quote and easy to misunderstand, so this paragraph fixes its meaning once. The constant is a RATIO with the quotient’s census built in: at equilibrium the product side outweighs the reactant side by fifteen and a half orders of magnitude. The reverse run — silver displacing copper — would carry Kc = 1/3.92 × 10¹⁵ ≈ 2.6 × 10⁻¹⁶: sixteen negative decades, a run that happens a handful of ions at a time and then undoes itself. That asymmetry is what “essentially complete” means quantitatively: not that the forward run is fast — the constant says nothing about speed, which is a different ledger entirely, the rate ledger of a later chapter — but that when the run stops moving, almost nothing is left unreduced. Equilibrium depth and reaction pace are different books, and the examination’s deepest trap is quoting a huge K as a fast reaction. The Gibbs lens and the equilibrium lens price extent; only kinetics prices pace.' },
    { kind: 'callout', tone: 'exam', title: 'The n in the numerator is where marks live', text: 'The converter’s commonest slip is forgetting that n multiplies: log Kc = nE°/0.059, with n the SHARED electron count of the balanced run. For the copper-silver cell the raw division (0.46/0.059 = 7.8) is the n = 1 answer — wrong by a factor of two, because the silver half was doubled. The same slip in the Gibbs conversion books −88.77 instead of −177.5 kJ mol⁻¹ for the doubled run, or halves the Daniell’s −212.27 to −106.14. The repair is sequencing, not vigilance: balance the halves FIRST, write n above the ledger, and only then subtract and convert. Every worked register in this lesson names its n before its arithmetic — copy that discipline and the slip has nowhere to land.' },
    { kind: 'heading', text: 'The Same-n Law and the Twin Constants' },
    { kind: 'para', text: 'The same-n law deserves its own census, because it binds every conversion in this lesson. Both half-reactions must be scaled to a common electron count BEFORE the potentials are subtracted and BEFORE n enters either conversion — not because the potentials change (they are intensive; scaling a half-reaction never moves its table row), but because n must be the number of electrons the WHOLE run moves. The source text’s register is nickel displacing silver: Ni → Ni²⁺ + 2e⁻ against 2Ag⁺ + 2e⁻ → 2Ag — the ledger already balanced at two — giving E°cell = 0.80 − (−0.25) = 1.05 V. Had the nickel half been written as one electron, the subtraction would still have returned 1.05 V (intensive rows), but the conversions would have run with n = 1 and booked half the Gibbs energy and half the equilibrium depth — a different run’s ledger. Balance first, subtract second, convert third: the order is the law.' },
    { kind: 'para', text: 'The twin constants carry the same honesty this chapter has practiced since its first table. NCERT’s register: F = 96487 C mol⁻¹, the 0.059 slope. OpenStax’s register: F = 96485 C mol⁻¹, the 0.0592 slope — two measurements of one charge, agreeing to the fifth digit. On every register this lesson prices, the two books agree to the quoted decimals: the Daniell Gibbs register reads −212.27 kJ mol⁻¹ on NCERT’s Faraday and −212.27 kJ mol⁻¹ on OpenStax’s (−2 × 96485 × 1.10 = −212.27 to two decimals), and the copper-silver equilibrium depth reads 15.6 on both slopes. The OpenStax registers worth carrying for their own sake: iron displacing silver, E°cell = +1.247 V, gives ΔrG° = −2 × 96485 × 1.247 = −240.6 kJ mol⁻¹ and log K = 2 × 1.247/0.0592 = 42.128, K = 1.3 × 10⁴²; tin reducing copper(II) to copper(I) — Sn(s) + 2Cu²⁺(aq) → Sn²⁺(aq) + 2Cu⁺(aq) — E°cell = +0.291 V, gives ΔrG° = −56.2 kJ mol⁻¹ and log K = 9.831, K = 6.8 × 10⁹. Name the register, walk it through, round once.' },
    { kind: 'table', caption: 'the lesson’s five registers priced three ways — one subtraction and two conversions each, the sign census holding across every row', head: ['the run (balanced, n named)', 'E°cell (V)', 'ΔrG° (kJ mol⁻¹)', 'the equilibrium depth'], rows: [
      ['Zn + Cu²⁺ → Zn²⁺ + Cu · the Daniell · n = 2', '+1.10', '−212.27', 'log Kc = 37.288 — Kc = 2 × 10³⁷'],
      ['Cu + 2Ag⁺ → Cu²⁺ + 2Ag · Example 2.2 · n = 2', '+0.46', '−88.77', 'log Kc = 15.6 — Kc = 3.92 × 10¹⁵'],
      ['Zn + 2Ag⁺ → Zn²⁺ + 2Ag · our register · n = 2', '+1.56', '−301.04', 'log K = 52.88 — fifty-three decades'],
      ['Fe + 2Ag⁺ → Fe²⁺ + 2Ag · OpenStax rows · n = 2', '+1.247', '−240.6', 'log K = 42.128 — K = 1.3 × 10⁴²'],
      ['Sn + 2Cu²⁺ → Sn²⁺ + 2Cu⁺ · OpenStax rows · n = 2', '+0.291', '−56.2', 'log K = 9.831 — K = 6.8 × 10⁹'],
    ] },
    { kind: 'figure', caption: 'the EMF arithmetic anatomy: the cathode chip and the anode chip with their pinned rows, the minus disc between, and the read-out box seating 0.34 − (−0.76) = 1.10 V — the double negation marked as the method’s one sign flip.', svg: fphysW(680, 300, 'EMF arithmetic anatomy with cathode chip plus anode chip and the 1.10 volt read out', [
      pwTxt(340, 26, 'the EMF arithmetic: one subtraction, two table rows', 15, fpW.ink, 'middle', '700'),
      pwBox(60, 66, 270, 110, fpW.panel, fpW.teal),
      pwTxt(195, 92, 'the CATHODE row', 13, fpW.tealInk, 'middle', '700'),
      pwTxt(195, 118, 'reduction, +0.34 V (Cu²⁺/Cu)', 12.5, fpW.ink, 'middle', '700'),
      pwTxt(195, 142, 'the couple being reduced', 12, fpW.ink, 'middle'),
      pwTxt(195, 164, 'enters as written', 12, fpW.ink, 'middle'),
      pwCircle(350, 121, 16, fpW.white, fpW.ink, 2),
      pwTxt(350, 126, '−', 15, fpW.ink, 'middle', '700'),
      pwBox(390, 66, 230, 110, fpW.panel2, fpW.amber),
      pwTxt(505, 92, 'the ANODE row', 13, fpW.amber, 'middle', '700'),
      pwTxt(505, 118, 'reduction, −0.76 V (Zn²⁺/Zn)', 12.5, fpW.ink, 'middle', '700'),
      pwTxt(505, 142, 'negated by the subtraction', 12, fpW.ink, 'middle'),
      pwTxt(505, 164, 'the one sign flip in the method', 12, fpW.amber, 'middle'),
      pwBox(60, 196, 560, 58, fpW.white, fpW.sep),
      pwTxt(340, 222, 'E°cell = 0.34 − (−0.76) = 1.10 V', 15, fpW.tealInk, 'middle', '700'),
      pwTxt(340, 244, 'the double negation is where the marks are won and lost', 12, fpW.ink, 'middle'),
      pwTxt(340, 282, 'two rows, one minus sign, one verdict — the anatomy every exercise prices', 12.5, fpW.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Now run one cell through the whole ledger three ways, because the three-lens fluency is the lesson’s real deliverable. The register: zinc displacing silver, Zn(s) + 2Ag⁺(aq) → Zn²⁺(aq) + 2Ag(s), the ledger balanced at n = 2. Electrical lens: E°cell = 0.80 − (−0.76) = 1.56 V. Gibbs lens: ΔrG° = −nFE°cell = −2 × 96487 × 1.56 = −301.04 kJ mol⁻¹ — forty percent dearer than the Daniell’s run, because silver sits higher on the ladder than copper. Equilibrium lens: log K = nE°cell/0.059 = 2 × 1.56/0.059 = 52.88 — the equilibrium constant sits fifty-three decades toward products, a run that does not stop until the silver ions are essentially gone. Three numbers, one verdict, two conversions: the examination’s favourite multi-part question is exactly this walk, and it is three lines long.' },
    { kind: 'callout', tone: 'warn', title: 'The three slips of the ledger', text: 'Slip one: unbalanced n — the converter and the Gibbs conversion both multiply by n, and an unbalanced ledger halves or doubles the answer silently. Slip two: the natural-log trap — the converter lands in BASE-10 decades (log K), and mixing in ln without the 2.303 (or quoting ln K as if it were log K) inflates every register by a factor of 2.303. Slip three: sign bookkeeping — a positive potential must produce a negative Gibbs change and a K above one; if your three lenses disagree in sign, stop, because the arithmetic is wrong somewhere, and the disagreement itself tells you where. The census is also the error-checker: three lenses that agree cannot all be wrong.' },
    { kind: 'para', text: 'The examination reads this lesson through four shapes, and every shape is one of the lesson’s own moves. Shape one: the Gibbs conversion — price ΔrG° for a named cell, units and sign carrying the marks. Shape two: the converter — turn E°cell into log Kc and then into Kc, with the n from a balanced ledger. Shape three: the reverse read — given K or ΔG°, return to the potential (log Kc × 0.059/n upward), which is the same division run backward. Shape four: the three-lens walk — one cell, all three currencies, the sign census as the closing check. The discipline that survives every shape: balance the ledger, name the register (NCERT or OpenStax), carry the arithmetic through, round once, and let the three lenses sign each other’s work. Nothing in the shapes needs memory beyond two formulas and one constant pair — the structure does the holding.' },
    { kind: 'para', text: 'Two reverse reads belong in every student’s toolkit, because the examination runs the converter backward as often as forward. Reverse read one: given K, return the potential — rearranged, E°cell = 0.059 log K/n, so a run whose constant sits twenty decades deep with two electrons traded has E°cell = 0.059 × 20/2 = 0.59 V. Reverse read two: given ΔrG°, return the potential — E°cell = −ΔrG°/(nF), so the Zn + 2Ag⁺ register’s −301.04 kJ mol⁻¹ divides back to 1.56 V. Both are the lesson’s two conversions worn backward, and both inherit the same-n law: divide by the run’s OWN electron count, never by habit. The reverse reads also close the loop with the quotient-teller: a potential measured away from standard census reports the quotient (the next lesson’s register), the quotient reports how far the run sits from equilibrium, and the standard converter prices where equilibrium lies. The meter, the quotient and the constant form one connected instrument set — this lesson has built its standard-state third.' },
    { kind: 'para', text: 'The ledger also sets the chapter’s next move. Everything this lesson priced sat at standard conditions — the meter reading the promise at 1 M, 1 bar, 298 K. Real cells run with their censuses moving, and the next lesson opens the account under load: the Nernst correction, which prices the drift of E away from E° as the quotient Q climbs. After that the conductance lessons carry the current through the solution side — Kohlrausch’s independent migration and Faraday’s electrolysis ledgers — and the chapter closes with the engineered devices, batteries and fuel cells, that manage their quotients to stay near the top of their own decay lines. Every one of those registers quotes this lesson’s conversions; the ledger opened here is the one the whole subject keeps, and the student who owns these two conversions owns the exchange office it runs on.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'A run written as a cell has E°cell > 0. What do the other two lenses read?',
        options: ['ΔG° < 0 and K > 1 — the three lenses are equivalent statements of one spontaneous verdict', 'ΔG° < 0 and K < 1 — the run is fast but incomplete', 'ΔG° > 0 and K > 1 — the run needs only a catalyst', 'ΔG° = 0 and K = 1 — the run is at equilibrium'],
        answer: 0,
        explain: 'The sign census is an equivalence: E°cell > 0 ⟺ ΔG° < 0 ⟺ K > 1, because the two conversions (ΔrG° = −nFE°cell and log Kc = nE°cell/0.059) are exact identities — the first flips the sign, the second maps a positive voltage to a positive (hence K > 1) decade count. Option B contradicts the converter (a positive decade count cannot give K < 1), option C contradicts the Gibbs conversion (a driven run has E°cell < 0), and option D is the boundary case E°cell = 0, not the given.' },
      { q: 'The Daniell cell’s ΔrG° is computed as —',
        options: ['−1 × 96487 × 1.10 = −106.14 kJ mol⁻¹, taking n = 1', '+2 × 96487 × 1.10 = +212.27 kJ mol⁻¹, since the run builds products', '−2 × 96487 × 0.34 = −65.61 kJ mol⁻¹, using the cathode row alone', '−2 × 96487 × 1.10 = −212.27 kJ mol⁻¹ — n = 2 electrons, the full cell potential, the minus sign stamped by spontaneity'],
        answer: 3,
        explain: 'ΔrG° = −nFE°cell with n = 2 (both halves carry two electrons after balancing), F = 96487 C mol⁻¹ and E°cell = 1.10 V: the product is −212.27 kJ mol⁻¹, NCERT’s own line. Option A drops the balancing (the zinc half moves TWO electrons), option B flips the sign — a spontaneous run delivers work and must book a negative Gibbs change — and option C prices the cathode’s half alone as if it were the whole run. Units check: coulombs × volts = joules, per mole because F is per mole.' },
      { q: 'For the copper-silver cell (E°cell = 0.46 V, run Cu + 2Ag⁺ → Cu²⁺ + 2Ag), the converter returns —',
        options: ['log Kc = 7.8, Kc = 6.3 × 10⁷ — reading n = 1 off the copper half', 'log Kc = 15.6, Kc = 3.92 × 10¹⁵ — n = 2, the silver half doubled by the same-n law', 'log Kc = 31.2, Kc = 1.6 × 10³¹ — doubling n again for safety', 'log Kc = 0.46, Kc ≈ 2.9 — quoting the potential as the decade count'],
        answer: 1,
        explain: 'log Kc = nE°cell/0.059 with n = 2: 2 × 0.46/0.059 = 15.6, and ten raised to that power lands at Kc = 3.92 × 10¹⁵ — NCERT’s own carry. Option A is the unbalanced-ledger slip (the silver half was doubled to match copper’s two electrons); option C invents an n = 4 that no balancing produces; option D confuses the potential with its decade count. The register is the worked Example 2.2 of the lesson, and the n in the numerator is exactly where its marks live.' },
      { q: 'Why must both half-reactions be scaled to the same electron count before the potentials are subtracted?',
        options: ['because electrode potentials depend on how much metal is dipped in the solution', 'because the table lists only integer electron counts', 'because E° is intensive — scaling never moves the table rows — so n must be the WHOLE run’s electron count for the conversions to price the right run', 'because the salt bridge cannot carry unbalanced charges'],
        answer: 2,
        explain: 'The table rows are intensive: doubling a half-reaction never changes its potential, so the subtraction works regardless — but n enters BOTH conversions, and it must be the electron count of the balanced whole run. Get n wrong and the Gibbs energy and the equilibrium depth are silently halved or doubled: the potential reads the same, the ledger books a different run. Option A is the extensive/intensive confusion itself, option D invents a bridge law, and option B is true but irrelevant — the balancing exists for the conversions, not the table.' },
      { q: 'A cell’s ledger reads E°cell = −0.14 V. What does the sign census conclude?',
        options: ['the run proceeds, slowly — negative potentials mean sluggish but real progress', 'K is huge — the equilibrium sits far toward products', 'the run as written is non-spontaneous: K < 1, and the REVERSE run is the spontaneous one', 'the cell delivers steady work until its reactants are spent'],
        answer: 2,
        explain: 'E°cell < 0 ⟺ ΔG° > 0 ⟺ K < 1: the run as written climbs uphill, and the spontaneous direction is the reverse — which carries E°cell = +0.14 V. This is the OpenStax register from the lesson (the Co/Fe²⁺-adjacent negative verdicts are priced exactly this way). Option A mistakes sluggishness for direction — a negative potential is not a slow positive one; option B inverts the converter (a negative potential maps to NEGATIVE decades); and option D describes a working cell, which a negative verdict forbids.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Price the Daniell cell in Gibbs energy: state n, the register used, and compute ΔrG° for Zn + Cu²⁺ → Zn²⁺ + Cu with E°cell = 1.10 V. Then state the verdict in the Gibbs lens.',
          solution: ['Balance the ledger: Zn → Zn²⁺ + 2e⁻ and Cu²⁺ + 2e⁻ → Cu — both halves carry two electrons, so n = 2.', 'Name the register: NCERT’s F = 96487 C mol⁻¹ (OpenStax’s 96485 lands on the same two decimals here).', 'Compute: ΔrG° = −nFE°cell = −2 × 96487 × 1.10 = −212.27 kJ mol⁻¹.', 'Check the units: coulombs per mole times volts (joules per coulomb) — the coulombs cancel, leaving kilojoules per mole of run.', 'Verdict in the Gibbs lens: strongly negative — the run delivers over 200 kJ per mole of zinc dissolved; the electrical lens’s 1.10 V and the equilibrium lens’s 37-decade constant say the same thing in their own currencies.'],
          answer: 'ΔrG° = −2 × 96487 × 1.10 = −212.27 kJ mol⁻¹ — a spontaneous run that delivers 212 kJ per mole of zinc dissolved' },
        { q: 'Run the converter on the Daniell cell: compute log Kc from E°cell = 1.10 V (n = 2), then write Kc, and state what the constant says about the run’s completeness.',
          solution: ['Write the converter: log Kc = nE°cell/0.059 at 298 K (NCERT’s slope; OpenStax’s 0.0592 gives 37.16 — the same verdict to two significant figures).', 'Substitute: log Kc = 2 × 1.10/0.059 = 2.20/0.059 = 37.288.', 'Read the constant: Kc = 2 × 10³⁷ — a two followed by thirty-seven zeros.', 'Interpret: at equilibrium the product census outweighs the reactant census by thirty-seven decades — for the Daniell run, essentially every copper ion that can be reduced has been.', 'Carry the twin-slope honesty: 2.20/0.0592 = 37.16 on OpenStax’s register — the fifth-digit difference between the books, no difference in the verdict.'],
          answer: 'log Kc = 37.288, Kc = 2 × 10³⁷ — the Daniell run is essentially complete at equilibrium (37.16 on the 0.0592 slope)' },
      ] },
      { level: 'L3', questions: [
        { q: 'Walk NCERT’s Example 2.2 cell (Cu + 2Ag⁺ → Cu²⁺ + 2Ag) through the full ledger: E°cell, log Kc, and Kc — with the rounding note that reconciles NCERT’s 0.46 V with OpenStax’s finer rows.',
          solution: ['Balance the ledger: Cu → Cu²⁺ + 2e⁻ and 2Ag⁺ + 2e⁻ → 2Ag — n = 2 on both sides.', 'Price the seat: NCERT rows give 0.80 − 0.34 = 0.46 V; OpenStax’s finer rows give 0.7996 − 0.3400 = 0.4596, which rounds to 0.46 — the register’s carried figure.', 'Run the converter: log Kc = 2 × 0.46/0.059 = 15.6.', 'Read the constant: Kc = 3.92 × 10¹⁵ — fifteen and a half decades toward products.', 'Honesty note: the two books’ rows differ in the fourth decimal (0.80 vs 0.7996); the rounding walk 0.4596 → 0.46 shows why both arrive at one register — name your rows, round once at the end.'],
          answer: 'E°cell = 0.46 V, log Kc = 15.6, Kc = 3.92 × 10¹⁵ (OpenStax’s finer rows give 0.4596 → 0.46 — the same register)',
          figures: [{ caption: 'the rounding walk: NCERT’s rows, OpenStax’s finer rows, and the two-decimal verdict they share.', svg: fphysW(640, 320, 'Rounding walk in three columns from the two books rows to the shared 0.46 volt register', [
            pwTxt(320, 26, 'the rounding walk: two registers, one verdict', 15, fpW.ink, 'middle', '700'),
            pwBox(40, 60, 180, 122, fpW.panel, fpW.teal),
            pwTxt(130, 88, 'NCERT rows', 13, fpW.tealInk, 'middle', '700'),
            pwTxt(130, 116, '0.80 − 0.34', 12.5, fpW.ink, 'middle', '700'),
            pwTxt(130, 142, '= 0.46 V exactly', 12.5, fpW.ink, 'middle'),
            pwTxt(130, 168, 'the carried figure', 12, fpW.tealInk, 'middle'),
            pwArrow(228, 121, 252, 121, fpW.mid, 2),
            pwBox(256, 60, 180, 122, fpW.panel2, fpW.amber),
            pwTxt(346, 88, 'OpenStax finer rows', 12.5, fpW.amber, 'middle', '700'),
            pwTxt(346, 116, '0.7996 − 0.3400', 12.5, fpW.ink, 'middle', '700'),
            pwTxt(346, 142, '= 0.4596 V', 12.5, fpW.ink, 'middle'),
            pwTxt(346, 168, 'the fifth digit speaks', 12, fpW.amber, 'middle'),
            pwArrow(444, 121, 468, 121, fpW.mid, 2),
            pwBox(472, 60, 128, 122, fpW.white, fpW.sep),
            pwTxt(536, 88, 'the rounding', 12.5, fpW.ink, 'middle', '700'),
            pwTxt(536, 116, '0.4596 → 0.46', 12, fpW.tealInk, 'middle', '700'),
            pwTxt(536, 142, 'two decimals', 12, fpW.ink, 'middle'),
            pwTxt(536, 168, 'carry the day', 12, fpW.ink, 'middle'),
            pwBox(40, 206, 560, 58, fpW.white, fpW.sep),
            pwTxt(320, 232, 'log Kc = 2 × 0.46/0.059 = 15.6 → Kc = 3.92 × 10¹⁵', 13, fpW.ink, 'middle', '700'),
            pwTxt(320, 254, 'name your rows, walk them through, round once at the end', 12.5, fpW.tealInk, 'middle'),
            pwTxt(320, 300, 'the fifth digit never survives a two-decimal verdict — and never needs to', 12.5, fpW.tealInk, 'middle'),
          ]) }] },
        { q: 'Run the Zn + 2Ag⁺ register through all three lenses: compute E°cell, ΔrG° (NCERT register), and log K for Zn(s) + 2Ag⁺(aq) → Zn²⁺(aq) + 2Ag(s), and sign-check the three verdicts against each other.',
          solution: ['Balance the ledger: Zn → Zn²⁺ + 2e⁻ and 2Ag⁺ + 2e⁻ → 2Ag — n = 2.', 'Electrical lens: E°cell = 0.80 − (−0.76) = 1.56 V.', 'Gibbs lens: ΔrG° = −nFE°cell = −2 × 96487 × 1.56 = −301.04 kJ mol⁻¹ (NCERT’s Faraday).', 'Equilibrium lens: log K = nE°cell/0.059 = 2 × 1.56/0.059 = 52.88 — fifty-three decades into products.', 'Sign check: potential positive, Gibbs negative, decades positive-and-huge — the three lenses agree, and the census certifies the arithmetic.'],
          answer: 'E°cell = 1.56 V; ΔrG° = −301.04 kJ mol⁻¹; log K = 52.88 — three lenses, one strongly spontaneous verdict',
          figures: [{ caption: 'the Zn | Ag⁺ ledger construction: the run priced in volts, kilojoules per mole, and equilibrium decades, chained left to right.', svg: fphysW(680, 320, 'Zinc silver ledger construction with three lens boxes chained from volts to kilojoules to decades', [
            pwTxt(340, 26, 'one run, three currencies: the Zn + 2Ag⁺ ledger', 15, fpW.ink, 'middle', '700'),
            pwBox(40, 60, 190, 130, fpW.panel, fpW.teal),
            pwTxt(135, 86, 'the electrical lens', 12.5, fpW.tealInk, 'middle', '700'),
            pwTxt(135, 116, 'E°cell = 1.56 V', 13, fpW.ink, 'middle', '700'),
            pwTxt(135, 142, '0.80 − (−0.76)', 12, fpW.ink, 'middle'),
            pwTxt(135, 166, 'n = 2 traded', 12, fpW.ink, 'middle'),
            pwArrow(238, 125, 262, 125, fpW.mid, 2),
            pwBox(266, 60, 190, 130, fpW.panel2, fpW.amber),
            pwTxt(361, 86, 'the Gibbs lens', 12.5, fpW.amber, 'middle', '700'),
            pwTxt(361, 116, '−301.04 kJ mol⁻¹', 13, fpW.ink, 'middle', '700'),
            pwTxt(361, 142, '−2 × 96487 × 1.56 / 1000', 11.5, fpW.ink, 'middle'),
            pwTxt(361, 166, 'work delivered', 12, fpW.ink, 'middle'),
            pwArrow(464, 125, 488, 125, fpW.mid, 2),
            pwBox(492, 60, 148, 130, fpW.white, fpW.sep),
            pwTxt(566, 86, 'the equilibrium lens', 12, fpW.ink, 'middle', '700'),
            pwTxt(566, 116, 'log K = 52.88', 13, fpW.ink, 'middle', '700'),
            pwTxt(566, 142, '2 × 1.56 / 0.059', 11.5, fpW.ink, 'middle'),
            pwTxt(566, 166, 'fifty-three decades', 12, fpW.ink, 'middle'),
            pwBox(40, 214, 600, 58, fpW.white, fpW.sep),
            pwTxt(340, 240, 'E° > 0 ⟺ ΔG° < 0 ⟺ K > 1 — the census signs the ledger three times', 12.5, fpW.ink, 'middle', '700'),
            pwTxt(340, 262, 'silver ions are stripped essentially completely — the reverse run holds almost nothing', 12.5, fpW.tealInk, 'middle'),
            pwTxt(340, 306, 'the examination’s favourite multi-part walk, three lines long', 12.5, fpW.tealInk, 'middle'),
          ]) }] },
      ] },
      { level: 'L5', questions: [
        { q: 'The OpenStax register: iron displacing silver, Fe(s) + 2Ag⁺(aq) → Fe²⁺(aq) + 2Ag(s), with E°cell = +1.247 V quoted from OpenStax’s finer table rows. Compute ΔrG° (their F = 96485 C mol⁻¹) and K (their 0.0592 slope), and state both verdicts.',
          solution: ['Name the register honestly: E°cell = 1.247 V is OpenStax’s carry from its finer rows (Ag⁺ at +0.7996, Fe²⁺ at −0.447 — the fifth-digit twins of NCERT’s 0.80 and −0.44); the ledger balances at n = 2 (2Ag⁺ + 2e⁻ → 2Ag against Fe → Fe²⁺ + 2e⁻).', 'Gibbs lens with THEIR Faraday: ΔrG° = −nFE°cell = −2 × 96485 × 1.247 = −240.6 kJ mol⁻¹.', 'Equilibrium lens with THEIR slope: log K = nE°cell/0.0592 = 2 × 1.247/0.0592 = 42.128.', 'Read the constant: K = 1.3 × 10⁴² — forty-two decades into products; the silver displacement is as complete as chemistry writes.', 'Register honesty: on NCERT’s coarser rows the seat reads 0.80 − (−0.44) = 1.24 V and the verdicts move only in the third digit — the run’s character is identical either way; name the register, carry it through, round once.'],
          answer: 'ΔrG° = −240.6 kJ mol⁻¹; log K = 42.128, K = 1.3 × 10⁴² — iron strips silver ions essentially completely (OpenStax register, n = 2)' },
        { q: 'The second OpenStax register: tin reducing copper(II) to copper(I), Sn(s) + 2Cu²⁺(aq) → Sn²⁺(aq) + 2Cu⁺(aq), with E°cell = +0.291 V quoted from OpenStax’s rows. Balance the halves, compute ΔrG° and K on the OpenStax constants (F = 96485, slope 0.0592), and compare the drive with the iron-silver register of the previous exercise.',
          solution: ['Balance the halves: tin is oxidized — Sn → Sn²⁺ + 2e⁻ (anode); copper(II) is reduced to copper(I) — Cu²⁺ + e⁻ → Cu⁺, doubled to 2Cu²⁺ + 2e⁻ → 2Cu⁺ so both halves carry two electrons; n = 2.', 'Gibbs lens: ΔrG° = −nFE°cell = −2 × 96485 × 0.291 = −56.2 kJ mol⁻¹.', 'Equilibrium lens: log K = nE°cell/0.0592 = 2 × 0.291/0.0592 = 9.831, K = 6.8 × 10⁹ — ten decades into products.', 'Compare drives: the iron-silver register delivered −240.6 kJ mol⁻¹ and forty-two decades; this one delivers −56.2 kJ mol⁻¹ and ten decades — both spontaneous, one over four times dearer in Gibbs energy and thirty-two decades shallower.', 'Reading the comparison: the ladder’s gaps are the ledger’s differences — the conversions only translate them; the two registers are the same arithmetic worn by two different pairings.'],
          answer: 'ΔrG° = −56.2 kJ mol⁻¹; log K = 9.831, K = 6.8 × 10⁹ — spontaneous and ten decades deep, far below the iron-silver register’s −240.6 kJ mol⁻¹ and 1.3 × 10⁴²' },
      ] },
    ] },
  ],
}
