import type { Lesson } from '../../../src/data/library/types'

const cB = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fB = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const pf2BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pf2BTxt = (x: number, y: number, s: string, size = 13, color = cB.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${fB}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pf2BLine = (x1: number, y1: number, x2: number, y2: number, color = cB.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pf2BBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pf2BCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pf2BArrow = (x1: number, y1: number, x2: number, y2: number, color = cB.ink, w = 2.5): string =>
  pf2BLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

export const lessonPf202: Lesson = {
  id: 'pf-homogeneity-and-conversions',
  number: '2.2',
  title: 'Homogeneity and Conversions',
  concepts: ['principle of homogeneity', 'unit conversion by dimensions', 'nu constancy', 'system of units', 'conversion factor', 'CGS and SI'],
  objectives: [
    'State the principle of homogeneity and use it to audit, term by term, both sides of any dimensional equation.',
    'Convert numeric values between the SI and CGS systems by raising each base-unit ratio to the exponent that the dimension formula supplies.',
    'Carry a known quantity into a brand-new system of units built from scaled base units, using the invariance of the number-times-unit product.',
    'Recognise and dodge the classic conversion traps: squared and cubed length factors, the hidden thousand inside the kilogram, and the direction of every factor.'
  ],
  sources: ['cengage-p1-dimensions', 'byjus-dimensional-analysis'],
  blocks: [
    { kind: 'heading', text: 'Only Like Dimensions Add' },
    {
      kind: 'para',
      text: 'Every physics equation is a sentence about measurements, and every measurement arrives wearing a unit. When you write that a distance equals a speed multiplied by a time, you are claiming that the things on the two sides of the equals sign are the same kind of thing. You can add one length to another length and get a length, but adding a length to a time produces a sentence with no physical meaning at all. The equals sign is the strictest word in the language of physics, because it asserts total sameness. Dimension formulas are the formal device for tracking that sameness. A formula such as $[F] = [M L T^{-2}]$ records the species of a quantity independently of any particular choice of unit, and it is this species that must agree whenever quantities are added, subtracted or equated.'
    },
    {
      kind: 'para',
      text: 'The rule earns its keep because it does real work with almost no input. Suppose a formula is proposed for the period of a swing, or a relation is offered between the pressure inside a bubble and the radius of that bubble. Before you know any dynamics whatsoever, you can ask the cheapest question in physics: do all the terms of this relation speak the same dimensional language? A term measured in length cannot join a term measured in time, exactly as a column of euros cannot be added to a column of yen until one has been exchanged into the other. If even a single term fails the test, the relation is condemned, no matter how elegant its derivation appeared to be. No experiment and no computation is needed to reject it, and that is the practical power of the check.'
    },
    {
      kind: 'para',
      text: 'Notice carefully what the rule does not say. It does not say that a homogeneous equation is automatically correct, because a wrong dimensionless factor leaves no dimensional fingerprint at all. The relation $s = u t$ is perfectly homogeneous, yet it describes only the special case of motion with zero acceleration; multiplying its right-hand side by two, or by one half, or by any pure number, leaves it exactly as homogeneous as before, since pure numbers carry the dimension $[1]$ and slip through the audit untouched. Homogeneity is therefore a necessary condition, a gate that every genuine equation must pass. It is never a sufficient one, and holding that asymmetry firmly in mind will keep you from over-claiming when you audit formulas in an examination hall.'
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Principle of homogeneity',
      text: 'The dimensions of each term of a dimensional equation on both sides must be the same. Only quantities carrying identical dimension formulas can be added, subtracted or equated; a single mismatched term is enough to condemn the entire equation, whatever its other virtues.'
    },
    { kind: 'heading', text: 'The Term-by-Term Audit' },
    {
      kind: 'para',
      text: 'The audit itself is a mechanical procedure, and its mechanicalness is exactly what makes it dependable under examination pressure. Take the equation term by term, as if each term were a passenger at a border checkpoint. Expand every factor into its dimension formula, multiply the dimensions together the way you multiply fractions, and collect the powers of each base dimension by adding exponents. Whatever survives this reduction is the dimensional passport of the term. Finally, line up the passports of all the terms, from both sides of the equation, and compare them one against the next. The procedure never consults the meaning of the symbols, only their dimensions, which is why it works even on formulas from chapters you have never studied.'
    },
    {
      kind: 'para',
      text: 'Two habits make the audit airtight. First, treat every dimensionless factor as carrying $[1]$, so pure numbers, angles measured in radians, and the half that appears in kinematic formulas drop out of the reckoning immediately. Second, remember that functions such as sines, cosines, exponentials and logarithms accept only dimensionless arguments, so a factor like $\\sin(\\omega t)$ stands only because $[\\omega t] = [1]$. These side conditions belong to the same deep grammar as the main rule, since whatever sits inside such a function must be a bare number. An auditor who checks both the terms and the arguments of the functions leaves an equation no place left to hide an error of kind.'
    },
    {
      kind: 'example',
      title: 'Auditing s = ut + (1/2)at^2',
      steps: [
        'Audit the first term of the right-hand side. Velocity is length per time and time is time, so $[u t] = [L T^{-1}][T] = [L]$: the single power of $T$ in the second factor cancels the negative power sitting inside the first.',
        'Audit the second term. Acceleration contributes $[L T^{-2}]$ and squared time contributes $[T^{2}]$, so $[\\frac{1}{2} a t^{2}] = [1] \\times [L T^{-2}] \\times [T^{2}] = [L]$. The fraction one half is a pure number and never disturbs the audit.',
        'Audit the left-hand side. Displacement is a length however you choose to measure it, so $[s] = [L]$, with no contribution from mass or from time.',
        'Line up the passports. The term $s$, the term $u t$ and the term one half $a$ $t$ squared each carry the single dimension $[L]$, so like meets like at every plus sign in the equation.',
        'Conclude the audit. All three terms are lengths, the equation is dimensionally homogeneous, and it passes the gate; any error that survived would have to hide inside a dimensionless factor, which is beyond the reach of this check.'
      ],
      answer: 'Every term carries the dimension $[L]$, so $s = u t + \\frac{1}{2} a t^{2}$ is dimensionally homogeneous.'
    },
    { kind: 'heading', text: 'The Master Conversion Machine' },
    {
      kind: 'para',
      text: 'A physical quantity and its description are two different things. The force dragging a wagon, the energy coiled in a spring, the interval between two ticks of a clock: each is a fact about the world, while the number you quote for it depends entirely on the ruler you chose. Writing a quantity as a numeric value $n$ multiplied by a unit $u$ separates those two layers cleanly. Change the unit, and the number must change in exactly the compensating way, so that the product $n\\,u$ never moves at all. This invariance is sometimes called nu constancy, and it is the entire secret of unit conversion: the world supplies one fixed quantity, and systems of units merely repackage it. Every conversion problem, however elaborate it looks, is a corollary of that single sentence.'
    },
    {
      kind: 'para',
      text: 'To convert, express the unit of each system in base dimensions with the exponents $a$, $b$ and $c$, and let the invariance do the algebra. The ratio of the two units then factorises into a ratio of mass units, a ratio of length units and a ratio of time units, each raised to its own exponent. Those ratios are pure numbers: one kilogram divided by one gram is ten to the three, and one metre divided by one centimetre is ten to the two. The whole conversion therefore collapses to multiplying by three known powers of ten. The derivation below assembles the argument once and for all, and every conversion later in this lesson is the same machine run with different exponents fed into it.'
    },
    {
      kind: 'derivation',
      title: 'Building the master conversion formula',
      statement: 'Every unit conversion in this lesson is one machine, derived once from the invariance of the measured quantity, and then applied with different exponents.',
      steps: [
        {
          label: 'Invariance of the quantity',
          formula: 'n_1 u_1 = n_2 u_2',
          explanation: 'The same quantity is measured once in system one and once in system two. The numeric value multiplied by the unit is the invariant product, so the two descriptions of one fact must be equal.'
        },
        {
          label: 'Units written in base dimensions',
          formula: 'u_1 = M_1^{a} L_1^{b} T_1^{c}, \\qquad u_2 = M_2^{a} L_2^{b} T_2^{c}',
          explanation: 'The quantity has the dimension formula $[M^{a} L^{b} T^{c}]$, and each system builds its own unit of the quantity out of its own mass, length and time units, using exactly these exponents.'
        },
        {
          label: 'Divide the two units',
          formula: '\\frac{u_1}{u_2} = \\left(\\frac{M_1}{M_2}\\right)^{a} \\left(\\frac{L_1}{L_2}\\right)^{b} \\left(\\frac{T_1}{T_2}\\right)^{c}',
          explanation: 'The unit ratio splits into one pure-number ratio for each base dimension, because exponents distribute over products: each ratio carries the exponent attached to its dimension.'
        },
        {
          label: 'Solve for the new numeric value',
          formula: 'n_2 = n_1 \\cdot \\frac{u_1}{u_2}',
          explanation: 'Rearranging the invariance relation, the new number equals the old number multiplied by the ratio of the old unit to the new unit. A bigger new unit must therefore produce a smaller new number, and vice versa.'
        },
        {
          label: 'The master formula',
          formula: 'n_2 = n_1 \\left[\\frac{M_1}{M_2}\\right]^{a} \\left[\\frac{L_1}{L_2}\\right]^{b} \\left[\\frac{T_1}{T_2}\\right]^{c}',
          explanation: 'Substituting the unit ratio gives the working machine: to move a value between systems, multiply by each base-unit ratio raised to the exponent that the dimension formula supplies. This one line now performs every conversion in this lesson.'
        }
      ],
      result: 'The master conversion formula $n_2 = n_1 [M_1/M_2]^{a} [L_1/L_2]^{b} [T_1/T_2]^{c}$ turns every unit change into three exponent-labelled multiplications.',
    },
    { kind: 'heading', text: 'The Classic Conversions' },
    {
      kind: 'para',
      text: 'The newton-to-dyne conversion is the canonical demonstration of the machine, and it deserves to be walked through until it runs by itself. Force has the dimension $[F] = [M L T^{-2}]$, which hands the master formula the exponents $a = 1$, $b = 1$ and $c = -2$. Let system one be SI, built on the kilogram, the metre and the second, and let system two be CGS, built on the gram, the centimetre and the very same second. Then $\\frac{M_1}{M_2} = 10^{3}$ because a kilogram is a thousand grams, $\\frac{L_1}{L_2} = 10^{2}$ because a metre is a hundred centimetres, and $\\frac{T_1}{T_2} = 1$ because the second is common property of both systems. The machine now needs only to be cranked.'
    },
    {
      kind: 'para',
      text: 'Cranking it is a one-line multiplication: $n_2 = 1 \\times 10^{3} \\times 10^{2} = 10^{5}$, so one newton is a hundred thousand dyne. The dyne is thus a very small unit, which is why CGS textbooks quote everyday forces with such impressively large numbers. Notice the grammar of the result: the numeric value grew by five orders of magnitude precisely because the unit shrank by five orders of magnitude, and the product of the two, the actual force, never noticed the transaction. This see-saw between number and unit is worth internalising once and for all, because it fixes the direction of every conversion you will ever perform: a smaller unit always produces a larger number, never the reverse.'
    },
    {
      kind: 'para',
      text: 'The gravitational constant shows what happens when the exponents go negative. In CGS units $G$ carries the value $n_1 = 6.67 \\times 10^{-8}$, and its dimension $[G] = [M^{-1} L^{3} T^{-2}]$ sends mass in with exponent minus one and length in with exponent three. Converting from CGS to SI therefore involves ratios smaller than one: the mass ratio is ten to the minus three, and the length ratio is ten to the minus two. Raised to their exponents, these small reciprocals flip over and recombine into the factors that drag the value down from ten to the minus eight all the way to ten to the minus eleven. The machine runs happily in reverse gear, and the exponents do all of the steering.'
    },
    {
      kind: 'example',
      title: 'One newton, measured in dyne',
      steps: [
        'Write the dimension formula of force: $[F] = [M L T^{-2}]$, so the machine runs with $a = 1$, $b = 1$ and $c = -2$.',
        'Fix the systems. System one is SI and system two is CGS, so the mass units stand as $M_1 = 1$ kg against $M_2 = 1$ g, which gives $\\frac{M_1}{M_2} = 10^{3}$.',
        'Compare the lengths: $L_1 = 1$ m against $L_2 = 1$ cm, which gives $\\frac{L_1}{L_2} = 10^{2}$.',
        'Compare the times: $T_1 = T_2 = 1$ s, so $\\frac{T_1}{T_2} = 1$, and one raised to the power minus two is still one.',
        'Crank the machine: $n_2 = n_1 \\left(\\frac{M_1}{M_2}\\right)^{1} \\left(\\frac{L_1}{L_2}\\right)^{1} \\left(\\frac{T_1}{T_2}\\right)^{-2} = 1 \\times 10^{3} \\times 10^{2} \\times 1$.',
        'Collect the powers of ten: $n_2 = 10^{5}$, and the unit attached to the number is now the dyne rather than the newton.'
      ],
      answer: 'The machine returns $n_2 = 10^{5}$: one newton equals one hundred thousand dyne, the dyne being the smaller unit by five orders of magnitude.'
    },
    {
      kind: 'example',
      title: 'The gravitational constant, from CGS to SI',
      steps: [
        'Write the dimension formula: $[G] = [M^{-1} L^{3} T^{-2}]$, so the machine runs with $a = -1$, $b = 3$ and $c = -2$.',
        'Fix the systems. System one is CGS and system two is SI, so the mass ratio is $\\frac{M_1}{M_2} = 10^{-3}$, and with $a = -1$ it contributes $\\left(10^{-3}\\right)^{-1} = 10^{3}$.',
        'The length ratio is $\\frac{L_1}{L_2} = 10^{-2}$, and with $b = 3$ it contributes $\\left(10^{-2}\\right)^{3} = 10^{-6}$.',
        'The time ratio is $\\frac{T_1}{T_2} = 1$, and one raised to the power minus two remains one, so time contributes nothing at all.',
        'Combine with the CGS value $n_1 = 6.67 \\times 10^{-8}$: $n_2 = 6.67 \\times 10^{-8} \\times 10^{3} \\times 10^{-6} = 6.67 \\times 10^{-11}$.'
      ],
      answer: 'The SI value is $G = 6.67 \\times 10^{-11}$ in the corresponding SI unit: the mass factor lifts the exponent by three, the cubed length factor drags it down by six, and the net slide runs from ten to the minus eight to ten to the minus eleven.'
    },
    {
      kind: 'figure',
      caption: 'The conversion machine for the newton-to-dyne walk: each base-dimension ratio raised to its exponent.',
      svg: pf2BSvg(640, 360, 'The conversion machine', [
        pf2BTxt(320, 36, 'The conversion machine', 17, cB.ink, 'middle', '700'),
        pf2BTxt(320, 58, 'newton to dyne, one base dimension at a time', 11, cB.tealInk),
        pf2BTxt(320, 84, 'n2 = n1 x (M1/M2)^a x (L1/L2)^b x (T1/T2)^c', 11, cB.ink),
        pf2BTxt(62, 140, 'INPUT', 9, cB.amber),
        pf2BTxt(188, 140, 'MASS STATION', 9, cB.amber),
        pf2BTxt(316, 140, 'LENGTH STATION', 9, cB.amber),
        pf2BTxt(444, 140, 'TIME STATION', 9, cB.amber),
        pf2BTxt(572, 140, 'OUTPUT', 9, cB.amber),
        pf2BBox(16, 152, 92, 68, cB.panel, cB.amber),
        pf2BTxt(62, 180, 'n1 = 1 N', 13, cB.ink, 'middle', '700'),
        pf2BTxt(62, 202, 'in SI units', 9, cB.tealInk),
        pf2BBox(136, 152, 104, 68, cB.paper, cB.teal),
        pf2BTxt(188, 176, '(M1/M2)^a', 11, cB.ink),
        pf2BTxt(188, 202, '= 10^3', 15, cB.tealInk, 'middle', '700'),
        pf2BBox(264, 152, 104, 68, cB.paper, cB.teal),
        pf2BTxt(316, 176, '(L1/L2)^b', 11, cB.ink),
        pf2BTxt(316, 202, '= 10^2', 15, cB.tealInk, 'middle', '700'),
        pf2BBox(392, 152, 104, 68, cB.paper, cB.teal),
        pf2BTxt(444, 176, '(T1/T2)^c', 11, cB.ink),
        pf2BTxt(444, 202, '= 1', 15, cB.tealInk, 'middle', '700'),
        pf2BBox(520, 152, 104, 68, cB.panel2, cB.orange),
        pf2BTxt(572, 180, 'n2 = 10^5', 13, cB.orange, 'middle', '700'),
        pf2BTxt(572, 202, 'dyne', 11, cB.ink),
        pf2BArrow(110, 186, 130, 186, cB.ink, 2),
        pf2BArrow(242, 186, 262, 186, cB.ink, 2),
        pf2BArrow(370, 186, 390, 186, cB.ink, 2),
        pf2BArrow(498, 186, 516, 186, cB.ink, 2),
        pf2BLine(24, 244, 616, 244, cB.sep, 4),
        pf2BCircle(62, 244, 9, cB.panel2, cB.amber, 2),
        pf2BCircle(188, 244, 9, cB.panel2, cB.amber, 2),
        pf2BCircle(316, 244, 9, cB.panel2, cB.amber, 2),
        pf2BCircle(444, 244, 9, cB.panel2, cB.amber, 2),
        pf2BCircle(572, 244, 9, cB.panel2, cB.amber, 2),
        pf2BTxt(320, 300, 'the force itself never changes: only its numeric clothing does', 12, cB.tealInk),
        pf2BTxt(320, 330, 'exponents from [F] = [M L T^-2]: a = 1, b = 1, c = -2', 11, cB.ink)
      ])
    },
    {
      kind: 'table',
      caption: 'Classic conversions between SI and CGS. Each factor multiplies the SI numeric value to produce the CGS numeric value; divide by the same factor to travel the other way. Mind the density row: one g/cm^3 equals 1000 kg/m^3, so SI density numbers run a thousand times larger than their CGS counterparts.',
      head: ['Quantity', 'Dimension formula', 'SI unit', 'CGS unit', 'Factor, SI to CGS'],
      rows: [
        ['Force', '[M L T^-2]', 'newton', 'dyne', '10^5'],
        ['Energy', '[M L^2 T^-2]', 'joule', 'erg', '10^7'],
        ['Density', '[M L^-3]', 'kg/m^3', 'g/cm^3', '10^-3 (1 g/cm^3 = 1000 kg/m^3)'],
        ['Acceleration', '[L T^-2]', 'm/s^2', 'cm/s^2', '10^2'],
        ["Young's modulus", '[M L^-1 T^-2]', 'N/m^2', 'dyne/cm^2', '10']
      ]
    },
    { kind: 'heading', text: 'A New System of Units' },
    {
      kind: 'para',
      text: 'Examinations love a twist on the machine: instead of converting between two named systems, they define a brand-new system of units on the spot. The unit of mass is declared to be $\\alpha$ kilograms, the unit of length $\\beta$ metres and the unit of time $\\gamma$ seconds, where the Greek letters are pure scaling factors. Nothing about the method changes. The new units are still assembled from mass, length and time, and the dimension formula of the quantity being tracked still supplies the exponents. The only novelty is that the base-unit ratios are now written with letters rather than looked up from a table, so treat each Greek letter exactly as you treated the ten-to-the-three of the newton walk: it is the ratio $\\frac{M_1}{M_2}$, $\\frac{L_1}{L_2}$ or $\\frac{T_1}{T_2}$ in disguise.'
    },
    {
      kind: 'para',
      text: 'The calorie question is the standard exhibit. A calorie is a fixed amount of energy, about four point two joules of it, and the task is to state its numeric value in the freshly minted system. Energy carries the dimension $[M L^{2} T^{-2}]$, so the exponents are one, two and minus two. The old units are the SI ones, each of size one kilogram, one metre and one second, so every ratio of old unit to new unit is a reciprocal Greek letter. Multiplying the four point two by the three letter factors, each raised to its exponent, delivers the new numeric value. The answer comes out as a formula in $\\alpha$, $\\beta$ and $\\gamma$ rather than as a plain number, which is exactly the point of the exercise: you are demonstrating that you can drive the machine, not that you can memorise one of its outputs.'
    },
    {
      kind: 'example',
      title: 'A calorie in the alpha-beta-gamma system',
      steps: [
        'Energy has the dimension $[E] = [M L^{2} T^{-2}]$, so the machine runs with $a = 1$, $b = 2$ and $c = -2$.',
        'Fix the systems. The old system is SI, with units of one kilogram, one metre and one second; the new system has units $M_2 = \\alpha$ kg, $L_2 = \\beta$ m and $T_2 = \\gamma$ s.',
        'Apply the master formula: $n_2 = n_1 \\left(\\frac{1}{\\alpha}\\right)^{1} \\left(\\frac{1}{\\beta}\\right)^{2} \\left(\\frac{1}{\\gamma}\\right)^{-2} = n_1\\,\\alpha^{-1}\\beta^{-2}\\gamma^{2}$. The negative time exponent is what promotes $\\gamma$ into the numerator.',
        'Insert the SI value of the calorie, $n_1 = 4.2$: the numeric value in the new system is $n_2 = 4.2\\,\\alpha^{-1}\\beta^{-2}\\gamma^{2}$.'
      ],
      answer: 'One calorie measures $n_2 = 4.2\\,\\alpha^{-1}\\beta^{-2}\\gamma^{2}$ in the new system: the Greek letters carry the change of units, and the four point two carries the physics.'
    },
    { kind: 'para', text: "Notice what the alpha-beta-gamma walk really proved: the number of joules in a calorie is not a fact about nature but a fact about one pair of unit systems. Nature never stamps a quantity with a number; it stamps it with a dimension, and every numeric statement is a joint statement about the quantity and the ruler. This is why reference tables carry units beside every entry, why examiners deduct marks for naked numbers, and why the invariance phrase of this lesson deserves to be memorised in its full form: the product of a numeric value and its unit is the quantity, and the quantity alone is what physics talks about. Change the ruler and the number must compensate; that compensation, computed by exponents, is the entire theory of unit conversion in a single sentence." },
    { kind: 'heading', text: 'The Traps' },
    {
      kind: 'para',
      text: 'Most conversion errors are not exotic at all; they come from three potholes that swallow students generation after generation. The first pothole is forgetting that a squared or cubed unit squares or cubes its conversion factor. The centimetre is a hundredth of a metre, but the square centimetre is not a hundredth of a square metre: it is a ten-thousandth, because both the length and the width of the little square shrink by a hundred, and the two shrinkings multiply. The cubic centimetre shrinks three times over and lands at a millionth of a cubic metre. Whenever a dimension formula carries an exponent on $L$, that exponent lands on the length ratio as well, and the machine handles it automatically if you let it.'
    },
    {
      kind: 'para',
      text: 'The second pothole hides inside the kilogram. The SI base unit of mass is the kilogram, not the gram, so the prefix kilo is already baked into the base unit itself. A milligram is therefore a thousandth of a gram, which is in turn a thousandth of a kilogram, and the two factors of a thousand multiply: one milligram is a millionth of a kilogram. A student who treats the milligram as a mere thousandth of a kilogram is quietly off by three orders of magnitude, which is more than enough to sink an answer. The third pothole is direction: multiplying when you should divide, letting the number grow when the unit grows. The cure for all three is the same, namely to run the machine deliberately, exponent by exponent, and never to convert from memory.'
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The three classic traps',
      text: 'Squared and cubed units raise their factors: one square centimetre is $A = 10^{-4}$ square metres, not $A = 10^{-2}$ square metres, and one cubic centimetre is $V = 10^{-6}$ cubic metres. The milligram trap is sneakier, because the kilogram already carries a hidden thousand: one milligram is $m = 10^{-6}$ kilograms, six decimal places down, not three. And always verify direction: a smaller unit must produce a larger number, and a larger unit must produce a smaller one.'
    },
    { kind: 'para', text: "A related trap deserves its own warning, because it appears in examination halls every year: converting a compound unit one factor at a time and dropping a power along the way. The density of water is often quoted as one gram per cubic centimetre, and the honest conversion to SI must send the cubic centimetre through the cube of the length ratio, giving $10^{-6}$ cubic metres in the denominator, so the kilogram-per-cubic-metre value lands at a thousand, not at ten or at a hundred. The master formula protects you automatically when you feed it the dimension formula and let the exponents do the bookkeeping: density carries the triple $(1, -3, 0)$, the mass ratio contributes $10^{-3}$ and the length ratio contributes $10^{6}$, and the machine prints the correct thousand without ever asking you to remember which way the fraction flipped. Whenever a conversion surprises you, recompute it through the machine instead of patching it by memory." },
    { kind: 'heading', text: 'What Conversions Teach' },
    {
      kind: 'para',
      text: 'Step back from the calculations and the whole apparatus says something quietly profound. The force pulling the wagon does not care whether you measure it in newtons, in dyne or in any other unit; the quantity itself is fixed by the world. What changes from system to system is only the packaging: the unit you divide the quantity by, and the number that survives the division. A change of units is therefore a change of coordinates on the same physical landscape, no more mysterious than marking the same road in miles or in kilometres. The invariant is the product $n\\,u$; the variables are its two factors, tilting against each other like the two ends of a see-saw. This is the nu constancy met earlier in the lesson, now revealed as the reason dimensional formulas can be written without ever committing to a system of units.'
    },
    {
      kind: 'para',
      text: 'The principle of homogeneity and the conversion machine are two faces of one coin. Homogeneity says that an equation relates like to like; conversion says that the like may be dressed in any units you please, provided every term is redressed together. That is why a genuine law of physics looks the same in SI and in CGS: every term carries the same dimensions, so the same conversion factors multiply every term and cancel out of the equation, leaving its form untouched. Such invariance of form is not a lucky accident but a design requirement, and dimensional analysis is the audit that enforces it. Hold these two tools together and you own the entire grammar of units, ready for the checking of formulas and the estimation of quantities that fills the rest of this chapter.'
    },
    {
      kind: 'figure',
      caption: 'The homogeneity gate: every term of s = ut + (1/2)at^2 wears the same [L] badge.',
      svg: pf2BSvg(620, 300, 'The homogeneity gate', [
        pf2BTxt(310, 30, 'The homogeneity gate', 16, cB.ink, 'middle', '700'),
        pf2BTxt(310, 54, 's = ut + (1/2)at^2', 13, cB.tealInk),
        pf2BTxt(68, 128, 'LHS', 9, cB.tealInk),
        pf2BTxt(180, 128, 'RHS TERM', 9, cB.tealInk),
        pf2BTxt(303, 128, 'RHS TERM', 9, cB.tealInk),
        pf2BBox(24, 138, 88, 76, cB.paper, cB.teal),
        pf2BTxt(68, 164, 's', 15, cB.ink, 'middle', '700'),
        pf2BBox(46, 178, 44, 22, cB.panel, cB.sep, 11),
        pf2BTxt(68, 194, '[L]', 12, cB.amber, 'middle', '700'),
        pf2BBox(136, 138, 88, 76, cB.paper, cB.teal),
        pf2BTxt(180, 164, 'ut', 15, cB.ink, 'middle', '700'),
        pf2BBox(158, 178, 44, 22, cB.panel, cB.sep, 11),
        pf2BTxt(180, 194, '[L]', 12, cB.amber, 'middle', '700'),
        pf2BBox(248, 138, 110, 76, cB.paper, cB.teal),
        pf2BTxt(303, 164, '(1/2)at^2', 13, cB.ink, 'middle', '700'),
        pf2BBox(281, 178, 44, 22, cB.panel, cB.sep, 11),
        pf2BTxt(303, 194, '[L]', 12, cB.amber, 'middle', '700'),
        pf2BArrow(112, 176, 132, 176, cB.ink, 2),
        pf2BArrow(224, 176, 244, 176, cB.ink, 2),
        pf2BArrow(362, 176, 412, 176, cB.tealInk, 2.5),
        pf2BCircle(455, 176, 36, cB.faint, cB.tealInk, 3),
        pf2BCircle(455, 176, 9, cB.tealInk),
        pf2BTxt(455, 234, 'gatekeeper', 10, cB.tealInk),
        pf2BLine(522, 168, 538, 184, cB.green, 5),
        pf2BLine(538, 184, 568, 146, cB.green, 5),
        pf2BTxt(545, 212, 'PASS', 11, cB.green, 'middle', '700'),
        pf2BTxt(300, 264, 'badges compared: [L] = [L] = [L]', 13, cB.ink),
        pf2BTxt(300, 288, 'one species only: length, so the equation passes', 11, cB.tealInk)
      ])
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Units are coordinate changes',
      text: 'A system of units is a coordinate system for quantities. The physical quantity itself, the invariant product of number and unit, stays exactly what it is; only its numeric clothing changes. Every conversion factor is simply the exchange rate between two coordinate systems describing one and the same fixed world.'
    },
    {
      kind: 'quiz',
      items: [
        {
          q: 'Which statement best expresses the principle of homogeneity?',
          options: [
            'Every symbol appearing in a physics equation must stand for a vector quantity.',
            'Both sides of every physics equation must be dimensionless pure numbers.',
            'Only the terms on the left-hand side of an equation need matching dimensions.',
            'Every term on both sides of a dimensional equation must have the same dimensions.'
          ],
          answer: 3,
          explain: 'Quantities with different dimensions cannot be added, subtracted or equated, so every term on the left and on the right must carry identical dimensions; a single mismatched term is enough to condemn the whole relation, however elegant it looks.'
        },
        {
          q: 'Using the master conversion formula, one newton equals how many dyne?',
          options: ['10^3 dyne', '10^5 dyne', '10^7 dyne', '10^2 dyne'],
          answer: 1,
          explain: 'Force has the dimension [M L T^-2], so the mass ratio contributes 10^3 and the length ratio contributes 10^2, while the shared second contributes nothing at all; the factors multiply to 10^5, giving a hundred thousand dyne per newton.'
        },
        {
          q: 'The gravitational constant G has the CGS value 6.67 x 10^-8. What is its value in SI units?',
          options: ['6.67 x 10^-11', '6.67 x 10^-5', '6.67 x 10^-8', '6.67 x 10^-14'],
          answer: 0,
          explain: 'With [G] = [M^-1 L^3 T^-2], the mass factor is (10^-3)^-1 = 10^3 and the length factor is (10^-2)^3 = 10^-6; applied to the CGS value these give 6.67 x 10^-8 x 10^3 x 10^-6, which lands on 6.67 x 10^-11 in SI units.'
        },
        {
          q: 'One square centimetre is equal to how many square metres?',
          options: ['10^-2 m^2', '10^-3 m^2', '10^-4 m^2', '10^-6 m^2'],
          answer: 2,
          explain: 'The linear factor between centimetre and metre is 10^-2, and area squares it because both length and width shrink: one square centimetre is therefore 10^-4 square metres, and answering 10^-2 forgets that exponents land on conversion factors.'
        },
        {
          q: 'In a system whose mass unit is alpha kg, whose length unit is beta m and whose time unit is gamma s, one calorie, worth 4.2 J in SI, carries which numeric value?',
          options: [
            '4.2 alpha^-1 beta^-2 gamma^2',
            '4.2 alpha beta^2 gamma^-2',
            '4.2 alpha^-1 beta^-2 gamma^-2',
            '4.2 alpha^-2 beta^-1 gamma^2'
          ],
          answer: 0,
          explain: 'Energy carries [M L^2 T^-2], so the master formula gives n2 = n1 (M1/M2)^1 (L1/L2)^2 (T1/T2)^-2 = 4.2 alpha^-1 beta^-2 gamma^2; the negative time exponent is exactly what puts gamma squared on top of the fraction.'
        }
      ]
    },
    {
      kind: 'exercises',
      title: 'Graded exercises',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Use the principle of homogeneity to audit the kinematic relation v = u + at term by term, where v and u are velocities, a is an acceleration and t is a time.',
              solution: [
                'Identify the passport of the left-hand side and of the first right-hand term: velocity is length divided by time, so both $v$ and $u$ carry the dimension $[L T^{-1}]$.',
                'Audit the second right-hand term on its own: $[a t] = [L T^{-2}][T] = [L T^{-1}]$, because the single power of time in $t$ cancels one of the two negative powers of time inside acceleration.',
                'Collect the result of the audit: all three terms, the left-hand $v$, the right-hand $u$ and the right-hand $a t$, carry the identical dimension $[L T^{-1}]$.',
                'Apply the principle of homogeneity: like meets like at the plus sign, so no term is being added across species and the audit raises no objection anywhere.',
                'Note what the audit does not certify: it says nothing about whether the relation is the right kinematic law for the motion, only that it is dimensionally sound.',
                'Conclude: the relation passes the homogeneity gate, and any residual error would have to hide inside a dimensionless factor, which dimensions cannot see.'
              ],
              answer: 'Every term carries $[L T^{-1}]$, so the relation is dimensionally homogeneous and passes the gate.'
            },
            {
              q: 'A student writes the kinetic energy of a moving body as K = m v, with m the mass and v the speed. Audit this formula for homogeneity and then repair it.',
              solution: [
                'Write the passport of the left-hand side: kinetic energy is an energy, so $[K] = [M L^{2} T^{-2}]$, with mass once, length twice and time to the minus two.',
                'Write the passport of the proposed right-hand side: $[m v] = [M] \\times [L T^{-1}] = [M L T^{-1}]$, which is missing one power of length and carries one power of time too many.',
                'Compare the passports: they disagree in both the length and the time entries, so the formula is not homogeneous and cannot be allowed to stand, whatever its intuitive appeal.',
                'Repair by squaring the speed: $[m v^{2}] = [M] \\times [L^{2} T^{-2}] = [M L^{2} T^{-2}]$, which matches the left-hand side entry for entry.',
                'Check the conventional prefactor: the half in the standard formula is a pure number of dimension $[1]$, so it passes through the audit without leaving a trace.',
                'Conclude: the repair is minimal and unique at the level of dimensions, since only the square of the speed supplies the missing length and cancels the surplus time.'
              ],
              answer: 'The form $K = m v$ fails the audit; the repaired form $K = \\frac{1}{2} m v^{2}$ is homogeneous, with both sides carrying $[M L^{2} T^{-2}]$.'
            }
          ]
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Use the master conversion formula to express one joule, the SI unit of energy, in erg, the CGS unit of energy.',
              solution: [
                'Write the dimension formula: energy carries $[E] = [M L^{2} T^{-2}]$, so the machine runs with $a = 1$, $b = 2$ and $c = -2$.',
                'Fix the systems: system one is SI and system two is CGS, so $\\frac{M_1}{M_2} = 10^{3}$, $\\frac{L_1}{L_2} = 10^{2}$ and $\\frac{T_1}{T_2} = 1$, because both systems share the second.',
                'Raise each ratio to its exponent: the mass factor is $10^{3}$, the length factor is $\\left(10^{2}\\right)^{2} = 10^{4}$, and the time factor is one raised to the minus two, which is still one.',
                'Crank the machine with $n_1 = 1$: $n_2 = 1 \\times 10^{3} \\times 10^{4} = 10^{7}$, and the unit attached to the number is now the erg.',
                'Read the grammar of the result: the number grew by seven orders of magnitude because the erg is that much smaller than the joule, and the product of number and unit never moved.',
                'Note the pattern: the energy factor, ten to the seven, is exactly the force factor times the length factor, because energy is force multiplied by length.'
              ],
              answer: 'One joule equals $n_2 = 10^{7}$ erg: the erg is the smaller unit, so it takes ten million of them to match a single joule.'
            },
            {
              q: 'The density of water is 1 g/cm^3 in CGS units. Convert this value into SI units using the dimensional method.',
              solution: [
                'Write the dimension formula: density carries $[\\rho] = [M L^{-3}]$, so the machine runs with $a = 1$ and $b = -3$, and time plays no part in the conversion.',
                'Fix the systems: system one is CGS and system two is SI, so $\\frac{M_1}{M_2} = 10^{-3}$ because a gram is a thousandth of a kilogram, and $\\frac{L_1}{L_2} = 10^{-2}$ because a centimetre is a hundredth of a metre.',
                'Raise to the exponents: the mass factor is $10^{-3}$, while the length factor is $\\left(10^{-2}\\right)^{-3} = 10^{6}$, since the exponent minus three flips the small ratio over and cubes it.',
                'Crank the machine with $n_1 = 1$: $n_2 = 1 \\times 10^{-3} \\times 10^{6} = 10^{3}$, and the unit is now the kilogram per cubic metre.',
                'Notice the direction: although both individual ratios are smaller than one, the cubed length ratio pushes the number up, because its exponent is negative.',
                'Sanity check against the table in this lesson: the density row lists the factor ten to the minus three for the SI-to-CGS direction, which is exactly the reciprocal of the factor used here.'
              ],
              answer: 'Water has the SI density $n_2 = 10^{3}$, that is, 1000 kg/m^3, a thousand times the CGS number.'
            }
          ]
        },
        {
          level: 'L3',
          questions: [
            {
              q: "Young's modulus of steel is 2 x 10^11 N/m^2. Convert this value into dyne/cm^2, the corresponding CGS unit.",
              solution: [
                "Write the dimension formula: Young's modulus has the same dimension as pressure, $[Y] = [M L^{-1} T^{-2}]$, so the machine runs with $a = 1$, $b = -1$ and $c = -2$.",
                'Fix the systems: system one is SI and system two is CGS, so $\\frac{M_1}{M_2} = 10^{3}$, $\\frac{L_1}{L_2} = 10^{2}$ and the time ratio is one.',
                'Raise to the exponents: the mass factor is $10^{3}$, the length factor is $\\left(10^{2}\\right)^{-1} = 10^{-2}$, and time contributes nothing to the product.',
                'Crank the machine: $n_2 = 2 \\times 10^{11} \\times 10^{3} \\times 10^{-2} = 2 \\times 10^{12}$, and the unit is now the dyne per square centimetre.',
                'See the competition at work: the mass entry tries to grow the number by three orders while the inverted length entry shaves off two, leaving a net factor of ten.',
                'Every quantity with this dimension formula converts across the same two systems with the same factor of ten, which is why the table lists it once for all of them.'
              ],
              answer: "Young's modulus of steel is $n_2 = 2 \\times 10^{12}$ dyne/cm^2; the conversion factor from N/m^2 to dyne/cm^2 is ten."
            },
            {
              q: 'A force is quoted in a CGS textbook as 10^5 dyne. Use the dimensional method to express the same force in newtons.',
              solution: [
                'Write the dimension formula: force carries $[F] = [M L T^{-2}]$, so the machine needs the exponents $a = 1$, $b = 1$ and $c = -2$.',
                'Fix the systems: system one is CGS and system two is SI, so $\\frac{M_1}{M_2} = 10^{-3}$ and $\\frac{L_1}{L_2} = 10^{-2}$, with the time ratio equal to one because the second is shared.',
                'Raise to the exponents: the mass step divides the number by ten to the three, and the length step divides it by ten to the two, while time leaves it alone.',
                'Crank the machine: $n_2 = 10^{5} \\times 10^{-3} \\times 10^{-2} = 1$, a refreshingly round landing.',
                'Read the ladder figure: five orders of magnitude are stripped away in total, three at the mass step and two at the length step, and the CGS number descends exactly onto the SI number.',
                'Confirm the see-saw: the number collapsed because the SI units are the larger ones, and the force itself, the product of number and unit, is identical in both descriptions.'
              ],
              answer: 'The force is $n_2 = 1$ newton: ten to the five dyne and one newton are the same force wearing two different numeric coats.',
              figures: [
                {
                  caption: 'The dyne ladder: climbing down from 10^5 dyne to 1 N by stripping 10^3 at the mass step and 10^2 at the length step.',
                  svg: pf2BSvg(520, 190, 'The dyne ladder', [
                    pf2BTxt(260, 24, 'The dyne ladder', 14, cB.ink, 'middle', '700'),
                    pf2BTxt(260, 44, 'CGS to SI: strip 10^3 at the mass step, 10^2 at the length step', 10, cB.tealInk),
                    pf2BTxt(67, 62, 'CGS VALUE', 9, cB.amber),
                    pf2BTxt(192, 62, 'MASS STEP', 9, cB.amber),
                    pf2BTxt(310, 62, 'LENGTH STEP', 9, cB.amber),
                    pf2BTxt(438, 62, 'SI VALUE', 9, cB.amber),
                    pf2BBox(14, 72, 106, 62, cB.panel, cB.amber),
                    pf2BTxt(67, 96, '10^5 dyne', 13, cB.ink, 'middle', '700'),
                    pf2BTxt(67, 120, 'start', 10, cB.tealInk),
                    pf2BBox(146, 72, 92, 62, cB.paper, cB.teal),
                    pf2BTxt(192, 96, '/ 10^3', 14, cB.tealInk, 'middle', '700'),
                    pf2BTxt(192, 120, 'grams to kg', 10, cB.ink),
                    pf2BBox(264, 72, 92, 62, cB.paper, cB.teal),
                    pf2BTxt(310, 96, '/ 10^2', 14, cB.tealInk, 'middle', '700'),
                    pf2BTxt(310, 120, 'cm to m', 10, cB.ink),
                    pf2BBox(382, 72, 112, 62, cB.panel2, cB.orange),
                    pf2BTxt(438, 96, '1 N', 14, cB.orange, 'middle', '700'),
                    pf2BTxt(438, 120, 'same force', 10, cB.ink),
                    pf2BArrow(122, 103, 142, 103, cB.ink, 2),
                    pf2BArrow(240, 103, 260, 103, cB.ink, 2),
                    pf2BArrow(358, 103, 378, 103, cB.ink, 2),
                    pf2BTxt(260, 164, 'the second is shared, so time contributes nothing: 10^5 x 10^-3 x 10^-2 = 1', 10, cB.tealInk)
                  ])
                }
              ]
            }
          ]
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Express an area of one square metre in square centimetres, and explain how the exponent on the length dimension drives the conversion factor.',
              solution: [
                'Write the dimension formula: area carries $[A] = [L^{2}]$, so the machine runs with the single exponent $b = 2$ on length, and mass and time take no part.',
                'Fix the systems: system one is SI and system two is CGS, so $\\frac{L_1}{L_2} = 10^{2}$, because a metre is a hundred centimetres.',
                'Raise the ratio to its exponent: $\\left(10^{2}\\right)^{2} = 10^{4}$, because the length and the width of the square each shrink by a hundred, and the two shrinkings multiply.',
                'Crank the machine with $n_1 = 1$: $n_2 = 10^{4}$, so the single square metre becomes ten thousand square centimetres.',
                'Read the tiled figure: ten drawn rows of ten tiles give a hundred drawn tiles, each worth a hundred square centimetres, and a hundred times a hundred makes the ten thousand.',
                'Anchor the trap: a student who answers a hundred has squared nothing, and has merely re-labelled the side length as an area.'
              ],
              answer: 'One square metre is $n_2 = 10^{4}$ square centimetres: ten thousand of the little squares fit inside the big one.',
              figures: [
                {
                  caption: 'Tiling one square metre: ten drawn rows of ten tiles, each tile worth one hundred square centimetres, so the full count of little squares comes to 10^4 cm^2.',
                  svg: pf2BSvg(520, 190, 'One square metre tiled with square centimetres', [
                    pf2BTxt(260, 22, 'Tiling one square metre', 13, cB.ink, 'middle', '700'),
                    pf2BBox(30, 34, 130, 130, cB.paper, cB.ink, 0),
                    pf2BLine(43, 34, 43, 164, cB.sep, 1),
                    pf2BLine(56, 34, 56, 164, cB.sep, 1),
                    pf2BLine(69, 34, 69, 164, cB.sep, 1),
                    pf2BLine(82, 34, 82, 164, cB.sep, 1),
                    pf2BLine(95, 34, 95, 164, cB.sep, 1),
                    pf2BLine(108, 34, 108, 164, cB.sep, 1),
                    pf2BLine(121, 34, 121, 164, cB.sep, 1),
                    pf2BLine(134, 34, 134, 164, cB.sep, 1),
                    pf2BLine(147, 34, 147, 164, cB.sep, 1),
                    pf2BLine(30, 47, 160, 47, cB.sep, 1),
                    pf2BLine(30, 60, 160, 60, cB.sep, 1),
                    pf2BLine(30, 73, 160, 73, cB.sep, 1),
                    pf2BLine(30, 86, 160, 86, cB.sep, 1),
                    pf2BLine(30, 99, 160, 99, cB.sep, 1),
                    pf2BLine(30, 112, 160, 112, cB.sep, 1),
                    pf2BLine(30, 125, 160, 125, cB.sep, 1),
                    pf2BLine(30, 138, 160, 138, cB.sep, 1),
                    pf2BLine(30, 151, 160, 151, cB.sep, 1),
                    pf2BBox(147, 34, 13, 13, cB.faint, cB.tealInk, 0),
                    pf2BArrow(163, 42, 196, 108, cB.tealInk, 1.5),
                    pf2BTxt(95, 178, 'one side = 1 m = 100 cm', 10, cB.tealInk),
                    pf2BTxt(205, 62, 'side of the square: 100 cm', 12, cB.ink, 'start'),
                    pf2BTxt(205, 88, 'drawn tiles: 10 rows x 10 columns', 12, cB.ink, 'start'),
                    pf2BTxt(205, 114, 'each drawn tile: 100 cm^2', 12, cB.ink, 'start'),
                    pf2BTxt(205, 140, 'total: 100 tiles x 100 cm^2 = 10^4 cm^2', 12, cB.green, 'start', '700')
                  ])
                }
              ]
            },
            {
              q: 'Convert one cubic centimetre into cubic metres, and explain why the conversion factor is not simply the linear factor between centimetre and metre.',
              solution: [
                'Write the dimension formula: volume carries $[V] = [L^{3}]$, so the exponent on length is $b = 3$, with mass and time absent.',
                'Fix the direction: going from CGS to SI, the linear ratio is $\\frac{L_1}{L_2} = 10^{-2}$, since a centimetre is a hundredth of a metre.',
                'Raise the ratio to the exponent: $\\left(10^{-2}\\right)^{3} = 10^{-6}$, because length, width and height each contribute a factor of a hundredth, and the three factors multiply.',
                'Crank the machine with $n_1 = 1$: $n_2 = 10^{-6}$, so one cubic centimetre is a millionth of a cubic metre.',
                'Name the trap: quoting ten to the minus two here converts a length, not a volume, because it leaves the cubed exponent of the dimension formula unemployed.',
                'Compare with the area case: each extra power on the length dimension adds two more orders of magnitude to the conversion factor, which is why the cube sits two places beyond the square.'
              ],
              answer: 'One cubic centimetre is $n_2 = 10^{-6}$ cubic metres: the cube of ten to the minus two, not ten to the minus two itself.'
            }
          ]
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'A new system of units defines its mass unit as alpha kilograms, its length unit as beta metres and its time unit as gamma seconds. Express one newton in this system.',
              solution: [
                'Write the dimension formula: force carries $[F] = [M L T^{-2}]$, so the machine runs with $a = 1$, $b = 1$ and $c = -2$.',
                'Fix the systems: the old units are SI, each of size one kilogram, one metre and one second, while the new units are larger by the factors $\\alpha$, $\\beta$ and $\\gamma$ respectively.',
                'Form the ratios: each ratio of old unit to new unit is a reciprocal letter, $\\frac{M_1}{M_2} = \\frac{1}{\\alpha}$, $\\frac{L_1}{L_2} = \\frac{1}{\\beta}$ and $\\frac{T_1}{T_2} = \\frac{1}{\\gamma}$.',
                'Crank the machine with $n_1 = 1$: $n_2 = \\left(\\frac{1}{\\alpha}\\right)^{1} \\left(\\frac{1}{\\beta}\\right)^{1} \\left(\\frac{1}{\\gamma}\\right)^{-2} = \\alpha^{-1} \\beta^{-1} \\gamma^{2}$.',
                'Watch the time exponent at work: the minus two flips the reciprocal of $\\gamma$ over, which is why the time letter climbs into the numerator squared.',
                'Interpret the answer: if the new units are large, the new number is small, and the three Greek letters record exactly how much smaller.'
              ],
              answer: 'One newton measures $n_2 = \\alpha^{-1} \\beta^{-1} \\gamma^{2}$ in the new system.'
            },
            {
              q: 'In the same new system, whose units are alpha kg, beta m and gamma s, express one watt, the SI unit of power.',
              solution: [
                'Write the dimension formula: power is energy per time, so $[P] = [M L^{2} T^{-3}]$, and the machine runs with $a = 1$, $b = 2$ and $c = -3$.',
                'Fix the ratios: the old SI units are one kilogram, one metre and one second, so the ratios are again reciprocals, one over $\\alpha$, one over $\\beta$ and one over $\\gamma$.',
                'Crank the machine with $n_1 = 1$: $n_2 = \\left(\\frac{1}{\\alpha}\\right)^{1} \\left(\\frac{1}{\\beta}\\right)^{2} \\left(\\frac{1}{\\gamma}\\right)^{-3} = \\alpha^{-1} \\beta^{-2} \\gamma^{3}$.',
                'Compare with the newton result: one extra power of $\\beta$ comes from the squared length, and one extra power of $\\gamma$ from the steeper time exponent.',
                'Read the pattern: the dimension formula alone dictates the shape of the answer, so any power-like quantity converts by the same three-letter rule with its own exponents.',
                'Sanity check the exponents: they must reproduce the dimension formula exactly, one for mass, two for length, three against time, and they do.'
              ],
              answer: 'One watt measures $n_2 = \\alpha^{-1} \\beta^{-2} \\gamma^{3}$ in the new system.'
            }
          ]
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Audit the dimensional homogeneity of the escape-speed relation $v = \\sqrt{\\frac{2 G M}{R}}$, where $G$ is the gravitational constant, $M$ a mass and $R$ a radius.',
              solution: [
                'Audit the left-hand side: a speed carries $[v] = [L T^{-1}]$, and this is the passport every other term must match.',
                'Audit the constants: the two inside the root is a pure number with dimension $[1]$, and $G$ carries $[G] = [M^{-1} L^{3} T^{-2}]$ as established earlier in the lesson.',
                'Audit the inside of the root: $\\left[\\frac{G M}{R}\\right] = [M^{-1} L^{3} T^{-2}] \\times [M] \\times [L^{-1}] = [L^{2} T^{-2}]$, with the powers of mass cancelling each other completely.',
                'Audit the root itself: taking a square root halves every exponent, so the right-hand side carries $[L^{2} T^{-2}]^{1/2} = [L T^{-1}]$, which matches the left-hand side exactly.',
                'Conclude: the relation is dimensionally homogeneous and passes the gate; the dimensionless two remains invisible to the audit, exactly as the principle predicts.',
                'Generalise the move: whenever a root appears, halve the exponents of what sits inside it, and whenever a power appears, multiply the exponents by that power.'
              ],
              answer: 'Both sides carry $[L T^{-1}]$, so the escape-speed relation is dimensionally homogeneous and passes the gate.'
            },
            {
              q: 'A student converting G from CGS to SI reports the value 6.67 x 10^-5, explaining that only the mass factor (10^-3)^-1 = 10^3 was applied to the CGS value 6.67 x 10^-8. Diagnose the slip and give the correct SI value.',
              solution: [
                'Reconstruct what the machine demands: the dimension $[G] = [M^{-1} L^{3} T^{-2}]$ calls for two factors, one from the mass ratio and one from the length ratio, and the student supplied only the first.',
                'Check the step that was done properly: the mass ratio is $\\frac{M_1}{M_2} = 10^{-3}$ going from CGS to SI, and with $a = -1$ it indeed contributes $\\left(10^{-3}\\right)^{-1} = 10^{3}$.',
                'Identify the missing step: the length ratio is $\\frac{L_1}{L_2} = 10^{-2}$, and with $b = 3$ it owes the machine $\\left(10^{-2}\\right)^{3} = 10^{-6}$, a factor the student never applied.',
                'Run the corrected arithmetic: $n_2 = 6.67 \\times 10^{-8} \\times 10^{3} \\times 10^{-6} = 6.67 \\times 10^{-11}$, three orders up from the mass step and six orders down from the length step.',
                'Diagnose the direction of the error: omitting a factor of ten to the minus six inflates the answer by six orders of magnitude, which is why the reported value is far too large.'
              ],
              answer: 'The slip was omitting the cubed length factor; the correct SI value is $G = 6.67 \\times 10^{-11}$.'
            }
          ]
        }
      ]
    }
  ]
}
