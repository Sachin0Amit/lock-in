import type { Block, Lesson } from '../../../src/data/library/types'

const c21d = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f21d = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const eng2DT = (x: number, y: number, s: string, size = 13, color = c21d.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f21d}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const eng2DBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const eng2DLine = (x1: number, y1: number, x2: number, y2: number, color = c21d.ink, w = 1.5): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"/>`
const eng2DDot = (cx: number, cy: number, r: number, fill: string): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`
const eng2DSvg = (w: number, h: number, label: string, parts: string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${parts.join('')}</svg>`

/* F1 — the four drill forms gallery */
const svgDrillGallery = eng2DSvg(720, 420, 'The four drill forms of the chapter as four panels: spot the error, transform the voice, choose the cell, rewrite the line, each with a short worked example', [
  eng2DBox(10, 10, 700, 400, 'none', c21d.teal, 12),
  eng2DT(360, 40, 'THE FOUR DRILL FORMS \u2014 THE EDITOR\u2019S TOOLKIT', 14, c21d.tealInk, 'middle', '700'),
  /* panel 1: spot-the-error */
  eng2DBox(30, 62, 320, 150, c21d.paper, c21d.green, 8),
  eng2DT(190, 90, '1 \u00b7 SPOT-THE-ERROR', 12.5, c21d.green, 'middle', '700'),
  eng2DT(190, 116, 'find and fix the planted slip', 11, c21d.tealInk),
  eng2DT(190, 142, 'the parcel were delivered at dawn', 11.5, c21d.ink),
  eng2DT(190, 166, '\u2192 the parcel WAS delivered at dawn', 11.5, c21d.orange),
  eng2DT(190, 192, 'the eye does the marking first', 10.5, c21d.tealInk),
  /* panel 2: transform-the-voice */
  eng2DBox(370, 62, 320, 150, c21d.panel, c21d.orange, 8),
  eng2DT(530, 90, '2 \u00b7 TRANSFORM-THE-VOICE', 12.5, c21d.orange, 'middle', '700'),
  eng2DT(530, 116, 'active \u2194 passive, tense kept', 11, c21d.tealInk),
  eng2DT(530, 142, 'the rider delivered the parcel', 11.5, c21d.ink),
  eng2DT(530, 166, '\u2192 the parcel was delivered', 11.5, c21d.orange),
  eng2DT(530, 192, 'be carries the tense; participle frozen', 10.5, c21d.tealInk),
  /* panel 3: choose-the-cell */
  eng2DBox(30, 232, 320, 150, c21d.panel2, c21d.amber, 8),
  eng2DT(190, 260, '3 \u00b7 CHOOSE-THE-CELL', 12.5, c21d.amber, 'middle', '700'),
  eng2DT(190, 286, 'pick the tense cell the moment needs', 11, c21d.tealInk),
  eng2DT(190, 312, 'by six o\u2019clock the stall \u2500 (open) all day', 11.5, c21d.ink),
  eng2DT(190, 336, '\u2192 has been open / had opened', 11.5, c21d.orange),
  eng2DT(190, 362, 'the grid of 2.2 is the answer key', 10.5, c21d.tealInk),
  /* panel 4: rewrite-the-line */
  eng2DBox(370, 232, 320, 150, c21d.paper, c21d.red, 8),
  eng2DT(530, 260, '4 \u00b7 REWRITE-THE-LINE', 12.5, c21d.red, 'middle', '700'),
  eng2DT(530, 286, 'write the whole corrected sentence', 11, c21d.tealInk),
  eng2DT(530, 312, 'one of my friends are late again', 11.5, c21d.ink),
  eng2DT(530, 336, '\u2192 one of my friends IS late again', 11.5, c21d.orange),
  eng2DT(530, 362, 'output, not just an opinion', 10.5, c21d.tealInk),
])

/* F2 — the 12x3 mastery tracker */
const svgTrackerGrid = eng2DSvg(700, 470, 'The mastery tracker: twelve tense cells down the side and three drill levels across, thirty-six slots with a legend of untouched, in play and clean twice', [
  eng2DBox(10, 10, 680, 450, 'none', c21d.teal, 12),
  eng2DT(350, 40, 'THE MASTERY TRACKER \u2014 12 CELLS \u00d7 3 LEVELS = 36 SLOTS', 13.5, c21d.tealInk, 'middle', '700'),
  /* column headers */
  eng2DT(230, 70, 'RECOGNISE', 11.5, c21d.ink, 'middle', '700'),
  eng2DT(380, 70, 'PRODUCE', 11.5, c21d.ink, 'middle', '700'),
  eng2DT(530, 70, 'CORRECT', 11.5, c21d.ink, 'middle', '700'),
  eng2DT(80, 70, 'TENSE CELL', 11.5, c21d.tealInk, 'start', '700'),
  /* twelve rows: cell name + three slots */
  ...[
    ['present simple', c21d.green, c21d.green, c21d.amber],
    ['present continuous', c21d.green, c21d.amber, c21d.sep],
    ['present perfect', c21d.amber, c21d.sep, c21d.faint],
    ['present perfect cont.', c21d.sep, c21d.faint, c21d.faint],
    ['past simple', c21d.green, c21d.green, c21d.green],
    ['past continuous', c21d.amber, c21d.amber, c21d.sep],
    ['past perfect', c21d.sep, c21d.faint, c21d.faint],
    ['future simple', c21d.green, c21d.amber, c21d.sep],
    ['future continuous', c21d.sep, c21d.faint, c21d.faint],
    ['future perfect', c21d.faint, c21d.faint, c21d.faint],
    ['goes-to future', c21d.amber, c21d.sep, c21d.faint],
    ['used to / would', c21d.sep, c21d.faint, c21d.faint],
  ].map((row, i) => {
    const y = 86 + i * 27
    return [
      eng2DT(80, y + 14, row[0] as string, 10.5, c21d.tealInk, 'start'),
      eng2DBox(200, y + 2, 60, 20, row[1] as string, c21d.sep, 4),
      eng2DBox(350, y + 2, 60, 20, row[2] as string, c21d.sep, 4),
      eng2DBox(500, y + 2, 60, 20, row[3] as string, c21d.sep, 4),
    ].join('')
  }),
  /* legend */
  eng2DBox(40, 416, 22, 16, c21d.faint, c21d.sep, 3), eng2DT(70, 428, 'untouched', 10.5, c21d.ink, 'start'),
  eng2DBox(160, 416, 22, 16, c21d.amber, c21d.sep, 3), eng2DT(190, 428, 'in play', 10.5, c21d.ink, 'start'),
  eng2DBox(270, 416, 22, 16, c21d.green, c21d.sep, 3), eng2DT(300, 428, 'clean twice on different days', 10.5, c21d.ink, 'start'),
  eng2DT(640, 428, 'grey \u00b7 amber \u00b7 green', 10.5, c21d.tealInk, 'end'),
])

