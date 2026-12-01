/* ==================================================================
 * English \u2014 chapter 1 "The Ladder and the Basics" \u2014 WIP part file.
 *
 * Seat 1.4 'The Learning Method's Register' (LANG RUN 2, L2-c / eng104).
 *
 * PROVENANCE (pinned, attributed in the prose): Krashen, Principles and
 * Practice in Second Language Acquisition (1982) \u2014 the acquisition-learning
 * distinction, the input hypothesis (i+1), the affective filter; the
 * Ebbinghaus savings table as replicated by Murre & Dros, PLOS ONE (2015)
 * \u2014 one subject, 70 hours, intervals 20 minutes to 31 days, observed
 * points only, "not completely smooth" (the one quoted phrase); SM-2
 * (Wozniak 1987, the Anki default) \u2014 intervals 1, 6, 15, 38, 95 days at
 * ease factor 2.5; Cambridge guided-learning-hours guideline (~200 hours
 * per rung); Murphy, English Grammar in Use 5e (145 units, one point per
 * unit, the diagnostic study guide); Norman Lewis, Word Power Made Easy
 * (session-based teach-test-retest); Swan, Practical English Usage (the
 * A-Z reference register). Every ARITHMETIC fact is brute-force pinned.
 * STUDY-NEVER-REPRODUCE absolute: every paraphrase, figure, quiz item and
 * exercise below is OUR OWN.
 * ================================================================== */
import type { Lesson } from '../../../src/data/library/types'
import type { Block } from '../../../src/data/library/types'

