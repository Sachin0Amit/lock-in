import type { Lesson } from '../../../src/data/library/types'

// Seat 6.5 · 'Arrhenius's Activation' · helper family E (fpE / fpE2 / fphysE / pe*)
// — names disjoint from every sibling seat's helpers (A owns pa*, B owns pb*,
//   C owns pc*, D owns pd*, F owns pf*, G owns pg*; ch.4 used O–U, ch.5 used V–Z),
//   per the chapter contract.

const fpE = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fpE2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphysE = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
const peTxt = (x: number, y: number, s: string, size = 13, color = fpE.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fpE2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const peLine = (x1: number, y1: number, x2: number, y2: number, color = fpE.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const peBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const peCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const peArrow = (x1: number, y1: number, x2: number, y2: number, color = fpE.ink, w = 1.8, dash = ''): string =>
  peLine(x1, y1, x2, y2, color, w, dash) + peCircle(x2, y2, 3.5, color)
const peDot = (cx: number, cy: number, fill = fpE.orange): string => peCircle(cx, cy, 4.5, fill)

/* Figure 1 geometry — the ln k vs 1/T line for the Ex 3.9 register: x axis runs
 * 1.2→2.2 ×10⁻³ K⁻¹ (90→630 px), y axis ln k from −4.6 to +0.5 (320→60 px);
 * the two NCERT points (2.000, −3.912) and (1.429, −2.659) sit at (522, 285)
 * and (213, 221); the line through them is drawn 90→630, the slope triangle
 * spans 1.6→2.0 ×10⁻³ (Δln k = −0.877, Δ(1/T) = 4.0×10⁻⁴), and the slope and
 * intercept read-out boxes sit in the clear top band — no element crosses a box. */

/* Figure 2 geometry — the Arrhenius anatomy: one equation strip on top, four
 * annotation panels in a 2×2 grid (A and the exponential on the top row, Ea and
 * T on the bottom row), short arrows strip→top-row and top-row→bottom-row at
 * x = 186 and x = 494; every panel carries its own register line. */

/* Figure 3 geometry — the Boltzmann fraction walk: three log-scale bars on one
 * baseline (heights 272/164/23 px for 0.012, 6.2×10⁻¹⁰, 1.471×10⁻¹⁹), station
 * captions and one-in-N sublabels beneath each bar, a teal takeaway line at the
 * foot. */

/* Figure 4 geometry — the temperature-coefficient map: two register panels on
 * top (doubling 298→308, quadrupling 293→313), a shared verdict strip between
 * them and the ladder, and the NCERT N₂O₅ patience ladder beneath (10 days →
 * 5 h → 12 min) as three boxes joined by arrows. */

/* Solution figure S1 geometry — the Ex 3.9 computation walk: three ledger boxes
 * (ratio/geometry, barrier, e-term/A) feeding a teal verdict box, one trust
 * note underneath. */

/* Solution figure S2 geometry — the Ex 3.10 prediction walk: three ledger boxes
 * (known station, barrier+geometry, increment) feeding a teal verdict box, one
 * direction note underneath. */

export const lessonFphysE: Lesson = {
  id: 'pchem-arrhenius-activation',
  number: '6.5',
  title: "Arrhenius's Activation",
  concepts: ['the Arrhenius equation', 'activation energy: the barrier to reaction', 'the frequency factor A', 'the ln k versus 1/T straight line', 'the two-point log form', 'the Boltzmann energetic fraction', 'the temperature coefficient', 'collision theory: the frame'],
  objectives: [
    'State the Arrhenius equation and name every symbol: the frequency factor A with the units of k, the activation energy in J mol⁻¹, R = 8.314 J K⁻¹ mol⁻¹, T in kelvin — and read the exponential as the fraction of collisions energetic enough to react.',
    'Convert the equation to the straight-line form, plot ln k against 1/T, and extract both constants from slope and intercept — pricing the barrier at 18,230.8 J mol⁻¹ with A = 1.61 from the two-point Ex 3.9 register, and ≈ 182.9 kJ mol⁻¹ from the five-station HI table.',
    'Run the two-point log form in both directions: price a barrier from a doubling or quadrupling register (52.897 kJ mol⁻¹ and 52.79 kJ mol⁻¹), predict k₂ at a new temperature (the Ex 3.10 walk to 6.36×10⁻³ s⁻¹), and hunt the temperature that delivers a demanded k (≈ 297 K).',
    'Compute and interpret the Boltzmann energetic fraction — 0.012, 6.2×10⁻¹⁰, 1.471×10⁻¹⁹ across the registers — and connect it to the ×2-3 per +10 K temperature coefficient through the exponential lever.',
    'Read A and the barrier physically through collision theory — frequency, orientation, the steric factor P — and say precisely where the equation ends and the mechanism lessons begin.',
  ],
  prerequisites: ['pchem-inversion-cane-sugar', 'pchem-vant-hoff-named'],
  sources: ['ncert-class12-chem-kinetics', 'openstax-chemistry-2e'],
  blocks: [
    { kind: 'heading', text: 'From a Measured Constant to an Equation' },
    { kind: 'para', text: 'The prerequisite lesson froze the rate constant at one temperature: the inversion of cane sugar ran in acid solution with t½ = 3.00 h, and everything — the pseudo-first-order shadow cast by the water, the 0.157 fraction surviving after 8 h — was computed with a k that never changed its value. But step outside the thermostatted beaker and the constancy ends. Milk sours on a warm counter and keeps for days in a refrigerator; the potassium permanganate-and-oxalic-acid mixture of the school bench loses its purple faster when the beaker is warmed. The NCERT’s own register is the decomposition of N₂O₅: the time for half the material to decompose is 12 min at 50 °C, 5 h at 25 °C and 10 days at 0 °C — one reaction, three temperatures, three patience budgets spanning a factor of over a thousand. Temperature is not scenery in kinetics; it is a lever. This lesson is the census of that lever: what it moves, how hard it pulls, and the equation that prices the pull. The census is quantitative from the first line — one number, the rate constant, and one variable, the temperature, tied together so tightly that measuring the one at several values of the other delivers two entirely new constants of the reaction.' },
    { kind: 'para', text: 'The rule of thumb the laboratory teaches first is coarse: for a rise of 10 K in absolute temperature, the rate constant is nearly doubled — sometimes tripled, when the barrier is stiff. What the rule lacks is a mechanism and a formula, and the formula was first written down by the Dutch chemist J. H. van’t Hoff, whose osmotic-pressure ledgers the prerequisite lesson has already met, while the Swedish chemist Svante Arrhenius supplied the physical justification that made it law. The equation that carries both names is $k = A e^{-E_a/RT}$: k the rate constant of the census lessons, R the gas constant at 8.314 J K⁻¹ mol⁻¹, T the absolute temperature in kelvin, and two new quantities — A, the Arrhenius factor or frequency factor (also called the pre-exponential factor), a constant specific to the particular reaction; and $E_a$, the activation energy, measured in J mol⁻¹, the energy bill a collision must pay before reaction. The exponential $e^{-E_a/RT}$ is a fraction — the share of molecules energetic enough to cross the barrier — and every register in this lesson is that fraction wearing numbers.' },
    { kind: 'callout', tone: 'historical', title: 'van’t Hoff wrote it, Arrhenius explained it', text: 'The temperature dependence of k was first proposed by Jacobus Henricus van’t Hoff — the same chemist whose equilibrium and osmotic ledgers the prerequisite lessons priced, and the first Nobel laureate in Chemistry (1901). Svante Arrhenius added what turns the equation into physics rather than curve-fitting: the interpretation of the exponential as the Boltzmann fraction of sufficiently energetic molecules, published in 1889, five years after van’t Hoff’s proposal. Arrhenius received the 1903 Nobel Prize in Chemistry for the wider theory of electrolytic dissociation, but the activation idea is his most-used legacy: every rate constant ever quoted with a temperature is an invoice stamped with $E_a$.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-6-5-matches.webp', alt: 'A row of matches igniting in sequence across a warm stone surface, each flame catching the next as heat builds along the line — the visual of temperature-driven activation energy', caption: 'the matches metaphor: every head carries a barrier, and the warm stone supplies the energy — ignition in sequence is the energetic fraction growing with temperature.' },
    { kind: 'para', text: 'The photograph above is the lesson in one frame. A match head is a metastable stock of stored chemistry — it will wait for years — because its reaction carries a large $E_a$: a barrier that ordinary room-temperature collisions, running at a fraction near 6.2×10⁻¹⁰ for a 52.9 kJ barrier at 300 K, almost never pay. Dragging the head across the strike strip pays the bill once — friction heat, a local temperature spike — and the flame that follows heats the neighbouring head, so the barrier is paid in sequence down the row. The warm stone of the figure runs the same story more gently: heat the stone and the fraction $e^{-E_a/RT}$ multiplies until ignition chains along the line by itself. What the metaphor compresses, the equation spreads out: the energetic fraction is minuscule for stiff barriers at low temperature, grows steeply as the thermometer climbs, and THAT growth — not any change in the molecules themselves — is why a run at 308 K can be twice the run at 298 K. The matches never changed their chemistry between the first head and the last; only the fraction of energetic collisions changed, and the equation of this lesson is the census of that fraction.' },
    { kind: 'heading', text: 'The Straight Line: ln k against 1/T' },
    { kind: 'para', text: 'The equation becomes an instrument the moment it is logged. Take natural logarithms of $k = A e^{-E_a/RT}$ and the exponent unrolls into a straight line: $\\ln k = \\ln A - E_a/RT$ — the equation of a line y = c + m·x with y = ln k and x = 1/T. A table of (k, T) pairs plotted as ln k against 1/T must fall on a straight line of slope $-E_a/R$ and intercept ln A, and that is how the barrier is actually measured: nobody observes a transition state, but anybody can read a slope. The discipline is a familiar one — the integrated-laws lesson read its kinetics off slopes too, pricing k = 0.116 h⁻¹ for the hydrogen-peroxide decomposition from the slope of ln[H₂O₂] against t (OpenStax Example 12.7). Here the same slope-reading habit returns with new axes: the ln k against 1/T line, with slope $-E_a/R$, is the most quoted plot in kinetics, and the NCERT’s Ex 3.9 register walks it with just two points. Two points suffice because the form is linear — a straight line is fixed by two stations, and every extra (k, T) pair on the table becomes a cross-check that the line refuses to bend.' },
    { kind: 'figure', caption: 'the ln k against 1/T line for the Ex 3.9 register: k = 0.02 s⁻¹ at 500 K and k = 0.07 s⁻¹ at 700 K seat two points, the slope triangle reads −2192 K = −Eₐ/R, the intercept gives ln A ≈ 0.47 → A = 1.61 — barrier and frequency factor from one line.', svg: fphysE(680, 400, 'Straight line of ln k against one over temperature with two data points, a slope triangle and read-out boxes for the barrier and the frequency factor', [
      peTxt(340, 24, 'the ln k vs 1/T line — slope −Eₐ/R, intercept ln A', 15, fpE.ink, 'middle', '700'),
      peBox(60, 40, 300, 64, fpE.panel, fpE.teal, 6),
      peTxt(210, 62, 'slope = −0.877 ÷ 4.0×10⁻⁴ ≈ −2192 K', 12.5, fpE.ink, 'middle'),
      peTxt(210, 84, '= −Eₐ/R → barrier ≈ 18.2 kJ mol⁻¹', 12.5, fpE.tealInk, 'middle', '700'),
      peBox(390, 40, 230, 64, fpE.panel2, fpE.amber, 6),
      peTxt(505, 62, 'intercept = ln A ≈ 0.47', 12.5, fpE.ink, 'middle'),
      peTxt(505, 84, '→ A = 1.61 (units of k)', 12.5, fpE.tealInk, 'middle', '700'),
      peArrow(90, 320, 90, 70, fpE.ink, 1.8),
      peArrow(84, 320, 640, 320, fpE.ink, 1.8),
      peTxt(66, 80, 'ln k', 12, fpE.ink, 'end', '700'),
      peLine(84, 85, 96, 85, fpE.ink, 1.6), peTxt(80, 89, '0', 11, fpE.ink, 'end'),
      peLine(84, 136, 96, 136, fpE.ink, 1.6), peTxt(80, 140, '−1', 11, fpE.ink, 'end'),
      peLine(84, 187, 96, 187, fpE.ink, 1.6), peTxt(80, 191, '−2', 11, fpE.ink, 'end'),
      peLine(84, 238, 96, 238, fpE.ink, 1.6), peTxt(80, 242, '−3', 11, fpE.ink, 'end'),
      peLine(84, 289, 96, 289, fpE.ink, 1.6), peTxt(80, 293, '−4', 11, fpE.ink, 'end'),
      peLine(90, 320, 90, 326, fpE.ink, 1.6), peTxt(90, 340, '1.2', 11, fpE.ink, 'middle'),
      peLine(198, 320, 198, 326, fpE.ink, 1.6), peTxt(198, 340, '1.4', 11, fpE.ink, 'middle'),
      peLine(306, 320, 306, 326, fpE.ink, 1.6), peTxt(306, 340, '1.6', 11, fpE.ink, 'middle'),
      peLine(414, 320, 414, 326, fpE.ink, 1.6), peTxt(414, 340, '1.8', 11, fpE.ink, 'middle'),
      peLine(522, 320, 522, 326, fpE.ink, 1.6), peTxt(522, 340, '2.0', 11, fpE.ink, 'middle'),
      peLine(630, 320, 630, 326, fpE.ink, 1.6), peTxt(630, 340, '2.2', 11, fpE.ink, 'middle'),
      peTxt(628, 354, '1/T (10⁻³ K⁻¹)', 11.5, fpE.ink, 'end', '700'),
      peLine(90, 195, 630, 307, fpE.ink, 2.2),
      peLine(306, 240, 306, 285, fpE.teal, 1.8, '5 4'),
      peLine(306, 285, 522, 285, fpE.teal, 1.8, '5 4'),
      peTxt(296, 266, 'Δln k = −0.877', 11, fpE.tealInk, 'end', '700'),
      peTxt(414, 300, 'Δ(1/T) = 4.0×10⁻⁴ K⁻¹', 11, fpE.tealInk, 'middle', '700'),
      peDot(213, 221, fpE.amber), peDot(522, 285, fpE.amber),
      peTxt(208, 216, '700 K · −2.659', 11, fpE.amber, 'end', '700'),
      peTxt(528, 302, '500 K · −3.912', 11, fpE.amber, 'start', '700'),
      peBox(40, 352, 600, 40, fpE.panel, fpE.teal, 6),
      peTxt(340, 376, 'pinned walk (Ex 3.9): Ea = 18,230.8 J mol⁻¹ · A = 1.61 s⁻¹ — two points, two constants', 12.5, fpE.ink, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'The HI register shows the plot working at scale. OpenStax Example 12.13 follows the decomposition 2HI → H₂ + I₂ through five temperatures, 555 K to 781 K, with k climbing from 3.52×10⁻⁷ to 3.95×10⁻² L mol⁻¹s⁻¹ — five orders of magnitude in a two-hundred-kelvin climb. Plotted as ln k against 1/T the five stations fall on a straight line of slope ≈ −2.2×10⁴ K, and the barrier prices immediately: 2.2×10⁴ × 8.314 = 182,908 J mol⁻¹ ≈ 182.9 kJ mol⁻¹, which the book rounds to 180 kJ mol⁻¹ (1.8×10⁵ J mol⁻¹). The two-point log form applied between the end stations returns the same barrier — slope and two-point walks are one arithmetic in two costumes. Note the steepness, because steepness IS the story: this line is about ten times steeper than the Ex 3.9 register’s −2192 K, and the barrier is ten times bigger — 182.9 kJ against 18.2 kJ. The larger the activation energy, the harder the line tilts, and the more violently k answers a change in temperature.' },
    { kind: 'table', caption: 'the k(T) register for 2HI → H₂ + I₂ (OpenStax Example 12.13): five stations feeding the ln k against 1/T line; the slope reads ≈ −2.2×10⁴ K, so the barrier prices at 2.2×10⁴ × 8.314 ≈ 182.9 kJ mol⁻¹ — the book quotes 180 kJ mol⁻¹.', head: ['T (K)', 'k (L mol⁻¹s⁻¹)', '1/T (10⁻³ K⁻¹)', 'ln k'], rows: [
      ['555', '3.52×10⁻⁷', '1.80', '−14.860'],
      ['575', '1.22×10⁻⁶', '1.74', '−13.617'],
      ['645', '8.59×10⁻⁵', '1.55', '−9.362'],
      ['700', '1.16×10⁻³', '1.43', '−6.759'],
      ['781', '3.95×10⁻²', '1.28', '−3.231'],
    ] },
    { kind: 'derivation', title: 'Deriving the two-point log form from the Arrhenius equation', statement: 'The straight-line plot needs a graph and an intercept; most examinations and most quick laboratory work want the barrier from two (k, T) pairs alone. The derivation subtracts the logged equation at two temperatures, converts natural to common logarithms, and collapses the reciprocal bracket into the (T₂ − T₁)/(T₁T₂) factor.', steps: [
      { label: 'Log both sides at temperature T', explanation: 'The natural-log form is the straight line the plot uses; everything the derivation needs is already inside it.', formula: '\\ln k = \\ln A - \\frac{E_a}{RT}' },
      { label: 'Write it at T₁ and T₂ and subtract', explanation: 'The unknown intercept ln A cancels — this is why the two-point form never needs A and never needs a graph.', formula: '\\ln k_2 - \\ln k_1 = \\frac{E_a}{R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)' },
      { label: 'Convert to common logarithms', explanation: 'Examination arithmetic runs on log₁₀, and the conversion factor 2.303 migrates into the denominator beside R.', formula: '\\log k_2 - \\log k_1 = \\frac{E_a}{2.303\\,R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)' },
      { label: 'Collapse the reciprocal bracket', explanation: 'Two reciprocals over a common denominator become the product-over-difference form that carries all the temperature information in one fraction.', formula: '\\frac{1}{T_1} - \\frac{1}{T_2} = \\frac{T_2 - T_1}{T_1\\,T_2}' },
      { label: 'Assemble the working form', explanation: 'One line: a logarithm of a ratio on the left, the barrier scaled by 2.303R in the middle, the temperature geometry on the right.', formula: '\\log\\!\\left(\\frac{k_2}{k_1}\\right) = \\frac{E_a}{2.303\\,R} \\times \\frac{T_2 - T_1}{T_1\\,T_2}' },
    ], result: 'log(k₂/k₁) = $\\frac{E_a}{2.303\\,R} \\times \\frac{T_2 - T_1}{T_1\\,T_2}$ — barrier and both temperatures in one line; read left-to-right it prices the activation energy from a ratio of rate constants, read right-to-left it predicts k₂ at a new temperature.' },
    { kind: 'para', text: 'The two-point form is the workhorse of the whole lesson, and its two directions of use deserve separate names. Read left-to-right, it is a barrier-meter: a register that reports how much k grew for a given temperature climb prices the activation energy directly — no graph, no intercept, no A. Read right-to-left, it is a predictor: a barrier and one measured k fix every other k on the curve. The NCERT’s Example 3.10 is the predictor in action — ethyl iodide, C₂H₅I(g) → C₂H₄(g) + HI(g), first order with k₁ = 1.60×10⁻⁵ s⁻¹ at 600 K and a barrier of 209 kJ mol⁻¹, asking for k at 700 K; the walk lands log k₂ at −2.197 and k₂ at 6.36×10⁻³ s⁻¹, a four-hundred-fold speedup for a hundred-kelvin climb. The same form prices the doubling register — a reaction whose rate merely doubles from 298 K to 308 K — at 52.897 kJ mol⁻¹, the number the temperature-coefficient section returns to. One instrument, two directions, and the exercises at the lesson’s end walk both: the barrier-meter on the doubling and quadrupling registers, the predictor on the ethyl iodide register and on a reverse temperature hunt.' },
    { kind: 'example', title: 'Pricing a barrier from the exponent itself — the Ex 3.26 walk', steps: [
      'Read the register: the decomposition of hydrocarbons follows $k = (4.5 \\times 10^{11}\\ \\text{s}^{-1})\\, e^{-28000\\,\\text{K}/T}$ — the exponential is already fully written, barrier included.',
      'Compare with the Arrhenius form $k = A e^{-E_a/RT}$: matching the exponents term by term forces $E_a/RT = 28000\\ \\text{K}/T$, so the constant standing beside 1/T is the ratio of barrier to gas constant.',
      'Extract the ratio: $E_a/R = 28000\\ \\text{K}$ — the kelvin unit is the signature of an energy divided by R.',
      'Multiply by the gas constant: 28000 K × 8.314 J K⁻¹ mol⁻¹ = 232,792 J mol⁻¹ — the kelvin cancels and the barrier emerges in joules per mole.',
      'State the verdict and collect the free gift: the activation energy is 232.792 kJ mol⁻¹, and the prefactor hands over A = 4.5×10¹¹ s⁻¹ without any further work — the exponent carried the barrier, the coefficient carried the frequency factor.',
    ], answer: '$E_a$ = 232.792 kJ mol⁻¹ (from $E_a/R$ = 28000 K with R = 8.314 J K⁻¹ mol⁻¹); A = 4.5×10¹¹ s⁻¹' },
    { kind: 'heading', text: 'Anatomy of the Two Parameters' },
    { kind: 'para', text: 'What kind of number is the activation energy? The NCERT builds it from the hydrogen-iodide reaction: H₂ and I₂ collide, form an unstable intermediate — the activated complex — which exists for a moment and breaks into two HI molecules; the energy needed to form that complex is the activation energy $E_a$, read off the potential-energy-versus-reaction-coordinate profile as the climb from reactants to the summit. The lesson’s registers span the census: 18,230.8 J mol⁻¹ (18.2 kJ) for the fast Ex 3.9 reaction, 52.897 kJ for the doubling register, 52.79 kJ for the quadrupling register, 179.9 kJ for the hydrocarbon decomposition of Ex 3.23, 209 kJ for ethyl iodide, 232.792 kJ for the Ex 3.26 hydrocarbon. The scale is the meaning: barriers near 20 kJ are paid constantly at room temperature, so the run barely notices temperature; barriers past 200 kJ are paid almost never — the fraction $e^{-E_a/RT}$ is vanishing — until the thermometer climbs hundreds of kelvin. Between the poles sit the everyday reactions whose temperature response the rule of thumb describes.' },
    { kind: 'figure', caption: 'the Arrhenius anatomy: four parts of $k = A e^{-E_a/RT}$, each annotated with its meaning and a register — A the frequency factor (3.932×10¹² s⁻¹ from Ex 3.23), the exponential the energetic fraction (6.2×10⁻¹⁰ at 300 K for 52.9 kJ), the barrier 18.2–232.8 kJ across the census, T the kelvin lever.', svg: fphysE(680, 430, 'Arrhenius equation anatomy with the frequency factor, energetic fraction, barrier and temperature each annotated in a panel with registers', [
      peTxt(340, 24, 'the Arrhenius anatomy — every symbol priced with a register', 15, fpE.ink, 'middle', '700'),
      peBox(60, 46, 560, 50, fpE.panel, fpE.teal, 6),
      peTxt(340, 78, 'k  =  A  ×  exp(−Eₐ/RT)', 16, fpE.ink, 'middle', '700'),
      peArrow(210, 96, 186, 110, fpE.mid, 2),
      peArrow(470, 96, 494, 110, fpE.mid, 2),
      peBox(36, 110, 300, 150, fpE.white, fpE.teal),
      peTxt(186, 132, 'A — the frequency factor', 12.5, fpE.tealInk, 'middle', '700'),
      peTxt(52, 154, 'units of k itself (s⁻¹ here)', 11.5, fpE.ink, 'start'),
      peTxt(52, 174, '≈ collision frequency × orientation', 11.5, fpE.ink, 'start'),
      peTxt(52, 194, 'nearly constant over modest ΔT', 11.5, fpE.ink, 'start'),
      peTxt(52, 214, 'register (Ex 3.23): 3.932×10¹² s⁻¹', 11.5, fpE.amber, 'start', '700'),
      peTxt(52, 234, 'k = 2.418×10⁻⁵ s⁻¹ at 546 K · 179.9 kJ', 11.5, fpE.amber, 'start'),
      peBox(344, 110, 300, 150, fpE.white, fpE.amber),
      peTxt(494, 132, 'exp(−Eₐ/RT) — the energetic fraction', 12.5, fpE.amber, 'middle', '700'),
      peTxt(360, 154, 'Boltzmann fraction with E ≥ barrier', 11.5, fpE.ink, 'start'),
      peTxt(360, 174, '0.012 at 500 K (18.2 kJ)', 11.5, fpE.ink, 'start'),
      peTxt(360, 194, '6.2×10⁻¹⁰ at 300 K (52.9 kJ)', 11.5, fpE.ink, 'start'),
      peTxt(360, 214, '1.471×10⁻¹⁹ at 581 K (209.5 kJ)', 11.5, fpE.ink, 'start'),
      peTxt(360, 234, 'the tail the temperature lever moves', 11.5, fpE.amber, 'start', '700'),
      peArrow(186, 260, 186, 276, fpE.mid, 2),
      peArrow(494, 260, 494, 276, fpE.mid, 2),
      peBox(36, 276, 300, 120, fpE.white, fpE.teal),
      peTxt(186, 298, 'Eₐ — the barrier (J mol⁻¹)', 12.5, fpE.tealInk, 'middle', '700'),
      peTxt(52, 320, 'the climb to the activated complex', 11.5, fpE.ink, 'start'),
      peTxt(52, 340, 'census: 18.2 → 52.9 → 209 → 232.8 kJ', 11.5, fpE.ink, 'start'),
      peTxt(52, 360, 'bigger barrier, steeper ln k line', 11.5, fpE.amber, 'start', '700'),
      peBox(344, 276, 300, 120, fpE.white, fpE.amber),
      peTxt(494, 298, 'T — the kelvin lever', 12.5, fpE.amber, 'middle', '700'),
      peTxt(360, 320, 'absolute temperature only — no °C', 11.5, fpE.ink, 'start'),
      peTxt(360, 340, 'sensitivity: d(ln k)/dT = Eₐ/RT²', 11.5, fpE.ink, 'start'),
      peTxt(360, 360, '+10 K near 300 K doubles a 52.9 kJ run', 11.5, fpE.amber, 'start', '700'),
      peTxt(340, 416, 'one equation, two constants, one lever — the whole temperature story', 12.5, fpE.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The frequency factor A deserves its own audit, because it is the part of the equation most often quoted and least often understood. Its units are the units of k — s⁻¹ for a first-order run, L mol⁻¹s⁻¹ for a second-order one — because A multiplies an exponential that carries no units; dimensionally the Arrhenius equation is k = A times a pure fraction. Its magnitude for ordinary molecular reactions is huge: the Ex 3.23 register prices A = 3.932×10¹² s⁻¹ for the hydrocarbon decomposition with k = 2.418×10⁻⁵ s⁻¹ at 546 K and a barrier of 179.9 kJ mol⁻¹ — the barrier is stiff, the fraction of molecules energetic enough is about 6×10⁻¹⁸, and only an astronomical collision frequency keeps the run alive at all. Over modest temperature ranges A is nearly constant, and that constancy is what licenses the whole straight-line treatment: the Ex 3.9 walk could recover A = 1.61 from the intercept precisely because A refuses to drift while T climbs 200 K. That drift-resistance is itself a physical claim — the collision frequency of a gas varies only as the square root of T over such ranges — and it fails slowly enough that kineticists lean on it with a clear conscience.' },
    { kind: 'para', text: 'The exponential has a statistics pedigree. Boltzmann and Maxwell showed that the fraction of molecules carrying energy equal to or greater than a threshold is $e^{-E_a/RT}$, and the NCERT’s intext question 3.9 asks it cold: for 2HI → H₂ + I₂ with a barrier of 209.5 kJ mol⁻¹ at 581 K, the fraction of reactant molecules with energy equal to or greater than the barrier is exp(−209500 ÷ (8.314 × 581)) = exp(−43.4) = 1.471×10⁻¹⁹ — one molecule in every seven billion billion. At the doubling register the same arithmetic at 300 K with a 52.9 kJ barrier gives 6.2×10⁻¹⁰ — one in about 1.6 billion. And the Ex 3.9 register at 500 K, with its gentle 18.2 kJ barrier, leaves fraction 0.012 — the NCERT’s own working prints the exponential term as 0.012 before dividing 0.02 by it to land A = 1.61. Three barriers, three fractions, one message: the exponential is the gate-keeper, and its smallness is exactly why catalysts — the lessons ahead — earn their keep by lowering the gate. Notice also what the fraction is NOT: it is not the fraction of collisions that react, because orientation still gates the survivors — which is why collision theory multiplies the energetic count by the collision frequency and then by a steric factor P.' },
    { kind: 'figure', caption: 'the Boltzmann fraction walk: three registers on one log-scale staircase — 0.012 at 500 K for an 18.2 kJ barrier (Ex 3.9), 6.2×10⁻¹⁰ at 300 K for 52.9 kJ (the doubling register), 1.471×10⁻¹⁹ at 581 K for 209.5 kJ (intext 3.9) — the stiffer the barrier, the emptier the energetic tail.', svg: fphysE(680, 400, 'Three log scale bars showing the Boltzmann fraction shrinking from 0.012 to 6.2 times ten to the minus ten to 1.471 times ten to the minus nineteen', [
      peTxt(340, 24, 'the Boltzmann fraction walk — the energetic tail priced three ways', 15, fpE.ink, 'middle', '700'),
      peTxt(340, 44, 'fraction = exp(−Eₐ/RT) — log-scale bars: each stiffening of the barrier empties the tail', 12.5, fpE.tealInk, 'middle', '700'),
      peBox(135, 58, 70, 272, fpE.amber, fpE.orange, 4),
      peTxt(170, 50, '0.012', 12.5, fpE.ink, 'middle', '700'),
      peBox(305, 166, 70, 164, fpE.orange, fpE.red, 4),
      peTxt(340, 158, '6.2×10⁻¹⁰', 12.5, fpE.ink, 'middle', '700'),
      peBox(475, 308, 70, 22, fpE.red, fpE.orange, 4),
      peTxt(510, 300, '1.471×10⁻¹⁹', 12.5, fpE.ink, 'middle', '700'),
      peLine(110, 330, 570, 330, fpE.ink, 1.8),
      peTxt(170, 350, 'Ex 3.9 · 500 K · 18.2 kJ', 11.5, fpE.ink, 'middle', '700'),
      peTxt(170, 366, 'one in ~83 molecules', 11.5, fpE.amber, 'middle'),
      peTxt(340, 350, 'doubling register · 300 K · 52.9 kJ', 11.5, fpE.ink, 'middle', '700'),
      peTxt(340, 366, 'one in ~1.6 billion', 11.5, fpE.amber, 'middle'),
      peTxt(510, 350, 'intext 3.9 · 581 K · 209.5 kJ', 11.5, fpE.ink, 'middle', '700'),
      peTxt(510, 366, 'one in ~7×10¹⁸', 11.5, fpE.amber, 'middle'),
      peTxt(340, 392, 'the fraction is the gate — catalysts work by lowering it (the lessons ahead)', 12, fpE.tealInk, 'middle'),
    ]) },
    { kind: 'callout', tone: 'insight', title: 'Why ten kelvin can double the run — the lever is in the tail', text: 'The doubling feels paradoxical — a 3.4% rise in absolute temperature (298 → 308 K) doubling a rate — until the fraction is watched instead of the thermometer. The fraction at 298 K for the doubling register is exp(−52897 ÷ (8.314 × 298)) and at 308 K exp(−52897 ÷ (8.314 × 308)); their ratio is exp(Eₐ × ΔT ÷ (R × T₁ × T₂)) = exp(0.693) = 2.00 for the 52.897 kJ barrier. The energetic tail itself doubles, and since A barely moves, k doubles with it. That is the entire secret of the temperature coefficient: a small relative change in T makes a large relative change in the Boltzmann fraction because the fraction lives in an exponent — and the bigger the barrier, the harder the same ten kelvin pulls.' },
    { kind: 'heading', text: 'The Temperature Coefficient and the Doubling Register' },
    { kind: 'para', text: 'The doubling register is the NCERT’s intext question 3.8, and it is worth walking in full because it runs the two-point form backwards. The register: a reaction’s rate doubles for an increase of 10 K in absolute temperature, from 298 K to 308 K. The left side of the working form is log(k₂/k₁) = log 2 = 0.3010. The right side’s temperature geometry is (308 − 298)/(298 × 308) = 10/91,784 = 1.0895×10⁻⁴ K⁻¹. Equating and solving: 0.3010 × 2.303 × 8.314 ÷ 1.0895×10⁻⁴ = 52,897 J mol⁻¹ — the pinned verdict 52.897 kJ mol⁻¹. The number deserves interpretation: ANY reaction that doubles across 298→308 K carries a barrier of about 52.9 kJ, and conversely a 52.9 kJ reaction MUST double across that climb. The rule of thumb ‘doubled per ten kelvin’ is not chemistry folklore; it is the signature of a ~50 kJ barrier near room temperature, worn by thousands of reactions that share nothing but the arithmetic of their barrier.' },
    { kind: 'figure', caption: 'the temperature-coefficient map: the +10 K doubling register (298→308 K, barrier 52.897 kJ mol⁻¹) and the +20 K quadrupling register (293→313 K, barrier ≈ 52.79 kJ mol⁻¹) in two panels, with the NCERT N₂O₅ patience ladder beneath — t½ = 10 days at 0 °C, 5 h at 25 °C, 12 min at 50 °C.', svg: fphysE(680, 420, 'Temperature coefficient map with doubling and quadrupling register panels and a half-life patience ladder for nitrogen pentoxide', [
      peTxt(340, 24, 'the temperature-coefficient map — two registers, one lever', 15, fpE.ink, 'middle', '700'),
      peBox(40, 44, 290, 128, fpE.white, fpE.teal),
      peTxt(185, 64, 'register 1 — the doubling (intext 3.8)', 12, fpE.tealInk, 'middle', '700'),
      peTxt(56, 86, '298 K → 308 K (+10 K): k ×2', 11.5, fpE.ink, 'start'),
      peTxt(56, 104, 'log(k₂/k₁) = log 2 = 0.3010', 11.5, fpE.ink, 'start'),
      peTxt(56, 122, 'Eₐ = 0.3010 × 2.303 × 8.314 × 91,784/10', 11.5, fpE.ink, 'start'),
      peTxt(56, 144, '= 52.897 kJ mol⁻¹', 12, fpE.green, 'start', '700'),
      peBox(350, 44, 290, 128, fpE.white, fpE.amber),
      peTxt(495, 64, 'register 2 — the quadrupling (Ex 3.30)', 12, fpE.amber, 'middle', '700'),
      peTxt(366, 86, '293 K → 313 K (+20 K): k ×4', 11.5, fpE.ink, 'start'),
      peTxt(366, 104, 'log(k₂/k₁) = log 4 = 0.6021', 11.5, fpE.ink, 'start'),
      peTxt(366, 122, 'Eₐ = 0.6021 × 2.303 × 8.314 × 91,709/20', 11.5, fpE.ink, 'start'),
      peTxt(366, 144, '≈ 52.79 kJ mol⁻¹', 12, fpE.green, 'start', '700'),
      peBox(40, 180, 600, 30, fpE.panel, fpE.sep, 6),
      peTxt(340, 199, 'both barriers ≈ 52.9 kJ — one lever photographed twice: +10 K doubles it, +20 K stacks two doublings into ×4', 12, fpE.ink, 'middle', '700'),
      peTxt(340, 232, 'the N₂O₅ patience ladder (NCERT §3.4) — t½ of the same decomposition', 12.5, fpE.tealInk, 'middle', '700'),
      peBox(60, 246, 160, 48, fpE.panel2, fpE.sep, 6),
      peTxt(140, 266, '0 °C', 12.5, fpE.ink, 'middle', '700'),
      peTxt(140, 284, 't½ = 10 days', 12, fpE.ink, 'middle'),
      peBox(260, 246, 160, 48, fpE.panel2, fpE.sep, 6),
      peTxt(340, 266, '25 °C', 12.5, fpE.ink, 'middle', '700'),
      peTxt(340, 284, 't½ = 5 h', 12, fpE.ink, 'middle'),
      peBox(460, 246, 160, 48, fpE.panel2, fpE.sep, 6),
      peTxt(540, 266, '50 °C', 12.5, fpE.ink, 'middle', '700'),
      peTxt(540, 284, 't½ = 12 min', 12, fpE.ink, 'middle'),
      peArrow(222, 270, 258, 270, fpE.mid, 2),
      peArrow(422, 270, 458, 270, fpE.mid, 2),
      peTxt(340, 322, 'every +25 K shortens the patience by orders of magnitude — warming adds no reagent,', 12, fpE.ink, 'middle'),
      peTxt(340, 340, 'it multiplies the fraction of collisions that can pay the barrier', 12, fpE.ink, 'middle'),
      peTxt(340, 376, 'the ladder is the ×2-per-10 K rule lived out by a real reaction — the equation is its price tag', 12.5, fpE.tealInk, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'The quadrupling register, NCERT’s Ex 3.30, is the same lever photographed through a wider aperture: the rate quadruples when the temperature climbs from 293 K to 313 K, twenty kelvin instead of ten. The two-point form: log 4 = 0.6021, temperature geometry 20/(293 × 313) = 20/91,709 = 2.1809×10⁻⁴ K⁻¹, barrier = 0.6021 × 2.303 × 8.314 ÷ 2.1809×10⁻⁴ ≈ 5.28×10⁴ J mol⁻¹ — the pinned register value 52.79 kJ mol⁻¹, a whisker from the doubling register’s 52.897 kJ. Two different reactions, two different climbs, one barrier family: near room temperature, ~52-53 kJ IS the doubling-per-ten-kelvin signature. The calculus behind it explains why — differentiating the logged equation gives $\\mathrm{d}\\,\\ln k/\\mathrm{d}T = E_a/(RT^2)$, so the relative response of k to temperature grows linearly with the barrier and falls with the square of T. Catalysts will exploit exactly this: lowering the barrier not only speeds the run, it flattens the run’s temperature sensitivity. The square of T also says the lever weakens as the furnace gets hotter — the same ten kelvin buys less at 600 K than at 300 K — which is why high-temperature industrial runs must be priced from the equation rather than from room-temperature folklore.' },
    { kind: 'callout', tone: 'warn', title: 'The five slips that cost the marks', text: 'Slip one: Celsius in the formula — T enters in kelvin, always; 25 °C is 298 K, not 25. Slip two: dropping the 2.303 — the two-point form runs on log₁₀ while the straight-line slope runs on ln; mixing the two families without the 2.303 bridge corrupts every barrier by a factor of 2.3. Slip three: unit drift — the barrier emerges in J mol⁻¹ when R = 8.314 J K⁻¹ mol⁻¹ is used; quote kJ mol⁻¹ only after dividing by 1000, and never quote A without the units of k. Slip four: algebra of the geometry factor — it is (T₂−T₁)/(T₁T₂), not T₂−T₁ alone; the product T₁T₂ carries kelvin-squared and keeps the ratio dimensionally honest. Slip five: treating doubling-per-ten-kelvin as a law of nature — it is the signature of ≈ 52.9 kJ near 300 K; the same +10 K on an 18.2 kJ run multiplies k by only 1.27, and on a 209 kJ run by about 15.' },
    { kind: 'callout', tone: 'exam', title: 'The five exam patterns, one instrument', text: 'Every examination question in this section is a costume of the two-point form. Pattern one: extract barrier and A from two (k, T) pairs — the Ex 3.9 walk (18,230.8 J mol⁻¹, A = 1.61). Pattern two: predict k₂ at a new temperature — the Ex 3.10 walk (log k₂ = −2.197, k₂ = 6.36×10⁻³ s⁻¹). Pattern three: price the barrier from a rate doubling — the intext 3.8 walk (52.897 kJ mol⁻¹). Pattern four: the Boltzmann fraction — the intext 3.9 walk (1.471×10⁻¹⁹). Pattern five: the reverse temperature hunt — given k₂, find T₂ (Ex 3.28’s answer: ≈ 297 K). The write-up that earns full marks shows the working form, substitutes with units attached, and states the verdict with units; an A that falls out of an intercept or a division carries the units of k, always.' },
    { kind: 'heading', text: 'Collision Theory: the Frame Arrhenius Built' },
    { kind: 'para', text: 'Where does the equation live physically? Collision theory — developed by Max Trautz and William Lewis in 1916–18 — answers for bimolecular elementary steps. Molecules must collide; the number of collisions per second per unit volume of the reaction mixture is the collision frequency Z_AB. For a bimolecular elementary step A + B → products the theory writes $\\text{Rate} = Z_{AB}\\, e^{-E_a/RT}$, and comparing with the Arrhenius equation identifies A with the collision frequency — the how-often — and the exponential with the how-energetically. But observed rates for complex molecules fall short of the prediction, because energy is not the whole gate: the collision must also bring the reacting parts into the proper orientation, or the partners simply bounce back. The fix is the probability or steric factor P: $\\text{Rate} = P\\,Z_{AB}\\,e^{-E_a/RT}$, so A ≈ P × Z_AB. Effective collisions — threshold energy AND proper orientation — are the two criteria; and threshold energy itself decomposes as activation energy plus the energy the reacting species already carry. The frame completes the picture the rule of thumb sketched: the rule’s doubling is the exponential answering a temperature shift, the rule’s exceptions are orientation effects hiding in P, and the rule’s failures at high temperature are the mechanism swaps the next lesson formalizes.' },
    { kind: 'para', text: 'The frame also shows its own edges, and the edges are the next lessons’ territory. Collision theory treats molecules as hard spheres and elementary steps as the whole story; real reactions are complex, threading through intermediates whose concentrations the rate law must borrow, and a mechanism can even CHANGE with temperature — the nitrogen dioxide-carbon monoxide register runs one rate law above 225 °C and a different one below it, so a single k(T) curve would be stitching two mechanisms together. The steady-state machinery of the next lesson handles the intermediates properly. On the other edge sits catalysis: a catalyst offers an alternate path with a lower barrier — the NCERT’s MnO₂ on potassium chlorate is the canonical case — and the Arrhenius equation prices the gift immediately; the catalysis lesson computes a 26 kJ → 14 kJ lowering and watches the run accelerate seventeen-fold at 500 K. Both lessons stand on this lesson’s equation.' },
    { kind: 'callout', tone: 'theorem', title: 'The Arrhenius instrument — three forms, one physics', text: 'Form one, the definition: $k = A\\, e^{-E_a/RT}$ with A the frequency factor and $E_a$ the activation energy, R = 8.314 J K⁻¹ mol⁻¹, T in kelvin. Form two, the straight line: $\\ln k = \\ln A - E_a/RT$ — plotting ln k against 1/T gives slope $-E_a/R$ and intercept ln A. Form three, the two-point form: $\\log(k_2/k_1) = \\frac{E_a}{2.303\\,R} \\times \\frac{T_2 - T_1}{T_1\\,T_2}$. One physics, three costumes: the definition names the parts, the line measures them, the two-point form computes without a graph.' },
    { kind: 'heading', text: 'Activation, Sealed' },
    { kind: 'para', text: 'Seal the lesson by reading its six registers back through the instrument. The Ex 3.9 pair (0.02 s⁻¹ at 500 K, 0.07 s⁻¹ at 700 K) gave both constants at once: barrier 18,230.8 J mol⁻¹ and A = 1.61 — the straight-line walk with two points. The HI table gave the barrier from five stations: slope −2.2×10⁴ K, barrier ≈ 182.9 kJ mol⁻¹, quoted 180 kJ mol⁻¹. The Ex 3.26 exponent gave the barrier without any k at all: the ratio standing in the exponent was 28000 K, so 28000 × 8.314 = 232,792 J mol⁻¹ = 232.792 kJ mol⁻¹, with A = 4.5×10¹¹ s⁻¹ read free. The doubling register gave a barrier from a rate ratio alone: 52.897 kJ mol⁻¹. The quadrupling register confirmed the family: 52.79 kJ mol⁻¹. And the fraction registers gave the exponential meaning: 0.012, 6.2×10⁻¹⁰, 1.471×10⁻¹⁹ — the energetic tail priced at three temperatures. Six registers, three forms, two constants: one instrument demonstrated six ways.' },
    { kind: 'para', text: 'The hooks reach both ways. Backward: the pseudo-first-order lesson measured k at a single temperature and never asked why warming speeds the inversion of cane sugar — this lesson answers that warming changes k through the exponential, and that the van’t Hoff lesson’s protagonist was the very chemist who first wrote the temperature dependence down. Forward: the chains lesson needs Arrhenius for every elementary step’s rate constant — each step of a chain mechanism will carry its own A and its own barrier — and the catalysis lesson lowers barriers by construction, then lets this lesson’s equation convert the lowering into a speedup. The equation is the chapter’s hinge: behind it, rate laws and integrated trails; ahead of it, mechanisms and catalysts. A reader who can price a barrier and predict a rate constant owns the hinge. The metaphor is precise: every rate constant that appears in any mechanism ahead is an Arrhenius object with its own A and its own barrier, so the temperature response of a whole mechanism is compounded from its steps’ constants — bookkeeping the next lesson begins in earnest.' },
    { kind: 'para', text: 'The examination discipline is short and strict. Every temperature enters in kelvin; every barrier leaves in kJ mol⁻¹ with the mol⁻¹ attached; every A carries the units of k. Show the working form before substituting — the two-point form with its (T₂−T₁)/(T₁T₂) geometry is the examiner’s checkpoint. Verify when possible: an A computed from one temperature can be cross-checked against the intercept of a plotted line, and a barrier priced from a ten-kelvin doubling near 300 K should sit near 52.9 kJ — a wild miss signals an arithmetic slip before the examiner does. And quote fractions honestly: 1.471×10⁻¹⁹ is not merely ‘small’, it is one molecule in every seven billion billion — the sentence the examiner wants. Number sentences over adjectives: that habit is what the census of registers has been building all chapter.' },
    { kind: 'para', text: 'Honesty about the edges, because the equation is a model, not a commandment. A is constant only over modest ranges — push hundreds of kelvin and even the frequency factor drifts. The barrier is assumed temperature-independent — Ex 3.30 states the assumption in its own wording, ‘assuming that it does not change with temperature’. And the equation prices one k for one mechanism: when the mechanism itself swaps — the NO₂ + CO register’s 225 °C transition — there is no single line through all the points, only two lines, one per mechanism, and the analyst must fit them separately. None of this weakens the lesson; it sharpens when to trust it: within one mechanism, over one temperature window, the two constants A and Ea tell the whole temperature story — and where they stop, the mechanism lessons begin. The honesty costs nothing and buys judgment: knowing WHY the line can bend tells the reader when a quoted barrier is a property of the reaction and when it is an artifact of fitting across a mechanism change.' },
    { kind: 'para', text: 'Return once to the row of matches on the warm stone. The equation of this lesson is that image made computable: each head a barrier, each degree a push on the fraction that can pay it, the ignition line a chain of thresholds crossed in sequence. Arrhenius’s gift was to replace ‘reactions go faster when warm’ — a fact every cook knows — with an equation that prices the going: two constants, one exponential, and a straight line whose slope is the barrier itself. The next lesson leaves single steps behind and follows chains of them through steady-state machinery; but every rate constant in every step of every mechanism ahead still answers to $k = A\\, e^{-E_a/RT}$. The instrument is built; the chains are waiting.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'In the Arrhenius equation $k = A e^{-E_a/RT}$, the activation energy is measured in —',
        options: ['J K⁻¹ mol⁻¹ — the same units as the gas constant R', 's⁻¹ — the same units as a first-order rate constant', 'L mol⁻¹s⁻¹ — the units of a second-order k', 'J mol⁻¹ — energy per mole, quoted as kJ mol⁻¹ in the registers'],
        answer: 3,
        explain: 'The barrier enters the exponent as Ea/RT, and RT carries J mol⁻¹ (8.314 J K⁻¹ mol⁻¹ × kelvin), so the barrier carries J mol⁻¹ — 52.897 kJ mol⁻¹, 209 kJ mol⁻¹, 232.792 kJ mol⁻¹ across the registers (option D). Option A is the units of R itself; options B and C are units of k or A, not of an energy. The kelvin in the Ex 3.26 ratio Ea/R = 28000 K is the signature of an energy divided by R, not a unit of the barrier.' },
      { q: 'A table of (k, T) pairs is plotted as ln k against 1/T and falls on a straight line. The slope of that line equals —',
        options: ['ln A — the intercept carries the barrier instead', '$-E_a/R$ — multiplying the slope by R prices the activation energy', '$+E_a/R$ — because k always grows with temperature', '$-R/E_a$ — the inverse of the barrier in kelvin per joule'],
        answer: 1,
        explain: 'From ln k = ln A − Ea/RT, the slope against 1/T is −Ea/R: the HI register’s slope −2.2×10⁴ K multiplied by 8.314 gives ≈ 182.9 kJ mol⁻¹ (option B). Option A swaps slope and intercept — the intercept is ln A. Option C has the sign backwards: as 1/T grows (cooler), ln k falls, so the slope is negative. Option D inverts the ratio and would divide when it should multiply.' },
      { q: 'A reaction’s rate doubles when the temperature rises from 298 K to 308 K. The activation energy is —',
        options: ['52.897 kJ mol⁻¹ — the doubling register priced by the two-point log form', '5.29 kJ mol⁻¹ — a tenth of the barrier', '529 kJ mol⁻¹ — ten times the barrier', '0.301 kJ mol⁻¹ — log 2 misread as an energy'],
        answer: 0,
        explain: 'log(k₂/k₁) = log 2 = 0.3010 and the geometry factor is (308 − 298)/(298 × 308) = 1.0895×10⁻⁴ K⁻¹; the barrier is 0.3010 × 2.303 × 8.314 ÷ 1.0895×10⁻⁴ = 52,897 J mol⁻¹ (option A). Options B and C each shift the decimal by one place — audit the geometry factor before dividing. Option D mistakes the logarithm of the ratio for the barrier itself.' },
      { q: 'For 2HI → H₂ + I₂ with a barrier of 209.5 kJ mol⁻¹ at 581 K, the fraction of molecules with energy equal to or greater than the barrier is —',
        options: ['1.471×10⁻¹⁹ — about one molecule in 7×10¹⁸', '0.471 — nearly half the molecules', '1.471 — the fraction exceeds one because T is high', '1.471×10⁻¹⁹ kelvin — a temperature, not a fraction'],
        answer: 0,
        explain: 'The Boltzmann fraction is exp(−Ea/RT) = exp(−209500 ÷ (8.314 × 581)) = exp(−43.4) = 1.471×10⁻¹⁹ (option A) — dimensionless and minuscule, one molecule in about seven billion billion. Option B drops the magnitude of the exponent; option C is impossible, a fraction cannot exceed one; option D confuses the fraction with the kelvin signature of an Ea/R ratio.' },
      { q: 'The pre-exponential factor of the hydrocarbon decomposition register (k = 2.418×10⁻⁵ s⁻¹ at 546 K, barrier 179.9 kJ mol⁻¹) works out to —',
        options: ['179.9 kJ mol⁻¹ — the barrier misread as the factor', '6×10⁻¹⁸ — the Boltzmann fraction misread as A', '3.932×10¹² s⁻¹ — units of k, since A multiplies a dimensionless exponential', '4.5×10¹¹ J mol⁻¹ — barrier units on a prefactor'],
        answer: 2,
        explain: 'A = k ÷ exp(−Ea/RT) = 2.418×10⁻⁵ ÷ 6.13×10⁻¹⁸ ≈ 3.9×10¹², pinned at 3.932×10¹² s⁻¹ (option C) — and the units must be s⁻¹ because the exponential is dimensionless, so A carries the units of k. Option A quotes the barrier; option B quotes the energetic fraction; option D borrows the Ex 3.26 prefactor with the wrong units.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'The rate of a chemical reaction doubles for an increase of 10 K in absolute temperature, from 298 K to 308 K. Calculate the activation energy of the reaction.',
          solution: ['Split the register: k₂/k₁ = 2, so log(k₂/k₁) = log 2 = 0.3010 — the left side of the two-point form needs nothing but the ratio.', 'Compute the temperature geometry: (T₂ − T₁)/(T₁T₂) = (308 − 298)/(298 × 308) = 10/91,784 = 1.0895×10⁻⁴ K⁻¹.', 'Rearrange the two-point form for the barrier: $E_a = 2.303\\,R \\times \\log(k_2/k_1) \\times \\frac{T_1 T_2}{T_2 - T_1}$.', 'Substitute: 2.303 × 8.314 = 19.147; 19.147 × 0.3010 = 5.764; 5.764 ÷ 1.0895×10⁻⁴ = 52,897 J mol⁻¹.', 'State the verdict with units: the activation energy is 52.897 kJ mol⁻¹ — the pinned register value, the signature of a run that doubles per ten kelvin near room temperature.'],
          answer: 'activation energy = 52.897 kJ mol⁻¹' },
        { q: 'The rate of a reaction quadruples when the temperature changes from 293 K to 313 K. Calculate the energy of activation of the reaction assuming that it does not change with temperature.',
          solution: ['Split the register: k₂/k₁ = 4, so log(k₂/k₁) = log 4 = 0.6021.', 'Compute the geometry: (T₂ − T₁)/(T₁T₂) = 20/(293 × 313) = 20/91,709 = 2.1809×10⁻⁴ K⁻¹.', 'Substitute into the rearranged form: barrier = 2.303 × 8.314 × 0.6021 ÷ 2.1809×10⁻⁴.', 'Evaluate: 19.147 × 0.6021 = 11.526; 11.526 ÷ 2.1809×10⁻⁴ ≈ 5.28×10⁴ J mol⁻¹ — the pinned register verdict is 52.79 kJ mol⁻¹ (hand-rounding shifts only the last digit).', 'Interpret: the barrier matches the doubling register’s 52.897 kJ mol⁻¹ within a rounding step — near room temperature, ~52-53 kJ is the doubling-per-ten-kelvin family, and the wider 20 K climb stacks two doublings into ×4.'],
          answer: 'activation energy ≈ 52.79 kJ mol⁻¹' },
      ] },
      { level: 'L3', questions: [
        { q: 'The rate constants of a reaction at 500 K and 700 K are 0.02 s⁻¹ and 0.07 s⁻¹ respectively. Calculate the values of the activation energy and the frequency factor A.',
          solution: ['Form the ratio: log(0.07/0.02) = log 3.5 = 0.544 — the left side of the two-point form.', 'Form the geometry: 1/500 − 1/700 = 5.714×10⁻⁴ K⁻¹, equivalently (700 − 500)/(700 × 500).', 'Price the barrier: 0.544 × 2.303 × 8.314 ÷ 5.714×10⁻⁴ = 18,230.8 J mol⁻¹ ≈ 18.2 kJ mol⁻¹ — the pinned walk.', 'Recover A from the 500 K station: the exponential term is exp(−18230.8/(8.314 × 500)) = exp(−4.384) = 0.012, so 0.02 = A × 0.012.', 'Divide: A = 0.02/0.012 = 1.61 — in units of k, i.e. s⁻¹, since the exponential carries no units.'],
          answer: 'activation energy = 18,230.8 J mol⁻¹ (≈ 18.2 kJ mol⁻¹); A = 1.61 s⁻¹',
          figures: [{ caption: 'the Ex 3.9 computation walk: ratio log 0.544 → geometry 5.714×10⁻⁴ → barrier 18,230.8 J mol⁻¹ → exponential term 0.012 → A = 1.61 — two constants from two (k, T) pairs.', svg: fphysE(640, 360, 'Ex 3.9 computation walk with three ledger boxes and a verdict box arriving at the barrier and the frequency factor', [
            peTxt(320, 24, 'the Ex 3.9 computation walk (two k, T pairs)', 15, fpE.ink, 'middle', '700'),
            peBox(40, 46, 560, 66, fpE.white, fpE.sep),
            peTxt(320, 68, 'left side: log(0.07 ÷ 0.02) = log 3.5 = 0.544', 12.5, fpE.ink, 'middle', '700'),
            peTxt(320, 92, 'geometry: 1/500 − 1/700 = 5.714×10⁻⁴ K⁻¹', 12.5, fpE.ink, 'middle'),
            peBox(40, 124, 560, 66, fpE.white, fpE.sep),
            peTxt(320, 146, 'barrier: 0.544 × 2.303 × 8.314 ÷ 5.714×10⁻⁴', 12.5, fpE.ink, 'middle', '700'),
            peTxt(320, 170, '= 18,230.8 J mol⁻¹ ≈ 18.2 kJ mol⁻¹', 12.5, fpE.tealInk, 'middle', '700'),
            peBox(40, 202, 560, 66, fpE.white, fpE.sep),
            peTxt(320, 224, 'exponential term at 500 K: exp(−18230.8 ÷ (8.314 × 500)) = 0.012', 12.5, fpE.ink, 'middle', '700'),
            peTxt(320, 248, 'A = 0.02 ÷ 0.012 = 1.61 s⁻¹', 12.5, fpE.tealInk, 'middle', '700'),
            peBox(40, 280, 560, 44, fpE.panel, fpE.teal, 6),
            peTxt(320, 300, 'barrier = 18,230.8 J mol⁻¹ · A = 1.61 s⁻¹', 13, fpE.ink, 'middle', '700'),
            peTxt(320, 318, 'two (k, T) pairs, two constants', 11.5, fpE.tealInk, 'middle'),
            peTxt(320, 344, 'the same walk the ln k vs 1/T line performs with a graph', 12, fpE.tealInk, 'middle'),
          ]) }] },
        { q: 'The rate constant for the decomposition of hydrocarbons is 2.418×10⁻⁵ s⁻¹ at 546 K. If the activation energy is 179.9 kJ mol⁻¹, what will be the value of the pre-exponential factor?',
          solution: ['Rearrange: $k = A\\,e^{-E_a/RT}$ gives $A = k\\,e^{+E_a/RT}$ — divide k by the energetic fraction, equivalently multiply by its reciprocal.', 'Audit the exponent at 546 K: 179,900 ÷ (8.314 × 546) = 179,900 ÷ 4,539.4 = 39.63 — dimensionless, as every exponent must be.', 'Price the fraction: exp(−39.63) ≈ 6.13×10⁻¹⁸ — only molecules this rare carry the 179.9 kJ bill at 546 K.', 'Invert and divide: A = 2.418×10⁻⁵ ÷ 6.13×10⁻¹⁸ ≈ 3.9×10¹².', 'State the pinned verdict with units: A = 3.932×10¹² s⁻¹ — first-order units, because A multiplies a dimensionless exponential and must carry the units of k.'],
          answer: 'A = 3.932×10¹² s⁻¹' },
      ] },
      { level: 'L5', questions: [
        { q: 'The first order rate constant for the decomposition of ethyl iodide, C₂H₅I(g) → C₂H₄(g) + HI(g), at 600 K is 1.60×10⁻⁵ s⁻¹. Its energy of activation is 209 kJ mol⁻¹. Calculate the rate constant of the reaction at 700 K.',
          solution: ['Log the known station: log k₁ = log(1.60×10⁻⁵) = −4.796.', 'Scale the barrier by 2.303R: 209,000 ÷ 19.147 = 10,915 K; form the geometry: (700 − 600)/(600 × 700) = 100 ÷ 420,000 = 2.381×10⁻⁴ K⁻¹.', 'Multiply the increment: 10,915 × 2.381×10⁻⁴ = 2.599.', 'Add: log k₂ = −4.796 + 2.599 = −2.197.', 'Unlog: $k_2 = 10^{-2.197} = 6.36 \\times 10^{-3}\\ \\text{s}^{-1}$ — a 397-fold speedup (≈ 400×) for the 100 K climb, the pinned register verdict.'],
          answer: 'k₂ = 6.36×10⁻³ s⁻¹ at 700 K (≈ 400 × the 600 K value)',
          figures: [{ caption: 'the Ex 3.10 prediction walk: log k₁ = −4.796, increment +2.599 from the scaled barrier and the temperature geometry, log k₂ = −2.197, k₂ = 6.36×10⁻³ s⁻¹ — the two-point form read right-to-left.', svg: fphysE(640, 360, 'Ex 3.10 prediction walk with ledger boxes arriving at log k2 equals minus 2.197 and k2 equals 6.36 times ten to the minus third', [
            peTxt(320, 24, 'the Ex 3.10 prediction walk (600 K → 700 K)', 15, fpE.ink, 'middle', '700'),
            peBox(40, 46, 560, 66, fpE.white, fpE.sep),
            peTxt(320, 68, 'known station: log k₁ = log(1.60×10⁻⁵) = −4.796', 12.5, fpE.ink, 'middle', '700'),
            peTxt(320, 92, 'barrier ÷ 2.303R: 209,000 ÷ 19.147 = 10,915 K', 12.5, fpE.ink, 'middle'),
            peBox(40, 124, 560, 66, fpE.white, fpE.sep),
            peTxt(320, 146, 'geometry: 100 ÷ (600 × 700) = 2.381×10⁻⁴ K⁻¹', 12.5, fpE.ink, 'middle', '700'),
            peTxt(320, 170, 'increment: 10,915 × 2.381×10⁻⁴ = +2.599', 12.5, fpE.ink, 'middle'),
            peBox(40, 202, 560, 66, fpE.white, fpE.sep),
            peTxt(320, 224, 'log k₂ = −4.796 + 2.599 = −2.197', 12.5, fpE.ink, 'middle', '700'),
            peTxt(320, 248, 'k₂ = 6.36×10⁻³ s⁻¹ at 700 K', 12.5, fpE.tealInk, 'middle', '700'),
            peBox(40, 280, 560, 44, fpE.panel, fpE.teal, 6),
            peTxt(320, 300, 'k₂ = 6.36×10⁻³ s⁻¹ — ≈ 400 × the 600 K pace', 13, fpE.ink, 'middle', '700'),
            peTxt(320, 318, 'one barrier + one station → every other station', 11.5, fpE.tealInk, 'middle'),
            peTxt(320, 344, 'the two-point form read right-to-left: predict, then verify', 12, fpE.tealInk, 'middle'),
          ]) }] },
        { q: 'The decomposition of A into products has k = 4.5×10³ s⁻¹ at 10 °C and energy of activation 60 kJ mol⁻¹. At what temperature would k be 1.5×10⁴ s⁻¹?',
          solution: ['Convert: T₁ = 10 °C = 283 K, and log(k₂/k₁) = log(1.5×10⁴ ÷ 4.5×10³) = log 3.333 = 0.5229.', 'Rearrange the two-point form for the unknown temperature: 1/T₂ = 1/T₁ − 2.303 × R × log(k₂/k₁) ÷ barrier.', 'Price the logarithm increment in reciprocal kelvin: 19.147 × 0.5229 ÷ 60,000 = 1.669×10⁻⁴ K⁻¹.', 'Subtract: 1/T₂ = 3.5336×10⁻³ − 1.669×10⁻⁴ = 3.3667×10⁻³ K⁻¹, so T₂ = 297 K.', 'State and interpret: T₂ ≈ 297 K ≈ 24 °C — a 14 K climb buys a ×3.33 speedup on a 60 kJ barrier; stiffer barriers need more kelvin per multiplication than the 52.9 kJ doubling register.'],
          answer: 'T₂ ≈ 297 K (≈ 24 °C)' },
      ] },
    ] },
  ],
}