/* F3 — the SM-2 reschedule timeline for a miss */
const svgRescheduleTimeline = eng2DSvg(720, 330, 'The SM-2 reschedule timeline: a clean item sails through the five flags at days one, six, fifteen, thirty-eight and ninety-five, while a missed item is pulled back to the one-day reset', [
  eng2DBox(10, 10, 700, 310, 'none', c21d.teal, 12),
  eng2DT(360, 40, 'THE SM-2 SAIL AND THE MISS\u2019S RESET \u2014 EASE FACTOR 2.5', 13.5, c21d.tealInk, 'middle', '700'),
  /* the clean sail */
  eng2DLine(60, 120, 660, 120, c21d.mid, 2),
  ...[[80, '1'], [190, '6'], [330, '15'], [500, '38'], [630, '95']].map(([x, d]) =>
    [
      eng2DDot(x as number, 120, 9, c21d.green),
      eng2DT(x as number, 100, `day ${d}`, 11, c21d.ink, 'middle', '700'),
      eng2DT(x as number, 144, `+${d}d`, 10.5, c21d.tealInk, 'middle'),
    ].join('')),
  eng2DT(360, 78, 'A CLEAN ITEM SAILS \u2014 each pass multiplies the wait by 2.5', 11.5, c21d.green, 'middle', '700'),
  eng2DT(360, 168, '1 \u2192 6 \u2192 15 \u2192 38 \u2192 95 days (round-half-up at each pass)', 11, c21d.ink, 'middle'),
  /* the missed item pulled back */
  eng2DLine(60, 240, 660, 240, c21d.sep, 2),
  eng2DDot(80, 240, 9, c21d.red),
  eng2DDot(190, 240, 9, c21d.red),
  eng2DDot(330, 240, 9, c21d.faint),
  eng2DDot(500, 240, 9, c21d.faint),
  eng2DDot(630, 240, 9, c21d.faint),
  eng2DT(360, 210, 'A MISS PULLS THE FLAG HOME \u2014 the wait resets to 1 day', 11.5, c21d.red, 'middle', '700'),
  eng2DLine(330, 232, 96, 236, c21d.orange, 2.5),
  eng2DT(400, 272, 'the missed flag re-arms at day 1; the long waits are EARNED, not owned', 11, c21d.orange, 'middle'),
  eng2DT(360, 296, 'the honest cost of a miss: the rhythm restarts, the memory keeps what it kept', 10.5, c21d.tealInk, 'middle'),
])

/* F4 — the error-log ledger layout */
const svgErrorLogLayout = eng2DSvg(720, 260, 'The error log ledger: five field columns of date, cell, drill, miss, reschedule with one worked row about the present perfect cell', [
  eng2DBox(10, 10, 700, 240, 'none', c21d.teal, 12),
  eng2DT(360, 40, 'THE ERROR LOG \u2014 FIVE FIELDS, EVERY MISS RECORDED AND RESCHEDULED', 13, c21d.tealInk, 'middle', '700'),
  eng2DBox(30, 58, 640, 34, c21d.paper, c21d.sep, 6),
  eng2DT(100, 80, 'DATE', 11.5, c21d.ink, 'middle', '700'),
  eng2DT(225, 80, 'CELL', 11.5, c21d.ink, 'middle', '700'),
  eng2DT(350, 80, 'DRILL', 11.5, c21d.ink, 'middle', '700'),
  eng2DT(475, 80, 'MISS', 11.5, c21d.ink, 'middle', '700'),
  eng2DT(600, 80, 'RESCHEDULE', 11.5, c21d.ink, 'middle', '700'),
  eng2DBox(30, 92, 640, 44, c21d.panel, c21d.sep, 6),
  eng2DT(100, 112, '12 Mar', 11, c21d.ink),
  eng2DT(225, 112, 'present perfect', 11, c21d.ink),
  eng2DT(350, 112, 'spot-the-error', 11, c21d.ink),
  eng2DT(475, 112, 'chose past simple', 11, c21d.red),
  eng2DT(600, 112, 'back to day 1', 11, c21d.orange),
  eng2DT(100, 130, 'the ledger row the miss earned', 9.5, c21d.tealInk),
  eng2DT(360, 170, 'every miss gets a dated row \u2014 the date makes the reschedule a PROMISE, not a mood', 11, c21d.ink, 'middle'),
  eng2DT(360, 200, 'the log turns \u201cI keep getting this wrong\u201d into a queue with dates on it', 11, c21d.tealInk, 'middle'),
])

/* ---------------- sections ---------------- */
const b24Open: Block[] = [
  { kind: 'heading', text: 'The editor takes the chair' },
  { kind: 'para', text: 'Three lessons built the machines; this one teaches the maintenance. Krashen\u2019s carried distinction from lesson 1.4 is the chapter\u2019s standing law: acquisition builds through understood input, and conscious learning EDITS what acquisition laid down \u2014 so the drills this lesson organises are the editor\u2019s instruments, never a substitute for the input that does the building. That one sentence is the whole lesson\u2019s licence and its limit. Drills sharpen what the input has already sketched; they cannot sketch from nothing. A learner who drills before reading, hearing and watching is a builder\u2019s apprentice polishing tools in an empty room \u2014 busy, honest, and producing nothing a reader would recognise.' },
  { kind: 'para', text: 'The desk picture below is this lesson\u2019s still life, and every object on it earns its place. The blank flashcards are the drill stock \u2014 the four forms this chapter runs will be written on cards exactly like them. The open notebook is the error log, whose five fields get their own section. The tracker to colour lives on the same desk \u2014 thirty-six small squares that turn a vague feeling of \u201cI have more or less got the tenses\u201d into a grid you can read at a glance. And the lamp matters as much as anything: drills are evening work, quiet work, the kind a learner does alone with the day\u2019s input already inside them.' },
  { kind: 'image', caption: 'The drill desk: cards to sort, a tracker to colour, a log to keep \u2014 the editor\u2019s toolkit.', src: '/figures/english/eng-2-4-drill-desk.webp', alt: 'A watercolor study desk with blank flashcards, an open notebook, a mug of tea and a lamp at dusk' },
  { kind: 'para', text: 'The ground under every example is the chapter\u2019s own. Lesson 2.1 took the census \u2014 nine word classes, five noun kinds, the pronoun table; lesson 2.2 built the tense grid \u2014 twelve cells, the auxiliary arithmetic, the irregular dozen; lesson 2.3 fitted the voice and the agreement guard-rail \u2014 the swap bench, the eight be-strings, the five traps. This lesson invents nothing new grammatically. Instead it runs the same ground through four drill forms until the census, the grid and the guard-rail stop being notes in a notebook and become reflexes with dates attached.' },
  { kind: 'para', text: 'The map of the lesson, in four stations. First, the four drill forms themselves \u2014 spot-the-error, transform-the-voice, choose-the-cell, rewrite-the-line \u2014 each defined and each shown working on a sentence the chapter already owns. Second, the mastery tracker: twelve tense cells crossed with three drill levels, thirty-six slots, each slot turning green only on evidence. Third, the schedule and the ledger: the SM-2 intervals carried from lesson 1.4, the honest cost of a miss, and the error log\u2019s five fields that make every miss a dated promise. Fourth, the diagnostic method and the honest division of labour \u2014 including the arithmetic that shows drills alone cannot clear a rung, and the input that must.' },
]

