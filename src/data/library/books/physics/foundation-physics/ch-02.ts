import type { Chapter, Lesson } from '../../../types'

/**
 * Foundation Physics — chapter 2 "Dimensions and Errors" (CLOSED COMPLETE
 * by PHYSICS RUN 4, 2026-12-03 — the physics lane's whole-chapter swarm, one
 * lesson per seat, all six seats agent-written in a single fire; seats
 * 201/202/204 landed on the smaller-spec fast-tier retry after the gateway's
 * context-deadline wall, per the v9.1 staged-seats law).
 *
 * The six seats: 2.1 'The Dimensional Census' (pf201 — 9/9 + 56/56, 6,061
 * words, the seven base dimensions + the derived family tree); 2.2
 * 'Homogeneity and Conversions' (pf202 — 9/9 + 56/56, 6,058 words, the
 * master conversion machine: 1 N = 10^5 dyne, 1 J = 10^7 erg, G 6.67e-8
 * CGS -> 6.67e-11 SI); 2.3 'Significant Figures' (pf203 — 10/10 + 56/56,
 * 6,077 words, the two arithmetic gates: 0.0855 / 10.00); 2.4 'Absolute
 * and Relative Error' (pf204 — 14/14 + 56/56, 6,017 words, the scatter
 * band 1.33 +- 0.02 + the propagation map); 2.5 'Checking of Connections'
 * (pf205 — 8/8 + 56/56, 6,610 words, the gate audits + the pendulum
 * derivation T = K sqrt(l/g)); 2.6 'Methods to Find Dimensions of Physical
 * Constant or Coefficients' (pf206 — 12/12 + 56/56, 6,468 words, the
 * constant machine + the gallery G/h/R/kB/eta/sigma) — 37,291 chapter words.
 *
 * THE PIN REGISTER: docs/research/pf-ch02-wip (pin_check_pf2.py 84/84
 * GREEN before any prose; the six seat harnesses v-pf201..206 all ENGINE +
 * PINS green — 62 engine + 336 pins total). Engine law held: verify-first,
 * every engine green before assembly. The assembler keeps each seat's
 * prefixed helpers (cA/pf2ASvg..cF/pf2FSvg — no shared consts); the shipped
 * lesson objects are byte-pass-through from the parts. Ch.2's plannedLessons
 * block folds at this close: all six spine titles are real lessons (the
 * pointer's banked honest six-title spine; zero Drive-TOC leak lines).
 *
 * REFERENCE-SCAN-FIRST (v9.2 amendment 9): the chapter was authored against
 * the Cengage P1 'Dimensions and Measurement' module (Drive p1-01, VLM
 * extract at docs/research/pf-ch02-wip/p1-ch1-ref.txt), NCERT KEPH101
 * 'Units and Measurement', HRW Fundamentals of Physics ch.1, BYJU'S
 * dimensional analysis and Chemistry LibreTexts significant figures —
 * logged in SOURCE_LOG.md (physics-pf-ground-ch02).
 */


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


/* ================================================================== */
/* lesson 2.1 — from docs/research/pf-ch02-wip/part-pf202.ts */
/* ================================================================== */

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


/* ================================================================== */
/* lesson 2.2 — from docs/research/pf-ch02-wip/part-pf203.ts */
/* ================================================================== */

