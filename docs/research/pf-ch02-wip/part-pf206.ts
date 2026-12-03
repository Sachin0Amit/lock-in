import type { Lesson } from '../../../src/data/library/types'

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