const b24Forms: Block[] = [
  { kind: 'heading', text: 'Four forms, one editor' },
  { kind: 'para', text: 'This chapter\u2019s drills come in four forms, and the census of them is our own: SPOT-THE-ERROR finds and fixes a planted slip; TRANSFORM-THE-VOICE moves a sentence between active and passive while the tense stays put; CHOOSE-THE-CELL picks the tense cell a moment needs from the grid of 2.2; REWRITE-THE-LINE writes the whole corrected sentence out, not just an opinion about it. Everything else in this lesson \u2014 the tracker, the schedule, the log \u2014 is scaffolding around these four. A learner who knows the four forms and runs them honestly has the whole editor\u2019s toolkit; the rest of the lesson teaches the discipline that keeps the toolkit honest.' },
  { kind: 'para', text: 'The gallery figure lays the four forms side by side, each with a worked example from the chapter\u2019s ground. Spot-the-error takes the parcel\u2019s sentence and plants one slip \u2014 the parcel were delivered \u2014 and the drill is to find it and fix it with the eye before the mouth explains it. Transform-the-voice runs 2.3\u2019s swap bench: the rider delivered the parcel becomes the parcel was delivered, and the check is that be carries the same tense the active had. Choose-the-cell hands the learner a bare context \u2014 by six o\u2019clock the stall \u2500 (open) all day \u2014 and asks which cell of 2.2\u2019s grid answers it. Rewrite-the-line is the strictest: one of my friends are late again must leave the page as one of my friends IS late again, whole and correct, because an examiner grades the line you write, not the diagnosis you mutter.' },
  { kind: 'figure', caption: 'The four drill forms as the editor\u2019s gallery: each panel a form, each example a sentence the chapter already owns.', svg: svgDrillGallery },
  { kind: 'para', text: 'The four forms are not equal weights; they ladder onto the three drill levels the tracker will use. Spot-the-error is RECOGNISE plus CORRECT in one motion \u2014 the eye must first hear that something is wrong, then name what. Choose-the-cell is pure RECOGNISE with the grid as answer key \u2014 no writing required, which is why it is the kindest form for a cold evening. Transform-the-voice is PRODUCE \u2014 the learner generates the new string under a tense constraint. Rewrite-the-line is PRODUCE plus CORRECT at full stretch \u2014 the whole sentence, correctly formed, from a broken prompt. A week of drills that touches all four forms automatically covers all three levels; a week of only choose-the-cell flatters the eye and starves the hand.' },
  { kind: 'para', text: 'Order inside a session matters as much as the forms themselves, and the working order is gentle-to-strict: warm the eye with spot-the-error on ground that is already friendly, let choose-the-cell keep the grid awake, then ask transform-the-voice for actual production, and close with rewrite-the-line, which demands the most and therefore teaches the most. The closing form doubles as the session\u2019s own record \u2014 the rewritten lines land in the notebook beside the error log, and the log\u2019s row for tonight starts life as one of those lines that went wrong. A session that ends with everything correct has earned its green squares; a session that ends with two misses has earned two dated rows instead, which is the tracker\u2019s raw material, not its shame.' },
  { kind: 'para', text: 'Notice what the forms run ON, because it is the chapter\u2019s quiet advantage: every example above is a sentence the learner already owns. The rider, the parcel, the seller\u2019s stall, the baskets, the crowd at dawn \u2014 these are 2.1\u2019s census citizens and 2.2\u2019s and 2.3\u2019s working cast, met across a dozen lessons. Drilling on owned ground halves the load, because the reader\u2019s attention goes to the GRAMMAR (the be-form, the cell, the agreement) instead of to decoding an unfamiliar scene. This is also the argument for writing your own drill stock as you read: every page of input hands you sentences worth freezing onto cards. A card deck built from your own reading is the four forms\u2019 best fuel \u2014 the editor working on the builder\u2019s own bricks.' },
  { kind: 'para', text: 'The forms\u2019 failure modes deserve naming, because they are predictable. The first is the comfort drift: a learner quietly turns every session into choose-the-cell because matching feels like knowing, and the produce and correct levels starve while the tracker\u2019s left column greens. The second is the volume slip: a session that races thirty cards teaches nothing twice, while a session that works ten cards properly earns its squares. The third is the honest-recognition slip: writing \u201cI knew it\u201d over a rewrite the hand never actually produced \u2014 the rewrite form exists precisely because muttered corrections leave no evidence. The cure for all three is the same: the session\u2019s order, the log\u2019s rows, and the tracker\u2019s twice-on-different-days law, applied without exception, keep the drift visible before it becomes a habit.' },
  { kind: 'para', text: 'The workbook\u2019s random soup is worth a comparative line, because most learners meet drills there first. A workbook page mixes cells, forms and levels in whatever order the chapter\u2019s table of contents happened to leave them \u2014 which trains the eye to hunt for the ANSWER KEY\u2019s pattern rather than the grammar\u2019s. The four forms run the opposite contract: each item names its form, the form names the level it trains, the level names the tracker slot it serves, and the slot names the date of its next review. Every question answers to something. That chain \u2014 form, level, slot, date \u2014 is what turns a pile of practice into a system, and it is the reason this lesson can promise that a disciplined half-hour outweighs a distracted evening with a workbook.' },
  { kind: 'callout', tone: 'exam', title: 'The forms\u2019 exam shapes', text: 'Exams run these forms under fixed names. Spot-the-error appears as the error-correction item; transform-the-voice is the rewrite-into-passive item; choose-the-cell is the cloze or tense-choice item; rewrite-the-line is the sentence-transformation item worth the most marks because it grades the whole line. Practising the forms under their exam names, on the same twelve cells, is how the tracker\u2019s green squares become exam marks.' },
]