const cC = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fC = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const pf2CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pf2CTxt = (x: number, y: number, s: string, size = 13, color = cC.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${fC}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pf2CLine = (x1: number, y1: number, x2: number, y2: number, color = cC.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pf2CBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pf2CCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pf2CArrow = (x1: number, y1: number, x2: number, y2: number, color = cC.ink, w = 2.5): string =>
  pf2CLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

export const lessonPf203: Lesson = {
  id: 'pf-significant-figures',
  number: '2.3',
  title: 'Significant Figures',
  concepts: ['significant figures', 'rounding off', 'arithmetic with significant figures', 'least count', 'exact numbers', 'order of magnitude'],
  objectives: [
    'Count the significant figures of any measured value, giving captive, leading and trailing zeros their proper treatment',
    'Round a computed result honestly, using the round-half-up convention and guard digits through intermediate work',
    'Apply the two arithmetic gates: fewest significant figures for multiplication and division, fewest decimal places for addition and subtraction',
    'Recognise exact numbers and least count, and state the order of magnitude of a value using the square-root-of-ten midpoint',
  ],
  sources: ['ncert-keph101-units', 'libretexts-sig-figs'],
  blocks: [
    // ---------------- What Makes a Digit Significant ----------------
    { kind: 'heading', text: 'What Makes a Digit Significant' },
    { kind: 'para', text: 'Write down a measurement and you write down two different kinds of digit at once. Suppose an instrument hands you the reading $0.02015\\ \\text{m}$. Six digits and a decimal point appear on the page, yet they are not equal citizens. The 2 reports that the world truly committed to a value: the scale went past two hundredths of a metre and did not reach three. The 0 trapped between the 2 and the 1 reports that the scale passed squarely across a division mark — something genuinely happened there. The final 5 reports the observer\u2019s best judgement of a fraction between divisions, the estimated digit with which every careful measurement ends. And the two zeros in front report nothing about the object at all: they exist only to push the informative digits into the thousandths column, exactly as scaffolding exists to hold a slab while the concrete sets. A significant figure is a digit of the first kind only — a digit that carries real information about the size of the measured quantity. Learning to count those digits, and to refuse to count the scaffolding, is the first skill of this lesson, and every calculation in the rest of this book stands on it.' },
    { kind: 'para', text: 'The distinction exists because instruments have limits. Every scale has a finest division — its least count — and no reading can honestly carry information finer than that division. A stopwatch read to the tenth of a second can deliver $50.0\\ \\text{s}$; it cannot certify the hundredths digit, because nothing on its face speaks in hundredths. A metre rule divided into millimetres can certify a length to about a millimetre, and no further, however sharp your eyes. The least count is thus visible in the digit count itself: readings from a millimetre rule end at the millimetre digit, readings from a tenth-of-a-second stopwatch end at the tenth-of-a-second digit, and a claimed digit beyond that ending is borrowed, not owned. The number of significant figures you may write is therefore fixed by what the instrument actually resolved: writing more is a claim without collateral, and writing fewer throws away information that was honestly paid for. By convention, the last significant digit of a careful reading is the estimated one, interpolated between divisions, which is why an honest reading ends exactly where estimation ends. This is why the count of significant figures is best read as the reading\u2019s information content. When two laboratories report the same quantity to different numbers of significant figures, they are not disagreeing about arithmetic; they are quietly reporting different instruments, or different care, and the count is the confession.' },
    { kind: 'para', text: 'Walk through $0.02015\\ \\text{m}$ digit by digit, because this one number contains every rule of the lesson. The zero before the decimal point and the zero just after it are leading zeros: placeholders that locate the decimal point and never count. The 2 counts, because it is nonzero. The next zero counts as well — it sits captive between the 2 and the 1, pinned on both sides, so the scale genuinely crossed a division there. The 1 counts. The trailing 5 counts too, as the observer\u2019s estimated final digit, and it does double duty: whenever the reading must be shortened, that 5 is the decider. The reading therefore carries 4 significant figures in all. Rounded to 3 significant figures, the decision falls to the trailing 5 — it lifts the kept 1 up to a 2, and the reading becomes $0.0202\\ \\text{m}$. The figure below dissects exactly this anatomy, with every digit coloured by the job it performs and a legend to keep the colours honest.' },
    { kind: 'figure', caption: 'Anatomy of the measurement 0.02015 m: leading zeros struck through as placeholders, the significant 2, 0 and 1 boxed, and the trailing 5 acting as the rounding decider.', svg: pf2CSvg(640, 300, 'Anatomy of the measurement 0.02015 m with digits colour-coded by role', [
      pf2CTxt(320, 28, 'Anatomy of a Measurement', 17, cC.tealInk, 'middle', '700'),
      pf2CTxt(320, 50, 'each digit of 0.02015 m, colour-coded by its job', 12, cC.ink),
      pf2CTxt(210, 78, 'leading zeros', 11.5, cC.red),
      pf2CTxt(210, 94, 'never count', 10.5, cC.red),
      pf2CTxt(340, 78, 'significant digits', 11.5, cC.tealInk),
      pf2CTxt(340, 94, 'carry the information', 10.5, cC.tealInk),
      pf2CTxt(500, 78, 'decider', 11.5, cC.amber),
      pf2CTxt(500, 94, 'sets the rounding', 10.5, cC.amber),
      pf2CArrow(175, 100, 175, 118, cC.red, 2),
      pf2CArrow(245, 100, 245, 118, cC.red, 2),
      pf2CArrow(340, 100, 340, 118, cC.tealInk, 2),
      pf2CArrow(492, 100, 438, 118, cC.amber, 2),
      pf2CBox(274, 122, 42, 58, cC.panel, cC.tealInk, 6),
      pf2CBox(319, 122, 42, 58, cC.panel, cC.tealInk, 6),
      pf2CBox(364, 122, 42, 58, cC.panel, cC.tealInk, 6),
      pf2CBox(409, 122, 42, 58, cC.panel2, cC.amber, 6),
      pf2CTxt(175, 168, '0', 46, cC.red, 'middle', '700'),
      pf2CTxt(210, 168, '.', 46, cC.ink, 'middle', '700'),
      pf2CTxt(245, 168, '0', 46, cC.red, 'middle', '700'),
      pf2CTxt(295, 168, '2', 46, cC.tealInk, 'middle', '700'),
      pf2CTxt(340, 168, '0', 46, cC.tealInk, 'middle', '700'),
      pf2CTxt(385, 168, '1', 46, cC.tealInk, 'middle', '700'),
      pf2CTxt(430, 168, '5', 46, cC.amber, 'middle', '700'),
      pf2CTxt(474, 168, 'm', 20, cC.ink),
      pf2CLine(160, 152, 190, 152, cC.red, 3),
      pf2CLine(230, 152, 260, 152, cC.red, 3),
      pf2CLine(272, 200, 408, 200, cC.tealInk, 2),
      pf2CLine(272, 200, 272, 207, cC.tealInk, 2),
      pf2CLine(408, 200, 408, 207, cC.tealInk, 2),
      pf2CTxt(340, 228, 'kept to 3 sf: 0.0201', 11.5, cC.tealInk),
      pf2CArrow(430, 186, 430, 238, cC.amber, 2),
      pf2CTxt(430, 250, 'the 5 lifts the kept 1 to a 2: 0.0202', 11.5, cC.amber),
      pf2CCircle(38, 274, 8, cC.paper, cC.red, 2),
      pf2CLine(30, 274, 46, 274, cC.red, 2),
      pf2CTxt(54, 278, 'placeholder (never counts)', 10.5, cC.ink, 'start'),
      pf2CCircle(240, 274, 8, cC.panel, cC.tealInk, 2),
      pf2CTxt(256, 278, 'significant (information)', 10.5, cC.ink, 'start'),
      pf2CCircle(428, 274, 8, cC.panel2, cC.amber, 2),
      pf2CTxt(444, 278, 'decider (sets rounding)', 10.5, cC.ink, 'start'),
    ]) },
    { kind: 'callout', tone: 'definition', title: 'Significant figures, defined', text: 'The significant figures of a measured value are the digits that carry real measurement information: every nonzero digit, every captive zero between nonzero digits, and every trailing zero written after a decimal point. Leading zeros never qualify — they only position the decimal point. The count of significant figures states how much information the reading honestly contains, and no later arithmetic can increase that count; it can only preserve it or destroy it. These counting rules are conventions, shared by every laboratory and every examination board, and that sharedness is precisely what makes the count a currency of trust between strangers.' },

    // ---------------- The Four Counting Rules ----------------
    { kind: 'heading', text: 'The Four Counting Rules' },
    { kind: 'para', text: 'The counting rules compress into four sentences, and the first two are the friendly ones. Rule one: every nonzero digit is significant, always, in any position — a 7 in the last column is as good as a 7 in the first. Rule two: a captive zero, a zero trapped between nonzero digits, is significant, because being pinned on both sides leaves it no freedom. The classic case is $1.005$: the two zeros sit between the 1 and the 5, so all four digits count, and the value carries 4 significant figures. A captive zero is a measurement, not a filler — the scale had to land on that zero, and the digit records that it did. You will meet $1.005$ again in this lesson\u2019s multiplication chain, where it works as a 4-significant-figure factor, and the count you fix now is the count the arithmetic will obey later. Notice the contrast with rule three: the same zero that never counts at the front of a number counts fully in the middle of it — position, not identity, is what decides. Students who drop captive zeros are not rounding; they are deleting recorded observations, and no gate of this lesson will restore what they have deleted.' },
    { kind: 'para', text: 'Rule three: leading zeros are never significant. In $0.0201$, the zero before the decimal point and the zero just after it exist purely to say how small the number is — they are place value doing its job, not measurement doing its job. Counting starts at the first nonzero digit, so $0.0201$ carries 3 significant figures: the 2, the captive 0 and the 1. The test is always the same: strike out a leading zero and the number\u2019s size is unchanged — $0.0201$ and $2.01 \\times 10^{-2}$ are the same quantity — which is the signature of a placeholder. Rule four: trailing zeros written after a decimal point are significant. A record of $2.500$ claims 4 significant figures, because nobody writes those last two zeros unless an instrument backed them; a balance that resolved only hundredths would report 2.50 and stop. The decimal point is the flag that says the trailing zeros were earned, and its absence changes everything, as the next paragraph confesses.' },
    { kind: 'para', text: 'The one dangerous case is the trailing zero with no decimal point at all. A length recorded as 2500 could carry two, three or four significant figures, and the digits alone cannot tell you which — the zeros might be information or they might be padding, and the page keeps its secret. The cure is scientific notation, which never lies about its own precision: $2.5 \\times 10^{3}$ says two significant figures, $2.500 \\times 10^{3}$ says four, and any reader can count the claim at a glance. This is one of the quiet services of the notation you met in chapter 1 — beyond compressing numbers, it makes their honesty legible. The practical habit for every case is the same: start counting at the first nonzero digit, stop at the last digit the measurement supports, and treat everything before that first nonzero as scaffolding. Say the count out loud once when you meet a new number; the two arithmetic gates ahead will ask you for it, and the five terms below fix the vocabulary they will use.' },
    { kind: 'terms', items: [
      { term: 'Significant figures', def: 'The digits of a measured value that carry real measurement information: every nonzero digit, every captive zero, and every trailing zero after a decimal point; leading zeros never qualify, and no arithmetic can raise the count.' },
      { term: 'Captive zero', def: 'A zero trapped between nonzero digits, as in $1.005$; always significant, because the scale had to land on it.' },
      { term: 'Leading zero', def: 'A zero that only positions the decimal point, as in $0.0201$; never significant — counting starts at the first nonzero digit.' },
      { term: 'Exact number', def: 'A number with no uncertainty: a counted total such as 25 oscillations, or a defined conversion such as 1 in = 2.54 cm. It carries unlimited significant figures and never limits a calculation.' },
      { term: 'Least count', def: 'The smallest division an instrument can show; the finest information a reading can honestly carry, and therefore the hard bound on its significant figures.' },
    ] },

    // ---------------- Rounding Off Honestly ----------------
    { kind: 'heading', text: 'Rounding Off Honestly' },
    { kind: 'para', text: 'Rounding has one rule and it is entirely local: the digit immediately to the right of the last digit you keep decides everything. If the decider is 5 or above, the last kept digit rises by one; if it is below 5, the kept digit stands and the tail is dropped. The exact tie — a decider that is precisely 5 with nothing behind it — is broken upward in this book, the convention called rounding half up. A fixed convention matters more than it seems: a tie must be broken the same way every time, or two equally careful workers would report different answers from identical data, and the difference would be pure convention masquerading as measurement. Notice, finally, what the rule never consults: the size of the number, the unit it wears, or how tidy the answer would look. Only the decider speaks, and it says one word — up, or stay. Two quick rehearsals fix the rule: in $4.25517$ the fourth figure is kept and the 1 behind it lets the last 5 stand, while the trailing 5 of $0.02015$ lifts the kept 1 to a 2 — a decider of 1 stays, a decider of 5 climbs. Rounding is not a confession of failure; it is the final act of honesty in a computation, the moment the answer agrees to claim no more than its inputs can back.' },
    { kind: 'para', text: 'The second half of honest rounding concerns when to round, and the answer is: once, at the very end. Intermediate results should carry at least one guard digit — an extra digit beyond what the final answer will keep — so that the small shavings of early rounding cannot accumulate into a wrong last digit. Every premature rounding is a tiny error loaned to the next step, and a chain of calculations compounds those loans the way a bank compounds interest. In the multiplication example below, the intermediate product $4.25517$ rides whole through the second step even though the final answer will keep only three figures; that discipline costs nothing and buys insurance. Guard digits also keep your work auditable: anyone re-checking the chain sees the same raw numbers you saw, not numbers already bent by your rounding. Round the guards away only when the final result is on the table, and round exactly once.' },
    { kind: 'example', title: 'Rounding 0.0855289 to three significant figures', steps: [
      'Take $0.0855289$ and count from the first nonzero digit: the significant digits run 8, 5, 5 — so three figures keep $0.0855$, and the 289 behind them waits to be judged.',
      'Check the decider: the digit just past the cut is 2, which is below 5.',
      'So, the last kept 5 stands, no carry crosses the cut, and the tail drops away.',
      'Hence $0.0855289$ rounded to 3 significant figures is $0.0855$ — the same cut the multiplication example below will need.',
    ], answer: '$0.0855$' },

    // ---------------- Multiplication and Division ----------------
    { kind: 'heading', text: 'Multiplication and Division' },
    { kind: 'para', text: 'Multiplication and division pass through the first arithmetic gate: the result keeps the number of significant figures of the factor that has the fewest. The reason is that a chain is never stronger than its weakest link. When a 4-significant-figure length multiplies a 3-significant-figure width, the product cannot know more than 3 significant figures, because the cruder factor\u2019s unknown next digit — the place where its information ran out — infects every digit of the product beyond the third. Division obeys the same gate from the other side: divide a 4-significant-figure distance by a 3-significant-figure time and the speed keeps 3. Certainty in a chain behaves like water in a pipe: the narrowest section sets the flow, no matter how wide the rest. This gate answers the question students ask most often here — why did the calculator\u2019s eight digits collapse to three? The calculator is not wrong; it is reporting exact arithmetic on numbers whose information ran out three digits earlier. What the gate takes away, no later step can restore, and what it leaves, no later step needs to justify. Notice, too, what the gate does not do: it never rounds for you — it tells you where to round, and the rounding rules of the previous section finish the job.' },
    { kind: 'para', text: 'The working discipline follows directly. Count the significant figures of every factor before you multiply: if you count afterwards, you will be tempted to round the raw product to whatever looks reasonable, and reasonable is not a rule. Carry guard digits through the intermediate products, apply the gate exactly once at the end, and attach the unit to the survivor. The worked example below runs the full chain for a thin metal sheet measured at $4.234\\ \\text{m}$ by $1.005\\ \\text{m}$ by $0.0201\\ \\text{m}$, and the flowchart that follows it sets the lesson\u2019s two gates side by side — the multiplication gate you have just met, and the addition gate waiting in the next section. Keep that flowchart in mind for every computation in the rest of this chapter: deciding which gate you are standing at is half the battle, and looking at the operation symbols is the whole of the decision.' },
    { kind: 'example', title: 'The volume of a thin metal sheet', steps: [
      'Split the factors and count first: $4.234$ carries 4 significant figures, $1.005$ carries 4, and $0.0201$ carries only 3.',
      'Take the first pair with a guard digit riding along: $4.234 \\times 1.005 = 4.25517$, kept unrounded.',
      'Now, carry it whole into the last step: $4.25517 \\times 0.0201 = 0.0855289$.',
      'Check the gate: multiplication keeps the fewest significant figures of its factors, so the 3 of $0.0201$ decides.',
      'Hence the volume is $0.0855\\ \\text{m}^{3}$ — rounded once, at the end, to 3 significant figures.',
    ], answer: '$V = 0.0855\\ \\text{m}^{3}$ (3 significant figures)' },
    { kind: 'figure', caption: 'The two arithmetic gates: multiplication and division keep the fewest significant figures of the factors (worked to 0.0855), while addition and subtraction keep the fewest decimal places of the terms (worked to 10.00).', svg: pf2CSvg(640, 340, 'Flowchart of the two arithmetic gates with worked examples 0.0855 and 10.00', [
      pf2CTxt(320, 26, 'The Two Arithmetic Gates', 16, cC.tealInk, 'middle', '700'),
      pf2CTxt(320, 46, 'which rule governs your result?', 12, cC.ink),
      pf2CBox(190, 60, 260, 38, cC.panel, cC.tealInk, 8),
      pf2CTxt(320, 84, 'measured numbers combined', 12, cC.ink),
      pf2CArrow(268, 98, 175, 126, cC.tealInk, 2),
      pf2CArrow(372, 98, 465, 126, cC.amber, 2),
      pf2CBox(45, 130, 240, 72, cC.panel, cC.tealInk, 8),
      pf2CTxt(165, 154, 'MULTIPLY or DIVIDE', 12.5, cC.tealInk, 'middle', '700'),
      pf2CTxt(165, 174, 'fewest significant figures wins', 11, cC.ink),
      pf2CTxt(165, 192, 'the weakest factor decides', 10.5, cC.ink),
      pf2CBox(355, 130, 240, 72, cC.panel2, cC.amber, 8),
      pf2CTxt(475, 154, 'ADD or SUBTRACT', 12.5, cC.amber, 'middle', '700'),
      pf2CTxt(475, 174, 'fewest decimal places wins', 11, cC.ink),
      pf2CTxt(475, 192, 'the crudest column decides', 10.5, cC.ink),
      pf2CArrow(165, 202, 165, 220, cC.tealInk, 2),
      pf2CArrow(475, 202, 475, 220, cC.amber, 2),
      pf2CBox(45, 224, 240, 70, cC.paper, cC.tealInk, 8),
      pf2CTxt(165, 246, '4.234 × 1.005 × 0.0201 = 0.0855289', 10.5, cC.ink),
      pf2CTxt(165, 263, 'factors carry 4, 4 and 3 sf', 10.5, cC.ink),
      pf2CTxt(165, 282, 'kept to 3 sf: 0.0855', 11.5, cC.tealInk, 'middle', '700'),
      pf2CBox(355, 224, 240, 70, cC.paper, cC.amber, 8),
      pf2CTxt(475, 246, '9.99 + 0.0099 = 9.9999', 10.5, cC.ink),
      pf2CTxt(475, 263, 'terms carry 2 dp and 4 dp', 10.5, cC.ink),
      pf2CTxt(475, 282, 'kept to 2 dp: 10.00', 11.5, cC.amber, 'middle', '700'),
      pf2CTxt(320, 322, 'exact counts and defined conversions pass through either gate untouched', 10.5, cC.ink),
    ]) },

    // ---------------- Addition and Subtraction ----------------
    { kind: 'heading', text: 'Addition and Subtraction' },
    { kind: 'para', text: 'Addition and subtraction pass through a different gate, and the switch of criterion confuses everyone the first time: sums and differences keep the fewest decimal places of their terms, not the fewest significant figures. The reason is mechanical. Addition stacks numbers in columns — ones over ones, tenths over tenths — and a column can only be as secure as the cruder of the two terms that feed it. Add the measured values $953$ and $0.324$: the first is secure only to the ones place, the second reaches to thousandths, and the sum is therefore secure only to the ones place. The raw arithmetic gives $953.324$, but the honest sum is $953$ — the thousandths information dies in the union, because one parent could not match it. Where multiplication asks how many digits you may keep, addition asks how far right the trustworthy columns reach. The gates sound alike and measure different things, which is exactly why the flowchart keeps them apart.' },
    { kind: 'para', text: 'The column picture makes the rule visible, and it is worth drawing once by hand. Set $9.99 + 0.0099$ with the decimal points aligned: the hundredths column is the last column both terms secure, so the cut falls there. The raw sum is $9.9999$, and rounding at the cut sends a carry rippling left — the hundredths 9 rises, overflows into the ones column, and the result lands on $10.00$. Notice something remarkable on the way: the terms carried 3 and 2 significant figures, yet the sum carries 4. Addition can create significant figures through carrying, because carrying slides value leftward into columns that were already secure. What addition never creates is decimal places beyond the cut. That is why $10.00$ is a four-significant-figure statement of a two-decimal-place fact — both counts are true at once, and each answers its own question. The two gates of the flowchart therefore measure different things — one counts digits, the other counts columns — and knowing which gate you face is the entire skill.' },
    { kind: 'para', text: 'Subtraction is the gate\u2019s dangerous twin, because it runs the column machinery backwards. When two measured numbers are close, their agreeing leading digits cancel, and the difference is left with almost no significant figures — the subtraction has destroyed certainty that both readings honestly carried. The second example below subtracts $307.0$ from $307.52$: five and four significant figures go in, the leading 307 of each cancels against the other, and what survives is the tail alone. Two clean numbers produced an answer with two significant figures. Whenever a difference is small compared with the numbers that produced it, expect this damage; whenever you can, measure the small quantity directly instead of constructing it by subtraction, because a direct measurement keeps the certainty that subtraction burns.' },
    { kind: 'example', title: 'Adding two lengths of different precision', steps: [
      'Split the rule: addition keeps the fewest decimal places of its terms.',
      'Take the terms: $9.99\\ \\text{m}$ is secure to 2 decimal places, while $0.0099\\ \\text{m}$ reaches 4.',
      'Now, add with the points aligned: $9.99 + 0.0099 = 9.9999$, and cut at the hundredths column.',
      'Hence the honest sum is $10.00\\ \\text{m}$ — the waiting 9 carries the sum up, and the two decimal places survive the carry.',
    ], answer: '$10.00\\ \\text{m}$ (2 decimal places)' },
    { kind: 'example', title: 'Subtracting two close readings', steps: [
      'Take the readings: $307.52$ carries 5 significant figures and $307.0$ carries 4.',
      'Now, subtract: $307.52 - 307.0 = 0.52$.',
      'Check the damage: the leading 307 of each number cancels against the other, and only the tail survives.',
      'Hence the difference keeps just 2 significant figures — three figures of certainty went in and never came out.',
    ], answer: '$0.52$ (2 significant figures survive the cancellation)' },
    { kind: 'callout', tone: 'warn', title: 'Subtraction destroys certainty', text: 'Never trust the many digits of a small difference between two large measured numbers. In this lesson\u2019s example, $307.52$ minus $307.0$ left only $0.52$: the cancellation of the shared 307 erased most of the information both readings carried. The professional defences are to measure the small quantity directly, to make one of the two inputs exact, or to carry more digits in the parents than you need in the difference. Lesson 2.4 turns this warning into a formula when error propagation arrives.' },

    // ---------------- Exact Numbers Break the Rules ----------------
    { kind: 'heading', text: 'Exact Numbers Break the Rules' },
    { kind: 'para', text: 'Every rule of this lesson has an escape hatch, and it is the most useful one in the toolbox: exact numbers pass through both gates untouched. An exact number carries no uncertainty, and therefore carries unlimited significant figures. Counting is the purest source: 25 complete oscillations of a pendulum means twenty-five — not twenty-four and a bit — because oscillations are discrete events and the count cannot land between them. Definitions are the second source: the conversion 1 in = 2.54 cm is fixed by decree, so its 2.54 is infinitely precise, in whichever direction you use it. Divide a measured $50.0\\ \\text{s}$ by an exact count of 25 oscillations and the period is $2.00\\ \\text{s}$: the count diluted nothing, and the answer inherits the three significant figures of the time reading alone. The stopwatch\u2019s tenth-of-a-second least count, met in the first section, is the quiet sponsor of every one of those three figures. In the language of the gates, an exact number is not a narrow section of the pipe — it is not a section of the pipe at all.' },
    { kind: 'para', text: 'Telling exact from measured is a habit of attention rather than mathematics. Counted totals of discrete things are exact — 25 oscillations, the 60 seconds in a minute, the 100 centimetres in a metre. Defined equivalences are exact — the 2.54 of the inch conversion, and every pure number inside a formula, such as the one-half in kinetic energy. Everything an instrument hands you is measured, however confident it looks: a stopwatch reading, a balance reading, a thermometer reading. The examination-facing consequence deserves emphasis: when a numerical-value question divides a measurement by a count, the count is not the weak link, and the answer\u2019s precision is set by the measurement alone. Misreading an exact count as a measured 2-significant-figure number, then rounding a good answer down to match it, is among the most common precision errors in timed papers — and among the cheapest to avoid.' },

    // ---------------- Order of Magnitude Again ----------------
    { kind: 'heading', text: 'Order of Magnitude Again' },
    { kind: 'para', text: 'Chapter 1 placed every quantity on a ladder and counted decades; this lesson now sharpens what counting a decade means. The order of magnitude of a value is the nearest power of ten — but nearest in what sense? A decade runs from $10^{n}$ to $10^{n+1}$, and its halfway point feels like it should be the mantissa 5, halfway along in ordinary arithmetic. That instinct is wrong, because decades are multiplicative: moving up a ladder means multiplying, and distance on a multiplicative scale is measured by ratio, not by subtraction. A value is genuinely halfway between $10^{n}$ and $10^{n+1}$ when its ratio to the two ends is the same, and that condition singles out the geometric mean of 1 and 10 — which is $\\sqrt{10} \\approx 3.1623$. The logarithm confirms it from the other side: the logarithm of $\\sqrt{10}$ is exactly one half, and being halfway up a decade is precisely having a logarithm one half above the bottom.' },
    { kind: 'para', text: 'The midpoint rule follows at once. Write a value as $a \\times 10^{n}$; if the mantissa $a$ lies below $3.1623$, the value sits in the lower half of its decade and its order of magnitude is $10^{n}$; if $a$ reaches or passes $3.1623$, the value sits in the upper half and its order of magnitude is $10^{n+1}$. The timescale $4.35 \\times 10^{17}\\ \\text{s}$ is the worked instance: its mantissa 4.35 exceeds the 3.1623 midpoint, so it sits in the upper half of its decade, and its order of magnitude is $10^{18}\\ \\text{s}$. The flip is worth feeling in your hands: a mantissa of 3 stays on its own rung, while a mantissa of 4 climbs to the next. Both sit nearer to 3.1623 than either does to 5, which is why intuition trained on ordinary arithmetic keeps guessing wrong. Order-of-magnitude rounding is simply significant-figure discipline taken to its limit — one digit of information, honestly spent — and the ladders of chapter 1 were quietly using this rule every time they assigned a rung.' },
    { kind: 'callout', tone: 'insight', title: 'One rule, two resolutions', text: 'Significant figures and order of magnitude are the same discipline at different magnifications. Both ask how much you honestly know; both round through a fixed convention — round half up in this lesson, the $\\sqrt{10} \\approx 3.1623$ midpoint on the ladder; and both refuse to let arithmetic manufacture certainty. The ladders of chapter 1 told you which decade you stand in. This lesson tells you how many digits of the address within it you may write.' },

    // ---------------- The Certainty Budget ----------------
    { kind: 'heading', text: 'The Certainty Budget' },
    { kind: 'para', text: 'Think of every measurement as a deposit into a certainty budget, and of the two gates as the spending rules. Multiplication and division spend relative certainty, so the factor with the fewest significant figures sets the ceiling. Addition and subtraction spend aligned certainty, so the term with the crudest decimal column sets the cut. Subtraction burns the budget outright whenever close numbers cancel. Exact numbers are free — they deposit unlimited certainty and withdraw nothing. When a chain mixes operations, the gates apply in the order the operations occur, each stage\u2019s output becoming a new measurement with its own honest count. The lesson\u2019s deepest statement is that no arrangement of arithmetic can raise the total: a chain\u2019s certainty is capped by its weakest measured input, and every digit written beyond that cap is a claim without collateral. The rules are not bureaucracy; they are bookkeeping for honesty. The budget also explains why careful experimenters match their instruments to each other: there is no profit in measuring one edge of a sheet to four figures and another to one, because the one-figure edge spends the entire budget alone.' },
    { kind: 'para', text: 'This budget is also the bridge to the next lesson. Significant figures are the informal version of a formal idea: when a result must carry an explicit uncertainty — a plus-or-minus range — the error rules of lesson 2.4 take over and justify everything this lesson asserted. The fewest-significant-figures gate will reappear as the rule that relative errors add in a product; the fewest-decimal-places gate will reappear as the rule that absolute errors add in a sum; the subtraction warning will reappear as the catastrophic growth of relative error in a small difference. Meanwhile the working habits survive unchanged: count before you compute, carry guard digits, pass the right gate, round exactly once, and never let the unit leave the number. Master those five moves here, and lesson 2.4 will feel like the same subject wearing formal clothes.' },
    { kind: 'callout', tone: 'exam', title: 'How examinations spend this lesson', text: 'Sig-fig arithmetic is a bank of numerical-value questions: JEE Main asks for answers typed to a stated precision, and the marking scheme has no patience for over-claimed digits. Before computing, count the significant figures of every measured input and mark the exact numbers — counts and defined conversions — that limit nothing. Choose the gate before touching the calculator. Then watch the two classic traps: the small difference of large measured numbers, and the needless rounding that follows dividing by an exact count. Keep the $\\sqrt{10} \\approx 3.1623$ midpoint within reach as well — estimation questions live one digit below this lesson and one rung up chapter 1\u2019s ladder.' },

    // ---------------- Quiz ----------------
    { kind: 'quiz', items: [
      {
        q: 'How many significant figures does the measured value $1.005$ carry?',
        options: [
          '3 — the zeros are only placeholders',
          '4 — both captive zeros between the nonzero digits count',
          '2 — zeros in a decimal never count',
          '5 — every digit written in a decimal is significant',
        ],
        answer: 1,
        explain: 'In $1.005$ the two zeros are captive — locked between the nonzero 1 and 5 — so all four digits carry measurement information: 4 significant figures. Only leading zeros are placeholders, which is why $0.0201$ counts just 3, starting at its first nonzero digit. Captive zeros are not decoration; they are measurements the scale genuinely made, and deleting one deletes an observation. The rule is positional, never personal: the identical digit 0 that never counts at the front of $0.0201$ counts fully inside $1.005$.',
      },
      {
        q: 'A student computes $4.234 \\times 1.005 \\times 0.0201 = 0.0855289$ on a calculator. What may honestly be reported?',
        options: [
          '$0.0855$ — the 3-significant-figure factor $0.0201$ sets the cut',
          '$0.0855289$ — every digit the calculator produced',
          '$0.09$ — small numbers need only one significant figure',
          '$0.08553$ — the 4-significant-figure factors set the cut',
        ],
        answer: 0,
        explain: 'Multiplication keeps the fewest significant figures among its factors: $4.234$ and $1.005$ carry 4 each, but $0.0201$ carries only 3, so the product keeps 3. The raw $0.0855289$ rounds to $0.0855$. No factor can lend certainty to a cruder partner, and the smallness of the answer has nothing to do with the count.',
      },
      {
        q: 'The measured lengths $9.99\\ \\text{m}$ and $0.0099\\ \\text{m}$ are added. The honest sum is',
        options: [
          '$9.9999\\ \\text{m}$ — the raw arithmetic, every digit kept',
          '$10.0\\ \\text{m}$ — one decimal place is generous enough',
          '$9.99\\ \\text{m}$ — the small term changes nothing',
          '$10.00\\ \\text{m}$ — two decimal places, set by the $9.99\\ \\text{m}$ term',
        ],
        answer: 3,
        explain: 'Addition keeps the fewest decimal places of its terms: $9.99$ secures 2 while $0.0099$ reaches 4, so the cut falls at the hundredths column. The raw $9.9999$ rounds up with a carry to $10.00$. Keeping $9.9999$ over-claims two columns, while collapsing to $10.0$ or $9.99$ throws away columns that both terms actually secured. And the carry that produced $10.00$ is honest arithmetic, not luck: rounding at a cut frequently sends one ripple left, and the rippled digit still lands inside the secure columns.',
      },
      {
        q: 'The measured values $307.52$ and $307.0$ are subtracted. Which report is honest?',
        options: [
          '$0.5200$ — two precise parents make a precise difference',
          '$0.052$ — the leading zeros shift the decimal point',
          '$0.52$ — the shared 307 cancels and only 2 significant figures survive',
          '$0.6$ — a small difference should be rounded to one digit',
        ],
        answer: 2,
        explain: '$307.52 - 307.0 = 0.52$: the leading 307 cancels, and five and four significant figures in leave only two out — subtraction destroys certainty whenever the measured numbers are close. Padding to $0.5200$ invents digits nobody measured, $0.052$ misplaces the decimal point, and $0.6$ discards honest information the difference still holds. The professional habit is to treat every small difference of large measured numbers as guilty of over-claiming until audited.',
      },
      {
        q: 'By the square-root-of-ten midpoint rule, the order of magnitude of $4.35 \\times 10^{17}\\ \\text{s}$ is',
        options: [
          '$10^{17}\\ \\text{s}$ — the mantissa 4.35 has not reached the next power of ten',
          '$10^{18}\\ \\text{s}$ — the mantissa 4.35 exceeds the 3.1623 midpoint of the decade',
          '$10^{16}\\ \\text{s}$ — order of magnitude rounds the exponent down',
          '$10^{20}\\ \\text{s}$ — the mantissa is added to the exponent',
        ],
        answer: 1,
        explain: 'A decade runs from $10^{17}\\ \\text{s}$ to $10^{18}\\ \\text{s}$, and its geometric midpoint is $\\sqrt{10} \\approx 3.1623$ times the lower bound. The mantissa 4.35 exceeds that midpoint, so the value sits in the upper half of its decade and its order of magnitude is $10^{18}\\ \\text{s}$. The flip happens at 3.1623, not at 5, because decades are multiplicative.',
      },
    ] },

    // ---------------- Exercises ----------------
    { kind: 'exercises', title: 'Graded exercises', sets: [
      { level: 'L1', questions: [
        {
          q: 'Count the significant figures in the measured values $1.005$ and $0.0201$.',
          solution: [
            'Take $1.005$: the 1 and the 5 are nonzero, and the two zeros sit captive between them, so all four digits count.',
            'Now, $0.0201$: the leading zeros only position the decimal point, so counting starts at the 2.',
            'Check: the 2 counts, the zero between the 2 and the 1 is captive and counts, and the 1 counts — three digits.',
            'Hence $1.005$ carries 4 significant figures and $0.0201$ carries 3.',
          ],
          answer: '$1.005$ has 4 significant figures; $0.0201$ has 3',
          figures: [{ caption: 'Digit anatomy of 0.0201: the leading zeros are struck out as placeholders and the three significant digits are boxed.', svg: pf2CSvg(520, 150, 'Digit anatomy of 0.0201 with leading zeros struck and three significant digits boxed', [
            pf2CTxt(260, 24, 'Counting 0.0201', 13, cC.tealInk, 'middle', '700'),
            pf2CTxt(120, 78, '0', 34, cC.red, 'middle', '700'),
            pf2CTxt(150, 78, '.', 34, cC.ink, 'middle', '700'),
            pf2CTxt(180, 78, '0', 34, cC.red, 'middle', '700'),
            pf2CLine(107, 66, 133, 66, cC.red, 3),
            pf2CLine(167, 66, 193, 66, cC.red, 3),
            pf2CBox(224, 46, 34, 44, cC.panel, cC.tealInk, 4),
            pf2CTxt(240, 78, '2', 32, cC.tealInk, 'middle', '700'),
            pf2CBox(274, 46, 34, 44, cC.panel, cC.tealInk, 4),
            pf2CTxt(290, 78, '0', 32, cC.tealInk, 'middle', '700'),
            pf2CBox(324, 46, 34, 44, cC.panel, cC.tealInk, 4),
            pf2CTxt(340, 78, '1', 32, cC.tealInk, 'middle', '700'),
            pf2CTxt(150, 120, 'placeholder', 10.5, cC.red),
            pf2CTxt(240, 120, 'nonzero', 10.5, cC.tealInk),
            pf2CTxt(290, 120, 'captive', 10.5, cC.tealInk),
            pf2CTxt(340, 120, 'nonzero', 10.5, cC.tealInk),
            pf2CBox(405, 54, 84, 44, cC.panel, cC.tealInk, 8),
            pf2CTxt(447, 83, '3 sf', 17, cC.tealInk, 'middle', '700'),
          ]) }],
        },
        {
          q: 'An intermediate product is $4.25517$. Round it to 4 significant figures.',
          solution: [
            'Take $4.25517$: the first four significant digits are 4, 2, 5 and 5, so the cut falls as $4.255$ with 17 waiting behind it.',
            'Check the decider: the next digit is 1, which is below 5.',
            'So, the last kept 5 stands, no carry crosses the cut, and the tail drops.',
            'Hence $4.25517$ to 4 significant figures is $4.255$.',
          ],
          answer: '$4.255$',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Add the measured values 953 and 0.324, and state the honest sum.',
          solution: [
            'Split the rule: sums and differences are governed by decimal places, not significant figures.',
            'Take the terms: 953 is secure only to the ones place (0 decimal places) while 0.324 reaches 3.',
            'Now, add: $953 + 0.324 = 953.324$.',
            'So, the sum must be cut at 0 decimal places — the cruder term decides.',
            'Hence the honest sum is 953; the 0.324 cannot survive a ones-place cut.',
          ],
          answer: '953 (rounded to 0 decimal places)',
        },
        {
          q: 'A wire is recorded once as $2.500\\ \\text{m}$ and once as 2500 mm. How many significant figures does each record claim, and how is the ambiguity removed?',
          solution: [
            'Take $2.500$: the decimal point makes every trailing zero significant, so it claims 4 significant figures.',
            'Now, 2500 without a decimal point: its trailing zeros could be information or padding, and the digits alone cannot say which.',
            'So, remove the ambiguity with scientific notation: $2.500 \\times 10^{3}$ mm claims 4 significant figures exactly.',
            'Check the alternative: $2.5 \\times 10^{3}$ mm would claim only 2 — the notation itself carries the message.',
            'Hence $2.500\\ \\text{m}$ and $2.500 \\times 10^{3}$ mm make the same honest claim, while bare 2500 mm makes none.',
          ],
          answer: '$2.500\\ \\text{m}$ claims 4 significant figures; write 2500 mm as $2.500 \\times 10^{3}$ mm to say so',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'A rod of measured length $9.99\\ \\text{m}$ is extended by a measured $0.0099\\ \\text{m}$. State the new length honestly, and explain why $9.9999\\ \\text{m}$ would over-claim.',
          solution: [
            'Split the rule: addition keeps the fewest decimal places of its terms.',
            'Take the terms: $9.99\\ \\text{m}$ is secure to 2 decimal places, $0.0099\\ \\text{m}$ to 4.',
            'Now, add with the points aligned: $9.99 + 0.0099 = 9.9999$.',
            'So, cut at the hundredths column: the waiting 9 carries the sum up to $10.00$.',
            'Hence the new length is $10.00\\ \\text{m}$; writing $9.9999\\ \\text{m}$ would claim two decimal places the $9.99$ term never had.',
          ],
          answer: '$10.00\\ \\text{m}$ (2 decimal places, set by the 9.99 m term)',
          figures: [{ caption: 'Decimal-column alignment for 9.99 + 0.0099: the points line up and the honest cut falls after the hundredths column.', svg: pf2CSvg(520, 196, 'Column addition of 9.99 and 0.0099 aligned at the decimal point with the cut after hundredths', [
            pf2CTxt(260, 26, 'Decimal-place alignment: 9.99 + 0.0099', 13, cC.tealInk, 'middle', '700'),
            pf2CTxt(226, 66, '9', 22, cC.ink, 'middle', '700'),
            pf2CTxt(250, 66, '.', 22, cC.ink, 'middle', '700'),
            pf2CTxt(274, 66, '9', 22, cC.ink, 'middle', '700'),
            pf2CTxt(298, 66, '9', 22, cC.ink, 'middle', '700'),
            pf2CTxt(196, 98, '+', 18, cC.ink, 'middle', '700'),
            pf2CTxt(226, 98, '0', 22, cC.ink, 'middle', '700'),
            pf2CTxt(250, 98, '.', 22, cC.ink, 'middle', '700'),
            pf2CTxt(274, 98, '0', 22, cC.ink, 'middle', '700'),
            pf2CTxt(298, 98, '0', 22, cC.ink, 'middle', '700'),
            pf2CTxt(322, 98, '9', 22, cC.ink, 'middle', '700'),
            pf2CTxt(346, 98, '9', 22, cC.ink, 'middle', '700'),
            pf2CLine(185, 112, 365, 112, cC.ink, 2.5),
            pf2CTxt(226, 142, '9', 22, cC.tealInk, 'middle', '700'),
            pf2CTxt(250, 142, '.', 22, cC.tealInk, 'middle', '700'),
            pf2CTxt(274, 142, '9', 22, cC.tealInk, 'middle', '700'),
            pf2CTxt(298, 142, '9', 22, cC.tealInk, 'middle', '700'),
            pf2CTxt(322, 142, '9', 22, cC.ink, 'middle', '700'),
            pf2CTxt(346, 142, '9', 22, cC.ink, 'middle', '700'),
            pf2CLine(310, 44, 310, 158, cC.amber, 2.5, '6 5'),
            pf2CTxt(400, 152, 'the 2-dp cut', 10.5, cC.amber, 'middle', '700'),
            pf2CArrow(368, 148, 316, 150, cC.amber, 2),
            pf2CTxt(260, 182, '9.9999 kept to 2 dp: 10.00', 12, cC.tealInk, 'middle', '700'),
          ]) }],
        },
        {
          q: 'A timescale is measured as $4.35 \\times 10^{17}\\ \\text{s}$. Using the square root of ten as the decade midpoint, state its order of magnitude.',
          solution: [
            'Take the mantissa: 4.35, riding in the decade from $10^{17}\\ \\text{s}$ to $10^{18}\\ \\text{s}$.',
            'Check it against the midpoint: $\\sqrt{10} \\approx 3.1623$, the geometric halfway of a decade.',
            'Now, 4.35 exceeds 3.1623, so the value sits in the upper half of its decade.',
            'Hence its order of magnitude is $10^{18}\\ \\text{s}$.',
          ],
          answer: '$10^{18}\\ \\text{s}$ (the mantissa 4.35 sits above the 3.1623 midpoint)',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'A thin metal sheet measures $4.234\\ \\text{m}$ by $1.005\\ \\text{m}$ by $0.0201\\ \\text{m}$. Compute its volume, keeping guard digits until the very end.',
          solution: [
            'Split the work: multiply the first two factors and resist any urge to round.',
            'Take $4.234 \\times 1.005 = 4.25517$ — the guard digits ride along untouched.',
            'Now, carry it whole: $4.25517 \\times 0.0201 = 0.0855289$.',
            'Check the gate: the factors carry 4, 4 and 3 significant figures, so the fewest — 3 — decides.',
            'Hence the volume is $0.0855\\ \\text{m}^{3}$, rounded once, at the end.',
          ],
          answer: '$0.0855\\ \\text{m}^{3}$ (3 significant figures)',
        },
        {
          q: 'A student subtracts the measured values $307.52$ and $307.0$ and reports the difference as 0.5200. Identify the error, give the honest difference, and state how many significant figures survive.',
          solution: [
            'Take the subtraction: $307.52 - 307.0 = 0.52$ exactly.',
            'Check the report: 0.5200 pads the difference with two zeros that neither reading supports.',
            'So, the honest difference is $0.52$ — and check the toll: 5 significant figures and 4 went in, only 2 came out.',
            'Hence subtraction destroyed the certainty, and the report 0.5200 over-claims by two digits.',
          ],
          answer: '$0.52$; only 2 significant figures survive the cancellation',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'A student times 25 complete oscillations of a pendulum on a stopwatch read to the tenth of a second; the total is $50.0\\ \\text{s}$. Find the period per oscillation to the honest precision, and explain why the count does not limit it.',
          solution: [
            'Split the inputs: the count 25 is exact — counting discrete events has no uncertainty — while $50.0\\ \\text{s}$ is a measurement of 3 significant figures.',
            'Take the division: $\\frac{50.0\\ \\text{s}}{25} = 2.00\\ \\text{s}$.',
            'Check the gate: only measured numbers pass through it, and the exact count dilutes nothing.',
            'So, the period inherits the 3 significant figures of the time reading alone.',
            'Hence the period is $2.00\\ \\text{s}$ per oscillation.',
          ],
          answer: '$2.00\\ \\text{s}$ per oscillation (the exact count 25 limits nothing)',
        },
        {
          q: 'Show that the midpoint of a decade — the value equally far in ratio from $10^{n}$ and $10^{n+1}$ — is $\\sqrt{10} \\times 10^{n}$, and confirm the midpoint constant $3.1623$.',
          solution: [
            'Split the demand: a decade is multiplicative, so halfway means equal ratios, not equal steps.',
            'Take the mantissa midpoint $m$ between 1 and 10: it must satisfy $\\frac{m}{1} = \\frac{10}{m}$.',
            'Now, solve: $m^{2} = 10$, so $m = \\sqrt{10} \\approx 3.1623$.',
            'So, any value $a \\times 10^{n}$ with $a$ above 3.1623 is multiplicatively nearer $10^{n+1}$ than $10^{n}$.',
            'Hence the order of magnitude flips at 3.1623, not at 5 — decades are measured by ratio, not by subtraction.',
          ],
          answer: 'The midpoint is $\\sqrt{10} \\times 10^{n} \\approx 3.1623 \\times 10^{n}$, because ratio distances define a decade',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Audit this report: the volume of a sheet measuring $4.234\\ \\text{m}$ by $1.005\\ \\text{m}$ by $0.0201\\ \\text{m}$ is $0.0855289\\ \\text{m}^{3}$. State what is wrong and produce the honest report.',
          solution: [
            'Split the audit: check the arithmetic first, then the claimed certainty.',
            'Take the arithmetic: $4.234 \\times 1.005 \\times 0.0201 = 0.0855289$ — the raw product is correct.',
            'Check the certainty: the factors carry 4, 4 and 3 significant figures, and the fewest caps the product.',
            'So, the report must pass the multiplication gate: $0.0855289$ to 3 significant figures is $0.0855$.',
            'Hence the honest volume is $0.0855\\ \\text{m}^{3}$; the six-figure version claims certainty no factor can back.',
          ],
          answer: 'Honest volume: $0.0855\\ \\text{m}^{3}$ (3 significant figures) — $0.0855289\\ \\text{m}^{3}$ over-claims',
        },
        {
          q: 'Two students time the same pendulum. Student A counts exactly 25 oscillations against a stopwatch total of $50.0\\ \\text{s}$ and divides; student B times a single oscillation as $2.0\\ \\text{s}$. Compare the certainty each report can claim.',
          solution: [
            'Split the reports: A divides a 3-significant-figure time by an exact count; B reads one swing directly.',
            'Take A: the count 25 is exact, so the gate sees only $50.0\\ \\text{s}$ — the period is $2.00\\ \\text{s}$, 3 significant figures.',
            'Now, B: a single swing read as $2.0\\ \\text{s}$ carries only 2 significant figures, and any reading error sits wholly on that one swing.',
            'So, A spent 25 swings to buy one more significant figure — the same instrument, better bookkeeping.',
            'Hence A reports $2.00\\ \\text{s}$ against B\u2019s $2.0\\ \\text{s}$: counting is free certainty.',
          ],
          answer: 'A: $2.00\\ \\text{s}$ (3 significant figures); B: $2.0\\ \\text{s}$ (2 significant figures)',
        },
      ] },
    ] },
  ],
}


/* ================================================================== */
/* lesson 2.3 — from docs/research/pf-ch02-wip/part-pf204.ts */
/* ================================================================== */

const cD = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fD = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const pf2DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pf2DTxt = (x: number, y: number, s: string, size = 13, color = cD.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${fD}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pf2DLine = (x1: number, y1: number, x2: number, y2: number, color = cD.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pf2DBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pf2DCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pf2DArrow = (x1: number, y1: number, x2: number, y2: number, color = cD.ink, w = 2.5): string =>
  pf2DLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

export const lessonPf204: Lesson = {
  id: 'pf-absolute-and-relative-error',
  number: '2.4',
  title: 'Absolute and Relative Error',
  concepts: ['absolute error', 'mean absolute error', 'relative error', 'percentage error', 'propagation of errors', 'true value'],
  objectives: [
    "Compute the mean, the absolute deviations and the mean absolute error of a set of repeated readings, and report the final result in standard value-plus-band form.",
    "Convert an absolute error into a relative error and a percentage error, and move fluently between the three currencies of uncertainty.",
    "Propagate uncertainties through sums and differences using the worst-case addition of absolute errors, and explain why subtraction never cancels error bands.",
    "Propagate uncertainties through products, quotients and powers by adding relative errors weighted by their exponents, and identify the dominant link in a measured chain.",
  ],
  sources: ['cengage-p1-dimensions', 'ncert-keph101-units'],
  blocks: [
    { kind: 'heading', text: 'No Needle Reads True' },
    { kind: 'para', text: "No instrument ever hands over the truth. A stopwatch shows hundredths of a second, a vernier caliper shows hundredths of a millimetre, and a digital balance flashes a last digit that flickers between two neighbouring values: every one of these displays is a report, never a revelation. When you press the stop button you produce a measured value, a number that belongs to your apparatus, your eyes and your reflexes every bit as much as it belongs to the pendulum swinging in front of you. The value that nature actually holds, the value your instrument is straining toward, is called the true value. It sits forever just out of reach, because reading it exactly would demand an instrument of infinite resolution worked by an observer of infinite speed. Every measurement is therefore a negotiation between the two: the true value whispers once, and the measured value answers approximately. The whole art of experimental physics lives inside the gap between that whisper and that answer." },
    { kind: 'para', text: "It is crucial to separate error from mistake, because only one of the two can be engineered away. A mistake is reading the wrong scale, copying a digit wrongly from the display, or timing the wrong event altogether; mistakes are removed by care and repetition, and a careful worker makes none of them. An error, by contrast, is the honest gap between even a perfect reading and the true value, and it survives every precaution you can devise. Drop a steel ball repeatedly from the same mark, with the same hand and the same watch, and you will still collect a scatter of slightly different times. That scatter is not sloppiness. It is the instrument and the world reporting the size of their own ignorance, and the honest experimenter's job is to measure that ignorance and write it down. The bookkeeping built in this lesson does exactly that: it turns a page of scattered numbers into one sentence a stranger can trust." },
    { kind: 'para', text: "The convention we adopt reports a measurement as a best value with an uncertainty attached, written $a \\pm \\Delta a$. The number in front of the $\\pm$ sign is the best estimate of the true value, and in this chapter it will almost always be the mean of several repeated readings. The number after the sign is the absolute error, the half-width of the band within which the true value is believed to lie. A report of 1.33 s on its own is a claim of impossible perfection, a single point offered where nature produced only a smudge. A report of $(1.33 \\pm 0.02)\\ \\text{s}$ is a claim a physicist can trust, because it states both the destination and the width of the road. Every result in this chapter is written this way, without exception. We first learn to find the centre of a scatter, then to measure the scatter itself, and finally to chase the errors through the arithmetic that combines measurements." },
    { kind: 'callout', tone: 'definition', title: 'Absolute error of a reading', text: "For a single measured value $a_i$ drawn from an instrument, the absolute error is the magnitude of its gap from the accepted true value $a$, written $\\Delta a_i = |a - a_i|$. It carries the same unit as the quantity itself, it is never negative, and it measures distance rather than direction. When the true value is unknown, which is the usual situation in a laboratory, the mean of many readings stands in for it, and the gaps $|\\bar{a} - a_i|$ are then called the absolute deviations of those readings." },
    { kind: 'heading', text: 'The Mean and Its Scatter' },
    { kind: 'para', text: "Suppose a student pins eight stopwatch readings of the same event onto a cork board: 1.29, 1.33, 1.34, 1.35, 1.32, 1.36, 1.30 and 1.33 seconds. No two pins sit at exactly the same place, and none of them can be crowned as the true value, so the first move of the analysis is to average them. The arithmetic mean is the natural centre of gravity of the pins: add the readings, divide by their count, and let the over-estimates cancel the under-estimates. The mean is not guaranteed to equal the true value, but it is the single number that the data as a whole support best. Random errors scatter readings symmetrically about the truth, so their average drifts ever closer to it as the count of readings grows. That is why serious work never rests on a single reading, and why a lone timing in a notebook reads as a warning sign rather than as a result." },
    { kind: 'para', text: "The mean alone, however, says nothing about the spread. The eight pins could cluster tightly around the centre or straggle across the whole board, and the mean would look identical either way. To measure the scatter, take each reading's absolute deviation from the mean, and then average those deviations; the result is called the mean absolute error, and it is the typical distance at which one reading lands from the centre. A small mean absolute error means the instrument-and-observer team was reproducible, and a large one means any single reading deserves very little trust. Notice carefully that we average the sizes of the gaps, never their signed values. The signed deviations from a mean always sum to zero by construction, so averaging them would report zero scatter no matter how wildly the readings were scattered. The absolute value bars are not decoration; they are what keeps this bookkeeping honest." },
    { kind: 'para', text: "Honesty about rounding is part of the method, not an afterthought bolted on at the end. The raw mean of the eight readings is 1.3275 s, but a stopwatch that displays hundredths cannot support four decimal places, so the mean is reported as 1.33 s. The same discipline governs the uncertainty: a raw mean absolute error of 0.0175 s is rounded to one significant figure as 0.02 s, because a second digit would pretend to a precision the data cannot supply. From there the relative error and the percentage error each cost a single line, dividing the uncertainty by the value it attaches to. The full walk from raw pins to a finished sentence is worked out below, and the figure that follows shows the same data as a picture: the pins, the centre they gravitate to, and the band that the final report promises to the reader." },
    {
      kind: 'example',
      title: 'The eight-reading walk: from pins to a finished sentence',
      steps: [
        "Add the eight readings: the sum is 10.62 s, and dividing by the count of readings gives the raw mean 1.3275 s, the centre of gravity of the pins.",
        "Round the mean honestly to the two decimal places the stopwatch can support: the best estimate of the true value is 1.33 s.",
        "Take each reading's absolute deviation from that centre: the eight gaps are 0.04, 0.00, 0.01, 0.02, 0.01, 0.03, 0.03 and 0.00 s, each one a size, never a sign.",
        "Average the gaps: they sum to 0.14 s, and dividing by eight gives the raw mean absolute error 0.0175 s, honestly rounded to one significant figure as 0.02 s.",
        "Report the result in standard form, $a = (1.33 \\pm 0.02)\\ \\text{s}$: the best value, together with the band within which the true value is expected to lie.",
        "Convert into the fractional currencies: the relative error is $\\frac{0.02}{1.33} = 0.015$, and the percentage error is 1.5%.",
      ],
      answer: "$a = (1.33 \\pm 0.02)\\ \\text{s}$, with relative error 0.015 and percentage error 1.5%.",
    },
    {
      kind: 'figure',
      caption: 'The eight pinned readings against their mean 1.33 s with the +-0.02 scatter band.',
      svg: pf2DSvg(640, 320, 'Eight time readings as dots with stems to the mean line at 1.33 s and a shaded scatter band', [
        `<rect x="232" y="80" width="216" height="170" fill="${cD.panel}"/>`,
        pf2DLine(232, 80, 232, 250, cD.amber, 2, '6 4'),
        pf2DLine(448, 80, 448, 250, cD.amber, 2, '6 4'),
        pf2DLine(340, 80, 340, 250, cD.red, 3),
        pf2DLine(124, 150, 340, 150, cD.amber, 2, '4 3'),
        pf2DLine(178, 120, 340, 120, cD.amber, 2, '4 3'),
        pf2DLine(286, 190, 340, 190, cD.amber, 2, '4 3'),
        pf2DLine(340, 170, 394, 170, cD.amber, 2, '4 3'),
        pf2DLine(340, 130, 448, 130, cD.amber, 2, '4 3'),
        pf2DLine(340, 160, 502, 160, cD.amber, 2, '4 3'),
        pf2DLine(60, 250, 620, 250, cD.ink, 2.5),
        pf2DLine(70, 250, 70, 257, cD.ink, 2),
        pf2DLine(178, 250, 178, 257, cD.ink, 2),
        pf2DLine(286, 250, 286, 257, cD.ink, 2),
        pf2DLine(394, 250, 394, 257, cD.ink, 2),
        pf2DLine(502, 250, 502, 257, cD.ink, 2),
        pf2DLine(610, 250, 610, 257, cD.ink, 2),
        pf2DCircle(124, 150, 6, cD.teal, cD.white, 2),
        pf2DCircle(340, 110, 6, cD.teal, cD.white, 2),
        pf2DCircle(394, 170, 6, cD.teal, cD.white, 2),
        pf2DCircle(448, 130, 6, cD.teal, cD.white, 2),
        pf2DCircle(286, 190, 6, cD.teal, cD.white, 2),
        pf2DCircle(502, 160, 6, cD.teal, cD.white, 2),
        pf2DCircle(178, 120, 6, cD.teal, cD.white, 2),
        pf2DCircle(340, 205, 6, cD.teal, cD.white, 2),
        pf2DTxt(232, 72, '1.31', 10, cD.amber),
        pf2DTxt(340, 66, 'mean 1.33', 12, cD.red, 'middle', '700'),
        pf2DTxt(448, 72, '1.35', 10, cD.amber),
        pf2DTxt(124, 138, '1.29', 9, cD.tealInk),
        pf2DTxt(178, 108, '1.30', 9, cD.tealInk),
        pf2DTxt(286, 178, '1.32', 9, cD.tealInk),
        pf2DTxt(352, 106, '1.33', 9, cD.tealInk, 'start'),
        pf2DTxt(394, 158, '1.34', 9, cD.tealInk),
        pf2DTxt(448, 118, '1.35', 9, cD.tealInk),
        pf2DTxt(502, 148, '1.36', 9, cD.tealInk),
        pf2DTxt(352, 196, '1.33', 9, cD.tealInk, 'start'),
        pf2DTxt(340, 232, '+-0.02', 13, cD.orange, 'middle', '700'),
        pf2DTxt(70, 274, '1.28', 11, cD.ink, 'middle', '500'),
        pf2DTxt(178, 274, '1.30', 11, cD.ink, 'middle', '500'),
        pf2DTxt(286, 274, '1.32', 11, cD.ink, 'middle', '500'),
        pf2DTxt(394, 274, '1.34', 11, cD.ink, 'middle', '500'),
        pf2DTxt(502, 274, '1.36', 11, cD.ink, 'middle', '500'),
        pf2DTxt(610, 274, '1.38', 11, cD.ink, 'middle', '500'),
        pf2DTxt(340, 300, 'time reading (s)', 11, cD.ink, 'middle', '500'),
      ]),
    },
    {
      kind: 'terms',
      items: [
        { term: 'absolute error', def: "The magnitude of the gap between a single measured value and the accepted true value, $|a - a_i|$; it carries the unit of the quantity, is never negative, and measures distance rather than direction." },
        { term: 'mean absolute error', def: "The average of the absolute deviations of a set of readings from their own mean, written $\\frac{1}{n}\\sum_i |\\bar{a} - a_i|$; it is the uncertainty quoted beside the final result." },
        { term: 'relative error', def: "The absolute error divided by the mean value, $\\frac{\\Delta a}{\\bar{a}}$; a pure number that compares the size of the uncertainty with the size of the quantity it qualifies." },
        { term: 'percentage error', def: "The relative error multiplied by one hundred; it expresses the uncertainty as so many parts of a hundred parts of the measured value, the form examiners most often demand." },
        { term: 'true value', def: "The ideal, exact value of a quantity toward which measurement strives but which no real instrument can deliver; in practice it is approached, never reached, by the mean of many careful readings." },
      ],
    },
    { kind: 'heading', text: 'The Pendulum Walk' },
    { kind: 'para', text: "The same walk applies unchanged to a rougher data set, and it is worth repeating with numbers that scatter more, because rough data is what real laboratory notebooks actually contain. A student times the swing of a pendulum on five separate occasions and records the periods 2.63, 2.56, 2.42, 2.71 and 2.80 seconds. The spread is visible to the naked eye this time: the readings straggle along the axis, and one of them, the 2.42 s, sits conspicuously distant from its companions. The honest report must carry that roughness forward rather than smooth it away, because the readers of the report deserve to know how firmly each number was pinned down. Averaging still pulls the estimate to the centre of the scatter, exactly as before, and the mean absolute error will state, plainly and without embarrassment, how wide the net had to be cast to catch every reading the watch produced." },
    { kind: 'para', text: "Watch the same rounding discipline at work on this second set. The raw mean comes to 2.624 s and is rounded to 2.62 s; the five deviations sum to 0.54 s, and dividing by the count of readings gives a raw mean absolute error of 0.108 s, honestly rounded to 0.11 s. The finished sentence, $T = (2.62 \\pm 0.11)\\ \\text{s}$, tells a reader everything the five timings collectively know: where the centre lies, and how far a single timing typically lands from it. Notice the final alignment of digits. The uncertainty is quoted to the same decimal place as the value it qualifies, so the last significant figure of each number sits in the same column. A result whose value stops at hundredths while its uncertainty runs to thousandths is claiming its precision in the wrong place, and careful readers will notice." },
    {
      kind: 'example',
      title: 'The pendulum walk: five rough timings',
      steps: [
        "Add the five periods: the sum is 13.12 s, and dividing by five gives the raw mean 2.624 s, rounded to 2.62 s as the best estimate.",
        "Compute each absolute deviation from that centre: the five gaps are $|2.62 - 2.63| = 0.01$, $|2.62 - 2.56| = 0.06$, $|2.62 - 2.42| = 0.20$, $|2.62 - 2.71| = 0.09$ and $|2.62 - 2.80| = 0.18$ s.",
        "Sum the gaps: the deviations add to 0.54 s, and dividing by five gives the raw mean absolute error 0.108 s.",
        "Round the uncertainty honestly to 0.11 s, keeping its final digit in the same decimal column as the final digit of the mean it qualifies.",
        "Report $T = (2.62 \\pm 0.11)\\ \\text{s}$: the best period estimate, with a single timing expected to land about 0.11 s away from it.",
      ],
      answer: "$T = (2.62 \\pm 0.11)\\ \\text{s}$.",
    },
    { kind: 'para', text: "The pendulum walk also shows the honest arithmetic of rounding the error itself. The mean landed at 2.624 seconds, and the raw mean absolute error at 0.108 seconds, yet the finished sentence quotes 2.62 and 0.11. Both roundings follow one convention: keep the central value and the error to the same decimal place, and round the error to one significant figure unless the leading digit is a one, in which case two figures are kept so the band is not inflated by the rounding itself. Quoting a band narrower than the instrument can honour, or wider than the data demands, are the two symmetric sins of laboratory reporting, and the convention avoids both." },
    { kind: 'heading', text: 'Errors That Add: Sum and Difference' },
    { kind: 'para', text: "Measurements rarely travel alone. They are added, subtracted, multiplied and fed into formulas, and every one of those operations drags the errors along in its own particular way. The simplest case is the sum or the difference of two measured quantities, and its rule can be stated in one breath: when values are added or subtracted, their absolute errors add. The rule sounds pessimistic, and it deliberately is. It budgets for the worst possible alignment of the two error bands, because the errors of two independent measurements are in no way coordinated with each other, and nothing at all guarantees that they will cancel. This worst-case convention is the standard of this chapter and of most introductory laboratory practice, and its philosophy is simple: it is far better to overstate a band and be safe than to promise a precision the data never possessed in the first place." },
    { kind: 'para', text: "The intuition is worth drawing as bands on a number line. Each measured temperature is not a point but a band, a strip of the axis that certainly contains the truth somewhere inside it. The rise you compute is the gap between the centres of the two bands, but the true rise is the gap between two truths hidden somewhere within them. In the unluckiest case the true warm value sits at the very bottom of its band while the true cold value sits at the very top of its own, and the true rise then slips away from your computed one by the full width of both errors at once. Since that unlucky case cannot be ruled out in advance, the honest report must budget for it, and the budget is simply the sum of the two absolute errors. The derivation below turns this picture into a rule you can apply in your sleep." },
    {
      kind: 'derivation',
      title: 'Worst-case error for sums and differences',
      statement: 'When a wanted quantity is the sum or the difference of two measured quantities, the honest uncertainty of the result is derived by pushing both measurement bands to their extremes at once.',
      steps: [
        { label: 'Set up the combination', formula: 'x = a \\pm b', explanation: "The wanted quantity $x$ is built from two independently measured quantities, each known only as a central value with its own band: $a = a_0 \\pm \\Delta a$ and $b = b_0 \\pm \\Delta b$." },
        { label: 'Push both to the top', formula: 'x_{\\max} = (a_0 + \\Delta a) + (b_0 + \\Delta b)', explanation: "The largest value the sum can take uses the top of both bands at once, since nothing prevents both errors from leaning the same way." },
        { label: 'Push both to the bottom', formula: 'x_{\\min} = (a_0 - \\Delta a) + (b_0 - \\Delta b)', explanation: "The smallest value uses the bottom of both bands. For the difference $a - b$ the same widening appears, because the difference grows when $a$ runs high and $b$ runs low." },
        { label: 'State the worst-case rule', formula: '\\Delta x = \\Delta a + \\Delta b', explanation: "The computed value can stray from the truth by the full width of both bands together, so the absolute errors add for $x = a + b$ and for $x = a - b$ alike." },
      ],
      result: 'For sums and differences alike, the absolute errors add: $\\Delta x = \\Delta a + \\Delta b$ — subtraction never narrows a band.',
    },
    {
      kind: 'example',
      title: 'A temperature rise from two uncertain readings',
      steps: [
        "A heater is monitored with a thermometer: the warm reading is 78.3 degrees with an uncertainty of 0.3, and the starting reading is 40.6 degrees with an uncertainty of 0.2.",
        "Compute the rise from the central values: 78.3 - 40.6 = 37.7 degrees, the gap between the two band centres.",
        "Combine the errors by the worst-case rule: $\\Delta = 0.3 + 0.2 = 0.5$ degrees. The values were subtracted, but the errors are added.",
        "Report the rise as $(37.7 \\pm 0.5)$ degrees. The band is wide because a small difference has been manufactured from two much larger measurements, each of which contributes its full width to the answer.",
      ],
      answer: "Temperature rise $= (37.7 \\pm 0.5)$ degrees.",
    },
    { kind: 'callout', tone: 'warn', title: 'Subtraction still adds the errors', text: "Students instinctively feel that subtracting two measurements should also subtract their uncertainties, leaving a beautifully thin result behind. The truth is the opposite: the difference of two uncertain numbers is often the least certain quantity on the whole page, because each band widens the gap by its full width. Whenever a small answer is manufactured from two large measurements, such as a temperature rise, a mass difference or the extension of a wire, expect the relative error to balloon. Never report a difference without adding the two absolute errors." },
    { kind: 'heading', text: 'Errors That Multiply: Product and Quotient' },
    { kind: 'para', text: "Multiplication changes the currency in which errors are paid. When two measured quantities multiply, it is not their absolute errors that combine but their relative errors, because each factor contributes its own fractional sloppiness to the product. A length known to one part in fifty, multiplied by a width known to one part in seventeen, yields an area known to no better than the sum of those two fractions. Division behaves in exactly the same way: a quotient inherits the fractional errors of the numerator and the denominator alike, since dividing by a slightly wrong number is the same act as multiplying by a slightly wrong reciprocal. This is the moment when the relative error stops being a bookkeeping curiosity and becomes the working tool of every propagation problem on the page. From here onward, fractional thinking is the default." },
    { kind: 'para', text: "The justification can be felt without any calculus at all. Wrap each measured quantity as its central value times a correction factor that is almost exactly one, writing $a = a_0(1 + \\delta_a)$, where $\\delta_a$ is that quantity's relative error. Multiply two such wrapped quantities together: the central values multiply cleanly, and both small correction factors appear in the product. Their own product, the tiny cross term, is a fraction of a fraction and is thrown away, and discarding it is the only approximation the rule ever needs. What survives is the exact twin of the sum rule and the single most used line in laboratory arithmetic: for products and for quotients, relative errors add. The derivation below makes the argument precise in four short steps." },
    {
      kind: 'derivation',
      title: 'Worst-case relative error for products and quotients',
      statement: 'For products and quotients the currency of error changes from absolute to relative, and the rule that emerges is derived by wrapping each factor in its own fractional correction.',
      steps: [
        { label: 'Wrap each factor with its fraction', formula: 'a = a_0(1 + \\delta_a), \\quad b = b_0(1 + \\delta_b)', explanation: "Each central value carries its own relative error, $\\delta_a = \\frac{\\Delta a}{a_0}$ and $\\delta_b = \\frac{\\Delta b}{b_0}$, the fractional half-width of its band." },
        { label: 'Multiply the wrapped factors', formula: 'x = a_0 b_0 (1 + \\delta_a)(1 + \\delta_b)', explanation: "The product of the two banded quantities picks up both correction factors at once, while the central values supply the central product $a_0 b_0$." },
        { label: 'Discard the tiny cross term', formula: 'x \\approx a_0 b_0 (1 + \\delta_a + \\delta_b)', explanation: "The leftover term $\\delta_a \\delta_b$ is a fraction of a fraction, far smaller than either correction, so to first order the two corrections simply add." },
        { label: 'State the product rule', formula: '\\frac{\\Delta x}{x} = \\frac{\\Delta a}{a} + \\frac{\\Delta b}{b}', explanation: "The relative error of the product is the sum of the relative errors of the factors. The identical rule governs the quotient $\\frac{a}{b}$, where numerator and denominator each pay their fraction." },
      ],
      result: 'For products and quotients alike, relative errors add: $\\frac{\\Delta x}{x} = \\frac{\\Delta a}{a} + \\frac{\\Delta b}{b}$ — and a power $n$ multiplies its factor\u2019s fraction by $n$.',
    },
    { kind: 'heading', text: 'Powers Double the Damage' },
    { kind: 'para', text: "Powers are where error propagation begins to bite. Raising a quantity to a power multiplies its relative error by that power, because the quantity then appears in the product chain that many times over: squaring is nothing more than multiplying a number by itself, so its fractional sloppiness is counted twice. The formula book is full of such exponents waiting to amplify. Kinetic energy carries a squared speed, the area of a circle carries a squared radius, a volume carries a cubed edge, and the pendulum formula carries a squared period in its denominator. Each exponent is an amplifier, and a rough measurement sitting under a large exponent can wreck a calculation while looking perfectly innocent on its own line of the notebook. Whenever an exponent appears, stop and ask what it does to the percentage error before touching a calculator." },
    { kind: 'para', text: "Put the two rules together and any formula can be priced at a glance, link by link. Read the expression as a chain of plain factors and powers: a factor to the first power pays its relative error once, a squared factor pays twice, a cubed factor pays three times, and a factor under a square root pays half a time. Pure numbers, such as the $4\\pi^2$ in the pendulum formula or the one-half in kinetic energy, carry no error at all and pass straight through untouched. The two worked examples below show both faces of the pricing. The first shows a power doubling a percentage error until it consumes the whole result; the second shows a product of two lengths, each bringing its own fractional band to the area they create together." },
    {
      kind: 'example',
      title: 'Kinetic energy is twice as unsure as speed',
      steps: [
        "Kinetic energy is computed from $E = \\frac{1}{2} m v^2$, with the mass known exactly and the speed carrying a 50% error.",
        "Read the chain: the pure factor $\\frac{1}{2}$ and the exact mass contribute nothing at all, so the entire budget must come from the single speed link.",
        "The speed appears to the second power, so its exponent multiplies the contribution: 2 x 50% = 100%.",
        "The kinetic energy therefore carries a 100% error, as large as the value itself, and every unit of it was inherited from one rough factor sitting under a square.",
      ],
      answer: "Percentage error in $E$ is 100%, double the 50% error carried by $v$.",
    },
    {
      kind: 'example',
      title: 'The area of a rectangle from two banded sides',
      steps: [
        "The sides of a rectangle are measured as $(5.7 \\pm 0.1)\\ \\text{cm}$ and $(3.4 \\pm 0.2)\\ \\text{cm}$. The area is a product of two banded quantities, so relative errors will add.",
        "Central value first: $A = 5.7 \\times 3.4 = 19.38\\ \\text{cm}^2$, honestly rounded so that $A = 19.0\\ \\text{cm}^2$ keeps its last digit in the same decimal column as the uncertainty about to be found.",
        "Add the relative errors of the two sides: $\\frac{\\Delta A}{A} = \\frac{0.1}{5.7} + \\frac{0.2}{3.4} = 0.0764$.",
        "Scale the fraction up to the area itself: $\\Delta A = 19.0 \\times 0.0764 = 1.5\\ \\text{cm}^2$.",
        "Report $A = (19.0 \\pm 1.5)\\ \\text{cm}^2$. The shorter side, carrying the larger fractional error, supplied most of the width of that band.",
      ],
      answer: "$A = (19.0 \\pm 1.5)\\ \\text{cm}^2$.",
    },
    {
      kind: 'figure',
      caption: 'The two propagation branches: sums add absolute errors, products add relative errors.',
      svg: pf2DSvg(640, 340, 'A propagation map with a sum branch where absolute errors add and a product branch where relative errors add and powers multiply', [
        pf2DBox(210, 18, 220, 42, cD.panel, cD.orange),
        pf2DTxt(320, 45, 'measured chain', 14, cD.ink, 'middle', '700'),
        pf2DBox(90, 96, 120, 40, cD.faint, cD.tealInk),
        pf2DTxt(150, 121, '+/-', 14, cD.tealInk),
        pf2DBox(35, 172, 230, 40, cD.white, cD.tealInk),
        pf2DTxt(150, 197, 'absolute errors add', 13, cD.tealInk),
        pf2DBox(35, 268, 230, 40, cD.faint, cD.tealInk),
        pf2DTxt(150, 293, '37.7 +- 0.5 deg', 13, cD.tealInk),
        pf2DBox(430, 96, 120, 40, cD.panel2, cD.amber),
        pf2DTxt(490, 121, 'x or /', 14, cD.amber),
        pf2DBox(375, 160, 230, 34, cD.white, cD.amber),
        pf2DTxt(490, 182, 'relative errors add', 13, cD.amber),
        pf2DBox(375, 214, 230, 34, cD.panel2, cD.orange),
        pf2DTxt(490, 236, 'powers multiply', 13, cD.orange),
        pf2DBox(450, 268, 80, 40, cD.panel, cD.red),
        pf2DTxt(490, 293, '13%', 14, cD.red, 'middle', '700'),
        pf2DArrow(320, 60, 155, 94, cD.tealInk, 2.5),
        pf2DArrow(320, 60, 485, 94, cD.amber, 2.5),
        pf2DArrow(150, 136, 150, 170, cD.tealInk, 2.5),
        pf2DArrow(150, 212, 150, 266, cD.tealInk, 2.5),
        pf2DArrow(490, 136, 490, 158, cD.amber, 2.5),
        pf2DArrow(490, 194, 490, 212, cD.amber, 2.5),
        pf2DArrow(490, 248, 490, 266, cD.amber, 2.5),
      ]),
    },
    { kind: 'heading', text: 'The Full Chain: g from the Pendulum' },
    { kind: 'para', text: "Real formulas chain several operations at once, and the two rules are applied link by link along the chain until every measured quantity has paid its fair share. The classic laboratory chain is the pendulum determination of $g$: measure the length $l$ and the period $T$, then feed both into $g = \\frac{4\\pi^2 l}{T^2}$. The length enters as a plain factor in the numerator, so its relative error counts exactly once. The period enters squared and in the denominator, so its relative error counts twice, exactly as it would in a numerator; dividing by an uncertain square means paying for the square, not saving on it. Nothing else in the formula can err, because $4\\pi^2$ is a pure number with no band of its own. The final uncertainty in $g$ is therefore assembled from the two measured links alone, weighted precisely as the formula prescribes." },
    { kind: 'para', text: "The numbers of the standard experiment make the arithmetic gentle enough to do in the margin of a page. With $l = (1.00 \\pm 0.01)\\ \\text{m}$, the length link costs one part in a hundred. With $T = (2.00 \\pm 0.01)\\ \\text{s}$, the period link costs half a part in a hundred, and the square counts that half twice. The central value emerges as $g = 9.87\\ \\text{m/s}^2$, and the two percent error budget states exactly how much confidence that number deserves when it is written down. The walk below is the model answer for every 'find the percentage error in' question ever set on this topic, from board examinations to the toughest entrance papers, and its rhythm is worth memorising whole: central value, link-by-link budget, absolute error, final banded sentence." },
    {
      kind: 'example',
      title: 'The pendulum chain: from l and T to a banded g',
      steps: [
        "Assemble the central value: $g = \\frac{4\\pi^2 \\times 1.00}{(2.00)^2} = 9.87\\ \\text{m/s}^2$.",
        "Price the length link: $\\frac{\\Delta l}{l} = \\frac{0.01}{1.00} = 1\\%$, paid once because the length appears to the first power.",
        "Price the period link: $\\frac{\\Delta T}{T} = \\frac{0.01}{2.00} = 0.5\\%$, paid twice because the period is squared, a doubled half percent.",
        "Add the links: $\\frac{\\Delta g}{g} = 1\\% + 1\\% = 2\\%$, one percent from the length and one from the doubled period link.",
        "Convert to an absolute error: $\\Delta g = 9.87 \\times 0.02 = 0.2\\ \\text{m/s}^2$, rounded honestly to a single significant figure.",
        "Report $g = (9.87 \\pm 0.2)\\ \\text{m/s}^2$: the two measured links have priced the entire result at two percent.",
      ],
      answer: "$g = (9.87 \\pm 0.2)\\ \\text{m/s}^2$.",
    },
    { kind: 'callout', tone: 'exam', title: 'Error chains are the JEE/NEET staple', text: "Nearly every errors question in competitive papers is this chain wearing a thin disguise: a formula with one or two powers, two or three measured inputs, and a demand for either a percentage error or a final banded value. Train the reflexes until they are automatic. Plain factors count once, powers count by their exponent, denominators count exactly like numerators, and pure numbers count nothing at all. Markers expect the link-by-link budget to appear explicitly before any arithmetic, so write every addition down and let the structure of the chain do the arguing for you." },
    { kind: 'heading', text: 'The Certainty Ledger' },
    { kind: 'para', text: "Every chain has a weakest link, and error arithmetic finds it without mercy. When a speed is assembled as $v = \\frac{s}{t}$ from a distance measured to one percent and a time measured to twelve percent, the total bill is thirteen percent, and the time link utterly dominates it. Improving the distance measurement would not tighten the result in any meaningful way, because the stopwatch has already set the ceiling. This is the practical lesson of propagation, and it is worth more than all the formulas together: before polishing any single measurement, price the whole chain, identify the dominant link, and spend your care there. A loose stopwatch can drown a tape measure of flawless quality, and no amount of careful ranging will rescue a result whose weakest link was never the one being refined." },
    { kind: 'para', text: "Watch the ledger settle the concrete case. With $s = (40.0 \\pm 0.4)\\ \\text{m}$ and $t = (5.0 \\pm 0.6)\\ \\text{s}$, the central division gives $v = 8.0\\ \\text{m/s}$, and the budget assembles in a single line: $\\frac{\\Delta v}{v} = \\frac{0.4}{40.0} + \\frac{0.6}{5.0} = 1\\% + 12\\% = 13\\%$. The absolute error follows as $\\Delta v = 8.0 \\times 0.13 = 1.04\\ \\text{m/s}$, rounded so that the result reads $v = (8.0 \\pm 1.0)\\ \\text{m/s}$. Now read that final sentence as a ledger. Of the thirteen percent of the budget, one part came from the tape and twelve parts came from the watch, so the watch is where the next experimenter should spend an afternoon. That closing habit, quoting the best value, the band, and the knowledge of which link paid for it, is what the whole discipline of error analysis exists to produce." },
    { kind: 'para', text: "The propagation rules also rank your effort for you, and a wise experimenter reads the ranking before touching the apparatus. In the pendulum chain, the period appears squared, so one per cent of care spent on timing buys two per cent of accuracy in $g$, while the same per cent spent on the length buys only one. In the velocity chain of this lesson, the time measurement carried twelve times the fractional burden of the distance, so no number of careful paces along the corridor could rescue a sloppy stopwatch. This is the practical meaning of the rule that the highest-power quantity deserves the most careful measurement: design the experiment around the largest exponent, budget the patience accordingly, and never spend an hour improving a link that contributes one per cent while a squared link next to it leaks ten." },
    {
      kind: 'quiz',
      items: [
        {
          q: "A stopwatch reading is 1.35 s while the mean of the whole set is 1.33 s. The absolute error of this single reading is:",
          options: ['1.35 s', '1.33 s', '0.02 s', '0.015'],
          answer: 2,
          explain: "Absolute error is the magnitude of the gap between the reading and the accepted mean, here $|1.33 - 1.35| = 0.02$ s. It is a size, never negative, and it keeps the unit of the quantity; 0.015 is the relative error of the whole set, not this reading's gap.",
        },
        {
          q: "Two readings, 78.3 with uncertainty 0.3 and 40.6 with uncertainty 0.2, both in degrees, are subtracted to form a rise. The uncertainty of the rise is:",
          options: ['0.1 degrees', '0.3 degrees', '0.2 degrees', '0.5 degrees'],
          answer: 3,
          explain: "Subtracting values never subtracts their error bands. In the worst case the two true values sit at opposite ends of their bands, stretching the gap by both widths at once, so the absolute errors add: 0.3 + 0.2 = 0.5 degrees.",
        },
        {
          q: "In $E = \\frac{1}{2} m v^2$ the mass is known exactly but the speed carries a 50% error. The percentage error in the energy is:",
          options: ['100%', '50%', '0.5%', '2%'],
          answer: 0,
          explain: "The exponent multiplies the relative error, so the squared speed link contributes 2 x 50% = 100%. The factor of one half is a pure number and the exact mass adds nothing, leaving the kinetic energy as uncertain as its own value.",
        },
        {
          q: "For the result $a = (1.33 \\pm 0.02)\\ \\text{s}$, the relative error is:",
          options: ['0.02', '0.015', '1.5', '0.01'],
          answer: 1,
          explain: "The relative error is the absolute error divided by the mean, $\\frac{0.02}{1.33} = 0.015$. Multiplying by one hundred would give the percentage error of 1.5%, but the relative error itself is the bare fraction carried by the 0.02 s band.",
        },
        {
          q: "With $l = (1.00 \\pm 0.01)\\ \\text{m}$ and $T = (2.00 \\pm 0.01)\\ \\text{s}$ entered into $g = 4\\pi^2 l / T^2$, the percentage error in $g$ is:",
          options: ['1%', '0.5%', '13%', '2%'],
          answer: 3,
          explain: "The length link counts once at 1%, and the period link counts twice because of the square, giving 2 x 0.5% = 1%. Relative errors add along the chain, so the total is 2%; the pure number $4\\pi^2$ contributes nothing at all.",
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Graded exercises',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: "Define the absolute error of a single reading in one sentence, and then compute it for the first of the pinned stopwatch readings, 1.29 s, taking the mean 1.33 s as the accepted value.",
              solution: [
                "Definition: the absolute error of a reading is the magnitude of its gap from the accepted value, $\\Delta a_i = |a - a_i|$, a size that carries the unit of the quantity and is never negative.",
                "Substitute the reading and the accepted mean into the def: $\\Delta a_1 = |1.33 - 1.29|\\ \\text{s}$.",
                "The gap between the two numbers is 0.04 s, so the first pin sits four hundredths of a second away from the centre of the board.",
              ],
              answer: "The absolute error of the first reading is 0.04 s.",
            },
            {
              q: "A lab notebook records the final timing result as $a = (1.33 \\pm 0.02)\\ \\text{s}$. Name the quantity carried by the 0.02 s, and explain what the $\\pm$ sign tells a reader about the true value.",
              solution: [
                "The 0.02 s is the mean absolute error of the eight readings: the typical distance a single reading lands from the mean, averaged over the whole set.",
                "The $\\pm$ sign declares that the true value is expected to lie inside a band running from 1.31 s to 1.35 s, not at the single point 1.33 s.",
                "A reader is thus licensed to trust the mean to about two hundredths of a second, no further, which is exactly what the scatter of the raw pins supports.",
              ],
              answer: "Mean absolute error; the true value should lie within about 0.02 s of 1.33 s.",
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: "The scatter band shows five stopwatch timings of one pendulum swing: 2.63, 2.56, 2.42, 2.71 and 2.80 s. Taking the mean as 2.62 s, list the five absolute deviations, add them, and divide by the count of readings to obtain the mean absolute error.",
              solution: [
                "Each deviation is the gap from the mean: 0.01, 0.06, 0.20, 0.09 and 0.18 s. The far dot at 2.42 s sits 0.20 s to the left of centre, the widest gap on the board.",
                "Add the gaps: $\\text{sum} = 0.01 + 0.06 + 0.20 + 0.09 + 0.18 = 0.54\\ \\text{s}$.",
                "Divide by the count of readings: $\\frac{0.54}{5} = 0.108\\ \\text{s}$, the raw mean absolute error.",
                "Round honestly to 0.11 s and quote the band as $T = (2.62 \\pm 0.11)\\ \\text{s}$.",
              ],
              answer: "Mean absolute error 0.108 s, honestly reported as 0.11 s.",
              figures: [
                {
                  caption: 'The five period readings against their mean 2.62 s with the +-0.11 scatter band.',
                  svg: pf2DSvg(520, 190, 'Five period readings as dots with stems to the mean line at 2.62 s and a shaded band', [
                    `<rect x="168" y="50" width="215" height="90" fill="${cD.panel}"/>`,
                    pf2DLine(168, 50, 168, 140, cD.amber, 2, '6 4'),
                    pf2DLine(383, 50, 383, 140, cD.amber, 2, '6 4'),
                    pf2DLine(275, 50, 275, 140, cD.red, 3),
                    pf2DLine(80, 70, 275, 70, cD.amber, 2, '4 3'),
                    pf2DLine(216, 105, 275, 105, cD.amber, 2, '4 3'),
                    pf2DLine(275, 75, 285, 75, cD.amber, 2, '4 3'),
                    pf2DLine(275, 110, 363, 110, cD.amber, 2, '4 3'),
                    pf2DLine(275, 80, 451, 80, cD.amber, 2, '4 3'),
                    pf2DLine(50, 140, 505, 140, cD.ink, 2.5),
                    pf2DLine(60, 140, 60, 147, cD.ink, 2),
                    pf2DLine(158, 140, 158, 147, cD.ink, 2),
                    pf2DLine(256, 140, 256, 147, cD.ink, 2),
                    pf2DLine(353, 140, 353, 147, cD.ink, 2),
                    pf2DLine(451, 140, 451, 147, cD.ink, 2),
                    pf2DCircle(80, 70, 5, cD.teal, cD.white, 2),
                    pf2DCircle(216, 105, 5, cD.teal, cD.white, 2),
                    pf2DCircle(285, 75, 5, cD.teal, cD.white, 2),
                    pf2DCircle(363, 110, 5, cD.teal, cD.white, 2),
                    pf2DCircle(451, 80, 5, cD.teal, cD.white, 2),
                    pf2DTxt(275, 38, 'mean 2.62', 11, cD.red, 'middle', '700'),
                    pf2DTxt(80, 58, '2.42', 9, cD.tealInk),
                    pf2DTxt(216, 93, '2.56', 9, cD.tealInk),
                    pf2DTxt(293, 66, '2.63', 9, cD.tealInk, 'start'),
                    pf2DTxt(363, 98, '2.71', 9, cD.tealInk),
                    pf2DTxt(451, 68, '2.80', 9, cD.tealInk),
                    pf2DTxt(275, 130, '+-0.11', 12, cD.orange, 'middle', '700'),
                    pf2DTxt(60, 162, '2.40', 10, cD.ink, 'middle', '500'),
                    pf2DTxt(158, 162, '2.50', 10, cD.ink, 'middle', '500'),
                    pf2DTxt(256, 162, '2.60', 10, cD.ink, 'middle', '500'),
                    pf2DTxt(353, 162, '2.70', 10, cD.ink, 'middle', '500'),
                    pf2DTxt(451, 162, '2.80', 10, cD.ink, 'middle', '500'),
                    pf2DTxt(275, 182, 'period reading (s)', 10, cD.ink, 'middle', '500'),
                  ]),
                },
              ],
            },
            {
              q: "In the same five-timing data set, which single reading lies farthest from the mean 2.62 s, what is its absolute error, and what does that reading do to the mean absolute error of the set?",
              solution: [
                "Compare the five gaps from the mean: 0.01, 0.06, 0.20, 0.09 and 0.18 s.",
                "The largest gap belongs to the 2.42 s timing, whose absolute error is 0.20 s.",
                "Because the mean absolute error averages every gap equally, one wild reading drags the whole band wider; here it supplies 0.20 s of the 0.54 s total all on its own.",
              ],
              answer: "The 2.42 s reading, with absolute error 0.20 s; it widens the band for everyone.",
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: "For the pinned-reading result $a = (1.33 \\pm 0.02)\\ \\text{s}$, compute the relative error and the percentage error, and state in one line what each of the two numbers measures.",
              solution: [
                "Relative error divides the absolute error by the mean: $\\frac{\\Delta a}{\\bar{a}} = \\frac{0.02}{1.33} = 0.015$.",
                "It measures the uncertainty as a fraction of the quantity itself: the band is about fifteen thousandths of the value it qualifies.",
                "Percentage error multiplies the relative error by one hundred, giving 1.5%, which expresses the same information as so many parts of a hundred.",
              ],
              answer: "Relative error 0.015; percentage error 1.5%.",
            },
            {
              q: "A report quotes only the percentage error, 1.5%, on a mean value of 1.33 s. Reconstruct the absolute error that the reporter must have used, showing the two steps in reverse order.",
              solution: [
                "Percentage error is relative error times one hundred, so divide by one hundred first: the relative error is 0.015.",
                "Absolute error is relative error times the mean: $\\Delta a = 0.015 \\times 1.33\\ \\text{s}$.",
                "The product returns the mean absolute error 0.02 s, closing the loop from band back to fraction and back to band again.",
              ],
              answer: "The absolute error is 0.02 s.",
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: "A thermometer reads the hot bath as 78.3 degrees with an uncertainty of 0.3, and the cold start as 40.6 degrees with an uncertainty of 0.2. Find the temperature rise with its uncertainty, and write the standard-form result.",
              solution: [
                "Central value first: the rise is the difference of the two readings, 78.3 - 40.6 = 37.7 degrees.",
                "For any difference the worst-case rule adds the absolute errors: $\\Delta = 0.3 + 0.2 = 0.5$ degrees.",
                "Subtracting the values never subtracts the bands; the gap inherits the full width of both parent measurements.",
                "Report the rise as $(37.7 \\pm 0.5)$ degrees, a band wide enough to remind the reader that a small answer was built from two large ones.",
              ],
              answer: "Temperature rise $= (37.7 \\pm 0.5)$ degrees.",
            },
            {
              q: "A student claims that because the rise is a difference, the two uncertainties should be differenced as well, leaving a much thinner band. Identify the mistake and give the correct uncertainty.",
              solution: [
                "The mistake treats errors like the values themselves, as signed quantities that follow the arithmetic of the formula. Errors are widths of bands, and widths only ever accumulate.",
                "In the worst case the true warm reading sits at the bottom of its band while the true cold reading sits at the top of its own, and the true gap is stretched by both widths at once.",
                "The honest uncertainty is therefore $\\Delta = 0.3 + 0.2 = 0.5$ degrees, and the razor-thin band is wishful thinking that no repeated experiment would confirm.",
              ],
              answer: "The errors must be added, giving 0.5 degrees, never differenced.",
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: "The sides of a rectangle are measured as $(5.7 \\pm 0.1)\\ \\text{cm}$ and $(3.4 \\pm 0.2)\\ \\text{cm}$. Find the area with its uncertainty and report the result in standard form.",
              solution: [
                "Central value: $A = 5.7 \\times 3.4 = 19.38\\ \\text{cm}^2$, honestly rounded so that $A = 19.0\\ \\text{cm}^2$ keeps its last digit in the same decimal column as the uncertainty to come.",
                "For a product the relative errors add: $\\frac{\\Delta A}{A} = \\frac{0.1}{5.7} + \\frac{0.2}{3.4} = 0.0764$.",
                "Scale the fraction to the area: $\\Delta A = 19.0 \\times 0.0764 = 1.5\\ \\text{cm}^2$.",
                "Note that the shorter side, carrying the larger fractional error, dominates the budget despite being the smaller length.",
                "Report $A = (19.0 \\pm 1.5)\\ \\text{cm}^2$.",
              ],
              answer: "$A = (19.0 \\pm 1.5)\\ \\text{cm}^2$.",
            },
            {
              q: "On a sonometer the speed of the transverse wave on the wire is found from $v = 2 f l$, where the frequency $f = 325\\ \\text{Hz}$ is known exactly and the length $l$ carries an uncertainty of 0.002 m. Find the error in $v$ contributed by the length link alone.",
              solution: [
                "The pure factor 2 and the exact frequency 325 Hz carry no bands of their own, so every unit of uncertainty in $v$ arrives through the length.",
                "For a product whose other factors are exact, the error scales straight through: $\\Delta v = 2 f \\Delta l$.",
                "Substitute the numbers: $\\Delta v = 2 \\times 325 \\times 0.002 = 1.3\\ \\text{m/s}$.",
                "The result keeps the unit of a speed because a length error has been carried through an exact chain of factors, doubling with the leading 2 and scaling with the frequency.",
              ],
              answer: "$\\Delta v = 1.3\\ \\text{m/s}$, all of it from the length link.",
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: "In the pendulum determination of $g$, the length is $l = (1.00 \\pm 0.01)\\ \\text{m}$ and the period is $T = (2.00 \\pm 0.01)\\ \\text{s}$, entered into $g = \\frac{4\\pi^2 l}{T^2}$. Build the error budget link by link and report $g$ with its uncertainty.",
              solution: [
                "Central value: $g = \\frac{4\\pi^2 \\times 1.00}{(2.00)^2} = 9.87\\ \\text{m/s}^2$.",
                "Length link: $\\frac{\\Delta l}{l} = \\frac{0.01}{1.00} = 1\\%$, counted once because the length appears to the first power.",
                "Period link: $\\frac{\\Delta T}{T} = \\frac{0.01}{2.00} = 0.5\\%$, counted twice because the period is squared, contributing 2 x 0.5% = 1%.",
                "Add the links: $\\frac{\\Delta g}{g} = 2\\%$, so $\\Delta g = 9.87 \\times 0.02 = 0.2\\ \\text{m/s}^2$.",
                "Report $g = (9.87 \\pm 0.2)\\ \\text{m/s}^2$, the pure number $4\\pi^2$ having contributed nothing.",
              ],
              answer: "$g = (9.87 \\pm 0.2)\\ \\text{m/s}^2$.",
              figures: [
                {
                  caption: 'Error tree for the g-chain: the length link gives 1% and the squared period link gives 2 x 0.5%, totalling 2%.',
                  svg: pf2DSvg(520, 210, 'Error tree for the pendulum g formula with a length link of 1 percent and a squared period link of 2 x 0.5 percent totalling 2 percent', [
                    pf2DBox(130, 12, 260, 36, cD.panel, cD.orange),
                    pf2DTxt(260, 35, 'g = 4 pi^2 l / T^2', 13, cD.ink),
                    pf2DBox(40, 82, 130, 34, cD.faint, cD.tealInk),
                    pf2DTxt(105, 104, 'l: 1%', 13, cD.tealInk),
                    pf2DBox(310, 82, 170, 34, cD.panel2, cD.amber),
                    pf2DTxt(395, 104, 'T: 2 x 0.5%', 13, cD.amber),
                    pf2DBox(160, 158, 200, 36, cD.faint, cD.green),
                    pf2DTxt(260, 181, 'Delta g / g = 2%', 13, cD.ink),
                    pf2DArrow(260, 48, 108, 80, cD.tealInk, 2.5),
                    pf2DArrow(260, 48, 392, 80, cD.amber, 2.5),
                    pf2DArrow(105, 116, 222, 156, cD.tealInk, 2.5),
                    pf2DArrow(395, 116, 298, 156, cD.amber, 2.5),
                  ]),
                },
              ],
            },
            {
              q: "A sprint trial measures $s = (40.0 \\pm 0.4)\\ \\text{m}$ and $t = (5.0 \\pm 0.6)\\ \\text{s}$ and computes the speed as $v = \\frac{s}{t}$. Assemble the error budget, identify the dominant link, and report the speed honestly.",
              solution: [
                "Central value: $v = \\frac{40.0}{5.0} = 8.0\\ \\text{m/s}$.",
                "Relative budget: $\\frac{\\Delta v}{v} = \\frac{0.4}{40.0} + \\frac{0.6}{5.0} = 1\\% + 12\\% = 13\\%$.",
                "The time link dominates the budget completely; refining the tape measure would leave the total almost unchanged.",
                "Absolute error: $\\Delta v = 8.0 \\times 0.13 = 1.04\\ \\text{m/s}$, rounded so that $v = (8.0 \\pm 1.0)\\ \\text{m/s}$.",
              ],
              answer: "$v = (8.0 \\pm 1.0)\\ \\text{m/s}$, with the time link paying 12 of the 13 percent.",
            },
          ],
        },
      ],
    },
  ],
}


/* ================================================================== */
/* lesson 2.4 — from docs/research/pf-ch02-wip/part-pf205.ts */
/* ================================================================== */

/* part-pf205 — SEAT 205, lesson 2.5 'Checking of Connections' (PHYSICS RUN 4)
 * Helpers carry seat letter E; palette per SPEC_CORE. */

const cE = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fE = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const pf2ESvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pf2ETxt = (x: number, y: number, s: string, size = 13, color = cE.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${fE}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pf2ELine = (x1: number, y1: number, x2: number, y2: number, color = cE.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pf2EBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pf2ECircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pf2EArrow = (x1: number, y1: number, x2: number, y2: number, color = cE.ink, w = 2.5): string =>
  pf2ELine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

export const lessonPf205: Lesson = {
  id: 'pf-checking-of-connections',
  number: '2.5',
  title: 'Checking of Connections',
  concepts: ['dimensional correctness', 'homogeneity test', 'deriving relations', 'dimensionless constants', 'limitations of dimensional analysis', 'pendulum period'],
  objectives: [
    'Run the homogeneity test on any equation, term by term, and pronounce the correct verdict',
    'Explain why a pass is necessary but never sufficient, and recognize equations that pass while wrong',
    'Derive the pendulum period $T = K\\sqrt{l/g}$ and the spring period $T = K\\sqrt{m/k}$ by Rayleigh’s method of equating exponents',
    'State the limitations of dimensional analysis and judge when the method can and cannot settle a question',
  ],
  sources: ['cengage-p1-dimensions', 'byjus-dimensional-analysis'],
  blocks: [
    { kind: 'heading', text: 'The Gate That Cannot Lie' },
    { kind: 'para', text: 'Every equation in physics is a claim about connections, and connections between quantities obey one non-negotiable rule: only quantities of the same kind can be added, subtracted or set equal. You cannot add a length to a velocity, you cannot set a force equal to a mass, and you cannot subtract a time from an energy; the operations themselves refuse, the way grammar refuses a sentence with mismatched subjects. The cheapest referee of that rule is the homogeneity test, and it costs nothing but attention. Take the equation, split it into its terms, write the dimensional formula of each term, and ask a single question: do all the badges match? The test has no interest in the size of any quantity, only in its kind; it ignores whether a velocity is large or small and asks only whether it is a velocity at all. The principle of homogeneity, in the wording BYJU’S gives it, is that the dimensions of each term on both sides of the equation must be the same. If even one term wears a different badge, the equation is not a law awaiting better evidence — it is a sentence that cannot mean anything at all, however elegant it looks on the page. This lesson teaches the test first as a gate, then as a trap-detector, and finally as a tool that builds equations instead of merely judging them.' },
    { kind: 'para', text: 'The deep asymmetry of the test is what the rest of the lesson stands on. An equation that fails is dead, permanently and unappealably: no experiment, no ingenuity and no future revision can rescue it, because adding a length to a velocity is not difficult physics — it is meaningless arithmetic, undefined in every unit system at once. That finality is rare in physics, where almost every verdict arrives with error bars and exceptions; the homogeneity test shares its certainty with pure mathematics, because it audits meaning rather than measurement. An equation that passes, however, has earned nothing more than a hearing. It may still be wrong; a coefficient may be misplaced or a factor missing, and the gate will not stir, because pure numbers leave no dimensional trace. The test is therefore necessary but not sufficient: passing is a condition every true equation must meet, and failing is a verdict no false equation can escape. That one-way character is why this lesson calls the test a gate. A gate that cannot certify the innocent but stops the guilty with absolute authority is still a gate worth staffing, and every physicist staffs it daily — consciously in derivations, reflexively while reading. Learn to see the gate in every equation you meet, and you have learned the cheapest error trap in all of physics.' },
    { kind: 'para', text: 'Running the test is a mechanical craft, and mechanics should be rehearsed until they are boring. Write the equation. Split it into terms — every chunk separated by a plus or a minus sign, and each side taken as a whole. Expand each term into its powers of mass, length and time, using the dimensional formulas you already own: velocity wears $L T^{-1}$, acceleration wears $L T^{-2}$, force wears $M L T^{-2}$, energy wears $M L^{2}T^{-2}$. Compare the badges and pronounce the verdict, saying it in symbols — $[v] = [u] = [at] = [L T^{-1}]$ — rather than nodding at it silently. The whole audit takes seconds once the formulas are fluent, and it catches a remarkable share of everyday algebra damage: the dropped square, the symbol that migrated from numerator to denominator, the term copied in from a different problem. It catches professional damage too — a misprinted formula in a textbook, a garbled equation in a paper — which is why working scientists run the gate first and trust it completely, in exactly one direction. The three audits of the next section install the reflex; the traps that follow keep the reflex honest.' },
    { kind: 'callout', tone: 'definition', title: 'The principle of homogeneity — necessary, not sufficient', text: 'The dimensions of each term on both sides of a physically correct equation must be the same. An equation that violates this can never be right, whatever else is true; an equation that satisfies it is only a candidate, because dimensionless factors and constants pass the gate untouched. Homogeneity is the entry condition for truth, not truth itself — the gate every survivor must walk through, never the judge that crowns one. Every audit in this lesson is that sentence applied once per term; every derivation in the second half is that sentence run backwards, with the badges chosen first and the equation built to wear them.' },

    { kind: 'heading', text: 'Three Full Audits' },
    { kind: 'para', text: 'The first full audit takes the simplest equation of motion. Split $v = u + at$ into its three terms: the final velocity $v$, the initial velocity $u$, and the product $at$. Velocity is length per time, so $v$ and $u$ each wear the badge $L T^{-1}$ straight from the definition. Acceleration wears $L T^{-2}$, time wears $T$, and their product wears $L T^{-2} \\times T = L T^{-1}$. All three badges match, and the equation walks through the gate untouched. In the reference chapter’s own sequence of illustrations this same audit opens the applications of the method, and for good reason: it is short enough to hold in the mind entire, and it already contains the whole grammar — split, badge, compare, verdict. Notice carefully what the audit did not ask. It did not ask whether the motion is real, whether the acceleration is uniform, or whether a coefficient hides anywhere in the wiring. It asked only whether the sentence is grammatical in the language of dimensions — and it is. That grammatical check, repeated across every equation you will ever meet, is the entire craft of this lesson’s first half. The remaining audits add terms and squares, but the grammar never changes: split, badge, compare, verdict.' },
    { kind: 'para', text: 'The second audit adds one term and one invisible passenger. Split $s = ut + \\frac{1}{2}at^{2}$ into $s$, $ut$ and $\\frac{1}{2}at^{2}$. Displacement is a pure length, so $s$ wears $L$. Velocity times time wears $L T^{-1} \\times T = L$. The last term needs one extra beat of care: acceleration times time squared wears $L T^{-2} \\times T^{2} = L$, and the fraction $\\frac{1}{2}$ is a pure number — it carries no mass, no length and no time, and therefore wears no badge at all. Every term of the equation wears $L$; in symbols, $[ut] = [at^{2}] = [s] = L$, and the equation passes. Compare the two audits so far and a pattern appears: the first had three velocities, the second has three lengths, and in both the plus signs do the only work the gate can see. Multiplication mixes badges freely — a length times a time is a new quantity — but addition and subtraction demand identical badges on every side of the sign. Hold on to that fraction for a moment, because it is the most dangerous innocent in this chapter. A number that wears no badge cannot be seen by the gate, and an entire family of wrong equations will slip through exactly there, later in this lesson, wearing exactly that innocent face. The audit passed; the trap is armed.' },
    { kind: 'para', text: 'The third audit squares the stakes. Take $v^{2} = u^{2} + 2as$, the workhorse relation between speeds, acceleration and distance covered. Squaring a velocity squares its badge: $v^{2}$ and $u^{2}$ each wear $L^{2}T^{-2}$, and twice the product $as$ must wear the same badge or the equation dies at the door. The worked example below runs this audit line by line, and the figure beneath it draws the whole scene as a gate: three term-boxes approach the gatekeeper wearing matching badges and pass through, while one impostor term — the scaled product $[2as^{2}]$, wearing $[L^{3}T^{-2}]$ where $[L^{2}T^{-2}]$ is demanded — is stopped at the pillar and turned away. That picture is worth carrying in your head permanently, because it is exactly how examiners and journal referees actually think. They do not read an equation admiringly; they frisk it, term by term, looking for the one badge that does not match. Learn to frisk before they do. One habit completes the craft: state the badge of the left side first, before computing anything on the right, so the target is fixed by the physics rather than by whatever the algebra happens to produce.' },
    { kind: 'example', title: 'Audit of $v^{2} = u^{2} + 2as$', steps: [
      'Split the equation into its three terms: $v^{2}$ on the left, with $u^{2}$ and twice the product $as$ on the right. The gate frisks each term separately, and the left side sets the standard.',
      'Take the left side: $[v^{2}] = [L T^{-1}]^{2} = [L^{2}T^{-2}]$. This is the badge every other term must match.',
      'Take the second term: $[u^{2}] = [L T^{-1}]^{2} = [L^{2}T^{-2}]$ — a match.',
      'Take the third: $[2as] = [a][s] = [L T^{-2}][L] = [L^{2}T^{-2}]$ — and the factor of two, being a pure number, contributes nothing to the badge.',
      'Hence all three terms wear $[L^{2}T^{-2}]$, the badges match, and the equation passes the homogeneity gate — the three green lanes of the figure below. A wrong coefficient could hide here; a wrong badge could not.',
    ], answer: 'Passes: $[v^{2}] = [u^{2}] = [2as] = [L^{2}T^{-2}]$' },
    { kind: 'figure', caption: 'The gate audit of $v^{2} = u^{2} + 2as$: all three terms wear $[L^{2}T^{-2}]$ and pass the gatekeeper, while the impostor term $[2as^{2}]$ wears $[L^{3}T^{-2}]$ and is stopped at the pillar.', svg: pf2ESvg(640, 340, 'Gate audit of v2 = u2 + 2as: three terms pass wearing L2 T-2, one term 2 a s2 is rejected wearing L3 T-2', [
      pf2ETxt(320, 30, 'The Gate Audit: v2 = u2 + 2as', 17, cE.tealInk, 'middle', '700'),
      pf2ETxt(320, 52, 'every term must wear the same badge — a pass is necessary, a fail is final', 11.5, cE.ink, 'middle'),
      pf2EBox(232, 62, 176, 26, cE.panel, cE.amber, 6),
      pf2ETxt(320, 80, 'THE HOMOGENEITY GATE', 11, cE.amber, 'middle', '700'),
      pf2EBox(272, 94, 96, 20, cE.panel2, cE.amber, 4),
      pf2ETxt(320, 108, 'GATEKEEPER', 9.5, cE.amber, 'middle', '700'),
      pf2ELine(240, 114, 240, 318, cE.sep, 6),
      pf2ELine(400, 114, 400, 318, cE.sep, 6),
      // lane 1 — the term v2
      pf2EBox(36, 121, 152, 38, cE.paper, cE.tealInk, 6),
      pf2ETxt(50, 145, 'v2', 13.5, cE.ink, 'start', '700'),
      pf2ETxt(178, 145, '[L2 T-2]', 11.5, cE.tealInk, 'end'),
      pf2EArrow(194, 140, 436, 140, cE.mid, 2.5),
      pf2EBox(444, 125, 160, 30, cE.panel, cE.green, 6),
      pf2ETxt(524, 144, 'PASS — L2 T-2', 12, cE.green, 'middle', '700'),
      // lane 2 — the term u2
      pf2EBox(36, 167, 152, 38, cE.paper, cE.tealInk, 6),
      pf2ETxt(50, 191, 'u2', 13.5, cE.ink, 'start', '700'),
      pf2ETxt(178, 191, '[L2 T-2]', 11.5, cE.tealInk, 'end'),
      pf2EArrow(194, 186, 436, 186, cE.mid, 2.5),
      pf2EBox(444, 171, 160, 30, cE.panel, cE.green, 6),
      pf2ETxt(524, 190, 'PASS — L2 T-2', 12, cE.green, 'middle', '700'),
      // lane 3 — the term 2 a s
      pf2EBox(36, 213, 152, 38, cE.paper, cE.tealInk, 6),
      pf2ETxt(50, 237, '2 a s', 13.5, cE.ink, 'start', '700'),
      pf2ETxt(178, 237, '[L2 T-2]', 11.5, cE.tealInk, 'end'),
      pf2EArrow(194, 232, 436, 232, cE.mid, 2.5),
      pf2EBox(444, 217, 160, 30, cE.panel, cE.green, 6),
      pf2ETxt(524, 236, 'PASS — L2 T-2', 12, cE.green, 'middle', '700'),
      // the rejected impostor — 2 a s2 wearing L3 T-2
      pf2EBox(36, 279, 152, 38, cE.panel2, cE.red, 6),
      pf2ETxt(50, 303, '2 a s2', 13.5, cE.red, 'start', '700'),
      pf2ETxt(178, 303, '[L3 T-2]', 11.5, cE.red, 'end'),
      pf2EArrow(194, 298, 226, 298, cE.red, 2.5),
      pf2ELine(240, 275, 240, 321, cE.red, 6),
      pf2ELine(250, 284, 270, 308, cE.red, 3.5),
      pf2ELine(270, 284, 250, 308, cE.red, 3.5),
      pf2ETxt(40, 333, 'STOPPED AT THE GATE — its badge L3 T-2 is not L2 T-2', 10.5, cE.red, 'start'),
    ]) },
    { kind: 'example', title: 'Strike the dead: four candidates for a satellite’s period', steps: [
      'A satellite orbits a planet of mass $M$ at orbital radius $R$. Four candidates are proposed for the period: $\\sqrt{R^{3}/GM}$, $\\sqrt{GM/R^{3}}$, $\\sqrt{GM/R}$ and $\\sqrt{R/GM}$. Assemble the badges once: $[G] = [M^{-1}L^{3}T^{-2}]$, so $[GM] = [L^{3}T^{-2}]$.',
      'Check the first: $[R^{3}/GM] = [L^{3}]/[L^{3}T^{-2}] = [T^{2}]$, so $\\sqrt{R^{3}/GM}$ wears $[T]$ — a genuine time. Alive.',
      'Check the second: $[GM/R^{3}] = [T^{-2}]$, so its root wears $[T^{-1}]$ — a frequency, not a time. Dead.',
      'Check the third: $[GM/R] = [L^{2}T^{-2}]$, so $\\sqrt{GM/R}$ wears $[L T^{-1}]$ — the badge of a speed. Dead, though that very expression is famous as an orbital speed.',
      'Check the fourth: $[R/GM] = [L^{-2}T^{2}]$, so its root wears $[L^{-1}T]$ — the badge of nothing physical. Dead. Hence only the first candidate can stand — and the full theory of orbits confirms it, supplying $K = 2\\pi$ from mechanics rather than from dimensions.',
    ], answer: 'Only $\\sqrt{R^{3}/GM}$ survives; the other three are dimensionally dead' },

    { kind: 'heading', text: 'The Trap Family' },
    { kind: 'para', text: 'Now meet the family the gate cannot catch. Take the candidate $s = ut + at^{2}$ — the honest kinematic equation with its fraction quietly missing. Audit it exactly as trained: $s$ wears $L$; $ut$ wears $L$; $at^{2}$ wears $L T^{-2} \\times T^{2} = L$. Every badge matches, the gatekeeper waves all three terms through, and yet the equation is wrong — the true coefficient of the last term is one half, not one. The gate never saw the difference because one half is a dimensionless constant: it carries no powers of mass, length or time, so multiplying by it changes nothing a gatekeeper can measure. This is the founding member of the trap family: equations that pass the homogeneity test and are wrong anyway. The lesson to carve into memory is precise, and worth saying twice. The gate tests the shape of a connection; it never tests the numerical wiring inside that shape. Any equation that differs from a true one only by dimensionless factors will pass with the same innocent face. Notice, too, the practical reading of the trap: when a derived answer disagrees with a known result by a simple numerical factor — a factor of two, of four, of $\\pi$ squared — the badges are telling you the disagreement is real but lies outside their jurisdiction.' },
    { kind: 'para', text: 'The second trap hides inside functions. The sine, cosine, exponential and logarithm accept only pure numbers — arguments with no dimensions at all — because their very definitions are infinite sums of powers, and an infinite sum cannot add a length to its own square. So audit the argument before you audit anything else. In $\\sin(\\omega t)$, angular velocity wears $T^{-1}$ and time wears $T$, so the product $\\omega t$ is dimensionless — a pure number, exactly what the sine demands. The expression is admissible. But $\\sin(\\omega)$ alone is immediately suspicious: the argument wears $T^{-1}$, and no honest equation can feed a dimensioned quantity into a function that accepts only pure numbers. Somewhere a time is missing, and the dimensionless-argument rule has caught it before any physics was done. The same rule guards every function you will ever write: the pressure ratio inside a logarithm, the exponent in a decay $e^{-t/\\tau}$ — each argument must be able to stand at the gate wearing the empty badge of a pure number, or the equation is dead regardless of everything else. The rule even hands you a repair strategy: when an argument fails the dimensionless test, hunt for the quantity whose badge cancels the offender — the missing time beside a lone $\\omega$, the missing $\\tau$ beside a lone $t$ — and the connection usually heals itself.' },
    { kind: 'para', text: 'The third trap is the mirror image of the first, and it builds trust in the method instead of eroding it. Take $v = \\sqrt{2gh}$, the speed reached after falling from rest through a height $h$. Audit it: $[gh] = [L T^{-2}][L] = [L^{2}T^{-2}]$, so the square root wears $L T^{-1}$ — exactly the badge of a velocity — and the two under the root is dimensionless, invisible, and in this case genuinely correct. The equation passes the gate and is true. So the trap family teaches neither cynicism nor blind trust; it teaches a second question. After the gate says pass, ask: could a pure number be hiding here — a factor of two, a half, a $\\pi$, a constant $K$? The gate strikes the dead; only a derivation or an experiment certifies the living. The reference chapter’s own illustrations run exactly this double habit: $v = u + at$, $v^{2} - u^{2} = 2as$ and $s = ut + \\frac{1}{2}at^{2}$ each pass their audits, and the method is content to say that much and nothing more. That restraint is the method’s honesty: it reports exactly what the badges establish, no more, and hands the remainder to stronger tools.' },
    { kind: 'callout', tone: 'warn', title: 'The invisible one-half', text: 'The candidate $s = ut + at^{2}$ passes the homogeneity test — every term wears $L$ — and is wrong. The missing $\\frac{1}{2}$ is a dimensionless constant, and dimensionless constants are invisible to dimensional analysis. Any equation differing from a true one only by dimensionless factors passes this gate with the same innocent face: a pass is necessary, never sufficient. Examinations love this trap precisely because it separates students who audit from students who admire — the audit finds nothing wrong, and only the known physics does.' },
    { kind: 'terms', items: [
      { term: 'Homogeneity test', def: 'The check that the dimensions of each term on both sides of an equation are the same; the entry condition every correct physical equation must satisfy; failing it is final, and passing it is only permission to continue.' },
      { term: 'Dimensional correctness', def: 'The property of an equation whose every term carries the same dimensional formula; necessary for truth, never sufficient to prove it — the grammar of equations, violated by no true law yet satisfied by some false ones.' },
      { term: 'Dimensionless constant', def: 'A pure number — $\\pi$, $\\frac{1}{2}$, or the two in $v^{2} = u^{2} + 2as$ — that multiplies a term without changing its dimensions, and so passes the homogeneity gate unseen.' },
      { term: 'Dimensionless argument', def: 'A pure-number input to a function such as sine, cosine, exponential or logarithm; the product $\\omega t$ qualifies, while $\\omega$ alone does not.' },
      { term: 'Rayleigh’s method', def: 'The derivation technique that assumes a relation $T = K\\, m^{x} l^{y} g^{z}$ with a dimensionless $K$, then equates the powers of $M$, $L$ and $T$ to fix the exponents.' },
    ] },

    { kind: 'heading', text: 'Deriving Relations' },
    { kind: 'para', text: 'Everything so far has used dimensions as a filter, striking equations down. The method’s second career is generative: it can build relations nobody handed you. Suppose you had never seen the theory of the pendulum, and you wanted the period $T$ of a bob of mass $m$ hanging from a string of length $l$ in gravitational acceleration $g$. You do not know the equation — but you know something unshakable about its shape: whatever it is, its dimensions must balance. So assume the most general power-law form the ingredients allow, $T = K\\, m^{x} l^{y} g^{z}$, where $K$ is a dimensionless constant you cannot yet name and the exponents are yours to discover. Why a power law, and not something stranger? Because dimensional formulas are themselves powers of $M$, $L$ and $T$; any relation built from multiplied and divided quantities must reduce to powers, so the power-law guess is not really a guess at all — it is the most general form the badges permit. This single assumption converts a question about physics into a question about bookkeeping, and bookkeeping is what dimensional analysis does best. The figure at the end of this section draws the whole climb as a ladder: one assumption at the top, three exponent equations as the middle rungs, and a finished relation — with a number attached — at the bottom.' },
    { kind: 'para', text: 'The historian’s note belongs here, and it is kept deliberately short, to the method’s name. Assuming a power law and equating exponents is called Rayleigh’s method, and out of that habit grew the discipline now called dimensional analysis — the systematic use of the homogeneity principle not merely to check finished equations but to construct and constrain them before any experiment is funded. The method does not replace theory or experiment; it narrows the field that both must search, which is why it survives in every physicist’s toolkit alongside far heavier machinery. Its spirit is old and democratic: any student who can guess the relevant quantities and their badges can run it on the back of an envelope, and it has guided working scientists through fluids, sound and heat whenever the full equations were too hard to solve but the dimensions of the answer were known. The pendulum below is the classroom example of that research habit; the same ladder is climbed in laboratories every week, usually several times before lunch.' },
    { kind: 'derivation', title: 'The pendulum exponents by Rayleigh’s method', statement: 'Assume the period of a simple pendulum depends on the mass of the bob, the length of the string and the local gravitational acceleration as $T = K\\, m^{x} l^{y} g^{z}$ with a dimensionless $K$; the principle of homogeneity then forces the exponents $x$, $y$ and $z$, one per base quantity.', steps: [
      { label: 'Assume the general form', formula: 'T = K\\, m^{x} l^{y} g^{z}', explanation: '$K$ is a pure number with no dimensions; only $m$, $l$ and $g$ carry badges, so only they can constrain the exponents.' },
      { label: 'Badge the right side', formula: '[m^{x} l^{y} g^{z}] = [M^{x}L^{y+z}T^{-2z}]', explanation: 'Mass wears $M$; length wears $L$; gravitational acceleration wears $L T^{-2}$, so its length adds to the $y$ power and its time contributes $-2z$.' },
      { label: 'Badge the left side', formula: '[T] = [M^{0}L^{0}T^{1}]', explanation: 'A period is a time and nothing else — no mass, no length, exactly one power of time.' },
      { label: 'Equate the mass powers', formula: 'M: \\quad x = 0', explanation: 'The left side carries no mass, so the mass of the bob cannot enter the period at all — heavy and light bobs swing alike — a prediction, not an assumption; the badges forced it.' },
      { label: 'Equate the time powers', formula: 'T: \\quad -2z = 1 \\implies z = -\\tfrac{1}{2}', explanation: 'Gravity must sit in the denominator: stronger gravity makes quicker swings, and the badge forces the square root: the exponent $-\\frac{1}{2}$ is gravity sitting under a root in the denominator, written in the gate’s own language.' },
      { label: 'Equate the length powers and assemble', formula: 'L: \\quad y + z = 0 \\implies y = \\tfrac{1}{2}, \\qquad T = K\\sqrt{\\frac{l}{g}}', explanation: 'With $z = -\\frac{1}{2}$, the length balance forces $y = \\frac{1}{2}$, and the period takes its final shape — proportional to the square root of the length. The ladder is complete: three rungs of equating, one rung of assembling.' },
    ], result: 'The exponents are $x = 0$, $y = \\frac{1}{2}$, $z = -\\frac{1}{2}$, so $T = K\\sqrt{l/g}$ — the period depends on length and gravity only, and the mass of the bob never enters — the three exponents that every pendulum clock ever built silently comments on.' },
    { kind: 'figure', caption: 'Rayleigh’s ladder for the pendulum: the assumed form $T = K\\, m^{x} l^{y} g^{z}$ forces $x = 0$, $y = \\frac{1}{2}$, $z = -\\frac{1}{2}$, giving $T = K\\sqrt{l/g}$ and $T = 2.006\\ \\text{s}$ for a one-metre pendulum.', svg: pf2ESvg(620, 400, 'Pendulum derivation ladder: from T = K m^x l^y g^z through the exponent equations to T = K sqrt(l/g) and 2.006 seconds', [
      pf2ETxt(250, 26, 'The Pendulum Ladder', 16.5, cE.tealInk, 'middle', '700'),
      pf2ETxt(250, 46, 'Rayleigh’s method: assume, then equate exponents', 11, cE.ink, 'middle'),
      pf2ELine(88, 58, 88, 386, cE.sep, 4),
      pf2ELine(412, 58, 412, 386, cE.sep, 4),
      // rung 1 — the assumption
      pf2EBox(104, 60, 292, 34, cE.paper, cE.tealInk, 6),
      pf2ETxt(250, 82, 'T = K m^x l^y g^z', 13.5, cE.ink, 'middle', '700'),
      pf2EArrow(250, 96, 250, 112, cE.mid, 2.5),
      // rung 2 — the badge equation
      pf2EBox(104, 114, 292, 34, cE.panel, cE.tealInk, 6),
      pf2ETxt(250, 136, '[T] = M0 L0 T1 = Mx L(y+z) T-2z', 12.5, cE.tealInk, 'middle', '700'),
      pf2EArrow(250, 150, 250, 166, cE.mid, 2.5),
      // rung 3 — the three exponent equations
      pf2EBox(104, 168, 92, 32, cE.paper, cE.amber, 6),
      pf2ETxt(150, 189, 'M: x = 0', 12, cE.ink, 'middle', '700'),
      pf2EBox(202, 168, 100, 32, cE.paper, cE.amber, 6),
      pf2ETxt(252, 189, 'L: y + z = 0', 12, cE.ink, 'middle', '700'),
      pf2EBox(308, 168, 96, 32, cE.paper, cE.amber, 6),
      pf2ETxt(356, 189, 'T: -2z = 1', 12, cE.ink, 'middle', '700'),
      pf2EArrow(250, 202, 250, 218, cE.mid, 2.5),
      // rung 4 — the solved exponents
      pf2EBox(104, 220, 92, 32, cE.panel2, cE.green, 6),
      pf2ETxt(150, 241, 'x = 0', 12, cE.green, 'middle', '700'),
      pf2EBox(202, 220, 100, 32, cE.panel2, cE.green, 6),
      pf2ETxt(252, 241, 'y = 1/2', 12, cE.green, 'middle', '700'),
      pf2EBox(308, 220, 96, 32, cE.panel2, cE.green, 6),
      pf2ETxt(356, 241, 'z = -1/2', 12, cE.green, 'middle', '700'),
      pf2EArrow(250, 254, 250, 270, cE.mid, 2.5),
      // rung 5 — the derived form
      pf2EBox(104, 272, 292, 36, cE.panel, cE.tealInk, 6),
      pf2ETxt(250, 295, 'T = K sqrt(l / g)', 14, cE.tealInk, 'middle', '700'),
      pf2ETxt(250, 330, 'K = 2 pi — the part dimensions cannot give', 11, cE.amber, 'middle'),
      pf2ETxt(250, 354, 'T = 2 pi sqrt(1.00 / 9.81)', 12.5, cE.ink, 'middle', '700'),
      pf2ETxt(250, 378, 'T = 2.006 s for l = 1.00 m', 13, cE.green, 'middle', '700'),
      // the pendulum itself, at the right
      pf2ETxt(526, 26, 'a 1.00 m pendulum', 11, cE.tealInk, 'middle'),
      pf2ELine(466, 60, 586, 60, cE.ink, 3.5),
      pf2ELine(478, 60, 472, 52, cE.sep, 2),
      pf2ELine(500, 60, 494, 52, cE.sep, 2),
      pf2ELine(522, 60, 516, 52, cE.sep, 2),
      pf2ELine(544, 60, 538, 52, cE.sep, 2),
      pf2ELine(566, 60, 560, 52, cE.sep, 2),
      pf2ECircle(526, 66, 4.5, cE.ink),
      pf2ELine(526, 72, 526, 326, cE.mid, 1.5, '4 6'),
      pf2ELine(526, 66, 576, 336, cE.ink, 2.5),
      pf2ECircle(576, 340, 13, cE.teal, cE.tealInk, 2.5),
      pf2ETxt(542, 196, 'l', 13, cE.tealInk, 'middle', '700'),
      pf2EArrow(600, 240, 600, 296, cE.amber, 2.5),
      pf2ETxt(610, 272, 'g', 12.5, cE.amber, 'middle', '700'),
      pf2ETxt(526, 378, 'full swing: T = 2.006 s', 12, cE.green, 'middle', '700'),
    ]) },
    { kind: 'example', title: 'From the ladder to a number: the one-metre pendulum', steps: [
      'Take a pendulum of length $l = 1.00\\ \\text{m}$ swinging where the gravitational acceleration is $g = 9.81\\ \\text{m/s}^{2}$.',
      'The ladder gives $T = K\\sqrt{l/g}$ but leaves $K$ unnamed — the gate cannot manufacture constants. The full theory of the simple pendulum fixes $K = 2\\pi$.',
      'Now, substitute and evaluate: $T = 2\\pi\\sqrt{1.00/9.81} = 2\\pi \\times 0.3193 = 2.006\\ \\text{s}$.',
      'Hence a one-metre pendulum completes one full swing every 2.006 seconds — about one second per beat, which is why long-case clocks hang their pendulums near a metre. The badge of the answer is $[T]$, exactly as the ladder’s first rung demanded.',
    ], answer: '$T = 2\\pi\\sqrt{1.00/9.81} = 2.006\\ \\text{s}$' },

    { kind: 'heading', text: 'A Second Derivation: The Spring' },
    { kind: 'para', text: 'Run the same ladder on a different machine, and you will see the method is no pendulum trick. A mass $m$ hangs from a spring whose stiffness is measured by the spring constant $k$ — the force required per unit of stretch, so $[k] = [F]/[L] = [M T^{-2}]$. Ask what the period of oscillation $T$ can possibly depend on: the mass and the stiffness are the entire inventory, so assume $T = K\\, m^{x} k^{y}$ with $K$ dimensionless, exactly as before. Notice the economy of the move. We have written no force law, drawn no free-body diagram and solved no differential equation, yet the shape of the answer is already within reach — because whatever the mechanics turns out to be, the badges must balance at the end of it. Dimensional analysis is the physics of what must be true before any mechanism is chosen; the mechanism only decides the numbers that dimensions cannot see. This is the standard research sequence in miniature: list the ingredients, badge them, assume the power law, and let the gate write the exponents. The pendulum and the spring are the two classroom instances; the fluid and sound problems of research physics run the identical machinery with longer ingredient lists.' },
    { kind: 'para', text: 'The balance is two equations in two unknowns, and both equations come from the gate. The left side wears $M^{0}L^{0}T^{1}$. The right side wears $M^{x}$ from the mass and $M^{y}T^{-2y}$ from the spring constant. Matching the powers of mass gives $x + y = 0$; matching the powers of time gives $-2y = 1$, so $y = -\\frac{1}{2}$ and therefore $x = \\frac{1}{2}$. The period is $T = K\\, m^{1/2}k^{-1/2} = K\\sqrt{m/k}$. Read the physics straight off the exponents: a heavier mass oscillates more slowly, a stiffer spring more quickly, and the square roots are not decoration but the gate’s own signature on the result. As with the pendulum, the pure number $K$ is beyond dimensions — the full theory of the oscillator, like the pendulum’s, supplies $K = 2\\pi$, and the exercise set asks you to climb this ladder yourself with the balance table laid out rung by rung. Notice, finally, what the derivation never used: nothing about the spring except its badge, $[k] = [M T^{-2}]$ — the material and the construction enter only through the measured value of $k$.' },
    { kind: 'example', title: 'The spring period by Rayleigh’s method', steps: [
      'Assume the general form $T = K\\, m^{x} k^{y}$, where $K$ is dimensionless and $k$ is the spring constant with $[k] = [M T^{-2}]$.',
      'Badge both sides: $[T] = [M^{0}L^{0}T^{1}]$ while $[m^{x}k^{y}] = [M^{x}][M T^{-2}]^{y} = [M^{x+y}T^{-2y}]$.',
      'Equate powers: mass gives $x + y = 0$; time gives $-2y = 1$. So, $y = -\\frac{1}{2}$ and then $x = \\frac{1}{2}$.',
      'Hence $T = K\\, m^{1/2}k^{-1/2} = K\\sqrt{m/k}$ — dimensionally forced, with only the pure number $K$ left for theory to supply. Read the result as the pendulum’s twin: mass up, stiffness down, square roots everywhere — the gate’s signature, identical in both machines.',
    ], answer: '$x = \\frac{1}{2}$ and $y = -\\frac{1}{2}$, so $T = K\\sqrt{m/k}$' },

    { kind: 'heading', text: 'The Limitations Ledger' },
    { kind: 'para', text: 'An honest tool comes with an honest ledger of what it cannot do, and the first entry is already familiar: dimensionless constants are invisible. The method found $T = K\\sqrt{l/g}$ but could not name $K$; it can never distinguish $s = ut + \\frac{1}{2}at^{2}$ from the wrong $s = ut + at^{2}$. The second entry: the method cannot derive relations that involve trigonometric, exponential or logarithmic functions. It builds power laws, because powers are what dimensional formulas are made of; when the true law is a sine or an exponential — as it is in oscillations and decays — dimensions can police the argument but cannot construct the function. That is exactly why the dimensionless-argument rule exists: the gate guards what it cannot build. And the third entry is the subtlest of all: the gate is blind to the difference between scalars and vectors, because a badge records only the powers of $M$, $L$ and $T$ — never a direction, never a character. The ledger is short enough to memorise and sharp enough to matter: each entry is a place where a wrong answer can survive a dimensional audit, and knowing the entries is knowing where to send stronger tools.' },
    { kind: 'para', text: 'Consider the most famous pair of strangers with matching badges. Work is force times displacement; torque is force times lever arm. Work is a scalar, torque is a vector, and they are different physical quantities in every way except one: both wear $[M L^{2}T^{-2}]$. They pass each other through the gate wearing identical badges, and no dimensional audit on earth can tell them apart — a fact you can verify in one line, and a fact that should permanently retire the fantasy that dimensional correctness is a kind of truth. The fourth entry restates the gate’s one-way character with full generality: the method tells you whether an equation can hold, never the exact coefficients, and never whether it does hold. For every question the method settles, it leaves the numerical wiring — every factor of two, every $\\pi$ — to experiment or to a theory with real mechanics inside it. Keep the four entries together and they compose a single sentence: dimensional analysis constrains the powers, and everything else — constants, functions, directions, coefficients — lies beyond its reach.' },
    { kind: 'para', text: 'Read as a whole, the ledger is not an indictment; it is a job description. Dimensional analysis was never a proof machine. It is a filter and a generator — the cheapest possible filter of wrong equations, and a generator of candidate equations whose shape is forced before the first apparatus is built. In research practice the division of labour is sharp: a model that fails the gate dies at the desk; a model that passes earns a calculation; a calculation that survives earns an experiment. The BYJU’S register lists the same limits — invisible constants, functions beyond reach, scalars indistinguishable from vectors — and reaches the same verdict: the method is a first pass, not a last word. The professionals who use it best are precisely the ones who know exactly where its authority ends, and who pick up a different tool the moment that boundary is reached. This lesson’s ledger, learned now, is that map of boundaries.' },
    { kind: 'callout', tone: 'insight', title: 'The gate’s blind spot: work is not torque', text: 'Work and torque both wear $[M L^{2}T^{-2}]$ — one is a scalar, the other a vector, and homogeneity cannot see the difference. When two different physical quantities share a dimensional formula, no dimensional argument can ever distinguish them; that distinction belongs to mechanics, not to bookkeeping. The same blindness catches other pairs — energy density and pressure share $[M L^{-1}T^{-2}]$ — so the rule is general, not a quirk of one famous couple.' },

    { kind: 'heading', text: 'Reading Papers Like a Physicist' },
    { kind: 'para', text: 'This is where the lesson’s title cashes out. Checking the connections of an equation means running the gate as a reflex — the first pass over any formula you meet in a paper, a textbook or an examination. Read the equation term by term, badge by badge; if one badge disagrees with its neighbours, you have not found a subtlety, you have found a misprint or a mistake, and you can stop reading. The impostor term of the gate figure would be caught in exactly this pass: arriving in $[L^{3}T^{-2}]$ where $[L^{2}T^{-2}]$ is demanded, it announces itself to anyone who reads badges before admiring symbols. Working physicists report the same habit from daily practice — the fastest error a colleague can catch in a derivation is usually a dimensional one, which is why the gate is the first thing they run and the one thing they never argue with in the failing direction. Train it to reflex speed: badge the left side, badge each term of the right, compare — three beats, one verdict, no calculator.' },
    { kind: 'para', text: 'The second pass is the trap-hunt. After the gate says pass, look for the pure numbers that might be hiding: the missing half, the unnamed $K$, the dimensionless argument that keeps a sine honest. Ask what the equation claims beyond its badges, and who vouches for that extra claim — a derivation, a measurement, or nobody. Three passes, a few seconds each, and the equation has told you everything a bookkeeper can ever know about it. That is the whole craft of checking connections: dimensions first, constants second, physics third, in that order and never out of it. Master the order, and equations stop being things you memorize and become things you interrogate — and an interrogated equation, unlike a memorized one, can never surprise you in an examination hall or mislead you in a laboratory. The order matters because each pass is cheaper than the next: the gate costs seconds, the trap-hunt costs a minute, and only the third pass — the physics — ever costs real effort.' },
    { kind: 'callout', tone: 'exam', title: 'Strike the dead options first', text: 'In a multiple-choice question, audit the options dimensionally before doing any physics: options wearing the wrong badge for the asked quantity are dead and cannot be the answer. Striking two or three options this way turns a four-option question into a one-option formality — saving the examination minutes that the real physics then deserves. Practise the two-beat rhythm on every drill in the exercise set: badge the asked quantity, then strike every option wearing a different one.' },

    { kind: 'quiz', items: [
      { q: 'What does the principle of homogeneity state?', options: ['The dimensions of each term on both sides of the equation must be the same', 'Every term in the equation must have the same numerical value', 'Both sides of the equation must be measured in SI units only', 'Every constant appearing in a physical equation must be dimensionless'], answer: 0, explain: 'Homogeneity is a statement about dimensions, not about numbers or unit systems: each term on both sides must carry the same dimensional formula, so that only like quantities are added or equated. Numerical values may differ freely, any consistent unit system works, and dimensionless constants are perfectly legal — they simply pass the gate unseen. The numerical-value option confuses equality with identity, the SI option confuses dimensions with units, and while many constants are dimensionless, homogeneity demands none of it.' },
      { q: 'In the audit of $v^{2} = u^{2} + 2as$, what badge does every term wear?', options: ['$L T^{-1}$', '$L^{2}T^{-2}$', '$M L^{2}T^{-2}$', '$L^{2}T^{-1}$'], answer: 1, explain: 'Velocity wears $L T^{-1}$, so its square wears $L^{2}T^{-2}$; acceleration times displacement wears $L T^{-2} \\times L = L^{2}T^{-2}$; and the factor of two is dimensionless. Every term matches, so the equation passes. The badge $M L^{2}T^{-2}$ belongs to energy, while $L T^{-1}$ is the badge of velocity itself. Run the audit in the fixed order — left side first, then each right-hand term — and the match is mechanical.' },
      { q: 'The pendulum derivation $T = K\\, m^{x} l^{y} g^{z}$ ends with which exponents?', options: ['$x = 1$, $y = 0$, $z = -1$', '$x = \\frac{1}{2}$, $y = \\frac{1}{2}$, $z = -1$', '$x = 0$, $y = \\frac{1}{2}$, $z = -\\frac{1}{2}$', '$x = 0$, $y = 1$, $z = -2$'], answer: 2, explain: 'Equating badges, $[M^{0}L^{0}T^{1}] = [M^{x}L^{y+z}T^{-2z}]$ gives $x = 0$ from mass, $-2z = 1$ so $z = -\\frac{1}{2}$ from time, and $y + z = 0$ so $y = \\frac{1}{2}$ from length. Hence $T = K\\sqrt{l/g}$ — the mass of the bob never enters the period. Each base quantity contributes exactly one equation, so the three rungs of the ladder fix all three exponents with nothing left over.' },
      { q: 'The candidate $s = ut + at^{2}$ passes the homogeneity gate but is wrong. Why did the gate not catch it?', options: ['The missing $\\frac{1}{2}$ is a dimensionless constant, and dimensionless constants are invisible to the gate', 'The gate can only check equations that have exactly two terms', 'The equation is actually correct and the textbooks are wrong', 'The term $at^{2}$ is itself dimensionless, so nothing needed checking'], answer: 0, explain: 'Every term of the candidate wears $L$, so the audit passes; but the true coefficient of $at^{2}$ is one half, and a pure number changes no dimensions. The gate certifies shapes, not numerical wiring — which is exactly why a pass is necessary but never sufficient. The two-term option fails on the facts — the equation has three terms — and the last option fails on badges, since $[at^{2}] = [L]$ is a length, not a pure number.' },
      { q: 'Which of the following is a genuine limitation of dimensional analysis?', options: ['It cannot check equations written in CGS units', 'It cannot compare the dimensions of two masses', 'It always supplies the exact numerical constant in a derived relation', 'It cannot distinguish work from torque, since both wear $M L^{2}T^{-2}$'], answer: 3, explain: 'Work is force times displacement and torque is force times lever arm; both carry $[M L^{2}T^{-2}]$, so homogeneity is blind to their difference — one a scalar, the other a vector. The method works in any consistent unit system, compares dimensions freely, and never supplies numerical constants such as $K$. The unit-system option fails because homogeneity holds in any consistent system, and the comparison option fails because dimensions compare exactly as they check.' },
    ] },

    { kind: 'exercises', title: 'Graded exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Audit the equation of motion $v = u + at$: state the badge of each term and the verdict.', solution: ['Split the equation into its three terms: $v$, $u$ and $at$.', 'Take the velocities first: $[v] = [u] = [L T^{-1}]$.', 'Check the last term: $[at] = [L T^{-2}][T] = [L T^{-1}]$ — a match.', 'So, all three terms wear the same badge.', 'Hence the equation passes the homogeneity gate — and the grammar shows why: the plus signs demanded identical badges, and the badges obliged.'], answer: 'Passes: every term wears $[L T^{-1}]$' },
        { q: 'What single badge is worn by every term of $s = ut + \\frac{1}{2}at^{2}$?', solution: ['Split the equation into $s$, $ut$ and $\\frac{1}{2}at^{2}$; the fraction is a pure number and wears nothing.', 'Take the displacement: $[s] = [L]$.', 'Check the middle term: $[ut] = [L T^{-1}][T] = [L]$.', 'Now, the last term: $[at^{2}] = [L T^{-2}][T^{2}] = [L]$.', 'Hence every term wears the length badge — pinned as $[ut] = [at^{2}] = [s] = L$ — and the fraction $\\frac{1}{2}$ changed nothing, since it wears no badge at all.'], answer: 'Every term wears $[L]$' },
      ] },
      { level: 'L2', questions: [
        { q: 'Test the candidate $v = \\sqrt{2gh}$, the speed gained in falling from rest through a height $h$.', solution: ['Take the product under the root: $[gh] = [L T^{-2}][L] = [L^{2}T^{-2}]$.', 'Now, the square root wears $[L T^{-1}]$ — exactly the badge of a velocity.', 'Check the factor of two: a pure number, contributing nothing to the badge.', 'So, the candidate passes the gate.', 'Hence it survives — and here the hidden dimensionless constant is genuinely correct, which is why the gate stays silent about the two: dimensions never vouch for pure numbers.'], answer: 'Passes: $[\\sqrt{2gh}] = [L T^{-1}] = [v]$' },
        { q: 'Audit the mass–energy relation $E = mc^{2}$.', solution: ['Take the speed of light: $[c] = [L T^{-1}]$, so $[c^{2}] = [L^{2}T^{-2}]$.', 'Now, badge the right side: $[mc^{2}] = [M][L^{2}T^{-2}] = [M L^{2}T^{-2}]$.', 'Check the left side: $[E] = [M L^{2}T^{-2}]$ — the badge of energy.', 'So, both sides wear identical badges.', 'Hence the relation passes: $[E] = [mc^{2}] = M L^{2}T^{-2}$ — relativity’s most famous equation is grammatical in the language of dimensions.'], answer: 'Passes: $[E] = [mc^{2}] = [M L^{2}T^{-2}]$' },
      ] },
      { level: 'L3', questions: [
        { q: 'Explain precisely why $s = ut + at^{2}$ passes the homogeneity test even though it is not the correct kinematic equation.', solution: ['Split the candidate into $s$, $ut$ and $at^{2}$.', 'Check the badges: $[s] = [L]$, $[ut] = [L]$ and $[at^{2}] = [L T^{-2}][T^{2}] = [L]$ — all match.', 'So, the gate waves it through; yet the true coefficient of the last term is $\\frac{1}{2}$, not one.', 'Now, ask the second question: the difference is a pure number, and pure numbers wear no badge.', 'Hence the verdict splits: dimensionally alive, physically dead — the trap family in one line, invisible to dimensions because the gate tests shape, not numerical wiring.'], answer: 'All terms wear $[L]$, but the missing $\\frac{1}{2}$ is dimensionless and passes unseen' },
        { q: 'Audit the candidate $v = u + as$ term by term, and give the verdict.', solution: ['Split the candidate into $v$, $u$ and $as$; the target badge is $[v] = [L T^{-1}]$.', 'Check the term $u$: it wears $[L T^{-1}]$ — a match, so this term passes.', 'Now, check the term $as$: $[as] = [L T^{-2}][L] = [L^{2}T^{-2}]$ — not $[L T^{-1}]$.', 'So, one term is dimensionally dead, as the strip below shows.', 'Hence the whole equation is dead at the gate: one wrong badge kills the connection, and nothing downstream of that term can repair it.'], answer: 'Fails: $[as] = [L^{2}T^{-2}] \\ne [L T^{-1}]$', figures: [{ caption: 'Gate-audit strip for $v = u + as$: the term $u$ passes wearing $[L T^{-1}]$, the term $as$ arrives wearing $[L^{2}T^{-2}]$ and is stopped — one dead term kills the equation.', svg: pf2ESvg(560, 150, 'Gate audit strip for the candidate v = u + a s: term u passes, term a s is stopped', [
          pf2ETxt(280, 24, 'Gate-audit strip: v = u + a s', 13, cE.tealInk, 'middle', '700'),
          pf2EBox(30, 44, 140, 34, cE.paper, cE.tealInk, 6),
          pf2ETxt(44, 66, 'u', 12.5, cE.ink, 'start', '700'),
          pf2ETxt(162, 66, '[L T-1]', 11, cE.tealInk, 'end'),
          pf2EArrow(178, 61, 330, 61, cE.mid, 2.5),
          pf2EBox(340, 46, 190, 30, cE.panel, cE.green, 6),
          pf2ETxt(435, 66, 'PASS — matches [v]', 12, cE.green, 'middle', '700'),
          pf2EBox(30, 94, 140, 34, cE.panel2, cE.red, 6),
          pf2ETxt(44, 116, 'a s', 12.5, cE.red, 'start', '700'),
          pf2ETxt(162, 116, '[L2 T-2]', 11, cE.red, 'end'),
          pf2EArrow(178, 111, 238, 111, cE.red, 2.5),
          pf2ELine(252, 94, 252, 130, cE.red, 5),
          pf2ELine(262, 100, 282, 122, cE.red, 3.5),
          pf2ELine(282, 100, 262, 122, cE.red, 3.5),
          pf2ETxt(296, 108, 'DEAD: [v] is L T-1,', 11, cE.red, 'start', '700'),
          pf2ETxt(296, 124, 'and a s brings L2 T-2', 10.5, cE.red, 'start'),
          pf2ETxt(280, 144, 'one dead term kills the whole equation', 10.5, cE.amber, 'middle'),
        ]) }] },
      ] },
      { level: 'L4', questions: [
        { q: 'A satellite orbits a planet of mass $M$ at orbital radius $R$. Strike the dimensionally dead candidates for its period: $\\sqrt{R^{3}/GM}$, $\\sqrt{GM/R^{3}}$, $\\sqrt{GM/R}$ and $\\sqrt{R/GM}$.', solution: ['Assemble the badges once: $[G] = [M^{-1}L^{3}T^{-2}]$, so $[GM] = [L^{3}T^{-2}]$.', 'Check $\\sqrt{R^{3}/GM}$: $[R^{3}/GM] = [T^{2}]$, so it wears $[T]$ — alive.', 'Now, $\\sqrt{GM/R^{3}}$ wears $[T^{-1}]$ — a frequency, dead; and $\\sqrt{GM/R}$ wears $[L T^{-1}]$ — the badge of a speed, dead.', 'Check $\\sqrt{R/GM}$: it wears $[L^{-1}T]$ — the badge of nothing physical, dead.', 'Hence only the first candidate survives the gate — badge once, strike three times, and the multiple-choice question answers itself.'], answer: 'Only $\\sqrt{R^{3}/GM}$ survives; the other three are dimensionally dead' },
        { q: 'Which is admissible in a physical equation: $\\sin(\\omega t)$ or $\\sin(\\omega)$? Give the reason in terms of badges.', solution: ['Take the badge of angular velocity: $[\\omega] = [T^{-1}]$.', 'Check the product $\\omega t$: $[T^{-1}][T]$ is dimensionless — the sine receives a pure number. Admissible.', 'Now, check $\\omega$ alone: it wears $[T^{-1}]$, and a function argument must be dimensionless.', 'So, $\\sin(\\omega)$ is suspicious — a time is missing from the connection.', 'Hence only $\\sin(\\omega t)$ may stand; the argument rule is a gate inside the gate, catching the error before any physics is done.'], answer: '$\\sin(\\omega t)$ only — its argument is dimensionless' },
      ] },
      { level: 'L5', questions: [
        { q: 'Derive the period of a mass $m$ on a spring of constant $k$ (with $[k] = [M T^{-2}]$) by Rayleigh’s method, presenting the exponent balance.', solution: ['Assume the general form $T = K\\, m^{x} k^{y}$ with a dimensionless $K$.', 'Badge both sides: $[T] = [M^{0}L^{0}T^{1}]$ and $[m^{x}k^{y}] = [M^{x+y}T^{-2y}]$.', 'Equate the mass powers: $x + y = 0$.', 'Now, equate the time powers: $-2y = 1$, so $y = -\\frac{1}{2}$ and then $x = \\frac{1}{2}$ — the table below lays out the balance.', 'Hence $T = K\\, m^{1/2}k^{-1/2} = K\\sqrt{m/k}$ — the two rungs of the table pinned both exponents between them.'], answer: '$x = \\frac{1}{2}$ and $y = -\\frac{1}{2}$, so $T = K\\sqrt{m/k}$', figures: [{ caption: 'Exponent-balance table for the spring derivation: the mass row forces $x + y = 0$, the time row forces $-2y = 1$, and together they pin $x = \\frac{1}{2}$ and $y = -\\frac{1}{2}$.', svg: pf2ESvg(560, 190, 'Exponent balance table for the spring derivation T = K m^x k^y', [
          pf2ETxt(280, 24, 'Exponent balance: T = K m^x k^y', 13, cE.tealInk, 'middle', '700'),
          pf2EBox(40, 40, 480, 26, cE.panel, cE.amber, 4),
          pf2ETxt(105, 58, 'power', 11, cE.amber, 'middle', '700'),
          pf2ETxt(225, 58, 'from m^x', 11, cE.amber, 'middle', '700'),
          pf2ETxt(335, 58, 'from k^y', 11, cE.amber, 'middle', '700'),
          pf2ETxt(455, 58, 'balance', 11, cE.amber, 'middle', '700'),
          pf2EBox(40, 68, 480, 34, cE.paper, cE.sep, 4),
          pf2ETxt(105, 90, 'M', 12, cE.ink, 'middle', '700'),
          pf2ETxt(225, 90, 'x', 12, cE.ink, 'middle', '700'),
          pf2ETxt(335, 90, 'y', 12, cE.ink, 'middle', '700'),
          pf2ETxt(455, 90, 'x + y = 0', 12, cE.tealInk, 'middle', '700'),
          pf2EBox(40, 104, 480, 34, cE.paper, cE.sep, 4),
          pf2ETxt(105, 126, 'T', 12, cE.ink, 'middle', '700'),
          pf2ETxt(225, 126, '0', 12, cE.ink, 'middle', '700'),
          pf2ETxt(335, 126, '-2y', 12, cE.ink, 'middle', '700'),
          pf2ETxt(455, 126, '-2y = 1', 12, cE.tealInk, 'middle', '700'),
          pf2ELine(170, 40, 170, 138, cE.sep, 1.5),
          pf2ELine(280, 40, 280, 138, cE.sep, 1.5),
          pf2ELine(390, 40, 390, 138, cE.sep, 1.5),
          pf2EBox(40, 148, 480, 28, cE.panel2, cE.green, 4),
          pf2ETxt(280, 167, 'so y = -1/2, x = 1/2 and T = K sqrt(m/k)', 11.5, cE.green, 'middle', '700'),
        ]) }] },
        { q: 'Using $T = K\\sqrt{l/g}$ with the theory’s constant $K = 2\\pi$, compute the period of a pendulum of length $l = 1.00\\ \\text{m}$ where $g = 9.81\\ \\text{m/s}^{2}$.', solution: ['Take the derived form with the constant supplied: $T = 2\\pi\\sqrt{l/g}$.', 'Substitute the numbers: $T = 2\\pi\\sqrt{1.00/9.81}$.', 'Now, evaluate the root: $\\sqrt{1.00/9.81} = 0.3193$, so $T = 2\\pi \\times 0.3193 = 2.006$.', 'Check the badge of the answer: seconds, as a period must wear.', 'Hence $T = 2.006\\ \\text{s}$ — one full swing every 2.006 seconds, delivered by the ladder plus one theory-supplied constant.'], answer: '$T = 2\\pi\\sqrt{1.00/9.81} = 2.006\\ \\text{s}$' },
      ] },
      { level: 'L6', questions: [
        { q: 'Work and torque share the dimensional formula $[M L^{2}T^{-2}]$. What limitation of dimensional analysis does this expose, and what can still be done with such pairs?', solution: ['Take work: force times displacement, $[M L T^{-2}][L] = [M L^{2}T^{-2}]$.', 'Take torque: force times lever arm, $[M L T^{-2}][L] = [M L^{2}T^{-2}]$ — an identical badge.', 'So, no dimensional audit can tell the scalar from the vector; homogeneity is blind to character.', 'Now, what remains possible: each expression can still be checked for internal consistency, term against term.', 'Hence such pairs can be audited but never distinguished — the badge is shared, the physics is not, and the distinction belongs to mechanics, not to bookkeeping.'], answer: 'Scalar–vector blindness: homogeneity cannot distinguish work from torque' },
        { q: 'A student’s derived pendulum formula passes the homogeneity gate, yet the laboratory swing runs slower than the formula predicts. Where can the error live, given that the gate is satisfied?', solution: ['Recall the gate’s character first: passing is necessary, never sufficient.', 'Check the constant: dimensions fix only the exponents, so the pure number $K$ is beyond the gate — and $K = 2\\pi$ holds only for the ideal small-swing pendulum.', 'Now, consider the physics the gate cannot see: a wide swing arc, a string with mass, air drag — each changes the real period without breaking homogeneity.', 'So, no dimensional audit on earth can locate the discrepancy.', 'Hence the error lives exactly where dimensional analysis has no jurisdiction — in the dimensionless constants and the physical idealisations — and the student should suspect the idealisations before the algebra, since the algebra already passed its only audit.'], answer: 'In the dimensionless constant $K$ and the idealisations — everything the gate cannot see' },
      ] },
    ] },
  ],
}