/* ---- house palette + font (same 14 hexes as seat 1.1) ---- */
const c11d = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f11d = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ---- svg helpers (house shapes, seat-1.4 suffix) ---- */
const r1 = (n: number): number => Math.round(n * 10) / 10
const eng1DSvg = (w: number, h: number, label: string, parts: string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${parts.join('')}</svg>`
const eng1DTxt = (x: number, y: number, s: string, size = 13, color = c11d.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f11d}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const eng1DBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, rr = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rr}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const eng1DRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`
const eng1DLine = (x1: number, y1: number, x2: number, y2: number, stroke: string, width = 1.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${width}"${dash ? ` stroke-dasharray="${dash}"` : ''} stroke-linecap="round"/>`
const eng1DDot = (cx: number, cy: number, r: number, fill: string, stroke: string): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const eng1DArrow = (x1: number, y1: number, x2: number, y2: number, stroke: string, width = 2): string => {
  const a = Math.atan2(y2 - y1, x2 - x1)
  const s = 8
  const p = `${x2},${y2} ${r1(x2 - s * Math.cos(a - 0.42))},${r1(y2 - s * Math.sin(a - 0.42))} ${r1(x2 - s * Math.cos(a + 0.42))},${r1(y2 - s * Math.sin(a + 0.42))}`
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round"/><polygon points="${p}" fill="${stroke}"/>`
}

/* ---- F3: the i+1 input diagram ---- */
const svgInput = eng1DSvg(660, 340, 'The i+1 input diagram: the current level i as a platform, the acquisition band i+1 highlighted, the too-high band i+3 dashed red as noise and the too-low band i-1 faded as stale', [
  eng1DArrow(56, 312, 56, 46, c11d.tealInk),
  eng1DTxt(56, 32, 'challenge', 11, c11d.tealInk),
  `<rect x="96" y="44" width="464" height="52" rx="8" fill="none" stroke="${c11d.red}" stroke-width="2" stroke-dasharray="7 5"/>`,
  eng1DTxt(328, 76, 'i+3 \u2014 far beyond today: this is noise', 13, c11d.red),
  eng1DBox(96, 126, 464, 62, c11d.panel, c11d.green),
  eng1DTxt(328, 152, 'i+1 \u2014 understandable, one notch up', 13.5, c11d.ink, 'middle', '700'),
  eng1DTxt(328, 172, 'acquisition happens here', 11.5, c11d.green),
  eng1DBox(96, 218, 464, 52, c11d.panel2, c11d.teal),
  eng1DTxt(328, 249, 'i \u2014 your current competence: solid ground', 12.5, c11d.tealInk),
  `<rect x="96" y="288" width="464" height="44" rx="8" fill="none" stroke="${c11d.faint}" stroke-width="2" stroke-dasharray="5 4"/>`,
  eng1DTxt(328, 315, 'i-1 \u2014 all of it already owned: stale', 12, c11d.mid),
  eng1DArrow(600, 70, 600, 122, c11d.teal),
  eng1DTxt(600, 56, 'input', 11.5, c11d.teal),
  eng1DArrow(584, 246, 584, 194, c11d.orange),
  eng1DTxt(592, 220, 'acquire', 11.5, c11d.orange, 'start'),
])

/* ---- opening + section 2: acquisition vs learning, the input hypothesis ---- */
const bOpen: Block[] = [
  { kind: 'heading', text: 'The method behind the climb' },
  { kind: 'para', text: 'This is the last lesson of chapter 1, and it answers the question the first three lessons have been circling without quite asking: what exactly does a learner do each day? Lesson 1.1 drew the ladder \u2014 six rungs from A1 to C2, three broad bands, and a guided-hours clock standing beside it. Lesson 1.2 turned the ladder inward and hunted for the honest rung you actually stand on. Lesson 1.3 opened the sentence itself and showed the subject-verb-object core, the capital letter and the full stop\u2019s covenant. What remains is the engine that moves you up the ladder one rung at a time: the learning method. A ladder without a climbing method is scenery. The rungs are real, the hours are real, but nothing moves until somebody puts a daily practice underneath the map \u2014 and that practice, unlike the map, must survive contact with a tired evening, a short memory and a crowded week.' },
  { kind: 'para', text: 'The method this course follows can be said in one long breath: feed yourself language you can understand, a little above where you stand; expect to forget, and schedule the fight-back before the forgetting wins; train all four skills \u2014 listening and reading, then speaking and writing \u2014 rather than the one or two that feel comfortable; and keep three reference books within arm\u2019s reach, one for grammar, one for vocabulary, one for usage. Each clause of that breath is a section of this lesson. None of it is decoration, and none of it is new-age: every clause traces back to a documented source, from Stephen Krashen\u2019s Principles and Practice in Second Language Acquisition (1982) to Hermann Ebbinghaus\u2019s savings table as re-tested in a 2015 replication, to the spaced-repetition algorithm that ships as the default in the flashcard program Anki.' },
  { kind: 'para', text: 'A word about the numbers before they arrive. Every printed figure in this lesson comes from a named source \u2014 the savings percentages from the classic table re-checked by Murre and Dros in PLOS ONE in 2015, the interval ladder from Wozniak\u2019s SM-2 algorithm of 1987, the hour estimates from Cambridge\u2019s guideline table, the book counts from Murphy\u2019s fifth edition, Norman Lewis\u2019s sessions and Swan\u2019s A-Z reference. Where the evidence is thin, the lesson says so and plots only what was observed. Where the arithmetic is brute arithmetic \u2014 minutes times days divided by sixty \u2014 the lesson shows the working. That discipline is the same one the earlier lessons practised on the CEFR ladder, and it exists for a reason: a learner who trusts the numbers will keep the habit when motivation dips, and a learner who spots one inflated claim tends to discard the whole shelf.' },
  { kind: 'para', text: 'How to read the lesson, then. Section 2 separates the two engines that drive language growth \u2014 acquisition and learning \u2014 and states Krashen\u2019s input hypothesis with its famous notch, i+1. Section 3 looks directly at forgetting, plots the observed savings points, and refuses the comfort of a fitted curve. Section 4 turns the curve into a schedule with SM-2 and walks each rounding step by hand. Section 5 prices the daily hours, splits the work into four skills, and parks three reference books \u2014 the three poles \u2014 at the edge of the desk. The quiz checks the load-bearing facts; the exercises compute, classify and defend. By the end, chapter 1 closes with its whole method on the table and the grammar core of chapter 2 waiting on the next shelf.' },
  { kind: 'callout', tone: 'insight', title: 'A method, not a mood', text: 'Motivation is weather; a method is architecture. The method in this lesson asks nothing of your enthusiasm except that you show up: each of its parts \u2014 a page of comprehensible input, a scheduled review, a few spoken minutes \u2014 is small enough to complete on a flat day. That is deliberate. The sources this lesson cites agree on remarkably little else, but they agree that frequency beats intensity: language grows through many ordinary exposures rather than occasional heroic ones. Build the parts small, repeat them daily, and let the calendar do the pushing.' },
]

const bAcq: Block[] = [
  { kind: 'heading', text: 'Two engines: acquisition and learning' },
  { kind: 'para', text: 'The founding distinction of this lesson comes from the linguist Stephen Krashen, whose 1982 book Principles and Practice in Second Language Acquisition set out a way of thinking that has organised classrooms, self-study guides and app design ever since. Krashen separates two processes that ordinary speech blurs into one word, \u2018learning\u2019. The first process he calls acquisition: language picked up unconsciously, through meaningful communication \u2014 by understanding messages, not by studying their grammar. The second he calls learning: the conscious study of rules, definitions and exceptions, the kind of work that happens with a textbook open and a pencil moving. Both are real. They are not the same thing, and \u2014 the claim that matters for a daily plan \u2014 they do not do the same work.' },
  { kind: 'para', text: 'Acquisition is how you own your first language, and Krashen\u2019s claim is that a second language grows the same way. Nobody hands a toddler a rule sheet for the past tense; the toddler hears thousands of meaningful sentences, matches them to the world, and the pattern sinks in below the level of notice. In a second language the same machinery runs whenever you understand a story, follow a conversation, or read a page whose message reaches you \u2014 the grammar and vocabulary ride in on the meaning. The test for whether acquisition is happening is not how hard you worked but whether you understood: a half-hour lost in a story you could follow beats an hour of decoding exercises you merely endured, because only the story delivered messages for the machinery to absorb.' },
  { kind: 'para', text: 'Learning, in Krashen\u2019s sense, is the second engine: deliberate, conscious, rule-first. It is the engine that runs when you read that English uses the present perfect for a past action with a present result, do the exercises, and get them marked. Its products are facts you can state \u2014 and its natural job, in this picture of the method, is to act as an editor. Conscious knowledge of rules works on output after the fact: it polishes sentences the acquiring engine produced, catches the error you know to look for, and gives names to patterns you already half-own. What it cannot do, in Krashen\u2019s account, is substitute for exposure. You can memorise the entire conjugation of a tense you have never heard used in a message you understood, and still reach for it wrongly and slowly, because the fast, fluent, automatic layer is built by acquisition \u2014 and acquisition takes input.' },
  { kind: 'callout', tone: 'definition', title: 'Two engines, one caution', text: 'Acquisition: language grown unconsciously, through understanding meaningful input \u2014 the engine that builds fluency. Learning: language studied consciously, rule by rule \u2014 the engine that edits and polishes. The caution is the order of operations: the course feeds the acquisition engine first and keeps the learning engine for second place, because rules studied before the underlying exposure are rules memorised about territory never visited. You will feel this order everywhere in the chapters ahead: meet the language, then name it.' },
  { kind: 'para', text: 'Practically, the distinction reorganises a study plan that most learners inherit in reverse. The inherited plan leads with the textbook: rules first, then mechanical practice, then \u2014 if time remains \u2014 a dialogue or a reading, which is to say the meaningful input arrives last and least. The order this course defends puts the meaningful input first because the acquisition engine only runs on understood messages, keeps conscious rule study second because editing is genuinely useful, and places exams last because a test measures the accumulated work and can never perform it. That ranking \u2014 input first, drills second, exams last \u2014 is the chapter\u2019s own slogan, and the final exercise asks you to defend it with everything the chapter has gathered. What makes the ranking operational rather than merely rhetorical is the next idea: a way of choosing input that is neither too easy nor impossibly far over your head.' },
  { kind: 'heading', text: 'The input hypothesis: i+1' },
  { kind: 'para', text: 'Krashen\u2019s input hypothesis, stated in the same 1982 book, is the selection rule the whole method turns on. In his formulation, we acquire language by understanding input that is slightly beyond our current competence \u2014 input a small notch above where we stand, made understandable by context, by pictures, by familiar words around the new ones. He writes the notch as i+1, where i is the language you already command and the +1 is the single new increment riding on it. The formula\u2019s power is in what it forbids as much as what it permits: input far above i is not stretched growth but noise \u2014 you cannot extract the message, so nothing is acquired; input below i is stale \u2014 understood, yes, but containing nothing new to absorb. Growth lives in the narrow band between those two failures, and the band is narrow by design: one notch, not three.' },
  { kind: 'para', text: 'The daily consequence is a reading and listening diet chosen with care. Comprehensible input \u2014 the phrase that names the diet \u2014 means messages you mostly understand: the plot follows, the sentences resolve, and a handful of items are new. When you finish such a page you have not merely practised reading; you have fed the acquisition engine, because understanding the message is the event that lets the +1 sink in. The figure below draws the whole selection problem as bands stacked above your current level i, and it is worth a slow look before you choose your next text: most self-study failures this course has seen are band errors \u2014 an ambitious learner drinking from the i+3 stream and concluding that they lack talent, or a timid one rereading i-1 comfortingly and concluding that practice no longer works.' },
  { kind: 'figure', caption: 'The i+1 band \u2014 input one notch above the current level i feeds acquisition; the dashed band above (i+3) arrives as noise, the faded band below (i-1) drifts by as stale air.', svg: svgInput },
  { kind: 'para', text: 'Read the figure from the bottom. Your current competence i is solid ground: the level you can actually operate in, the rung you placed yourself on in lesson 1.2. The faded band just below is comfortable and useless as growth \u2014 every message in it is already owned, so understanding it adds nothing new; it is the reading equivalent of treading water, pleasant and flat. The dashed band far above is the noise stream: an unedited newspaper editorial, a film with rapid native slang, a grammar explanation written for people three rungs higher \u2014 the stream from which you can extract almost no message, and therefore almost no language. The highlighted band in the middle is the target: input you understand with one new notch riding on it. A graded reader written for your rung is exactly this \u2014 a book engineered so that its vocabulary and structures sit a controlled step beyond the reader it is sold to, which is why this method treats graded readers as machines for manufacturing i+1 rather than as childish toys to be skipped.' },
  { kind: 'para', text: 'One more Krashen idea completes the section, and it explains a failure mode that has nothing to do with difficulty. The affective filter \u2014 his name for the gate of anxiety, self-consciousness and low confidence that stands between input and the acquiring machinery \u2014 can block acquisition even when the input itself is perfect. A tense learner in a hostile classroom may understand every word and retain none of it, because the gate was shut; the same learner, relaxed with the same material at home, absorbs it easily. For a self-study plan the lesson is direct: schedule short, calm, low-stakes sessions. Ten unhurried minutes of listening you enjoy beats an hour of grinding dread, not merely because you will sustain the ten minutes but because the ten minutes actually pass the filter. The method\u2019s kindness is not decoration; it is engineering.' },
  { kind: 'callout', tone: 'warn', title: 'Noise above, stale below', text: 'The two comfortable self-deceptions sit just off the target band. The first: choosing hard input because it feels serious, then understanding too little of it \u2014 that is the i+3 stream, and effort spent there is noise processed, not language acquired. The second: choosing easy input because it feels pleasant, then understanding all of it \u2014 that is i-1, real reading and zero growth. The honest test takes one minute: read a page, then ask what you did NOT already know. If the answer is almost nothing, move up; if the answer is almost everything, move down; if the answer is a short list of items you met in context, you have found your band.' },
]

/* ---- F1: the forgetting curve \u2014 observed savings points only ---- */
const svgForget = eng1DSvg(640, 376, 'The forgetting curve: seven observed savings points at 20 minutes, 1 hour, 9 hours, 1 day, 2 days, 6 days and 31 days, falling from 58 percent to 21 percent, with dotted connectors and no fitted curve', [
  eng1DTxt(340, 26, 'retention after one pass \u2014 observed savings, percent', 13, c11d.ink, 'middle', '700'),
  eng1DTxt(70, 22, 'percent kept', 11, c11d.tealInk, 'end'),
  eng1DLine(70, 110, 610, 110, c11d.sep, 1, '2 6'),
  eng1DLine(70, 180, 610, 180, c11d.sep, 1, '2 6'),
  eng1DLine(70, 250, 610, 250, c11d.sep, 1, '2 6'),
  eng1DLine(70, 40, 70, 320, c11d.ink, 1.5),
  eng1DLine(70, 320, 610, 320, c11d.ink, 1.5),
  eng1DTxt(62, 44, '100', 11, c11d.ink, 'end'),
  eng1DTxt(62, 114, '75', 11, c11d.ink, 'end'),
  eng1DTxt(62, 184, '50', 11, c11d.ink, 'end'),
  eng1DTxt(62, 254, '25', 11, c11d.ink, 'end'),
  eng1DTxt(62, 324, '0', 11, c11d.ink, 'end'),
  eng1DLine(110, 158, 173, 197, c11d.faint, 1.5, '2 5'),
  eng1DLine(173, 197, 300, 219, c11d.faint, 1.5, '2 5'),
  eng1DLine(300, 219, 356, 225, c11d.faint, 1.5, '2 5'),
  eng1DLine(356, 225, 396, 242, c11d.faint, 1.5, '2 5'),
  eng1DLine(396, 242, 459, 250, c11d.faint, 1.5, '2 5'),
  eng1DLine(459, 250, 554, 261, c11d.faint, 1.5, '2 5'),
  eng1DDot(110, 158, 5, c11d.panel2, c11d.orange),
  eng1DDot(173, 197, 5, c11d.panel2, c11d.orange),
  eng1DDot(300, 219, 5, c11d.panel2, c11d.orange),
  eng1DDot(356, 225, 5, c11d.panel2, c11d.orange),
  eng1DDot(396, 242, 5, c11d.panel2, c11d.orange),
  eng1DDot(459, 250, 5, c11d.panel2, c11d.orange),
  eng1DDot(554, 261, 5, c11d.panel2, c11d.orange),
  eng1DTxt(110, 143, '58%', 11, c11d.orange),
  eng1DTxt(173, 183, '44%', 11, c11d.orange),
  eng1DTxt(300, 205, '36%', 11, c11d.orange),
  eng1DTxt(356, 211, '34%', 11, c11d.orange, 'middle', '700'),
  eng1DTxt(396, 228, '28%', 11, c11d.orange),
  eng1DTxt(459, 236, '25%', 11, c11d.orange),
  eng1DTxt(554, 247, '21%', 11, c11d.orange),
  eng1DTxt(110, 338, '20 min', 11, c11d.ink),
  eng1DTxt(173, 352, '1 h', 11, c11d.ink),
  eng1DTxt(300, 338, '9 h', 11, c11d.ink),
  eng1DTxt(356, 352, '1 day', 11, c11d.ink),
  eng1DTxt(396, 338, '2 days', 11, c11d.ink),
  eng1DTxt(459, 352, '6 days', 11, c11d.ink),
  eng1DTxt(554, 338, '31 days', 11, c11d.ink),
  eng1DTxt(610, 368, 'time since first learning (log spacing)', 11, c11d.tealInk, 'end'),
])

/* ---- section 3: the forgetting curve ---- */
const bCurve: Block[] = [
  { kind: 'heading', text: 'The forgetting curve, read honestly' },
  { kind: 'para', text: 'The second load-bearing fact of the method is not about learning at all: it is about losing. In the 1880s the German psychologist Hermann Ebbinghaus ran one of the first rigorous studies of memory, on a single and very patient subject \u2014 himself \u2014 learning lists of nonsense syllables and measuring, at intervals from twenty minutes to thirty-one days, how much work a relearning session saved. The logic of his method of savings is elegant: if the original learning took a hundred repetitions and the relearning a week later needed only a third as many, then two-thirds of the trace had faded and a third had survived. The surviving fraction he called savings, and the series of savings values across time became the first quantitative picture of forgetting \u2014 the curve that every study plan since has either respected or pretended not to notice.' },
  { kind: 'para', text: 'The numbers themselves are stark, and this lesson prints them exactly as the classic table gives them, re-verified in the 2015 replication by Murre and Dros in PLOS ONE. After twenty minutes, 58 percent of the original work is saved. After one hour, 44 percent. After nine hours, 36 percent. After one day, 34 percent \u2014 which is to say that roughly two-thirds of what was learned has already drained away within twenty-four hours. The decline continues but it flattens: 28 percent after two days, 25 percent after six days, and 21 percent after thirty-one days. The first hours are the expensive ones; the long tail is slow, but it is not zero, and a learner who never reviews walks all the way down the slope to the 21-percent floor and starts over.' },
  { kind: 'figure', caption: 'The forgetting curve \u2014 the seven observed savings points, from 58 percent at twenty minutes to 21 percent at thirty-one days. Dotted connectors are reading aids, not a fitted model; the 2015 replication confirms the overall shape but finds a wobble in the decline, so no smooth curve is claimed here.', svg: svgForget },
  { kind: 'para', text: 'Read the figure the way its caption instructs: points, not destiny. The steep early descent \u2014 from 58 percent to 34 percent inside a single day \u2014 is the region where every review decision matters most, because that is where the memory is bleeding fastest. The long flat tail after that is the region where the surviving 30-odd percent stabilises toward 21 percent, and it is the region that rewards a well-timed second exposure: refreshing a memory at 30 percent costs far less work than rebuilding it from zero. The dotted lines between the points connect observations; they do not assert that forgetting follows that exact path between measurements. Honesty about what a figure claims is a habit this chapter has practised on the ladder\u2019s hour estimates, and it applies with equal force here.' },
  { kind: 'para', text: 'The honesty matters because this famous curve has been stretched by more than a century of poster makers. What the 2015 replication actually established is narrower and more interesting. Murre and Dros repeated Ebbinghaus\u2019s experiment with the original design \u2014 one trained subject, seventy hours of sessions, savings measured at the same seven intervals \u2014 and found that the shape of the classic table held up: steep early loss, flattening tail, the same ordering of the savings values. They also found wobble in it: in their words the decline is \u201cnot completely smooth\u201d, with a visible jump in the series, which is precisely why this lesson plots the observed points and declines to draw a fitted exponential curve over them. A single-subject study is a lantern, not a law; the method this course builds uses the curve\u2019s clear message \u2014 early loss is fast, early review is cheap \u2014 without pretending the data is smoother than it is.' },
  { kind: 'table', caption: 'The savings table \u2014 percent of the original learning work still saved at each interval (classic values, re-tested by Murre & Dros, PLOS ONE 2015).', head: ['Interval since first learning', 'Savings \u2014 percent of the original work kept'], rows: [
    ['20 minutes', '58%'],
    ['1 hour', '44%'],
    ['9 hours', '36%'],
    ['1 day', '34%'],
    ['2 days', '28%'],
    ['6 days', '25%'],
    ['31 days', '21%'],
  ] },
  { kind: 'para', text: 'Now translate the table into behaviour, because a curve you cannot act on is trivia. The expensive region is the first day: nearly two-thirds of the work evaporates there, so the highest-value review a learner can schedule is the one that lands within that first day \u2014 ideally within the first hours, when the drain is steepest. A crammer\u2019s calendar, which packs learning into a single evening before a test and never revisits, throws exactly that expensive region away: the material is fresh for the exam, then collapses to a third of itself and keeps sliding. The spaced plan in the next section is nothing more than the curve read as a schedule \u2014 put each review where the table says the memory is about to need it, and let the flattening tail do the rest.' },
  { kind: 'para', text: 'Notice, too, what the curve does NOT say, because the misreadings are popular. It does not say forgetting is instant or total: even after a month, a fifth of the original work persists, and relearning on that residue is measurably cheaper than starting fresh \u2014 the whole savings idea rests on that residue being real. It does not say every learner forgets at the same rate: the measurements come from one subject and one kind of material, and the replication\u2019s honest wobble warns against over-precision. And it does not say review is hopeless against the slope \u2014 quite the opposite: each successful review flattens the learner\u2019s personal curve, which is exactly the effect the next section schedules. The curve is the opponent\u2019s play-book; spaced repetition is the counter-strategy built directly on top of it.' },
  { kind: 'callout', tone: 'historical', title: 'One subject, seventy hours, one lantern', text: 'Ebbinghaus published his memory work in 1885, using lists of nonsense syllables precisely because they carried no meaning to hook onto \u2014 a clean, if artificial, measure of raw retention. The 2015 replication by Murre and Dros honoured the original design: one subject, seventy hours of sessions, the same seven measurement intervals from twenty minutes to thirty-one days, the same method of savings. Its verdict was double \u2014 the classic shape is real, and the real shape has a bump in it. That combination, confirmation plus imperfection, is what honest replication looks like, and it is why this lesson trusts the trend and stays suspicious of any poster-perfect curve.' },
]

/* ---- F2: the SM-2 interval timeline ---- */
const svgSm2 = eng1DSvg(640, 240, 'The SM-2 interval timeline at ease factor 2.5: five review flags at 1, 6, 15, 38 and 95 days, each gap growing by the factor 2.5', [
  eng1DTxt(320, 28, 'the SM-2 ladder at EF = 2.5', 12, c11d.tealInk, 'middle', '700'),
  eng1DArrow(55, 170, 606, 170, c11d.ink),
  eng1DLine(60, 162, 60, 178, c11d.ink, 1.5),
  eng1DLine(87, 162, 87, 178, c11d.ink, 1.5),
  eng1DLine(135, 162, 135, 178, c11d.ink, 1.5),
  eng1DLine(256, 162, 256, 178, c11d.ink, 1.5),
  eng1DLine(559, 162, 559, 178, c11d.ink, 1.5),
  eng1DTxt(60, 192, '1', 11, c11d.ink),
  eng1DTxt(87, 192, '6', 11, c11d.ink),
  eng1DTxt(135, 192, '15', 11, c11d.ink),
  eng1DTxt(256, 192, '38', 11, c11d.ink),
  eng1DTxt(559, 192, '95', 11, c11d.ink),
  eng1DTxt(606, 208, 'days from the first review', 11, c11d.tealInk, 'end'),
  eng1DLine(60, 126, 60, 168, c11d.sep, 1.5),
  eng1DLine(87, 84, 87, 168, c11d.sep, 1.5),
  eng1DLine(135, 126, 135, 168, c11d.sep, 1.5),
  eng1DLine(256, 84, 256, 168, c11d.sep, 1.5),
  eng1DLine(559, 126, 559, 168, c11d.sep, 1.5),
  eng1DBox(24, 96, 72, 30, c11d.panel, c11d.teal, 6),
  eng1DTxt(60, 107, 'review 1', 11, c11d.tealInk),
  eng1DTxt(60, 119, '1 day', 11, c11d.ink, 'middle', '700'),
  eng1DBox(51, 54, 72, 30, c11d.panel, c11d.teal, 6),
  eng1DTxt(87, 65, 'review 2', 11, c11d.tealInk),
  eng1DTxt(87, 77, '6 days', 11, c11d.ink, 'middle', '700'),
  eng1DBox(99, 96, 72, 30, c11d.panel, c11d.teal, 6),
  eng1DTxt(135, 107, 'review 3', 11, c11d.tealInk),
  eng1DTxt(135, 119, '15 days', 11, c11d.ink, 'middle', '700'),
  eng1DBox(220, 54, 72, 30, c11d.panel, c11d.teal, 6),
  eng1DTxt(256, 65, 'review 4', 11, c11d.tealInk),
  eng1DTxt(256, 77, '38 days', 11, c11d.ink, 'middle', '700'),
  eng1DBox(523, 96, 72, 30, c11d.panel, c11d.teal, 6),
  eng1DTxt(559, 107, 'review 5', 11, c11d.tealInk),
  eng1DTxt(559, 119, '95 days', 11, c11d.ink, 'middle', '700'),
  eng1DArrow(262, 148, 553, 148, c11d.orange),
  eng1DTxt(408, 118, 'each interval = round(previous \u00d7 2.5)', 12, c11d.orange, 'middle', '700'),
])

/* ---- F4: the four-skills wheel + the daily loop ---- */
const svgWheel = eng1DSvg(640, 320, 'The four-skills wheel: listening and reading on the teal input half, speaking and writing on the orange output half, ringed by the daily loop of one topic, input first then output, with a scheduled review', [
  `<circle cx="200" cy="160" r="108" fill="none" stroke="${c11d.sep}" stroke-width="1.5" stroke-dasharray="4 6"/>`,
  `<path d="M 200 72 A 88 88 0 0 0 200 248 Z" fill="${c11d.teal}" fill-opacity="0.18" stroke="${c11d.teal}" stroke-width="2"/>`,
  `<path d="M 200 72 A 88 88 0 0 1 200 248 Z" fill="${c11d.orange}" fill-opacity="0.15" stroke="${c11d.orange}" stroke-width="2"/>`,
  eng1DLine(200, 72, 200, 248, c11d.ink, 1.5),
  eng1DTxt(156, 152, 'INPUT', 13, c11d.tealInk, 'middle', '700'),
  eng1DTxt(246, 152, 'OUTPUT', 13, c11d.orange, 'middle', '700'),
  eng1DTxt(156, 118, 'Listening', 12, c11d.tealInk),
  eng1DTxt(156, 200, 'Reading', 12, c11d.tealInk),
  eng1DTxt(246, 118, 'Speaking', 12, c11d.orange),
  eng1DTxt(246, 200, 'Writing', 12, c11d.orange),
  eng1DDot(156, 176, 10, c11d.panel, c11d.tealInk),
  eng1DTxt(156, 180, '1', 11, c11d.tealInk, 'middle', '700'),
  eng1DDot(246, 176, 10, c11d.panel2, c11d.orange),
  eng1DTxt(246, 180, '2', 11, c11d.orange, 'middle', '700'),
  eng1DDot(92, 160, 11, c11d.panel, c11d.tealInk),
  eng1DTxt(92, 164, '1', 11, c11d.tealInk, 'middle', '700'),
  eng1DDot(308, 160, 11, c11d.panel2, c11d.orange),
  eng1DTxt(308, 164, '2', 11, c11d.orange, 'middle', '700'),
  eng1DTxt(320, 300, 'the daily loop: one topic \u2014 input first, then output, then a scheduled review', 11.5, c11d.tealInk),
  eng1DTxt(500, 50, 'the daily plan', 13, c11d.tealInk, 'middle', '700'),
  eng1DBox(400, 70, 200, 44, c11d.panel, c11d.teal),
  eng1DTxt(500, 96, '1 \u2014 listen or read', 12.5, c11d.tealInk),
  eng1DArrow(500, 118, 500, 146, c11d.mid),
  eng1DBox(400, 150, 200, 44, c11d.panel2, c11d.orange),
  eng1DTxt(500, 176, '2 \u2014 speak or write', 12.5, c11d.orange),
  eng1DArrow(500, 198, 500, 226, c11d.mid),
  eng1DBox(400, 230, 200, 44, c11d.panel, c11d.amber),
  eng1DTxt(500, 256, '3 \u2014 review it tomorrow', 12.5, c11d.amber),
])

/* ---- section 4: spaced repetition ---- */
const bSrs: Block[] = [
  { kind: 'heading', text: 'Spaced repetition: scheduling the fight-back' },
  { kind: 'para', text: 'The forgetting curve names the enemy; spaced repetition is the counter-strategy, and it has been running the world\u2019s flashcards for decades. The idea is to schedule each review at the moment the memory is about to need rescuing, and \u2014 this is the clever part \u2014 to stretch the gaps as the memory strengthens: review after a day, then after several days, then after weeks, then after months. Every successful review flattens the learner\u2019s personal forgetting slope, so each successive gap can safely grow longer. The best-known formal version is SM-2, an algorithm published by Piotr Wozniak in 1987, and it is not a museum piece: the flashcard program Anki ships SM-2 as its default scheduler, which makes its arithmetic part of millions of learners\u2019 daily routines whether they know its name or not.' },
  { kind: 'figure', caption: 'The SM-2 interval timeline \u2014 five reviews at 1, 6, 15, 38 and 95 days from the first review, each new interval computed as the previous one times the ease factor 2.5, rounded.', svg: svgSm2 },
  { kind: 'para', text: 'Read the timeline one flag at a time, because every number on it is computable by hand, and the exercises will make you compute them. The first review comes one day after first learning \u2014 which lands it squarely in the expensive region of the savings table, before the two-thirds drain completes. The second comes six days later. From there each new interval is the previous one multiplied by the ease factor, rounded to a whole day: six days times 2.5 gives fifteen; fifteen times 2.5 gives thirty-seven and a half, which rounds to thirty-eight; thirty-eight times 2.5 gives ninety-five. The orange annotation on the figure states the growth law plainly \u2014 each interval is round(previous \u00d7 2.5) \u2014 and the spacing between the last two flags shows visually what the arithmetic says: five reviews carry a piece of knowledge across three months of calendar for perhaps ten minutes of total review work.' },
  { kind: 'para', text: 'The ease factor is the algorithm\u2019s bookkeeping for difficulty. It starts at 2.5 for every card, and a card you recall easily keeps growing its intervals quickly, while a card you fumble gets its ease factor nudged downward, so its gaps stretch more slowly and it returns sooner. The learner\u2019s honesty during reviews is therefore part of the machinery: claiming a card was easy when you half-guessed it buys a longer holiday for a memory that has not earned one, and the schedule quietly rots. Used honestly, the algorithm does exactly what the savings table asks: it spends review effort where the curve is steepest and withdraws it where the tail has flattened, so the work concentrates on what is genuinely about to be lost.' },
  { kind: 'para', text: 'In a daily plan, spaced repetition is the smallest of the method\u2019s parts and the one with the best return per minute. The practice this course recommends is modest: a small deck of words, phrases and sentence patterns gathered from your reading and listening; reviews before new cards each day; few enough new cards that the reviews stay tractable. The deck is not the learning itself \u2014 the input feeds the deck, and the deck keeps the input\u2019s harvest from draining down the curve. That division of labour is worth stating exactly, because flashcard culture often inflates the deck into the whole method: the SRS guards memory, the graded reader and the podcast do the acquiring, and the two together are the anti-cramming device that the last section promised.' },
  { kind: 'callout', tone: 'insight', title: 'The cheapest minutes in learning', text: 'Compare two calendars for the same word learned on Monday evening. The crammer never reviews: by Tuesday evening 34 percent remains, by the next month 21 percent, and relearning costs nearly the whole original price again. The spaced learner spends one minute on Tuesday, another around the six-day mark, another near day fifteen \u2014 minutes that land where the curve is steepest and keep the trace above the drain. Same word, wildly different price. Spaced repetition is not about loving flashcards; it is about refusing to repurchase what you already bought.' },
]

/* ---- section 5: daily hours, the four skills, the three poles ---- */
const bDaily: Block[] = [
  { kind: 'heading', text: 'Daily hours, priced against the rungs' },
  { kind: 'para', text: 'The method has parts; now price the tank that runs them. Lesson 1.1 borrowed Cambridge\u2019s guideline clock for the ladder \u2014 roughly 90 to 100 cumulative guided hours to A1, 180 to 200 to A2, 350 to 400 to B1, 500 to 600 to B2, 700 to 800 to C1, and 1,000 to 1,200 to C2 \u2014 with about 200 guided learning hours as the rule-of-thumb price of one rung. Those hours are guided, meaning supervised study following a course, and Cambridge offers the table as a guideline rather than a promise; a self-learner\u2019s solo hours will not translate one-for-one. Still, the rule of 200 hours per rung is the honest yardstick for a plan, and it converts a vague ambition (\u201cfluent someday\u201d) into a budget question: how many hours does your ordinary week actually contain?' },
  { kind: 'para', text: 'The arithmetic of the budget is refreshingly brute, and it is worth watching each step land. Thirty minutes a day, held for a year, comes to 30 \u00d7 365 = 10,950 minutes; divided by 60, that is 182.5 hours \u2014 just under one rung\u2019s guideline price. Forty-five minutes a day gives 45 \u00d7 365 = 16,425 minutes, or 273.75 hours \u2014 one rung plus a margin of about 73.75 hours. Sixty minutes a day gives 60 \u00d7 365 = 21,900 minutes, or 365 hours \u2014 well over a rung and a half\u2019s worth. The lesson\u2019s recommendation is the middle row: a daily 45 minutes is large enough to feed input, reviews and a little output, yet small enough to survive a bad week, and its yearly total clears the guideline with room to spare. The exercises ask you to run all three computations yourself, with every step shown.' },
  { kind: 'heading', text: 'The four skills from day one' },
  { kind: 'para', text: 'Whatever the hour budget, the method splits it across all four skills from the first day, and the split follows the input-output line this chapter has already met. Listening and reading are INPUT: the skills that feed the acquisition engine with comprehensible material. Speaking and writing are OUTPUT: the skills that force retrieved language out into the open, where the learning engine can edit it. The course\u2019s ordering is deliberate on every topic: the input comes first \u2014 hear the dialogue, read the passage \u2014 and the output second, because speaking and writing draw on what the input laid down. A learner who never produces anything builds a silent understanding; a learner who never feeds the input produces from an empty pantry; the daily loop in the figure below is the compromise that keeps both halves turning.' },
  { kind: 'figure', caption: 'The four-skills wheel \u2014 listening and reading fill the teal input half, speaking and writing the orange output half; the outer ring is the daily loop over one topic: input first (1), output second (2), then a scheduled review (3).', svg: svgWheel },
  { kind: 'para', text: 'The figure\u2019s right-hand column is the plan in miniature, and each of its steps has a toolkit. For input, the graded reader is the reading tool \u2014 the i+1 machine from section 2 \u2014 and for listening the equivalents are graded audio, slow podcasts and rewatchable episodes at your band. For output, two tools carry most of the weight: shadowing, speaking along with audio you understand until the mouth learns the music, and short daily writing \u2014 three sentences about your day \u2014 where the conscious engine gets its editing work. The dictionary serves every quadrant, and the SRS deck \u2014 the spaced-repetition scheduler from the last section \u2014 is the reservoir that keeps the words each skill touches from sliding back down the curve. None of these tools needs more than a slice of the 45 minutes; the wheel asks only that no quadrant starve for weeks.' },
  { kind: 'heading', text: 'The three poles' },
  { kind: 'para', text: 'One piece of furniture remains: the reference shelf. This course keeps exactly three books at the edge of the desk \u2014 three poles the method leans on \u2014 and each pole answers a different kind of question. The GRAMMAR pole is Raymond Murphy\u2019s English Grammar in Use, fifth edition: 145 units, each unit teaching one point on the left page and exercising it on the right, written for intermediate learners and famous for a diagnostic study guide that tells you which units you personally need. That study guide is why the book fits this method so well: it turns the learning engine loose on precisely the grammar your own output revealed as shaky, rather than marching you through all 145 units on faith.' },
  { kind: 'para', text: 'The VOCABULARY pole is Norman Lewis\u2019s Word Power Made Easy, and its architecture is the opposite of a word list: the book runs in sessions that teach a cluster of ideas, test you on them, and then re-test the same material a few sessions later \u2014 a built-in, paper-era spaced-repetition loop that anticipates the schedule of section 4. Used in short sessions, it gives the input diet a deliberate spine: the word clusters it teaches keep resurfacing in your reading, where the acquisition engine can seat them properly. The USAGE pole is Michael Swan\u2019s Practical English Usage, an A-Z reference of the language\u2019s trouble spots, arranged so that a question about since or used to can be answered in one lookup. It is a book to be consulted, never marched through \u2014 the register of answers, not of lessons.' },
  { kind: 'para', text: 'Watch how the three poles slot into the daily loop without ever taking it over. The input hour hands you a genuine question \u2014 why did the writer use the past perfect there? \u2014 and Swan answers it in ninety seconds; Murphy\u2019s study guide turns three such questions into one targeted unit with exercises; Lewis\u2019s session adds the week\u2019s word cluster and schedules its re-test. The reference shelf never leads, because reference books cannot acquire language for you \u2014 but it makes the learning engine efficient exactly where acquisition leaves rough edges. That is the full method now on the table: comprehensible input at i+1, reviews scheduled against the forgetting curve, four skills turning on the wheel, a 45-minute budget clearing a rung a year, and three poles holding the desk steady. The next section compresses it into cards you can keep.' },
  { kind: 'callout', tone: 'insight', title: 'Three books, one desk', text: 'The three poles earn their shelf space by answering three different questions. Murphy answers \u201cwhich rule explains my mistake, and how do I drill it?\u201d \u2014 the grammar pole, aimed at intermediate learners, with the diagnostic study guide pointing at the units you need. Lewis answers \u201cwhich words should I be collecting this week, and have I actually kept them?\u201d \u2014 the vocabulary pole, in teach-test-retest sessions. Swan answers \u201cwhat is the honest usage here?\u201d \u2014 the A-Z pole of quick lookups. If a study plan ever needs a fourth book, it needs more input hours first.' },
]

/* ---- terms + formula cards ---- */
const bTerms: Block[] = [
  { kind: 'terms', items: [
    { term: 'comprehensible input', def: 'Language a learner mostly understands \u2014 the plot follows, the sentences resolve, a handful of items are new. In Krashen\u2019s account it is the diet the acquisition engine runs on: understanding messages is the event that lets new language sink in.' },
    { term: 'i+1', def: 'The input hypothesis\u2019s notch: input one small increment beyond the learner\u2019s current competence i, understandable thanks to context. Input far above (i+3) arrives as noise; input below (i-1) is stale. Growth lives in the narrow band.' },
    { term: 'acquisition', def: 'Language grown unconsciously, through meaningful communication \u2014 by understanding, not by studying. The fast, fluent layer of a language is built here, which is why the course feeds this engine first.' },
    { term: 'learning', def: 'Conscious study of rules and exceptions, book and pencil in hand. In Krashen\u2019s picture it edits rather than builds: it polishes output the acquiring engine has produced and names patterns already half-owned.' },
    { term: 'the affective filter', def: 'Krashen\u2019s name for the gate of anxiety and low confidence between input and the acquiring machinery. A tense learner can understand everything and retain none of it; short, calm sessions keep the gate open.' },
    { term: 'savings', def: 'Ebbinghaus\u2019s measure of retention: the fraction of original learning work a relearning session does not need. After one day the classic table shows 34 percent saved; after thirty-one days, 21 percent.' },
    { term: 'spaced repetition', def: 'Scheduling reviews at expanding intervals so each lands where the forgetting curve is steepest for that memory. The counter-strategy to cramming, and the cheapest minutes in a study plan.' },
    { term: 'ease factor', def: 'SM-2\u2019s number for how stretchy a card\u2019s intervals are. It starts at 2.5; each new interval is the previous one times the ease factor, rounded \u2014 at 2.5 the ladder runs 1, 6, 15, 38, 95 days.' },
    { term: 'graded reader', def: 'A book engineered to a CEFR rung: its vocabulary and structures sit a controlled step beyond the reader it is sold to. The i+1 machine of the reading diet \u2014 not a childish toy to skip.' },
    { term: 'the three poles', def: 'The course\u2019s three reference books: the grammar pole (Murphy\u2019s English Grammar in Use, fifth edition), the vocabulary pole (Lewis\u2019s Word Power Made Easy) and the usage pole (Swan\u2019s Practical English Usage).' },
  ] },
  { kind: 'formula', name: 'The i+1 input rule', latex: 'input that acquires = i + 1', note: 'i is the language you already command; the +1 is one notch of new, made understandable by context. Far above is noise; below is stale.' },
  { kind: 'formula', name: 'The SM-2 interval rule', latex: 'next interval = round(previous interval \u00d7 EF)', note: 'Ease factor EF starts at 2.5; the first two intervals are pinned at 1 and 6 days, so the ladder runs 1, 6, 15, 38, 95 days \u2014 round(6 \u00d7 2.5) = 15, round(15 \u00d7 2.5) = round(37.5) = 38, round(38 \u00d7 2.5) = 95.' },
  { kind: 'formula', name: 'Daily hours per year', latex: 'hours per year = minutes per day \u00d7 365 / 60', note: '30 min a day gives 182.5 h; 45 min gives 273.75 h; 60 min gives 365 h. Against Cambridge\u2019s guideline of about 200 guided hours per rung: the half-hour just misses, the 45 clears it with margin, the hour doubles it.' },
  { kind: 'formula', name: 'The method of savings', latex: 'savings = work saved on relearning / work of original learning', note: 'Ebbinghaus\u2019s retention measure. The classic seven-interval series: 58% at 20 min, 44% at 1 h, 36% at 9 h, 34% at 1 day, 28% at 2 days, 25% at 6 days, 21% at 31 days.' },
  { kind: 'formula', name: 'One rung\u2019s guideline price', latex: 'about 200 guided learning hours per CEFR rung', note: 'Cambridge\u2019s rule of thumb, cumulative ladder from 90-100 hours (A1) to 1,000-1,200 (C2). A guideline to budget around \u2014 not a promise about any particular learner.' },
]

/* ---- quiz ---- */
const bQuiz: Block[] = [
  { kind: 'quiz', title: 'The method, checked', items: [
    {
      q: 'Krashen\u2019s input hypothesis says we acquire when we meet input at i+1. What does the notation i+1 actually name?',
      options: [
        'input you can understand that sits one small notch above your current competence',
        'input delivered by a tutor one-to-one rather than to a whole class',
        'any difficult input at all, since struggling through noise is what builds strength',
        'input you already understood once, replayed a second time for practice',
      ],
      answer: 0,
      explain: 'The i is the language you already command and the +1 is a single new increment riding on it: understandable input, slightly beyond current competence, which is exactly the condition under which acquisition happens. \u2018One-to-one tuition\u2019 confuses the notch with a teaching arrangement the hypothesis never mentions \u2014 i+1 is a property of the material, not of the seating plan. \u2018Any difficult input\u2019 is the i+3 error from the band diagram: far-above input is noise, and effort spent on noise produces strain without acquisition. \u2018Replayed input\u2019 is i-1 \u2014 fully understood and therefore stale, carrying no new notch to absorb.',
    },
    {
      q: 'In Krashen\u2019s 1982 distinction, what separates ACQUISITION from LEARNING?',
      options: [
        'acquisition happens in classrooms; learning happens outside them',
        'acquisition is for children; learning is for adults',
        'acquisition is unconscious pickup through meaningful communication; learning is conscious study of rules',
        'acquisition stores words; learning stores grammar',
      ],
      answer: 2,
      explain: 'Krashen splits the two processes by consciousness and channel: acquisition grows below awareness out of understood messages, while learning is deliberate rule study with a book and a pencil. \u2018Classrooms versus outside\u2019 is wrong on both sides \u2014 a classroom full of comprehensible conversation runs acquisition, and a workbook at home runs learning; the location does not decide the engine. \u2018Children versus adults\u2019 invents an age split the distinction never makes; both engines run at every age. And \u2018words versus grammar\u2019 misplaces the divide entirely: the distinction is about HOW language enters the mind, not about which part of the language it carries.',
    },
    {
      q: 'In the savings table, how much of the original learning work remains after ONE day?',
      options: ['58%', '44%', '28%', '34%'],
      answer: 3,
      explain: 'One day after first learning, 34 percent of the original work is saved \u2014 the point at which roughly two-thirds has drained away inside twenty-four hours. \u201858%\u2019 is the twenty-minute reading, the steepest early moment of the curve, not the one-day one. \u201844%\u2019 belongs to the one-hour interval, an hour into the drain rather than a day. \u201828%\u2019 is the two-day value, one step past the day the question asks about \u2014 close on a flattening curve, but the day-one point itself is 34 percent.',
    },
    {
      q: 'A fresh card runs through SM-2 at the default ease factor of 2.5. After intervals of 1 day and 6 days, what is the THIRD interval?',
      options: ['6 days', '15 days', '38 days', '95 days'],
      answer: 1,
      explain: 'The third interval is round(6 \u00d7 2.5) = round(15) = 15 days \u2014 the first computed gap, since 1 day and 6 days are the pinned opening pair. \u20186 days\u2019 merely repeats the second interval, which would ignore the growth law that makes spaced repetition work. \u201838 days\u2019 is the FOURTH interval, round(15 \u00d7 2.5) = round(37.5) = 38 \u2014 one step too far along the ladder. \u201895 days\u2019 is the fifth, round(38 \u00d7 2.5), and it arrives only after the 38-day gap has been served.',
    },
    {
      q: 'On the four-skills wheel, which pair of skills counts as INPUT?',
      options: ['speaking and writing', 'listening and reading', 'listening and speaking', 'reading and writing'],
      answer: 1,
      explain: 'Input is the language that arrives: listening and reading, the two skills that carry comprehensible messages into the acquiring machinery \u2014 which is why the daily loop serves them first on every topic. \u2018Speaking and writing\u2019 is exactly the OUTPUT half, language forced out rather than taken in. \u2018Listening and speaking\u2019 mixes one input skill with one output skill across the wheel\u2019s divide, and \u2018reading and writing\u2019 makes the same mixed mistake on the other side; each pairing smuggles in a skill that belongs to the other half.',
    },
  ] },
]

/* ---- exercise solution figures ---- */
const svgSort = eng1DSvg(640, 190, 'The six method moves sorted: acquisition moves on the teal side, learning moves on the orange side', [
  eng1DBox(30, 40, 285, 126, c11d.panel, c11d.teal),
  eng1DTxt(172, 62, 'ACQUISITION', 13, c11d.tealInk, 'middle', '700'),
  eng1DTxt(172, 88, 'chatting with a pen-pal', 11, c11d.tealInk),
  eng1DTxt(172, 110, 'watching a show you mostly follow', 11, c11d.tealInk),
  eng1DTxt(172, 132, 'reading a graded reader', 11, c11d.tealInk),
  eng1DTxt(172, 154, 'meeting the message first', 11, c11d.tealInk),
  eng1DBox(325, 40, 285, 126, c11d.panel2, c11d.orange),
  eng1DTxt(467, 62, 'LEARNING', 13, c11d.orange, 'middle', '700'),
  eng1DTxt(467, 88, 'memorising irregular verbs', 11, c11d.orange),
  eng1DTxt(467, 110, 'studying a Murphy unit', 11, c11d.orange),
  eng1DTxt(467, 132, 'checking a rule in Swan', 11, c11d.orange),
  eng1DTxt(467, 154, 'naming the pattern after', 11, c11d.orange),
])

const svgHoursBars = eng1DSvg(640, 260, 'Hours arithmetic bars: 30, 45 and 60 minutes a day convert to 182.5, 273.75 and 365 hours a year, against the dashed guideline of one 200-hour rung', [
  eng1DLine(60, 130, 610, 130, c11d.red, 1.5, '6 4'),
  eng1DTxt(66, 100, 'one rung: about 200 guided hours', 11.5, c11d.red, 'start'),
  eng1DLine(60, 210, 610, 210, c11d.ink, 1.5),
  eng1DRect(110, 137, 90, 73, c11d.panel, c11d.teal),
  eng1DRect(280, 100, 90, 110, c11d.panel2, c11d.orange),
  eng1DRect(450, 64, 90, 146, c11d.panel, c11d.teal),
  eng1DTxt(155, 125, '182.5 h', 12, c11d.tealInk, 'middle', '700'),
  eng1DTxt(325, 88, '273.75 h', 12, c11d.orange, 'middle', '700'),
  eng1DTxt(495, 52, '365 h', 12, c11d.tealInk, 'middle', '700'),
  eng1DTxt(155, 232, '30 min/day', 11.5, c11d.ink),
  eng1DTxt(325, 232, '45 min/day', 11.5, c11d.ink),
  eng1DTxt(495, 232, '60 min/day', 11.5, c11d.ink),
])

const svgSm2Walk = eng1DSvg(680, 210, 'The SM-2 computation walk at ease factor 2.5: each interval step from the pinned 1 and 6 day openings through every rounding to 95 days', [
  eng1DBox(40, 22, 420, 26, c11d.panel, c11d.teal, 6),
  eng1DTxt(56, 39, 'I1 = 1 day (the pinned first review)', 11.5, c11d.ink, 'start'),
  eng1DBox(40, 58, 420, 26, c11d.panel, c11d.teal, 6),
  eng1DTxt(56, 75, 'I2 = 6 days (the pinned second gap)', 11.5, c11d.ink, 'start'),
  eng1DBox(40, 94, 420, 26, c11d.panel2, c11d.orange, 6),
  eng1DTxt(56, 111, 'I3 = round(6 \u00d7 2.5) = round(15) = 15 days', 11.5, c11d.ink, 'start', '700'),
  eng1DBox(40, 130, 420, 26, c11d.panel2, c11d.orange, 6),
  eng1DTxt(56, 147, 'I4 = round(15 \u00d7 2.5) = round(37.5) = 38 days', 11.5, c11d.ink, 'start', '700'),
  eng1DBox(40, 166, 420, 26, c11d.panel2, c11d.orange, 6),
  eng1DTxt(56, 183, 'I5 = round(38 \u00d7 2.5) = round(95) = 95 days', 11.5, c11d.ink, 'start', '700'),
  eng1DBox(480, 60, 190, 96, c11d.panel, c11d.amber),
  eng1DTxt(575, 84, 'the pattern', 12, c11d.amber, 'middle', '700'),
  eng1DTxt(575, 104, 'each gap \u00d7 2.5,', 11, c11d.ink),
  eng1DTxt(575, 120, 'rounded to a day', 11, c11d.ink),
  eng1DTxt(575, 142, '1, 6, 15, 38, 95', 11.5, c11d.ink, 'middle', '700'),
])

const svgChooser = eng1DSvg(640, 230, 'The i+1 chooser: three candidate texts judged by band, with the middle graded reader feeding acquisition while the others are stale and noise', [
  `<rect x="150" y="36" width="360" height="46" rx="8" fill="none" stroke="${c11d.faint}" stroke-width="2" stroke-dasharray="5 4"/>`,
  eng1DTxt(120, 64, 'Text A', 12, c11d.ink, 'end'),
  eng1DTxt(330, 64, 'a dialogue you could retell already', 11.5, c11d.mid),
  eng1DTxt(578, 64, 'stale', 12.5, c11d.mid, 'middle', '700'),
  eng1DBox(150, 100, 360, 46, c11d.panel, c11d.green),
  eng1DTxt(120, 128, 'Text B', 12, c11d.ink, 'end'),
  eng1DTxt(330, 128, 'a graded reader one rung up', 11.5, c11d.ink, 'middle', '700'),
  eng1DTxt(578, 128, 'acquire', 12.5, c11d.green, 'middle', '700'),
  `<rect x="150" y="164" width="360" height="46" rx="8" fill="none" stroke="${c11d.red}" stroke-width="2" stroke-dasharray="7 5"/>`,
  eng1DTxt(120, 192, 'Text C', 12, c11d.ink, 'end'),
  eng1DTxt(330, 192, 'an unedited native editorial', 11.5, c11d.red),
  eng1DTxt(578, 192, 'noise', 12.5, c11d.red, 'middle', '700'),
])

/* ---- exercises + chapter closing ---- */
const bEx: Block[] = [
  {
    kind: 'exercises',
    title: 'Practice \u2014 assembling the method',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Classify each move of a study evening as ACQUISITION or LEARNING, and say in one line why: (a) watching a sitcom episode you mostly follow; (b) memorising twenty irregular past-tense forms with a flashcard deck; (c) reading chapter three of a graded reader for pleasure; (d) working Murphy\u2019s unit on the present perfect and its exercises; (e) chatting with a language partner about your weekend; (f) checking Swan for since versus for, then writing five sentences to try the rule.',
            solution: [
              'Split \u2014 the test from section 2: was language absorbed unconsciously from understood messages (acquisition), or studied consciously as rules (learning)?',
              'Take \u2014 (a) acquisition: understood messages from a show at your band. (b) learning: conscious memorisation of forms. (c) acquisition: a graded reader is an i+1 machine running on understood pages. (d) learning: rule-first study with exercises \u2014 the editing engine at work. (e) acquisition: meaningful communication, exactly Krashen\u2019s channel. (f) learning: a conscious rule lookup, then deliberate practice of it.',
              'Check \u2014 four acquisitions and two learnings is a healthy evening; the figure sorts the same six moves by engine.',
            ],
            figures: [
              {
                caption: 'The six moves sorted: understanding-driven moves land in the acquisition column, rule-study moves in the learning column.',
                svg: svgSort,
              },
            ],
            answer: 'a, c, e acquisition; b, d, f learning',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'A learner finishes a new vocabulary list on Sunday evening and never looks at it again. Using the savings table: how much of the original work remains on Monday evening, and a month later? What does that cost a crammer who re-tests only on exam day?',
            solution: [
              'Take \u2014 the table reads 34 percent saved after 1 day: by Monday evening two-thirds of the work has drained away.',
              'Take \u2014 after 31 days the table reads 21 percent: even the flat tail has taken its share, leaving about a fifth.',
              'Hence \u2014 the crammer who re-tests on exam day walks in holding a fifth of the list and pays nearly the whole original price again, because relearning on a 21-percent residue costs almost as much as first learning did.',
              'Check \u2014 the cheap fixes land early: a one-day review (34 percent still standing) and a six-day review (25 percent) spend minutes where the curve is steepest.',
            ],
            answer: '34% after 1 day; 21% after 31 days \u2014 the crammer repurchases at near-full price',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'You commit to 45 minutes a day for a year. Compute the yearly hours with every step shown, and set the total against Cambridge\u2019s guideline of about 200 guided hours per rung. Where do 30 and 60 minutes a day land for comparison?',
            solution: [
              'Split \u2014 convert minutes to hours: hours = minutes per day \u00d7 365 / 60.',
              'Take \u2014 45 \u00d7 365 = 16,425 minutes; 16,425 / 60 = 273.75 hours a year.',
              'Take \u2014 against the rung: 273.75 \u2212 200 = 73.75 hours of margin \u2014 one full rung plus a third of another.',
              'Check \u2014 30 \u00d7 365 = 10,950 minutes / 60 = 182.5 h, just under the rung; 60 \u00d7 365 = 21,900 / 60 = 365 h, well over one and a half rungs. The bars below put all three against the dashed guideline.',
              'Hence \u2014 the 45-minute day clears the guideline with room for bad weeks, which is why the course recommends it.',
            ],
            figures: [
              {
                caption: 'The three daily budgets in hours per year, with the roughly 200-hour rung drawn as the dashed line.',
                svg: svgHoursBars,
              },
            ],
            answer: '273.75 h a year \u2014 one rung plus a margin of 73.75 h',
          },
        ],
      },
      {
        level: 'L4',
        questions: [
          {
            q: 'A fresh card enters an SM-2 deck with the ease factor at its default 2.5. Compute every interval from the first review to the fifth, showing each rounding step, and name the five review days.',
            solution: [
              'Split \u2014 the first two intervals are pinned; from the third on, each interval = round(previous \u00d7 2.5).',
              'Take \u2014 I1 = 1 day and I2 = 6 days, the algorithm\u2019s fixed opening pair.',
              'Now \u2014 I3 = round(6 \u00d7 2.5) = round(15) = 15 days.',
              'Now \u2014 I4 = round(15 \u00d7 2.5) = round(37.5) = 38 days; the .5 tie rounds up to the next whole day.',
              'Now \u2014 I5 = round(38 \u00d7 2.5) = round(95) = 95 days, already three months of calendar from the first review.',
              'Check \u2014 five reviews, ten-ish minutes of total work, and the walk below shows every step landing on a whole day.',
            ],
            figures: [
              {
                caption: 'The computation walk: the pinned 1 and 6 day openings, then each multiply-and-round step to the 95-day fifth interval.',
                svg: svgSm2Walk,
              },
            ],
            answer: '1, 6, 15, 38, 95 days',
          },
        ],
      },
      {
        level: 'L5',
        questions: [
          {
            q: 'Three texts sit on a learner\u2019s desk at the B1 rung: Text A is a dialogue the learner could retell almost word for word; Text B is a graded reader written one rung up; Text C is an unedited native newspaper editorial. Which text feeds acquisition, and what are the other two doing instead?',
            solution: [
              'Match \u2014 Text A sits at i-1: everything in it is already owned, so understanding it adds nothing new; it is stale, pleasant and flat.',
              'Take \u2014 Text C sits near i+3: the learner extracts almost no message from it, so almost no language arrives; effort spent there is noise processed.',
              'Hence \u2014 Text B sits at i+1: understandable with one new notch riding on it, which is precisely the condition Krashen\u2019s input hypothesis names as the trigger of acquisition.',
              'Check \u2014 the chooser below stacks the three verdicts; the honest one-minute test from section 2 (what did I NOT already know?) separates the bands in real time.',
            ],
            figures: [
              {
                caption: 'The i+1 chooser: the stale, the acquiring and the noisy text, judged by what each one still has left to teach.',
                svg: svgChooser,
              },
            ],
            answer: 'Text B \u2014 the graded reader one rung up; A is stale, C is noise',
          },
        ],
      },
      {
        level: 'L6',
        questions: [
          {
            q: 'Essay \u2014 \u201cInput first, drills second, exams last.\u201d Defend the ranking with Krashen\u2019s two engines, the savings table, and the hours arithmetic; then concede one honest limitation of the argument.',
            solution: [
              'Split \u2014 the ranking is an order of engines, not a dismissal of any: acquisition builds, learning edits, exams measure \u2014 and only the first builds fluency, because only acquisition runs on understood input at i+1.',
              'Take \u2014 the savings table prices the plan: whatever is learned must be rescheduled against the curve (34 percent after a day, 21 percent after a month), which is why reviews ride along with the input instead of waiting for exam season.',
              'Take \u2014 the hours arithmetic makes the plan affordable rather than heroic: 45 minutes a day compounds to 273.75 hours a year, clearing the roughly 200-hour guideline for one rung with margin to spare.',
              'Hence \u2014 input first feeds the acquisition engine, drills second let the learning engine edit what the input laid down (a Murphy unit, a Lewis session, a Swan lookup), and exams last cash in the accumulated work on the day it is due.',
              'Concede \u2014 the argument\u2019s honest limit: the curve\u2019s numbers come chiefly from one subject and one kind of material, and the guideline hours are guided, not solo; the ranking survives as the best-supported default, not as a law of nature.',
            ],
            answer: 'input first, drills second, exams last \u2014 because acquisition builds, learning edits, and exams only measure',
          },
        ],
      },
    ],
  },
  { kind: 'para', text: 'The chapter closes by taking its whole inventory. Lesson 1.1, The CEFR\u2019s Six Rungs, drew the ladder \u2014 six rungs from A1 to C2 under three broad bands, priced with a guideline clock of roughly 200 guided hours per rung. Lesson 1.2, Where the Reader Starts, turned the ladder inward and found the honest rung you stand on. Lesson 1.3, The Sentence\u2019s First Anatomy, opened the subject-verb-object core and the covenant of the capital letter and the full stop. Lesson 1.4 \u2014 this one \u2014 put the engine underneath: comprehensible input at i+1 feeding acquisition, conscious learning editing behind it, the forgetting curve read honestly from its observed points, SM-2 scheduling the reviews at 1, 6, 15, 38 and 95 days, four skills turning on the wheel with input before output, a 45-minute day compounding past a rung a year, and three poles \u2014 Murphy, Lewis, Swan \u2014 holding the desk. The map, the mirror, the sentence and the method are all in hand. Chapter 2, The Grammar Core I, now steps onto the ladder proper: the parts of speech, taught the way this chapter taught everything \u2014 met first in language you understand, then named, then kept against the curve.' },
]