const b24Tracker: Block[] = [
  { kind: 'heading', text: 'The thirty-six slots' },
  { kind: 'para', text: 'The mastery tracker is the chapter\u2019s census of itself, and its arithmetic is small enough to hold in one glance: the twelve tense cells of 2.2\u2019s grid crossed with the three drill levels \u2014 RECOGNISE, PRODUCE, CORRECT \u2014 give twelve times three, thirty-six slots. Each slot is a promise about one specific skill on one specific cell: the past-simple produce slot says the learner can write a past-simple sentence on demand, not merely nod at one. The tracker\u2019s law for turning a slot green is the strictest sentence in this lesson: a slot turns green only when its drill is CLEAN TWICE ON DIFFERENT DAYS \u2014 two separate sessions, a night between them, no misses either time. One lucky evening colours nothing.' },
  { kind: 'para', text: 'The tracker figure shows the grid mid-year, and it is worth reading slowly because the colours tell a story. The past-simple row is green straight across \u2014 that cell has been drilled in every level and survived the twice-on-different-days test at each level. The present-simple row is green at recognise and produce but amber at correct \u2014 in play, not yet proven. The present-perfect row is amber at recognise and grey beyond it \u2014 the eye knows the shape, the hand has not been asked. And the future-perfect row is grey all the way: untouched ground, which the diagnostic section will argue is EXACTLY where the next drills belong. Grey is not failure; it is an address.' },
  { kind: 'figure', caption: 'The mastery tracker: twelve cells, three levels, thirty-six slots \u2014 green only on clean-twice evidence.', svg: svgTrackerGrid },
  { kind: 'para', text: 'The three levels deserve their definitions in full, because blurring them is how trackers start lying. RECOGNISE means the learner meets a form in context and matches it to its cell \u2014 choose-the-cell drills this level. PRODUCE means the learner writes or says the form under a prompt \u2014 transform-the-voice and rewrite-the-line drill it. CORRECT means the learner meets a BROKEN form and repairs it \u2014 spot-the-error is its native form, and it is the level exams price highest because it is the level reading, writing and speaking all silently run. The order is not cosmetic: recognition always outpaces production, and production outpaces correction, which is why a row\u2019s colours almost always fade from left to right in an honest tracker.' },
  { kind: 'para', text: 'The tracker\u2019s honesty rule is the one that keeps it a record instead of a mood. A slot\u2019s colour is a HISTORY of drills, not a feeling about the tense: it moves on the days the drills actually ran, and it stays amber no matter how confident the amber feels. The practical protocol is small. After each session, the learner marks the slots the session actually touched \u2014 a clean run moves recognise or produce or correct forward one shade; a miss leaves the slot where it was and writes the error log\u2019s row instead. Nothing regresses out of spite: an amber that survives a miss stays amber, because the log now carries the repair promise. The tracker is the map; the log is the ledger; neither one ever shades itself green on vibes.' },
  { kind: 'para', text: 'One month-scale ritual completes the tracker\u2019s discipline, and it is the editor\u2019s version of trust-but-verify: the monthly audit. Once a month the learner picks a GREEN slot at random \u2014 a cell the tracker claims is mastered \u2014 and re-drills it cold, with no warm-up. A clean pass confirms the colour; a miss exposes the green as premature, and the slot drops back a shade with an honest row in the log. The audit is not punishment; it is what makes the tracker\u2019s greens MEAN something to the learner who reads the grid at term\u2019s end. A tracker that never audits drifts toward the mood it was built to prevent \u2014 and the audit habit, like every habit in this lesson, is cheaper than the confidence it protects.' },
  { kind: 'para', text: 'It is also worth saying what the tracker is NOT. It is not a syllabus \u2014 the syllabus is the public list of what a course or an exam samples; the tracker is the private map of what THIS learner holds. The two overlap, which is the tracker\u2019s practical value: exams draw their tense and agreement items from exactly the ground the twelve cells cover, so the learner\u2019s amber cells are the exam\u2019s likely wins-in-waiting, and the grey cells are the exam\u2019s likely losses. A learner who reads the tracker as a forecast studies honestly: the grid says where the next marks live, and the next sessions\u2019 plans write themselves from the grid\u2019s emptiest rows rather than from the learner\u2019s favourite corners of the syllabus.' },
  { kind: 'para', text: 'The tracker\u2019s colours also deserve one honest paragraph about amber, because amber is the grid\u2019s natural long-term state and pretending otherwise is how trackers start lying. In a healthy learner\u2019s grid, most slots sit amber most of the time \u2014 in play, drilled, not yet twice-proven \u2014 and that is not failure; it is what a grammar being MAINTAINED looks like while the input keeps widening the ground. A fully green grid is a festival, not a steady state: it means the input has paused and the editor is polishing a closed set. The mature learner reads amber the way a gardener reads turned soil \u2014 as the sign of work in progress, not neglect \u2014 and lets the twice-on-different-days law do the greening in its own time.' },
  { kind: 'callout', tone: 'insight', title: 'Why different days, not a longer evening', text: 'The twice-on-different-days law is Ebbinghaus\u2019s curve wearing a rule. Memory\u2019s savings fall steeply in the first hours after learning and much more slowly later \u2014 so a second success the SAME night proves almost nothing (the trace is still warm), while a second success after a night\u2019s forgetting proves the form has been kept, not merely held. One clean evening is a claim; two clean evenings separated by forgetting is evidence.' },
]