/* ================================================================== */
/* lesson 2.5 — from docs/research/pf-ch02-wip/part-pf206.ts */
/* ================================================================== */

const cF = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fF = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const pf2FSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pf2FTxt = (x: number, y: number, s: string, size = 13, color = cF.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${fF}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pf2FLine = (x1: number, y1: number, x2: number, y2: number, color = cF.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pf2FBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pf2FCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pf2FArrow = (x1: number, y1: number, x2: number, y2: number, color = cF.ink, w = 2.5): string =>
  pf2FLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

// F1 — the constant machine: the 4-station pipeline, run on G (station boxes 137 wide, 20 px gaps)
const figF1: string = pf2FSvg(640, 340, 'The constant machine: a four-station pipeline that derives the dimensions and SI unit of G from the law of gravitation', [
  pf2FTxt(320, 30, 'The Constant Machine', 17, cF.tealInk, 'middle', '700'),
  pf2FTxt(320, 52, 'the same four stations find every constant — shown here for G', 12, cF.ink, 'middle', '400'),
  // station 1 — defining equation
  pf2FBox(16, 76, 137, 118, cF.paper, cF.tealInk, 10),
  pf2FCircle(84, 100, 11, cF.teal),
  pf2FTxt(84, 104, '1', 12, cF.white, 'middle', '700'),
  pf2FTxt(84, 128, 'DEFINING EQUATION', 9.5, cF.tealInk, 'middle', '700'),
  pf2FLine(30, 138, 139, 138, cF.sep, 1.5),
  pf2FTxt(84, 160, 'F = G m1 m2 / r2', 11.5, cF.ink),
  pf2FTxt(84, 182, 'the law that names G', 10, cF.mid),
  // station 2 — solve for the constant
  pf2FBox(173, 76, 137, 118, cF.paper, cF.tealInk, 10),
  pf2FCircle(241, 100, 11, cF.teal),
  pf2FTxt(241, 104, '2', 12, cF.white, 'middle', '700'),
  pf2FTxt(241, 128, 'SOLVE FOR IT', 9.5, cF.tealInk, 'middle', '700'),
  pf2FLine(187, 138, 296, 138, cF.sep, 1.5),
  pf2FTxt(241, 160, 'G = F r2 / m1 m2', 11.5, cF.ink),
  pf2FTxt(241, 182, 'G stands alone', 10, cF.mid),
  // station 3 — take dimensions
  pf2FBox(330, 76, 137, 118, cF.paper, cF.tealInk, 10),
  pf2FCircle(398, 100, 11, cF.teal),
  pf2FTxt(398, 104, '3', 12, cF.white, 'middle', '700'),
  pf2FTxt(398, 128, 'TAKE DIMENSIONS', 9.5, cF.tealInk, 'middle', '700'),
  pf2FLine(344, 138, 453, 138, cF.sep, 1.5),
  pf2FTxt(398, 160, '[F][r2] / [m1 m2]', 11, cF.ink),
  pf2FTxt(398, 182, 'pure M, L, T', 10, cF.mid),
  // station 4 — output badge
  pf2FBox(487, 76, 137, 118, cF.panel, cF.amber, 10),
  pf2FCircle(555, 100, 11, cF.amber),
  pf2FTxt(555, 104, '4', 12, cF.white, 'middle', '700'),
  pf2FTxt(555, 128, 'READ OFF UNITS', 9.5, cF.tealInk, 'middle', '700'),
  pf2FLine(501, 138, 610, 138, cF.sep, 1.5),
  pf2FTxt(555, 160, '[M-1 L3 T-2]', 13, cF.tealInk, 'middle', '700'),
  pf2FTxt(555, 182, 'm3 kg-1 s-2', 11.5, cF.ink),
  // pipeline arrows
  pf2FArrow(156, 135, 170, 135, cF.mid, 2.5),
  pf2FArrow(313, 135, 327, 135, cF.mid, 2.5),
  pf2FArrow(470, 135, 484, 135, cF.mid, 2.5),
  // exponent ledger
  pf2FBox(70, 210, 500, 52, cF.panel, cF.amber, 8),
  pf2FTxt(320, 230, 'EXPONENT LEDGER', 10, cF.amber, 'middle', '700'),
  pf2FTxt(170, 250, 'M: 1 - 2 = -1', 11, cF.ink),
  pf2FTxt(320, 250, 'L: 1 + 2 = 3', 11, cF.ink),
  pf2FTxt(470, 250, 'T: -2 unchanged', 11, cF.ink),
  // output pill with the pinned values
  pf2FBox(140, 280, 360, 48, cF.panel2, cF.orange, 24),
  pf2FTxt(320, 302, 'G = 6.67e-11 m3 kg-1 s-2 (SI)', 12.5, cF.orange, 'middle', '700'),
  pf2FTxt(320, 320, 'in CGS: 6.67e-8 cm3 g-1 s-2', 10, cF.ink),
])

// F2 — the constants gallery: one portrait frame, then six hung in two rows of three
const portF = (x: number, y: number, sym: string, symSize: number, name: string, dims: string, units: string, chip: string): string[] => [
  pf2FBox(x, y, 196, 152, cF.paper, cF.tealInk, 10),
  pf2FBox(x + 8, y + 8, 180, 136, cF.white, cF.sep, 6),
  pf2FCircle(x + 98, y + 38, 22, cF.panel, cF.tealInk, 2),
  pf2FTxt(x + 98, y + 38 + Math.round(symSize * 0.35), sym, symSize, cF.tealInk, 'middle', '700'),
  pf2FTxt(x + 98, y + 78, name, 11, cF.ink),
  pf2FTxt(x + 98, y + 99, dims, 12.5, cF.tealInk, 'middle', '700'),
  pf2FTxt(x + 98, y + 118, units, 11, cF.ink),
  pf2FBox(x + 18, y + 124, 160, 19, cF.panel2, cF.amber, 9),
  pf2FTxt(x + 98, y + 137, chip, 10, cF.amber, 'middle', '700'),
]

const figF2: string = pf2FSvg(640, 420, 'The constants gallery: six framed portraits of G, h, R, eta, spring constant k and sigma, each with dimensions, SI units and identity', [
  pf2FTxt(320, 28, 'The Constants Gallery', 17, cF.tealInk, 'middle', '700'),
  pf2FTxt(320, 50, 'six portraits — every frame earned by the same machine', 12, cF.ink, 'middle', '400'),
  ...portF(16, 66, 'G', 20, 'gravitational constant', '[M-1 L3 T-2]', 'm3 kg-1 s-2', 'G = 6.67e-11 SI (3 sf)'),
  ...portF(222, 66, 'h', 20, 'Planck constant', '[M L2 T-1]', 'kg m2 s-1 = J s', 'h = 6.62607015e-34 J s'),
  ...portF(428, 66, 'R', 20, 'gas constant', '[M L2 T-2 N-1 Th-1]', 'J mol-1 K-1', 'R = 8.314 J mol-1 K-1'),
  ...portF(16, 236, 'eta', 13, 'viscosity coefficient', '[M L-1 T-1]', 'Pa s = kg m-1 s-1', 'value tabulated per fluid'),
  ...portF(222, 236, 'k', 20, 'spring constant', '[M T-2]', 'N/m = kg s-2', 'one value per spring'),
  ...portF(428, 236, 'sigma', 12, 'Stefan-Boltzmann constant', '[M T-3 Th-4]', 'W m-2 K-4', 'same for all hot surfaces'),
])

// solution figure — the machine flow run on h (exercise L2)
const solFigH: string = pf2FSvg(560, 160, 'The constant machine run on Planck constant h: define, solve, take dimensions, output', [
  pf2FTxt(280, 24, 'The machine run on h', 13.5, cF.tealInk, 'middle', '700'),
  pf2FBox(10, 44, 116, 78, cF.paper, cF.tealInk, 8),
  pf2FTxt(68, 66, 'DEFINE', 10, cF.tealInk, 'middle', '700'),
  pf2FLine(18, 74, 118, 74, cF.sep, 1.5),
  pf2FTxt(68, 94, 'E = h nu', 12.5, cF.ink),
  pf2FTxt(68, 112, 'photon energy', 10, cF.mid),
  pf2FBox(150, 44, 116, 78, cF.paper, cF.tealInk, 8),
  pf2FTxt(208, 66, 'SOLVE', 10, cF.tealInk, 'middle', '700'),
  pf2FLine(158, 74, 258, 74, cF.sep, 1.5),
  pf2FTxt(208, 94, 'h = E / nu', 12.5, cF.ink),
  pf2FTxt(208, 112, 'isolate h', 10, cF.mid),
  pf2FBox(290, 44, 116, 78, cF.paper, cF.tealInk, 8),
  pf2FTxt(348, 66, 'DIMENSIONS', 10, cF.tealInk, 'middle', '700'),
  pf2FLine(298, 74, 398, 74, cF.sep, 1.5),
  pf2FTxt(348, 94, '[M L2 T-2]', 12, cF.ink),
  pf2FTxt(348, 112, 'divided by [T-1]', 10, cF.ink),
  pf2FBox(430, 44, 116, 78, cF.panel, cF.amber, 8),
  pf2FTxt(488, 66, 'OUTPUT', 10, cF.tealInk, 'middle', '700'),
  pf2FLine(438, 74, 538, 74, cF.sep, 1.5),
  pf2FTxt(488, 94, '[M L2 T-1]', 12.5, cF.tealInk, 'middle', '700'),
  pf2FTxt(488, 112, 'kg m2 s-1 = J s', 10, cF.ink),
  pf2FArrow(129, 83, 147, 83, cF.mid, 2.5),
  pf2FArrow(269, 83, 287, 83, cF.mid, 2.5),
  pf2FArrow(409, 83, 427, 83, cF.mid, 2.5),
  pf2FBox(100, 130, 360, 22, cF.panel2, cF.amber, 11),
  pf2FTxt(280, 145, 'h = 6.62607015e-34 J s — exact by SI definition', 11, cF.amber, 'middle', '700'),
])

// solution figure — a units-decomposition strip for eta (exercise L3)
const solFigEta: string = pf2FSvg(560, 160, 'Units decomposition strip for the viscosity unit Pa s: expand Pa, expand N, collect the base units', [
  pf2FTxt(280, 24, 'Decomposing the unit Pa s', 13.5, cF.tealInk, 'middle', '700'),
  pf2FBox(10, 44, 116, 78, cF.paper, cF.tealInk, 8),
  pf2FTxt(68, 66, 'START', 10, cF.tealInk, 'middle', '700'),
  pf2FLine(18, 74, 118, 74, cF.sep, 1.5),
  pf2FTxt(68, 94, 'Pa s', 13, cF.ink),
  pf2FTxt(68, 112, 'the given unit', 10, cF.mid),
  pf2FBox(150, 44, 116, 78, cF.paper, cF.tealInk, 8),
  pf2FTxt(208, 66, 'EXPAND Pa', 10, cF.tealInk, 'middle', '700'),
  pf2FLine(158, 74, 258, 74, cF.sep, 1.5),
  pf2FTxt(208, 94, 'N m-2 s', 13, cF.ink),
  pf2FTxt(208, 112, 'Pa = N / m2', 10, cF.ink),
  pf2FBox(290, 44, 116, 78, cF.paper, cF.tealInk, 8),
  pf2FTxt(348, 66, 'EXPAND N', 10, cF.tealInk, 'middle', '700'),
  pf2FLine(298, 74, 398, 74, cF.sep, 1.5),
  pf2FTxt(348, 94, 'kg m s-2', 13, cF.ink),
  pf2FTxt(348, 112, 'with m-2 s', 10, cF.ink),
  pf2FBox(430, 44, 116, 78, cF.panel, cF.amber, 8),
  pf2FTxt(488, 66, 'COLLECT', 10, cF.tealInk, 'middle', '700'),
  pf2FLine(438, 74, 538, 74, cF.sep, 1.5),
  pf2FTxt(488, 94, 'kg m-1 s-1', 12.5, cF.tealInk, 'middle', '700'),
  pf2FTxt(488, 112, 'base units', 10, cF.ink),
  pf2FArrow(129, 83, 147, 83, cF.mid, 2.5),
  pf2FArrow(269, 83, 287, 83, cF.mid, 2.5),
  pf2FArrow(409, 83, 427, 83, cF.mid, 2.5),
  pf2FBox(150, 130, 260, 22, cF.panel, cF.tealInk, 11),
  pf2FTxt(280, 145, '1 Pa s = 1 kg m-1 s-1', 11, cF.tealInk, 'middle', '700'),
])

export const lessonPf206: Lesson = {
  id: 'pf-dimensions-of-constants',
  number: '2.6',
  title: 'Methods to Find Dimensions of Physical Constant or Coefficients',
  concepts: ['dimensional constants', 'gravitational constant', 'Planck constant', 'coefficient of viscosity', 'gas constant', 'dimensionless constants'],
  objectives: [
    'Run the four-station constant machine: state the defining equation, solve for the constant, take the dimensions of the other side, read off the unit',
    'Derive the dimensional formulas of the gravitational constant, Planck\u2019s constant, the electrostatic constant, the gas constant and Boltzmann\u2019s constant',
    'Derive the dimensions of the coefficient family: viscosity, spring constant, surface tension and the Stefan-Boltzmann constant',
    'Distinguish dimensional constants from dimensionless ones such as pi, the one-half of kinematics and the coefficient of restitution',
    'Convert a constant between unit systems using its dimensions, as with G between CGS and SI, and explain why shared dimensions do not imply shared physics',
  ],
  sources: ['cengage-p1-dimensions', 'hrw-fop-measurement'],
  blocks: [
    { kind: 'heading', text: 'Constants Wear Dimensions Too' },
    { kind: 'para', text: 'The connection checks of lesson 2.5 ended with a quiet confession: every law we tested carried a letter the check itself could not explain. Gravitation carries $G$, the quantum world carries $h$, the gas laws carry $R$, a viscous fluid carries $\\eta$ and a stretched spring carries its own $k$. These letters behave like numbers in algebra, but in physics they are quantities: each one wears a unit, and each unit decomposes into the base dimensions of the census in lesson 2.1. Asking for the dimensions of a constant is therefore a perfectly ordinary question, as ordinary as asking for the dimensions of force, and it has a perfectly mechanical answer. This lesson installs that answer as a machine with four stations, then runs the machine across the whole collection of famous constants, from the gravitational $G$ to the Stefan-Boltzmann $\\sigma$. By the end, the reader should be able to process any constant on sight, and to say precisely why a few famous constants refuse to be processed at all. The method also settles a practical worry: constants look exotic because their units are unfamiliar, and the fastest cure for an unfamiliar unit is to rebuild it from its defining law, which is exactly what the machine does.' },
    { kind: 'para', text: 'Why do constants exist at all? Because a law links quantities of different kinds, and the two sides must still balance dimensionally. Newton\u2019s gravitation reads $F = G\\,\\dfrac{m_{1}m_{2}}{r^{2}}$: the left side is a force with $[M^{1}L^{1}T^{-2}]$, while the bare right side $\\dfrac{m_{1}m_{2}}{r^{2}}$ carries $[M^{2}L^{-2}]$ — the wrong shape entirely. Something must absorb the difference, and that something is $G$. Multiply the bare right side by $[M^{-1}L^{3}T^{-2}]$ and the books balance: mass falls from two powers to one, length climbs from minus two to plus one, and time keeps its minus two. The constant of a law is its exchange rate, the dimensional currency that makes a trade between unlike quantities fair. The same bookkeeping explains every constant that follows: each one is the dimensional difference between the two sides of a law, written as a quantity and priced by measurement. Notice the direction of the logic: the law comes first, the constant second, and an experiment that measures the law delivers the constant as a by-product — nobody ever measures a constant in the abstract.' },
    { kind: 'para', text: 'The method itself deserves to be stated as a procedure, because its uniformity is its power. First, find the defining equation — the law in which the constant appears, such as $E = h\\nu$ for Planck\u2019s constant. Second, solve that equation for the constant, so it stands alone on one side. Third, take the dimensions of the other side, using the census of dimensions already built. Fourth, read off the unit that those dimensions dictate. Four stations, in the same order, every single time. The machine\u2019s one demand is honest input: dimensions come from laws, not from names, and a constant whose defining equation you do not know cannot be processed at all. The sections below run the machine on gravitation, on the quantum pair, on the thermal pair and on the coefficient family, then gather the results into a gallery, meet the dimensionless elite that no machine can touch, and close the chapter. Keep the four stations in view as you read: every derivation below is annotated with the station it is passing through, so the recipe repeats until it is impossible to forget.' },
    { kind: 'callout', tone: 'definition', title: 'Dimensional constant', text: 'A dimensional constant is a constant of physics whose dimensional formula is anything other than the empty $[M^{0}L^{0}T^{0}]$ — it carries units, so its numerical value depends on the system of units chosen. The gravitational constant wears $[M^{-1}L^{3}T^{-2}]$, Planck\u2019s constant wears $[M^{1}L^{2}T^{-1}]$ and the gas constant wears $[M^{1}L^{2}T^{-2}N^{-1}\\Theta^{-1}]$. Swap kilograms for grams and the number attached to $G$ shifts by three orders of magnitude while the physics stands perfectly still. Constants of the second class — the dimensionless ones — are pure numbers, identical in every unit system, and no run of this lesson\u2019s machine can find them. The test is mechanical and worth memorising: substitute the constant into its defining equation and ask what dimensions the other symbols supply; if the answer is anything but empty, the constant is dimensional.' },

    { kind: 'heading', text: 'The Machine' },
    { kind: 'para', text: 'Figure 1 draws the machine as a pipeline of four stations. Station one receives the defining equation and does nothing else with it; station two rearranges the equation until the constant stands alone on the left; station three replaces every symbol on the right by its dimensions and multiplies the powers together; station four translates the resulting dimensional formula into a unit by writing kg for $[M]$, m for $[L]$ and s for $[T]$. The pipeline is worth staring at once, because afterwards you can run it with your eyes closed: the stations never change, only the law fed into the first one does. Station three is where the census of lesson 2.1 earns its keep — every substitution there is a line from that census. Notice also what the machine does not do: it does not produce numerical values. The value of $G$ comes from experiment; the machine produces only the shape $[M^{-1}L^{3}T^{-2}]$ that any experiment\u2019s answer must wear. One more habit belongs in the routine: write the dimensional formula before touching any number, because the formula is what survives changes of units, systems and even centuries of notation.' },
    { kind: 'para', text: 'The first full run uses the oldest of the constants. Newton\u2019s law of gravitation, $F = G\\,\\dfrac{m_{1}m_{2}}{r^{2}}$, defines $G$ completely, and the derivation below walks all four stations for it. The payoff is the pair of results every textbook quotes: the dimensional formula $[M^{-1}L^{3}T^{-2}]$ and the SI unit $\\text{m}^{3}\\ \\text{kg}^{-1}\\ \\text{s}^{-2}$. The measured value in those units is $G = 6.67 \\times 10^{-11}\\ \\text{m}^{3}\\ \\text{kg}^{-1}\\ \\text{s}^{-2}$, honest to three significant figures — a small number, which is why gravity between laboratory-sized objects is so hard to measure. Lesson 2.2\u2019s conversion gate walked this same constant between systems; here the walk takes one line, because the dimensions now do the bookkeeping: the CGS value $G = 6.67 \\times 10^{-8}$ becomes the SI value $G = 6.67 \\times 10^{-11}$ with no physics changed at all. The three significant figures are not a rounding whim: they are the honest width of everything that laboratory gravity measurements have managed so far, a humility that the exactness of $h$ will make vivid by contrast in the next section.' },
    { kind: 'figure', caption: 'The constant machine: four stations turn Newton\u2019s gravitation law into the dimensions and SI unit of G, with the exponent ledger and the pinned values below.', svg: figF1 },
    { kind: 'derivation', title: 'Running the machine on the gravitational constant', statement: 'From Newton\u2019s law of gravitation $F = G\\,\\dfrac{m_{1}m_{2}}{r^{2}}$, four mechanical moves deliver the dimensions and the SI unit of $G$.', steps: [
      { label: 'Station one — the defining equation', formula: 'F = G\\,\\frac{m_{1}m_{2}}{r^{2}}', explanation: 'Gravitation is the law that gives $G$ its meaning; without this equation the letter is a name with no content. The machine starts only when the law is on the table.' },
      { label: 'Station two — solve for the constant', formula: 'G = \\frac{F\\,r^{2}}{m_{1}m_{2}}', explanation: 'Rearrange so $G$ stands alone; whatever dimensions the right side carries, $G$ must carry too, because the two sides of an equation share dimensions.' },
      { label: 'Station three — substitute the dimensions', formula: '[G] = \\frac{[M^{1}L^{1}T^{-2}]\\,[L^{2}]}{[M^{1}]\\,[M^{1}]}', explanation: 'Force is $[M^{1}L^{1}T^{-2}]$, the squared distance is $[L^{2}]$ and each mass is $[M^{1}]$ — every symbol replaced, nothing remembered, nothing guessed. This is pure substitution — the one station where no physical judgement is needed at all.' },
      { label: 'Station three again — combine the powers', formula: '[G] = [M^{1-2}L^{1+2}T^{-2}] = [M^{-1}L^{3}T^{-2}]', explanation: 'Mass: one from the force minus two from the masses gives $-1$. Length: one from the force plus two from the radius gives $+3$. Time keeps its $-2$ untouched.' },
      { label: 'Station four — read off the unit', formula: '\\text{m}^{3}\\ \\text{kg}^{-1}\\ \\text{s}^{-2}', explanation: 'Write m for $[L]$, kg for $[M]$ and s for $[T]$. In these units the measured value is $G = 6.67 \\times 10^{-11}$, good to three significant figures. The CGS unit $\\text{cm}^{3}\\ \\text{g}^{-1}\\ \\text{s}^{-2}$ translates the same formula into centimetres and grams.' },
    ], result: 'The gravitational constant wears $[M^{-1}L^{3}T^{-2}]$ and is measured as $G = 6.67 \\times 10^{-11}\\ \\text{m}^{3}\\ \\text{kg}^{-1}\\ \\text{s}^{-2}$ in SI units, or $G = 6.67 \\times 10^{-8}$ in CGS units.' },

    { kind: 'heading', text: 'The Quantum Pair' },
    { kind: 'para', text: 'Planck\u2019s constant is the quantum of action, and its defining equation for our purposes is the photon relation $E = h\\nu$, which ties the energy of one quantum of light to the frequency of that light. Running the machine takes four moves and lands on $[M^{1}L^{2}T^{-1}]$, the unit $\\text{kg}\\ \\text{m}^{2}\\ \\text{s}^{-1}$, which the SI dresses in the shorter name joule-second. The value deserves a paragraph of its own, because its epistemic status is the exact opposite of $G$\u2019s: since the reform of the SI, $h$ is a defining constant, fixed at the exact value $h = 6.62607015 \\times 10^{-34}\\ \\text{J s}$ with no measurement uncertainty at all — the kilogram is now defined through this number. Where $G$ is known to three shy significant figures, $h$ is known perfectly because we declared it so. The machine treats the two identically, and that indifference to epistemics is precisely the point of a method: it processes shape, and leaves the sourcing of numbers to the experimentalists. Keep the two statuses straight in your notes: $G$ is a measured constant of nature, $h$ is a chosen anchor of the unit system, and both are equally dimensional — the machine does not care where a number\u2019s authority comes from.' },
    { kind: 'para', text: 'The second quantum-flavoured constant is the electrostatic constant of Coulomb\u2019s law, $F = k\\,\\dfrac{q_{1}q_{2}}{r^{2}}$, and it introduces a genuine novelty: a new base dimension. Charge is not mass, length or time, and its dimension comes from its own definition — current times time, $[q] = [I^{1}T^{1}]$, because an ampere is a coulomb per second. The machine therefore has to reach beyond $[M]$, $[L]$ and $[T]$, and the answer keeps the current dimension: $[k] = [M^{1}L^{3}T^{-4}I^{-2}]$. A warning travels with this example. The letter $k$ also names the spring constant later in this lesson, and the two constants share nothing but typography; the same page of a formula sheet can carry a $k$ that means stiffness and a $k$ that means electrical force. Letters are labels, laws define. When two laws use the same letter, only the defining equation tells you which constant you are holding. The same discipline applies to the thermal pair of the next section: two constants, two laws, and never a shared meaning without a shared equation.' },
    { kind: 'derivation', title: 'The Planck constant through the machine', statement: 'The photon equation $E = h\\nu$ defines Planck\u2019s constant; four moves deliver its dimensions and its unit.', steps: [
      { label: 'Defining equation', formula: 'E = h\\nu', explanation: 'The energy of one quantum of light of frequency $\\nu$; this is the law that gives $h$ meaning, the machine\u2019s only entrance requirement.' },
      { label: 'Solve for the constant', formula: 'h = \\frac{E}{\\nu}', explanation: 'Isolate $h$; its dimensions must equal the dimensions of energy divided by frequency, because the two sides share dimensions.' },
      { label: 'Substitute and combine', formula: '[h] = \\frac{[M^{1}L^{2}T^{-2}]}{[T^{-1}]} = [M^{1}L^{2}T^{-1}]', explanation: 'Energy carries $[M^{1}L^{2}T^{-2}]$ and frequency carries $[T^{-1}]$; dividing by $[T^{-1}]$ adds one power of time, turning $T^{-2}$ into $T^{-1}$. The time exponent is the whole story here: frequency divides by time, so dividing by frequency hands one power of time back.' },
      { label: 'Read off the unit', formula: '1\\ \\text{J s} = 1\\ \\text{kg}\\ \\text{m}^{2}\\ \\text{s}^{-1}', explanation: 'The joule-second written in base units; the SI fixes $h = 6.62607015 \\times 10^{-34}\\ \\text{J s}$ exactly, which makes it a defining constant rather than a measured one.' },
    ], result: 'Planck\u2019s constant wears $[M^{1}L^{2}T^{-1}]$, with unit $\\text{kg}\\ \\text{m}^{2}\\ \\text{s}^{-1}$ — the joule-second — and the exact SI value $h = 6.62607015 \\times 10^{-34}\\ \\text{J s}$.' },
    { kind: 'example', title: 'Example — the electrostatic constant', steps: [
      'Take the defining equation, Coulomb\u2019s law: $F = k\\,\\dfrac{q_{1}q_{2}}{r^{2}}$, with charge dimensions $[q] = [I^{1}T^{1}]$ from $q = It$.',
      'Solve for $k$ and take dimensions: $[k] = \\dfrac{[F]\\,[r^{2}]}{[q]^{2}} = \\dfrac{[M^{1}L^{1}T^{-2}][L^{2}]}{[I^{2}T^{2}]}$.',
      'Combine the powers: mass stays at one, length adds one and two into three, time gives $-2-2 = -4$ and current gives $-2$, so $[k] = [M^{1}L^{3}T^{-4}I^{-2}]$.',
      'Hence the SI unit is $\\text{kg}\\ \\text{m}^{3}\\ \\text{s}^{-4}\\ \\text{A}^{-2}$, which Coulomb\u2019s law usually dresses as $\\text{N}\\ \\text{m}^{2}\\ \\text{C}^{-2}$. The current dimension $[I^{-2}]$ in the result is the fingerprint that electricity was involved.',
    ], answer: '$[k] = [M^{1}L^{3}T^{-4}I^{-2}]$, unit $\\text{kg}\\ \\text{m}^{3}\\ \\text{s}^{-4}\\ \\text{A}^{-2}$' },

    { kind: 'heading', text: 'The Thermal Pair' },
    { kind: 'para', text: 'The ideal gas law $pV = nRT$ is the defining equation of the universal gas constant, and it brings two more dimensions into the lesson: temperature, written $[\\Theta]$, and amount of substance, written $[N]$ — the dimension carried by the mole. Solving for $R$ and running stations three and four produces $[R] = [M^{1}L^{2}T^{-2}N^{-1}\\Theta^{-1}]$, and the unit that falls out is $\\text{J}\\ \\text{mol}^{-1}\\ \\text{K}^{-1}$, in which the measured value is $R = 8.314$. Read the formula as a sentence: $R$ is an energy per kelvin, discounted once for every mole of gas you book. That is exactly the role the constant plays in the law — it converts the bookkeeping pair of moles and temperature into the mechanical pair of pressure and volume, which is why it appears in every thermal equation of state and why chemists and physicists both carry it on their formula sheets. The kelvin and the mole both earn their base-dimension status here: neither can be assembled from mass, length and time, and the gas constant is the first place a student meets the pair working together.' },
    { kind: 'para', text: 'Boltzmann\u2019s constant is the same physics told per molecule instead of per mole. The two constants are linked by $R = N_{A}k_{B}$, where $N_{A}$ is the Avogadro constant, and dividing the gas constant by the number of molecules in a mole leaves the thermal energy scale of a single molecule. The machine confirms the bookkeeping: $[k_{B}] = [M^{1}L^{2}T^{-2}\\Theta^{-1}]$, exactly one factor of $[N^{-1}]$ lighter than $R$. The number follows in one division: $k_{B} = \\dfrac{8.314}{6.02214076 \\times 10^{23}} = 1.3806 \\times 10^{-23}\\ \\text{J/K}$. A molecule at room temperature carries a thermal energy of a few of these units, which is why the energies of the molecular world look so absurdly small beside the joules of the everyday one — the factor between them is a full Avogadro number, and Boltzmann\u2019s constant is where that factor is spent. The division is worth doing once by hand, if only to watch twenty-three orders of magnitude vanish from the denominator: the gas constant is per-mole bookkeeping, and removing the mole count strips those orders from the energy scale.' },
    { kind: 'derivation', title: 'The gas constant through the machine', statement: 'From the ideal gas law $pV = nRT$, the four stations deliver the dimensions and the unit of the universal gas constant.', steps: [
      { label: 'Defining equation', formula: 'pV = nRT', explanation: 'The ideal gas law links the mechanical variables pressure and volume to the chemical variables amount and temperature; $R$ is the bridge toll between the two pairs.' },
      { label: 'Solve for the constant', formula: 'R = \\frac{pV}{nT}', explanation: 'Isolate $R$ so its dimensions equal the dimensions of pressure times volume divided by amount times temperature.' },
      { label: 'Substitute the dimensions', formula: '[R] = \\frac{[M^{1}L^{-1}T^{-2}]\\,[L^{3}]}{[N^{1}]\\,[\\Theta^{1}]}', explanation: 'Pressure is force per area, $[M^{1}L^{-1}T^{-2}]$; volume is $[L^{3}]$; the mole carries $[N^{1}]$ and the kelvin carries $[\\Theta^{1}]$. Two new dimension symbols enter with them, $[N]$ and $[\\Theta]$, and both stay for the rest of the book.' },
      { label: 'Combine the powers', formula: '[R] = [M^{1}L^{-1+3}T^{-2}N^{-1}\\Theta^{-1}] = [M^{1}L^{2}T^{-2}N^{-1}\\Theta^{-1}]', explanation: 'Length: $-1 + 3 = 2$. Mass and time keep their exponents from the pressure; the denominator contributes $[N^{-1}]$ and $[\\Theta^{-1}]$.' },
      { label: 'Read off the unit', formula: '\\text{J}\\ \\text{mol}^{-1}\\ \\text{K}^{-1}', explanation: 'An energy per mole per kelvin; measurement gives $R = 8.314$ in these units.' },
    ], result: 'The universal gas constant wears $[M^{1}L^{2}T^{-2}N^{-1}\\Theta^{-1}]$ and equals $R = 8.314\\ \\text{J}\\ \\text{mol}^{-1}\\ \\text{K}^{-1}$.' },
    { kind: 'example', title: 'Example — Boltzmann\u2019s constant from the gas constant', steps: [
      'Take the link between the two thermal constants: $R = N_{A}k_{B}$, so $k_{B} = \\dfrac{R}{N_{A}}$.',
      'Take dimensions, using $[N_{A}] = [N^{-1}]$ because the Avogadro constant counts molecules per mole: $[k_{B}] = \\dfrac{[M^{1}L^{2}T^{-2}N^{-1}\\Theta^{-1}]}{[N^{-1}]} = [M^{1}L^{2}T^{-2}\\Theta^{-1}]$.',
      'Now, put in the numbers: $k_{B} = \\dfrac{8.314}{6.02214076 \\times 10^{23}} = 1.3806 \\times 10^{-23}\\ \\text{J/K}$.',
      'Hence $k_{B}$ is the per-molecule energy price of one kelvin, while $R$ is the same price per mole — the pair differ by exactly one Avogadro number. The exercise set turns this division around and asks for the dimensions of the Avogadro constant itself.',
    ], answer: '$[k_{B}] = [M^{1}L^{2}T^{-2}\\Theta^{-1}]$ and $k_{B} = 1.3806 \\times 10^{-23}\\ \\text{J/K}$' },

    { kind: 'heading', text: 'The Coefficient Family' },
    { kind: 'para', text: 'The constants met so far sit at the foundation of whole theories; the coefficient family lives inside ordinary force laws as proportionality flesh. The parent example is the coefficient of viscosity $\\eta$, defined by Newton\u2019s viscosity relation: the force needed to drag a layer of area $A$ at speed $v$ over a gap $l$ in a viscous fluid is $F = \\eta\\,\\dfrac{A\\,v}{l}$. Honey resists a spoon far more than water does, and $\\eta$ is the number that measures the difference — internal friction, the drag of layer upon layer. The machine processes this law exactly as it processed gravitation, and the answer is $[\\eta] = [M^{1}L^{-1}T^{-1}]$ with the unit $\\text{Pa}\\ \\text{s}$, the pascal-second, equal in base units to $\\text{kg}\\ \\text{m}^{-1}\\ \\text{s}^{-1}$. One exercise of this lesson decomposes that unit by hand, so the pascal-second stops being a name and becomes a transparent stack of base units. Viscosity is also the first constant here whose value belongs to the material and its state: the tables of $\\eta$ run for pages, while the table of $G$ has a single line, because $G$ belongs to the universe and $\\eta$ to the fluid.' },
    { kind: 'para', text: 'Two more members of the family arrive from the simplest force laws in physics. Hooke\u2019s law for a spring, $F = kx$, gives $[k] = \\dfrac{[M^{1}L^{1}T^{-2}]}{[L^{1}]} = [M^{1}T^{-2}]$; surface tension, defined as force per unit length of a surface line, $S = \\dfrac{F}{l}$, gives the same $[M^{1}T^{-2}]$. This coincidence is structural, not accidental: each law divides a force by a length — the stretch of the spring, the boundary line of the liquid skin — and dimensions record structure faithfully. The last portrait of the family is the Stefan-Boltzmann constant, defined by the radiation law $\\dfrac{P}{A} = \\sigma T^{4}$. Here $\\left[\\dfrac{P}{A}\\right] = \\dfrac{[M^{1}L^{2}T^{-3}]}{[L^{2}]} = [M^{1}T^{-3}]$, and dividing by $[\\Theta^{4}]$ leaves $[\\sigma] = [M^{1}T^{-3}\\Theta^{-4}]$, with the unit $\\text{W}\\ \\text{m}^{-2}\\ \\text{K}^{-4}$ — the constant that prices the glow of every hot body in the universe. The radiation law is the only one in the family with temperature raised to a power, which is why its constant carries the longest dimension string of the chapter, four symbols deep.' },
    { kind: 'para', text: 'What the machine buys these coefficients is worth stating plainly, because it is not their numerical values. The viscosity of water and the viscosity of honey differ by orders of magnitude, and the stiffness of a guitar string and of a mattress spring differ again; these are numbers to look up or to measure, never to derive. What is universal about each coefficient is its dimensional formula — the shape that every tabulated value must wear, in any unit system, for any fluid, any spring, any surface. The machine outputs the shape; experiment fills in the number. That division of labour runs through all of physics: dimensions constrain, measurements decide. The gallery wall of the next section makes the point visible by hanging every portrait of this chapter in one frame, each stamped with the same machine\u2019s output, values and all where the values are pinned. That is also the honest answer to a fair student question — why learn formulas at all? Because the formula is the part of a constant that never changes, the part you carry between courses, systems and unit conventions without loss.' },
    { kind: 'derivation', title: 'The coefficient of viscosity through the machine', statement: 'Newton\u2019s viscosity relation $F = \\eta\\,\\dfrac{Av}{l}$ defines the coefficient of viscosity; the machine returns its dimensions in five moves.', steps: [
      { label: 'Defining equation', formula: 'F = \\eta\\,\\frac{A\\,v}{l}', explanation: 'The force needed to keep a layer moving grows with the fluid\u2019s internal friction; $\\eta$ is that friction made quantitative.' },
      { label: 'Solve for the coefficient', formula: '\\eta = \\frac{F\\,l}{A\\,v}', explanation: 'Isolate $\\eta$; the right side now holds force, gap, area and speed — four everyday quantities with census dimensions.' },
      { label: 'Substitute the dimensions', formula: '[\\eta] = \\frac{[M^{1}L^{1}T^{-2}][L^{1}]}{[L^{2}][L^{1}T^{-1}]}', explanation: 'Force $[M^{1}L^{1}T^{-2}]$ and gap $[L^{1}]$ in the numerator; area $[L^{2}]$ and speed $[L^{1}T^{-1}]$ in the denominator. A wider layer and a faster layer both demand more force, and the dimensions record both demands at once.' },
      { label: 'Combine the powers', formula: '[\\eta] = [M^{1}L^{1+1-2-1}T^{-2+1}] = [M^{1}L^{-1}T^{-1}]', explanation: 'Length: one plus one minus two minus one leaves minus one. Time: $-2 + 1 = -1$. Mass survives single, carried through from the force.' },
      { label: 'Read off the unit', formula: '1\\ \\text{Pa s} = 1\\ \\text{kg}\\ \\text{m}^{-1}\\ \\text{s}^{-1}', explanation: 'The pascal-second; one exercise of this lesson decomposes it into these base units step by step, as a strip.' },
    ], result: 'The viscosity coefficient wears $[M^{1}L^{-1}T^{-1}]$, with unit $\\text{Pa}\\ \\text{s} = \\text{kg}\\ \\text{m}^{-1}\\ \\text{s}^{-1}$.' },
    { kind: 'example', title: 'Example — spring constant and surface tension share dimensions', steps: [
      'Take Hooke\u2019s law: $F = kx$, so $[k] = \\dfrac{[F]}{[x]} = \\dfrac{[M^{1}L^{1}T^{-2}]}{[L^{1}]} = [M^{1}T^{-2}]$.',
      'Take the surface tension definition: $S = \\dfrac{F}{l}$, so $[S] = \\dfrac{[M^{1}L^{1}T^{-2}]}{[L^{1}]} = [M^{1}T^{-2}]$.',
      'So, both constants come out identical in dimensions, because both laws divide a force by a length — the stretch for the spring, the boundary line for the liquid skin. The shared formula even predicts a shared feel: each constant quotes the force needed for one metre of stretch or of boundary line.',
      'Hence both are measured in $\\text{N/m}$, base unit $\\text{kg}\\ \\text{s}^{-2}$ — yet no spring measurement ever yields a surface tension, as the warning below insists.',
    ], answer: 'Both $[k]$ and $[S]$ equal $[M^{1}T^{-2}]$; unit $\\text{N/m} = \\text{kg}\\ \\text{s}^{-2}$ for each' },
    { kind: 'callout', tone: 'warn', title: 'Same dimensions does not mean same physics', text: 'A spring constant and a surface tension both wear $[M^{1}T^{-2}]$, and both are measured in $\\text{N/m}$ — yet they are different physical things: one is the price of stretching metal, the other the pull of a liquid skin. Work and torque likewise share $[M^{1}L^{2}T^{-2}]$ without anyone confusing a joule with a turning effect. Dimensions classify the arithmetic shape of a quantity, not its meaning; the machine tells you what a constant multiplies, never what it is. Treat a dimensional formula as a surname, not a fingerprint. The reverse warning also holds: constants with different dimensions can never combine into a pure number without help from a further quantity, a fact the sixth exercise set of this lesson exploits.' },

    { kind: 'heading', text: 'The Dimensionless Elite' },
    { kind: 'para', text: 'Not every constant wears dimensions, and the exceptions matter enough to have a section of their own. The area of a circle is $A = \\pi r^{2}$, and the census of dimensions processes it as $[A] = [\\pi]\\,[r^{2}] = [L^{2}]$ — which only works if $[\\pi] = [M^{0}L^{0}T^{0}]$, a pure number. The same holds for the $\\frac{1}{2}$ in $s = ut + \\frac{1}{2}at^{2}$: the kinematic equation balances with the half acting as plain arithmetic, not as a quantity with a unit. The coefficient of restitution $e$, which grades collisions from perfectly inelastic to perfectly elastic, is defined as the ratio of separation speed to approach speed — a velocity divided by a velocity, dimensionless by construction. Pure numbers like $\\pi$, the $\\frac{1}{2}$, the $\\frac{4}{3}$ of the sphere volume formula and the $e$ of collisions form the dimensionless elite: constants that mean the same thing in every unit system ever devised. The pure numbers are also the only constants allowed inside functions such as sines and exponentials, because the arguments of those functions must themselves be dimensionless.' },
    { kind: 'para', text: 'For this elite the machine is useless, and it is worth understanding exactly why. Station one would demand a defining equation in which the constant multiplies quantities — but $\\pi$ multiplies $r^{2}$ as a pure scalar, and station three would then divide dimensions that cancel to nothing, leaving no information at all. Dimensionless constants cannot be found by dimensional analysis; their values come from experiment, from geometry, or from deeper theory. The most famous of them all is the fine-structure constant, the dimensionless number that sets the strength of electromagnetic coupling — a constant so fundamental that physicists ask why it has the value it has, a question dimensional analysis cannot even pose. The split between dimensional and dimensionless constants is therefore a split in epistemics: the machine finds the first kind, and only measurement or theory can touch the second. Knowing which kind you are facing is half the craft. The boundary deserves respect on both sides: dimensional analysis cannot supply pure numbers, and no measurement can supply a dimensional formula — each craft owns exactly one half of the constants of physics.' },
    { kind: 'terms', items: [
      { term: 'Dimensional constant', def: 'A constant that carries a non-trivial dimensional formula, so its numerical value changes with the unit system — such as $G$ with $[M^{-1}L^{3}T^{-2}]$ or $h$ with $[M^{1}L^{2}T^{-1}]$. Every constant processed by this lesson\u2019s machine belongs to this class.' },
      { term: 'Dimensionless constant', def: 'A pure number such as $\\pi$, the $\\frac{1}{2}$ of $s = ut + \\frac{1}{2}at^{2}$, or the coefficient of restitution $e$; identical in every unit system and beyond the reach of dimensional analysis. The machine returns an empty ledger for them: nothing to substitute, nothing to combine.' },
      { term: 'Defining equation', def: 'The physical law that fixes a constant\u2019s meaning — $F = G\\,\\dfrac{m_{1}m_{2}}{r^{2}}$ for $G$, $E = h\\nu$ for $h$, $pV = nRT$ for $R$; station one of the machine. A constant without one is a label, not a quantity.' },
      { term: 'Coefficient of viscosity', def: 'The constant $\\eta$ of Newton\u2019s viscosity relation $F = \\eta\\,\\dfrac{Av}{l}$; it wears $[M^{1}L^{-1}T^{-1}]$ with unit $\\text{Pa}\\ \\text{s} = \\text{kg}\\ \\text{m}^{-1}\\ \\text{s}^{-1}$, and measures a fluid\u2019s internal friction. Its value is tabulated per fluid and shifts with temperature.' },
      { term: 'Stefan-Boltzmann constant', def: 'The constant $\\sigma$ of the radiation law $\\dfrac{P}{A} = \\sigma T^{4}$; it wears $[M^{1}T^{-3}\\Theta^{-4}]$ with unit $\\text{W}\\ \\text{m}^{-2}\\ \\text{K}^{-4}$, and prices the glow of hot bodies. One value serves every radiating surface in the universe.' },
    ] },

    { kind: 'heading', text: 'The Gallery Wall' },
    { kind: 'para', text: 'Figure 2 hangs the chapter\u2019s constants as a gallery of six portraits — $G$, $h$, $R$, $\\eta$, the spring $k$ and $\\sigma$ — each frame carrying the dimensional formula, the SI unit and a one-line identity. Walk the wall slowly and the regularity shows: every portrait was earned the same way, by feeding a defining law into the same four stations, and the wildly different formulas that hang side by side are all outputs of one machine. The gravitational constant\u2019s $[M^{-1}L^{3}T^{-2}]$, the Planck constant\u2019s $[M^{1}L^{2}T^{-1}]$ and the viscosity coefficient\u2019s $[M^{1}L^{-1}T^{-1}]$ look unrelated until you remember the laws that produced them; then each exponent tells its own small story about the law that pays for it. A gallery, not a rogues\u2019 gallery: every frame earned by the same honest procedure. The two rows of the wall split naturally as well: the top row carries the constants of grand theories, the bottom row the constants of everyday materials, and the machine never noticed the difference.' },
    { kind: 'para', text: 'The table beneath the wall adds the numbers where they are pinned, and its last column quietly teaches a lesson about how physics knows things. $G$ is measured, and three significant figures are all that patience has bought. $h$ is not measured at all in the SI — it is defined, exact to the last digit, and the kilogram hangs from it. $R$ is measured, at $R = 8.314$; $k_{B}$ follows from it by one division; $\\eta$ is tabulated separately for every fluid; $\\sigma$ is a universal constant of radiation, one value for every surface. Five constants, five different epistemic situations — and one dimensional method that processed all five identically. The moral of the chapter sits in that contrast: dimensions classify, measurements decide, and a working physicist needs both hands. That is why the table prints the status beside every number: a value you must look up and a value you may define are different kinds of knowledge, and the careful student knows which is which.' },
    { kind: 'figure', caption: 'The constants gallery: six portraits — G, h, R, eta, the spring k and sigma — each earned by running the same machine on a different defining law.', svg: figF2 },
    { kind: 'table', caption: 'The gallery in numbers: dimensions, SI units and the pinned values.', head: ['Constant', 'Symbol', 'Dimensions', 'SI unit', 'Value'], rows: [
      ['Gravitational constant', 'G', 'M-1 L3 T-2', 'm3 kg-1 s-2', 'measured: 6.67e-11, 3 sf only'],
      ['Planck constant', 'h', 'M L2 T-1', 'kg m2 s-1 (J s)', 'exact by definition: 6.62607015e-34'],
      ['Universal gas constant', 'R', 'M L2 T-2 N-1 Th-1', 'J mol-1 K-1', 'measured: 8.314'],
      ['Boltzmann constant', 'kB', 'M L2 T-2 Th-1', 'J/K', 'derived: 1.3806e-23'],
      ['Coefficient of viscosity', 'eta', 'M L-1 T-1', 'Pa s (kg m-1 s-1)', 'no single value: tabulated per fluid'],
      ['Stefan-Boltzmann constant', 'sigma', 'M T-3 Th-4', 'W m-2 K-4', 'universal: one value for all surfaces'],
    ] },

    { kind: 'heading', text: 'The Chapter in One Box' },
    { kind: 'para', text: 'This lesson closes a chapter that built one tool at a time. Lesson 2.1 took the census: the base quantities and the $[M^{\\alpha}L^{\\beta}T^{\\gamma}]$ notation that writes every derived quantity as a formula. Lesson 2.2 built the gate: conversion between unit systems by matching dimensions, the walk that moves $G$ by three orders of magnitude between CGS and SI without moving the physics at all. Lesson 2.3 enforced honest digits, rounding results only as far as the measurements justify. Lesson 2.4 kept the error ledger, propagating uncertainty through every product, quotient and power. Lesson 2.5 installed the connection checks, testing equations for dimensional homogeneity before trusting them. And this lesson, 2.6, turned the entire apparatus on the constants themselves — the letters inside the laws — and found that they wear dimensions like everything else, and that finding those dimensions is a four-station machine. Notice how the tools compound: the census feeds the gate, the gate feeds the constant conversions, and the homogeneity check certifies the machine\u2019s outputs every single time.' },
    { kind: 'para', text: 'Chapter 3 now spends this toolkit on motion, and the constants are already waiting there. Kinematics arrives with its $\\frac{1}{2}$, dimensionless as this lesson proved, so the equations of motion pass the homogeneity gate untouched. Dynamics arrives with acceleration wearing $[L^{1}T^{-2}]$ and with the local gravity that supplies it. Orbits arrive carrying $G$ — the sixth exercise set of this lesson already extracted Kepler\u2019s skeleton from it. Springs arrive carrying $k$, fluids carry $\\eta$, and every thermal argument carries $R$ or $k_{B}$. Before any of these equations earns belief it will be counted in the census, walked through the gate, rounded honestly, ledgered for error and checked for homogeneity — the five questions this chapter taught you to ask automatically, plus the sixth that this lesson added: what does the constant wear? The constants, in other words, are not a side chapter of physics: they are the fixed points around which the whole subject turns, and the machine of this lesson is how you read their labels.' },
    { kind: 'callout', tone: 'insight', title: 'The full toolkit, and what comes next', text: 'Chapter 2 assembled a complete dimensional workshop: the census of dimensions, the unit-conversion gate, the honest digits of significant figures, the error ledger of propagation, the homogeneity check, and now the constant machine. Together they form the pre-flight inspection that every equation of chapter 3 must pass before it earns a place on the page. The constants met here — $G$ holding the planets, $h$ holding the quanta, $R$ and $k_{B}$ holding the heat, $\\eta$ holding the drag, $k$ holding the springs — are the wiring of the laws of motion you are about to meet. Learn the machine once, and no constant will ever be a stranger again. Keep the gallery pinned beside the toolkit: one shows the wiring of the laws, the other shows the checks, and chapter 3 will use both on every page.' },

    { kind: 'quiz', items: [
      { q: 'Newton\u2019s law of gravitation is $F = G\\,\\dfrac{m_{1}m_{2}}{r^{2}}$. What is the dimensional formula of $G$?', options: ['$[M^{1}L^{3}T^{-2}]$', '$[M^{-1}L^{2}T^{-2}]$', '$[M^{1}L^{-3}T^{-2}]$', '$[M^{-1}L^{3}T^{-2}]$'], answer: 3, explain: 'Solving for the constant gives $G = \\dfrac{F\\,r^{2}}{m_{1}m_{2}}$, so $[G] = \\dfrac{[M^{1}L^{1}T^{-2}][L^{2}]}{[M]^{2}} = [M^{-1}L^{3}T^{-2}]$. The mass exponent subtracts two from one, and the length exponent adds two to one; the first option keeps mass positive, the second loses a power of length, and the third flips the length exponent the wrong way. The unit $\\text{m}^{3}\\ \\text{kg}^{-1}\\ \\text{s}^{-2}$ is this same formula translated into SI names.' },
      { q: 'What are the SI base units of Planck\u2019s constant, from the photon equation $E = h\\nu$?', options: ['$\\text{kg}\\ \\text{m}^{2}\\ \\text{s}^{-2}$', '$\\text{kg}\\ \\text{m}^{1}\\ \\text{s}^{-2}$', '$\\text{kg}\\ \\text{m}^{2}\\ \\text{s}^{-1}$', '$\\text{kg}\\ \\text{m}^{-2}\\ \\text{s}^{-1}$'], answer: 2, explain: 'Since $h = \\dfrac{E}{\\nu}$, we get $[h] = \\dfrac{[M^{1}L^{2}T^{-2}]}{[T^{-1}]} = [M^{1}L^{2}T^{-1}]$, which reads as $\\text{kg}\\ \\text{m}^{2}\\ \\text{s}^{-1}$ — the joule-second, with the exact SI value $h = 6.62607015 \\times 10^{-34}\\ \\text{J s}$. The first option is plain energy, the second is force, and the fourth inverts the length power. The photon relation is the only input the machine needed for the whole result.' },
      { q: 'Which pair of constants share the same dimensional formula?', options: ['Spring constant and coefficient of viscosity', 'Spring constant and surface tension', 'Gas constant and Planck constant', 'Gravitational constant and Stefan-Boltzmann constant'], answer: 1, explain: 'The spring constant from $F = kx$ and surface tension from $S = \\dfrac{F}{l}$ both divide a force by a length, so both wear $[M^{1}T^{-2}]$ with unit $\\text{N/m}$. Viscosity wears $[M^{1}L^{-1}T^{-1}]$, and the gas, gravitational and Stefan-Boltzmann constants each carry unique formulas — none of the other pairs match, and even this pair is different physics, as the lesson warns. The sharing is arithmetic, not physical, exactly as the warning callout insists.' },
      { q: 'Which of the following constants is dimensionless?', options: ['The coefficient of restitution $e$', 'The coefficient of viscosity $\\eta$', 'The universal gas constant $R$', 'Planck\u2019s constant $h$'], answer: 0, explain: 'The coefficient of restitution is the ratio of separation speed to approach speed, so its dimensions cancel completely: $\\dfrac{[L^{1}T^{-1}]}{[L^{1}T^{-1}]} = [M^{0}L^{0}T^{0}]$. Viscosity wears $[M^{1}L^{-1}T^{-1}]$, the gas constant wears $[M^{1}L^{2}T^{-2}N^{-1}\\Theta^{-1}]$ and Planck\u2019s constant wears $[M^{1}L^{2}T^{-1}]$ — all three are dimensional. Run the machine on $e$ and it returns an empty ledger: nothing to substitute, nothing to combine.' },
      { q: 'In CGS units the gravitational constant is $G = 6.67 \\times 10^{-8}\\ \\text{cm}^{3}\\ \\text{g}^{-1}\\ \\text{s}^{-2}$. Its value in SI units is', options: ['$G = 6.67 \\times 10^{-14}\\ \\text{m}^{3}\\ \\text{kg}^{-1}\\ \\text{s}^{-2}$', '$G = 6.67 \\times 10^{-8}\\ \\text{m}^{3}\\ \\text{kg}^{-1}\\ \\text{s}^{-2}$', '$G = 6.67 \\times 10^{-11}\\ \\text{m}^{3}\\ \\text{kg}^{-1}\\ \\text{s}^{-2}$', '$G = 6.67 \\times 10^{-5}\\ \\text{m}^{3}\\ \\text{kg}^{-1}\\ \\text{s}^{-2}$'], answer: 2, explain: 'With $[G] = [M^{-1}L^{3}T^{-2}]$, the walk from CGS to SI multiplies the number by a thousand for the mass step and divides by a million for the length step — a net thousandfold shrink. Hence the CGS figure becomes $G = 6.67 \\times 10^{-11}\\ \\text{m}^{3}\\ \\text{kg}^{-1}\\ \\text{s}^{-2}$, the measured SI value, honest to three significant figures. The three-orders shift comes from the mass step and the length step partly cancelling — the signature of a constant with mixed dimensions.' },
    ] },

    { kind: 'exercises', title: 'Graded exercises', sets: [
      { level: 'L1', questions: [
        { q: 'State the four stations of the constant machine in order, and say what happens at each one.', solution: [
          'Station one: write the defining equation, the law that gives the constant its meaning.',
          'Station two: solve that equation for the constant, so it stands alone on one side.',
          'Station three: replace every symbol on the other side by its dimensions and combine the powers.',
          'Hence station four: read off the unit, writing kg for $[M]$, m for $[L]$ and s for $[T]$ — the recipe never varies.',
          'Check: every derivation of this lesson follows these four stations in this exact order.',
        ], answer: 'Define the law, solve for the constant, take dimensions, read off the unit' },
        { q: 'The SI unit of the gravitational constant is $\\text{m}^{3}\\ \\text{kg}^{-1}\\ \\text{s}^{-2}$. Write the dimensional formula of $G$.', solution: [
          'Split the unit into its base parts: m is length, kg is mass, s is time.',
          'Take each exponent across: $\\text{m}^{3}$ gives $L^{3}$, $\\text{kg}^{-1}$ gives $M^{-1}$ and $\\text{s}^{-2}$ gives $T^{-2}$.',
          'Hence $[G] = [M^{-1}L^{3}T^{-2}]$ — station four of the machine run backwards.',
          'Check: running the machine forward from Newton\u2019s law returns the same formula, so both directions agree.',
        ], answer: '$[G] = [M^{-1}L^{3}T^{-2}]$' },
      ] },
      { level: 'L2', questions: [
        { q: 'Run the constant machine on Planck\u2019s constant, whose defining equation is the photon relation $E = h\\nu$.', solution: [
          'Station one, the defining equation: $E = h\\nu$.',
          'Station two, solve for the constant: $h = \\dfrac{E}{\\nu}$.',
          'Station three, take dimensions: $[h] = \\dfrac{[M^{1}L^{2}T^{-2}]}{[T^{-1}]} = [M^{1}L^{2}T^{-1}]$.',
          'Hence station four: the unit is $\\text{kg}\\ \\text{m}^{2}\\ \\text{s}^{-1}$, the joule-second, with the exact SI value $h = 6.62607015 \\times 10^{-34}\\ \\text{J s}$.',
        ], answer: '$[h] = [M^{1}L^{2}T^{-1}]$, unit $\\text{kg}\\ \\text{m}^{2}\\ \\text{s}^{-1} = \\text{J s}$', figures: [{ caption: 'The machine flow for Planck\u2019s constant: the same four stations, fed the photon equation.', svg: solFigH }] },
        { q: 'Find the dimensions of the electrostatic constant $k$ in Coulomb\u2019s law $F = k\\,\\dfrac{q_{1}q_{2}}{r^{2}}$, given that charge carries $[q] = [I^{1}T^{1}]$.', solution: [
          'Split the law for the constant: $k = \\dfrac{F\\,r^{2}}{q_{1}q_{2}}$.',
          'Take dimensions: $[k] = \\dfrac{[M^{1}L^{1}T^{-2}][L^{2}]}{[I^{1}T^{1}]^{2}} = \\dfrac{[M^{1}L^{3}T^{-2}]}{[I^{2}T^{2}]}$.',
          'Combine the powers: time gives $-2-2 = -4$, so $[k] = [M^{1}L^{3}T^{-4}I^{-2}]$.',
          'Hence the SI unit is $\\text{kg}\\ \\text{m}^{3}\\ \\text{s}^{-4}\\ \\text{A}^{-2}$.',
        ], answer: '$[k] = [M^{1}L^{3}T^{-4}I^{-2}]$' },
      ] },
      { level: 'L3', questions: [
        { q: 'The gravitational constant is measured as $G = 6.67 \\times 10^{-11}$ in SI base units. Convert this value into the CGS system.', solution: [
          'Split the dimensions: $[G] = [M^{-1}L^{3}T^{-2}]$, so the master formula needs $a = -1$, $b = 3$, $c = -2$.',
          'Take the unit ratios: $\\dfrac{M_{1}}{M_{2}} = \\dfrac{\\text{kg}}{\\text{g}} = 10^{3}$ and $\\dfrac{L_{1}}{L_{2}} = \\dfrac{\\text{m}}{\\text{cm}} = 10^{2}$, while time is shared by both systems.',
          'Now, $n_{2} = n_{1}\\left(\\dfrac{M_{1}}{M_{2}}\\right)^{-1}\\left(\\dfrac{L_{1}}{L_{2}}\\right)^{3} = 6.67 \\times 10^{-11} \\times 10^{-3} \\times 10^{6}$.',
          'Hence $n_{2} = 6.67 \\times 10^{-8}$, so $G = 6.67 \\times 10^{-8}\\ \\text{cm}^{3}\\ \\text{g}^{-1}\\ \\text{s}^{-2}$ in CGS units.',
        ], answer: '$G = 6.67 \\times 10^{-8}\\ \\text{cm}^{3}\\ \\text{g}^{-1}\\ \\text{s}^{-2}$ (CGS)' },
        { q: 'The coefficient of viscosity is quoted in the unit $\\text{Pa}\\ \\text{s}$. Decompose this unit into SI base units and hence write the dimensional formula $[\\eta]$.', solution: [
          'Split the pascal open: $\\text{Pa} = \\dfrac{\\text{N}}{\\text{m}^{2}} = \\dfrac{\\text{kg}\\ \\text{m}\\ \\text{s}^{-2}}{\\text{m}^{2}} = \\text{kg}\\ \\text{m}^{-1}\\ \\text{s}^{-2}$.',
          'Take the second factor across: $\\text{Pa}\\ \\text{s} = \\text{kg}\\ \\text{m}^{-1}\\ \\text{s}^{-2} \\times \\text{s} = \\text{kg}\\ \\text{m}^{-1}\\ \\text{s}^{-1}$.',
          'Check against the machine: the viscosity derivation gave $[\\eta] = [M^{1}L^{-1}T^{-1}]$, and the strip agrees.',
          'Hence one pascal-second is exactly one $\\text{kg}\\ \\text{m}^{-1}\\ \\text{s}^{-1}$.',
        ], answer: '$\\text{Pa}\\ \\text{s} = \\text{kg}\\ \\text{m}^{-1}\\ \\text{s}^{-1}$, so $[\\eta] = [M^{1}L^{-1}T^{-1}]$', figures: [{ caption: 'A units-decomposition strip: the pascal-second expanded step by step into base units.', svg: solFigEta }] },
      ] },
      { level: 'L4', questions: [
        { q: 'A manuscript states that the gravitational constant is $G = 6.67 \\times 10^{-8}\\ \\text{m}^{3}\\ \\text{kg}^{-1}\\ \\text{s}^{-2}$ in SI units. Diagnose the error.', solution: [
          'Check the pattern: the manuscript has used the CGS magnitude, for which $G = 6.67 \\times 10^{-8}$, while SI units demand $G = 6.67 \\times 10^{-11}$.',
          'Take the ratio: walking between the systems moves the number by three orders of magnitude, because $[G] = [M^{-1}L^{3}T^{-2}]$ mixes a mass step with a length step.',
          'So, the writer glued a CGS number onto SI units — the magnitude and the unit do not belong together.',
          'Hence the correct SI statement is $G = 6.67 \\times 10^{-11}\\ \\text{m}^{3}\\ \\text{kg}^{-1}\\ \\text{s}^{-2}$, a measured value honest to three significant figures.',
        ], answer: 'A CGS magnitude attached to SI units; the SI value is $G = 6.67 \\times 10^{-11}\\ \\text{m}^{3}\\ \\text{kg}^{-1}\\ \\text{s}^{-2}$' },
        { q: 'The two thermal constants are linked by $R = N_{A}k_{B}$. Given $[R] = [M^{1}L^{2}T^{-2}N^{-1}\\Theta^{-1}]$ and $[k_{B}] = [M^{1}L^{2}T^{-2}\\Theta^{-1}]$, find $[N_{A}]$ and interpret it.', solution: [
          'Split the link for the Avogadro constant: $N_{A} = \\dfrac{R}{k_{B}}$.',
          'Take dimensions: $[N_{A}] = \\dfrac{[M^{1}L^{2}T^{-2}N^{-1}\\Theta^{-1}]}{[M^{1}L^{2}T^{-2}\\Theta^{-1}]} = [N^{-1}]$.',
          'Check the meaning: the Avogadro constant counts $N_{A} = 6.02214076 \\times 10^{23}$ particles per mole, and the mole is the base amount carrying $[N]$.',
          'So, the Avogadro constant is not dimensionless — it is a counting rate per mole, carrying $[N^{-1}]$.',
          'Hence dimensional bookkeeping exposes what the counting really is: a per-mole rate, not a bare number.',
        ], answer: '$[N_{A}] = [N^{-1}]$ — a count per mole, not a dimensionless number' },
      ] },
      { level: 'L5', questions: [
        { q: 'The Stefan-Boltzmann law of thermal radiation reads $\\dfrac{P}{A} = \\sigma T^{4}$. Derive the dimensional formula $[\\sigma]$ and its SI unit.', solution: [
          'Split the left side: power carries $[P] = [M^{1}L^{2}T^{-3}]$ and area carries $[L^{2}]$, so $\\left[\\dfrac{P}{A}\\right] = [M^{1}T^{-3}]$.',
          'Take the fourth power of temperature: $[T^{4}] = [\\Theta^{4}]$.',
          'Now, solve for the constant: $[\\sigma] = \\dfrac{[M^{1}T^{-3}]}{[\\Theta^{4}]} = [M^{1}T^{-3}\\Theta^{-4}]$.',
          'Hence the unit is $\\text{W}\\ \\text{m}^{-2}\\ \\text{K}^{-4}$, since the watt is $\\text{kg}\\ \\text{m}^{2}\\ \\text{s}^{-3}$.',
        ], answer: '$[\\sigma] = [M^{1}T^{-3}\\Theta^{-4}]$, unit $\\text{W}\\ \\text{m}^{-2}\\ \\text{K}^{-4}$' },
        { q: 'The drag force on a small sphere moving slowly through a viscous fluid is proposed as $F = 6\\pi\\eta r v$, where $r$ is the sphere\u2019s radius and $v$ its speed. Check the equation dimensionally.', solution: [
          'Split the right side: $[\\eta] = [M^{1}L^{-1}T^{-1}]$, $[r] = [L^{1}]$ and $[v] = [L^{1}T^{-1}]$.',
          'Take the product: $[\\eta r v] = [M^{1}L^{-1}T^{-1}][L^{1}][L^{1}T^{-1}] = [M^{1}L^{1}T^{-2}]$.',
          'Check the left side: force carries $[M^{1}L^{1}T^{-2}]$, so the two sides match and the equation is homogeneous.',
          'Hence the relation passes the gate, and the factor $(6\\pi)$ is a pure number, since $\\pi$ is dimensionless. So, dimensional analysis certifies the form of the drag law while leaving the numerical factor to experiment — the usual division of labour.',
        ], answer: 'Dimensionally correct: both sides are $[M^{1}L^{1}T^{-2}]$ and $(6\\pi)$ is dimensionless' },
      ] },
      { level: 'L6', questions: [
        { q: 'Find exponents $x$, $y$ and $z$ such that the combination $G^{x}h^{y}c^{z}$ has the dimensions of length, where $[c] = [L^{1}T^{-1}]$ is the speed of light.', solution: [
          'Split the dimensions: $[G] = [M^{-1}L^{3}T^{-2}]$, $[h] = [M^{1}L^{2}T^{-1}]$ and $[c] = [L^{1}T^{-1}]$.',
          'Take the product: $G^{x}h^{y}c^{z}$ carries mass $M^{-x+y}$, length $L^{3x+2y+z}$ and time $T^{-2x-y-z}$.',
          'Now, match to length $[M^{0}L^{1}T^{0}]$: mass gives $y = x$, length gives $z + 3x + 2y = 1$ and time gives $-2x - y - z = 0$.',
          'Solve: $y = x$ and $z = -3x$; the length equation then says twice $x$ is one, giving $x = \\frac{1}{2}$.',
          'Hence $x = y = \\frac{1}{2}$ and $z = -\\frac{3}{2}$, so the scale is $\\sqrt{\\dfrac{Gh}{c^{3}}}$ — a natural length built from the three constants alone.',
        ], answer: '$x = y = \\frac{1}{2}$, $z = -\\frac{3}{2}$, giving the scale $\\sqrt{Gh/c^{3}}$' },
        { q: 'A model claims that the orbital period of a planet around a star of mass $M$, at orbital radius $r$, follows $T \\propto G^{x}M^{y}r^{z}$. Find the exponents by dimensions alone.', solution: [
          'Split the dimensions: $[T] = [T^{1}]$, $[G] = [M^{-1}L^{3}T^{-2}]$, $[M] = [M^{1}]$ and $[r] = [L^{1}]$.',
          'Take the product: $G^{x}M^{y}r^{z}$ carries mass $M^{-x+y}$, length $L^{3x+z}$ and time $T^{-2x}$.',
          'Now, match to $[M^{0}L^{0}T^{1}]$: mass gives $y = x$, length gives $z = -3x$ and time gives $-2x = 1$.',
          'Hence $x = -\\frac{1}{2}$, $y = -\\frac{1}{2}$ and $z = \\frac{3}{2}$, so $T \\propto \\sqrt{\\dfrac{r^{3}}{GM}}$ — the skeleton of Kepler\u2019s third law, with the pure number $(2\\pi)$ left for dynamics to supply. Check: the period grows with radius and shrinks with stellar mass, exactly as the square-root form predicts.',
        ], answer: '$x = -\\frac{1}{2}$, $y = -\\frac{1}{2}$, $z = \\frac{3}{2}$, so $T \\propto \\sqrt{r^{3}/GM}$' },
      ] },
    ] },
  ],
}


export const chapter2: Chapter = {
  number: 2,
  slug: 'dimensions-and-errors',
  title: 'Dimensions and Errors',
  summary:
    'Dimensional analysis as the physicist’s type-checking: the [M L T] census of every quantity, the homogeneity test, and the conversion of units between systems; then the honest arithmetic of measurement — least count, significant figures, absolute and relative error.',
  status: 'complete',
  lessons: [lessonPf201, lessonPf202, lessonPf203, lessonPf204, lessonPf205, lessonPf206],
}