/* ==== assembly ==== */
export const lessonEng104: Lesson = {
  id: 'eng-learning-method-register',
  number: '1.4',
  title: 'The Learning Method\u2019s Register',
  concepts: [
    'comprehensible input',
    'acquisition versus learning',
    'i+1',
    'forgetting curve',
    'spaced repetition',
    'four skills',
    'graded readers',
    'the three poles',
  ],
  objectives: [
    'State Krashen\u2019s acquisition-learning distinction and the input hypothesis (i+1) with attribution',
    'Read the Ebbinghaus savings table and the 2015 replication honestly \u2014 observed points, no fitted model',
    'Build a spaced-repetition schedule (SM-2) and compute its intervals 1, 6, 15, 38, 95 at ease factor 2.5',
    'Plan daily hours against the roughly 200-hour rung (30 min = 182.5 h; 45 min = 273.75 h; 60 min = 365 h a year)',
    'Choose tools (graded readers, SRS, shadowing, dictionaries) for each of the four skills',
    'Name the three book-poles this course uses \u2014 the grammar pole, the vocabulary pole, the usage pole',
  ],
  sources: ['krashen-principles-practice', 'ebbinghaus-murre-dros-2015', 'sm2-wozniak', 'cambridge-glh', 'murphy-egu-5e', 'norman-lewis-wpme'],
  blocks: [...bOpen, ...bAcq, ...bCurve, ...bSrs, ...bDaily, ...bTerms, ...bQuiz, ...bEx],
}