const b24Log: Block[] = [
  { kind: 'heading', text: 'The schedule, the ledger, the diagnosis' },
  { kind: 'para', text: 'The spacing law this tracker runs on was carried from lesson 1.4 and it belongs to SM-2 at an ease factor of 2.5 with the round-half-up convention: each successful review multiplies the wait by two and a half, rounding halves upward, which gives the working intervals one day, six days, fifteen days, thirty-eight days and ninety-five days. A clean item sails the whole line \u2014 drilled today, seen again in six, survived that, seen again in fifteen, and so on out to the long wait that says the form is genuinely kept. The five flags are not decoration; each one is a review the learner actually schedules, and each one is a chance for the tracker\u2019s green to be re-earned at a longer horizon.' },
  { kind: 'para', text: 'The timeline figure draws both fates on one canvas. The clean sail rides the flags in order \u2014 day one, day six, day fifteen, day thirty-eight, day ninety-five \u2014 each green dot a review passed. The miss is the red line\u2019s story: an item that fails any flag is pulled back to the one-day reset, whatever distance it had sailed. The honest cost of a miss is exactly that \u2014 the rhythm restarts, the long waits must be re-earned \u2014 and the design is deliberate, because a system that let misses ride would schedule reviews for memory that no longer exists. The memory keeps what it kept; the schedule starts again where the miss happened.' },
  { kind: 'figure', caption: 'The SM-2 sail and the miss\u2019s reset: five flags for the clean item, one honest pull back to day one for the missed one.', svg: svgRescheduleTimeline },
  { kind: 'para', text: 'The error log is the tracker\u2019s ledger, and its five fields are fixed: DATE, CELL, DRILL, MISS, RESCHEDULE. Every miss is recorded, dated and rescheduled by the SM-2 law \u2014 the row for the present-perfect slip says which cell failed, which drill form caught it, what exactly went wrong, and the date the repair review will run, one day out. The log\u2019s power is that it turns \u201cI keep getting this wrong\u201d into a queue with dates on it: the vague guilt becomes a list, the list is short by construction (each row names ONE cell), and the queue drains in session order rather than by mood. A learner who keeps the log honestly never wonders what to drill \u2014 the log answers first.' },
  { kind: 'para', text: 'The ledger figure draws the log\u2019s working row, and the reason the DATE field sits first is the lesson\u2019s quiet thesis. Ebbinghaus\u2019s carried measurements \u2014 savings of fifty-eight percent at twenty minutes, forty-four at one hour, thirty-six at nine hours, thirty-four at a day, twenty-eight at two days, twenty-five at six days, twenty-one at thirty-one days, strictly falling \u2014 say that forgetting is fast early and slow late, and therefore that the reschedule dates must ride the curve rather than the calendar. A miss logged without a date is a wish; a miss logged with \u201cback to day one, review tomorrow\u201d is an appointment the forgetting curve itself recommends. That is why the reschedule field exists and why it is never left blank.' },
  { kind: 'figure', caption: 'The error-log ledger: five field columns, one worked row \u2014 the miss\u2019s own paperwork.', svg: svgErrorLogLayout },
  { kind: 'para', text: 'The diagnostic method closes the loop, and it is Murphy\u2019s gift to the self-taught: his grammar for intermediate learners holds one hundred and forty-five units, one grammar point per unit, and its study guide tells a learner WHICH units they need \u2014 take the test first, then drill only the flagged units. The principle scales far beyond one book: the tracker\u2019s amber and grey cells are the flags, the error log\u2019s queue is the study guide written in the learner\u2019s own hand, and the four drill forms are the units\u2019 exercises run on demand. The discipline the method teaches is the discipline of scarcity: session time goes where the evidence points, green squares are left alone, and the grey cells that keep the learner awake get the next twenty-five minutes.' },
  { kind: 'para', text: 'The self-test half of the method carries its own honesty rules. A test taken cold \u2014 no warm-up, no flipping through notes first \u2014 is the only kind whose flags can be trusted, because a warmed-up test measures the warm-up. And a test whose misses are immediately re-drilled the same evening proves nothing twice: the flag must be acted on across the coming sessions, with the twice-on-different-days law doing the confirming, or the diagnostic was theatre. On the input side the same honesty runs in reverse: the desk picture\u2019s other half \u2014 the reading, hearing and watching that fills the cells \u2014 is not optional background but the supplier of drill stock, the source of the sentences that become cards, and the reason the editor never runs out of honest material.' },
  { kind: 'para', text: 'A real evening on the desk, then, end to end. The learner opens the error log first and takes its top row \u2014 the oldest dated repair promise \u2014 because the log\u2019s queue outranks the evening\u2019s whims. The eye warms on spot-the-error cards from friendly ground; the hand produces on transform and rewrite cards from the flagged cells; the session closes by writing the evening\u2019s misses into the log with their reschedule dates, and by moving the evening\u2019s clean runs one shade forward on the tracker. The lamp goes off on a grid that is one shade truer than it was at dusk \u2014 which is, evening after evening, the whole method: small, dated, honest motions that the year turns into a kept grammar.' },
  { kind: 'para', text: 'And the honest division of labour, with the arithmetic in the open. A steady drill habit of twenty-five minutes on six days a week lays down one hundred and fifty drill minutes weekly; across a year that is one hundred fifty times fifty-two \u2014 seven thousand eight hundred minutes, one hundred and thirty hours. A serious total \u2014 and it does NOT clear a rung on its own, because the Cambridge guideline carried from lesson 1.1 prices a roughly two-hundred-hour rung of guided hours. The drills are the editor\u2019s one hundred and thirty; the input must carry the rest. A learner who drills two hours a day and reads nothing is polishing tools in that empty room again; a learner who reads, hears and watches at length and drills a disciplined half-hour keeps what the input builds. The input carries the rung; the drills keep it.' },
  { kind: 'para', text: 'A word on what separates a drill from a doodle, because the difference is the date. Any grammar work done casually \u2014 a worksheet skimmed, an app\u2019s streak tapped, a page of exercises half-hearted at midnight \u2014 leaves no evidence and makes no promise; a drill, in this lesson\u2019s sense, is a motion WITH a date attached: the session it ran in, the cell it served, the clean-or-missed verdict it earned, and the next date the schedule now owes it. The four forms supply the motion; the tracker and the log supply the dates. Strip the dates from any drill habit and it decays back into doodling within the month \u2014 which is why this lesson spends more words on the ledger than on the forms: the forms are easy, the keeping of dates is the craft.' },
]

const b24Terms: Block[] = [
  { kind: 'terms', items: [
    { term: 'Drill', def: 'a short, focused, repeated practice of one named form on one named cell \u2014 the editor\u2019s instrument for sharpening what input has already built, never a substitute for it.' },
    { term: 'Mastery tracker', def: 'the chapter\u2019s own grid of twelve tense cells crossed with three drill levels \u2014 thirty-six slots, each coloured only on the evidence of drills actually run.' },
    { term: 'Recognise-produce-correct', def: 'the three drill levels: matching a form to its cell, writing the form under a prompt, and repairing a broken form \u2014 the ladder every form and every exam item walks.' },
    { term: 'Spaced practice', def: 'scheduling each review at a growing interval so review lands just as memory begins to fade \u2014 the schedule that makes an evening\u2019s work survive the year.' },
    { term: 'Ease factor', def: 'the multiplier a spaced schedule applies after each clean pass \u2014 at two and a half, with round-half-up, it yields the working intervals of one, six, fifteen, thirty-eight and ninety-five days.' },
    { term: 'Error log', def: 'the tracker\u2019s ledger with five fields \u2014 date, cell, drill, miss, reschedule \u2014 turning every miss into a dated row and a promised repair.' },
    { term: 'Diagnostic method', def: 'test first, then drill only the flagged units \u2014 Murphy\u2019s one-point-per-unit design made general: session time goes where the evidence, not the mood, points.' },
    { term: 'Reschedule', def: 'the miss\u2019s honest cost: the failed item\u2019s flag pulled back to the one-day reset, the long waits re-earned by clean passes.' },
  ] },
]

