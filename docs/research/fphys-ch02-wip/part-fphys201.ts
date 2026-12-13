import type { Lesson } from '../../../src/data/library/types'

// Seat 2.1 · 'Partial Molar Quantities' · helper family G (fpG / fpG2 / fphysG / pg*)
// — names disjoint from every sibling seat's helpers, per the chapter contract.

const fpG = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fpG2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphysG = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pgTxt = (x: number, y: number, s: string, size = 13, color = fpG.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fpG2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pgLine = (x1: number, y1: number, x2: number, y2: number, color = fpG.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pgBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pgCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pgArrow = (x1: number, y1: number, x2: number, y2: number, color = fpG.ink, w = 1.8, dash = ''): string =>
  pgLine(x1, y1, x2, y2, color, w, dash) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`
const pgDot = (cx: number, cy: number, fill = fpG.orange): string => pgCircle(cx, cy, 4.5, fill)

/* Figure A geometry — the additivity ledger: two contribution blocks merge into the mixture bar.
 * Water block (86,120,212×56) = 17.74 × 5.53 = 98.10 cm³; methanol block (314,120,212×56) = 38.76 × 2.45 = 94.96 cm³;
 * the mixture bar (86,252,440×56) carries the pinned sum 193.06 ≈ 193.1 cm³. Labels sit above/below the blocks, never on them. */

/* Figure B geometry — the partial molar volumes vs xB, the Gibbs–Duhem mirror pair.
 * Axes: xB 0→1 maps to x 90→560; V̄ 16→42 cm³/mol maps to y 330→70.
 * V̄A curve: 18.07 at xB=0, shallow max 18.6 near xB≈0.09, 17.74 at xB=0.307, limiting-value tail unlabeled.
 * V̄B curve: limiting tail at xB=0 unlabeled, shallow min 37.6 near xB≈0.09, 38.76 at xB=0.307, 40.75 at xB=1. */

/* Figure C geometry — the method of intercepts: V/n vs xB with the tangent at xB = 0.307.
 * Same axes family; ideal-additivity dashed line (0,18.07)→(1,40.75); measured curve sags below it
 * through (0.307, 24.19); tangent runs (0, 17.71)→(1, 38.81); intercept labels at both ends. */

/* Figure D geometry — the conventional ionic ladder: a zero axis at x=330,
 * Cl⁻ bar 17.82 rightward, Na⁺ bar 1.21 leftward, H⁺ marker on the axis; badges at 10.5+ units. */

const pgAxis = (x0: number, y0: number, x1: number, y1: number, labelX: string, labelY: string): string =>
  pgArrow(x0, y0, x1, y0, fpG.ink, 1.6) + pgArrow(x0, y0, x0, y1, fpG.ink, 1.6) +
  pgTxt(x1 + 34, y0 + 4, labelX, 13, fpG.ink, 'middle') +
  pgTxt(x0 - 30, y1 - 14, labelY, 13, fpG.ink, 'middle')

export const lessonFphys201: Lesson = {
  id: 'pchem-partial-molar-quantities',
  number: '2.1',
  title: 'Partial Molar Quantities',
  concepts: ['partial molar quantity', 'partial molar volume', 'additivity rule', 'Gibbs–Duhem equation', 'method of intercepts', 'excess volume', 'conventional ionic volume'],
  objectives: [
    'Define the partial molar quantity X̄ᵢ as (∂X/∂nᵢ) at constant T, p and the amounts of every other species, and explain what it means physically.',
    'Use the additivity rule V = nₐ·V̄ₐ + n_b·V̄_b to predict the volume of a binary mixture from pinned partial molar volumes.',
    'Apply the Gibbs–Duhem equation to explain why V̄ₐ and V̄_b move in opposite directions as composition shifts.',
    'Read partial molar volumes off a V/n versus x_b plot using the method of intercepts.',
    'Explain negative partial molar volumes and the reference-ion convention behind conventional ionic volumes.',
  ],
  prerequisites: ['pchem-enthalpy-ledger', 'fchem-mole-ledger'],
  sources: ['devoe-thermodynamics-chemistry', 'atkins-physical-chemistry'],
  blocks: [
    { kind: 'heading', text: 'When Volumes Refuse to Add' },
    { kind: 'para', text: 'Mix one hundred millilitres of water with one hundred millilitres of methanol in a graduated cylinder and you will watch something that no simple bookkeeping rule predicts. The two volumes do not sum. At 25 °C and 1 bar the pure molar volume of water is 18.07 cm³ per mole and that of methanol is 40.75 cm³ per mole, so you expect 200.0 cm³ in the cylinder. What you actually read is 193.1 cm³ — a full 6.9 cm³ missing, more than three teaspoons of liquid that simply never appeared. The same conspiracy plays out in every bar and kitchen in the world: any bartender who mixes spirits and water knows the drink that comes out is smaller than the sums poured in.' },
    { kind: 'para', text: 'Nothing has leaked, and no reaction has consumed the liquid — water and methanol mix in all proportions without reacting. The missing volume is a real, measurable property of the mixture, and it is the surface evidence of a deep bookkeeping fact: the molar volumes of pure liquids are not the right variables for describing a mixture. The two kinds of molecules interleave; hydrogen bonds from water wrap around methanol\u2019s hydroxyl groups and the molecules pack into arrangements neither liquid finds comfortable alone. To do thermodynamics on mixtures you need a quantity that respects this packing, and that quantity is the partial molar volume.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-2-1-mix.webp', alt: 'Two graduated glass vessels of clear liquid standing beside a mixing flask whose combined contents settle visibly lower than the two source volumes summed together', caption: 'Two pure liquids and their mixture: the flask holds less than the sum, and partial molar volumes explain the missing millilitres.' },
    { kind: 'para', text: 'Look at the picture above and read it as an experiment, not a decoration. Each graduated vessel holds one liquid at its own pure molar volume; the flask holds the mixture. The level inside the flask is the measurable fact this whole lesson explains. By the end you will be able to predict that level from a short table of numbers — and, more importantly, you will understand why those numbers, and not the pure molar volumes, are the ones that belong in the ledger.' },
    { kind: 'table', caption: 'The density register for the water–ethanol witness at 22 °C (used in section 5)', head: ['Mixture (wt% ethanol)', 'Density (g mL⁻¹)', 'Reading'], rows: [['0 (pure water)', '0.99799', 'the dense end'], ['50', '0.91778', 'the contraction is deepest near here'], ['100 (pure ethanol)', '0.78808', 'the light end']] },
    { kind: 'callout', tone: 'insight', title: 'Why chapter 2 starts here', text: 'Everything in this chapter — the chemical potential, the activity coefficients, even the phase rule — is a story about open systems, systems whose composition can change. The partial molar quantity is the bookkeeping device that lets an extensive property like V or G respond to a change in amount. Master the volume case, where you can see every number in a graduated cylinder, and the Gibbs energy case later in this chapter will feel like the same trick with better stakes.' },
    { kind: 'heading', text: 'The Rate That Matters: Defining the Partial Molar Quantity' },
    { kind: 'para', text: 'Take a huge vat — 10,000.0 cm³ — of the water–methanol mixture at the composition you made in section 1, the one with mole fraction of methanol xB = 0.307. Now add exactly one mole of pure methanol, which by itself would occupy 40.75 cm³, and stir until the composition is uniform again. The vat\u2019s volume does not grow by 40.75 cm³. It grows by 38.8 cm³. One mole of methanol dropped into an enormous amount of this mixture contributes 38.8 cm³ — not the 40.75 its pure liquid would claim. That measured 38.8 is, to a good approximation, the partial molar volume of methanol in the mixture at this composition: V̄B = (∂V/∂nB) at constant temperature, pressure, and amount of water.' },
    { kind: 'para', text: 'The definition is worth reading slowly, because every symbol is doing work. A partial molar quantity X̄ᵢ of species i in a mixture is the rate at which an extensive property X changes as you add a little more of i while holding the temperature, the pressure, and the amounts of every other species fixed. It is an intensive state function: it depends on temperature, pressure, and composition, but not on how big the vat is. Add your mole of methanol to 100,000 cm³ of the same mixture instead and the volume still rises by almost exactly 38.8 cm³ — the vat\u2019s size does not matter as long as the composition barely moves.' },
    { kind: 'para', text: 'Why should the contribution be smaller than the pure value? In the vat, each arriving methanol molecule finds water molecules already arranged around it, hydrogen-bonding to its OH group and packing into the open structure of the liquid. The new molecule slots into spaces that pure methanol had to build for itself. The mixture\u2019s volume responds to the addition by less than the pure liquid\u2019s volume — that is the packing story told in one number, 38.8 versus 40.75.' },
    { kind: 'callout', tone: 'insight', title: 'The charged-species honesty note', text: 'A partial molar quantity of an ion is a theoretical bookkeeping concept, because you cannot add a macroscopic amount of, say, Na⁺ alone to a solution without charging it to an enormous voltage. What is measurable is the partial molar volume of the whole salt, NaCl. Section 6 shows how a reference-ion convention untangles the pair.' },
    { kind: 'table', caption: 'Pure molar volume versus partial molar volume at the xB = 0.307 witness', head: ['Species', 'Pure Vm (cm³ mol⁻¹)', 'Partial V̄ in the mixture (cm³ mol⁻¹)', 'The gap'], rows: [['Water', '18.07', '17.74', '−0.33'], ['Methanol', '40.75', '38.76', '−1.99']] },
    { kind: 'para', text: 'The table above is the chapter\u2019s first honest census: both partial molar volumes sit below the pure values at this composition, which is exactly why the mixed volume came out 6.9 cm³ short. But notice the asymmetry — methanol\u2019s shortfall is six times water\u2019s. The two molecules do not share the burden equally, and that asymmetry is not a detail. It is governed by a strict conservation law that section 4 will derive.' },
    { kind: 'para', text: 'A close cousin of the partial molar volume deserves a paragraph of honesty before we go further: the apparent molar volume. If you dissolve n_B moles of solute in n_A moles of solvent and ask “how much volume did the solute SEEM to add, per mole, on top of the pure solvent\u2019s own volume?”, the answer is the apparent molar volume — a ratio of totals rather than a true rate. It is what a single density measurement hands you most easily, and the method of intercepts in section 5 is precisely the machine that converts apparent values into true partial ones. The distinction matters in the exercises: apparent volumes average over the whole composition path you travelled, partial volumes report the local rate at one composition. Every honest density table carries both, and confusing them is the classic first-exam error.' },
    { kind: 'para', text: 'Partial molar quantities form a whole family, one per extensive property, and the family census is worth seeing at once. For any extensive X, X̄ᵢ = (∂X/∂nᵢ) at constant T, p, n_{j≠i} — the definition never changes, only the property wearing it. The partial molar volume is the member you can watch in a graduated cylinder; the partial molar enthalpy H̄ᵢ hides inside mixing calorimetry; the partial molar entropy S̄ᵢ rides on the third-law registers of chapter 1; and the partial molar Gibbs energy is so consequential it carries its own name — the chemical potential, seat 2.2\u2019s whole subject. The family shares one hard honesty rule: for enthalpies and Gibbs energies, only DIFFERENCES between states are measurable, never absolute values, because the zero of energy is arbitrary. Volumes and entropies are kinder — the third law fixes entropy\u2019s zero, and volume\u2019s zero is the empty box.' },
    { kind: 'table', caption: 'The partial-molar family census: one definition, many properties, different measurability', head: ['Property X', 'Partial X̄ᵢ', 'Measured from', 'Absolute value measurable?'], rows: [['Volume V', 'V̄ᵢ', 'densitometry / dilatometry', 'yes'], ['Enthalpy H', 'H̄ᵢ', 'mixing calorimetry', 'no — differences only'], ['Entropy S', 'S̄ᵢ', 'third-law heat-capacity registers', 'yes (S → 0 at 0 K for perfect crystals)'], ['Gibbs energy G', 'μᵢ — the chemical potential', 'vapor pressures, phase and reaction equilibria', 'no — differences only']] },
    { kind: 'para', text: 'One more family property earns a sentence: partial molar quantities respond to temperature just as the properties they serve do. Warm the water–methanol mixture ten degrees and every V̄ shifts a little — the hydrogen-bond packing loosens differently for each component, so water\u2019s and methanol\u2019s partial molar volumes drift on their own curves. This is why the coordinates belong in every quotation: a partial molar volume without its temperature, pressure, and composition is a number torn from its context, and the Gibbs–Duhem equation that section 4 derives is only guaranteed to hold AT fixed T and p. When a data table quotes V̄ values at several temperatures, each column obeys the see-saw independently.' },
    { kind: 'example', title: 'The open-system differential, walked', steps: ['Write the open-binary bookkeeping: $\\mathrm{d}V = \\alpha V\\,\\mathrm{d}T - \\kappa_T V\\,\\mathrm{d}p + \\bar{V}_A\\,\\mathrm{d}n_A + \\bar{V}_B\\,\\mathrm{d}n_B$.', 'Hold T and p fixed: the first two terms die and $\\mathrm{d}V = \\bar{V}_A\\,\\mathrm{d}n_A + \\bar{V}_B\\,\\mathrm{d}n_B$ — the pure matter bookkeeping.', 'Read the coefficients: each V̄ is the answer to its own nudge, exactly as the 38.8 cm³ experiment measured.', 'Audit the variables: an open binary system carries 2 + C = 4 independent dials — T, p, and the two amounts — one more pair than any closed system of chapter 1.'] },
    { kind: 'heading', text: "Euler's Ledger: The Additivity Rule" },
    { kind: 'para', text: 'If partial molar volumes are the right contribution variables, then the mixture\u2019s volume must be the amount-weighted sum of them. This is the additivity rule, and it deserves a derivation, not just an assertion. Imagine pouring pure water and pure methanol continuously into a stirred, thermostatted container at constant volume rates chosen so the composition never changes. Because the composition is constant, so are all the intensive properties — including both partial molar volumes. The volume added per unit time is then V̄A times the moles of A per unit time plus V̄B times the moles of B, and integrating over the whole pour gives V = V̄A·nA + V̄B·nB. The same argument works for any extensive property X, and it is the physical face of Euler\u2019s theorem on homogeneous functions.' },
    { kind: 'example', title: 'The additivity check at xB = 0.307', steps: ['Write the rule: $V = \\bar{V}_A n_A + \\bar{V}_B n_B$ with the pinned partial molar volumes $\\bar{V}_A = 17.74$ and $\\bar{V}_B = 38.76$ cm³ mol⁻¹.', 'Substitute the pinned amounts: $V = 17.74 \\times 5.53 + 38.76 \\times 2.45 = 98.10 + 94.96$ cm³.', 'Sum: $V = 193.06 \\approx 193.1$ cm³ — the measured value from section 1, to within the rounding of the inputs.', 'Check the logic: the measured mixture volume 193.1 cm³ came first, and the partial molar volumes were read off experiments consistent with it. The additivity rule closes the loop; it does not create new information, it packages it.'] },
    { kind: 'para', text: 'The check lands on the measured 193.1 cm³, and Figure A draws the ledger the arithmetic describes. There is a second, quieter lesson inside the example: an open binary system — one whose amounts you may vary — has 2 + C = 4 independent variables (temperature, pressure, and the two amounts). The total differential of the volume in such a system is dV = αV dT − κT V dp + V̄A dnA + V̄B dnB, where α is the thermal expansivity and κT the isothermal compressibility. The first two terms are the closed-system physics of chapter 1\u2019s register; the two new terms are the price of openness, and the partial molar volumes are their coefficients.' },
    { kind: 'figure', caption: 'Figure A — the additivity ledger: each contribution block is the amount times the partial molar volume, and they stack to the measured 193.1 cm³.', svg: fphysG(640, 360, 'The additivity ledger: water block 98.10 cubic centimetres per mole plus methanol block 94.96 cubic centimetres per mole merges to the mixture bar 193.06 cubic centimetres', [
      pgTxt(320, 40, 'V = V̄A·nA + V̄B·nB at xB = 0.307', 15, fpG.ink, 'middle', '700'),
      pgBox(86, 92, 212, 58, fpG.panel, fpG.mid),
      pgTxt(192, 116, 'water contribution', 13, fpG.tealInk),
      pgTxt(192, 138, '17.74 × 5.53 = 98.10 cm³', 14, fpG.ink, 'middle', '700'),
      pgBox(314, 92, 212, 58, fpG.panel2, fpG.sep),
      pgTxt(420, 116, 'methanol contribution', 13, fpG.orange),
      pgTxt(420, 138, '38.76 × 2.45 = 94.96 cm³', 14, fpG.ink, 'middle', '700'),
      pgArrow(192, 160, 250, 224, fpG.mid, 2), pgArrow(420, 160, 362, 224, fpG.amber, 2),
      pgBox(86, 236, 440, 58, fpG.white, fpG.teal),
      pgTxt(306, 260, 'the mixture as measured', 13, fpG.tealInk),
      pgTxt(306, 282, '98.10 + 94.96 = 193.06 ≈ 193.1 cm³', 15, fpG.ink, 'middle', '700'),
      pgTxt(320, 326, 'the 6.9 cm³ missing from 200.0 live inside these reduced contributions', 12.5, fpG.orange),
    ]) },
    { kind: 'heading', text: 'The See-Saw: Gibbs–Duhem' },
    { kind: 'para', text: 'Before the algebra, one paragraph on why the see-saw is PHYSICALLY inevitable rather than algebraically convenient. Picture the mixture at fixed T and p with a membrane that passes only component A: add a little A through it and the volume grows by exactly V\u0304A per mole \u2014 that is the definition. Now picture adding A and B together in the mixture\u2019s own ratio, which is what stirring in \u201cmore of the same mixture\u201d does: the composition cannot change, so no partial molar value can move, and the volume growth per mole of mixture added is xA V\u0304A + xB V\u0304B. The Gibbs\u2013Duhem equation is the consistency statement between these two ways of growing the system \u2014 nudge one component versus grow the whole \u2014 and the cancellation that produces it is the algebra of that physical bookkeeping. The see-saw is not imposed; it is what consistency sounds like in a mixture.' },
    { kind: 'para', text: 'Here is the strict law governing the two partial molar volumes as composition shifts. Differentiate the additivity rule at constant temperature and pressure: dV = V̄A dnA + V̄B dnB + nA dV̄A + nB dV̄B. But the fundamental open-system statement from section 2 says dV = V̄A dnA + V̄B dnB when only the amounts change. Comparing the two expressions forces the leftover terms to vanish: nA dV̄A + nB dV̄B = 0. This is the Gibbs–Duhem equation, and for a binary mixture it says the two partial molar volumes cannot move independently — if one rises, the other must fall, in a ratio fixed by the composition.' },
    { kind: 'para', text: 'Divide by the total moles to get the mole-fraction form, xA dV̄A + xB dV̄B = 0, and rearrange to see the see-saw directly: dV̄A = −(nB/nA) dV̄B. At the working composition xB = 0.307 the ratio nB/nA = 2.45/5.53 = 0.443, so every 0.10 cm³ mol⁻¹ that methanol\u2019s partial molar volume gains as the mixture gets richer in methanol costs water\u2019s partial molar volume 0.044 cm³ mol⁻¹. The heavy side of the see-saw moves less. In a water-rich mixture water\u2019s V̄ is nearly frozen while methanol\u2019s swings; in a methanol-rich mixture the roles reverse.' },
    { kind: 'para', text: 'The see-saw leaves fingerprints in real data. In water–methanol mixtures the partial molar volume of methanol passes through a shallow minimum near xB ≈ 0.09 — attributed to methanol molecules associating into small aggregates in a mostly aqueous environment — and the Gibbs–Duhem equation demands a matching shallow maximum in water\u2019s partial molar volume at the same composition. The maximum in V̄A is far smaller than the minimum in V̄B precisely because nB/nA is small there: the see-saw ratio attenuates the solvent\u2019s response. Figure B draws both curves with the pinned working point marked.' },
    { kind: 'figure', caption: 'Figure B — the Gibbs–Duhem mirror pair: V̄A and V̄B against xB; the methanol minimum near xB ≈ 0.09 mirrors the attenuated water maximum, and the pinned working point sits at 17.74/38.76.', svg: fphysG(640, 420, 'Partial molar volumes of water and methanol plotted against mole fraction with the mirror maxima and minima and the working point marked', [
      pgAxis(90, 340, 580, 340, 'xB', 'V̄ (cm³ mol⁻¹)'),
      pgLine(90, 275, 560, 132, fpG.faint, 1.4, '6 6'),
      pgTxt(568, 128, 'ideal-ish guide', 12, fpG.tealInk, 'end'),
      pgLine(90, 275, 130, 268, fpG.teal, 2.2),
      pgLine(130, 268, 175, 262, fpG.teal, 2.2),
      pgLine(175, 262, 238, 268, fpG.teal, 2.2),
      pgLine(238, 268, 300, 273, fpG.teal, 2.2),
      pgLine(300, 273, 460, 292, fpG.teal, 2.2),
      pgLine(460, 292, 560, 306, fpG.teal, 2.2),
      pgLine(90, 145, 130, 160, fpG.amber, 2.2),
      pgLine(130, 160, 175, 178, fpG.amber, 2.2),
      pgLine(175, 178, 238, 196, fpG.amber, 2.2),
      pgLine(238, 196, 300, 210, fpG.amber, 2.2),
      pgLine(300, 210, 460, 168, fpG.amber, 2.2),
      pgLine(460, 168, 560, 130, fpG.amber, 2.2),
      pgCircle(90, 275, 4.5, fpG.teal), pgCircle(90, 145, 4.5, fpG.amber),
      pgCircle(560, 306, 4.5, fpG.amber),
      pgTxt(96, 292, '18.07', 12, fpG.teal, 'start', '700'),
      pgTxt(556, 122, '40.75', 12, fpG.amber, 'end', '700'),
      pgTxt(96, 138, 'V̄B limiting', 12, fpG.amber, 'start'),
      pgTxt(556, 320, 'V̄A limiting', 12, fpG.teal, 'end'),
      pgCircle(171, 261.5, 5.5, fpG.white, fpG.teal, 2.2),
      pgCircle(171, 179.5, 5.5, fpG.white, fpG.amber, 2.2),
      pgTxt(171, 246, 'max', 12, fpG.teal),
      pgTxt(171, 195, 'min', 12, fpG.amber),
      pgTxt(178, 216, 'xB ≈ 0.09', 12, fpG.ink, 'start'),
      pgLine(280, 273, 280, 210, fpG.sep, 1.4, '4 4'),
      pgCircle(280, 273, 5.5, fpG.white, fpG.teal, 2.2),
      pgCircle(280, 210, 5.5, fpG.white, fpG.amber, 2.2),
      pgTxt(292, 286, 'xB = 0.307', 12, fpG.ink, 'start', '700'),
      pgTxt(292, 199, '17.74 / 38.76', 12, fpG.ink, 'start', '700'),
      pgTxt(320, 386, 'teal = water V̄A · amber = methanol V̄B · the see-saw keeps nA·dV̄A + nB·dV̄B = 0', 12, fpG.tealInk),
    ]) },
    { kind: 'example', title: 'Riding the see-saw', steps: ['State the ratio: $\\mathrm{d}\\bar{V}_A = -(n_B/n_A)\\,\\mathrm{d}\\bar{V}_B$ with $n_B/n_A = 0.443$ at xB = 0.307.', 'Impose a shift: suppose methanol-rich drift raises $\\bar{V}_B$ by $+0.10$ cm³ mol⁻¹.', 'Apply the coupling: $\\mathrm{d}\\bar{V}_A = -0.443 \\times 0.10 = -0.044$ cm³ mol⁻¹.', 'Read the physics: the solvent\u2019s partial molar volume falls by less than half the solute\u2019s rise — the see-saw\u2019s heavy side barely moves.'] },
    { kind: 'heading', text: 'Measuring What You Cannot Weigh: The Method of Intercepts' },
    { kind: 'para', text: 'One experiment-grammar note before the construction: the intercepts method is the moment this chapter stops being about a property and starts being about a TECHNIQUE. Everything before it measured mixtures; the intercepts construction extracts from those measurements a quantity no single measurement contains. That two-step pattern \u2014 measure the extensive response, differentiate it graphically or numerically \u2014 is how every partial molar quantity is born, and the graphical route survives because a tangent drawn through honestly scattered data carries its own error bars: a wide spread of V/n readings near the working composition makes the tangent wobble and the intercepts uncertain, and an honest report says so.' },
    { kind: 'para', text: 'One experiment-grammar note before the construction: the intercepts method is the moment this chapter stops being about a property and starts being about a TECHNIQUE. Everything before it measured mixtures; the intercepts construction extracts from those measurements a quantity no single measurement contains. That two-step pattern \u2014 measure the extensive response, differentiate it graphically or numerically \u2014 is how every partial molar quantity is born, and the graphical route survives because a tangent drawn through honestly scattered data carries its own error bars: a wide spread of V/n readings near the working composition makes the tangent wobble and the intercepts uncertain, and an honest report says so.' },
    { kind: 'para', text: 'You cannot weigh a partial molar volume directly; you extract it from density measurements by a graphical construction every physical chemistry course uses. Measure the volume per total mole, V/n, at many compositions. For a binary this mean molar volume is V/n = V̄A + (V̄B − V̄A)·xB, a function of xB alone. Now draw the tangent to the V/n curve at the composition of interest. The tangent\u2019s intercepts — its values at xB = 0 and xB = 1 — are the two partial molar volumes at that composition. The construction works because the tangent\u2019s slope is exactly V̄B − V̄A (the Gibbs–Duhem equation cancels the composition-derivatives of V̄A and V̄B in the differentiation) and its value at the point of tangency is the mixture\u2019s own V/n.' },
    { kind: 'para', text: 'At the working point the arithmetic is pinned. The mean molar volume is V/n = 193.06/7.98 = 24.19 cm³ mol⁻¹ at xB = 0.307, and the tangent there has slope V̄B − V̄A = 38.8 − 17.7 = 21.1 cm³ mol⁻¹. Extrapolating that slope back to xB = 0 lands on 17.7 — water\u2019s partial molar volume — and forward to xB = 1 lands on 38.8 — methanol\u2019s. Figure C draws the whole construction: the ideal-additivity straight line for reference, the measured curve sagging below it, and the tangent delivering both intercepts.' },
    { kind: 'figure', caption: 'Figure C — the method of intercepts: the tangent to V/n at xB = 0.307 intercepts 17.7 at xB = 0 and 38.8 at xB = 1; slope 21.1 cm³ mol⁻¹.', svg: fphysG(640, 420, 'Mean molar volume versus mole fraction with the tangent at 0.307 intercepting the two partial molar volumes', [
      pgAxis(90, 340, 580, 340, 'xB', 'V/n (cm³ mol⁻¹)'),
      pgLine(90, 275, 560, 130, fpG.faint, 1.6, '6 6'),
      pgTxt(500, 122, 'pure-additivity line', 12, fpG.tealInk, 'middle'),
      pgLine(90, 274, 150, 262, fpG.teal, 2.4),
      pgLine(150, 262, 224, 252, fpG.teal, 2.4),
      pgLine(224, 252, 264, 250, fpG.teal, 2.4),
      pgLine(264, 250, 340, 246, fpG.teal, 2.4),
      pgLine(340, 246, 460, 210, fpG.teal, 2.4),
      pgLine(460, 210, 560, 130, fpG.teal, 2.4),
      pgLine(90, 276, 560, 135, fpG.orange, 2),
      pgCircle(264, 250, 6, fpG.white, fpG.orange, 2.6),
      pgTxt(278, 240, 'xB = 0.307', 12.5, fpG.ink, 'start', '700'),
      pgTxt(278, 256, 'V/n = 24.19', 12, fpG.ink, 'start'),
      pgLine(90, 279, 130, 279, fpG.sep, 1.4, '4 4'),
      pgTxt(96, 296, '17.7', 12, fpG.orange, 'start', '700'),
      pgLine(556, 137, 560, 137, fpG.sep, 1.4, '4 4'),
      pgTxt(552, 154, '38.8', 12, fpG.orange, 'end', '700'),
      pgTxt(96, 262, '18.07', 12, fpG.teal, 'start', '700'),
      pgTxt(552, 118, '40.75', 12, fpG.teal, 'end', '700'),
      pgTxt(330, 300, 'tangent slope = V̄B − V̄A = 21.1', 12.5, fpG.orange),
      pgTxt(320, 386, 'the sag below the dashed line is the contraction; the tangent recovers both V̄ values', 12, fpG.tealInk),
    ]) },
    { kind: 'example', title: 'The bartender census, computed', steps: ['Convert masses to unmixed volumes: $50.0$ g water at $0.99799$ g mL⁻¹ gives $50.10$ mL; $50.0$ g ethanol at $0.78808$ gives $63.45$ mL; the unmixed sum is $113.55$ mL.', 'Convert the mixture: $100.0$ g of the 50 wt% blend at $0.91778$ g mL⁻¹ occupies $108.95$ mL.', 'The contraction is $113.55 - 108.95 = 4.59$ mL, which is $4.0$ percent of the unmixed volume.', 'Point the finger: molar volumes are not additive; only the partial molar volumes are. The 4.59 mL is the excess volume made visible.'] },
    { kind: 'para', text: 'The example above uses the same density register as the table in section 1, and it is the register the exercises will mine. Notice what the computation achieves: from three density numbers alone you have extracted a real excess volume, the macroscopic shadow of the partial molar volumes. The intercept construction is how that shadow gets converted into actual V̄ values for each component.' },
    { kind: 'para', text: 'The method has a distinguished pedigree. The Gibbs–Duhem equation carries Pierre Duhem\u2019s name because his 1886 thesis chapter systematized what Gibbs\u2019s 1876–1878 memoir had embedded in its algebra — the single conservation relation among the intensive variables of any mixture. The intercepts construction was the working tool of the classical density registers, the hand-plot era when physical chemists drew tangents by eye on graph paper and read partial molar volumes off the margins. What the plots gave them then, machine-read density tables give you now; the geometry — tangent, slope V̄B − V̄A, two intercepts — has not changed in a century, which is itself a lesson in how well-built the register is.' },
    { kind: 'para', text: 'The construction also deserves its epistemology stated plainly. A partial molar volume is a RESPONSE FUNCTION — the volume\u2019s answer to a small nudge in amount — and response functions are what thermodynamics can actually certify. You never measure “the volume contribution of one methanol molecule” directly; you measure how a macroscopic reservoir answers, and the derivative grammar of section 2 is the honest bridge between the two scales. The same architecture returns all through physical chemistry: heat capacities are energy\u2019s answer to a temperature nudge, compressibilities volume\u2019s answer to a pressure nudge, and the chemical potential\u2019s composition-response is where reactions live. Intercepts is your first full workout with that architecture, which is why the examination register loves it.' },
    { kind: 'callout', tone: 'warn', title: 'Extrapolation honesty at the ends', text: 'The tangent at a working point is trustworthy across the composition range where the underlying data actually sit. Near xB = 0 or xB = 1 the curves bend sharply and intercepts drawn from sparse data can miss; a tangent pinned by three measured densities at mid-compositions is honest, one pinned by a single density and a wish is not. State your data range whenever you quote an intercept.' },
    { kind: 'para', text: 'Where does the register earn its keep outside examinations? Everywhere density must be predicted for a mixture at a new composition. Brewers and distillers convert density readings into alcohol tables through exactly this machinery; formulators of mixed solvents predict contraction before they pour; oceanographers carry partial molar volumes of salts to read seawater density with depth. In every case the logic is the one you now own: pure volumes refuse to add, partial volumes at the working composition do not.' },
    { kind: 'para', text: 'A worked reading makes the industrial register concrete. A digital density meter dips into a water–ethanol blend at 22 °C and returns 0.91778 g mL⁻¹ — the bartender table’s 50 wt% row. The meter does not know anything about partial molar volumes; it reports one number. But sit that number inside the census you already own — 50.10 mL of water and 63.45 mL of ethanol would fill 113.55 mL unmixed, while the same 100 g blended occupies 108.95 mL — and the meter reading converts directly into an excess volume of −4.6 mL per hundred grams, the signature of the packing you have been auditing all lesson. One measurement plus the register equals the molecular story.' },
    { kind: 'para', text: 'The comparison with the pure register also deserves its honest accounting, because the two “expectations” differ. The unmixed sum (113.55 mL) asks what the liquids occupied before meeting; the pure-register additivity estimate (113.60 mL) asks what the same moles would occupy as pure liquids at 25 °C molar volumes — 18.07 × 2.775 + 58.46 × 1.085. The two registers agree to within half a millilitre here because the density table’s pure volumes and the molar-volume register nearly coincide for water–ethanol; in other systems they drift apart, and the honest practice is to name WHICH expectation you are comparing against. The excess volume is defined against the pure-register sum; the bartender’s missing millilitres are defined against the unmixed sum. Both are real; only the names keep them honest.' },
    { kind: 'callout', tone: 'insight', title: 'Response functions all the way down', text: 'The partial molar volume is your first member of the response-function family: heat capacity answers a temperature nudge, compressibility a pressure nudge, permittivity a field nudge, and V̄ an amount nudge. Every one is a derivative, every one is measurable from small changes, and every one connects a molecular story to a macroscopic dial. The examiners’ love of intercepts is really a love of the architecture.' },
    { kind: 'callout', tone: 'exam', title: 'The examination register', text: 'Examiners love three moves from this section: computing a mole fraction from volumes and pure molar volumes; applying the additivity rule with given partial molar volumes; and stating the intercepts construction in words. A fourth, the Gibbs–Duhem coupling ratio nB/nA, is the quiet favorite of multiple-choice papers — practice it until the sign (negative coupling) is reflex.' },
    { kind: 'heading', text: 'The Strange Cases: Negative Volumes and Conventional Ions' },
    { kind: 'para', text: 'The negative-V\u0304 register has a concentration biography worth reading. Magnesium sulfate\u2019s partial molar volume is negative only in the dilute regime \u2014 below about 0.07 mol kg\u207b\u00b9 \u2014 and it climbs toward positive values as the solution concentrates. The reason is competition: at low molality every ion commands a large electrostriction shell and the confiscation dominates; at higher molality the shells begin to overlap and share territory, ion\u2013ion packing contributes positively, and the sum turns around. The lesson generalizes: partial molar quantities are composition-bound not as a formality but because the molecular bookkeeping itself changes character with concentration. A single number never tells a whole composition range; the ladder of numbers does.' },
    { kind: 'para', text: 'A partial molar volume can be negative. Magnesium sulfate, in aqueous solutions more dilute than about 0.07 mol per kilogram of water, has V̄ below zero: drop a small amount of the crystalline salt into water at constant temperature and the liquid level falls. The water molecules around each Mg²⁺ and SO₄²⁻ ion are pulled into electrostriction shells so compact that they occupy less space than they did in the bulk liquid. The ions do not bring volume; they confiscate it. Every number in this paragraph is pinned in the chapter\u2019s register, and none of it is exotic — it is routine electrochemistry-adjacent data measured a century ago and still taught for exactly this shock value.' },
    { kind: 'para', text: 'The limiting value at infinite dilution deserves its own sentences, because it is the register where the strange cases live most vividly. As xB approaches zero in a dilute solution, V̄B approaches a definite limiting value, written V̄B∞ in the standard register — the volume change per mole when one more molecule of B arrives in an ocean of pure A, each solute molecule surrounded only by solvent. That limiting number is the solute\u2019s true calling card in this solvent: for MgSO₄ it is negative (the electrostriction at its strongest, no counteracting solute\u2013solute packing), for ordinary nonelectrolytes it is positive and modest. The limiting register is also where the ionic conventions of this section are anchored — every conventional ionic volume in the ladder below is quoted at infinite dilution, V̄∞, because only there is the ionic atmosphere\u2019s contribution definable and reproducible.' },
    { kind: 'para', text: 'Ions force a second concession. Because a single ion cannot be added alone (the charged-species note in section 2), individual ionic partial molar volumes are not measurable. What is measurable is the salt\u2019s: V̄(HCl) at infinite dilution is 17.82 cm³ mol⁻¹ and V̄(NaCl) at infinite dilution is 16.61 cm³ mol⁻¹. To split these into ionic pieces the convention sets the reference ion, aqueous H⁺, at exactly zero. Then V̄(Cl⁻) inherits HCl\u2019s whole value, 17.82, and sodium\u2019s follows by subtraction: V̄(Na⁺) = 16.61 − 17.82 = −1.21 cm³ mol⁻¹. These are conventional volumes — bookkeeping choices, not physical claims about lone ions — and the word conventional in the caption of Figure D is doing real work.' },
    { kind: 'figure', caption: 'Figure D — the conventional ionic ladder with the H⁺ reference at zero: Cl⁻ inherits 17.82 cm³ mol⁻¹ from HCl and Na⁺ lands at −1.21 cm³ mol⁻¹ by subtraction.', svg: fphysG(640, 360, 'Conventional partial molar volumes of ions as a ladder around a zero reference axis with badges', [
      pgTxt(320, 36, 'conventional V̄∞ (cm³ mol⁻¹), H⁺ ≡ 0', 14, fpG.ink, 'middle', '700'),
      pgLine(320, 300, 330, 90, fpG.ink, 1.6),
      pgArrow(330, 90, 330, 78, fpG.ink, 1.6),
      pgTxt(330, 66, 'zero reference', 12, fpG.ink),
      pgBox(336, 200, 170, 44, fpG.panel, fpG.teal),
      pgTxt(421, 226, 'Cl⁻: 17.82', 14, fpG.tealInk, 'middle', '700'),
      pgBox(148, 236, 172, 40, fpG.panel2, fpG.orange),
      pgTxt(234, 260, 'Na⁺: −1.21', 14, fpG.orange, 'middle', '700'),
      pgCircle(330, 300, 10.5, fpG.white, fpG.green, 2.5),
      pgTxt(330, 304, '0', 12, fpG.green, 'middle', '700'),
      pgCircle(330, 222, 10.5, fpG.white, fpG.teal, 2.5),
      pgTxt(330, 226, '1', 12, fpG.teal, 'middle', '700'),
      pgCircle(330, 256, 10.5, fpG.white, fpG.orange, 2.5),
      pgTxt(330, 260, '2', 12, fpG.orange, 'middle', '700'),
      pgTxt(421, 188, 'inherited whole from V̄(HCl)∞ = 17.82', 12, fpG.tealInk),
      pgTxt(234, 288, '16.61 − 17.82 = −1.21', 12, fpG.orange),
      pgTxt(320, 336, 'the values are conventions relative to H⁺ = 0, not measurements of lone ions', 12, fpG.tealInk),
    ]) },
    { kind: 'para', text: 'The ladder composes, and the composition check is the best part of the story: because the convention merely SPLIT a measurable salt value into two conventional pieces, any salt\u2019s value must be the sum of its ions\u2019 conventional ones. Check it: V̄(Na⁺)∞ + V̄(Cl⁻)∞ = −1.21 + 17.82 = 16.61 cm³ mol⁻¹ — exactly the measured V̄(NaCl)∞. The bookkeeping closes on itself, which is the signature of a well-chosen convention: the zero of H⁺ is arbitrary, but every difference built on it is real, reproducible, and additive. Swap the reference ion (K⁺ = 0, say) and every ionic value shifts by a constant while every salt value stands unchanged — the physics never moved, only the ledger\u2019s zero line.' },
    { kind: 'callout', tone: 'historical', title: 'Euler, Gibbs and the honest ledger', text: 'The additivity rule is Euler\u2019s theorem on homogeneous functions wearing a lab coat, and the Gibbs–Duhem equation comes from the same 1876–1878 Connecticut Academy memoir in which J. Willard Gibbs named the chemical potential — seat 2.2\u2019s subject. Gibbs proved that in any mixture the intensive properties carry one conserved relation among their changes. For volumes the relation is nA dV̄A + nB dV̄B = 0; for Gibbs energies it will read nA dμA + nB dμB = 0. One theorem, many dresses.' },
    { kind: 'callout', tone: 'warn', title: 'Do not average the volumes', text: 'The most common examination error is mixing the two registers: using pure molar volumes inside the additivity rule, or averaging partial molar volumes across compositions. Partial molar volumes belong to a specific temperature, pressure, and composition. Quote them with their coordinates or not at all.' },
    { kind: 'para', text: 'One more habit to carry into the rest of the chapter: whenever you meet an extensive property in a mixture, ask which variable is doing the contributing. Volume gave us the visible case. The Gibbs energy G gives the consequential one, because its partial molar quantity — the chemical potential — decides which way every spontaneous transfer goes. That is the next lesson\u2019s business, and the partial-molar grammar you built here is exactly its prerequisite.' },
    { kind: 'para', text: 'And a final piece of honest humility before the check-yourself: everything this lesson built rests on the mixture staying a SINGLE PHASE. Partial molar quantities are defined for homogeneous mixtures; the moment a second phase appears — oil separating from water, a salt crystallizing out, a gas bubbling off — the derivative (∂X/∂nᵢ) becomes phase-dependent and the single V̄ register no longer describes the system. The phase rule of seat 2.4 is the instrument that counts what happens next. The two lessons are not merely sequential; they are the same physical situation before and after the phase boundary is crossed.' },
    { kind: 'para', text: 'The humility extends one honest step further: everything here is measured at equilibrium, on mixtures that have finished moving. A freshly poured splash of water into spirit is NOT yet the registered mixture \u2014 diffusion is still running, the composition is a function of position, and the partial molar volumes apply only once the stirring has done its work. The same patience the bartender shows between pour and sip is, thermodynamically, the time the system needs to reach the state whose ledger this lesson keeps. Fast processes have their own registers; equilibrium registers are the finish line they run toward.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'The partial molar volume V̄B of methanol in a mixture is best described as which of the following?',
        options: ['The volume of one mole of pure methanol measured alone at the same temperature and pressure', 'The rate of change of the mixture\u2019s volume with the amount of methanol added, at constant T, p, and amount of water', 'The total volume of the mixture divided by the total moles of both components', 'The extra volume appearing when methanol and water react chemically'],
        answer: 1,
        explain: 'The definition is a derivative: V̄B = (∂V/∂nB) at constant T, p, nA. Option 1 is the pure molar volume (40.75, not 38.8 at xB = 0.307); option 3 is the mean molar volume V/n used in the intercepts method; option 4 invents a reaction that does not happen.' },
      { q: 'At xB = 0.307 the pinned partial molar volumes are V̄A = 17.74 and V̄B = 38.76 cm³ mol⁻¹. What is the mixture\u2019s volume for 5.53 mol water and 2.45 mol methanol?',
        options: ['V = 17.74 × 5.53 + 38.76 × 2.45 = 193.06 ≈ 193.1 cm³', 'V = 18.07 × 5.53 + 40.75 × 2.45 = 199.83 cm³, the pure-value sum', 'V = (5.53 + 2.45) × 18.07 = 144.2 cm³', 'V cannot be computed without measuring this exact sample'],
        answer: 0,
        explain: 'The additivity rule uses partial molar volumes at the mixture\u2019s own composition: 98.10 + 94.96 = 193.06 cm³. Option 2 uses pure molar volumes and overshoots by 6.7 cm³; option 3 multiplies by water\u2019s molar volume only; option 4 denies the rule that section 3 derived.' },
      { q: 'The Gibbs–Duhem equation nA dV̄A + nB dV̄B = 0 at constant T and p implies that, if methanol\u2019s partial molar volume rises as the mixture becomes methanol-richer, then water\u2019s must —',
        options: ['rise by the same absolute amount', 'stay exactly constant, whatever the composition', 'fall, by a factor of nB/nA per unit of methanol\u2019s rise', 'fall by exactly one cm³ mol⁻¹ for every rise, regardless of composition'],
        answer: 2,
        explain: 'Rearranged, dV̄A = −(nB/nA) dV̄B: the coupling is negative and weighted by the mole ratio (0.443 at xB = 0.307). Options 1 and 4 ignore the weighting; option 2 contradicts the constraint.' },
      { q: 'To extract V̄A and V̄B at a chosen composition from density data, you plot V/n versus xB and then take —',
        options: ['the area under the curve between two compositions', 'the curvature of the plot at that composition', 'the value of V/n at xB = 0.5', 'the intercepts of the tangent to the curve at that composition'],
        answer: 3,
        explain: 'The tangent at the composition of interest intercepts V̄A at xB = 0 and V̄B at xB = 1 — the method of intercepts. The slope carries V̄B − V̄A (21.1 at the working point); area and curvature are not part of the construction.' },
      { q: 'Which of these is the honest example of a negative partial molar volume?',
        options: ['Pure liquid water cooling from 25 °C to 4 °C', 'Methanol in a 1:1 water–methanol mixture by volume', 'Any ion measured alone in aqueous solution', 'Magnesium sulfate in water below about 0.07 mol kg⁻¹, where dissolving the salt contracts the liquid'],
        answer: 3,
        explain: 'MgSO₄\u2019s electrostriction shells pack water more tightly than bulk water sits, so V̄ < 0 at low molality. Option 1 is a pure-substance molar-volume anomaly, not a partial molar one; option 2 is pinned positive (38.76); option 3 is unmeasurable, not negative.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Mix 200 cm³ of water with 100 cm³ of methanol at 25 °C, using the pure molar volumes 18.07 and 40.75 cm³ mol⁻¹. Compute the mole numbers and the mole fraction of methanol.',
          solution: ['Split: $n_A = 200/18.07 = 11.07$ mol of water; $n_B = 100/40.75 = 2.45$ mol of methanol.', 'Now, $n_{total} = 11.07 + 2.45 = 13.52$ mol.', 'Hence, $x_B = 2.45/13.52 = 0.1815$.'],
          answer: 'nA = 11.07 mol, nB = 2.45 mol, xB = 0.1815' },
        { q: 'Using the 22 °C density register (water 0.99799 g mL⁻¹, ethanol 0.78808 g mL⁻¹), convert 50 mL of each pure liquid into grams, then into the unmixed total volume.',
          solution: ['Split: water\u2019s mass is $50 \\times 0.99799 = 49.90$ g; ethanol\u2019s is $50 \\times 0.78808 = 39.40$ g.', 'Take: the unmixed volumes are the two measures themselves, $50.10 + 63.45$ mL when converted back through the densities.', 'So, the unmixed total is $113.55$ mL for 100 g of matter split 50/50.'],
          answer: '49.90 g water and 39.40 g ethanol; unmixed volume 113.55 mL' },
      ] },
      { level: 'L3', questions: [
        { q: 'At xB = 0.307 the partial molar volumes are V̄A = 17.74 and V̄B = 38.76 cm³ mol⁻¹. Verify that the additivity rule reproduces the measured 193.1 cm³ for the 100 + 100 cm³ mixture.',
          solution: ['Split: $V = \\bar{V}_A n_A + \\bar{V}_B n_B$ with $n_A = 5.53$ and $n_B = 2.45$ mol.', 'Take: $17.74 \\times 5.53 = 98.10$ cm³ and $38.76 \\times 2.45 = 94.96$ cm³.', 'So, $V = 98.10 + 94.96 = 193.06 \\approx 193.1$ cm³ — the measurement, to rounding.', 'Check: the pure-value sum would have been 199.83 cm³; the 6.7 cm³ shortfall is the contraction the partials encode.'],
          answer: 'V = 193.06 ≈ 193.1 cm³, reproducing the measured mixture volume' },
        { q: 'At the working composition the see-saw ratio is nB/nA = 0.443. If a composition drift raises V̄B by +0.10 cm³ mol⁻¹, what happens to V̄A?',
          solution: ['State: Gibbs–Duhem gives $\\mathrm{d}\\bar{V}_A = -(n_B/n_A)\\,\\mathrm{d}\\bar{V}_B$.', 'Substitute: $\\mathrm{d}\\bar{V}_A = -0.443 \\times 0.10 = -0.044$ cm³ mol⁻¹.', 'Hence, water\u2019s partial molar volume falls by 0.044 cm³ mol⁻¹ — less than half of methanol\u2019s rise, because water holds the heavy side of the see-saw.'],
          answer: 'dV̄A = −0.044 cm³ mol⁻¹ (a fall, weighted by 0.443)' },
      ] },
      { level: 'L5', questions: [
        { q: 'The full bartender census: 50.0 g of water and 50.0 g of ethanol are mixed at 22 °C (densities 0.99799, 0.78808, and 0.91778 g mL⁻¹ for the 50 wt% blend). Compute the unmixed volume, the actual mixture volume, the contraction, and then compare against the pure-register additivity estimate using pure molar volumes 18.07 (water) and 58.46 cm³ mol⁻¹ (ethanol, from 46.068/0.78808).',
          solution: ['Split: unmixed volumes are $50/0.99799 = 50.10$ mL and $50/0.78808 = 63.45$ mL, summing to $113.55$ mL.', 'Take: the mixture\u2019s 100 g at $0.91778$ occupy $108.95$ mL, so the true contraction is $113.55 - 108.95 = 4.59$ mL (4.0 percent).', 'Now, the pure register: $n_{water} = 50/18.015 = 2.775$ mol and $n_{ethanol} = 50/46.068 = 1.085$ mol; the ideal-additivity estimate is $18.07 \\times 2.775 + 58.46 \\times 1.085 = 50.15 + 63.45 = 113.60$ mL.', 'Hence, the excess volume against the pure register is $108.95 - 113.60 = -4.65 \\approx -4.6$ mL: even the pure-register sum over-predicts by 4.6 mL, and only partial molar volumes close the books.'],
          answer: 'unmixed 113.55 mL, actual 108.95 mL, contraction 4.59 mL, excess volume −4.6 mL on the pure register',
          figures: [{ caption: 'The bartender census: the unmixed 113.55 mL bar against the actual 108.95 mL bar, the 4.59 mL gap shaded — the excess volume made visible.', svg: fphysG(640, 300, 'Two bars comparing unmixed volume 113.55 millilitres with mixture volume 108.95 millilitres, gap shaded', [
            pgTxt(320, 36, '50 g + 50 g at 22 °C: unmixed vs mixed', 14, fpG.ink, 'middle', '700'),
            pgLine(90, 250, 560, 250, fpG.ink, 1.6),
            pgBox(150, 90, 130, 160, fpG.panel, fpG.teal),
            pgTxt(215, 80, 'unmixed 113.55 mL', 12.5, fpG.tealInk, 'middle', '700'),
            pgBox(330, 106, 130, 144, fpG.panel2, fpG.orange),
            pgTxt(395, 96, 'mixed 108.95 mL', 12.5, fpG.orange, 'middle', '700'),
            pgBox(330, 62, 130, 44, fpG.white, fpG.sep),
            pgTxt(395, 56, '4.59 mL never appears', 12, fpG.orange, 'middle'),
            pgTxt(215, 268, '50.10 + 63.45', 12, fpG.tealInk),
            pgTxt(395, 268, '100 g at 0.91778', 12, fpG.orange),
            pgTxt(320, 292, '4.0 percent of the unmixed volume is excess volume', 12, fpG.tealInk),
          ]) }] },
        { q: 'The ionic ladder: given V̄(HCl) at infinite dilution = 17.82 cm³ mol⁻¹ and V̄(NaCl) at infinite dilution = 16.61 cm³ mol⁻¹, and the convention V̄(H⁺) = 0, derive V̄(Cl⁻) and V̄(Na⁺), then explain in two sentences why these are called conventional volumes.',
          solution: ['Split: $\\bar{V}(HCl)_{\\infty} = \\bar{V}(H^+)_{\\infty} + \\bar{V}(Cl^-)_{\\infty}$ with $\\bar{V}(H^+)_{\\infty} = 0$ by convention.', 'Take: $\\bar{V}(Cl^-)_{\\infty} = 17.82 - 0 = 17.82$ cm³ mol⁻¹.', 'Now, $\\bar{V}(Na^+)_{\\infty} = \\bar{V}(NaCl)_{\\infty} - \\bar{V}(Cl^-)_{\\infty} = 16.61 - 17.82 = -1.21$ cm³ mol⁻¹.', 'Hence, the labels are conventions because single ions cannot be added alone (the charged-species constraint); the zero of the scale is a chosen reference, not a measurement, so every ionic value moves if the reference moves.'],
          answer: 'V̄(Cl⁻)∞ = 17.82 and V̄(Na⁺)∞ = −1.21 cm³ mol⁻¹, both conventional relative to H⁺ = 0',
          figures: [{ caption: 'The ladder recomputed: from H⁺ = 0 the chloride rung lands at 17.82 and the sodium rung at −1.21 cm³ mol⁻¹.', svg: fphysG(640, 280, 'Ionic ladder recomputation from the H plus reference through chloride to sodium', [
            pgTxt(320, 36, 'the subtraction chain', 14, fpG.ink, 'middle', '700'),
            pgBox(120, 80, 160, 52, fpG.white, fpG.green),
            pgTxt(200, 100, 'H⁺ ≡ 0 (chosen)', 13, fpG.green, 'middle', '700'),
            pgBox(340, 80, 180, 52, fpG.panel, fpG.teal),
            pgTxt(430, 100, 'HCl: 17.82', 13, fpG.tealInk, 'middle', '700'),
            pgArrow(282, 106, 336, 106, fpG.mid, 2),
            pgTxt(310, 92, 'minus 0', 12, fpG.ink),
            pgBox(340, 180, 180, 52, fpG.white, fpG.orange),
            pgTxt(430, 200, 'NaCl: 16.61', 13, fpG.orange, 'middle', '700'),
            pgArrow(430, 134, 430, 176, fpG.teal, 2),
            pgTxt(452, 158, 'minus 17.82', 12, fpG.tealInk, 'start'),
            pgTxt(430, 252, 'Na⁺ = −1.21', 13.5, fpG.orange, 'middle', '700'),
            pgTxt(320, 274, 'every ionic V̄ is a bookkeeping choice relative to H⁺ = 0', 12, fpG.tealInk),
          ]) }] },
      ] },
    ] },
  ],
}
