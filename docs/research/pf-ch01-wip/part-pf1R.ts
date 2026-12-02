import type { Lesson } from '../../../src/data/library/types'

// Seat pf1R — palette + SVG helpers (SPEC_CORE pattern, seat suffix R)
const cR = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fR = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const pfRSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pfRTxt = (x: number, y: number, s: string, size = 13, color = cR.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fR}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pfRLine = (x1: number, y1: number, x2: number, y2: number, color = cR.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pfRBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pfRCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pfRArrow = (x1: number, y1: number, x2: number, y2: number, color = cR.ink, w = 2.5): string =>
  pfRLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

// F1 — the unit map: five lesson boxes converge on 1.R; one dashed arrow opens chapter 2
const unitMapSvg = pfRSvg(720, 360, 'Chapter 1 unit map: five lessons converge on the 1.R unit review, which opens the dashed door to chapter 2', [
  pfRTxt(360, 26, 'Unit 1 Map — Five Lessons, One Spine, One Doorway', 15, cR.tealInk, 'middle', '700'),
  pfRBox(24, 52, 200, 66, cR.panel, cR.tealInk, 8),
  pfRTxt(124, 74, '1.1 Scope', 12.5, cR.ink, 'middle', '700'),
  pfRTxt(124, 92, 'ladders of size', 11, cR.tealInk, 'middle'),
  pfRTxt(124, 108, '61 orders end to end', 10.5, cR.mid, 'middle'),
  pfRBox(260, 52, 200, 66, cR.paper, cR.tealInk, 8),
  pfRTxt(360, 74, '1.2 SI', 12.5, cR.ink, 'middle', '700'),
  pfRTxt(360, 92, 'constants define units', 11, cR.tealInk, 'middle'),
  pfRTxt(360, 108, 'seven exact constants', 10.5, cR.mid, 'middle'),
  pfRBox(496, 52, 200, 66, cR.panel, cR.tealInk, 8),
  pfRTxt(596, 74, '1.3 Estimation', 12.5, cR.ink, 'middle', '700'),
  pfRTxt(596, 92, 'estimate by decades', 11, cR.tealInk, 'middle'),
  pfRTxt(596, 108, 'ly, AU, pc, Fermi', 10.5, cR.mid, 'middle'),
  pfRBox(142, 136, 200, 66, cR.paper, cR.tealInk, 8),
  pfRTxt(242, 158, '1.4 Tool Kit', 12.5, cR.ink, 'middle', '700'),
  pfRTxt(242, 176, 'measure with triangles', 11, cR.tealInk, 'middle'),
  pfRTxt(242, 192, 'tangent, slope, rate', 10.5, cR.mid, 'middle'),
  pfRBox(378, 136, 200, 66, cR.panel, cR.tealInk, 8),
  pfRTxt(478, 158, '1.5 Laws', 12.5, cR.ink, 'middle', '700'),
  pfRTxt(478, 176, 'inquiry becomes law', 11, cR.tealInk, 'middle'),
  pfRTxt(478, 192, 'T proportional to sqrt(L)', 10.5, cR.mid, 'middle'),
  pfRLine(124, 118, 124, 251, cR.mid, 2),
  pfRArrow(124, 251, 246, 251, cR.mid, 2),
  pfRArrow(360, 118, 360, 218, cR.mid, 2),
  pfRLine(596, 118, 596, 251, cR.mid, 2),
  pfRArrow(596, 251, 474, 251, cR.mid, 2),
  pfRArrow(242, 202, 290, 218, cR.mid, 2),
  pfRArrow(478, 202, 430, 218, cR.mid, 2),
  pfRBox(250, 222, 220, 58, cR.panel2, cR.amber, 8),
  pfRTxt(360, 246, '1.R Unit Review', 14, cR.amber, 'middle', '700'),
  pfRTxt(360, 266, 'five lessons, one spine', 11, cR.ink, 'middle'),
  pfRLine(360, 280, 360, 306, cR.amber, 2.5, '6 4'),
  pfRCircle(360, 306, 3.5, cR.amber),
  pfRBox(230, 310, 260, 42, cR.white, cR.mid, 8),
  pfRTxt(360, 326, 'CHAPTER 2', 10, cR.mid, 'middle', '700'),
  pfRTxt(360, 344, 'Dimensions and Errors', 13, cR.ink, 'middle', '700'),
])

// Solution figure — the prefix-hop conversion map for the 45 nm exercise
const prefixHopSvg = pfRSvg(520, 190, 'Prefix hop conversion map: 45 nanometres walks three hops of one thousand down to the bare metre', [
  pfRTxt(260, 24, 'Prefix hops: 45 nm to metres', 13, cR.tealInk, 'middle', '700'),
  pfRTxt(260, 46, 'each hop to a bigger unit divides the number by 1000', 11, cR.amber, 'middle'),
  pfRBox(14, 62, 110, 40, cR.panel2, cR.amber, 6),
  pfRTxt(69, 80, 'nano', 12, cR.amber, 'middle', '700'),
  pfRTxt(69, 96, '1e-9 m', 11, cR.ink, 'middle'),
  pfRBox(140, 62, 110, 40, cR.paper, cR.tealInk, 6),
  pfRTxt(195, 80, 'micro', 12, cR.ink, 'middle', '700'),
  pfRTxt(195, 96, '1e-6 m', 11, cR.ink, 'middle'),
  pfRBox(266, 62, 110, 40, cR.paper, cR.tealInk, 6),
  pfRTxt(321, 80, 'milli', 12, cR.ink, 'middle', '700'),
  pfRTxt(321, 96, '1e-3 m', 11, cR.ink, 'middle'),
  pfRBox(392, 62, 110, 40, cR.panel, cR.tealInk, 6),
  pfRTxt(447, 80, 'metre', 12, cR.tealInk, 'middle', '700'),
  pfRTxt(447, 96, '1e0 m', 11, cR.ink, 'middle'),
  pfRArrow(126, 82, 138, 82, cR.mid, 2),
  pfRArrow(252, 82, 264, 82, cR.mid, 2),
  pfRArrow(378, 82, 390, 82, cR.mid, 2),
  pfRTxt(69, 124, '45', 12, cR.amber, 'middle', '700'),
  pfRTxt(195, 124, '0.045', 12, cR.ink, 'middle'),
  pfRTxt(321, 124, '4.5e-5', 12, cR.ink, 'middle'),
  pfRTxt(447, 124, '4.5e-8', 12, cR.tealInk, 'middle', '700'),
  pfRTxt(260, 152, '45 nm = 45 x 1e-9 m = 4.5e-8 m — three hops, nine orders of ten', 12, cR.ink, 'middle'),
])

// Solution figure — the ladder-rung comparison for the 61-orders exercise
const ladderSpanSvg = pfRSvg(520, 190, 'Length ladder floor and ceiling rungs sixty-one decades apart', [
  pfRTxt(260, 24, 'Counting the length ladder', 13, cR.tealInk, 'middle', '700'),
  pfRTxt(260, 46, '4.4e26 / 1.616e-35 = 2.72e61 -> log10 = 61.4', 11.5, cR.amber, 'middle'),
  pfRLine(50, 140, 470, 140, cR.sep, 3),
  pfRCircle(90, 140, 10, cR.teal),
  pfRTxt(90, 166, 'Planck 1.616e-35 m', 11, cR.ink, 'middle'),
  pfRCircle(430, 140, 10, cR.amber),
  pfRTxt(430, 166, 'universe 4.4e26 m', 11, cR.ink, 'middle'),
  pfRLine(104, 140, 416, 140, cR.mid, 2, '8 6'),
  pfRBox(212, 100, 96, 26, cR.panel, cR.tealInk, 6),
  pfRTxt(260, 118, '61 decades', 12, cR.tealInk, 'middle', '700'),
])

export const lessonPf1R: Lesson = {
  id: 'pf-unit-1-completion-review',
  number: '1.R',
  title: 'Unit 1 Completion Review',
  concepts: ['unit review', 'SI constants', 'order of magnitude', 'unit conversion', 'trigonometric measurement', 'inquiry loop', 'formula cards'],
  objectives: [
    'Recount what each lesson of chapter 1 contributed to the single spine of measurement',
    'Recite the seven SI defining constants with exact values and name the base unit each anchors',
    'Re-derive the astronomical conversions and count decades across the three ladders',
    'Redo the chapter\u2019s signature computations: the tangent height, the average-versus-instantaneous rates, and the pendulum law',
    'Preview honestly what chapter 2 will add: dimensions, significant figures and error craft',
  ],
  prerequisites: ['pf-the-scope-of-physics', 'pf-the-si-system', 'pf-estimation-and-order-of-magnitude', 'pf-the-physicists-tool-kit', 'pf-laws-theories-and-guesses'],
  sources: ['ncert-keph101-units', 'bipm-si-defining-constants'],
  blocks: [
    { kind: 'heading', text: 'What Unit 1 Built' },
    { kind: 'para', text: 'Lesson 1.1 set the territory: physics is the study of what can be measured, and its first survey was the three ladders of size. The length ladder runs from the Planck length $1.616 \\times 10^{-35}\\ \\text{m}$ to the observable universe at $4.4 \\times 10^{26}\\ \\text{m}$ — a ratio of $2.72 \\times 10^{61}$, which is about 61 orders of magnitude. The mass ladder climbs farther still, from the electron\u2019s $9.109 \\times 10^{-31}\\ \\text{kg}$ to the ordinary matter of the observable universe near $10^{53}\\ \\text{kg}$, about 83 orders in all. The time ladder reaches from the Planck time $5.39 \\times 10^{-44}\\ \\text{s}$ to the $4.35 \\times 10^{17}\\ \\text{s}$ age of the universe, which is about 61 orders again. One habit made all three climbable: state the unit, state the size, divide the larger by the smaller, and count the decades with a base-ten logarithm. That habit is the spine on which the rest of the chapter was hung, and every lesson after the first sharpened one edge of it. Notice also what the ladders do to intuition: they replace the adjectives big and small with a countable distance, so that any two objects, however different, can be compared by one division and one logarithm. Every cross-scale argument this book makes is that same walk wearing different clothes.' },
    { kind: 'para', text: 'Lesson 1.2 gave the ladders a shared ruler and rebuilt that ruler on rock. Seven base quantities — length, mass, time, electric current, thermodynamic temperature, amount of substance and luminous intensity — are now fixed by seven defining constants whose values are exact by agreement: the speed of light $c = 299792458\\ \\text{m/s}$, the cesium hyperfine frequency $\\Delta\\nu_{\\text{Cs}} = 9192631770\\ \\text{Hz}$, the Planck constant $h = 6.62607015 \\times 10^{-34}\\ \\text{J s}$, the elementary charge $e = 1.602176634 \\times 10^{-19}\\ \\text{C}$, the Boltzmann constant $k = 1.380649 \\times 10^{-23}\\ \\text{J/K}$, the Avogadro constant $N_{\\text{A}} = 6.02214076 \\times 10^{23}\\ \\text{mol}^{-1}$, and the luminous efficacy $K_{\\text{cd}} = 683\\ \\text{lm/W}$. Because the constants live wherever light, cesium and counted atoms live, the system can no longer be lost or worn the way the old artefact kilogram could. The prefix ladder then named the decades: from quecto at $10^{-30}$ up to quetta at $10^{30}$, sixty named orders that cover every ladder of lesson 1.1 with room to spare. The prefix ladder is also the conversion tool: because every prefix is a fixed power of ten, converting between prefixed units becomes a walk of hops, and the exercises will drill that walk on chip features and star distances alongside exact card factors such as the mile.' },
    { kind: 'para', text: 'Lesson 1.3 trained the sanity perimeter that guards every careful number: the estimation habit. It pinned the astronomical rungs precisely — the astronomical unit at $149597870700\\ \\text{m}$ exactly, the light-year at $9.4607 \\times 10^{15}\\ \\text{m}$ of one Julian year\u2019s light travel, and the parsec at $3.0857 \\times 10^{16}\\ \\text{m}$, which is $3.26\\ \\text{ly}$. It showed the habit\u2019s antiquity and power in Eratosthenes, whose $7.2^{\\circ}$ shadow angle returned an Earth circumference of $39375\\ \\text{km}$ against the modern $40075\\ \\text{km}$ — a shortfall of about 1.7 percent, earned with sticks, wells and shadows. And it showed the habit\u2019s everyday reach in the 40-tuner chain: a million people, 2.5 to a household, one piano in ten, one tuning a year, a thousand tunings per tuner — five soft factors whose product landed on about 40 piano tuners. Each factor was uncertain by roughly a factor of two, yet the estimate stayed inside its promised decade, because a Fermi chain\u2019s errors cancel more often than they stack. The habit\u2019s rule of reporting came with it: an estimate earns one or two significant figures and no more, because any digits beyond them are the soft factors\u2019 noise dressed up as knowledge.' },
    { kind: 'para', text: 'Lesson 1.4 packed the physicist\u2019s tool kit: three trigonometric ratios, graphs that read as rates, and the data cycle that turns readings into claims. The anchor triangle was the 3-4-5 triple, whose tangent is $\\frac{3}{4} = 0.75$; the angle owning that tangent is $36.87^{\\circ}$, and it measured an unclimbable tree exactly — from 30 m away on level ground, the sight gave $h = 30 \\times 0.75 = 22.5\\ \\text{m}$, closed by a hypotenuse check at $37.5\\ \\text{m}$. Graphs became instruments through the slope-with-units rule: the runner\u2019s straight position-time line carried $5\\ \\text{m/s}$ in every pair of its points. Curves taught the deeper distinction: on $x = 3t^{2}$ the average speed over the first two seconds is $\\frac{12 - 0}{2} = 6\\ \\text{m/s}$, while the tangent at the 2 s mark carries $12\\ \\text{m/s}$ — average and instantaneous, both true and different, because the curve bends. The data cycle — collect, tabulate, graph, pattern, claim — bound the tools into a method. Choosing among the three ratios had a rule as well: name the two sides the problem gives and the side it wants, then keep the ratio built from exactly those — tangent for opposite over adjacent, sine for opposite over hypotenuse, cosine for adjacent over hypotenuse.' },
    { kind: 'para', text: 'Lesson 1.5 closed the chapter with its philosophy: measurement, repeated honestly, hardens into law. The inquiry loop — hypothesis, prediction, measurement, verdict — ran its worked case on the pendulum, and two lengths sufficed. A string of $L = 1.0\\ \\text{m}$ swung with $T = 2.006\\ \\text{s}$, and $L = 0.25\\ \\text{m}$ swung with $T = 1.003\\ \\text{s}$ (at $g = 9.81\\ \\text{m/s}^2$); quadrupling the length doubled the period, because $\\sqrt{4} = 2$, so the data pointed to the law $T = 2\\pi\\sqrt{L/g}$, with the bob\u2019s mass entering nowhere at all. Every reading also carried its range: a stopwatch quoting 2.0 s against a 2.006 s period owns an uncertainty of $\\pm 0.1\\ \\text{s}$, a band of about 5 percent, and the pattern survived because laws connect quantities rather than exact digits. The loop\u2019s gate was falsifiability — a claim no measurement could fail is not physics — and its ethic was never to discard data to save a claim. The gate of reproducibility stood beside that ethic: one laboratory\u2019s reading is a rumor until a second laboratory\u2019s reading agrees, which is why the lesson insisted a pattern is real only when it repeats under independent hands.' },
    { kind: 'callout', tone: 'insight', title: 'One chapter, one spine', text: 'Read the five lessons in one breath and a single spine runs through all of them: every physical statement is a number with a unit, a symbol and a size; the units descend from seven exact constants; the sizes sit on countable ladders; the numbers carry honest ranges; and the patterns that survive every honest range become laws. Nothing in the chapter stands alone. The pendulum law of lesson 1.5 is readable because lesson 1.4 taught slope, lesson 1.2 fixed the second and the metre, and lesson 1.1 said what measuring is. A review is not repetition — it is the spine, seen whole for the first time. Hold the spine and the details stop being eleven disconnected facts: each card, each conversion and each band of uncertainty is one vertebra of the same structure, and the exercises that follow are its first real test under load.' },

    { kind: 'heading', text: 'The Formula Cards' },
    { kind: 'para', text: 'The eleven cards below are the chapter\u2019s whole formula load, and they split into two families. The first seven are the defining constants of the 2019 SI — exact by convention, each anchoring one base unit, none of them ever again carrying a measured uncertainty. The last four are the working formulas the chapter leaned on: the Julian year behind every astronomical conversion, the light-year and parsec that carry distances across the length ladder, and the pendulum law that lesson 1.5 earned from its own data. Learn them to the standard this review demands: recite the value, state the unit, and say in one sentence what each one pins down. A card you can use is worth more than a card you can glimpse, and the exercises at the end of the lesson test exactly that standard. Two of the cards also settle questions students often get backwards: the light-year is a distance, never a duration, and the parsec is the larger of the two by a factor of 3.26 — a pair the quiz and the exercises both revisit from different sides.' },
    { kind: 'formula', name: 'Speed of light', latex: 'c = 299792458\\ \\text{m/s}', note: 'defines the metre: one metre is the distance light travels in $\\frac{1}{299792458}$ of a second. The value is exact by agreement, never by measurement.' },
    { kind: 'formula', name: 'Cesium hyperfine frequency', latex: '\\Delta\\nu_{\\text{Cs}} = 9192631770\\ \\text{Hz}', note: 'defines the second: the duration of exactly 9192631770 periods of the cesium-133 ground-state hyperfine transition.' },
    { kind: 'formula', name: 'Planck constant', latex: 'h = 6.62607015 \\times 10^{-34}\\ \\text{J s}', note: 'defines the kilogram: a joule second spells as $\\text{kg}\\ \\text{m}^2\\ \\text{s}^{-1}$, so with the metre and second already fixed, the exact value of $h$ pins the unit of mass.' },
    { kind: 'formula', name: 'Elementary charge', latex: 'e = 1.602176634 \\times 10^{-19}\\ \\text{C}', note: 'defines the ampere: charge is counted in packets of the elementary charge, so the exact value fixes the coulomb — and one coulomb per second is one ampere.' },
    { kind: 'formula', name: 'Boltzmann constant', latex: 'k = 1.380649 \\times 10^{-23}\\ \\text{J/K}', note: 'defines the kelvin: one kelvin is the temperature change that shifts the thermal energy $k T$ by $1.380649 \\times 10^{-23}\\ \\text{J}$.' },
    { kind: 'formula', name: 'Avogadro constant', latex: 'N_{\\text{A}} = 6.02214076 \\times 10^{23}\\ \\text{mol}^{-1}', note: 'defines the mole: exactly that many elementary entities — atoms, molecules or ions — make one mole of a substance, by agreement rather than by counting.' },
    { kind: 'formula', name: 'Luminous efficacy', latex: 'K_{\\text{cd}} = 683\\ \\text{lm/W}', note: 'defines the candela: 683 lumens per watt of radiant intensity ties the candela to the watt — the one base unit defined through human vision.' },
    { kind: 'formula', name: 'Julian year', latex: '1\\ \\text{Julian year} = 365.25 \\times 86400\\ \\text{s} = 31557600\\ \\text{s}', note: 'the calendar of astronomy: exactly 365.25 days of 86400 seconds each — the year the light-year is built from.' },
    { kind: 'formula', name: 'Light-year', latex: '1\\ \\text{ly} = 9.4607 \\times 10^{15}\\ \\text{m}', note: 'the distance light covers in one Julian year — a distance unit, never a time unit, and the rung that carries the length ladder into the stars.' },
    { kind: 'formula', name: 'Parsec', latex: '1\\ \\text{pc} = 3.0857 \\times 10^{16}\\ \\text{m} = 3.26\\ \\text{ly}', note: 'the distance at which one astronomical unit subtends one arcsecond — larger than the light-year by a factor of 3.26, and the professional distance unit of astronomy.' },
    { kind: 'formula', name: 'Simple-pendulum period', latex: 'T = 2\\pi\\sqrt{\\frac{L}{g}}', note: 'the law the pendulum data earned: the period grows as $\\sqrt{L}$, so quadrupling the length doubles $T$, and the bob\u2019s mass enters nowhere.' },
    { kind: 'terms', items: [
      { term: 'Defining constant', def: 'One of the seven exact values fixed by the 2019 SI revision; each anchors one base unit and carries no uncertainty, by agreement of the metrology community.' },
      { term: 'Order of magnitude', def: 'One factor of ten on any ladder; the count of decades between two quantities is the base-ten logarithm of their ratio.' },
      { term: 'Parsec', def: 'The distance at which one astronomical unit subtends one arcsecond: $3.0857 \\times 10^{16}\\ \\text{m}$, about $3.26\\ \\text{ly}$.' },
      { term: 'Slope as rate', def: 'The reading rule for graphs: a line\u2019s slope carries units, and on a position-time graph the slope is a speed — the secant\u2019s slope averages an interval, the tangent\u2019s slope speaks for an instant.' },
      { term: 'Falsifiability', def: 'The gate of the inquiry loop: a claim belongs to physics only if some honest, repeatable measurement could fail it.' },
      { term: 'Uncertainty', def: 'The honest range attached to every reading — for the chapter\u2019s stopwatch, $\\pm 0.1\\ \\text{s}$ on a $2.0\\ \\text{s}$ period, a band of about 5 percent.' },
    ] },

    { kind: 'heading', text: 'The Unit Map' },
    { kind: 'figure', caption: 'The unit map: five lesson boxes with their three-word takeaways converge on the 1.R unit review, which opens the dashed doorway to chapter 2.', svg: unitMapSvg },
    { kind: 'para', text: 'The map in the figure shows the whole territory at a glance, and it rewards a slow read. Five lesson boxes sit above, each with its three-word takeaway, and their arrows converge on the review box: 1.1 supplied the ladders and the meaning of measurement, 1.2 the constants and prefixes that fix every unit, 1.3 the estimation habit that keeps careful numbers honest, 1.4 the tool kit of triangles, slopes and data cycles, and 1.5 the inquiry loop that turns surviving patterns into laws. The convergence is the point of a review — no lesson was a silo, the ladders lean on the prefixes, the pendulum law leans on the slope craft, and the exercises below deliberately mix them. One dashed arrow leaves the map, and it points at chapter 2, Dimensions and Errors: the first door of the rest of the book, about which this lesson will be scrupulously honest in a moment. Redrawing this map from memory is itself a review: if you can place the five boxes, their takeaways and the two arrows without looking, the chapter\u2019s architecture is yours, and the remaining sections only sharpen what the map already summarizes.' },

    { kind: 'heading', text: 'The Skill Census' },
    { kind: 'para', text: 'Before the exercises, take inventory. A review earns its keep by turning reading into skill, and skills are countable. The census below lists eight things a reader who has worked chapter 1 honestly can now do; each item traces back to the lessons that built it, and each maps onto at least one exercise in the final section. Test yourself against the list before attempting the exercises: anything you cannot yet do unaided points to the lesson worth a second visit, not to a vague need for more reading. Score yourself honestly: seven or eight confident ticks mean the exercises are revision; fewer means the visit comes first.' },
    { kind: 'list', ordered: true, items: [
      'Place any object, event or creature on the three ladders of lesson 1.1 and count the decades between rungs by dividing the larger value by the smaller and taking a base-ten logarithm.',
      'Convert any unit to any other through the prefix ladder of lesson 1.2, hopping by factors of one thousand and keeping the factor-label chain visible on the page.',
      'Recite the seven defining constants of the 2019 SI with their exact values and name the base unit each one anchors — metre, second, kilogram, ampere, kelvin, mole, candela.',
      'Derive the light-year from a Julian year of light travel and the parsec from the arcsecond geometry, and convert between the two by the factor 3.26.',
      'Run a Fermi chain of soft factors to an order-of-magnitude answer — the 40-tuner chain of lesson 1.3 — and round the result honestly to one or two significant figures.',
      'Measure an unclimbable height with a tangent sight: the 3-4-5 triangle\u2019s angle of 36.87 degrees, one paced baseline of 30 m, and a Pythagorean check that the triangle closes at 37.5 m.',
      'Read position-time graphs as rates with units, holding the interval average (a secant\u2019s $6\\ \\text{m/s}$) apart from the instantaneous rate (a tangent\u2019s $12\\ \\text{m/s}$) — the two truths of the chapter\u2019s signature curve.',
      'Run the inquiry loop of lesson 1.5 — hypothesis, prediction, measurement, verdict — and report every reading inside its honest range, as the pendulum\u2019s 5 percent band showed.',
    ] },
    { kind: 'callout', tone: 'warn', title: 'Three classic exam traps from this unit', text: 'Trap one: the prefix slip. Nano is $10^{-9}$ and micro is $10^{-6}$; one missed hop costs three full orders of magnitude, so count hops of one thousand and write the chain down instead of trusting memory. Trap two: degrees versus radians. The chapter\u2019s angles live in degrees — $36.87^{\\circ}$ is a tangent sight, not 36.87 radians — so check the calculator\u2019s mode before computing any trigonometric ratio, and quote every angle with its unit. Trap three: digits beyond the instrument. A stopwatch reading of 2.0 s owns one decimal place; reporting $T = 2.00607\\ \\text{s}$ from it manufactures digits no measurement ever bought. The honest band was $\\pm 0.1\\ \\text{s}$ on 2.0 s, about 5 percent, and every answer you write should stay inside the band its instrument paid for. Examiners set these three traps deliberately, because each one separates a student who understands measurement from one who merely computes.' },

    { kind: 'heading', text: 'The Doorway to Chapter 2' },
    { kind: 'para', text: 'One dashed arrow on the map leads out of chapter 1, and it deserves an honest signpost rather than a tease. Chapter 2, Dimensions and Errors, takes up the three crafts this chapter could only gesture at. It will show how dimensions keep equations honest, so that a claimed formula can be judged by its units before any number is substituted into it. It will formalize significant figures, turning the review\u2019s trap of digits beyond the instrument into an exact rule for which digits a measurement actually buys. And it will build the error craft — how reading ranges combine, propagate and get reported — so that the pendulum\u2019s 5 percent band becomes a computable quantity with rules of its own. The doorway names its cargo here; the cargo itself stays behind the door, to be unpacked lesson by lesson with the same patience chapter 1 used on its own. None of it is new in spirit: it is the same demand — say what you measured, in what unit, and how well — that has run through every lesson so far, now issued with rules precise enough to grade.' },
    { kind: 'para', text: 'Why the review sits exactly at this boundary is the chapter\u2019s quiet argument. Everything chapter 2 will formalize was already practiced informally: the ladders were dimensional thinking in miniature, the 5 percent band was error craft with one instrument, and the prefix hops were unit algebra you can already do at speed. The next chapter does not replace these habits; it sharpens them into tools precise enough to survive examinations and laboratory notebooks alike. So close chapter 1 deliberately rather than absently: recite the eleven cards until each one arrives without hesitation, redraw the unit map from memory, run the census and mark the items that still wobble. The reader who arrives at the dashed arrow with the spine intact will find chapter 2 not a wall but a staircase — dimensions and errors are this same subject, held to a higher standard of honesty. The chapter you are leaving made measurement honest; the chapter you are entering makes that honesty checkable.' },

    { kind: 'quiz', title: 'Unit 1 checkpoint quiz', items: [
      { q: 'From the Planck length to the observable universe, how many orders of magnitude does the length ladder climb?', options: ['About 35 — the decades below the human rung', 'About 53 — matching the mass ceiling', 'About 61 — from $1.616 \\times 10^{-35}\\ \\text{m}$ to $4.4 \\times 10^{26}\\ \\text{m}$', 'About 83 — more than any other ladder'], answer: 2, explain: 'Divide the ceiling by the floor and take the base-ten logarithm: the ratio $4.4 \\times 10^{26} / 1.616 \\times 10^{-35}$ comes to $2.72 \\times 10^{61}$, whose logarithm is 61.4 — about 61 orders. The 83 figure belongs to the mass ladder from the electron to the universe\u2019s ordinary matter, the 53 figure is that ladder\u2019s ceiling exponent, and 35 counts only the decades below the human rung. The correct option carries both pinned endpoints.' },
      { q: 'Which defining constant is fixed at exactly $6.62607015 \\times 10^{-34}$ in units of $\\text{J s}$, and which base unit does it anchor?', options: ['The elementary charge e — it anchors the kelvin', 'The Boltzmann constant k — it anchors the mole', 'The Avogadro constant — it anchors the ampere', 'The Planck constant h — it anchors the kilogram'], answer: 3, explain: 'The Planck constant\u2019s unit, the joule second, spells as $\\text{kg}\\ \\text{m}^2\\ \\text{s}^{-1}$ — kilograms times metres squared per squared second — so once the metre and second stand, the exact value of $h$ pins the kilogram. The other options scramble the pairings: the elementary charge anchors the ampere through the coulomb, the Boltzmann constant anchors the kelvin, and the Avogadro constant anchors the mole.' },
      { q: 'A star sits $130\\ \\text{ly}$ from Earth. Using the card $1\\ \\text{pc} = 3.26\\ \\text{ly}$, roughly how far is it in parsecs?', options: ['About 4 parsecs', 'About 40 parsecs', 'About 130 parsecs', 'About 424 parsecs'], answer: 1, explain: 'Divide by the conversion factor: $\\frac{130}{3.26} = 39.9$, so about 40 parsecs — which is also about $1.2 \\times 10^{18}\\ \\text{m}$. The 4 option slips three decades, a classic prefix error; 130 parsecs forgets the conversion entirely; and 424 multiplies by 3.26 instead of dividing — the direction slip that a written factor-label chain catches.' },
      { q: 'A clinometer sight uses the 3-4-5 triangle, so the tangent of the elevation angle is 0.75. What is that angle?', options: ['About 36.87 degrees', 'Exactly 45 degrees', 'About 30.96 degrees', 'About 48.59 degrees'], answer: 0, explain: 'The 3-4-5 triangle\u2019s tangent is $\\frac{3}{4} = 0.75$, and the angle owning that tangent is $36.87^{\\circ}$ — the very angle the tree measurement of lesson 1.4 used to return a 22.5 m height from a 30 m pace. Exactly 45 degrees has tangent 1, not 0.75, and the remaining options are angles whose tangents are not three quarters; the ratio, not the look of the number, decides.' },
      { q: 'For a simple pendulum, $T = 2\\pi\\sqrt{L/g}$. The period at $L = 0.25\\ \\text{m}$ is $1.003\\ \\text{s}$. What happens when the length is quadrupled to $1.0\\ \\text{m}$?', options: ['It stays the same — the bob\u2019s mass, not the length, sets the period', 'It quadruples — the period grows in step with the length', 'It halves — a longer string swings faster', 'It doubles — the period grows as the square root of the length'], answer: 3, explain: 'Quadrupling the length multiplies the square root by $\\sqrt{4} = 2$, so the period becomes $2 \\times 1.003\\ \\text{s} = 2.006\\ \\text{s}$ — the pinned value for the 1.0 m pendulum. Mass never enters the law at all, which makes the first option half-true and fully wrong, and the growth follows the square root of the length, not the length itself.' },
    ] },

    { kind: 'exercises', title: 'Graded exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Which is the longer rung: one light-year, $9.4607 \\times 10^{15}\\ \\text{m}$, or one parsec, $3.0857 \\times 10^{16}\\ \\text{m}$ — and by what factor?', solution: [
          'Compare in the same unit: both values are in metres, so the units may cancel in a ratio.',
          'Take the ratio: $\\frac{3.0857 \\times 10^{16}}{9.4607 \\times 10^{15}} = 3.26$.',
          'So, the comparison reduces to one division, and the units drop out of the ratio.',
          'Check: the light-year fits into the parsec 3.26 times, matching the formula card $1\\ \\text{pc} = 3.26\\ \\text{ly}$.',
          'Hence the parsec is the larger rung, by a factor of 3.26.',
        ], answer: 'The parsec, larger than the light-year by a factor of 3.26' },
        { q: 'Name the two defining constants that anchor the metre and the second, stating each constant\u2019s exact value.', solution: [
          'The metre rests on the speed of light: $c = 299792458\\ \\text{m/s}$, exact by agreement.',
          'The second rests on the cesium hyperfine frequency: $\\Delta\\nu_{\\text{Cs}} = 9192631770\\ \\text{Hz}$, exact by agreement.',
          'Now, the pair works as a chain: the cesium frequency fixes the second, and the fixed second together with the fixed $c$ fixes the metre.',
          'Hence $c$ defines the metre and $\\Delta\\nu_{\\text{Cs}}$ defines the second — two of the seven constants of the 2019 SI.',
        ], answer: 'c = 299792458 m/s defines the metre; 9192631770 Hz defines the second' },
      ] },
      { level: 'L2', questions: [
        { q: 'A road sign in a border town reads 2.5 miles to the station. Using the card $1\\ \\text{mile} = 1609.344\\ \\text{m}$, convert the distance to metres, then sanity-check it in kilometres.', solution: [
          'Multiply by the exact factor: $2.5 \\times 1609.344 = 4023.36\\ \\text{m}$.',
          'Check the order: $4023.36\\ \\text{m} = 4.02\\ \\text{km}$, a walk of roughly fifty minutes — a sensible suburban distance.',
          'Now, the mile is exactly 1609.344 m by definition, so no rounding was lost on the way.',
          'So, the arithmetic and the sanity perimeter agree, and the digits are the factor\u2019s own.',
          'Hence 2.5 miles is $4023.36\\ \\text{m}$, about 4 km.',
        ], answer: '4023.36 m (about 4 km)' },
        { q: 'A chip feature is 45 nm wide. Convert 45 nm to metres by walking the prefix ladder hop by hop.', solution: [
          'The feature sits on the nano rung: $1\\ \\text{nm} = 10^{-9}\\ \\text{m}$.',
          'Hop to micro: $45\\ \\text{nm} = 0.045\\ \\mu\\text{m}$ — the number divides by 1000.',
          'Hop to milli: $0.045\\ \\mu\\text{m} = 4.5 \\times 10^{-5}\\ \\text{mm}$.',
          'Hop to the bare metre: $4.5 \\times 10^{-5}\\ \\text{mm} = 4.5 \\times 10^{-8}\\ \\text{m}$.',
          'Hence 45 nm is $4.5 \\times 10^{-8}\\ \\text{m}$ — three hops of one thousand, nine orders of ten below the metre.',
        ], answer: '$4.5 \\times 10^{-8}\\ \\text{m}$', figures: [{ caption: 'The prefix-hop conversion map: 45 nm walks three hops of one thousand from the nano rung down to the bare metre.', svg: prefixHopSvg }] },
      ] },
      { level: 'L3', questions: [
        { q: 'Eratosthenes\u2019 shadow argument gave an Earth circumference of 39375 km against the modern value of 40075 km. Compute the percentage shortfall, and state it the way lesson 1.3 taught.', solution: [
          'Split: the shortfall is the difference over the modern value, times one hundred.',
          'Take the difference: $40075 - 39375 = 700\\ \\text{km}$.',
          'Now, $\\frac{700}{40075} \\times 100 = 1.75\\%$.', 
          'Check: 1.75 percent of 40075 is about 701 km, closing the round trip.',
          'Hence the shortfall is 1.75 percent — quoted honestly as about 1.7 percent, one digit beyond what the method\u2019s own soft factors support.',
        ], answer: '1.75 percent — quoted as about 1.7 percent' },
        { q: 'Count the orders of magnitude from the Planck length $1.616 \\times 10^{-35}\\ \\text{m}$ to the observable universe $4.4 \\times 10^{26}\\ \\text{m}$.', solution: [
          'Divide the ceiling by the floor: $\\frac{4.4 \\times 10^{26}}{1.616 \\times 10^{-35}} = 2.72 \\times 10^{61}$.',
          'Now, take the base-ten logarithm: $\\log_{10}(2.72 \\times 10^{61}) = 61 + 0.435 = 61.4$.',
          'Check: sixty-one decades reach $10^{61}$, and the mantissa 2.72 supplies the extra 0.4 of a decade.',
          'So, the honest answer keeps one digit beyond the leading decade: 61, with the 0.4 carried as the mantissa\u2019s remainder.',
          'Hence the length ladder spans about 61 orders of magnitude — the figure the unit map pins to lesson 1.1.',
        ], answer: 'About 61 orders of magnitude', figures: [{ caption: 'The ladder-rung comparison: floor and ceiling rungs sixty-one decades apart, with the ratio 2.72e61 giving a logarithm of 61.4.', svg: ladderSpanSvg }] },
      ] },
      { level: 'L4', questions: [
        { q: 'From 30 m away on level ground, a sight line to a treetop makes an elevation angle whose tangent is 0.75. How tall is the tree, and what check closes the triangle?', solution: [
          'Split: the wanted height is the opposite side; the paced 30 m is the adjacent side; so keep the tangent.',
          'Take: $\\tan 36.87^{\\circ} = 0.75 = \\frac{h}{30}$, the 3-4-5 ratio doing the work.',
          'Now, $h = 30 \\times 0.75 = 22.5\\ \\text{m}$.',
          'Check: the sight line is the hypotenuse, and $\\sqrt{30^{2} + 22.5^{2}} = \\sqrt{1406.25} = 37.5\\ \\text{m}$ — the 3-4-5 triangle scaled by 7.5, so the triangle closes.',
          'So, three inputs — a pace, an angle and a ratio — returned a height no ladder could reach.',
          'Hence the tree stands 22.5 m tall, with the 37.5 m sight line as the closing check.',
        ], answer: '22.5 m (hypotenuse check: 37.5 m)' },
        { q: 'On the curve $x = 3t^{2}$, compute the average speed over the first two seconds and the instantaneous speed at the 2 s mark, and say why they differ.', solution: [
          'Average over the interval: $\\frac{x(2) - x(0)}{2 - 0} = \\frac{12 - 0}{2} = 6\\ \\text{m/s}$.',
          'Instantaneous at the point: the tangent\u2019s slope there, which on this curve carries $6t$ — so at $t = 2\\ \\text{s}$ the rate is $12\\ \\text{m/s}$.',
          'Check: the 0-to-1 secant gives 3 m/s and the 1-to-2 secant gives 9 m/s; their average is 6, confirming the blend.',
          'Hence average 6 m/s against instantaneous 12 m/s — different because the curve steepens, so the point outruns the interval\u2019s blend.',
        ], answer: 'Average 6 m/s; instantaneous 12 m/s' },
      ] },
      { level: 'L5', questions: [
        { q: 'A laboratory pendulum has $L = 0.25\\ \\text{m}$. Taking $g = 9.81\\ \\text{m/s}^2$, compute its period.', solution: [
          'Split: the law is $T = 2\\pi\\sqrt{L/g}$, so the length-over-gravity ratio comes first.',
          'Take the ratio: $\\frac{0.25}{9.81} = 0.02548$.',
          'Now, $\\sqrt{0.02548} = 0.1596$.',
          'So, $T = 2\\pi \\times 0.1596 \\approx 1.003\\ \\text{s}$.',
          'Hence the 0.25 m pendulum completes one swing in 1.003 s — the pinned value of lesson 1.5.',
        ], answer: 'T = 1.003 s' },
        { q: 'Using the result that the 0.25 m pendulum\u2019s period is 1.003 s, predict the period of a 1.0 m pendulum from the proportion $T$ against $\\sqrt{L}$, and verify against the law.', solution: [
          'The ratio of lengths is $\\frac{1.0}{0.25} = 4$.',
          'Since $T$ grows as $\\sqrt{L}$, the period scales by $\\sqrt{4} = 2$.',
          'So, the predicted period is $2 \\times 1.003\\ \\text{s} = 2.006\\ \\text{s}$.',
          'The prediction leans on nothing but the proportion and the pinned 1.003 s — no new measurement is needed.',
          'Verify by the law: $2\\pi\\sqrt{1.0/9.81} = 2\\pi \\times 0.3193 \\approx 2.006\\ \\text{s}$ — the same answer, as a law must give.',
          'Hence quadrupling the length doubles the period: 1.003 s becomes 2.006 s.',
        ], answer: 'T = 2.006 s — twice the 1.003 s of the 0.25 m pendulum' },
      ] },
      { level: 'L6', questions: [
        { q: 'Argue from the architecture of the 2019 SI why exactly seven defining constants suffice to define all seven base units.', solution: [
          'Split: one constant per base unit, each constant\u2019s own unit tying it to its anchor.',
          'Take the chain in order: the cesium frequency fixes the second; $c$ with that fixed second fixes the metre; $h$ — a joule second, spelling $\\text{kg}\\ \\text{m}^2\\ \\text{s}^{-1}$ — fixes the kilogram once metre and second stand.',
          'Now, $e$ fixes the coulomb and with it the ampere; $k$ fixes the kelvin; $N_{\\text{A}}$ fixes the mole; $K_{\\text{cd}}$ ties the candela to the watt.',
          'So, the architecture is a chain, not a list: each later constant assumes the units the earlier ones fixed.',
          'Check the count: second, metre, kilogram, ampere, kelvin, mole, candela — seven constants, seven units, none spare and none missing.',
          'Hence seven fixed constants define all seven base units — exact, everywhere realizable, and immune to loss or wear.',
        ], answer: 'Seven exact constants, one per base unit: second, metre, kilogram, ampere, kelvin, mole, candela' },
        { q: 'A student builds a pendulum clock on the 1.0 m design but strings it at 1.01 m — one percent too long. Does the period error breach the plus-or-minus 5 percent reading band of lesson 1.5?', solution: [
          'The law scales the period as $\\sqrt{L}$, so the period ratio is $\\sqrt{1.01}$.',
          'Now, $\\sqrt{1.01} = 1.0050$ to four decimals — a period error of about 0.5 percent.',
          'Check against the band: the stopwatch\u2019s own band was $\\pm 0.1\\ \\text{s}$ on 2.0 s, about 5 percent, and 0.5 percent sits ten times inside it.',
          'Hence the length slip does not breach the band — the clock keeps time within the honesty its instrument paid for, and chapter 2\u2019s error craft will formalize exactly this kind of combination.',
        ], answer: 'No — the period shifts by about 0.5 percent, well inside the 5 percent band' },
      ] },
    ] },
  ],
}