const b24Quiz: Block[] = [
  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'In Krashen\u2019s division of labour, what exactly do drills DO?',
      options: ['They build acquisition directly, replacing input', 'They edit and sharpen what acquisition has already laid down', 'They measure a learner\u2019s talent for grammar', 'They replace the tense grid with memorised lists'],
      answer: 2,
      explain: 'The carried law from 1.4: acquisition builds through understood input, and conscious learning EDITS what acquisition laid down. Drills are the editor\u2019s instruments \u2014 they keep and sharpen, they do not build. The 130-hour arithmetic makes the same point: drills alone do not clear the roughly 200-hour rung; the input carries it.' },
    { q: 'How many slots does the mastery tracker hold, and why that number?',
      options: ['Twelve \u2014 one per tense cell', 'Three \u2014 one per drill level', 'Thirty-six \u2014 twelve cells crossed with three levels', 'Ninety-five \u2014 one per SM-2 day'],
      answer: 1,
      explain: 'Twelve tense cells times three drill levels (recognise, produce, correct) equals thirty-six slots. Each slot promises ONE skill on ONE cell, and it turns green only when its drill is clean twice on different days \u2014 two sessions, a night between, no misses.' },
    { q: 'A clean item sails SM-2 at ease factor 2.5. What is the FIFTH interval?',
      options: ['Fifteen days', 'Thirty-eight days', 'Ninety-five days', 'Six days'],
      answer: 3,
      explain: 'Each pass multiplies the wait by 2.5 with round-half-up: one, six, fifteen, thirty-eight, ninety-five days. The fifth flag is the long wait that says the form is genuinely kept \u2014 and a miss at ANY flag pulls the item back to the one-day reset.' },
    { q: 'What turns a tracker slot GREEN?',
      options: ['A feeling of confidence about the cell', 'One perfect session on the cell', 'A clean drill twice on different days', 'The teacher\u2019s approval at the end of term'],
      answer: 0,
      explain: 'The tracker\u2019s strictest law: green requires the drill to run clean TWICE ON DIFFERENT DAYS \u2014 one lucky evening colours nothing, because the second success after a night\u2019s forgetting proves the form was kept, not merely held. Colours are records, never moods.' },
    { q: 'What does the error log do with a miss?',
      options: ['Deletes the item from the tracker', 'Records it in five fields and reschedules it', 'Hides it until the next test', 'Moves it straight to the ninety-five-day flag'],
      answer: 3,
      explain: 'Every miss is recorded, dated and rescheduled by the SM-2 law: the row carries date, cell, drill, miss and reschedule \u2014 and the reschedule pulls the item back to the one-day reset. The log turns \u201cI keep getting this wrong\u201d into a queue with dates on it.' },
  ] },
]

