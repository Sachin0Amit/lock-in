import type { Lesson } from '../../../src/data/library/types'

const c4 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f4 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const pf4Svg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pf4Txt = (x: number, y: number, s: string, size = 13, color = c4.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${f4}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pf4Line = (x1: number, y1: number, x2: number, y2: number, color = c4.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pf4Box = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pf4Circle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pf4Arrow = (x1: number, y1: number, x2: number, y2: number, color = c4.ink, w = 1.8): string =>
  pf4Line(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

export const lessonPf104: Lesson = {
  id: 'pf-the-physicists-tool-kit',
  number: '1.4',
  title: 'The Physicist\u2019s Tool Kit',
  concepts: ['trigonometry', 'indirect measurement', 'similar triangles', 'graphs', 'slope as rate', 'area under curve', 'rates of change', 'data tables'],
  objectives: [
    'Use the three right-triangle ratios to turn an angle and one distance into another distance',
    'Recognize similar triangles as the engine behind shadow, parallax and scale drawings',
    'Read a position-time graph as a pattern and compute its slope as a rate with units',
    'Distinguish average rate over an interval from the instantaneous rate at a point',
    'Run the data cycle from collection through table and graph to an honest claim',
  ],
  prerequisites: ['pf-the-si-system'],
  sources: ['hrw-fop-measurement'],
  blocks: [
    { kind: 'heading', text: 'Measure, Then Transform' },
    { kind: 'para', text: 'Lesson 1.2 handed every measurement a shared ruler; this lesson hands the measurer the tools that stretch it. The toolkit has three master tools, and each is a transformation: trigonometry turns an angle plus one distance into another distance, graphs turn a table of readings into a visible pattern, and rates turn a pattern into a claim about how fast something changes. None of the three requires new equipment — a protractor, a notebook and honest arithmetic are the whole kit — yet together they let a person measure a tree they cannot climb, a river they cannot cross, and a speed they cannot touch.' },
    { kind: 'para', text: 'The transformations earn the name of tools because they are reusable across the whole subject. The same right-triangle ratio that sizes a flagpole reappears in the parallax triangle that sizes a star\u2019s distance; the same slope arithmetic that reads a runner\u2019s graph reappears in every motion chapter this book contains; the same data cycle that turns stopwatch readings into a claim turns laboratory work into physics. This lesson builds each tool once, on small and checkable examples, so that later chapters can reach for them without ceremony. The examples are chosen so every number in them is pinned and verifiable — a habit inherited from the whole chapter.' },
    { kind: 'callout', tone: 'insight', title: 'Why transformation beats bigger instruments', text: 'A ladder long enough to reach a treetop costs more than the mathematics that replaces it. Every tool in this lesson converts a hard measurement into two easy ones: an angle you can sight and a distance you can pace. The conversion is exact — carried by ratios, not approximations — which is why indirect measurement is not a compromise but the professional standard. Physics constantly measures the unreachable this way, from building heights to stellar distances.' },
    { kind: 'terms', items: [
      { term: 'Indirect measurement', def: 'Determining a quantity from other, more accessible quantities through a fixed mathematical relation — the toolbox\u2019s common purpose.' },
      { term: 'Similar triangles', def: 'Triangles with equal angles, whose corresponding sides stay in the same ratio no matter the scale.' },
      { term: 'Slope', def: 'The rise of a graph line divided by its run; on a position-time graph, the rate of change of position — the speed.' },
      { term: 'Rate of change', def: 'How fast one quantity changes per unit of another; the meaning a graph\\u2019s slope carries.' },
    ] },

    { kind: 'heading', text: 'Trigonometry: Angles Into Distances' },
    { kind: 'para', text: 'The first tool is the trigonometry of the right triangle, and it needs only three ratios. In any right triangle, name the sides relative to one acute angle $\\theta$: the hypotenuse is the side across from the right angle, the opposite side is across from $\\theta$, and the adjacent side is beside $\\theta$. The three ratios carry names that have been standard for centuries, and each fixes a proportion that depends on the angle alone.' },
    { kind: 'equation', latex: '\\sin\\theta = \\frac{\\text{opposite}}{\\text{hypotenuse}} \\qquad \\cos\\theta = \\frac{\\text{adjacent}}{\\text{hypotenuse}} \\qquad \\tan\\theta = \\frac{\\text{opposite}}{\\text{adjacent}}', note: 'The three right-triangle ratios: fixed by the angle, independent of the triangle\\u2019s size.' },
    { kind: 'para', text: 'The ratios\u2019 size-independence is the whole magic. Build the triangle out of matchsticks or out of mountain ranges: as long as the angle is $36.87^{\\circ}$, the opposite side is exactly three quarters of the adjacent side, because similar triangles scale every side by the same factor and the ratio of two scaled sides keeps the same value. The school anchors make the idea concrete: $\\sin 30^{\\circ} = 0.5$, $\\cos 60^{\\circ} = 0.5$, $\\tan 45^{\\circ} = 1$. The 3-4-5 triangle — sides three, four, five, the oldest Pythagorean triple — gives the anchor used all lesson: $\\tan\\theta = \\frac{3}{4} = 0.75$, and the angle that owns this tangent is $36.87^{\\circ}$.' },
    { kind: 'para', text: 'One worked height shows the tool at work. Stand 30 m from a tree and sight its top: the elevation angle from the ground line to the sight line is $36.87^{\\circ}$ — the 3-4-5 angle. The tree, the sight line and the ground form a right triangle whose adjacent side is the 30 m you paced and whose opposite side is the height you want. The tangent ratio hands it over: $\\tan 36.87^{\\circ} = 0.75 = \\frac{h}{30}$, so $h = 30 \\times 0.75 = 22.5\\ \\text{m}$. Three quantities entered — an angle, a distance, a ratio — and an unclimbable height came out, exactly.' },
    { kind: 'figure', caption: 'The 3-4-5 indirect-height triangle: a 30 m pace and a 36.87-degree sight angle return a 22.5 m tree, with the 0.75 ratio doing the work.', svg: pf4Svg(620, 380, 'Indirect height measurement with the 3-4-5 right triangle', [
      pf4Txt(310, 26, 'One Angle, One Pace, One Height', 16, c4.tealInk, 'middle', '700'),
      pf4Line(80, 320, 480, 320, c4.ink, 2),
      pf4Line(480, 320, 480, 95, c4.green, 1.8),
      pf4Circle(478, 88, 9, c4.mid),
      pf4Txt(500, 100, 'treetop', 11.5, c4.green, 'start'),
      pf4Line(80, 320, 480, 95, c4.amber, 1.8),
      pf4Txt(300, 190, 'sight line (hypotenuse 37.5 m)', 12, c4.amber, 'middle'),
      pf4Txt(280, 342, 'ground: 30 m paced from the observer', 12, c4.ink, 'middle'),
      pf4Txt(497, 210, 'tree 22.5 m', 12, c4.green, 'start', '700'),
      pf4Circle(80, 320, 5, c4.teal),
      pf4Txt(80, 338, 'observer', 11, c4.tealInk, 'middle'),
      pf4Line(120, 320, 135, 320, c4.orange, 2),
      pf4Line(135, 320, 135, 298, c4.orange, 1.5),
pf4Txt(150, 310, '36.87 deg', 12, c4.orange, 'middle', '700'),
            pf4Box(150, 232, 250, 40, c4.panel2, c4.amber, 7),
      pf4Txt(275, 248, 'tan 36.87 = 3/4 = 0.75', 13, c4.amber, 'middle', '700'),
      pf4Txt(275, 265, 'h = 30 x 0.75 = 22.5 m', 12.5, c4.ink, 'middle'),
      pf4Line(480, 230, 480, 260, c4.sep, 2),
      pf4Txt(310, 366, 'the same ratio survives scaling — that is similar triangles', 11.5, c4.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Choosing the right ratio is half the craft, and the choice has a rule: name the two sides you have and the side you want, then keep the ratio built from exactly those. Want a height from a ground distance? Opposite over adjacent — the tangent. Want a slope\u2019s length from an angle and the height? Hypotenuse over opposite — the reciprocal sine. Want a shadow\u2019s angle from the stick and its shadow? Opposite over adjacent again, solved for the angle. The ratios are not three separate tools but one table consulted at the right row.' },
    { kind: 'para', text: 'The hypotenuse deserves its check, because the sight line is the side most often mis-measured. In the tree problem the sight line’s length came out $37.5\\ \\text{m}$ — the 3-4-5 triangle scaled by 7.5 — and the check costs one Pythagoras line: $\\sqrt{30^{2} + 22.5^{2}} = \\sqrt{900 + 506.25} = \\sqrt{1406.25} = 37.5$. If the hypotenuse had not closed the triple, one of the three inputs would be wrong. The check habit travels with the tool: every indirect triangle closes on itself, and a triangle that refuses to close is announcing which measurement to redo.' },
    { kind: 'example', title: 'The tree height, end to end', steps: [
      'Split: the wanted height is the opposite side; the paced 30 m is the adjacent side; the sight angle is $36.87^{\\circ}$.',
      'Choose the ratio that pairs opposite with adjacent: the tangent.',
      'Take: $\\tan 36.87^{\\circ} = 0.75$, from the 3-4-5 triangle where $\\frac{3}{4} = 0.75$.',
      'Set up: $\\tan\\theta = \\frac{h}{30}$, so $h = 30 \\times 0.75$.',
      'Now, $30 \\times 0.75 = 22.5$.',
      'Check: the hypotenuse the sight line covers is $\\sqrt{30^{2} + 22.5^{2}} = 37.5\\ \\text{m}$ — the 3-4-5 triangle scaled by 7.5, which is consistent.',
      'Hence the tree stands 22.5 m tall, measured with a pace and a sight.',
    ], answer: '22.5 m' },
    { kind: 'table', caption: 'School anchors worth keeping in memory: the three ratios at 30, 45 and 60 degrees.', head: ['Angle', 'sin', 'cos', 'tan'], rows: [
      ['30 deg', '0.5', '0.866', '0.577'],
      ['45 deg', '0.707', '0.707', '1'],
      ['60 deg', '0.866', '0.5', '1.732'],
    ] },
    { kind: 'para', text: 'A sine worked through once makes the third ratio concrete. A ladder of length 5 m leans with its foot 3 m from a wall: the ladder is the hypotenuse, the ground gap is the adjacent side, and the height reached is the opposite side. The angle at the ground satisfies $\\sin\\theta = \\frac{4}{5} = 0.8$ — the 3-4-5 triangle again, now read through the sine — so the height is $5 \\times 0.8 = 4\\ \\text{m}$ and the angle is $53.13^{\\circ}$, the tangent\u2019s complement of 36.87. One anchor triangle, three readings, depending on which two sides the problem hands you: that flexibility is why the table of three ratios, not one, belongs in the kit.' },
    { kind: 'callout', tone: 'warn', title: 'Degrees versus radians — the calculator trap', text: 'Every trigonometric ratio depends on the angle\\u2019s UNIT as well as its value, and calculators keep two modes. In degree mode $\\tan 45 = 1$, the school anchor; in radian mode $\\tan 45$ reads an angle of 45 radians — about seven full turns — and returns a wild number. Chapter 2\u2019s work and every later physics formula takes radians, but this lesson\u2019s sight angles are spoken in degrees. The habit that prevents the trap: before any trigonometric press, check the mode against the unit you actually mean, and convert rather than trust.' },

    { kind: 'para', text: 'Measuring the angle honestly is the tool\u2019s other half, and the instruments are humbler than the mathematics. A protractor sighted along a stretched string returns the elevation angle to a degree or so; a clinometer \u2014 the folded version with a weighted needle \u2014 does the same in one hand. The height’s error follows the angle\u2019s: at 30 m distance, one degree of sight-angle error moves the computed height by roughly half a metre. The professional reply is repetition \u2014 sight the top several times, average the angles \u2014 and the data cycle at this lesson\u2019s end makes that discipline systematic.' },

    { kind: 'heading', text: 'One Ratio, Three Scales' },
    { kind: 'para', text: 'The tree triangle is one member of a family that spans the whole chapter, and seeing the family is seeing the method. Eratosthenes\u2019 measurement of lesson 1.3 ran the same move at planetary scale: a shadow angle of $7.2^{\\circ}$, an arc distance of 5,000 stadia, and the circle relation closing the chain — an angle turning into an arc through a ratio. The parsec ran it at stellar scale: a 1-arcsecond angle, a 1-AU baseline, and the small-angle relation turning the pair into $3.0857 \\times 10^{16}\\ \\text{m}$. The tree ran it at backyard scale: a $36.87^{\\circ}$ angle, a 30 m baseline, and the tangent turning the pair into 22.5 m.' },
    { kind: 'para', text: 'The shared engine underneath all three is similar triangles. Wherever an angle and a baseline pair up with a wanted length, a triangle exists whose proportions the angle fixes; the baseline sets the scale, and the ratio sets the rest. That is why one short table of anchors — $\\sin 30^{\\circ} = 0.5$, $\\tan 45^{\\circ} = 1$, $\\tan 36.87^{\\circ} = 0.75$ — serves the backyard and the galaxy alike. Physics texts return to this move so often precisely because it is scale-free: the same three ratios carry surveying, navigation, optics and the parallax ladder.' },
    { kind: 'para', text: 'Navigation and optics inherit the same triangle. A ship’s officer taking a bearing on a lighthouse runs a tangent from a charted baseline to an offshore distance; an optician tracing a ray through a lens runs sines through the angles the ray makes with the axis. Neither thinks of the tree, but both live on the identical proportion: an angle, a scale-setting side, and the ratio completing the triangle. The kit\u2019s first tool is therefore not a school topic but a lifelong instrument \u2014 the reason this chapter banks it before any physics machinery arrives.' },
    { kind: 'para', text: 'Scale-free reasoning has one caution worth pinning. The ratios are scale-free; the MEASUREMENTS are not. The backyard triangle tolerates a one-degree sight error that would wreck the stellar parallax, whose angles are millionths of a degree; conversely the parallax tolerates a baseline uncertainty that would sink the tree measurement. Precision must match scale \u2014 the same lesson the AU’s exact definition taught in 1.3, met here from the instrument side. Each scale demands its own instruments, and the mathematics serves whichever scale the instruments can reach.' },
    { kind: 'para', text: 'One everyday member of the family closes the section on a practical note. A shadow’s angle at a known time of day gives a building\u2019s height exactly as the tree did \u2014 the Sun plays the sight line \u2014 and the same triangle, inverted, gave ancient miners their tunnel grades and modern road engineers their cut-and-fill slopes. Wherever a ratio of rise to run is quoted in degrees or in a fraction, the 3-4-5 anchors and their neighbors do the converting. The reader has now seen the family at four scales: temple shadow, backyard tree, ocean bearing and stellar parallax \u2014 one method, no new mathematics anywhere.' },
    { kind: 'callout', tone: 'historical', title: 'The same move from shadows to stars', text: 'Eratosthenes\u2019 shadow chain (lesson 1.3), the backyard tree of this lesson, and the stellar parallax that anchors the parsec are one method dressed in three scales. Ancient Greek surveyors called the shadow version skiagraphy — shadow-measuring — and used it on temples and tunnels; nineteenth-century astronomers ran the identical triangle with the Earth\u2019s orbit as the baseline instead of a paced 30 m. The instrument changed, the mathematics never did: angle in, ratio applied, distance out.' },

    { kind: 'heading', text: 'Graphs That Tell the Truth' },
    { kind: 'para', text: 'The second tool is the honest graph. A table of readings is a record; a graph is an argument — the eye sees the pattern the table only stores. The kit\u2019s rules for truth-telling graphs are few and strict. Label each axis with the quantity and its unit, so the graph says what it plots. Choose honest scales: each division the same size, the axes not compressed or stretched to flatter a claim, the origin shown unless there is a stated reason. Plot every point; never silently drop the reading that disagrees, because the outlier is data until proven otherwise. A graph that obeys the rules can be read by a stranger a year later and still tell the truth.' },
    { kind: 'para', text: 'The runner\u2019s record below shows the tool on five pinned readings: position recorded every second. Plotted, the five points sit on one straight line — the pattern the table only implies. The graph\u2019s visual verdict is immediate: equal steps of position per equal step of time, which is the picture of uniform motion. The next section turns that picture into a number with units.' },
    { kind: 'figure', caption: 'Left: the uniform runner\u2019s straight line through the five pinned points, with a slope triangle showing 5 m per 1 s. Right: the curving record of x = 3t\u00b2 with the interval-secant and the point-tangent marked.', svg: pf4Svg(680, 320, 'Two position-time graphs: a straight uniform line and a curving accelerated record', [
      pf4Txt(170, 24, 'uniform: x = 5t', 13.5, c4.tealInk, 'middle', '700'),
      pf4Txt(510, 24, 'curved: x = 3t\u00b2', 13.5, c4.orange, 'middle', '700'),
      pf4Line(60, 250, 300, 250, c4.ink, 2),
      pf4Line(60, 250, 60, 70, c4.ink, 2),
      pf4Txt(180, 274, 't (s)', 11.5, c4.ink, 'middle'),
      pf4Txt(46, 160, 'x (m)', 11.5, c4.ink, 'middle'),
      pf4Line(60, 250, 300, 90, c4.teal, 2),
      pf4Circle(120, 210, 4, c4.teal), pf4Circle(180, 170, 4, c4.teal), pf4Circle(240, 130, 4, c4.teal),
      pf4Line(180, 170, 240, 170, c4.mid, 2, '5 4'),
      pf4Line(240, 170, 240, 130, c4.mid, 2, '5 4'),
      pf4Txt(238, 186, 'run 1 s', 10, c4.mid, 'middle'),
      pf4Txt(262, 152, 'rise 5 m', 10, c4.mid, 'middle'),
      pf4Txt(180, 66, 'slope = 5 m/s', 11.5, c4.teal, 'middle', '700'),
      pf4Line(380, 250, 640, 250, c4.ink, 2),
      pf4Line(380, 250, 380, 70, c4.ink, 2),
      pf4Txt(510, 274, 't (s)', 11.5, c4.ink, 'middle'),
      pf4Txt(366, 160, 'x (m)', 11.5, c4.ink, 'middle'),
      pf4Line(380, 250, 460, 250, c4.orange, 2),
      pf4Line(460, 250, 480, 226, c4.orange, 2),
      pf4Line(480, 226, 500, 178, c4.orange, 2),
      pf4Line(500, 178, 520, 106, c4.orange, 2),
      pf4Line(380, 250, 530, 178, c4.mid, 2, '6 4'),
      pf4Txt(445, 205, 'secant 0-2 s: avg 6 m/s', 10, c4.mid, 'middle'),
      pf4Line(452, 176, 585, 65, c4.amber, 1.8),
      pf4Circle(480, 122, 4.5, c4.amber),
      pf4Txt(565, 100, 'tangent at 2 s: 12 m/s', 10, c4.amber, 'middle'),
      pf4Txt(510, 300, 'the tangent steepens as the curve bends', 11, c4.tealInk, 'middle'),
    ]) },
    { kind: 'table', caption: 'The uniform runner\u2019s record: position read each second.', head: ['t (s)', 'x (m)'], rows: [
      ['0', '0'], ['1', '5'], ['2', '10'], ['3', '15'], ['4', '20'],
    ] },
    { kind: 'para', text: 'The straight line earns a second reading beyond its shape: it is the graph\u2019s promise that the pattern continues between and beyond the recorded points. A table says what happened at five instants; the line claims the rule held everywhere in between. That claim is exactly the kind physics lives on — the pattern, not the inventory — and it is why graphs belong in the tool kit beside the ruler. Every later chapter plots before it derives, because the eye\u2019s verdict on the pattern arrives faster than any algebra.' },
    { kind: 'para', text: 'Honest scaling has one more consequence worth naming: the graph\u2019s message can be stolen by the axes. Compress the time axis and the same data looks flat; stretch it and the same data looks steep. The defence is procedural, not mathematical — fix the unit, fix the division size, plot all the points, and let the pattern speak in the units\\u2019 own voice. When a source\u2019s graph omits its axis units, the graph has told no truth at all, whatever its shape.' },

    { kind: 'para', text: 'Between the plotted points, the straight line is also a fair guess \u2014 and knowing when a guess is fair is part of graph literacy. For uniform motion the line’s straightness licenses interpolation: at 2.5 s the runner’s position is 12.5 m, read from the line with confidence, because the pattern’s rule covers the gaps. Extrapolation \u2014 reading beyond the recorded span \u2014 is braver: the line licenses it only as long as the pattern’s reason holds, and physics supplies the reasons later. The honest habit: interpolate on a straight pattern freely, extrapolate sparingly and label it as a claim.' },
    { kind: 'para', text: 'Reading a graph pattern-first also reverses cleanly into building one. A claim \u2014 the runner moves uniformly \u2014 predicts a straight line through the origin; the data either lands on the predicted line or does not. Prediction-first plotting is how experiments test claims rather than decorate them, and the five pinned points earn their keep by agreeing with the prediction to the millimetre. When a later chapter predicts a curve, the same discipline applies: the prediction’s shape is on the graph before the data arrives.' },
    { kind: 'para', text: 'The axes\u2019 unit labels carry more than decoration \u2014 they decide what the graph can prove. The same five readings plotted as position against time prove a speed; plotted as position against distance walked, they prove nothing about time at all. A graph without axis units is unreadable in principle, and a graph whose units are mislabelled is worse than unreadable because it looks persuasive. The data cycle’s graph stage therefore ends with a unit audit: each axis, one quantity, one unit, stated.' },

    { kind: 'para', text: 'The table itself rewards one more look before the graph replaces it. Read down the position column: 0, 5, 10, 15, 20 \u2014 equal steps of five. Read down the time column: equal steps of one. Equal-per-equal is the arithmetic fingerprint of uniform motion, and the graph merely draws it. A table whose steps GROW \u2014 say 0, 3, 12, 27 \u2014 announces a curve before any plotting begins. Training the eye to read step patterns in tables is the cheapest graph preview there is, and it makes the coming curve section feel inevitable rather than new.' },

    { kind: 'heading', text: 'Slope as Rate' },
    { kind: 'para', text: 'The number hidden in a straight graph line is its slope: the rise divided by the run between any two of its points. On the runner\u2019s graph the rise between the 1 s and 3 s marks is $15 - 5 = 10\\ \\text{m}$ and the run is $3 - 1 = 2\\ \\text{s}$, so the slope is $\\frac{10}{2} = 5\\ \\text{m/s}$. The units matter as much as the number: metres over seconds is a speed. The slope of a position-time graph IS the rate of change of position — and for uniform motion the rate is constant, which is why the line never bends.' },
    { kind: 'para', text: 'Negative slopes belong to the same grammar and deserve one sentence each of respect. A position-time graph that runs downhill \u2014 position decreasing as time advances \u2014 carries a negative slope, and the physical reading is motion back toward the origin: a speed, with the direction reversed. The magnitude alone is the speed; the sign is the direction. Chapter 3\u2019s velocity will formalize exactly this pairing of size and sign, and the seed of it is visible on any graph whose line leans the other way.' },
    { kind: 'derivation', title: 'The slope of the runner\u2019s line', statement: 'Any two points of a straight line give the same slope, so the runner\u2019s rate can be read from any convenient pair of the five pinned readings.', steps: [
      { label: 'Choose two pinned points', formula: '(t_{1}, x_{1}) = (1, 5) \\quad (t_{2}, x_{2}) = (3, 15)', explanation: 'Any pair works; a wide interval keeps the arithmetic clean.' },
      { label: 'Divide rise by run', formula: '\\text{slope} = \\frac{x_{2} - x_{1}}{t_{2} - t_{1}} = \\frac{15 - 5}{3 - 1} = \\frac{10\\ \\text{m}}{2\\ \\text{s}}', explanation: 'The numerator carries metres, the denominator seconds — the units travel with the division.' },
      { label: 'Evaluate with units attached', formula: '\\text{slope} = 5\\ \\text{m/s}', explanation: 'Metres per second is a speed; the graph\\u2019s steepness and the runner\\u2019s rate are the same quantity.' },
    ], result: 'The runner\\u2019s slope is $5\\ \\text{m/s}$ — read off any pair of points, the same at every interval because the motion is uniform.' },
    { kind: 'para', text: 'The any-pair property of a straight line\u2019s slope doubles as an error check. Compute the slope from the first and last pinned points, then from a middle pair: $\\frac{20 - 0}{4 - 0} = 5$ and $\\frac{15 - 5}{3 - 1} = 5$. Agreement says the data is genuinely uniform; disagreement of more than the reading uncertainty says some reading is off pattern and should be re-examined. One arithmetic line, two independent verdicts \u2014 the cheapest consistency test in the kit, and one that scales unchanged to every straight-line dataset this book will meet.' },
    { kind: 'para', text: 'A distinction separates the slope from the value and saves a whole class of errors. The graph’s VALUE at a point is the height \u2014 where the object is; the graph’s SLOPE at a point is the rate \u2014 how fast that height changes. On the runner’s line the value at 3 s is 15 m and the slope is 5 m/s, and neither answers the other\u2019s question. Confusing them produces the classic wrong answer \u2014 quoting a position for a speed \u2014 and the defence is mechanical: before quoting, ask whether the number carries metres or metres per second.' },
    { kind: 'callout', tone: 'theorem', title: 'Uniform motion, stated as a graph law', text: 'When position grows by equal amounts in equal times, the position-time graph is a straight line, and its slope — the same at every interval — is the constant speed. Conversely, a straight position-time graph of nonzero slope IS uniform motion: the straightness is the constancy, made visible. This is the first graph law of mechanics, and chapter 3 builds directly on it.' },
    { kind: 'para', text: 'Slope generalizes far beyond runners. Wherever two quantities are graphed against each other, the slope reads how the vertical one responds to the horizontal one: metres per second here, degrees Celsius per minute for a heating curve, kilometres per litre for a fuel record. The habit of naming the slope\\u2019s units before quoting its value is the habit that keeps rates physical — a bare 5 says nothing, while $5\\ \\text{m/s}$ is a claim about the world that later chapters will test, refine and reuse.' },

    { kind: 'heading', text: 'When the Graph Curves' },
    { kind: 'para', text: 'Straight lines are the special case; curves are the honest rule. The record on the right of the two-graph figure follows $x = 3t^{2}$, the signature of uniform acceleration — the physics of chapter 3 arriving as a preview. Its steepness is not one number but a changing one: the curve starts shallow and bends upward. To read such a graph the toolkit adds a distinction that this chapter can only preview honestly: the AVERAGE rate over an interval, which is one secant\u2019s slope, and the INSTANTANEOUS rate at a point, which is the tangent\u2019s slope there.' },
    { kind: 'para', text: 'Both numbers are computable in the pinned example. The average over the first two seconds is the total distance over the total time: $\\frac{x(2) - x(0)}{2 - 0} = \\frac{12 - 0}{2} = 6\\ \\text{m/s}$. The instantaneous rate at the 2 s mark belongs to the tangent that just grazes the curve there; its slope is 12 m/s. Average 6, instantaneous 12 — both true, and different because the curve is steeper at the end of the interval than on average through it. Confusing the two is the classic graph-reading error, and chapter 3 makes the distinction permanent with the full machinery of derivatives.' },
    { kind: 'derivation', title: 'The average-then-instant chain on x = 3t\u00b2', statement: 'The interval secant gives the average rate; shrinking the interval lets the secant settle onto the tangent, whose slope is the instantaneous rate at the point.', steps: [
      { label: 'Average rate over 0 to 2 s', formula: '\\frac{x(2) - x(0)}{2 - 0} = \\frac{12 - 0}{2} = 6\\ \\text{m/s}', explanation: 'One secant, one number — the rate the whole first two seconds shared on average.' },
      { label: 'Shrink the interval', explanation: 'A secant through 1.9 s and 2.1 s hugs the curve tighter than the 0-to-2 secant; the average it carries is already near the point\u2019s own rate.' },
      { label: 'The tangent at t = 2 s', formula: '\\frac{dx}{dt} = 6t \\quad \\Rightarrow \\quad 6 \\times 2 = 12\\ \\text{m/s}', explanation: 'The tangent touches the curve at the 2 s mark alone; its slope is the instantaneous rate there — the number the curve carries at that point.' },
    ], result: 'Average over 0 to 2 s: $6\\ \\text{m/s}$. Instantaneous at 2 s: $12\\ \\text{m/s}$. The curve\\u2019s steepening lives between them.' },
    { kind: 'para', text: 'Curves appear in physics whenever the rate itself changes \u2014 and the reasons are everywhere. A falling ball speeds up as it falls, so its position-time graph bends upward; a cooling drink slows its own cooling, so its temperature-time graph bends flat. The curve’s bending direction is itself information: upward bend means the rate is growing, downward bend means it is shrinking. Reading bend direction is the graph skill that later chapters will sharpen into second-derivative talk, but the visual act needs no calculus \u2014 only the honesty to look at the whole shape before quoting any number.' },
    { kind: 'para', text: 'The secant arithmetic also shows WHY shrinking the interval sharpens the answer. The 0-to-2 secant blends the whole early history of the motion; a secant from 1.5 s to 2.5 s blends less history and centers on the moment; a secant from 1.99 s to 2.01 s barely blends anything. Each shrink keeps the secant honest but strips away more of the averaging that made it differ from the point. The tangent is the limit of that stripping \u2014 the secant with nothing left to average \u2014 and that picture, not a formula, is what chapter 3 will formalize.' },
    { kind: 'callout', tone: 'warn', title: 'Chapter 3 doorway — average is not instantaneous', text: 'This lesson only previews the distinction; chapter 3\u2019s differentiation makes it permanent and computable for any curve. Until then, carry the picture: a secant\u2019s slope is an average over an interval, a tangent\u2019s slope is the rate at one instant, and a bending curve is exactly the case where the two disagree. On $x = 3t^{2}$ the disagreement is 6 against 12 — a factor of two, not a rounding footnote.' },

    { kind: 'heading', text: 'The Data Cycle' },
    { kind: 'para', text: 'The toolkit\u2019s last tool organizes the others into a working loop. Measurement in practice is not one reading but a cycle: collect the readings, order them in a table, graph them, read the pattern, and state the claim the pattern supports — each stage feeding the next and the claim answering back to the collection. The cycle is the physicist\\u2019s ordinary working day, and its stages are worth naming because each has its own discipline and its own characteristic failure.' },
    { kind: 'para', text: 'Repeats are the cycle\u2019s insurance policy. Any single reading can catch the instrument\u2019s wobble, the eye\u2019s timing error or the world\u2019s random noise; three or five repeats, averaged, drown the randomness and expose the trend. The runner\u2019s five-second record is the repeat discipline in miniature \u2014 enough readings to see the pattern, each one checkable against its neighbors. When the readings disagree beyond the instrument\u2019s own least count, the disagreements themselves are data: they say the phenomenon varies, or the method does, and chapter 2\u2019s error craft will tell them apart.' },
    { kind: 'para', text: 'Least count discipline belongs at the collection stage and nowhere else. The stopwatch reads to a tenth of a second, so a reading of 2.006 s is a fantasy \u2014 the instrument cannot deliver it \u2014 while a reading of 2.0 s is honest. Recording what the instrument actually delivers, and no more digits than it can support, is the discipline that makes the later graph and claim stages trustworthy. Every inflated digit at collection becomes a phantom precision at the claim, and the phantom is what chapter 2 teaches you to hunt.' },
    { kind: 'list', ordered: true, items: [
      'Collect — take the readings, with the instrument\u2019s least count respected and repeats taken where the reading can wobble.',
      'Table — order the readings with units in every header, so the record survives without the collector present.',
      'Graph — plot every point on honestly scaled axes, quantity and unit labelled on each.',
      'Pattern — read the shape: straight line, steady curve, scatter; the pattern is the candidate fact.',
      'Claim — state what the pattern supports, with the uncertainty the data itself shows; no more, no less.',
    ] },
    { kind: 'para', text: 'Two disciplines protect the cycle\\u2019s honesty. First, outliers are processed, not erased: an anomalous reading is either re-measured, kept and shown, or removed with the reason stated — silent deletion is data fraud, whatever the motive. Second, the claim matches the data\\u2019s own precision: five stopwatch readings to a tenth of a second support a rate to about a tenth of a metre per second, not five decimal places. Chapter 2 turns that matching into exact rules; the toolkit version is the professional habit — say what the data says, and stop there.' },
    { kind: 'callout', tone: 'exam', title: 'What examiners ask about graphs and rates', text: 'The reliable points are three. Slope questions: compute rise over run WITH units — a slope without units is half an answer. Area questions: the area under a rate graph accumulates the quantity — under a speed-time graph it is distance; this area meaning is named here and used for years. Reading questions: state the pattern (straight line through the origin, say) before any number, because the pattern is the claim the numbers only support. Practice the cycle, and the graph questions become free marks. One more habit scores quietly: when a question hands you a table, plot before you compute — the shape\u2019s verdict (straight or curving) tells you which machinery the answer needs, and on uniform data it tells you the slope is THE number.' },
    { kind: 'para', text: 'The toolkit\u2019s unity deserves a closing glance before the exercises put it to work. Trigonometry converts angles into lengths; graphs convert records into patterns; slopes convert patterns into rates; the cycle converts all three into honest claims. None of the four needs a laboratory, and together they are the difference between a person who reads physics and a person who does it. Every chapter that follows reaches into this kit without announcing it \u2014 a tangent here, a slope there, a table quietly cycled \u2014 and the reader who owns these tools will find the machinery of mechanics, heat and waves arriving not as new burdens but as new occasions to use what lesson 1.4 installed.' },
    { kind: 'terms', items: [
      { term: 'Tangent', def: 'The straight line that touches a curve at one point and matches its direction there; the tangent\\u2019s slope is the instantaneous rate.' },
      { term: 'Outlier', def: 'A reading far from the pattern\\u2019s company; processed by re-measurement, display, or justified removal — never by silence.' },
    ] },

    { kind: 'quiz', items: [
      { q: 'A sight angle measures 36.87 degrees and the observer stands 30 m from the tree. The height is', options: ['30 x 1.732 = 52.0 m', '30 x 0.866 = 26.0 m', '30 + 0.75 = 30.75 m', '30 x 0.75 = 22.5 m'], answer: 3, explain: 'The tangent pairs opposite (the wanted height) with adjacent (the paced 30 m), and $\\tan 36.87^{\\circ} = 0.75$ from the 3-4-5 triangle. Multiply: $30 \\times 0.75 = 22.5\\ \\text{m}$. The sine and tangent-of-60 options are ratio traps; the addition option is dimensionally absurd.' },
      { q: 'On a position-time graph, the slope of the line represents', options: ['the distance travelled', 'the rate of change of position, the speed', 'the acceleration always', 'the elapsed time'], answer: 0, explain: 'Slope is rise over run — metres over seconds on this graph — which is a speed, the rate at which position changes. Distance travelled is the line\u2019s height, not its steepness; acceleration is the rate of change of the SLOPE, not the slope itself; time is the axis.' },
      { q: 'For the curve x = 3t\u00b2, the average rate over 0 to 2 s and the instantaneous rate at 2 s are respectively', options: ['12 m/s and 12 m/s', '6 m/s and 6 m/s', '12 m/s and 6 m/s', '6 m/s and 12 m/s'], answer: 2, explain: 'A clean check: the average is $\\frac{x(2) - x(0)}{2} = \\frac{12}{2} = 6\\ \\text{m/s}$; the tangent at 2 s carries $6t = 12\\ \\text{m/s}$. The curve steepens, so the point rate exceeds the interval average — order fixed: 6 then 12. Swapping them is the classic error.' },
      { q: 'The rule for outliers in an honest data cycle is', options: ['delete them so the graph is clean', 're-measure, keep or justify removal — never silent deletion', 'average them away with neighbours', 'double their weight to be safe'], answer: 1, explain: 'An outlier is data until proven otherwise: re-measure it, keep and display it, or remove it with the reason stated. Silent deletion corrupts the record whatever the motive; averaging or reweighting hides the anomaly instead of investigating it.' },
      { q: 'The area under a speed-time graph carries the meaning of', options: ['acceleration', 'average speed', 'distance travelled', 'jerk'], answer: 2, explain: 'Speed multiplied by time gives distance, and the area of a graph region accumulates exactly that product — metres per second times seconds is metres. The slope of the same graph (not its area) is the acceleration; average speed would need a total-distance division; jerk belongs to later chapters.' },
    ] },
    { kind: 'para', text: 'The exercises that follow run the kit across its whole range: ratio selections from given sides, slope readings with their units carried honestly, interval averages held apart from point rates, and data-cycle judgments about outliers and claims. Work them with the tools beside you — the anchor table, the any-pair slope rule, the secant-tangent picture — and check every answer\u2019s units before its digits, because that habit is the kit\u2019s own first commandment.' },
    { kind: 'exercises', title: 'Graded exercises', sets: [
      { level: 'L1', questions: [
        { q: 'A wheelchair ramp rises 6 m over a base of 8 m. Show that it is a 3-4-5 triangle scaled, and find the ramp angle\u2019s tangent.', solution: ['Split: the ramp\\u2019s right triangle has legs 6 and 8.', 'Take: $\\frac{6}{8} = 0.75 = \\frac{3}{4}$ — the 3-4-5 ratio.', 'Scale: $\\times 2$ turns 3-4-5 into 6-8-10, so the hypotenuse is 10 m.', 'Hence $\\tan\\theta = 0.75$, the 3-4-5 angle, $36.87^{\\circ}$.'], answer: '$\\tan\\theta = 0.75$, the 6-8-10 scale of 3-4-5' },
        { q: 'State the three right-triangle ratios in words and symbols.', solution: ['Sine: opposite over hypotenuse.', 'Cosine: adjacent over hypotenuse.', 'Tangent: opposite over adjacent.', 'Now, one table row serves every triangle of that angle, whatever its size.', 'Hence each is fixed by the angle alone — size-independent, which is the tool\\u2019s whole power, and the reason one lesson of anchors lasts a whole subject.'], answer: '$\\sin\\theta = \\frac{\\text{opp}}{\\text{hyp}}$, $\\cos\\theta = \\frac{\\text{adj}}{\\text{hyp}}$, $\\tan\\theta = \\frac{\\text{opp}}{\\text{adj}}$' },
      ] },
      { level: 'L2', questions: [
        { q: 'A 1 m stick casts a 1.5 m shadow; a tree casts an 18 m shadow at the same instant. Find the tree\u2019s height.', solution: ['Split: same instant, same Sun angle, so the stick triangle and the tree triangle are similar.', 'Take: the ratio $\\frac{18}{1.5} = 12$ — the tree triangle is 12 times the stick\u2019s scale.', 'Now, height scales the same way: $1 \\times 12 = 12\\ \\text{m}$.', 'Hence the tree stands 12 m tall.'], answer: '12 m' },
        { q: 'From the runner\u2019s table (t = 0,1,2,3,4 s; x = 0,5,10,15,20 m), read the slope between the 2 s and 4 s points and state its units.', solution: ['Take: rise $= 20 - 10 = 10\\ \\text{m}$; run $= 4 - 2 = 2\\ \\text{s}$.', 'Now, $\\frac{10}{2} = 5$.', 'Attach the units: metres per second.', 'Hence the slope is $5\\ \\text{m/s}$ — the same at every interval, uniform motion.'], answer: '$5\\ \\text{m/s}$' },
      ] },
      { level: 'L3', questions: [
        { q: 'The curve x = 3t\u00b2 gives positions 0 m at 0 s, 3 m at 1 s, 12 m at 2 s, 27 m at 3 s. Find the average rate over 0 to 3 s.', solution: ['Take: total distance $= 27 - 0 = 27\\ \\text{m}$ over $3\\ \\text{s}$.', 'Now, $\\frac{27}{3} = 9$.', 'Hence the average rate is $9\\ \\text{m/s}$ — one secant\\u2019s slope over the whole interval.'], answer: '$9\\ \\text{m/s}$' },
        { q: 'Why does the same tangent ratio serve a backyard tree and a stellar parallax triangle alike?', solution: ['Split: the tangent ratio is fixed by the ANGLE alone.', 'Take: similar triangles scale every side equally, so the ratio $\\frac{\\text{opposite}}{\\text{adjacent}}$ survives any change of scale.', 'Now, the tree and the star differ only in baseline and scale, not in the ratio\u2019s logic.', 'Hence one small table of anchors serves all scales — the method is scale-free.'], answer: 'Because similar triangles keep the ratio fixed under scaling; only the baseline sets the size' },
      ] },
      { level: 'L4', questions: [
        { q: 'An observer 8 m from a flagpole sights its top at the 3-4-5 angle, 36.87 degrees. Find the pole\u2019s height and the sight-line length.', solution: ['Take: $\\tan 36.87^{\\circ} = 0.75$, so $h = 8 \\times 0.75 = 6\\ \\text{m}$.', 'Split: the sight line is the hypotenuse of the 8-6 triangle.', 'Now, $\\sqrt{8^{2} + 6^{2}} = \\sqrt{100} = 10\\ \\text{m}$ — the 6-8-10 triangle again.', 'Hence the pole is 6 m and the sight line 10 m.'], answer: 'Height 6 m; sight line 10 m' },
        { q: 'A graph\u2019s x-axis is stretched to double its honest division size. What does the stretching do to the visual slope, and what is the defence?', solution: ['Take: doubling the horizontal divisions compresses the same run into less paper.', 'Now, a shorter run under the same rise makes every line look steeper — the visual slope roughly doubles while the data is unchanged.', 'Hence the defence: fix the division size, label quantity and unit, and read slopes from the units\u2019 own scale, never from apparent steepness.'], answer: 'The same data looks steeper; honest fixed scales and unit-labelled axes are the defence' },
      ] },
      { level: 'L5', questions: [
        { q: 'Show the full similar-triangle scaling from the 3-4-5 anchor to the 8 m flagpole problem, with a diagram.', solution: ['Split: the anchor triangle is 3-4-5 with $\\tan\\theta = \\frac{3}{4} = 0.75$.', 'Take: the flagpole triangle has adjacent 8 m, so the scale factor is $\\frac{8}{4} = 2$.', 'Now, every side doubles: opposite $3 \\times 2 = 6\\ \\text{m}$, hypotenuse $5 \\times 2 = 10\\ \\text{m}$.', 'Hence the ratio survived the scaling untouched — $\\tan\\theta = 0.75$ still — and the height fell out as 6 m.'], answer: 'Scale factor 2: the 6-8-10 triangle, height 6 m, ratio 0.75 unchanged', figures: [{ caption: 'The similar-triangle scaling map: one anchor angle, two baselines, one unchanged ratio', svg: pf4Svg(520, 200, 'Similar triangles scaling map from the 3-4-5 anchor to the flagpole triangle', [
          pf4Line(60, 150, 200, 150, c4.ink, 1.8),
          pf4Line(200, 150, 200, 100, c4.green, 1.8),
          pf4Line(60, 150, 200, 100, c4.amber, 2),
          pf4Txt(130, 168, '3-4-5 anchor', 11, c4.ink, 'middle'),
          pf4Txt(240, 122, 'tan = 3/4 = 0.75', 11.5, c4.orange, 'middle', '700'),
          pf4Arrow(215, 138, 265, 138, c4.mid, 2),
          pf4Txt(240, 108, 'scale x2', 10, c4.mid, 'middle'),
          pf4Line(265, 170, 465, 170, c4.ink, 1.8),
          pf4Line(465, 170, 465, 70, c4.green, 1.8),
          pf4Line(265, 170, 465, 70, c4.amber, 1.8),
          pf4Txt(365, 188, '6-8-10 flagpole triangle', 11, c4.ink, 'middle'),
          pf4Txt(482, 120, '6 m', 11.5, c4.green, 'start', '700'),
          pf4Txt(365, 60, 'tan still 0.75', 11.5, c4.tealInk, 'middle', '700'),
        ]) }] },
        { q: 'A heating curve reads 21.0 degrees Celsius at 0 min, 24.0 at 2 min, 27.0 at 4 min. Compute the slope with units and state what physical quantity it carries.', solution: ['Take: rise $= 27.0 - 21.0 = 6.0$ degrees over run $= 4 - 0 = 4\\ \\text{min}$.', 'Now, $\\frac{6.0}{4} = 1.5$.', 'Attach units: degrees Celsius per minute.', 'Hence the slope is $1.5\\ \\text{deg/min}$ \\u2014 the heating rate; the same slope-logic as the runner, one quantity swapped.'], answer: '$1.5\\ \\text{deg/min}$, the rate of temperature rise' },
      ] },
      { level: 'L6', questions: [
        { q: 'On x = 3t\u00b2, argue from the pinned numbers why the tangent at 2 s is the better representative of the motion at that instant than the 0-to-2 secant.', solution: ['Split: the secant averages a whole interval; the tangent speaks for one instant.', 'Take: the interval\\u2019s average is $\\frac{12 - 0}{2} = 6\\ \\text{m/s}$, blending the slow start with the fast finish.', 'Now, at the 2 s mark itself the curve\\u2019s steepness is $6t = 12\\ \\text{m/s}$ \\u2014 twice the interval average.', 'Check: the average of 0-to-1 and 1-to-2 secants (3 and 9) is 6, confirming the blend.', 'Hence the tangent is the motion\u2019s truth AT the point; the secant is the interval\\u2019s bookkeeping \\u2014 12 versus 6, both honest, different questions.'], answer: 'The tangent carries the instant (12 m/s); the secant averages the interval (6 m/s)', figures: [{ caption: 'Secant versus tangent on x = 3t\u00b2: the interval average and the instant truth, 6 against 12', svg: pf4Svg(520, 210, 'Secant versus tangent mini graph on the 3t-squared curve', [
          pf4Line(60, 160, 480, 160, c4.ink, 2),
          pf4Line(60, 160, 60, 40, c4.ink, 2),
          pf4Line(60, 160, 140, 160, c4.orange, 2),
          pf4Line(140, 160, 175, 128, c4.orange, 2),
          pf4Line(175, 128, 210, 64, c4.orange, 2),
          pf4Txt(270, 145, 'x = 3t\u00b2', 12, c4.orange, 'middle', '700'),
          pf4Line(60, 160, 230, 112, c4.mid, 2, '6 4'),
          pf4Txt(205, 176, 'secant: avg 6 m/s', 10.5, c4.mid, 'middle'),
          pf4Line(158, 128, 305, 40, c4.amber, 1.8),
          pf4Circle(210, 64, 4.5, c4.amber),
          pf4Txt(330, 55, 'tangent: 12 m/s at 2 s', 10.5, c4.amber, 'middle'),
          pf4Txt(270, 195, 'both slopes honest \\u2014 different questions', 10.5, c4.tealInk, 'middle'),
        ]) }] },
        { q: 'A classmate reads the runner\u2019s graph and reports \u201cthe speed is 5\u201d. Repair the statement in the toolkit\u2019s terms.', solution: ['Split: a bare 5 is half a quantity \\u2014 no unit, no quantity named.', 'Take: the graph\\u2019s axes are position in metres against time in seconds, so the slope\u2019s units are m/s.', 'Now, the repaired claim: the runner\\u2019s speed is $5\\ \\text{m/s}$, constant across the recorded four seconds.', 'Hence the repair attaches quantity, value and unit \\u2014 the chapter\\u2019s first habit \\u2014 and the claim becomes testable.'], answer: 'The speed is $5\\ \\text{m/s}$ \\u2014 quantity, value and unit attached' },
      ] },
    ] },
  ],
}


/* ================================================================== */
/* lesson 1.5 — from docs/research/pf-ch01-wip/part-pf105.ts            */
/* ================================================================== */
