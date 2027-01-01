import type { Lesson } from '../../../src/data/library/types'

// Seat 10.2 · 'Beer-Lambert Computed' · helper family L (f10L / g10L / fphys10L / *10l)
// — names disjoint from every sibling seat's family (10.1 owns f10K…/t10k…, 10.3
//   owns f10M…/t10m…, 10.4 f10N…, 10.5 f10O…, 10.6 f10P…), per the chapter
//   contract in docs/research/fphys-ch10-wip/SPEC_CORE.md.
// Import note: the seat brief's '../../../../src' path climbs above the repo
// root (no src/ exists there); the three-level path below is the one every
// sibling part compiles with and resolves to src/data/library/types.

const f10L = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const g10L = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

export const fphys10L = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
export const t10l = (x: number, y: number, s: string, size = 13, color = f10L.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g10L}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const t10lp = (x: number, y: number, s: string, size = 13, color = f10L.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${g10L}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const l10l = (x1: number, y1: number, x2: number, y2: number, color = f10L.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
export const b10l = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
export const c10l = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
export const a10l = (x1: number, y1: number, x2: number, y2: number, color = f10L.ink, w = 1.8, dash = ''): string =>
  l10l(x1, y1, x2, y2, color, w, dash) + c10l(x2, y2, 3.5, color)
export const d10l = (cx: number, cy: number, fill = f10L.orange, r = 4.5): string => c10l(cx, cy, r, fill)

/* Figure 1 geometry — the beam budget as a machine: an amber lamp sends the
 * full push P₀ rightward into a teal cuvette (b = 1.00 cm), a thinner teal
 * beam leaves as the survivor P, the drank-gap named above the beam, and
 * three white ledger boxes below carrying T = P/P₀, %T = T × 100 and
 * A = −log₁₀T, closed by a teal strip on the three-clothes idea. */

/* Figure 2 geometry — the calibration ledger: three white boxes stacked for
 * the walk states (c 2.5 × 10⁻⁵ → A 0.120 / 75.9 %T; c 5.0 × 10⁻⁵ → 0.240 /
 * 57.5; c 2.5 × 10⁻⁴ → 1.20 / 6.3), an amber strip on the fair book (double
 * c, double A), and the teal strip 'A doubles, %T does not halve'. */

/* Figure 3 geometry — the calibration curve: A vertical against c running to
 * 2.5 × 10⁻⁴ M, the working window shaded faint teal between A 0.2 and 0.8
 * with dashed edge lines, the straight line through the origin of slope
 * εb = 4,800 L mol⁻¹, the three walk dots sitting on it (0.120, 0.240, 1.20),
 * a slope pill above the band, and x ticks at 0 / 2.5 × 10⁻⁵ / 1.0 × 10⁻⁴ /
 * 2.0 × 10⁻⁴ / 2.5 × 10⁻⁴ (the 5.0 × 10⁻⁵ tick rides the second row). */

/* Figure 4 geometry — the converter dial: a semicircular %T gauge (100 left
 * to 0 right, ticks 100/75/50/25/0) with an orange needle parked at 25.0 %T,
 * three white walk boxes right (percent → fraction T 0.250; A = 2 −
 * log₁₀(25.0) = 0.602; back-walk A 0.602 → 25.0 %T), and a teal strip on the
 * two-clothes truth. */

/* Solution figure S1 geometry — the unknown ledger: meter 50.0 %T → T 0.500,
 * A = 2 − log₁₀(50.0) = 0.301, c = A/(εb) = 0.301/4,800 = 6.27 × 10⁻⁵ M,
 * teal verdict strip naming the concentration and the bench constants. */

/* Solution figure S2 geometry — the dilution ladder: start c 2.5 × 10⁻⁵ M at
 * A 0.120 / 75.9 %T, halve to c 1.25 × 10⁻⁵ M, A = εbc = 0.060, teal strip
 * landing T 0.871 → 87.1 %T — never half of 75.9. */

export const lessonFphys1002: Lesson = {
  id: 'pchem-beer-lambert-computed',
  number: '10.2',
  title: 'Beer-Lambert Computed',
  concepts: [
    'transmittance T = P/P₀ — the fraction of the beam that gets through, and %T = T × 100, the meter’s clothes',
    'absorbance A = −log₁₀T = log₁₀(I₀/I) = 2 − log₁₀(%T) — the logarithm of the light the sample drank',
    'the Beer-Lambert law A = εbc with ε in L mol⁻¹ cm⁻¹, b in cm, c in mol L⁻¹ — and εbc working out dimensionless',
    'the calibration walk at ε 4,800 and b 1.00 cm: c 2.5 × 10⁻⁵ M → A 0.120 / 75.9 %T; 5.0 × 10⁻⁵ → 0.240 / 57.5; 2.5 × 10⁻⁴ → 1.20 / 6.3',
    'the law’s cruelty: absorbance doubles when c doubles, but %T does not halve — 75.9 falls to 57.5, not 38',
    'the converter: 25.0 %T ↔ A 0.602 through A = 2 − log₁₀(%T), and the back-walk that lands home again',
    'the calibration curve as the law made visible — slope = εb, unknowns read off the line, the A 0.2–0.8 working window, and the honest deviations at high c, under stray light, and away from λmax',
  ],
  objectives: [
    'Compute transmittance T = P/P₀ and percent transmittance %T = T × 100 from the light that arrives at a sample and the light that leaves it.',
    'Convert either way between %T and absorbance using A = −log₁₀T and the one-line shortcut A = 2 − log₁₀(%T), landing 25.0 %T at A 0.602 and back again.',
    'Price the Beer-Lambert law A = εbc, glossing ε as the molar absorptivity in L mol⁻¹ cm⁻¹, b as the path length in cm and c as the concentration in mol L⁻¹, and show the product εbc is dimensionless.',
    'Run the calibration walk at ε 4,800 L mol⁻¹ cm⁻¹ and b 1.00 cm: c 2.5 × 10⁻⁵ M gives A 0.120 and 75.9 %T; 5.0 × 10⁻⁵ gives 0.240 and 57.5; 2.5 × 10⁻⁴ gives 1.20 and 6.3.',
    'Read unknown concentrations off the calibration curve whose slope is εb, keep readings inside the A 0.2–0.8 working window, and name the honest deviations — high concentration, stray light, and ε quoted at λmax.',
  ],
  prerequisites: ['pchem-em-register-read'],
  sources: ['libretexts-spectroscopy-modules', 'openstax-chemistry-2e', 'pavia-intro-spectroscopy'],
  blocks: [
    { kind: 'para', text: 'Pour two glasses of blackcurrant cordial and hold them up to the window. The first glass got a splash of cordial and a lot of water. Light sails through it almost freely, and the window glows pale purple behind the glass. The second glass got the good stuff — barely any water at all. Hold that one up and the light nearly dies inside it. The drink is deep, dark, almost opaque, and the window barely glows. Nothing mysterious happened. The dark glass simply holds more of the coloring molecules in the light’s path, and every molecule in the road takes its small bite of the beam. More drinkers in the road, more bites taken, less light left over. That is the whole lesson, hiding in a kitchen.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-10-2-tubes.webp', alt: 'a rack of cuvettes holding colored solutions running from pale rose to deep amber, with a light beam passing through the darkest tube and coming out much dimmer', caption: 'cuvettes from pale to deep — the more drinkers in the beam’s road, the dimmer the light that walks out the far side.' },
    { kind: 'para', text: 'The last lesson read the energy of single photons — the register of colors, the ladder from radio to gamma. This lesson counts photons a different way. It does not ask how energetic each one is. It asks how many survive the trip through a sample. That counting needs three numbers, and the lesson builds them in order. First, transmittance: the fraction of the beam that gets through. Second, absorbance: the logarithm of the missing share, the number chemists actually write in notebooks. Third, the Beer-Lambert law, which prices the absorbance from the drinker’s tag, the width of the ride and the size of the crowd. Then the lesson walks the law three times — up a staircase of concentrations, through a converter between meters and logs, and along a straight-line calibration curve — and ends by being honest about where the law bends.' },
    { kind: 'heading', text: 'The Light Budget: Transmittance First' },
    { kind: 'para', text: 'Start with a beam and a little glass box. The box is a cuvette — a tiny, perfectly clear windowed container about the width of two fingers — and it holds the solution being tested. A beam of light arrives at the front face. Call the power of that arriving beam P₀. Some of the beam is drunk by the molecules floating in the road. The rest walks out of the far face, dimmer than it came in. Call the leaving power P. The sample has run a tiny budget on the light. What arrived, what left, and the difference — that difference is the drink. The first number of this lesson is the simple fraction of the budget that survived: the transmitted power divided by the arriving power.' },
    { kind: 'para', text: 'That fraction has a name: the transmittance, T. It is defined as T = P/P₀ — the light that got out, over the light that came in. A perfectly clear sample — plain water, empty air — transmits everything, so T sits at 1. A totally greedy sample transmits nothing, so T sits at 0. Every real solution lives somewhere between. Meters, though, do not like small decimals; they like whole-looking numbers. So the lab dresses T in percent clothes: the percent transmittance, written %T, is just T multiplied by 100. A fraction of 0.759 reads on the meter as 75.9 %T. Same fact, two outfits. The meter wears the percent suit; the equations wear the plain fraction. You will flip between them all lesson, so keep both hangers in the closet.' },
    { kind: 'para', text: 'One honest note about symbols before the budget is drawn. Some books write the arriving light as I₀ and the leaving light as I, using intensity, and define transmittance as I/I. Some write radiant power, P over P₀. The two camps are describing the same ratio — power and intensity ride together, and the fraction is the fraction either way. This lesson prices the budget with P and P₀, and borrows I₀ and I only when the log form of absorbance wants them. Do not let the letter change frighten you. The arriving beam and the leaving beam are the only two characters, whatever clothes the letters wear.' },
    { kind: 'para', text: 'The first figure below lays the whole budget out as a machine. An amber lamp sends the full push, P₀, into the teal cuvette from the left. The beam that leaves on the right is drawn thinner — that is P, the survivor. Above the beam, the gap between the two arrows is named: that gap is what the sample drank. Underneath, three ledger boxes carry the three books this lesson keeps. The fraction book: T = P/P₀. The percent book: %T = T × 100. And the third box shows the log book, A = −log₁₀T, which the next section opens properly. Look at the drawing until the two arrows feel different in weight, because the difference between them is everything the chemistry will price.' },
    { kind: 'figure', caption: 'the beam budget as a machine: the arriving push P₀ enters a cuvette of path b = 1.00 cm, the thinner survivor P leaves, and three ledger boxes carry the fraction, the percent and the log.', svg: fphys10L(680, 350, 'The beam budget: an amber lamp sends the arriving power P zero into a teal cuvette one centimetre wide, a thinner teal beam leaves as the survivor P, and three boxes below carry T equals P over P zero, percent T equals T times 100, and A equals minus log ten T', [
      t10l(340, 24, 'the beam budget — what arrives, what leaves, what the sample drank', 14.5, f10L.ink, 'middle', '700'),
      t10l(340, 52, 'the gap between the arrows is what the sample drank', 11.5, f10L.tealInk, 'middle'),
      c10l(70, 120, 22, f10L.amber),
      c10l(70, 120, 10, f10L.panel2),
      a10l(92, 120, 296, 120, f10L.amber, 4),
      t10l(190, 96, 'P₀ arrives — the full push', 12, f10L.ink),
      b10l(300, 85, 92, 70, f10L.faint, f10L.teal, 4),
      t10l(346, 172, 'the cuvette — b = 1.00 cm', 11, f10L.ink),
      a10l(396, 120, 560, 120, f10L.teal, 2.5),
      t10l(482, 96, 'P leaves — the survivor', 12, f10L.tealInk),
      b10l(40, 200, 190, 74, f10L.white, f10L.sep, 6),
      t10l(135, 228, 'T = P/P₀', 13, f10L.ink, 'middle', '700'),
      t10l(135, 250, 'the fraction that gets through', 10.5, f10L.tealInk),
      b10l(245, 200, 190, 74, f10L.white, f10L.sep, 6),
      t10l(340, 228, '%T = T × 100', 13, f10L.ink, 'middle', '700'),
      t10l(340, 250, 'the meter’s reading', 10.5, f10L.tealInk),
      b10l(450, 200, 190, 74, f10L.white, f10L.sep, 6),
      t10l(545, 228, 'A = −log₁₀T', 13, f10L.ink, 'middle', '700'),
      t10l(545, 250, 'what the sample drank', 10.5, f10L.tealInk),
      b10l(40, 292, 600, 30, f10L.teal, f10L.teal, 6),
      t10lp(340, 312, 'same beam, three books — the fraction, the percent, the log', 12, f10L.white, 'middle', '700'),
    ]) },
    { kind: 'callout', tone: 'definition', title: 'Transmittance, defined', text: 'The TRANSMITTANCE T of a sample is the ratio of the transmitted radiant power to the incident radiant power: $T = P/P_0$. T runs from 0 (nothing gets through) to 1 (everything gets through). The PERCENT TRANSMITTANCE is the same ratio in meter clothes: %T = T × 100, so a meter reading of 75.9 %T means a plain fraction of 0.759. In five-year-old words: T is the share of the light that finished the trip. Imagine one hundred friends walking into a dark corridor full of tickling hands. If seventy-six come out laughing at the far end, the corridor’s transmittance is 0.759 — and the meter, which likes big numbers, calls it 75.9 percent. The friends who never came out are the ones the drink pulled aside.' },
    { kind: 'para', text: 'Transmittance is honest and simple, but it makes a poor notebook number. The trouble is that it shrinks in a lopsided way. Thicken the solution a little and T slides from 1.0 to 0.9. Thicken it the same amount again and T does not fall by the same step — it falls further, to somewhere near 0.8, then 0.65, then 0.4, each push biting deeper than the last. The fraction is running down a curved slide, and curved slides are bad bookkeeping. What chemists want is a number that climbs the same amount for every equal addition of drinkers — a straight riser, not a slide. There is exactly one mathematical tool that turns a sliding fraction into a straight riser, and it is the logarithm. That tool gets its own name and its own section.' },
    { kind: 'heading', text: 'Absorbance: The Logarithm of the Missing Light' },
    { kind: 'para', text: 'Here is the move. Take the transmittance T. Take its base-ten logarithm. Negate it. The result is the absorbance, A: $A = -\\log_{10}T$. Why this exact recipe? Because the logarithm counts ten-folds. Every time the surviving light is cut by a factor of ten, the log drops by exactly one, so the negated log climbs by exactly one. A sample that passes one-tenth of the beam has A = 1. A sample that passes one-hundredth has A = 2. A sample that passes half the beam sits at A near 0.3. Each whole unit of absorbance is one full ten-fold cut in the surviving light — one decade, as the log people say. The curved slide has become a straight staircase, and straight staircases are what notebooks and graphs are made of.' },
    { kind: 'para', text: 'Absorbance carries a second face, written with intensities: A = log₁₀(I₀/I). It is the same statement in different letters — the arriving light over the leaving light, logged. And because meters print %T rather than T, there is a third face that earns its keep every single lab day. Since T = %T/100, and log₁₀(100) = 2, the definition A = −log₁₀T rearranges into the one-line converter: A = 2 − log₁₀(%T). Memorise that line. It lets you walk from any meter reading to an absorbance with one subtraction and one log — no calculator gymnastics, no dropped decimal points. This lesson walks that converter twice, forward and back, once the calibration staircase is built.' },
    { kind: 'para', text: 'Watch what the converter does to a friendly reading. Take 25.0 %T off a meter. The converter says A = 2 − log₁₀(25.0). The log of 25.0 is 1.398, so A = 2 − 1.398 = 0.602. One line, no drama. Now run it backwards: an absorbance of 0.602 means log₁₀(%T) = 2 − 0.602 = 1.398, so %T = 25.0. The door swings both ways, and it always lands exactly home. That two-way walk is the working heart of every spectrophotometer bench: the machine drinks in percent and hands out logs, and you, the chemist, own the one-line dictionary between them.' },
    { kind: 'para', text: 'One naming warning, because the word trips careful students. Absorbance does not mean the fraction absorbed. The fraction absorbed is 1 − T — for 75.9 %T that is about a quarter of the beam. The absorbance is a logarithm, a count of ten-folds drunk, not a share. A of 2 does not mean ‘two percent absorbed’; it means one percent surviving, a hundred-fold cut. Keep the two ideas in separate pockets. The fraction tells you how much light is gone. The absorbance tells you how many ten-fold gulps it took. Notebook chemistry is written in gulps.' },
    { kind: 'callout', tone: 'definition', title: 'Absorbance, defined', text: 'The ABSORBANCE A of a sample is the negative base-ten logarithm of its transmittance: $A = -\\log_{10}T$, equivalently A = log₁₀(I₀/I) or, in meter clothes, A = 2 − log₁₀(%T). Each whole unit of A corresponds to one ten-fold reduction in the light that survives. In five-year-old words: absorbance counts the gulps. Every time the sample drinks down the beam to a tenth of what it was, the sample gets one gulp point. One gulp point means a tenth got through. Two means a hundredth. Half the light surviving is about half a gulp. The number in the notebook is not ‘how much was eaten’ — it is ‘how many ten-fold bites were taken’, and bites stack neatly in a way that eaten shares never do.' },
    { kind: 'para', text: 'Why do chemists care so much about the straight staircase? Because a straight staircase can be graphed as a straight line, and a straight line can be read backwards. If some property of the sample — its concentration, say — climbed in equal steps, and the absorbance climbed in equal matching steps, then plotting one against the other draws a ruler. Point anywhere on the ruler, read a concentration. That is the promise this lesson cashes in the calibration sections. But a ruler needs a price first: how much absorbance does one unit of concentration buy? That price has a famous name, and the law that carries it is next.' },
    { kind: 'heading', text: 'The Beer-Lambert Law: Three Factors, One Price' },
    { kind: 'para', text: 'Now assemble the law. The absorbance of a solution grows with exactly three things. It grows with the drinker’s price tag — how greedily one molecule of the dissolved thing eats light at this color. It grows with the width of the ride — how long a road of solution the beam must cross. It grows with the crowd — how many drinker molecules float in each litre. The Beer-Lambert law says the growth is strictly proportional, all three at once, and it writes the whole story in four symbols: $A = \\varepsilon b c$. Epsilon, ε, is the molar absorptivity — the drinker’s price tag, measured in L mol⁻¹ cm⁻¹. Bee, b, is the path length — the width of the cuvette, measured in cm. Cee, c, is the concentration, measured in mol L⁻¹. Multiply the three, collect the absorbance.' },
    { kind: 'para', text: 'Give each factor its own sentence, because each one is a different knob on the bench. The molar absorptivity ε belongs to the molecule and the wavelength, not to the solution you happened to make. It answers: if one mole of this substance stood in a one-centimetre road, how much light would it drink? A strong drinker at its favorite color carries an ε of many thousands; a pale, reluctant drinker carries an ε of hundreds or tens. The path length b belongs to the glassware, not the chemistry. Standard cuvettes are built with b = 1.00 cm, which is why so many textbook walks simply carry the 1.00 along. The concentration c is the knob you actually turn — dilute, and the absorbance falls in exact proportion; concentrate, and it rises the same way.' },
    { kind: 'para', text: 'Walk the units once, slowly, because the walk proves something lovely. ε wears L mol⁻¹ cm⁻¹. b wears cm. c wears mol L⁻¹. Multiply: the L in ε cancels the L in c. The mol⁻¹ cancels the mol. The cm⁻¹ cancels the cm. Nothing survives — εbc is dimensionless, and so absorbance itself is a pure number. That is why A can sit on both sides of a log with no unit fights, and why an absorbance of 0.240 needs no ‘units’ written after it. The law’s units cancel like polite guests, each pair leaving together.' },
    { kind: 'para', text: 'The law hides a gift for graph-lovers, and the gift is the reason this whole lesson exists. Fix the molecule and the cuvette — fix ε and b — and the law A = εbc is the equation of a straight line through the origin, with concentration c playing the x role and absorbance A playing the y. The slope of that line is the product εb. So the calibration curve a chemist draws in the lab is not an approximation of the Beer-Lambert law. It IS the Beer-Lambert law, drawn. Measure a few known solutions, plot their absorbances, and the line that settles through them carries the slope εb — and any unknown concentration can then be read straight off the same line. The two sections after the next build exactly that machine, one number at a time.' },
    { kind: 'callout', tone: 'definition', title: 'The Beer-Lambert law, defined', text: 'The BEER-LAMBERT LAW states that the absorbance of a solution is directly proportional to the molar absorptivity of the absorbing species, the path length of the light’s ride, and the concentration of the absorbing species: $A = \\varepsilon b c$, with ε in L mol⁻¹ cm⁻¹, b in cm and c in mol L⁻¹. The product εbc is dimensionless, so A carries no units. In five-year-old words: the darkness of the drink is the price of one drinker, times how long a road the light walks, times how many drinkers crowd that road. Greedy drinker, long corridor, big crowd — deep color. Shy drinker, short corridor, thin crowd — pale color. Three ordinary multiplies, one honest darkness, and every laboratory colorimeter on earth is quietly doing the sum.' },
    { kind: 'para', text: 'Everything so far has been anatomy. Now make the law sweat. Pick one analyte — the substance being measured — with a known molar absorptivity, pour it into a standard cell, and watch what the law does at three different concentrations. The staircase that follows is the through-line of the whole lesson. Every number in it comes from the same bench: ε = 4,800 L mol⁻¹ cm⁻¹ and b = 1.00 cm. Keep those two fixed and only the crowd changes. Three stops, three absorbances, three meter readings — and one cruel little surprise about percent transmittance waiting at the second stop.' },
    { kind: 'heading', text: 'The Calibration Walk: Three Concentrations, One Cruelty' },
    { kind: 'para', text: 'First stop. The solution holds c = 2.5 × 10⁻⁵ mol L⁻¹ of the analyte — a thin crowd, one part in forty thousand. The law prices it: A = εbc = 4,800 × 1.00 × 2.5 × 10⁻⁵ = 0.120. Now ask the meter. The definition run in reverse — T as ten raised to the power minus A — gives T = 0.759, and the meter prints 75.9 %T. Most of the beam made it through — three quarters of the photons walked out the far side. This is the comfortable country: pale solution, bright meter, easy reading. Note the shape of the arithmetic too. One multiply gave the absorbance; one power of ten gave the transmittance. The whole walk is just those two moves, repeated.' },
    { kind: 'para', text: 'Second stop — and here comes the cruelty. Double the crowd exactly: c = 5.0 × 10⁻⁵ mol L⁻¹. The law answers instantly and fairly: A = 4,800 × 1.00 × 5.0 × 10⁻⁵ = 0.240. The absorbance doubled, from 0.120 to 0.240, because absorbance is proportional to concentration — that part of the deal is honest. But look at the meter. It does not print anything near half of 75.9. It prints 57.5 %T. The surviving light did not halve; it fell from 75.9 to 57.5, a drop of just over eighteen points. Why? Because percent transmittance is the wrong kind of number — it slides on the curved log slide while absorbance climbs the straight stairs. Doubling the drinkers takes one equal step up the staircase (0.120 to 0.240) and one unequal slide down the meter (75.9 to 57.5). This is the single most useful surprise in the lesson: A doubles, %T does not halve.' },
    { kind: 'para', text: 'Third stop — the crowd goes up ten-fold. c = 2.5 × 10⁻⁴ mol L⁻¹, ten times the first stop. The law keeps its proportion perfectly: A = 4,800 × 1.00 × 2.5 × 10⁻⁴ = 1.20 — ten-fold the first absorbance, exactly as promised. But the meter has nearly died. T reads 0.063, and the meter prints 6.3 %T. Barely six photons in a hundred make it out. The solution is deeply colored now, nearly opaque at this wavelength. The staircase is complete: three crowds, three absorbances walking 0.120, 0.240, 1.20, three meter readings sliding 75.9, 57.5, 6.3. The absorbance rose by fair multiples. The meter fell by cruel ones. Both behaviors come from the same law, and the table below pins the whole register in one honest grid.' },
    { kind: 'table', caption: 'the calibration register — ε 4,800 L mol⁻¹ cm⁻¹ and b 1.00 cm, priced at three concentrations (LibreTexts spectroscopy modules; OpenStax Chemistry 2e)', head: ['concentration c (mol L⁻¹)', 'absorbance A = εbc', 'transmittance %T', 'what the row teaches'], rows: [
      ['2.5 × 10⁻⁵', '0.120', '75.9', 'the first stop — a thin crowd, most of the beam survives'],
      ['5.0 × 10⁻⁵', '0.240', '57.5', 'double the crowd, double the A — and %T does not halve'],
      ['2.5 × 10⁻⁴', '1.20', '6.3', 'ten-fold the crowd, ten-fold the A — the light is nearly gone'],
    ] },
    { kind: 'para', text: 'The second figure turns that register into a ledger you can read at a glance. Three white boxes stack the three stops, each carrying its concentration, its law-priced absorbance and its meter reading. Beneath them, an amber strip records the fair half of the deal — double the crowd, double the absorbance — and the teal strip carries the surprise home in eight words: A doubles, %T does not halve. Read the ledger top to bottom and you have read the entire walk: fair stairs going up, cruel slide coming down, one law driving both.' },
    { kind: 'figure', caption: 'the calibration ledger: three stops priced at ε 4,800 and b 1.00 cm — 0.120 at 75.9 %T, 0.240 at 57.5 %T, 1.20 at 6.3 %T — with the teal strip naming the cruelty.', svg: fphys10L(680, 372, 'The calibration ledger: box one at concentration 2.5 times ten to the minus fifth molar gives absorbance 0.120 and 75.9 percent transmittance; box two at 5.0 times ten to the minus fifth gives 0.240 and 57.5; box three at 2.5 times ten to the minus fourth gives 1.20 and 6.3; an amber strip notes the fair doubling and a teal strip reads A doubles but percent T does not halve', [
      t10l(340, 24, 'the calibration ledger — three concentrations, one law', 14.5, f10L.ink, 'middle', '700'),
      b10l(40, 44, 600, 58, f10L.white, f10L.sep, 6),
      t10l(340, 66, 'c = 2.5 × 10⁻⁵ M → A = εbc = 0.120', 12.5, f10L.ink, 'middle', '700'),
      t10l(340, 86, 'T = 0.759 → 75.9 %T — most of the beam lives', 11, f10L.tealInk),
      b10l(40, 118, 600, 58, f10L.white, f10L.sep, 6),
      t10l(340, 140, 'c = 5.0 × 10⁻⁵ M → A = 0.240 — doubled, exactly', 12.5, f10L.ink, 'middle', '700'),
      t10l(340, 160, 'T = 0.575 → 57.5 %T — and 57.5 is not half of 75.9', 11, f10L.tealInk),
      b10l(40, 192, 600, 58, f10L.white, f10L.sep, 6),
      t10l(340, 214, 'c = 2.5 × 10⁻⁴ M → A = 1.20 — ten-fold in, ten-fold up', 12.5, f10L.ink, 'middle', '700'),
      t10l(340, 234, 'T = 0.063 → 6.3 %T — the light is nearly gone', 11, f10L.tealInk),
      b10l(40, 268, 600, 30, f10L.amber, f10L.amber, 6),
      t10lp(340, 288, 'absorbance is the fair book — double the crowd, double the A', 12, f10L.white, 'middle', '700'),
      b10l(40, 310, 600, 30, f10L.teal, f10L.teal, 6),
      t10lp(340, 330, 'A doubles, %T does not halve — the log keeps the ledger honest', 12, f10L.white, 'middle', '700'),
    ]) },
    { kind: 'heading', text: 'The Converter Walk: 25.0 %T ↔ 0.602' },
    { kind: 'para', text: 'The staircase used the law forwards — concentration in, absorbance out, meter questioned afterwards. Real benches run the other way. The machine hands you a percent; the notebook wants a log. So practice the converter until it is reflex. A meter reads 25.0 %T. First move: shed the percent clothes — T = 25.0/100 = 0.250. Second move: take the definition A = −log₁₀T, which for meter readings folds into the one-liner A = 2 − log₁₀(%T). Feed it 25.0: log₁₀(25.0) = 1.398, so A = 2 − 1.398 = 0.602. The reading that looked bright-and-easy on the meter was actually a sample that drank more than half the beam — more than two-thirds of it, in fact, since only a quarter survived. This is exactly why notebooks log: the meter flatters, the absorbance confesses.' },
    { kind: 'para', text: 'Now walk the door backwards, because bench work needs both directions. Start from A = 0.602 and rebuild the meter reading. The converter in reverse: log₁₀(%T) = 2 − 0.602 = 1.398. Raise ten to that power: %T = 10¹·³⁹⁸ = 25.0. Home again. The pair 25.0 %T and A 0.602 are one fact in two clothes, and the walk between them is reversible because the logarithm is — every forward step has an exact undo. Landmark pairs like this one are worth carrying in your pocket: when a fresh reading appears on a meter, a memorised pair nearby tells you instantly whether the absorbance will land near 0.1, near 0.6, or near 1.2 — inside the good window or outside it.' },
    { kind: 'para', text: 'The fourth figure draws the converter as a machine with a face. On the left, a semicircular dial carries the percent scale from 100 down to 0, and an orange needle parks at 25.0 %T. On the right, three boxes walk the conversion in order: the percent sheds its coat into the fraction 0.250; the one-line converter computes A = 2 − log₁₀(25.0) = 0.602; and the back-walk returns from 0.602 to exactly 25.0 %T. A teal strip underneath states the quiet truth the whole section rests on: 25.0 %T and A 0.602 are one reading in two clothes. Trace the dial with your eyes, then the boxes, then the strip — that triangle is the converter.' },
    { kind: 'figure', caption: 'the converter dial: the needle parked at 25.0 %T, the three-box walk to A = 2 − log₁₀(25.0) = 0.602 and back, and the teal strip on one reading in two clothes.', svg: fphys10L(680, 360, 'The converter dial: a semicircular gauge with ticks at 100, 75, 50, 25 and 0 percent transmittance and an orange needle parked at 25; three boxes on the right walk the reading to a fraction 0.250, then to absorbance A equals 2 minus log ten of 25.0 equals 0.602, then back to 25.0 percent; a teal strip says the two numbers are one reading in two clothes', [
      t10l(340, 24, 'the converter dial — one reading, two clothes', 14.5, f10L.ink, 'middle', '700'),
      `<path d="M 50 250 A 120 120 0 0 1 290 250" stroke="${f10L.sep}" stroke-width="6" fill="none"/>`,
      t10l(46, 272, '100', 10.5, f10L.ink),
      t10l(82, 160, '75', 10.5, f10L.ink),
      t10l(170, 120, '50', 10.5, f10L.ink),
      t10l(258, 160, '25', 10.5, f10L.ink),
      t10l(294, 272, '0', 10.5, f10L.ink),
      l10l(170, 250, 255, 165, f10L.orange, 3),
      c10l(170, 250, 6, f10L.ink),
      t10l(170, 300, 'the meter reads 25.0 %T', 12, f10L.ink, 'middle', '700'),
      b10l(360, 56, 280, 54, f10L.white, f10L.sep, 6),
      t10l(500, 78, 'meter says 25.0 %T → T = 0.250', 12.5, f10L.ink, 'middle', '700'),
      t10l(500, 96, 'the percent sheds its coat', 10.5, f10L.tealInk),
      b10l(360, 122, 280, 54, f10L.white, f10L.sep, 6),
      t10l(500, 144, 'A = 2 − log₁₀(25.0) = 0.602', 12.5, f10L.ink, 'middle', '700'),
      t10l(500, 162, 'the one-line converter', 10.5, f10L.tealInk),
      b10l(360, 188, 280, 54, f10L.white, f10L.sep, 6),
      t10l(500, 210, 'A 0.602 → 25.0 %T — walk it back', 12.5, f10L.ink, 'middle', '700'),
      t10l(500, 228, 'the same door, both directions', 10.5, f10L.tealInk),
      b10l(40, 316, 600, 30, f10L.teal, f10L.teal, 6),
      t10lp(340, 336, '25.0 %T and A 0.602 are one reading in two clothes', 12, f10L.white, 'middle', '700'),
    ]) },
    { kind: 'heading', text: 'The Calibration Curve: The Law as a Straight Line' },
    { kind: 'para', text: 'Now draw the law. Put concentration on the horizontal axis, absorbance on the vertical. The Beer-Lambert law, A = εbc with ε and b fixed, says the plot is a straight line through the origin, and its slope is the fixed product εb. On this lesson’s bench the slope is 4,800 L mol⁻¹ — the molar absorptivity 4,800 times the one-centimetre path. The three walk states must sit on that line, and they do: 2.5 × 10⁻⁵ M sits at A 0.120, 5.0 × 10⁻⁵ at 0.240, 2.5 × 10⁻⁴ at 1.20. Each point is ten-fold or double its neighbor in exactly the way the law demands. A curve this obedient is called a calibration curve, and building one is usually the first hour of any quantitative spectrophotometry job: make three or five known solutions, read each one, plot the dots, and let the straight line settle through them.' },
    { kind: 'para', text: 'The line earns its keep the moment an unknown appears. Measure the unknown’s absorbance — say the meter, after conversion, hands you A = 0.240. The law runs backwards in one division: c = A/(εb) = 0.240/4,800 = 5.0 × 10⁻⁵ mol L⁻¹. Graphically, you would slide along at height 0.240 until you met the line, then drop straight down and read the concentration off the horizontal axis. Same answer either way, because the line is the law. Notice what the unknown does not need: no knowledge of ε as a separate number, no separate path-length correction — just the slope of a line drawn from solutions you prepared yourself. The knowns carry the glassware’s and the instrument’s quirks along with them, so the unknown is judged by its own family. That is why calibration beats bare formula in real labs.' },
    { kind: 'para', text: 'The third figure shows the whole machine in one frame. The straight teal line runs through the origin with slope εb = 4,800 L mol⁻¹. The three walk dots sit exactly on it — 0.120, 0.240 and 1.20 at their concentrations. A faint teal band crosses the plot between A = 0.2 and A = 0.8: that is the working window the next section defends, and the middle dot lives inside it while the outer two stray outside on either side. Read the figure once as physics — a law drawn as a line — and once as craft — a ruler for pricing unknowns — and the lesson’s two halves click together.' },
    { kind: 'figure', caption: 'the calibration curve: absorbance against concentration, the straight line of slope εb = 4,800 L mol⁻¹ through the origin, the three walk dots on it, and the A 0.2–0.8 working window shaded.', svg: fphys10L(680, 420, 'The calibration curve: concentration from zero to 2.5 times ten to the minus fourth molar on the horizontal, absorbance from zero to 1.3 on the vertical, a shaded working window band between A 0.2 and A 0.8, a straight line through the origin of slope 4,800 litres per mole, and three orange dots on the line at 0.120, 0.240 and 1.20', [
      t10l(340, 24, 'the calibration curve — the law drawn as a straight line', 14.5, f10L.ink, 'middle', '700'),
      `<rect x="70" y="173.8" width="550" height="124.7" fill="${f10L.faint}" fill-opacity="0.35"/>`,
      l10l(70, 173.8, 620, 173.8, f10L.tealInk, 1.2, '6 4'),
      l10l(70, 298.5, 620, 298.5, f10L.tealInk, 1.2, '6 4'),
      t10l(96, 190, 'the working window: A 0.2 → 0.8', 11.5, f10L.tealInk, 'start', '700'),
      l10l(70, 58, 70, 340, f10L.ink, 1.8),
      l10l(70, 340, 620, 340, f10L.ink, 1.8),
      t10l(58, 54, 'A', 13, f10L.ink, 'middle', '700'),
      t10l(62, 344, '0', 10.5, f10L.ink, 'end'),
      t10l(62, 302.5, '0.2', 10.5, f10L.ink, 'end'),
      t10l(62, 177.8, '0.8', 10.5, f10L.ink, 'end'),
      l10l(70, 340, 620, 90.8, f10L.teal, 2.5),
      t10l(330, 278, 'slope = εb = 4,800 L mol⁻¹', 11.5, f10L.tealInk, 'middle', '700'),
      d10l(125, 315.1, f10L.orange),
      t10l(125, 303, '0.120', 11, f10L.ink),
      t10l(125, 356, '2.5 × 10⁻⁵', 10.5, f10L.ink),
      d10l(180, 290.2, f10L.orange),
      t10l(180, 276, '0.240', 11, f10L.ink),
      t10l(180, 370, '5.0 × 10⁻⁵', 10.5, f10L.ink),
      d10l(620, 90.8, f10L.orange),
      t10l(606, 84, '1.20', 11, f10L.ink, 'end'),
      t10l(620, 356, '2.5 × 10⁻⁴', 10.5, f10L.ink, 'end'),
      t10l(290, 356, '1.0 × 10⁻⁴', 10.5, f10L.ink),
      t10l(510, 356, '2.0 × 10⁻⁴', 10.5, f10L.ink),
      t10l(345, 392, 'c, the concentration (mol L⁻¹)', 12, f10L.ink, 'middle', '700'),
    ]) },
    { kind: 'heading', text: 'The Working Window and the Honest Edges' },
    { kind: 'para', text: 'A ruler is only trustworthy in its middle. On a real spectrophotometer, very pale solutions push the meter reading high — 90, 95, 99 %T — and there the difference between two similar solutions is a sliver of percent, easily drowned by stray noise. Very dark solutions push the reading low — a few percent or less — and there almost no light reaches the detector at all, so the reading starves. Between the two miseries sits the comfortable band: absorbance from about 0.2 to 0.8. Inside that window, a small error in concentration makes only a small error in absorbance, and the meter still has plenty of light to think with. That is the working window, and the bench craft that follows from it is simple: when a reading lands outside 0.2 to 0.8, dilute or concentrate the sample until it lands inside. The walk’s middle state, A = 0.240, lives comfortably in the window; the pale 0.120 and the dark 1.20 sit outside it on either side.' },
    { kind: 'para', text: 'The law also deserves honesty about where it bends. It is a limiting law — exact in thin, well-behaved solutions, less exact at the edges. Three bends matter. At high concentration the drinkers stop behaving independently: molecules associate, cluster and shade one another, and the tidy proportionality of A to c starts to sag off the straight line. Stray light is the instrument’s own sin: a little light reaches the detector without crossing the sample, and when the true surviving beam is nearly empty — dark solutions, high absorbance — that uninvited light inflates the reading and bends the line downward. And ε is not a constant forever: the molar absorptivity depends on wavelength, so quoting a single ε only makes sense at one named wavelength — conventionally λmax, the peak of the absorption band, where the value is largest and the reading steadiest. Quote ε at λmax, work inside the window, keep the crowd thin — those three habits keep the law honest.' },
    { kind: 'para', text: 'Stand back and count what the lesson banked. Two numbers for the light budget: T = P/P₀ and its meter clothes %T = T × 100. One logarithm to make bookkeeping straight: A = −log₁₀T, with the one-line converter A = 2 − log₁₀(%T), landing 25.0 %T at A 0.602. One priced law: A = εbc, units cancelling to a clean dimensionless product. One walked staircase: 0.120 at 75.9 %T, 0.240 at 57.5, 1.20 at 6.3 — with the cruelty named that A doubles while %T never halves. One straight line with slope εb = 4,800 L mol⁻¹ that turns unknowns into concentrations. And one window, 0.2 to 0.8, plus three honest bends. The seats ahead lean on this law constantly: ultraviolet and visible spectra of real chromophores are read through cuvettes exactly like these, and the color of every colored thing you will ever meet is, in the end, a Beer-Lambert subtraction.' },
    { kind: 'callout', tone: 'insight', title: 'Why −log₁₀ and not the fraction itself', text: 'A fraction like 0.759 compresses badly: halve the light again and you write 0.379, then 0.190 — the numbers crowd near zero and no graph spreads them out. Take −log₁₀ and the same story reads 0.120, 0.420, 0.720 — a ladder where every ten-fold darkening is one neat step. Logarithms turn multiplication of survivals into addition of absorbances, which is why stacked cells simply add their A values.' },
    { kind: 'terms', items: [
      { term: 'transmittance (T)', def: 'the fraction of the beam that gets through: T = P/P₀ — leaving power over arriving power; a thin-crowd solution passes T = 0.759 of the light.' },
      { term: 'percent transmittance (%T)', def: 'transmittance in meter clothes, %T = T × 100; the walk’s meter slides 75.9 → 57.5 → 6.3 while the absorbance climbs fair stairs.' },
      { term: 'absorbance (A)', def: 'the log of the missing light: A = −log₁₀T = log₁₀(I₀/I) = 2 − log₁₀(%T); each whole unit of A is one ten-fold cut in the survivor.' },
      { term: 'molar absorptivity (ε)', def: 'the drinker’s price tag in L mol⁻¹ cm⁻¹ — the absorbance one mole per litre would buy in one centimetre; our analyte charges 4,800, quoted at λmax.' },
      { term: 'path length (b)', def: 'the width of light’s ride through the sample, in cm; the standard cuvette gives b = 1.00 cm, so the calibration slope collapses to ε alone.' },
      { term: 'Beer-Lambert law', def: 'A = εbc with ε in L mol⁻¹ cm⁻¹, b in cm, c in mol L⁻¹ — the product cancels dimensionless; absorbance is proportional to all three factors at once.' },
      { term: 'calibration curve', def: 'the A-versus-c straight line through the origin whose slope is εb = 4,800 L mol⁻¹ on this bench; unknowns read off it by c = A/(εb).' },
      { term: 'working window', def: 'the absorbance band 0.2–0.8 where small concentration errors stay small absorbance errors and the detector still has light to spare; read outside it and the line bends.' },
    ] },
    { kind: 'exercises', title: 'Work the law', sets: [
      { level: 'L2', questions: [
        { q: 'Run the walk’s first stop yourself, with the bench set exactly as in the lesson: ε = 4,800 L mol⁻¹ cm⁻¹, b = 1.00 cm, and a solution holding c = 2.5 × 10⁻⁵ mol L⁻¹ of the analyte. Compute the absorbance the law promises, then work out the transmittance and the percent reading the meter will show.',
          solution: 'Sol. Lay the law on the bench: A = εbc, with every constant known. Now, multiply the three factors: 4,800 × 1.00 × 2.5 × 10⁻⁵ = 0.120, so the absorbance is a small, comfortable 0.120. So, ask what fraction of the beam survives: the definition A = −log₁₀T run in reverse gives T = 0.759 here, because a drink of barely a tenth of a decade leaves most of the light alive. So, dress the fraction for the meter: %T = T × 100 = 75.9, so the needle parks at 75.9 %T and most of the beam walks out alive. Hence, the first stop reads A = 0.120 and 75.9 %T — a thin crowd, a bright meter, and the law priced it in one multiply.',
          answer: 'A = 0.120 and the meter reads 75.9 %T (T = 0.759)' },
        { q: 'Stay at the first stop — c = 2.5 × 10⁻⁵ mol L⁻¹, A = 0.120, 75.9 %T — and then dilute: halve the crowd to c = 1.25 × 10⁻⁵ mol L⁻¹, keeping the same ε = 4,800 and the same b = 1.00 cm. Predict the new absorbance and the new meter reading, and notice which one moved fairly.',
          solution: 'Sol. Trust the proportionality first: the Beer-Lambert law says A grows in strict proportion to c, and halving c must halve A. Now, price the diluted crowd: A = εbc = 4,800 × 1.00 × 1.25 × 10⁻⁵ = 0.060 — exactly half of 0.120, the fair bookkeeping the law promised. So, rebuild the survivor fraction: with A at 0.060 the transmittance climbs to T = 0.871, because light freed from ten-folds of drink returns on the log slide, not the stairs. So, dress it for the meter: %T = 87.1 — and notice that 87.1 is nowhere near half of 75.9; the meter jumped up by only eleven points while the absorbance fell by exactly one half. Hence, the diluted solution reads A = 0.060 and 87.1 %T — the absorbance halves on cue, and the percent never obeys halves.',
          answer: 'A = 0.060 (halved) and 87.1 %T (T = 0.871) — the meter never halves',
          figures: [{ caption: 'the dilution ladder: c halved from 2.5 × 10⁻⁵ to 1.25 × 10⁻⁵ M takes A from 0.120 to 0.060, and the meter jumps from 75.9 %T to 87.1 %T.', svg: fphys10L(640, 300, 'The dilution ladder: box one is the start at concentration 2.5 times ten to the minus fifth molar with absorbance 0.120 and 75.9 percent; box two halves the crowd to 1.25 times ten to the minus fifth; box three prices the law at absorbance 0.060; a teal strip lands the transmittance at 0.871 giving 87.1 percent, never half of 75.9', [
            t10l(320, 24, 'the dilution ladder — halve the crowd, halve the absorbance', 14, f10L.ink, 'middle', '700'),
            b10l(40, 44, 560, 48, f10L.white, f10L.sep, 6),
            t10l(320, 64, 'start: c = 2.5 × 10⁻⁵ M → A 0.120, 75.9 %T', 12.5, f10L.ink, 'middle', '700'),
            t10l(320, 82, 'the walk’s first state, priced and metered', 10.5, f10L.tealInk),
            b10l(40, 104, 560, 48, f10L.white, f10L.sep, 6),
            t10l(320, 124, 'halve the crowd: c = 1.25 × 10⁻⁵ M', 12.5, f10L.ink, 'middle', '700'),
            t10l(320, 142, 'same ε 4,800, same b 1.00 cm — only c moves', 10.5, f10L.tealInk),
            b10l(40, 164, 560, 48, f10L.white, f10L.sep, 6),
            t10l(320, 184, 'A = εbc = 0.060 — halved with the crowd', 12.5, f10L.ink, 'middle', '700'),
            t10l(320, 202, 'the law keeps its proportion exactly', 10.5, f10L.tealInk),
            b10l(40, 226, 560, 46, f10L.teal, f10L.teal, 6),
            t10lp(320, 244, 'T climbs to 0.871 → 87.1 %T — never half of 75.9', 12.5, f10L.white, 'middle', '700'),
            t10lp(320, 262, 'the meter jumps on the log slide; the log stays fair', 11, f10L.white, 'middle'),
          ]) }] },
        { q: 'A meter hands you a reading of 25.0 %T and you want the notebook number. Convert 25.0 %T to absorbance using the one-line converter, then walk the door backwards from your answer and confirm it lands home on 25.0 %T.',
          solution: 'Sol. Write the one-line converter first: A = 2 − log₁₀(%T), which is the definition A = −log₁₀T wearing meter clothes, since log₁₀(100) = 2. Now, feed it the reading: log₁₀(25.0) = 1.398, so A = 2 − 1.398 = 0.602. So, walk backwards to prove the door swings both ways: log₁₀(%T) = 2 − 0.602 = 1.398, and raising ten to 1.398 returns %T = 25.0 exactly. Hence, 25.0 %T and A = 0.602 are one reading in two clothes — forward through the converter lands 0.602, and the back-walk lands home on 25.0.',
          answer: 'A = 2 − log₁₀(25.0) = 0.602, and back again A 0.602 → 25.0 %T' },
      ] },
      { level: 'L4', questions: [
        { q: 'An unknown solution of the same analyte sits in the same bench cell — ε = 4,800 L mol⁻¹ cm⁻¹, b = 1.00 cm — and its meter reads 50.0 %T. Convert to absorbance, then run the Beer-Lambert law backwards to price the unknown’s concentration.',
          solution: 'Sol. Convert the meter reading first: T = 50.0/100 = 0.500, and A = −log₁₀(0.500) = 0.301 — the converter’s cousin, since log₁₀(50.0) = 1.699 and 2 − 1.699 lands on 0.301. Now, run the law backwards: A = εbc solved for the crowd gives c = A/(εb). So, divide: c = 0.301/(4,800 × 1.00) = 0.301/4,800 = 6.27 × 10⁻⁵ mol L⁻¹. So, sanity-check the size: the unknown sits between the walk’s first and second stops — more crowd than 2.5 × 10⁻⁵ at A 0.120, less than the A 0.602 of 25.0 %T territory would demand — and 6.27 × 10⁻⁵ fits that gap neatly. Hence, the unknown’s absorbance is 0.301 and its concentration is 6.27 × 10⁻⁵ mol L⁻¹ — meter to log to law, three moves, one answer.',
          answer: 'A = 0.301 and c = 6.27 × 10⁻⁵ mol L⁻¹',
          figures: [{ caption: 'the unknown ledger: 50.0 %T converts to A 0.301, and the law backwards gives c = 0.301/4,800 = 6.27 × 10⁻⁵ M.', svg: fphys10L(640, 300, 'The unknown ledger: box one reads the meter at 50.0 percent giving a fraction of 0.500; box two converts to absorbance 0.301; box three runs the law backwards dividing 0.301 by 4,800; a teal verdict strip names the unknown concentration 6.27 times ten to the minus fifth molar on the epsilon 4,800, b 1.00 centimetre bench', [
            t10l(320, 24, 'the unknown ledger — from 50.0 %T to a concentration', 14, f10L.ink, 'middle', '700'),
            b10l(40, 44, 560, 48, f10L.white, f10L.sep, 6),
            t10l(320, 64, 'the meter reads 50.0 %T → T = 0.500', 12.5, f10L.ink, 'middle', '700'),
            t10l(320, 82, 'the fraction that survived the cell', 10.5, f10L.tealInk),
            b10l(40, 104, 560, 48, f10L.white, f10L.sep, 6),
            t10l(320, 124, 'A = 2 − log₁₀(50.0) = 0.301', 12.5, f10L.ink, 'middle', '700'),
            t10l(320, 142, 'one line of the converter, meter to notebook', 10.5, f10L.tealInk),
            b10l(40, 164, 560, 48, f10L.white, f10L.sep, 6),
            t10l(320, 184, 'c = A/(εb) = 0.301/4,800 = 6.27 × 10⁻⁵ M', 12.5, f10L.ink, 'middle', '700'),
            t10l(320, 202, 'the Beer-Lambert law run backwards for the crowd', 10.5, f10L.tealInk),
            b10l(40, 226, 560, 46, f10L.teal, f10L.teal, 6),
            t10lp(320, 244, 'verdict: the unknown sits at 6.27 × 10⁻⁵ M', 12.5, f10L.white, 'middle', '700'),
            t10lp(320, 262, 'A 0.301 · ε 4,800 L mol⁻¹ cm⁻¹ · b 1.00 cm', 11, f10L.white, 'middle'),
          ]) }] },
        { q: 'Build the calibration machine and use it. The bench keeps ε = 4,800 L mol⁻¹ cm⁻¹ and b = 1.00 cm, so a plot of absorbance against concentration is a straight line. State the slope of that line, check it against the walk’s second stop, then read off the concentration of an unknown whose absorbance lands at A = 0.240.',
          solution: 'Sol. Name the slope first: the line is A = εbc plotted against c, so its slope is the fixed product εb = 4,800 × 1.00 = 4,800 L mol⁻¹ — the line climbs 0.120 for every step of 2.5 × 10⁻⁵ mol L⁻¹. Now, check the slope against a known stop: at c = 5.0 × 10⁻⁵, the line predicts A = 4,800 × 5.0 × 10⁻⁵ = 0.240, which is exactly the walk’s second stop — the dots and the line agree. So, read the unknown: its absorbance is 0.240, and the law backwards gives c = A/(εb) = 0.240/4,800 = 5.0 × 10⁻⁵ mol L⁻¹. Hence, the calibration slope is εb = 4,800 L mol⁻¹, and the unknown reading A = 0.240 sits at 5.0 × 10⁻⁵ mol L⁻¹ — the line is the law, and the law divides back down.',
          answer: 'slope = εb = 4,800 L mol⁻¹; the unknown at A 0.240 reads c = 5.0 × 10⁻⁵ mol L⁻¹' },
        { q: 'Grade the walk against the working window and the honest edges. Of the three walk states — A 0.120, A 0.240 and A 1.20 — say which sit inside the comfortable A 0.2–0.8 window and which stray outside, explain why the window matters for errors, and name the three bends that pull real curves off the straight line.',
          solution: 'Sol. Set the window’s walls first: the comfortable band runs from A = 0.2 to A = 0.8, where the meter still has light to spare and small concentration errors stay small absorbance errors. Now, grade the stops: A = 0.240 sits inside the band — the walk’s one well-dressed state. A = 0.120 falls below the wall, where a similar solution would read high percent and tiny differences drown in noise. A = 1.20 towers above it, where the beam arrives starved — 6.3 %T — and the reading trembles. So, name the three bends that warp real lines: at high concentration the drinkers associate and shade one another, and proportionality sags; stray light sneaks to the detector without crossing the sample and inflates dark readings; and ε varies with wavelength, so it must be quoted at λmax, the band’s peak. Hence, only the 0.240 stop lives in the window, and the honest bench keeps solutions inside 0.2–0.8, thin-crowded, stray-light-free and quoted at λmax.',
          answer: 'A 0.240 inside the 0.2–0.8 window; 0.120 below and 1.20 above; the bends are association at high c, stray light, and ε quoted at λmax' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'Absorbance is defined by which line?',
        options: ['A = −log₁₀T — the negative log of the transmitted fraction, also A = 2 − log₁₀(%T)', 'A = T/P₀ — the fraction of light the cuvette let past, unlogged', 'A = 10 × %T — the meter percent times ten', 'A = log₁₀T — the plain log with no minus sign', 'A = ε + b + c — the three factors added together'],
        answer: 0,
        explain: 'The pinned definition is A = −log₁₀T, equivalently log₁₀(I₀/I) or 2 − log₁₀(%T), so option A is right. Option B writes a bare fraction — that shape belongs to T itself, not to A. Option C invents a linear scaling the law never uses; percent times ten has no log in it. Option D drops the minus sign, which would make absorbance negative for every real sample, since T is below 1. Option E adds the three factors, but the law multiplies them: A = εbc.' },
      { q: 'On the lesson’s bench — ε 4,800 L mol⁻¹ cm⁻¹, b 1.00 cm — a solution at c = 2.5 × 10⁻⁴ mol L⁻¹ has absorbance',
        options: ['0.120 — the first stop’s price', '0.240 — the doubled stop’s price', '1.20 — ten-fold the crowd, ten-fold the A', '6.3 — the number the meter prints', '0.602 — the converter landmark'],
        answer: 2,
        explain: 'The law prices it in one multiply: A = εbc = 4,800 × 1.00 × 2.5 × 10⁻⁴ = 1.20, so option C is right. Option A is the first stop, priced at ten times lower concentration. Option B belongs to 5.0 × 10⁻⁵ M, the doubled stop. Option D quotes 6.3 %T — a meter reading, not an absorbance. Option E is the converter landmark for 25.0 %T, unrelated to this concentration.' },
      { q: 'Doubling the crowd from c = 2.5 × 10⁻⁵ to 5.0 × 10⁻⁵ mol L⁻¹ moves the meter from 75.9 %T to',
        options: ['75.9 — percent transmittance ignores concentration', '37.95 — %T must halve when c doubles', '57.5 — because A doubled from 0.120 to 0.240', '6.3 — every doubling kills the light outright', '0.240 — the new transmittance equals the new absorbance'],
        answer: 2,
        explain: 'Doubling c doubles A (0.120 → 0.240), and the transmittance falls to T = 0.575, so the meter reads 57.5 %T — option C. Option A would mean the meter never notices the crowd, which contradicts the law. Option B is the cruelty trap: %T does not halve, because it slides on the log curve while A climbs straight stairs. Option D is the ten-fold stop’s reading, far beyond one doubling. Option E confuses clothes: 0.240 is an absorbance, and absorbance is never a percent.' },
      { q: 'A meter reads 25.0 %T. The absorbance is',
        options: ['0.120 — the pale first stop', '0.240 — the doubled stop', '1.20 — the dark ten-fold stop', '2.00 — the log’s ceiling on every dial', '0.602 — from A = 2 − log₁₀(25.0)'],
        answer: 4,
        explain: 'The one-line converter gives A = 2 − log₁₀(25.0) = 2 − 1.398 = 0.602, so option E is right. Options A, B and C are the walk’s three staircase prices — 0.120, 0.240 and 1.20 — none of which belongs to 25.0 %T. Option D grabs the constant 2 in the converter and calls it the answer, but 2 is the anchor from log₁₀(100), not the absorbance itself; the reading 25.0 %T means a quarter of the beam survived, a bit more than half a decade of drink.' },
      { q: 'On this lesson’s bench, the calibration curve of A against c is a straight line whose slope is',
        options: ['zero — A against c would be flat', 'εb = 4,800 L mol⁻¹ — climbing 0.120 for every 2.5 × 10⁻⁵ mol L⁻¹ step', '1.00 — only the path length sets the tilt', '0.602 — the converter constant decides the slope', '2.00 — the log anchor from the percent clothes'],
        answer: 1,
        explain: 'With ε and b fixed, A = εbc is a line through the origin with slope εb = 4,800 × 1.00 = 4,800 L mol⁻¹, and 4,800 × 2.5 × 10⁻⁵ = 0.120 — so option B is right. Option A denies proportionality, which the whole calibration method runs on. Option C keeps only b and forgets that ε prices the climb. Option D is a landmark absorbance from the converter, not a slope. Option E is the log₁₀(100) anchor inside the percent clothes, carrying no slope information at all.' },
    ] },
  ],
}