const b24Ex: Block[] = [
  { kind: 'exercises', title: 'Practice', sets: [
    { level: 'L1', questions: [
      { q: 'The form read \u2014 which of the four drill forms is each item? (a) \u201cthe news were good\u201d \u2014 find and fix. (b) \u201cthe stall had opened before the crowd arrived\u201d \u2192 make it passive, tense kept. (c) \u201cby next March the shop \u2500 (stand) for ten years\u201d \u2014 pick the cell. (d) \u201ceveryone have brought umbrellas\u201d \u2014 write the corrected sentence.',
        solution: ['Split \u2014 match each item\u2019s DEMAND, not its topic: is it finding, moving, choosing, or writing?',
          'Take \u2014 (a) plants a slip for the eye: find and fix is SPOT-THE-ERROR (the fix: the news WAS good \u2014 uncountable, singular).',
          'Take \u2014 (b) moves the voice: TRANSFORM-THE-VOICE \u2192 the stall had been opened before the crowd arrived; had carries the tense.',
          'Take \u2014 (c) offers a bare context for the grid: CHOOSE-THE-CELL \u2192 future perfect (will have stood).',
          'Take \u2014 (d) demands the whole line rewritten: REWRITE-THE-LINE \u2192 everyone HAS brought umbrellas (the every- family takes singular).',
          'Check \u2014 the four answers map one-to-one onto the four panels of the gallery figure.',
          'Hence \u2014 naming the form first is half the drill: the form tells the hand what it is about to be asked.'],
        answer: 'spot-the-error \u00b7 transform-the-voice \u00b7 choose-the-cell \u00b7 rewrite-the-line' },
    ] },
    { level: 'L2', questions: [
      { q: 'Run all four forms on the chapter\u2019s own ground. (i) spot: \u201cthe parcel were delivered by the rider\u201d. (ii) transform: \u201cthe seller opens the stall at dawn\u201d \u2192 passive. (iii) choose: \u201cwhile I \u2500 (walk) to the stall, the rain started\u201d. (iv) rewrite: \u201cone of the baskets were heavy\u201d.',
        solution: ['Split \u2014 one form at a time, in the session\u2019s gentle-to-strict order.',
          'Take \u2014 (i) the planted slip is the be-form: the parcel WAS delivered by the rider (was/were answers the singular parcel).',
          'Take \u2014 (ii) the swap bench: the stall IS OPENED at dawn by the seller \u2014 the simple-present be-string is is + pp, tense kept.',
          'Take \u2014 (iii) the while-frame wants a background in motion: past continuous \u2192 was walking (the interruption cell).',
          'Take \u2014 (iv) the head-hunt: the subject is ONE, not baskets \u2192 one of the baskets WAS heavy.',
          'Check \u2014 each output can be written on a card; four cards is the session\u2019s yield.',
          'Hence \u2014 the scoring sheet figure shows all four forms\u2019 results in one panel, ready for the tracker.'],
        answer: 'was delivered \u00b7 the stall is opened by the seller \u00b7 was walking \u00b7 one of the baskets was heavy',
        figures: [{ caption: 'The four-form scoring sheet: each form\u2019s item, the planted trap, and the clean output \u2014 one session\u2019s yield on a card.', svg: (() => {
          const rows = [
            ['SPOT', 'the parcel were delivered by the rider', 'the parcel WAS delivered'],
            ['TRANSFORM', 'the seller opens the stall at dawn', 'the stall is opened by the seller'],
            ['CHOOSE', 'while I \u2500 (walk) to the stall', 'was walking (past continuous)'],
            ['REWRITE', 'one of the baskets were heavy', 'one of the baskets WAS heavy'],
          ]
          return eng2DSvg(720, 300, 'The four-form scoring sheet with four rows naming the form, the item and the clean output', [
            eng2DBox(10, 10, 700, 280, 'none', c21d.teal, 12),
            eng2DT(360, 40, 'THE FOUR-FORM SCORING SHEET \u2014 ONE SESSION, FOUR CARDS', 13, c21d.tealInk, 'middle', '700'),
            eng2DBox(30, 58, 640, 30, c21d.paper, c21d.sep, 6),
            eng2DT(110, 78, 'FORM', 11, c21d.ink, 'middle', '700'), eng2DT(370, 78, 'THE ITEM AS ASKED', 11, c21d.ink, 'middle', '700'), eng2DT(600, 78, 'CLEAN OUTPUT', 11, c21d.ink, 'middle', '700'),
            ...rows.map((r, i) => {
              const y = 100 + i * 44
              return [
                eng2DBox(30, y, 640, 38, i % 2 ? c21d.panel : c21d.paper, c21d.sep, 6),
                eng2DT(110, y + 24, r[0], 11, c21d.orange, 'middle', '700'),
                eng2DT(370, y + 16, r[1], 10.5, c21d.ink),
                eng2DT(370, y + 30, '\u2500', 9, c21d.sep),
                eng2DT(600, y + 24, r[2], 10.5, c21d.green, 'middle', '700'),
              ].join('')
            }),
            eng2DT(360, 276, 'four forms, four cells touched, one honest session', 10.5, c21d.tealInk, 'middle'),
          ])
        })() }] },
    ] },
    { level: 'L3', questions: [
      { q: 'Colour a week\u2019s tracker. The session list: Mon \u2014 present simple clean at produce; Tue \u2014 past simple clean at correct (second day, first was Friday last week); Wed \u2014 present perfect MISSED at recognise (a logged miss); Thu \u2014 future simple clean at recognise; Sat \u2014 present simple clean at produce again? State each slot\u2019s colour at week\u2019s end.',
        solution: ['Split \u2014 apply the two laws: green needs clean TWICE ON DIFFERENT DAYS; a miss never colours, it logs.',
          'Take \u2014 present simple produce: clean Monday AND clean Saturday, two different days \u2192 the twice-on-different-days law is met \u2192 GREEN.',
          'Take \u2014 past simple correct: Friday\u2019s clean + Tuesday\u2019s clean, different days \u2192 GREEN (the row\u2019s third green square).',
          'Take \u2014 present perfect recognise: the Wednesday miss colours NOTHING; the slot stays amber (in play) and the error log grows a dated row with the day-one reschedule.',
          'Take \u2014 future simple recognise: one clean pass \u2192 amber (in play, awaiting its second day).',
          'Check \u2014 no slot jumps two shades; no slot greens on a single evening; the miss leaves the tracker untouched and the ledger heavier.',
          'Hence \u2014 the coloured tracker figure shows the week\u2019s honest end-state.'],
        answer: 'present simple produce green \u00b7 past simple correct green \u00b7 present perfect recognise amber (miss logged) \u00b7 future simple recognise amber',
        figures: [{ caption: 'The tracker\u2019s week end-state: two greens earned twice, two ambers in play, one miss logged but uncoloured.', svg: (() => {
          const rows = [
            ['present simple \u00b7 produce', c21d.green, 'clean Mon + Sat = green'],
            ['past simple \u00b7 correct', c21d.green, 'clean Fri + Tue = green'],
            ['present perfect \u00b7 recognise', c21d.amber, 'missed Wed \u2014 logged, day 1 reset'],
            ['future simple \u00b7 recognise', c21d.amber, 'clean Thu \u2014 awaiting day two'],
          ]
          return eng2DSvg(700, 280, 'The tracker after one week: four slots with their earned colours and the reasons printed beside them', [
            eng2DBox(10, 10, 680, 260, 'none', c21d.teal, 12),
            eng2DT(350, 40, 'THE WEEK\u2019S COLOURS \u2014 EVIDENCE, NOT MOOD', 13, c21d.tealInk, 'middle', '700'),
            ...rows.map((r, i) => {
              const y = 66 + i * 46
              return [
                eng2DBox(30, y, 640, 38, c21d.paper, c21d.sep, 6),
                eng2DBox(44, y + 9, 22, 20, r[1], c21d.sep, 4),
                eng2DT(190, y + 24, r[0], 11, c21d.ink, 'start', '700'),
                eng2DT(640, y + 24, r[2], 10.5, c21d.tealInk, 'end'),
              ].join('')
            }),
            eng2DT(350, 248, 'green = twice on different days \u00b7 amber = in play \u00b7 a miss logs, never colours', 10.5, c21d.ink, 'middle'),
          ])
        })() }] },
    ] },
    { level: 'L4', questions: [
      { q: 'The miss arithmetic. An item sailing SM-2 at ease factor 2.5 passed day 1 and day 6, but MISSED the day-15 review. Write the log\u2019s row, and name the next five review days it must re-earn from the miss.',
        solution: ['Split \u2014 the miss\u2019s law is absolute: the flag pulls back to the ONE-DAY reset, whatever distance it had sailed.',
          'Take \u2014 the row: date = the miss day; cell = the item\u2019s cell; drill = the form that failed; miss = the day-15 review missed; reschedule = day 1 from the miss.',
          'Take \u2014 from the reset the sail restarts whole: the item must re-climb the carried ladder in order \u2014 the same five flags from 1.4, day 1, day 6, day 15, day 38, day 95 \u2014 each re-earned by a clean pass.',
          'Take \u2014 so from the miss: day 1, day 6, day 15, day 38, day 95 \u2014 the SAME five flags, re-earned from the reset day.',
          'Check \u2014 nothing the item passed is credited: the sail is honest, the long waits are earned again, the log\u2019s date makes it a promise.',
          'Hence \u2014 the drawn log row below is what the miss costs: one row, five re-earned flags.'],
        answer: 'reschedule to day 1 from the miss \u00b7 next five flags: day 1, day 6, day 15, day 38, day 95 (re-earned)',
        figures: [{ caption: 'The miss\u2019s drawn row: the five fields filled for a day-15 miss, and the five flags it must re-earn from the reset.', svg: (() => {
          return eng2DSvg(720, 250, 'The error log row for a day-fifteen miss with the five re-earned flags listed', [
            eng2DBox(10, 10, 700, 230, 'none', c21d.teal, 12),
            eng2DT(360, 40, 'THE MISS\u2019S ROW \u2014 LOGGED AND RESCHEDULED', 13, c21d.tealInk, 'middle', '700'),
            eng2DBox(30, 58, 640, 34, c21d.paper, c21d.sep, 6),
            eng2DT(100, 80, 'DATE', 11, c21d.ink, 'middle', '700'), eng2DT(225, 80, 'CELL', 11, c21d.ink, 'middle', '700'), eng2DT(350, 80, 'DRILL', 11, c21d.ink, 'middle', '700'), eng2DT(475, 80, 'MISS', 11, c21d.ink, 'middle', '700'), eng2DT(600, 80, 'RESCHEDULE', 11, c21d.ink, 'middle', '700'),
            eng2DBox(30, 92, 640, 40, c21d.panel, c21d.sep, 6),
            eng2DT(100, 116, 'the miss day', 10.5, c21d.ink), eng2DT(225, 116, 'present perfect', 10.5, c21d.ink), eng2DT(350, 116, 'choose-the-cell', 10.5, c21d.ink), eng2DT(475, 116, 'day-15 flag', 10.5, c21d.red), eng2DT(600, 116, 'day 1', 10.5, c21d.orange, 'middle', '700'),
            eng2DT(360, 162, 'the five flags to re-earn from the reset:', 11, c21d.ink),
            eng2DT(360, 192, 'day 1  \u2192  day 6  \u2192  day 15  \u2192  day 38  \u2192  day 95', 12, c21d.green, 'middle', '700'),
            eng2DT(360, 220, 'the sail restarts honestly \u2014 nothing the item passed is credited', 10.5, c21d.tealInk, 'middle'),
          ])
        })() }] },
    ] },
    { level: 'L5', questions: [
      { q: 'The diagnostic plan. A reader\u2019s self-test flags four weak cells: present perfect (grey all across), past continuous (grey at produce and correct), future simple (amber at correct), used to / would (grey all across). Write the two-week drill plan \u2014 twenty-five minutes, six days a week \u2014 naming the drill form you would run per cell and the level each form trains.',
        solution: ['Split \u2014 scarcity first: the flagged cells take the sessions; green ground takes none.',
          'Take \u2014 present perfect (grey): begin at recognise \u2014 choose-the-cell on since/for/already/just contexts \u2014 then produce via rewrite-the-line.',
          'Take \u2014 used to / would (grey): recognise with choose-the-cell on childhood-habit contexts; produce with rewrite-the-line (used to for states, would for repeated actions).',
          'Take \u2014 past continuous (grey at produce): transform-the-voice is the wrong form here (voice is 2.3\u2019s ground) \u2014 use rewrite-the-line on while-frames to train produce, then spot-the-error for correct.',
          'Take \u2014 future simple (amber at correct): it is already produced \u2014 only spot-the-error is needed to push correct to green.',
          'Check \u2014 the plan touches all four forms and all three levels, and each session closes with its log rows.',
          'Hence \u2014 twelve sessions at twenty-five minutes: the flagged cells move first, exactly as the diagnostic method demands.'],
        answer: 'two weeks \u00d7 six days \u00d7 25 min on the four flagged cells \u2014 choose-the-cell and rewrite-the-line for the grey pair, rewrite + spot for past continuous, spot-the-error alone for future simple correct' },
    ] },
    { level: 'L6', questions: [
      { q: 'The essay: \u201cThe editor and the builder.\u201d Defend the division of labour between drills and input \u2014 using Krashen\u2019s distinction, the 130-hour arithmetic and the Cambridge guideline\u2019s roughly 200-hour rung \u2014 and then close the chapter\u2019s arc: what the census, the grid, the guard-rail and this drills\u2019 craft together make a learner able to do.',
        solution: ['Thesis \u2014 the input builds, the drills edit: acquisition grows through understood input, and conscious practice keeps what was built; neither carries the other\u2019s job.',
          'Ground one \u2014 the builder: comprehensible input at volume is what fills the twelve cells in the first place; no tracker can colour a cell the learner has never met in the wild.',
          'Ground two \u2014 the arithmetic: drills at twenty-five minutes on six days give one hundred and fifty minutes a week, seven thousand eight hundred minutes \u2014 one hundred and thirty hours \u2014 a year; the rung costs roughly two hundred guided hours, so drills alone cannot pay it.',
          'Ground three \u2014 the editor: what drills buy is RETENTION and ACCURACY \u2014 the SM-2 sail keeps the built forms, the error log repairs them, the tracker proves the repair twice.',
          'Synthesis \u2014 the two hundred hours are input-led with the editor\u2019s one hundred and thirty riding inside them, not beside them.',
          'The chapter\u2019s close \u2014 2.1\u2019s census names the parts; 2.2\u2019s grid orders the tenses; 2.3\u2019s guard-rail keeps the verb honest; 2.4\u2019s craft keeps all of it, on dates, with evidence. Together: a learner who can read the grid in any sentence, rebuild any swap, catch the five traps in the wild, and \u2014 because the drills ran \u2014 still catch them next year.',
          'Hence \u2014 the editor serves the builder; the builder carries the rung; the learner who runs both owns the grammar for good.'],
        answer: 'the input carries the rung; the drills keep it \u2014 130 editor-hours inside the 200-hour rung, with the tracker, the log and the schedule turning one chapter\u2019s grammar into a kept skill' },
    ] },
  ] },
]

