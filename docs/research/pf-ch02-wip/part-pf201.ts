import type { Lesson } from '../../../src/data/library/types'

const cA = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fA = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const pf2ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pf2ATxt = (x: number, y: number, s: string, size = 13, color = cA.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${fA}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pf2ALine = (x1: number, y1: number, x2: number, y2: number, color = cA.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pf2ABox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pf2ACircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pf2AArrow = (x1: number, y1: number, x2: number, y2: number, color = cA.ink, w = 2.5): string =>
  pf2ALine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

export const lessonPf201: Lesson = {
  id: 'pf-the-dimensional-census',
  number: '2.1',
  title: 'The Dimensional Census',
  concepts: ['dimensional formula', 'base dimensions', 'derived quantities', 'dimensional equation', 'dimensionless quantities', 'nu constancy'],
  objectives: [
    "State what a dimension records about a physical quantity, and use the notation $Q = n\\,u$ together with the law that $n\\,u$ stays constant to predict how a measure changes when the unit shrinks or grows.",
    "List the seven base dimensions of the SI census with their symbols and units, and explain why derived units such as the newton and the joule never appear as base entries.",
    "Build the dimensional formulas of derived quantities, including force, work, power, pressure, momentum, impulse, torque, angular momentum, angular velocity and angular acceleration, from their defining relations.",
    "Recognise dimensionless quantities as ratios of like quantities, and read the exponent triple $(a, b, c)$ as a complete address in the dimensional census."
  ],
  sources: ['cengage-p1-dimensions', 'ncert-keph101-units'],
  blocks: [
    { kind: 'heading', text: 'What a Dimension Is' },
    {
      kind: 'para',
      text: "Every measurement in physics carries two pieces of information at once: a pure number that tells you how much, and a unit that tells you of what. The two are welded together in the standard notation $Q = n\\,u$, where $n$ is the numerical value and $u$ is the unit chosen for the measurement. A table described as being two metres long could equally be described in centimetres or in miles; the object itself has not changed, only the language in which the measure is spoken, and the number changes in exact step with the unit. What remains invariant beneath all of these descriptions is something deeper than any number: the kind of quantity being measured, which physicists call the dimension of the quantity. Length is a dimension, mass is a dimension, time is a dimension, and every mechanical quantity you will ever meet is some combination of these three, extended by a few more pillars borrowed from electricity and heat. The dimension is the identity card of a quantity, while the unit is merely the clothing the quantity happens to wear on a given occasion, and clothing can be swapped freely without changing the wearer underneath."
    },
    {
      kind: 'para',
      text: "The invariance just described is captured by one of the quietest but most useful laws in all of measurement science: for a fixed physical quantity, the product of the numerical value and the unit is a constant. Symbolically, $n_{1}\\,u_{1} = n_{2}\\,u_{2}$, whichever pair of units you pick, a rule often compressed into the statement that $n\\,u$ is constant. Shrink the unit to one-tenth of its former size and the numerical value must grow ten times to compensate, because the quantity itself has not budged; grow the unit a hundredfold and the number shrinks a hundredfold in exact proportion. This is why a length quoted in centimetres carries a number a hundred times larger than the very same length quoted in metres, and why converting units never requires physics, only honest arithmetic on the exponents. The law of $n\\,u$ constancy is the reason unit conversion is bookkeeping rather than guesswork. It also whispers something profound: the number and the unit are partners in a fixed product, and what truly belongs to nature is the dimensioned quantity itself, while the split between $n$ and $u$ is a human convention that we are free to choose and free to change whenever convenience demands it."
    },
    {
      kind: 'para',
      text: "It is worth pausing on what all of this means for how physics is written down. In mathematics a symbol can stand for any value whatsoever; in physics every symbol carries a type as well, and that type is its dimension. You may add a length to a length and obtain a length; you may divide a length by a time and create a genuinely new type of quantity, called a velocity; but you may never add a length to a time, because the types clash and no amount of arithmetic can reconcile them. In this sense the dimensions form the type-system of physics, the grammar that every equation must obey before it can even be compared with experiment. An equation that fails on dimensions is not merely wrong; it is malformed, like a sentence with a verb standing where a noun should stand. When we write the dimension of a quantity inside square brackets, so that mass reads as $[M]$, length as $[L]$ and time as $[T]$, we are declaring the type of that quantity in the cleanest notation available, and the remainder of this lesson is a guided tour of that type-system and of the census that records every address in it."
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition: the dimensional formula',
      text: "The dimensional formula of a physical quantity is the expression that shows how the base dimensions combine, through powers, to build that quantity. It is written in square brackets, for example $[F] = [M^{1}L^{1}T^{-2}]$ for force, where each exponent records how many times its base dimension appears and a negative exponent records division by that dimension. The formula tells you the type of a quantity; it never tells you the size, the sign or the direction, and two quantities that share a formula are thereby proved compatible, never proved identical."
    },
    { kind: 'heading', text: 'The Census of Seven' },
    {
      kind: 'para',
      text: "Since every derived quantity is assembled from base dimensions, the natural first question is how many base dimensions there are, and who gets to decide. The International System of Units answers with a census of exactly seven. Mass carries the dimension $[M]$ and the unit kilogram; length carries $[L]$ and the metre; time carries $[T]$ and the second; electric current carries $[I]$ and the ampere; temperature carries $[\\Theta]$ and the kelvin; amount of substance carries $[N]$ and the mole; and luminous intensity carries $[J]$ and the candela. These seven are not decreed by pure logic; they are a convention, chosen so that every quantity in physics and chemistry can be written as a product of powers of the seven and nothing else. For most of mechanics only the first three ever appear, which is why the dimensional story of kinematics and dynamics is really a story about $M$, $L$ and $T$, with the remaining pillars waiting in the wings for electricity, heat and light. The figure below draws the census as seven pillars, and the table beneath it records the same information in the compact form you should commit to memory."
    },
    {
      kind: 'para',
      text: "Notice what is absent from the list: there is no base dimension for force, for energy or for pressure, even though these feel like fundamental players in everyday physics. They are absent because each one is derivable from the seven, and the census records only independent types. The newton, the joule, the watt and the pascal are certainly official units, but they are derived units, convenient names for fixed combinations of base units; a newton is a compact way of writing kilogram-metre per second squared, and a joule expands into kilogram-metre squared per second squared. When you take the dimensional census of a quantity you must look past these convenient names and ask what the quantity is made of at the base. The habit is exactly what this section trains: read a fancy unit, strip off its clothing, and identify the pillars on which it stands. Once the stripping becomes automatic, dimensional formulas stop being a list to memorise and become a mechanical skill, which is precisely how examinations prefer to test them, and precisely why the topic rewards a few minutes of daily practice rather than one long night of cramming."
    },
    {
      kind: 'figure',
      caption: 'The seven base dimensions of the SI census, each with its quantity and unit.',
      svg: pf2ASvg(640, 320, 'The seven pillars of the SI', [
        pf2ATxt(320, 34, 'The Seven Pillars of the SI', 16, cA.tealInk),
        pf2ATxt(320, 54, 'the base of every dimensional formula', 10, cA.mid),
        pf2ABox(9, 66, 82, 188, cA.paper, cA.sep),
        pf2ACircle(50, 104, 22, cA.teal),
        pf2ATxt(50, 111, 'M', 20, cA.white),
        pf2ATxt(50, 152, 'Mass', 12, cA.ink),
        pf2ATxt(50, 190, 'kg', 12, cA.tealInk),
        pf2ALine(27, 206, 73, 206, cA.sep, 1.5),
        pf2ABox(99, 66, 82, 188, cA.paper, cA.sep),
        pf2ACircle(140, 104, 22, cA.teal),
        pf2ATxt(140, 111, 'L', 20, cA.white),
        pf2ATxt(140, 152, 'Length', 12, cA.ink),
        pf2ATxt(140, 190, 'm', 12, cA.tealInk),
        pf2ALine(117, 206, 163, 206, cA.sep, 1.5),
        pf2ABox(189, 66, 82, 188, cA.paper, cA.sep),
        pf2ACircle(230, 104, 22, cA.teal),
        pf2ATxt(230, 111, 'T', 20, cA.white),
        pf2ATxt(230, 152, 'Time', 12, cA.ink),
        pf2ATxt(230, 190, 's', 12, cA.tealInk),
        pf2ALine(207, 206, 253, 206, cA.sep, 1.5),
        pf2ABox(279, 66, 82, 188, cA.paper, cA.sep),
        pf2ACircle(320, 104, 22, cA.teal),
        pf2ATxt(320, 111, 'I', 20, cA.white),
        pf2ATxt(320, 146, 'Electric', 11, cA.ink),
        pf2ATxt(320, 162, 'current', 11, cA.ink),
        pf2ATxt(320, 190, 'A', 12, cA.tealInk),
        pf2ALine(297, 206, 343, 206, cA.sep, 1.5),
        pf2ABox(369, 66, 82, 188, cA.paper, cA.sep),
        pf2ACircle(410, 104, 22, cA.teal),
        pf2ATxt(410, 111, 'Θ', 20, cA.white),
        pf2ATxt(410, 152, 'Temperature', 11, cA.ink),
        pf2ATxt(410, 190, 'K', 12, cA.tealInk),
        pf2ALine(387, 206, 433, 206, cA.sep, 1.5),
        pf2ABox(459, 66, 82, 188, cA.paper, cA.sep),
        pf2ACircle(500, 104, 22, cA.teal),
        pf2ATxt(500, 111, 'N', 20, cA.white),
        pf2ATxt(500, 146, 'Amount of', 11, cA.ink),
        pf2ATxt(500, 162, 'substance', 11, cA.ink),
        pf2ATxt(500, 190, 'mol', 12, cA.tealInk),
        pf2ALine(477, 206, 523, 206, cA.sep, 1.5),
        pf2ABox(549, 66, 82, 188, cA.paper, cA.sep),
        pf2ACircle(590, 104, 22, cA.teal),
        pf2ATxt(590, 111, 'J', 20, cA.white),
        pf2ATxt(590, 146, 'Luminous', 11, cA.ink),
        pf2ATxt(590, 162, 'intensity', 11, cA.ink),
        pf2ATxt(590, 190, 'cd', 12, cA.tealInk),
        pf2ALine(567, 206, 613, 206, cA.sep, 1.5),
        pf2ALine(16, 268, 624, 268, cA.ink, 3),
        pf2ATxt(320, 290, 'every derived quantity is a product of powers of these seven', 11, cA.tealInk)
      ])
    },
    {
      kind: 'table',
      caption: 'The census of seven: each base dimension with its quantity and SI unit.',
      head: ['Quantity', 'Dimension', 'SI unit'],
      rows: [
        ['Mass', '[M]', 'kilogram'],
        ['Length', '[L]', 'metre'],
        ['Time', '[T]', 'second'],
        ['Electric current', '[I]', 'ampere'],
        ['Temperature', '[Θ]', 'kelvin'],
        ['Amount of substance', '[N]', 'mole'],
        ['Luminous intensity', '[J]', 'candela']
      ]
    },
    { kind: 'heading', text: 'Building the Derived Formulas' },
    {
      kind: 'para',
      text: "The machinery for building derived formulas is pleasingly mechanical, and it is identical for every quantity in physics. You begin with the defining relation of the quantity, the equation that says what the quantity means; you then replace every symbol on the right by its dimension; you finally collect the powers of each base dimension and simplify. Consider velocity, defined as distance travelled per unit time: replacing distance by $[L]$ and time by $[T]$ gives $[v] = [L\\,T^{-1}]$ immediately, with one power of length above the line and one power of time below it. Acceleration, the rate of change of velocity, repeats the trick and divides by time once more, giving $[a] = [L\\,T^{-2}]$. Watch how the exponents accumulate: every division by a base dimension subtracts one from that dimension's exponent, every multiplication adds one, and the algebra never becomes anything more dangerous than adding small integers. Nothing in the procedure requires insight, only care, and that combination of reliability and simplicity is exactly what makes the census a trustworthy self-check for every formula you will derive in the rest of this course."
    },
    {
      kind: 'para',
      text: "The classic showcase is force, obtained from Newton's second law and derived line by line below: mass contributes $[M]$, acceleration contributes $[L\\,T^{-2}]$, and the product is $[F] = [M^{1}L^{1}T^{-2}]$, which you should learn to read as a sentence, namely that force is the type of thing that appears when a mass is pushed into an acceleration. From force, the rest of the mechanical world cascades in a few short lines: work is force times displacement, so it gains one more power of length, $[W] = [M^{1}L^{2}T^{-2}]$; power is work per unit time, so it gains one more negative power of time, $[P] = [M^{1}L^{2}T^{-3}]$; momentum is mass times velocity at $[M^{1}L^{1}T^{-1}]$; and pressure is force per area at $[M^{1}L^{-1}T^{-2}]$. Two honest warnings belong here. First, the census is blind to pure numerical factors, so a formula containing a coefficient of one half has exactly the dimensions of the same formula with the coefficient removed. Second, the census is blind to direction, so a vector and its magnitude always share a single dimensional formula. Keep both blind spots in view, because they mark the exact boundary of what dimensions can tell you."
    },
    {
      kind: 'para',
      text: "The table below gathers the classic census of mechanics, and it should be read actively rather than passively. Cover the right-hand column with your hand and reconstruct each entry from the defining relation; then cover the left-hand column and name the quantity from its formula alone. Notice the pattern of exponents as you move down the list: area is pure length squared with no mass and no time, velocity introduces time into the denominator, force brings mass onto the stage, and the whole energy family is stamped with the signature pair $L^{2}T^{-2}$ that you first met in work. Each row is a miniature derivation that you should be able to reproduce in seconds, because in examinations the table is rarely quoted for you and the entries themselves are the question. The exponent structure also plants the seed of the exponent triple, developed later in this lesson, in which every formula is compressed into three small integers $(a, b, c)$ that serve as a complete address in the census. Treat the table as a map you are learning to draw from memory, not as a poster you are learning to stare at."
    },
    {
      kind: 'derivation',
      title: 'Deriving the dimensional formula of force',
      statement: 'Force is the first derived quantity whose census entry deserves a full derivation, because the walk from the defining law to the bracket formula is the pattern every later constant-derivation follows.',
      steps: [
        { label: 'Acceleration first', formula: '[a] = \\frac{[L]}{[T]} = [L\\,T^{-2}]', explanation: "Acceleration is velocity divided by time, and velocity is already length divided by time, so the base dimension T collects two negative powers while L keeps one positive power." },
        { label: 'Invoke the second law', formula: 'F = m\\,a', explanation: "Newton's second law defines force as the product of mass and acceleration, and this defining relation is all the input the census needs to fix the type of force." },
        { label: 'Substitute the dimensions', formula: '[F] = [M] \\times [L\\,T^{-2}]', explanation: "Replace the mass by $[M]$ and the acceleration by the formula just derived, keeping every base dimension visible so the collection of powers can be done in one glance." },
        { label: 'So', formula: '[F] = [M^{1}L^{1}T^{-2}]', explanation: "Collect the powers of each base dimension: one M, one L and two powers of T below the line, so the census entry for force reads $[F] = [M^{1}L^{1}T^{-2}]$ in bracket notation." }
      ],
      result: 'The census address of force is the exponent triple $(1, 1, -2)$: one power of mass, one of length and two of time below the line.',
    },
    {
      kind: 'derivation',
      title: 'Work and power from force',
      statement: 'With force in the census, work and power follow by pure multiplication, and the walk shows how the exponent triples add and shift as the definitions compose.',
      steps: [
        { label: 'Start from work', formula: 'W = F\\,s', explanation: "Work is force multiplied by displacement along the direction of the force, so the census needs the freshly derived formula for force together with one plain power of length." },
        { label: 'Substitute the dimensions', formula: '[W] = [M\\,L\\,T^{-2}] \\times [L]', explanation: "Replace force by $[M\\,L\\,T^{-2}]$ and displacement by $[L]$, and prepare to collect the powers of each base dimension exactly as in the force derivation." },
        { label: 'Collect for work', formula: '[W] = [M^{1}L^{2}T^{-2}]', explanation: "The two lengths add to $L^{2}$, which is why every mechanical energy in physics carries the signature of two powers of length over two powers of time." },
        { label: 'Collect for power', formula: '[P] = \\frac{[W]}{[T]} = [M^{1}L^{2}T^{-3}]', explanation: "Power is work done per unit time, so one further power of T moves below the line, and the census closes with the formula for power at the address $(1, 2, -3)$." }
      ],
      result: 'Work sits at $(1, 2, -2)$ and power at $(1, 2, -3)$: the same energy signature, one step apart in time.',
    },
    {
      kind: 'table',
      caption: 'The classic census of mechanics, assembled from the base dimensions M, L and T.',
      head: ['Quantity', 'Dimensional formula'],
      rows: [
        ['Area', '[M^0 L^2 T^0]'],
        ['Volume', '[M^0 L^3 T^0]'],
        ['Density', '[M^1 L^-3 T^0]'],
        ['Velocity', '[M^0 L^1 T^-1]'],
        ['Acceleration', '[M^0 L^1 T^-2]'],
        ['Momentum', '[M^1 L^1 T^-1]'],
        ['Force', '[M^1 L^1 T^-2]'],
        ['Work', '[M^1 L^2 T^-2]'],
        ['Power', '[M^1 L^2 T^-3]'],
        ['Pressure', '[M^1 L^-1 T^-2]'],
        ['Frequency', '[M^0 L^0 T^-1]']
      ]
    },
    { kind: 'heading', text: 'The Angular Family' },
    {
      kind: 'para',
      text: "Angular quantities deserve a section to themselves because they are where beginners slip most often, and the slipping always begins at the same place: a plane angle, measured in radians, is defined as arc length divided by radius, and since numerator and denominator are both lengths, the dimensions cancel completely and the angle is dimensionless, a pure $[M^{0}L^{0}T^{0}]$. The radian is called a unit, and it appears on official lists of accepted units, but it is a unit of a strange kind, a unit whose dimension is nothing at all, which is why it silently appears and disappears inside formulas without leaving a trace on any census entry. From this seed the entire angular family grows in two short lines. Angular velocity $\\omega$ is angle per unit time, so $[\\omega] = [T^{-1}]$, the very same dimensional formula that frequency carries. Angular acceleration $\\alpha$ is angular velocity per unit time, so $[\\alpha] = [T^{-2}]$, and neither formula contains the faintest trace of the radian. That absence is not an oversight waiting to be patched; it is the direct arithmetic consequence of the angle being a ratio of like quantities, and it is the reason angular formulas look like their linear cousins with the lengths quietly removed."
    },
    {
      kind: 'para',
      text: "The most instructive member of the angular family is torque, which is force multiplied by lever arm, a product of $[M\\,L\\,T^{-2}]$ with $[L]$, giving $[\\text{torque}] = [M^{1}L^{2}T^{-2}]$. Pause on that result, because it is character for character the dimensional formula of work: work is force times displacement, torque is force times perpendicular lever arm, and both computations multiply a force by a length, so the census files them at the same address. Yet the two could hardly be more different as physics: work is energy transferred, a scalar that feeds directly into conservation laws, while torque is a turning effect, the quantity that describes how a force rotates a body about an axis. The lesson is general and worth stating precisely: a shared dimensional formula is a kinship of type, never an identity of meaning, and dimensions tell you when two quantities could possibly be added or equated while remaining silent forever on whether they describe the same physics. The torque and work pair is the standard exhibit of that silence, and examiners return to it year after year precisely because it separates students who memorise the census from students who understand what the census is."
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Warning: shared dimensions are not shared meaning',
      text: "Torque and work both carry the formula $[M^{1}L^{2}T^{-2}]$, yet torque is not a form of energy and must never be quoted in joules. The dimensional census is a type-check, not a meaning-check: it catches illegitimate additions and impossible equations, but it cannot separate two different quantities built from the same base dimensions. Report torque in newton-metres, and let the unit's name carry the physics that the dimensions cannot."
    },
    { kind: 'para', text: "The angular family also settles a question that troubles every careful beginner: how can an angle be a quantity at all, if it is defined as one length divided by another? The answer is that the ratio arc over radius is indeed dimensionless, and this is exactly why the radian works so beautifully in formulas such as $s = r\\theta$ — the angle carries no unit luggage of its own, so multiplying a radius by an angle returns a pure length without any conversion factor. Yet angles are still counted, reported and added like quantities, which is why the radian and the steradian were once given the courtesy titles of supplementary units. The census verdict is clean: an angle has no dimension, but it has a unit of account. Keeping the two ideas separate saves real confusion later, when trigonometric arguments must be checked for dimensionlessness before an equation can be trusted." },
    { kind: 'heading', text: 'The Dimensionless Club' },
    {
      kind: 'para',
      text: "Every so often the census returns an address that is empty: all the base dimensions cancel, and what remains is a pure number; quantities of this kind form the dimensionless club, and membership is always earned the same way, by taking a ratio of like quantities. Strain is change of length over original length, length over length, so the $[L]$ cancels; relative density is the density of a substance over the density of water, so the $[M\\,L^{-3}]$ cancels; the refractive index compares the speed of light in vacuum with the speed of light in a medium, speed over speed. The plane angle is arc over radius, the solid angle is intercepted area over the square of the radius, and the coefficient of restitution is a relative speed of separation over a relative speed of approach. In every case the numerator and the denominator are the same kind of quantity, so every base dimension divides out and the result is $[M^{0}L^{0}T^{0}]$. A number like this belongs to no system of units because it needs none, and it reads identically on every instrument in every laboratory in the world."
    },
    {
      kind: 'para',
      text: "Dimensionless quantities enjoy an authority that dimensioned quantities can never claim. Because they carry no unit, their numerical value is the same in every system of units, which follows directly from the law that $n\\,u$ is constant: if there is no unit to shrink, there is no number to swell. A strain quoted as a pure fraction means exactly the same thing to an engineer working in metres as to one working in inches, and a relative density quoted as a pure number survives every change of system without a single conversion factor. This invariance is why comparison between systems is cleanest in dimensionless form, and why the deepest constants of physics are dimensionless ratios rather than numbers with units attached. For this course the practical payoff is more immediate: the argument of a sine, a cosine, a logarithm or an exponential must be dimensionless, so a dimensioned quantity can never legitimately sit inside such a function. When you meet those functions in later chapters, check the club membership of the argument first; the check costs seconds and quietly kills a whole family of wrong formulas before they reach the page."
    },
    {
      kind: 'terms',
      items: [
        { term: 'Dimensional formula', def: "The expression that shows how the base dimensions combine, through powers, to build a quantity, written in square brackets, such as $[M^{1}L^{1}T^{-2}]$ for force." },
        { term: 'Dimensional equation', def: "The equation obtained by setting a quantity equal to its dimensional formula, for example $[F] = [M^{1}L^{1}T^{-2}]$, always derived from the defining relation of the quantity." },
        { term: 'Dimensionless quantity', def: "A quantity whose dimensional formula is $[M^{0}L^{0}T^{0}]$, invariably obtained as a ratio of like quantities, such as strain, relative density, refractive index or a plane angle." },
        { term: 'Base dimension', def: "One of the seven independent dimensions of the SI census, mass, length, time, electric current, temperature, amount of substance and luminous intensity, from which every derived formula is built." },
        { term: 'Bracket notation', def: "The convention of enclosing a quantity in square brackets to denote its dimension, so that $[v]$ is read as the dimension of velocity and expands to $[L\\,T^{-1}]$." }
      ]
    },
    { kind: 'heading', text: 'The Exponent Triple' },
    {
      kind: 'para',
      text: "Every dimensional formula in mechanics compresses into three numbers, the power of $M$, the power of $L$ and the power of $T$: write the general form as $[M^{a}L^{b}T^{c}]$, and the ordered triple $(a, b, c)$ becomes a complete address for the quantity in the census. Force lives at $(1, 1, -2)$; work lives at $(1, 2, -2)$; pressure lives at $(1, -1, -2)$; and the addresses make the family structure of mechanics visible at a glance. Impulse and momentum share the address $(1, 1, -1)$, which is the dimensional shadow of the impulse-momentum theorem. Angular momentum sits at $(1, 2, -1)$, exactly one power of $L$ above momentum, the footprint of the extra lever arm in its definition. Most striking of all, energy density occupies the very same address as pressure, $(1, -1, -2)$, because energy per unit volume and force per unit area collapse to identical exponents when the arithmetic is done. Once you see the census as a lattice of addresses rather than a list of strings, whole neighbourhoods of the mechanics syllabus click into place as neighbouring streets, and the classic table stops being a chore and becomes a map."
    },
    {
      kind: 'para',
      text: "The triple also hands you a fast discipline for combining quantities. Multiplying two quantities adds their triples component by component, and dividing one by another subtracts them, so the algebra of dimensions becomes simple arithmetic on three small integers. Velocity at $(0, 1, -1)$ multiplied by time at $(0, 0, 1)$ gives displacement at $(0, 1, 0)$: the third components add to zero, and time vanishes from the result exactly as it should. Acceleration at $(0, 1, -2)$ multiplied by mass at $(1, 0, 0)$ gives force at $(1, 1, -2)$, which is Newton's second law rendered as pure bookkeeping. Whenever you are unsure whether a freshly derived formula is even plausible, compute the triple of both sides and compare: a mismatch is a guaranteed error somewhere upstream, while a match is a green light that licenses closer checking. The figure below draws the whole scheme as a family tree, with $M$, $L$ and $T$ as the roots and the classic census entries as the boxed harvest at the bottom."
    },
    {
      kind: 'figure',
      caption: 'The derived family tree: every classic formula of mechanics grows from the three roots M, L and T.',
      svg: pf2ASvg(640, 460, 'The derived family tree', [
        pf2ATxt(320, 30, 'The Derived Family Tree', 16, cA.tealInk),
        pf2ACircle(130, 72, 20, cA.teal),
        pf2ATxt(130, 79, 'M', 17, cA.white),
        pf2ATxt(95, 76, 'mass', 10, cA.ink, 'end'),
        pf2ACircle(320, 72, 20, cA.teal),
        pf2ATxt(320, 79, 'L', 17, cA.white),
        pf2ATxt(285, 76, 'length', 10, cA.ink, 'end'),
        pf2ACircle(510, 72, 20, cA.teal),
        pf2ATxt(510, 79, 'T', 17, cA.white),
        pf2ATxt(475, 76, 'time', 10, cA.ink, 'end'),
        pf2AArrow(305, 90, 130, 145, cA.mid, 2),
        pf2AArrow(315, 92, 300, 145, cA.mid, 2),
        pf2AArrow(500, 92, 355, 145, cA.mid, 2),
        pf2ABox(46, 147, 118, 36, cA.panel, cA.amber),
        pf2ATxt(105, 169, 'Area [L2]', 11, cA.ink),
        pf2ABox(261, 147, 118, 36, cA.panel, cA.amber),
        pf2ATxt(320, 169, 'Velocity [L T-1]', 11, cA.ink),
        pf2AArrow(345, 183, 420, 235, cA.mid, 2),
        pf2AArrow(500, 92, 475, 235, cA.mid, 2),
        pf2AArrow(122, 92, 150, 235, cA.mid, 2),
        pf2ABox(380, 237, 130, 36, cA.panel, cA.amber),
        pf2ATxt(445, 259, 'Acceleration [L T-2]', 11, cA.ink),
        pf2ABox(110, 237, 120, 36, cA.panel, cA.amber),
        pf2ATxt(170, 259, 'Force [M L T-2]', 11, cA.ink),
        pf2AArrow(378, 255, 232, 255, cA.orange, 2.5),
        pf2AArrow(150, 273, 92, 378, cA.orange, 2),
        pf2AArrow(185, 273, 244, 378, cA.orange, 2),
        pf2ATxt(240, 324, 'x L', 10, cA.amber),
        pf2AArrow(215, 273, 520, 378, cA.orange, 2),
        pf2ATxt(400, 330, '÷ area', 10, cA.amber),
        pf2ABox(24, 380, 136, 44, cA.panel2, cA.orange),
        pf2ATxt(92, 398, 'Force', 12, cA.ink),
        pf2ATxt(92, 416, '[M L T-2]', 11, cA.tealInk),
        pf2ABox(176, 380, 136, 44, cA.panel2, cA.orange),
        pf2ATxt(244, 398, 'Work', 12, cA.ink),
        pf2ATxt(244, 416, '[M L2 T-2]', 11, cA.tealInk),
        pf2ABox(328, 380, 136, 44, cA.panel2, cA.orange),
        pf2ATxt(396, 398, 'Power', 12, cA.ink),
        pf2ATxt(396, 416, '[M L2 T-3]', 11, cA.tealInk),
        pf2ABox(480, 380, 136, 44, cA.panel2, cA.orange),
        pf2ATxt(548, 398, 'Pressure', 12, cA.ink),
        pf2ATxt(548, 416, '[M L-1 T-2]', 11, cA.tealInk),
        pf2AArrow(313, 402, 327, 402, cA.orange, 2),
        pf2ATxt(320, 393, '÷ T', 9, cA.amber),
        pf2ATxt(320, 447, 'classics of the census: one boxed formula each', 10, cA.tealInk)
      ])
    },
    { kind: 'para', text: "The triple notation also makes similarity visible in a way the bracket formulas hide. Two quantities whose triples differ only in the sign of one exponent are exact reciprocals in that dimension: frequency at $(0, 0, -1)$ and the second at $(0, 0, 1)$ are the two faces of one fact. Scan the census table this way once and several such pairs jump out, and each pair is a ready-made examination question about which quantities can substitute for which inside a formula without breaking the arithmetic. Reading addresses, not symbols, is the whole discipline." },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Insight: the census as type-checking',
      text: "Treat every physics equation as a line of code and the dimensions as its type system. Just as a compiler refuses to add a string to a number, nature refuses to equate a force to a velocity, and the refusal costs nothing to invoke. Checking dimensions is running the compiler on your algebra before you trust the output: it is cheap, it is automatic once it becomes a habit, and it is ruthless at catching the slips of pen that no amount of staring at numbers would ever reveal."
    },
    { kind: 'para', text: "One more habit belongs in the census routine, because it converts the table from a list into a checking tool. Whenever you meet a quantity for the first time, write its defining relation before trusting any formula that contains it. The relation fixes the census entry unambiguously: divide distance by time and you have velocity at the address $(0, 1, -1)$, no matter what symbol the book uses or what unit the instrument happens to print. This is why the census is immune to notation drift across textbooks — one author writes speed as $v$, another as $u$, a third as $c$ for light, yet all three sit at the same address because all three are lengths over times. The exponent triple is the quantity's permanent identity, more reliable than any symbol, and checking addresses rather than symbols is the first move of every dimensional argument in the rest of this chapter." },
    { kind: 'heading', text: 'Why the Census Matters' },
    {
      kind: 'para',
      text: "Why keep a census at all? The first answer is that dimensions police every equation you will ever write. If a claimed relation has different dimensions on its two sides, the relation is wrong, full stop, and no experiment can rescue it; this test, called checking the dimensional homogeneity of an equation, is the cheapest and fastest error filter in all of physics. The second answer is that the census underwrites unit conversion: because $n\\,u$ is constant for a fixed quantity, and because every unit is a product of powers of base units, any measure can be carried from one system to another by pure arithmetic on exponents, with no physics left to do. The third answer looks forward through this chapter: the exponents of a formula are the raw material of dimensional analysis proper, the technique for predicting how a quantity must depend on the other quantities in a problem, up to a dimensionless factor that only experiment can pin down. Each of these uses rests on nothing more than the census you have just learned, which is why the topic sits at the very front of the chapter."
    },
    {
      kind: 'para',
      text: "How should you carry the census in your head? Not as a list to recite but as a small set of construction rules you can execute on demand: rate quantities divide by time, densities divide by volume, pressures divide by area, energies carry the $[M^{1}L^{2}T^{-2}]$ signature, and ratios of like quantities vanish into pure numbers. From those rules plus the seven pillars you can rebuild any row of the classic table in a few seconds, and rebuilding is far more robust than remembering, because a reconstruction survives a blank memory while a recitation does not. When you solve problems in the chapters ahead, make it a reflex to write the dimensional formula of every new symbol the first time it appears; the habit costs seconds and catches a remarkable share of algebraic slips, from a missed square to an inverted ratio. When a result feels strange, compute the exponent triple of both sides of the offending line and compare them. The census will never tell you that you are right, but it will very often tell you exactly where you went wrong, and in an examination that knowledge is worth more than a lucky guess."
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam pointer: the census is asked raw',
      text: "In JEE and NEET style papers, dimensional formulas surface as direct table questions: given a defining relation, mark the correct dimensional expression, or given an expression, identify the quantity that owns it. These are speed items, solvable in well under a minute each when the census is secure, and they are expensive only to students who never cemented the classic table. Learn the entries to the point of instant recall, but practise rebuilding each row from its defining relation, because reconstruction survives a blank memory while recitation collapses."
    },
    {
      kind: 'quiz',
      items: [
        {
          q: "A fixed physical quantity is measured first with a certain unit and then with a unit ten times smaller. The second numerical value is:",
          options: ['ten times the first', 'one-tenth of the first', 'equal to the first', 'dimensionless, with no unit'],
          answer: 0,
          explain: "The product of the numerical value and the unit stays constant for a fixed physical quantity, so shrinking the unit by a factor of ten forces the numerical value to grow by the same factor of ten; the measure simply reads ten times larger, and nothing about the quantity itself has changed."
        },
        {
          q: "The dimensional formula of pressure is:",
          options: ['[M L^-1 T^-1]', '[M L^2 T^-2]', '[M L^-1 T^-2]', '[M L T^-2]'],
          answer: 2,
          explain: "Pressure is force divided by area, so divide the force formula $[M\\,L\\,T^{-2}]$ by $[L^{2}]$ and collect the exponents to get $[M\\,L^{-1}\\,T^{-2}]$; this is the same census address that energy density occupies, since energy per unit volume collapses to identical powers."
        },
        {
          q: "Which pair of quantities shares one dimensional formula although the physics of the two is different?",
          options: ['torque and momentum', 'torque and work', 'impulse and force', 'angular momentum and power'],
          answer: 1,
          explain: "Torque is force times lever arm and work is force times displacement, so both multiply $[M\\,L\\,T^{-2}]$ by a length and both carry $[M\\,L^{2}\\,T^{-2}]$; the census files them at one address even though one is a turning effect and the other is an energy transfer."
        },
        {
          q: "Which of the following quantities is dimensionless?",
          options: ['momentum', 'angular velocity', 'density', 'strain'],
          answer: 3,
          explain: "Strain is a change of length divided by an original length, a ratio of like quantities in which every base dimension cancels to give $[M^{0}L^{0}T^{0}]$; momentum, angular velocity and density all retain dimensions, so only strain belongs to the dimensionless club here."
        },
        {
          q: "Written as $[M^{a}L^{b}T^{c}]$, the dimensional formula of power has the exponents:",
          options: ['(1, 2, -2)', '(1, 1, -2)', '(1, 2, -3)', '(2, 1, -3)'],
          answer: 2,
          explain: "Power is work divided by time, and work already carries $[M\\,L^{2}\\,T^{-2}]$; the extra division by time deepens the T exponent by one more step, so the exponent triple of power is $(1, 2, -3)$, while $(1, 2, -2)$ is the address of work itself."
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
              q: "Write the dimensional formulas of velocity and acceleration, showing the single step that connects the two.",
              solution: [
                "Split the definition first: velocity is a distance travelled divided by the time taken.",
                "Take $[\\text{distance}] = [L]$ and $[\\text{time}] = [T]$, so the census entry is $[v] = [L\\,T^{-1}]$.",
                "Now, acceleration is velocity divided by time, which lowers the T exponent by one further step.",
                "So, dividing $[L\\,T^{-1}]$ by $[T]$ gives $[a] = [L\\,T^{-2}]$.",
                "Check: both entries carry no mass, one length, and a negative power of time that deepens from one to two."
              ],
              answer: "$[v] = [L\\,T^{-1}]$ and $[a] = [L\\,T^{-2}]$"
            },
            {
              q: "List the seven base dimensions of the SI census with their symbols and their units.",
              solution: [
                "Take the mechanical trio first: mass with symbol $[M]$ and unit kilogram, length with $[L]$ and metre, and time with $[T]$ and second.",
                "Now, add the electrical and thermal pillars: electric current $[I]$ with the ampere, and temperature $[\\Theta]$ with the kelvin.",
                "Check the remaining pair: amount of substance $[N]$ with the mole, and luminous intensity $[J]$ with the candela.",
                "Split nothing further: the census recognises no other base dimension, and force and energy are deliberately not on the list.",
                "Hence, every derived formula in the syllabus is a product of powers of these seven alone."
              ],
              answer: "M kg, L m, T s, I A, Θ K, N mol, J cd"
            }
          ]
        },
        {
          level: 'L2',
          questions: [
            {
              q: "Show that relative density is dimensionless, and explain why its value is the same in every system of units.",
              solution: [
                "Split relative density into the density of the substance divided by the density of water.",
                "Take each density as $[M^{1}L^{-3}T^{0}]$, the same formula in the numerator and in the denominator.",
                "Check the cancellation: $\\frac{[M\\,L^{-3}]}{[M\\,L^{-3}]} = [M^{0}L^{0}T^{0}]$, a pure number.",
                "So, changing the unit system multiplies both densities by the same conversion factor, and the factors cancel in the ratio.",
                "Hence, relative density is a unit-free member of the dimensionless club, identical in every system ever devised."
              ],
              answer: "Dimensionless, $[M^{0}L^{0}T^{0}]$, the same number in all unit systems",
              figures: [
                {
                  caption: "The dimensionless-ratio map: relative density divides the density of a substance by the density of water, every dimension cancels, and the pure-number result joins strain, refractive index, plane angle, solid angle and restitution in the dimensionless club.",
                  svg: pf2ASvg(520, 190, 'Relative density as a ratio of like quantities', [
                    pf2ABox(14, 30, 150, 44, cA.panel, cA.amber),
                    pf2ATxt(89, 48, 'Density of substance', 11, cA.ink),
                    pf2ATxt(89, 66, '[M L-3]', 11, cA.tealInk),
                    pf2ABox(14, 96, 150, 44, cA.panel, cA.amber),
                    pf2ATxt(89, 114, 'Density of water', 11, cA.ink),
                    pf2ATxt(89, 132, '[M L-3]', 11, cA.tealInk),
                    pf2AArrow(166, 52, 204, 70, cA.mid, 2),
                    pf2AArrow(166, 118, 204, 84, cA.mid, 2),
                    pf2ABox(206, 54, 60, 46, cA.panel, cA.amber),
                    pf2ATxt(236, 86, '÷', 26, cA.tealInk),
                    pf2AArrow(268, 77, 300, 77, cA.mid, 2),
                    pf2ABox(302, 46, 202, 62, cA.panel2, cA.orange),
                    pf2ATxt(403, 68, 'Relative density', 13, cA.ink),
                    pf2ATxt(403, 86, 'a pure number', 11, cA.tealInk),
                    pf2ATxt(403, 100, 'no unit at all', 9, cA.mid),
                    pf2ATxt(260, 130, 'ratios of like quantities are dimensionless', 10, cA.tealInk),
                    pf2ABox(14, 140, 92, 30, cA.paper, cA.mid, 6),
                    pf2ATxt(60, 159, 'strain', 10, cA.ink),
                    pf2ABox(114, 140, 92, 30, cA.paper, cA.mid, 6),
                    pf2ATxt(160, 159, 'refractive index', 10, cA.ink),
                    pf2ABox(214, 140, 92, 30, cA.paper, cA.mid, 6),
                    pf2ATxt(260, 159, 'plane angle', 10, cA.ink),
                    pf2ABox(314, 140, 92, 30, cA.paper, cA.mid, 6),
                    pf2ATxt(360, 159, 'solid angle', 10, cA.ink),
                    pf2ABox(414, 140, 92, 30, cA.paper, cA.mid, 6),
                    pf2ATxt(460, 159, 'restitution', 10, cA.ink)
                  ])
                }
              ]
            },
            {
              q: "The unit of a certain quantity is reduced to one-quarter of its former size, the quantity itself being fixed. What happens to the numerical value, and why?",
              solution: [
                "Take the constancy law $n_{1}\\,u_{1} = n_{2}\\,u_{2}$ for a fixed physical quantity.",
                "Split the change: the new unit is one-quarter of the old one, so $u_{2} = \\frac{u_{1}}{4}$.",
                "So, the new value must satisfy $n_{2} = n_{1} \\times 4$, four times the old value.",
                "Check: the product $n\\,u$ is unchanged on both sides, exactly as the law demands.",
                "Hence, the measurement reads four times larger with the smaller unit in place."
              ],
              answer: "It becomes four times larger, because $n\\,u$ stays constant"
            }
          ]
        },
        {
          level: 'L3',
          questions: [
            {
              q: "Obtain the dimensional formulas of momentum and impulse, and state what their comparison shows.",
              solution: [
                "Split momentum as mass times velocity, $p = m\\,v$.",
                "Take $[m] = [M]$ and $[v] = [L\\,T^{-1}]$, so $[p] = [M^{1}L^{1}T^{-1}]$.",
                "Now, impulse is force times time, with $[F] = [M\\,L\\,T^{-2}]$ multiplied by $[T]$.",
                "So, $[\\text{impulse}] = [M^{1}L^{1}T^{-1}]$ as well, entry for entry.",
                "Check: the two addresses coincide, which is the dimensional shadow of the impulse-momentum theorem."
              ],
              answer: "Both are $[M^{1}L^{1}T^{-1}]$"
            },
            {
              q: "Find the dimensional formula of angular momentum, given that it is built from mass, velocity and a radius.",
              solution: [
                "Split angular momentum as mass times velocity times radius, $m\\,v\\,r$.",
                "Take $[m] = [M]$, $[v] = [L\\,T^{-1}]$ and $[r] = [L]$.",
                "So, multiplying collects one M, two powers of L and one negative power of T: $[M^{1}L^{2}T^{-1}]$.",
                "Check: this is exactly one L-step above momentum, the footprint of the extra radius.",
                "Hence, angular momentum lives at the address $(1, 2, -1)$ on the census."
              ],
              answer: "$[M^{1}L^{2}T^{-1}]$, the triple $(1, 2, -1)$"
            }
          ]
        },
        {
          level: 'L4',
          questions: [
            {
              q: "Show that torque and work share one dimensional formula, and explain carefully why this does not make torque an energy.",
              solution: [
                "Split torque as force times lever arm, $\\tau = F\\,r$.",
                "Take $[F] = [M\\,L\\,T^{-2}]$ and $[r] = [L]$, so $[\\tau] = [M^{1}L^{2}T^{-2}]$.",
                "Now, split work as force times displacement, $W = F\\,s$, with the same two factors.",
                "So, $[W] = [M^{1}L^{2}T^{-2}]$, character for character the same census entry.",
                "Check the meaning: a shared formula is a kinship of type only, so torque keeps its own unit, the newton-metre, and its own physics."
              ],
              answer: "Both $[M^{1}L^{2}T^{-2}]$, but torque is a turning effect, not an energy"
            },
            {
              q: "Using the exponent triple $(a, b, c)$, locate force, work and pressure on the census lattice, and name the quantity that shares the address of pressure.",
              solution: [
                "Take force, $[M^{1}L^{1}T^{-2}]$: its triple is $(1, 1, -2)$.",
                "Take work, $[M^{1}L^{2}T^{-2}]$: its triple is $(1, 2, -2)$, one step up in the L exponent.",
                "Now, pressure is force over area, $[M^{1}L^{-1}T^{-2}]$, so its triple is $(1, -1, -2)$.",
                "Check the lattice: energy density, energy per unit volume, lands on the very same address.",
                "Hence, pressure and energy density are census neighbours at $(1, -1, -2)$, different physics with one address."
              ],
              answer: "Force $(1, 1, -2)$, work $(1, 2, -2)$, pressure $(1, -1, -2)$ shared with energy density",
              figures: [
                {
                  caption: "The exponent-triple lattice: each plotted point is an address $(a, b)$ with the T exponent c attached, and pressure sits at $(1, -1, -2)$ together with energy density, while force and momentum share a column and differ only in c.",
                  svg: pf2ASvg(520, 200, 'Exponent triple lattice for pressure', [
                    pf2ALine(60, 25, 60, 180, cA.faint, 1, '2,3'),
                    pf2ALine(130, 25, 130, 180, cA.faint, 1, '2,3'),
                    pf2ALine(200, 25, 200, 180, cA.faint, 1, '2,3'),
                    pf2ALine(270, 25, 270, 180, cA.faint, 1, '2,3'),
                    pf2ALine(55, 31, 280, 31, cA.faint, 1, '2,3'),
                    pf2ALine(55, 55, 280, 55, cA.faint, 1, '2,3'),
                    pf2ALine(55, 79, 280, 79, cA.faint, 1, '2,3'),
                    pf2ALine(55, 103, 280, 103, cA.faint, 1, '2,3'),
                    pf2ALine(55, 127, 280, 127, cA.faint, 1, '2,3'),
                    pf2ALine(55, 151, 280, 151, cA.faint, 1, '2,3'),
                    pf2ALine(55, 175, 280, 175, cA.faint, 1, '2,3'),
                    pf2AArrow(45, 103, 283, 103, cA.ink, 2),
                    pf2AArrow(130, 182, 130, 25, cA.ink, 2),
                    pf2ATxt(280, 118, 'a (M)', 10, cA.ink, 'end'),
                    pf2ATxt(138, 30, 'b (L)', 10, cA.ink, 'start'),
                    pf2ATxt(60, 187, '-1', 9, cA.ink),
                    pf2ATxt(130, 187, '0', 9, cA.ink),
                    pf2ATxt(200, 187, '1', 9, cA.ink),
                    pf2ATxt(270, 187, '2', 9, cA.ink),
                    pf2ATxt(52, 34, '3', 9, cA.ink, 'end'),
                    pf2ATxt(52, 58, '2', 9, cA.ink, 'end'),
                    pf2ATxt(52, 82, '1', 9, cA.ink, 'end'),
                    pf2ATxt(52, 106, '0', 9, cA.ink, 'end'),
                    pf2ATxt(52, 130, '-1', 9, cA.ink, 'end'),
                    pf2ATxt(52, 154, '-2', 9, cA.ink, 'end'),
                    pf2ATxt(52, 178, '-3', 9, cA.ink, 'end'),
                    pf2ACircle(130, 55, 4, cA.tealInk),
                    pf2ATxt(130, 47, 'Area', 10, cA.ink),
                    pf2ACircle(200, 55, 4, cA.tealInk),
                    pf2ATxt(200, 47, 'Work', 10, cA.ink),
                    pf2ACircle(130, 79, 4, cA.tealInk),
                    pf2ATxt(130, 71, 'Velocity', 10, cA.ink),
                    pf2ACircle(200, 79, 5, cA.red),
                    pf2ATxt(209, 75, 'Force c=-2', 9, cA.red, 'start'),
                    pf2ATxt(209, 89, 'Momentum c=-1', 9, cA.red, 'start'),
                    pf2ACircle(200, 127, 4.5, cA.orange),
                    pf2ACircle(200, 127, 8, 'none', cA.amber, 2),
                    pf2ATxt(200, 145, 'Pressure', 10, cA.orange),
                    pf2ACircle(200, 175, 4, cA.tealInk),
                    pf2ATxt(212, 179, 'Density', 9, cA.ink, 'start'),
                    pf2ATxt(416, 30, '(a, b, c) triples', 11, cA.tealInk),
                    pf2ATxt(320, 46, 'Area (0, 2, 0)', 11, cA.ink, 'start'),
                    pf2ATxt(320, 66, 'Velocity (0, 1, -1)', 11, cA.ink, 'start'),
                    pf2ATxt(320, 86, 'Density (1, -3, 0)', 11, cA.ink, 'start'),
                    pf2ATxt(320, 106, 'Momentum (1, 1, -1)', 11, cA.ink, 'start'),
                    pf2ATxt(320, 126, 'Force (1, 1, -2)', 11, cA.ink, 'start'),
                    pf2ATxt(320, 146, 'Work (1, 2, -2)', 11, cA.ink, 'start'),
                    pf2ABox(314, 154, 150, 22, cA.panel2, cA.orange, 6),
                    pf2ATxt(320, 170, 'Pressure (1, -1, -2)', 11, cA.orange, 'start'),
                    pf2ATxt(416, 188, 'c is the T exponent', 9, cA.mid)
                  ])
                }
              ]
            }
          ]
        },
        {
          level: 'L5',
          questions: [
            {
              q: "Given that a plane angle is dimensionless, derive the dimensional formulas of angular velocity and angular acceleration.",
              solution: [
                "Split angular velocity as an angle divided by a time.",
                "Take the angle as a pure number, since it is arc over radius and $\\frac{[L]}{[L]}$ cancels.",
                "So, $[\\omega] = [T^{-1}]$, with no mass, no length and no radian anywhere in the entry.",
                "Now, angular acceleration divides angular velocity by time once more, giving $[\\alpha] = [T^{-2}]$.",
                "Check: both entries are built from T alone, the unmistakable mark of the pure-time family."
              ],
              answer: "$[\\omega] = [T^{-1}]$ and $[\\alpha] = [T^{-2}]$"
            },
            {
              q: "Arrive at the dimensional formula of power in two independent ways, from work over time and from force times velocity, and confirm that they agree.",
              solution: [
                "Split power as work divided by time, $P = \\frac{W}{t}$.",
                "Take $[W] = [M\\,L^{2}\\,T^{-2}]$ and divide by $[T]$, giving $[M^{1}L^{2}T^{-3}]$.",
                "Now, take the second route, force times velocity: $[M\\,L\\,T^{-2}] \\times [L\\,T^{-1}]$.",
                "So, multiplying collects $[M^{1}L^{2}T^{-3}]$, the same entry reached by a different road.",
                "Check: the two routes agree, which is precisely what the census guarantees for any correct pair of defining relations."
              ],
              answer: "$[M^{1}L^{2}T^{-3}]$ by both routes, the triple $(1, 2, -3)$"
            }
          ]
        },
        {
          level: 'L6',
          questions: [
            {
              q: "Frequency counts cycles per second. Assign its dimensional formula, and explain which other quantity in this lesson shares its address.",
              solution: [
                "Split frequency as a number of cycles divided by a time; a cycle is a pure count, not a dimensioned thing.",
                "Take the count as dimensionless, so the census entry is $[f] = [T^{-1}]$.",
                "Check the address: angular velocity $\\omega$, angle over time, sits at $[T^{-1}]$ as well.",
                "So, frequency and angular velocity are type-relatives, both members of the pure-time family.",
                "Hence, they share an address while keeping different meanings, one counting cycles and one sweeping radians."
              ],
              answer: "$[f] = [T^{-1}]$, the same address as angular velocity"
            },
            {
              q: "The coefficient of restitution is defined as the ratio of the relative velocity of separation to the relative velocity of approach. Prove that it is dimensionless, and say what its value is free from.",
              solution: [
                "Split the coefficient as separation velocity over approach velocity, a speed divided by a speed.",
                "Take both velocities with the identical census entry $[L\\,T^{-1}]$.",
                "Check the cancellation: $\\frac{[L\\,T^{-1}]}{[L\\,T^{-1}]} = [M^{0}L^{0}T^{0}]$.",
                "So, the coefficient is a pure number and is quoted without any unit at all.",
                "Hence, its value is free from every choice of unit system, the defining privilege of the dimensionless club."
              ],
              answer: "Dimensionless, $[M^{0}L^{0}T^{0}]$, quoted without units"
            }
          ]
        }
      ]
    }
  ]
}
