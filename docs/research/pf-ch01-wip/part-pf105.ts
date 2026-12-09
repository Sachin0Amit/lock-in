import type { Lesson } from '../../../src/data/library/types'

const c05 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const f05 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const pf05Svg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pf05Txt = (x: number, y: number, s: string, size = 13, color = c05.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${f05}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pf05Line = (x1: number, y1: number, x2: number, y2: number, color = c05.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pf05Box = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pf05Circle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pf05Arrow = (x1: number, y1: number, x2: number, y2: number, color = c05.ink, w = 1.8): string =>
  pf05Line(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

export const lessonPf105: Lesson = {
  id: 'pf-laws-theories-and-guesses',
  number: '1.5',
  title: 'Laws, Theories and Guesses',
  concepts: ['physical law', 'hypothesis', 'falsifiability', 'theory', 'measurement uncertainty', 'pendulum inquiry', 'pattern to law', 'reproducibility'],
  objectives: [
    'Separate a hypothesis from a theory and from a physical law, and state what each may claim',
    'Run the falsifiability loop of hypothesis, prediction, measurement and verdict, and gate every claim with reproducibility',
    'Carry the pendulum inquiry from two stopwatch pairs to the square-root pattern, with the field set to 9.81 metres per second squared',
    'Quote every reading with its honest range and compute a fractional uncertainty as a percent',
    'Explain why laws get better rather than dead, and practice the ethics of the loop',
  ],
  prerequisites: ['pf-estimation-and-order-of-magnitude', 'pf-the-physicists-tool-kit'],
  sources: ['hrw-fop-measurement', 'ncert-keph101-units'],
  blocks: [
    { kind: 'heading', text: 'From Measurement to Law' },
    { kind: 'para', text: 'Every law in this book began as a column of readings. Someone measured carefully, wrote the numbers down, measured again the next day, and kept measuring until the columns stopped wandering — and only then looked for the pattern living inside them. The ascent from measurement to law has three landings. The first is the measurement itself: a quantity, an instrument, a unit, and an honest uncertainty riding along with every reading. The second is the reproducible pattern: a relation between the measured quantities that keeps reappearing whenever the measurement is repeated — by the same hands, then by different hands, then by different laboratories with different instruments. The third is the law: the pattern stated compactly, as a relation between quantities rather than a pile of tables, holding in every honest measurement anyone has managed to take. This lesson walks that ascent on the oldest laboratory bench in physics — a weight swinging on a string — and watches a guess harden into a pattern, and the pattern settle into a law.' },
    { kind: 'para', text: 'Three words name the stages of a claim\u2019s maturity, and physics keeps them sharply separated because each is allowed to claim something different. A hypothesis is a guess shaped so that a measurement could settle it: specific, falsifiable, and entitled to nobody\u2019s trust yet. A physical law is a pattern that has already survived: a compact relation among measured quantities, usually an equation, that no honest measurement has broken inside the domain where it was tested. A theory is something else again — not a pattern but an explanation, a deeper structure that says why the laws hold, connects them to one another, and predicts laws nobody has measured yet. The rungs are earned in order and can be lost in order: a hypothesis that fails its test is retired, a law that meets an honest counter-example is bounded by it, and a theory that mispredicts is revised while the readings that convicted it stand untouched. Explanation never outranks measurement; that ranking is the whole constitution of the subject. The discipline\u2019s pride is not in never guessing — every law in this chapter began as a guess — but in never trusting a guess past what its measurements have paid for.' },
    { kind: 'para', text: 'Between the pattern and the law stands a gate, and the gate is reproducibility. One laboratory\u2019s result, however careful, is a rumor until a second laboratory — different hands, different instruments, different habits and prejudices — recovers the same pattern within the stated uncertainties. More than one celebrated result has died at exactly this gate: announced by one group, and never seen again by any other. The gate only works because the traffic through it is honest, and honesty here has a precise meaning: every reading travels with its range, and the range is reported even when it is embarrassingly wide. No instrument reads nature exactly, so a measurement without an uncertainty is not a stronger claim — it is an incomplete one. This lesson uses only the simplest piece of the uncertainty craft, a stopwatch and its honest tenth of a second; chapter 2 will build the full machinery. What must be settled now is the habit: quote the range, expect the second laboratory, and call nothing a law until both have spoken.' },
    { kind: 'callout', tone: 'definition', title: 'Law, theory, hypothesis — three rungs, three claims', text: 'A hypothesis is a testable guess: a specific statement that some measurement could confirm or kill. It may claim attention, never trust. A physical law is a reproducible pattern stated compactly — a relation between measured quantities, often an equation — that has survived every honest test inside its domain; it may claim exactly the measurements it has survived, and nothing beyond them. A theory is an explanatory structure: a body of ideas that says why the laws hold, unifies patterns that looked separate, and predicts new ones; it may claim everything the laws claim plus the predictions that have themselves survived measurement. The three are collaborators, not competitors: hypotheses feed laws, theories explain laws, and laws anchor theories to the bench. A failed test retires a hypothesis; it never retires the readings that tested it.' },
    { kind: 'terms', items: [
      { term: 'physical law', def: 'A compact relation between measured quantities — usually an equation — that has held in every honest measurement within its stated domain. A law describes the pattern; it does not, by itself, explain why the pattern exists.' },
      { term: 'hypothesis', def: 'A specific, testable guess, phrased so that some conceivable measurement could prove it wrong. Hypotheses earn promotion by surviving the loop of prediction, measurement and verdict — and by being reproduced.' },
      { term: 'falsifiability', def: 'The property of being breakable by some honest measurement. A claim built so that no reading could ever refute it makes no contact with experiment, and the craft sets such claims outside physics. The demand costs nothing to meet — phrase the guess with a number and a setup — and pays everything, because only a breakable claim can be right.' },
      { term: 'reproducibility', def: 'The demand that an independent measurement — different hands, different instruments, a different laboratory — recover the same result within its stated uncertainty. One laboratory is a rumor; a second agreement makes it evidence.' },
      { term: 'uncertainty', def: 'The honest range that rides with every reading, set by the instrument and the method. Quoted as a plus-or-minus or as a percent, it is part of the measurement itself, not an apology attached afterward. A reading\u2019s range is the instrument\u2019s signature, as characteristic as its least count.' },
    ] },

    { kind: 'heading', text: 'The Test That Can Fail' },
    { kind: 'para', text: 'A claim earns the name scientific only if it can fail. That sounds like a weakness and is in fact the discipline\u2019s engine. A hypothesis must be phrased so that some measurement, honestly taken, could prove it wrong — otherwise no reading, however it lands, means anything, and the claim makes no contact with the world. The guess that bobs of different mass swing in different times on the same string is a real hypothesis: hang two bobs, time them, and nature answers. A claim shaped so that every conceivable outcome confirms it — each bob swings in its own way, in its own time — can never be tested, never be wrong, and therefore never be right in any useful sense. Falsifiability is not a threat held over a theory; it is the door through which evidence enters. The sharper the prediction, the wider that door swings, and the more the verdict can teach. That is why the bench prefers a bold hypothesis that risks a clean failure over a cautious one that merely restates what the instrument already shows: boldness buys information.' },
    { kind: 'para', text: 'The working grammar that turns guesses into laws is a loop of four moves, and working physicists run it so often it becomes invisible. State the hypothesis specifically enough to be broken. Derive from it a prediction for a case nobody has measured yet — a number with a unit, written down before the instrument is touched. Take the honest measurement, uncertainty included, under exactly the conditions the prediction described. Then deliver the verdict: does the reading land inside the predicted range or not? The loop then repeats, because one survival proves little and one failure proves a lot — and the order of the moves is not decorative. Prediction comes before measurement precisely so that the reading can contradict it; a prediction written after the data is not a prediction but a description, and the loop\u2019s whole power lives in that order. The list below is the loop in its official costume; run informally, it is simply the way a careful mind asks questions of nature.' },
    { kind: 'list', ordered: true, items: [
      'Hypothesis: state the guess specifically enough to be broken — name the quantities, the setup, and the result that would count against it.',
      'Prediction: compute what the hypothesis says a fresh measurement will give — a number with a unit, written down before the instrument is touched.',
      'Measurement: take the honest reading with its uncertainty, under the conditions the prediction described, and record what arrived rather than what was hoped for.',
      'Verdict: compare prediction and measurement within their ranges; survival earns trust and a sharper next prediction, failure forces repair or retirement — and both outcomes are progress.',
    ] },
    { kind: 'callout', tone: 'insight', title: 'A failed prediction is a gift', text: 'The loop pays whichever way the verdict lands. A hypothesis that survives has bought a little trust and the right to make a sharper prediction next; a hypothesis that fails has just revealed where the current picture of nature is wrong, which is the most valuable thing an experiment can hand over. The craft therefore records and reports failed verdicts rather than burying them, because a pattern of failures points directly at the repair. What the loop cannot forgive is a verdict arranged to save the claim — a reading discarded without cause, an outlier hidden, an uncertainty quietly shrunk until the prediction fits. That one dishonesty poisons the gate of reproducibility on which every law in this chapter stands.' },

    { kind: 'heading', text: 'The Pendulum Inquiry' },
    { kind: 'para', text: 'The inquiry that fills the rest of this lesson needs one stopwatch, one string, one small weight, and the patience to repeat readings until they deserve trust. Hang the weight from a 1.0 m string, pull it aside through a small angle, let it go, and time the swing — then time ten swings and divide by ten, so the reaction time of the thumb spreads thin across many periods. The timing trick matters more than it looks: one swing timed once mixes the pendulum\u2019s motion with the thumb\u2019s delays, while ten swings timed together spread those delays across ten periods, and the ratio work later in the lesson leans on that thinning. Shorten the string to 0.25 m and do it all again. Before any timing, the loop of the last section runs in full: the hypothesis is that the period depends only on the string length and the local gravitational field; the prediction, worked through in the example below, is that the longer string takes longer in a definite ratio; the measurements land in the table of the next section; and the verdict is delivered against the prediction, not against anyone\u2019s hopes. Figure 1 draws the loop as the bench actually experiences it — readings collected, tabulated, graphed, compressed into a pattern, and stated as a claim that must walk back to the bench for every fresh test.' },
    { kind: 'figure', caption: 'The inquiry loop: readings collected, tabulated, graphed, and compressed into a pattern, with a claim that returns to the bench — the dashed Test arrow — until it survives every honest retry.', svg: pf05Svg(640, 320, 'The inquiry loop with five boxes — collect, table, graph, pattern, claim — cycling clockwise, and a dashed test arrow returning from claim to collect', [
      pf05Txt(320, 26, 'The Inquiry Loop', 16, c05.tealInk, 'middle', '700'),
      pf05Box(265, 42, 110, 44, c05.paper, c05.tealInk, 7),
      pf05Txt(320, 60, 'Collect', 13, c05.ink, 'middle', '700'),
      pf05Txt(320, 76, 'many readings', 10, c05.tealInk, 'middle'),
      pf05Box(480, 118, 110, 44, c05.panel, c05.tealInk, 7),
      pf05Txt(535, 136, 'Table', 13, c05.ink, 'middle', '700'),
      pf05Txt(535, 152, 'rows of L and T', 10, c05.tealInk, 'middle'),
      pf05Box(415, 236, 110, 44, c05.paper, c05.tealInk, 7),
      pf05Txt(470, 254, 'Graph', 13, c05.ink, 'middle', '700'),
      pf05Txt(470, 270, 'T against L', 10, c05.tealInk, 'middle'),
      pf05Box(115, 236, 110, 44, c05.panel, c05.tealInk, 7),
      pf05Txt(170, 254, 'Pattern', 13, c05.ink, 'middle', '700'),
      pf05Txt(170, 270, 'a ratio appears', 10, c05.tealInk, 'middle'),
      pf05Box(50, 118, 110, 44, c05.paper, c05.tealInk, 7),
      pf05Txt(105, 136, 'Claim', 13, c05.ink, 'middle', '700'),
      pf05Txt(105, 152, 'T as sqrt L', 10, c05.tealInk, 'middle'),
      pf05Arrow(378, 76, 498, 112, c05.mid, 1.8),
      pf05Arrow(548, 166, 515, 230, c05.mid, 1.8),
      pf05Arrow(410, 258, 230, 258, c05.mid, 1.8),
      pf05Arrow(162, 232, 112, 168, c05.mid, 1.8),
      pf05Line(108, 114, 262, 68, c05.amber, 2, '5 4'),
      pf05Circle(262, 68, 3.5, c05.amber),
      pf05Txt(185, 82, 'Test', 11, c05.amber, 'middle', '700'),
      pf05Txt(320, 306, 'the dashed arrow is the test: every claim returns to the bench until it survives', 11, c05.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'When the inquiry\u2019s ratios settle, they point at one compact statement, and the statement is the pendulum law: the period of a small swing equals two pi times the square root of the length divided by the local gravitational field. With the field set to $g = 9.81\\ \\text{m/s}^{2}$, the value this chapter\u2019s clocks use, the equation earns its numbers honestly — and its shape is what the data must test. Notice what the law does not contain: no mass, no push, no material of the string beyond its length. Those absences are not oversights; they are claims, each one falsifiable by a bench that can hold them. A heavier bob, a stronger push, a different string material — the law bets that none of them moves the period, and the bench is free to collect the winnings. The worked example below runs the inquiry\u2019s data chain from two stopwatch pairs to the square-root claim, and the derivation that follows shows why four times the length must give exactly twice the period — with no measuring at all, just the square root doing its work.' },
    { kind: 'equation', latex: 'T = 2\\pi\\sqrt{\\frac{L}{g}}', note: 'The small-swing pendulum law: T is the period of one full swing, L the string length, and g the local gravitational field, $9.81\\ \\text{m/s}^{2}$ where this chapter\u2019s clocks are set. The length sits under a square root — the feature every ratio in the inquiry must expose.' },
    { kind: 'example', title: 'From two stopwatch pairs to a square-root claim', steps: [
      'Split: two pendulums, one stopwatch — the 1.0 m string reads 2.006 s for its period and the 0.25 m string reads 1.003 s.',
      'Take the length ratio: $\\frac{1.0}{0.25} = 4$, so the long string is four times the short one.',
      'Take the period ratio: $\\frac{2.006}{1.003} = 2$, so the long pendulum takes twice as long per swing.',
      'Check the shape: a factor of 4 in length becoming a factor of 2 in period is the signature of a square root, because $\\sqrt{4} = 2$.',
      'Now, state the claim the pair supports: the period grows as the square root of the length, $T \\propto \\sqrt{L}$.',
      'Hence the data chain lands exactly where the pendulum law stands: put the length over g under a root, and the same factor of 2 falls out of $\\sqrt{L/g}$.',
    ], answer: 'The period is proportional to the square root of the length: $T \\propto \\sqrt{L}$' },
    { kind: 'derivation', title: 'Why four times the length gives twice the period', statement: 'The pendulum law puts the length under a square root, so the ratio of any two periods follows from the ratio of the lengths alone — the constants cancel before the square root is ever taken.', steps: [
      { label: 'Take the ratio of two periods', formula: '\\frac{T_{1}}{T_{2}} = \\frac{2\\pi\\sqrt{L_{1}/g}}{2\\pi\\sqrt{L_{2}/g}}', explanation: 'The same constant 2π and the same local g sit in numerator and denominator, so both are set to cancel.' },
      { label: 'Cancel and simplify', formula: '\\frac{T_{1}}{T_{2}} = \\sqrt{\\frac{L_{1}}{L_{2}}}', explanation: 'The ratio of two square roots is the square root of the ratio — the root keeps the ratio of lengths and discards everything universal.' },
      { label: 'Insert the measured lengths', formula: '\\frac{T_{1}}{T_{2}} = \\sqrt{\\frac{1.0}{0.25}} = \\sqrt{4} = 2', explanation: 'The 1.0 m string is four times the 0.25 m string, and the square root of 4 is exactly 2.' },
      { label: 'Check against the stopwatch', formula: 'T_{1} = 2 \\times T_{2} = 2 \\times 1.003\\ \\text{s} = 2.006\\ \\text{s}', explanation: 'The measured pair obeys the ratio the law demands — pattern and formula agree, which is what survival looks like.' },
    ], result: 'Quadrupling the length doubles the period: $\\sqrt{4} = 2$, and the pinned readings obey it — $1.003\\ \\text{s} \\times 2 = 2.006\\ \\text{s}$. The rule is pure structure; no constant is needed.' },

    { kind: 'heading', text: 'What the Data Said' },
    { kind: 'figure', caption: 'Left: the inquiry\u2019s two pendulums on strings of honest 4:1 ratio — the 1.0 m string swinging with period 2.006 s, the 0.25 m string with 1.003 s. Right: both readings on a T-versus-L graph, with the square-root curve passing through the two points.', svg: pf05Svg(680, 340, 'Two pendulums of length 1.0 metre and 0.25 metre with periods 2.006 and 1.003 seconds, beside a T-versus-L scatter with the square-root curve through both data points', [
      pf05Txt(340, 24, 'The Pendulum Pair and Its Graph', 15, c05.tealInk, 'middle', '700'),
      pf05Txt(150, 56, 'one stopwatch, two strings', 11, c05.ink, 'middle'),
      pf05Line(55, 78, 245, 78, c05.sep, 1.8),
      pf05Circle(110, 78, 3, c05.ink),
      pf05Circle(200, 78, 3, c05.ink),
      pf05Line(110, 78, 110, 258, c05.ink, 1.8),
      pf05Circle(110, 271, 13, c05.teal, c05.tealInk, 2),
      pf05Txt(98, 170, 'L = 1.0 m', 11.5, c05.ink, 'end', '700'),
      pf05Txt(110, 302, 'T = 2.006 s', 11.5, c05.tealInk, 'middle', '700'),
      pf05Line(200, 78, 200, 123, c05.ink, 1.8),
      pf05Circle(200, 131, 8, c05.teal, c05.tealInk, 2),
      pf05Txt(214, 100, 'L = 0.25 m', 11.5, c05.ink, 'start', '700'),
      pf05Txt(214, 136, 'T = 1.003 s', 11.5, c05.tealInk, 'start', '700'),
      pf05Txt(150, 324, '4x the string, 2x the period', 11, c05.amber, 'middle', '700'),
      pf05Line(365, 55, 365, 300, c05.sep, 1.5, '4 5'),
      pf05Line(428, 60, 428, 272, c05.ink, 2),
      pf05Line(428, 272, 652, 272, c05.ink, 2),
      pf05Txt(428, 50, 'T (s)', 11, c05.tealInk, 'middle', '700'),
      pf05Txt(540, 306, 'L (m)', 11, c05.tealInk, 'middle', '700'),
      pf05Line(423, 185, 428, 185, c05.ink, 2),
      pf05Txt(420, 189, '1.0', 10, c05.ink, 'end'),
      pf05Line(423, 97, 428, 97, c05.ink, 2),
      pf05Txt(420, 101, '2.0', 10, c05.ink, 'end'),
      pf05Txt(420, 276, '0', 10, c05.ink, 'end'),
      pf05Line(472, 272, 472, 278, c05.ink, 2),
      pf05Txt(472, 290, '0.25', 10, c05.ink, 'middle'),
      pf05Line(516, 272, 516, 278, c05.ink, 2),
      pf05Txt(516, 290, '0.5', 10, c05.ink, 'middle'),
      pf05Line(559, 272, 559, 278, c05.ink, 2),
      pf05Txt(559, 290, '0.75', 10, c05.ink, 'middle'),
      pf05Line(603, 272, 603, 278, c05.ink, 2),
      pf05Txt(603, 290, '1.0', 10, c05.ink, 'middle'),
      pf05Line(428, 96, 603, 96, c05.sep, 1.5, '3 4'),
      pf05Line(603, 96, 603, 272, c05.sep, 1.5, '3 4'),
      pf05Line(428, 184, 472, 184, c05.sep, 1.5, '3 4'),
      pf05Line(472, 184, 472, 272, c05.sep, 1.5, '3 4'),
      pf05Line(428, 272, 446, 217, c05.mid, 1.8),
      pf05Line(446, 217, 463, 194, c05.mid, 1.8),
      pf05Line(463, 194, 481, 176, c05.mid, 1.8),
      pf05Line(481, 176, 498, 161, c05.mid, 1.8),
      pf05Line(498, 161, 516, 148, c05.mid, 1.8),
      pf05Line(516, 148, 533, 136, c05.mid, 1.8),
      pf05Line(533, 136, 551, 125, c05.mid, 1.8),
      pf05Line(551, 125, 568, 115, c05.mid, 1.8),
      pf05Line(568, 115, 586, 106, c05.mid, 1.8),
      pf05Line(586, 106, 603, 96, c05.mid, 1.8),
      pf05Line(603, 96, 620, 88, c05.mid, 1.8),
      pf05Line(620, 88, 638, 80, c05.mid, 1.8),
      pf05Circle(603, 96, 5.5, c05.amber, c05.paper, 1.5),
      pf05Circle(472, 184, 5.5, c05.amber, c05.paper, 1.5),
      pf05Txt(596, 82, 'T = 2.006 s', 10.5, c05.amber, 'end', '700'),
      pf05Txt(484, 198, 'T = 1.003 s', 10.5, c05.amber, 'start', '700'),
    ]) },
    { kind: 'para', text: 'Put the two readings side by side and the pattern announces itself. The long string is four times the short one — $\\frac{1.0}{0.25} = 4$ — and the long period is exactly twice the short one — $\\frac{2.006}{1.003} = 2$. A factor of 4 in the length becoming a factor of 2 in the period is the square root\u2019s signature, and the graph on the right of Figure 2 shows why the eye believes it: the two points do not sit on a straight line, which would mean the period grows in step with the length, nor on a falling curve, which would mean the period shrinks as the string grows. They sit on the rising, flattening curve of a square root, and the curve drawn through them is the law\u2019s own shape. A straight line and a square root part ways gently near the origin, which is exactly why the inquiry reaches for the far point at 1.0 m instead of trusting a pair of nearby lengths: the farther the second point sits from the first, the harder it is for the wrong curve to hide between them. Two points do not make a law — but they pin the pattern\u2019s signature, and every fresh length the bench tries is a new point the pattern must catch.' },
    { kind: 'para', text: 'The table below records the pinned pair in the form the bench produced it, and the ratio row is the pattern\u2019s one-line summary: four times the length, two times the period. What the data said, said slowly, is this. The verdict of the loop was survival: the prediction derived from the square-root guess — double the period when the length quadruples — matched the stopwatch within its honest tenth of a second. The pattern then did what patterns must: it offered itself for reproducibility, and any second bench with the same two strings, the same field of 9.81 metres per second squared, and the same patience should recover the same ratio within the same ranges. Reproducibility, met properly, is not a formality but a second measurement with its own uncertainties, and the pattern is expected to survive it the same way it survived the first. A pattern only one bench can see is a rumor wearing a graph; a pattern every bench recovers is on its way to being a law. The loop does not end when the claim is stated — it ends, provisionally, when independent measurements stop being able to break it.' },
    { kind: 'callout', tone: 'historical', title: 'Galileo\u2019s swinging strings, 1602 era', text: 'In his pendulum work of the 1602 era, Galileo timed swings against his own pulse and against water clocks, and found the period ruled by the length of the string — not by the weight of the bob, and hardly at all by how far the swing travelled, so long as the angle stayed small. The mass result carried the surprise: heavy bobs and light bobs on the same string kept the same time, which no intuition of the day expected. Accounts of his demonstrations describe the claim being put to audiences as a puzzle rather than a formula — the pendulum as a piece of theatre with a measurement inside. The law this lesson states in one line was, in that era, a pattern won the hard way, from strings, pulses and patience.' },
    { kind: 'table', caption: 'The inquiry\u2019s pinned pair and its ratio: four times the length, two times the period.', head: ['Pendulum', 'L (m)', 'T (s)'], rows: [
      ['the 1.0 m string', '1.0', '2.006'],
      ['the 0.25 m string', '0.25', '1.003'],
      ['long string over short', '4x', '2x'],
    ] },

    { kind: 'heading', text: 'Every Reading Carries a Range' },
    { kind: 'para', text: 'Now look hard at the instrument, because the verdict of the loop is only as honest as the readings that feed it. A handheld stopwatch started and stopped by a human thumb is not a precision machine: the thumb reacts, the eye lags, and against a swing of about two seconds those delays are worth roughly a tenth of a second either way. So the reading written down — 2.0 s for the 1.0 m pendulum — is not a digit sitting on the true value; it is a band. The honest statement is $2.0 \\pm 0.1\\ \\text{s}$: the true period, whatever it is, lives somewhere between 1.9 s and 2.1 s, and the instrument cannot say where. The pendulum law, working from $g = 9.81\\ \\text{m/s}^{2}$, puts the 1.0 m period at 2.006 s — and the point is that 2.006 s sits comfortably inside the band. The reading and the law have not quarrelled; they have agreed as far as the instrument allows, which is the only agreement a bench ever promises. Note the bookkeeping: the band is symmetrical because the thumb\u2019s earliness and lateness cost about the same, and nothing in the reading suggests the true value prefers either edge.' },
    { kind: 'para', text: 'This is where the lesson\u2019s quiet miracle happens: the pattern survives uncertainty without any cleverness at all, because laws connect quantities rather than exact digits. The square-root claim was earned from a ratio — four times the length, two times the period — and ratios of bands are still bands: a 2.0 s reading against a 1.0 s reading carries its tenths on both sides, and the doubling still stands well within them. Precision is not needed to establish the shape of a pattern, only enough to exclude the rival shapes: a straight-line proportionality would demand a factor of 4 in the period, and no honest thumb-produced band can be stretched from 2 to 4. The size of the honest range matters, though, and it has a currency: percent. The worked example below prices one stopwatch digit — a tenth of a second on a 2.0 s reading — and the answer, about 5 percent, is the kind of number every bench should know about its own instrument before trusting any verdict it produces. The same pricing works on every instrument this chapter has met: the metre stick\u2019s millimetre, the balance\u2019s tenth of a gram — each carries its percent, and each percent depends on how large the measured quantity is.' },
    { kind: 'example', title: 'Pricing one stopwatch digit: 0.1 s on a 2.0 s reading', steps: [
      'Split: one period, one stopwatch, a reading of 2.0 s that can be off by $\\pm 0.1\\ \\text{s}$ either way.',
      'Take the band: the true period lies between $2.0 - 0.1 = 1.9\\ \\text{s}$ and $2.0 + 0.1 = 2.1\\ \\text{s}$.',
      'Form the fraction: $\\frac{0.1}{2.0} = 0.05$ — the uncertainty divided by the reading itself.',
      'Convert to percent: $0.05 \\times 100 = 5\\%$.',
      'Check against the law: the true period 2.006 s sits inside 1.9 to 2.1 s, so the band and the pendulum law agree.',
      'Hence every reading of this period carries about a 5 percent range, and the pattern survives because it connects quantities, not exact digits.',
    ], answer: 'About 5 percent — $\\pm 0.1\\ \\text{s}$ on a 2.0 s reading is a 5 percent range' },
    { kind: 'callout', tone: 'warn', title: 'No digits beyond the instrument', text: 'A stopwatch that can be off by a tenth of a second may report 2.0 s. It may not report 2.01 s, and it certainly may not report 2.006 s: each extra digit claims a precision the thumb never had, and the extra digits are not honesty — they are decoration. The same discipline runs in reverse: when the arithmetic produces 2.006 s and the instrument supports a tenth, the honest report is the band, not the trimmed digit. Chapter 2 builds the full error craft — least counts, significant figures, how uncertainties combine through a calculation — and every rule there is a sharpening of this one line: quote exactly the digits the instrument earns, and carry the range with every reading.' },

    { kind: 'heading', text: 'Laws That Got Better, Not Dead' },
    { kind: 'para', text: 'Laws do not usually die; they get better. The pattern that made Newton\u2019s mechanics the crown of physics — orbits, tides, falling bodies, all obeying a small set of relations — was not overturned when Einstein\u2019s relativity reframed motion and gravity in the twentieth century. What changed was the map\u2019s edges. At everyday speeds and everyday fields the new mechanics and the old one agree to beyond any school laboratory\u2019s power to distinguish, and the older relations keep every reading they ever survived: the school register, the bridge, the pendulum bench of this lesson. At the extremes — speeds approaching light, fields near very massive bodies — the two maps diverge, fresh measurements follow Einstein, and the domain of the older law is drawn around it honestly. A law, in this discipline, is a true map of its measured domain; refining the map where the domain ends is progress, not demolition. The refinements were won the same way this lesson\u2019s pattern was: predictions that diverged from the older map in a measurable region, instruments that finally reached that region, and verdicts that had no choice but to follow the readings.' },
    { kind: 'para', text: 'The same grammar protects the pendulum law of this lesson. Its domain is printed on its face: small swings, on strings long compared with the bob, in a uniform field — and inside that domain every honest bench recovers it. Step outside, to large angles where the small-swing description strains, and the period begins to drift from the formula; that drift is not the law\u2019s death but its boundary, and naming a boundary takes exactly the loop this lesson ran — a prediction, a measurement able to contradict it, and an honest verdict. Students who meet the phrase that Newton was proved wrong should hear the craft\u2019s correction: nothing in the school register\u2019s measurements was ever wrong; the map simply turns out to have edges, and better instruments found them. The mature response to a refined law is not embarrassment but curiosity about where the next edge lies — because an edge is always an invitation to the next inquiry. That is the emotional core of the section: a law with edges is not a disappointed hope but a finished map of an honest territory, waiting for a bigger atlas.' },
    { kind: 'callout', tone: 'insight', title: 'Newton holds for school registers; Einstein refines the extremes', text: 'The discipline\u2019s history, read through the loop, shows laws accumulating domains rather than being discarded. Newtonian mechanics holds wherever school registers, bridges and pendulum benches measure it — and it is used there today, without apology, because inside its domain it is so exact that no reading can tell the difference. Einstein\u2019s refinements take over at speeds and fields far outside that domain, and they do not erase the older map; they contain it as the limiting case every everyday measurement actually occupies. When this chapter\u2019s laws are used in later chapters, the same courtesy applies: state the domain, measure inside it, and treat an edge as the next inquiry\u2019s starting line.' },

    { kind: 'heading', text: 'The Ethics of the Loop' },
    { kind: 'para', text: 'The loop runs on trust, and trust has rules. Never discard a reading to fit the claim: a datum that looks wrong is reported, with the reason it looks wrong, and left in the table for the second laboratory to judge — history\u2019s quiet disasters begin with tidy tables. Report the uncertainty with every number, because a reading without its range invites the next reader to trust digits the instrument never earned. And treat reproducibility as the standing gate it is: the claim is not finished when one bench likes it, but when other benches, told exactly what was done, recover it within the stated ranges. A method that hides a step is the same offence as a table that hides a reading: the second laboratory cannot reproduce what it was never told. These are not manners; they are the load-bearing walls of the gate through which every law in this chapter passed. A student who practices them on a stopwatch and a string is practicing, in miniature, the same integrity that keeps the largest apparatus of science honest — and the habits cost nothing at the small scale, which is exactly when they should be built.' },
    { kind: 'callout', tone: 'exam', title: 'What examiners look for in a law-and-evidence answer', text: 'Name the loop\u2019s four stages in order, and keep prediction before measurement. Classify claims correctly: a testable guess is a hypothesis, a survived compact relation is a law, an explanatory structure is a theory — and a claim that cannot fail is none of them. Quote every reading with its uncertainty and compute a percent as the fraction uncertainty-over-reading times one hundred, so $\\pm 0.1\\ \\text{s}$ on 2.0 s is 5 percent. When a question invokes Galileo or Newton, keep dates and claims descriptive — the pendulum work of the 1602 era, the mass surprise, the refinement at the extremes — and never invent statistics. State a law\u2019s domain of validity when discussing refinements, and say explicitly what a failed prediction is good for: pointing at the repair.' },
    { kind: 'terms', items: [
      { term: 'empirical', def: 'Grounded in measurement rather than authority or argument. The loop\u2019s verdicts are empirical — they come from readings, and only readings, however eloquent the surrounding prose, can deliver them.' },
      { term: 'superseded', def: 'Replaced by a broader description covering a wider domain. A superseded law keeps its measured domain as a limiting case — Newton inside Einstein — rather than being erased by the successor.' },
      { term: 'domain of validity', def: 'The range of conditions inside which a law\u2019s predictions have actually been tested and hold. Stating the domain is part of stating the law, not a footnote to it.' },
    ] },

    { kind: 'quiz', items: [
      { q: 'A compact relation between measured quantities that has held in every honest measurement within its domain is called', options: ['a hypothesis', 'a physical law', 'a theory', 'an estimate'], answer: 1, explain: 'A physical law is the reproducible pattern itself — a compact statement connecting measured quantities that no honest measurement has yet broken inside its domain. A hypothesis is a guess still awaiting its test, a theory is the deeper structure that explains why the law holds, and an estimate is a bracket, not a claim about nature at all.' },
      { q: 'The inquiry clocked T = 2.006 s at L = 1.0 m and T = 1.003 s at L = 0.25 m. The pattern these two pairs point to is', options: ['$T \\propto L$', '$T \\propto 1/L$', '$T \\propto \\sqrt{L}$', '$T$ independent of $L$'], answer: 2, explain: 'Quadrupling the length from 0.25 m to 1.0 m doubled the period from 1.003 s to 2.006 s, and the square root of 4 is 2 — the signature of a square root. Direct proportion would have quadrupled the period, inverse proportion would have quartered it, and independence would have left it unmoved.' },
      { q: 'A stopwatch reading of 2.0 s carries an uncertainty of $\\pm 0.1\\ \\text{s}$ on every reading. The fractional uncertainty is', options: ['5 percent', '0.5 percent', '2 percent', '10 percent'], answer: 0, explain: 'The fraction is 0.1 over 2.0, which is 0.05, and 0.05 as a percent is 5 percent. The traps are dividing by the law\u2019s 2.006 s and rounding carelessly, or confusing the absolute 0.1 s with a percent — the fraction uses the reading itself, 2.0 s, and 0.1 over 2.0 is exactly one twentieth.' },
      { q: 'Exactly two quantities fix the period of a small swing. Which pair is it?', options: ['the bob mass and the string length', 'the bob mass and the local field', 'the initial push and the string length', 'the string length and the local field'], answer: 3, explain: 'Mass appears on both sides of the motion — the restoring pull proportional to m g and the inertia m — and cancels, so heavy and light bobs on the same string keep the same period. The length sits under the square root and g divides it, so both genuinely change T. This mass result was the surprise of the pendulum work of the 1602 era.' },
      { q: 'After Einstein\u2019s refinements at high speeds and strong fields, the Newtonian description of everyday motion is best described as', options: ['dead — its predictions were disproved', 'valid in its measured domain, refined at the extremes', 'demoted to a mere hypothesis', 'replaced by definition rather than by measurement'], answer: 1, explain: 'A law is a true map of its measured domain: Newtonian mechanics holds wherever school registers and everyday speeds measure it, and the refinements matter only at extremes far outside that domain. Better, not dead — what changed is the stated domain of validity, not the standing of the everyday measurements, which were always honest inside it.' },
    ] },
    { kind: 'exercises', title: 'Graded exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Use the pendulum law $T = 2\\pi\\sqrt{L/g}$ to compute the period of a 1.0 m pendulum, taking $g = 9.81\\ \\text{m/s}^{2}$, and check the units of the result.', solution: ['Split: the law places the length over the field under one square root, with $2\\pi$ outside.', 'Take the root: $\\sqrt{\\frac{1.0}{9.81}} = \\sqrt{0.1019} = 0.3193$.', 'Multiply: $2\\pi \\times 0.3193 = 6.2832 \\times 0.3193 = 2.006$.', 'Check the units: metres over metres-per-second-squared leaves seconds squared, and the square root returns plain seconds.', 'Hence the 1.0 m pendulum swings with period $T = 2.006\\ \\text{s}$ at the chapter\u2019s field.'], answer: '$T = 2.006\\ \\text{s}$' },
        { q: 'Compute the period of the 0.25 m pendulum at the same field, and check the result against the 1.0 m period using the square-root rule.', solution: ['Split: same law, a quarter of the length under the root.', 'Take: $\\sqrt{\\frac{0.25}{9.81}} = \\sqrt{0.0255} = 0.1596$.', 'Multiply: $2\\pi \\times 0.1596 = 1.003$.', 'Check the shortcut: a quarter of the length under the root is half the result, and $\\frac{2.006}{2} = 1.003$.', 'Hence the pinned reading stands: $T = 1.003\\ \\text{s}$, exactly half the 1.0 m period.'], answer: '$T = 1.003\\ \\text{s}$ — half the 1.0 m period' },
      ] },
      { level: 'L2', questions: [
        { q: 'A pendulum swings with period 1.003 s on a 0.25 m string. Predict its period on a 1.0 m string without computing any square roots of g.', solution: ['Split: a ratio question needs only the square-root rule, not the constants.', 'Take the length ratio: $\\frac{1.0}{0.25} = 4$ — four times the string.', 'Now, the square root of 4 is 2, so the period doubles.', 'Check the rule\u2019s direction: a longer string can only slow the swing, so the period must grow, and doubling is growth.', 'Hence $1.003 \\times 2 = 2.006\\ \\text{s}$, the pinned long-string period.'], answer: '$2.006\\ \\text{s}$ — quadruple the length, double the period', figures: [{ caption: 'The pendulum-ratio map: four times the length enters the square root and the period doubles, 1.003 s to 2.006 s.', svg: pf05Svg(520, 170, 'Pendulum ratio map from 0.25 metre with 1.003 seconds to 1.0 metre with 2.006 seconds via the square root of 4', [
          pf05Box(30, 48, 150, 58, c05.paper, c05.tealInk, 7),
          pf05Txt(105, 66, 'pendulum 1', 11, c05.ink, 'middle', '700'),
          pf05Txt(105, 82, 'L = 0.25 m', 11.5, c05.tealInk, 'middle'),
          pf05Txt(105, 98, 'T = 1.003 s', 11.5, c05.tealInk, 'middle'),
          pf05Box(340, 48, 150, 58, c05.paper, c05.tealInk, 7),
          pf05Txt(415, 66, 'pendulum 2', 11, c05.ink, 'middle', '700'),
          pf05Txt(415, 82, 'L = 1.0 m', 11.5, c05.tealInk, 'middle'),
          pf05Txt(415, 98, 'T = 2.006 s', 11.5, c05.tealInk, 'middle'),
          pf05Arrow(185, 77, 335, 77, c05.mid, 1.8),
          pf05Txt(260, 64, 'length x 4', 10.5, c05.ink, 'middle'),
          pf05Txt(260, 94, 'period x 2', 10.5, c05.amber, 'middle', '700'),
          pf05Box(105, 120, 310, 42, c05.panel2, c05.amber, 7),
          pf05Txt(260, 136, 'sqrt(4) = 2, so the period doubles', 11.5, c05.amber, 'middle', '700'),
          pf05Txt(260, 152, '1.003 x 2 = 2.006 s', 11.5, c05.amber, 'middle'),
        ]) }] },
        { q: 'A pendulum reads 2.006 s on a 1.0 m string. Predict its period on a 0.25 m string, and state the ratio rule in both directions.', solution: ['Split: shortening the string runs the same rule backwards.', 'Take: $\\frac{0.25}{1.0} = \\frac{1}{4}$ of the length.', 'So, the square root of one quarter is one half, and the period halves: $\\frac{2.006}{2} = 1.003\\ \\text{s}$.', 'Check both directions: quadruple the length to double the period, quarter the length to halve it — one rule, two signs.'], answer: '$1.003\\ \\text{s}$; the square-root rule runs both ways' },
      ] },
      { level: 'L3', questions: [
        { q: 'The 1.003 s reading carries the same $\\pm 0.1\\ \\text{s}$ stopwatch range as the 2.0 s reading. Compute its fractional uncertainty as a percent and compare it with the 5 percent of the slower pendulum.', solution: ['Split: fraction equals uncertainty over reading, then times one hundred.', 'Take: $\\frac{0.1}{1.003} = 0.0997$.', 'So, the percent is $0.0997 \\times 100 \\approx 10\\%$.', 'Check: the same absolute tenth is a bigger fraction of a smaller reading, so the faster pendulum must cost more percent — and 10 percent is twice 5 percent, as expected.', 'Hence the short pendulum\u2019s readings carry about a 10 percent range, double the slower pendulum\u2019s 5 percent.'], answer: 'About 10 percent — twice the 5 percent carried by the 2.0 s reading' },
        { q: 'The 2.0 s reading spans 1.9 s to 2.1 s, and the pendulum law puts the true period at 2.006 s. Show that the reading never contradicts the law, and state the principle that makes this possible.', solution: ['Split: an honest reading is a band, not a digit.', 'Take the band: $2.0 \\pm 0.1\\ \\text{s}$ runs from 1.9 s to 2.1 s.', 'Now, $2.006\\ \\text{s}$ sits inside that band, so the stopwatch and the law agree as far as the instrument can speak.', 'Hence no reading of this period can contradict the law\u2019s value — laws connect quantities, and the band carries every digit the thumb actually earns.'], answer: 'The true 2.006 s lies inside the 1.9 to 2.1 s band, so reading and law agree', figures: [{ caption: 'The uncertainty band: a 2.0 s stopwatch reading honestly spans 1.9 s to 2.1 s, and the true period 2.006 s sits inside.', svg: pf05Svg(520, 176, 'Uncertainty band around a 2.0 second stopwatch reading spanning 1.9 to 2.1 seconds with the true 2.006 seconds inside', [
          pf05Txt(260, 24, 'One Reading, One Range', 13, c05.tealInk, 'middle', '700'),
          pf05Txt(260, 44, 'the stopwatch reads 2.0 s', 11.5, c05.ink, 'middle', '700'),
          pf05Box(160, 52, 200, 40, c05.panel, c05.amber, 4),
          pf05Line(260, 52, 260, 92, c05.amber, 1.8),
          pf05Circle(266, 72, 6, c05.green, c05.paper, 1.5),
          pf05Txt(280, 76, 'true 2.006 s', 11, c05.green, 'start', '700'),
          pf05Txt(152, 76, '\u00b1 0.1 s', 11, c05.amber, 'end', '700'),
          pf05Line(160, 92, 160, 104, c05.amber, 1.5, '3 3'),
          pf05Line(360, 92, 360, 104, c05.amber, 1.5, '3 3'),
          pf05Line(50, 110, 470, 110, c05.sep, 2),
          pf05Line(60, 104, 60, 116, c05.ink, 2),
          pf05Line(160, 104, 160, 116, c05.ink, 2),
          pf05Line(260, 104, 260, 116, c05.ink, 2),
          pf05Line(360, 104, 360, 116, c05.ink, 2),
          pf05Line(460, 104, 460, 116, c05.ink, 2),
          pf05Txt(60, 134, '1.8 s', 10.5, c05.ink, 'middle'),
          pf05Txt(160, 134, '1.9 s', 10.5, c05.ink, 'middle'),
          pf05Txt(260, 134, '2.0 s', 10.5, c05.ink, 'middle'),
          pf05Txt(360, 134, '2.1 s', 10.5, c05.ink, 'middle'),
          pf05Txt(460, 134, '2.2 s', 10.5, c05.ink, 'middle'),
          pf05Txt(260, 156, '0.1 / 2.0 = 0.05, so the honest range is 5 percent', 11, c05.tealInk, 'middle'),
        ]) }] },
      ] },
      { level: 'L4', questions: [
        { q: 'Classify each claim on the lesson\u2019s three rungs: (a) heavier bobs swing faster on the same string; (b) the period of a small swing is $2\\pi\\sqrt{L/g}$; (c) gravity\u2019s pull reflects the geometry of space around mass, refining Newton at the extremes.', solution: ['Split: the three claims sit at different rungs of maturity.', 'Take (a): a specific, testable guess — hang two bobs and time them. It is a hypothesis, and the loop retires it because the mass cancels.', 'Take (b): a compact relation between measured quantities that every honest small-swing measurement has obeyed. It is a physical law.', 'Take (c): an explanatory structure that says why the law holds and predicts refinements at extremes. It is a theory.', 'Hence hypothesis, law, theory — in the order the loop earns them.'], answer: '(a) hypothesis, (b) physical law, (c) theory' },
        { q: 'A student times the pendulum once, reads 2.0 s, and declares the square-root pattern proven. Name the two missing gates and state what each one demands.', solution: ['Split: the loop has four stages, and one reading clears barely one of them.', 'Take gate one, reproducibility: the pattern must reappear for other hands and other benches within the stated ranges — one lab is a rumor until a second agrees.', 'Take gate two, honest verdicts at scale: the claim must predict fresh cases — other lengths, other fields — that could break it, and every verdict must carry its $\\pm 0.1\\ \\text{s}$ range.', 'Check the loop\u2019s order: prediction before measurement is what lets any verdict mean anything at all.', 'Hence the student holds a hypothesis with one data point, not a law — the gates, not the enthusiasm, promote claims.'], answer: 'Reproducibility (independent benches recovering the pattern) and falsifiable predictions with honest ranges' },
      ] },
      { level: 'L5', questions: [
        { q: 'The 2.006 s reading carries $\\pm 0.1\\ \\text{s}$. Express that as a percent, then predict the period of a pendulum four times longer and the percent range of its readings on the same stopwatch.', solution: ['Split: two jobs — a percent now, a prediction after.', 'Take the percent: $\\frac{0.1}{2.006} = 0.0499$, so about 5 percent.', 'Now, four times the length doubles the period: $2 \\times 2.006 = 4.012\\ \\text{s}$.', 'Take the new percent: $\\frac{0.1}{4.012} = 0.0249$, about 2.5 percent.', 'Check the shape of the result: the percent falls as the reading grows — the same trade the short pendulum paid in reverse.', 'Hence the same thumb buys twice the precision on the slower pendulum — the absolute tenth stays put while the fraction shrinks.'], answer: 'About 5 percent at 2.006 s; the four-times pendulum runs 4.012 s with about a 2.5 percent range' },
        { q: 'A classmate claims the period is proportional to the length, reasoning that doubling 0.25 m to 0.5 m should obviously double the time. Diagnose the error and repair it with the law\u2019s own numbers.', solution: ['Split: the claim confuses a quantity with its square root.', 'Take the law: $T \\propto \\sqrt{L}$, so doubling the length multiplies the period by $\\sqrt{2} \\approx 1.414$, not by 2.', 'Now, the law\u2019s own numbers: the 0.25 m period is 1.003 s, so a 0.5 m string gives $1.003 \\times 1.414 \\approx 1.42\\ \\text{s}$, not 2.006 s.', 'Check: 2.006 s arrives only when the length has quadrupled, to 1.0 m.', 'Hence the repair: test ratios against the bench, not against what sounds obvious — the square root exists precisely to surprise that instinct.'], answer: 'T scales as the square root of L: doubling 0.25 m to 0.5 m gives about 1.42 s, not 2.006 s' },
      ] },
      { level: 'L6', questions: [
        { q: 'Explain, from the motion itself, why the bob\u2019s mass cancels out of the pendulum period — and say what the surviving law therefore contains.', solution: ['Split: the motion balances a pull against an inertia, and both sides must be written.', 'Take the pull: gravity restores the bob with a pull proportional to the mass times the field, $m g$.', 'Take the inertia: the same mass $m$ sets how reluctantly the bob accelerates.', 'Now, divide: the pull that speeds the bob up and the inertia that slows it down scale together, $\\frac{mg}{m}$, and the masses cancel — what remains is the field $g$ and the geometry of the string.', 'Check the consequence: swapping a brass bob for a wooden one on the same string changes nothing the stopwatch can see.', 'Hence heavy and light bobs on one string keep one period, which is why the law contains only $L$ and $g$ — and why the mass result was the surprise of the 1602 era.'], answer: 'The restoring pull m g and the inertia m scale together and cancel, so only L and g remain in the law' },
        { q: 'Two students time the same 1.0 m pendulum. One reports 2.0 s; the other reports 2.01 s. Which report does this lesson\u2019s honesty rules prefer, and why?', solution: ['Split: judge each report against the instrument, not against the other report.', 'Take the stopwatch: every reading carries $\\pm 0.1\\ \\text{s}$, so the first report honestly spans 1.9 s to 2.1 s.', 'Now, 2.01 s quotes a second decimal the thumb never measured — digits beyond the instrument, the failure this lesson warns against.', 'Check the law: the true period 2.006 s sits inside the first report\u2019s band, so nothing is lost by the honest form.', 'Hence the 2.0 s report wins: quote the digits the instrument earns, and carry the range with every reading.'], answer: 'The 2.0 s report — it quotes exactly what the $\\pm 0.1\\ \\text{s}$ stopwatch supports, and 2.006 s sits inside its band' },
      ] },
    ] },
  ],
}


/* ================================================================== */
/* lesson 1.R — from docs/research/pf-ch01-wip/part-pf1R.ts             */
/* ================================================================== */

// Seat pf1R — palette + SVG helpers (SPEC_CORE pattern, seat suffix R)