const b24Close: Block[] = [
  { kind: 'para', text: 'The chapter closes where it began, with the four lessons now a single machine. Lesson 2.1 took the census and gave the grammar its vocabulary \u2014 nine word classes, five noun kinds, the pronoun\u2019s thirty-five cells. Lesson 2.2 built the tense engine \u2014 the twelve-cell grid, the four aspect claims, the auxiliary arithmetic, the irregular dozen. Lesson 2.3 fitted the voice and the guard-rail \u2014 the swap bench and its eight be-strings, the five agreement traps named and repaired. And this lesson taught the craft that keeps the machine running: four drill forms on the chapter\u2019s own ground, thirty-six tracker slots that colour only on evidence, an SM-2 schedule whose five flags are honest, and an error log that turns every miss into a dated promise. The editor\u2019s desk is set.' },
  { kind: 'para', text: 'One last honest word before the bridge: the desk\u2019s promise is year-scale, not week-scale. The tracker\u2019s grid fills a shade at a time; the SM-2 flags earn their long waits one clean pass at a time; the error log\u2019s queue drains and refills as the input keeps feeding new ground. Nothing in this lesson turns a tense grid into a kept grammar in a fortnight \u2014 and nothing needs to. The craft this chapter hands over is exactly the craft that makes a year of evenings compound: the census names what to keep, the grid orders it, the guard-rail polices it, and the drills\u2019 craft \u2014 forms, tracker, schedule, log \u2014 keeps it, on dates, with evidence, without moods.' },
  { kind: 'para', text: 'Chapter 3, \u201cThe Grammar Core II\u201d, builds the next floor on the same frame: the modals\u2019 register \u2014 what can, must and should really commit a sentence to; the conditional ladder \u2014 from the open if to the counterfactual\u2019s had-known; the reported speech shift \u2014 how the tense grid steps back a room when someone else\u2019s words are carried; and the article-preposition craft \u2014 the small words that mark the fluent hand. Bring the desk\u2019s habits with you: the cards, the tracker, the log. The grid you built in this chapter is about to grow more rooms, and the editor who keeps them will be you.' },
]

export const lessonEng204: Lesson = {
  id: 'eng-first-drills-craft',
  number: '2.4',
  title: 'The First Drills\u2019 Craft',
  concepts: ['drills', 'spot-the-error', 'transformation drills', 'the mastery tracker', 'spaced practice', 'SM-2', 'error log', 'the diagnostic method'],
  objectives: [
    'Run the four drill forms \u2014 spot-the-error, transform-the-voice, choose-the-cell, rewrite-the-line \u2014 on the chapter\u2019s own ground',
    'Build and score the twelve-cell by three-level mastery tracker and read its colours honestly',
    'Schedule reviews by the SM-2 intervals of one, six, fifteen, thirty-eight and ninety-five days at ease factor 2.5',
    'Keep the error log\u2019s five fields so every miss becomes a dated reschedule',
    'Use Murphy\u2019s diagnostic method to drill only the cells the evidence flags',
    'State the honest division of labour: drills edit, input builds',
  ],
  sources: ['krashen-principles-practice', 'sm2-wozniak', 'ebbinghaus-murre-dros-2015', 'murphy-egu-5e', 'cambridge-glh'],
  blocks: [...b24Open, ...b24Forms, ...b24Tracker, ...b24Log, ...b24Terms, ...b24Quiz, ...b24Ex, ...b24Close],
}
