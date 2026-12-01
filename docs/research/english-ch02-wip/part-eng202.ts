import type { Block, Lesson } from '../../../src/data/library/types'

const c21b = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f21b = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const eng2BT = (x: number, y: number, s: string, size = 13, color = c21b.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f21b}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const eng2BBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const eng2BLine = (x1: number, y1: number, x2: number, y2: number, color = c21b.ink, w = 1.5): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"/>`
const eng2BDot = (cx: number, cy: number, r: number, fill: string): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`
const eng2BSvg = (w: number, h: number, label: string, parts: string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${parts.join('')}</svg>`

/* F1 — the 3x4 grid with the twelve pinned family-day sentences */
const svgGrid12 = eng2BSvg(960, 560, 'The twelve-cell tense grid, three times by four aspects, each cell carrying its example sentence around Meera the cook', [
  eng2BBox(10, 10, 940, 540, 'none', c21b.teal, 12),
  eng2BT(480, 44, 'THE TWELVE TENSES, BUILT \u2014 3 TIMES \u00d7 4 ASPECTS', 16, c21b.tealInk, 'middle', '700'),
  eng2BT(480, 66, 'one family\u2019s day, one sentence per cell \u2014 read a row, the story repeats in twelve costumes', 11.5, c21b.ink),
  /* column heads */
  eng2BBox(150, 80, 200, 34, c21b.panel, c21b.amber, 8), eng2BT(250, 102, 'SIMPLE', 13, c21b.amber, 'middle', '700'),
  eng2BBox(360, 80, 200, 34, c21b.paper, c21b.green, 8), eng2BT(460, 102, 'CONTINUOUS', 13, c21b.tealInk, 'middle', '700'),
  eng2BBox(570, 80, 200, 34, c21b.panel2, c21b.orange, 8), eng2BT(670, 102, 'PERFECT', 13, c21b.orange, 'middle', '700'),
  eng2BBox(780, 80, 160, 34, c21b.panel, c21b.teal, 8), eng2BT(860, 102, 'PERFECT CONT.', 12, c21b.tealInk, 'middle', '700'),
  /* PAST row */
  eng2BBox(20, 124, 120, 104, c21b.paper, c21b.green, 8), eng2BT(80, 168, 'PAST', 15, c21b.ink, 'middle', '700'), eng2BT(80, 190, 'the story', 10.5, c21b.tealInk), eng2BT(80, 206, 'already told', 10.5, c21b.tealInk),
  eng2BBox(150, 124, 200, 104, c21b.paper, c21b.sep, 6), eng2BT(250, 148, 'Meera cooked', 11, c21b.ink), eng2BT(250, 164, 'dinner.', 11, c21b.ink), eng2BT(250, 196, 'the bare fact,', 10, c21b.tealInk), eng2BT(250, 211, 'outside the action', 10, c21b.tealInk),
  eng2BBox(360, 124, 200, 104, c21b.paper, c21b.sep, 6), eng2BT(460, 148, 'Meera was', 11), eng2BT(460, 164, 'chopping onions', 11), eng2BT(460, 180, 'at six.', 11), eng2BT(460, 211, 'inside the action', 10, c21b.tealInk),
  eng2BBox(570, 124, 200, 104, c21b.panel, c21b.sep, 6), eng2BT(670, 148, 'Meera had set', 11), eng2BT(670, 164, 'the table before', 11), eng2BT(670, 180, 'the guests arrived.', 11), eng2BT(670, 211, 'two past moments', 10, c21b.orange),
  eng2BBox(780, 124, 160, 104, c21b.panel, c21b.sep, 6), eng2BT(860, 148, 'Meera had been', 11), eng2BT(860, 164, 'cooking for an', 11), eng2BT(860, 180, 'hour when they', 11), eng2BT(860, 196, 'rang the bell.', 11),
  /* PRESENT row */
  eng2BBox(20, 238, 120, 104, c21b.paper, c21b.green, 8), eng2BT(80, 282, 'PRESENT', 15, c21b.ink, 'middle', '700'), eng2BT(80, 304, 'the story', 10.5, c21b.tealInk), eng2BT(80, 320, 'being told', 10.5, c21b.tealInk),
  eng2BBox(150, 238, 200, 104, c21b.paper, c21b.sep, 6), eng2BT(250, 262, 'Meera cooks', 11), eng2BT(250, 278, 'on Fridays.', 11), eng2BT(250, 310, 'the habit, the', 10, c21b.tealInk), eng2BT(250, 325, 'general fact', 10, c21b.tealInk),
  eng2BBox(360, 238, 200, 104, c21b.paper, c21b.sep, 6), eng2BT(460, 262, 'Meera is', 11), eng2BT(460, 278, 'cooking now.', 11), eng2BT(460, 310, 'the camera is', 10, c21b.tealInk), eng2BT(460, 325, 'inside it', 10, c21b.tealInk),
  eng2BBox(570, 238, 200, 104, c21b.panel, c21b.sep, 6), eng2BT(670, 262, 'Meera has', 11), eng2BT(670, 278, 'cooked lunch', 11), eng2BT(670, 294, 'already.', 11), eng2BT(670, 325, 'done, read from now', 10, c21b.orange),
  eng2BBox(780, 238, 160, 104, c21b.panel, c21b.sep, 6), eng2BT(860, 262, 'Meera has been', 11), eng2BT(860, 278, 'cooking since', 11), eng2BT(860, 294, 'noon.', 11), eng2BT(860, 325, 'and still ticking', 10, c21b.orange),
  /* FUTURE row */
  eng2BBox(20, 352, 120, 104, c21b.paper, c21b.green, 8), eng2BT(80, 396, 'FUTURE', 15, c21b.ink, 'middle', '700'), eng2BT(80, 418, 'the story', 10.5, c21b.tealInk), eng2BT(80, 434, 'not yet told', 10.5, c21b.tealInk),
  eng2BBox(150, 352, 200, 104, c21b.paper, c21b.sep, 6), eng2BT(250, 376, 'Meera will', 11), eng2BT(250, 392, 'cook tomorrow.', 11), eng2BT(250, 424, 'will + bare form', 10, c21b.tealInk),
  eng2BBox(360, 352, 200, 104, c21b.paper, c21b.sep, 6), eng2BT(460, 376, 'Meera will be', 11), eng2BT(460, 392, 'cooking when', 11), eng2BT(460, 408, 'we land.', 11), eng2BT(460, 424, 'camera booked ahead', 10, c21b.tealInk),
  eng2BBox(570, 352, 200, 104, c21b.panel, c21b.sep, 6), eng2BT(670, 376, 'Meera will have', 11), eng2BT(670, 392, 'cooked by the', 11), eng2BT(670, 408, 'time we land.', 11), eng2BT(670, 424, 'done, read from then', 10, c21b.orange),
  eng2BBox(780, 352, 160, 104, c21b.panel, c21b.sep, 6), eng2BT(860, 376, 'Meera will have', 11), eng2BT(860, 392, 'been cooking for', 11), eng2BT(860, 408, 'an hour by eight.', 11), eng2BT(860, 424, 'the clock runs on', 10, c21b.orange),
  eng2BT(480, 490, 'the perfect column (tinted) is the two-time column: a before-point read from a now-point', 11.5, c21b.orange),
  eng2BT(480, 512, 'every aspect claim repeats in every row \u2014 that repetition IS the build', 11.5, c21b.tealInk),
])

/* F2 — the two-time-trick timeline */
const svgTwoTime = eng2BSvg(660, 340, 'The four aspect claims on one timeline: a single moment, a stretch, two connected moments, and the running clock', [
  eng2BBox(10, 10, 640, 320, 'none', c21b.teal, 12),
  eng2BT(330, 42, 'WHAT EACH ASPECT CLAIMS', 14, c21b.tealInk, 'middle', '700'),
  eng2BT(330, 62, 'one action, four cameras', 11.5, c21b.ink),
  /* axis */
  eng2BLine(60, 288, 600, 288, c21b.ink, 2), eng2BDot(600, 288, 4, c21b.ink), eng2BT(600, 306, 'NOW', 11, c21b.ink, 'middle', '700'),
  /* simple: one dot */
  eng2BDot(170, 288, 7, c21b.green), eng2BT(170, 268, 'SIMPLE', 11, c21b.ink, 'middle', '700'), eng2BT(170, 130, 'one moment,', 10.5, c21b.tealInk), eng2BT(170, 146, 'the fact', 10.5, c21b.tealInk), eng2BLine(170, 154, 170, 276, c21b.sep, 1.5),
  /* continuous: a bar */
  eng2BBox(250, 280, 90, 16, c21b.faint, c21b.green, 6), eng2BT(295, 268, 'CONTINUOUS', 11, c21b.ink, 'middle', '700'), eng2BT(295, 130, 'the middle', 10.5, c21b.tealInk), eng2BT(295, 146, 'of it', 10.5, c21b.tealInk), eng2BLine(295, 154, 295, 276, c21b.sep, 1.5),
  /* perfect: two dots + link */
  eng2BDot(450, 288, 7, c21b.orange), eng2BDot(560, 288, 7, c21b.orange), eng2BLine(450, 288, 560, 288, c21b.orange, 3),
  eng2BT(505, 268, 'PERFECT', 11, c21b.ink, 'middle', '700'), eng2BT(505, 130, 'the two-time', 10.5, c21b.orange), eng2BT(505, 146, 'trick: before', 10.5, c21b.orange), eng2BT(505, 162, 'read from now', 10.5, c21b.orange),
  eng2BT(450, 318, 'BEFORE-POINT', 9.5, c21b.orange), eng2BT(560, 318, 'NOW-POINT', 9.5, c21b.orange),
  /* perfect continuous: two dots + clock */
  eng2BBox(455, 200, 100, 26, c21b.panel, c21b.orange, 6), eng2BT(505, 218, 'clock still ticking', 10, c21b.orange),
  eng2BT(44, 92, 'outside the action (simple)', 10.5, c21b.tealInk, 'start'),
  eng2BT(320, 92, 'inside the action (continuous)', 10.5, c21b.tealInk),
  eng2BT(618, 112, 'two moments at once (perfect)', 10.5, c21b.orange, 'end'),
])

/* F3 — the auxiliary choice tree */
const svgAuxTree = eng2BSvg(660, 380, 'The auxiliary choice tree from time to aspect to the exact auxiliary string and the main verb costume', [
  eng2BBox(10, 10, 640, 360, 'none', c21b.teal, 12),
  eng2BT(330, 42, 'THE AUXILIARY CHOICE TREE', 14, c21b.tealInk, 'middle', '700'),
  eng2BT(330, 62, 'which cell am I building? walk down', 11.5, c21b.ink),
  eng2BBox(255, 80, 150, 34, c21b.paper, c21b.green, 8), eng2BT(330, 102, 'WHEN?', 13, c21b.ink, 'middle', '700'),
  eng2BBox(40, 140, 180, 32, c21b.paper, c21b.sep, 6), eng2BT(130, 161, 'past', 12, c21b.ink, 'middle', '700'),
  eng2BBox(240, 140, 180, 32, c21b.paper, c21b.sep, 6), eng2BT(330, 161, 'present', 12, c21b.ink, 'middle', '700'),
  eng2BBox(440, 140, 180, 32, c21b.paper, c21b.sep, 6), eng2BT(530, 161, 'future', 12, c21b.ink, 'middle', '700'),
  eng2BLine(330, 114, 130, 140, c21b.mid, 1.5), eng2BLine(330, 114, 330, 140, c21b.mid, 1.5), eng2BLine(330, 114, 530, 140, c21b.mid, 1.5),
  eng2BBox(20, 196, 210, 150, c21b.panel, c21b.sep, 8),
  eng2BT(125, 220, 'simple: did / does / do', 11.5, c21b.ink), eng2BT(125, 242, 'continuous: was-were /', 11.5, c21b.ink), eng2BT(125, 260, 'am-is-are + -ing', 11.5, c21b.ink), eng2BT(125, 282, 'perfect: had /', 11.5, c21b.ink), eng2BT(125, 300, 'have-has + participle', 11.5, c21b.ink), eng2BT(125, 322, 'perf.cont: had been /', 11.5, c21b.ink), eng2BT(125, 340, 'have been + -ing', 11.5, c21b.ink),
  eng2BBox(230, 196, 200, 150, c21b.paper, c21b.sep, 8),
  eng2BT(330, 220, 'simple: do / does', 11.5, c21b.ink), eng2BT(330, 242, 'continuous: am-is-are', 11.5, c21b.ink), eng2BT(330, 264, 'perfect: have-has', 11.5, c21b.ink), eng2BT(330, 286, 'perf.cont: have/has', 11.5, c21b.ink), eng2BT(330, 304, 'been + -ing', 11.5, c21b.ink), eng2BT(330, 336, 'main verb costume:', 10.5, c21b.tealInk),
  eng2BBox(450, 196, 190, 150, c21b.panel2, c21b.sep, 8),
  eng2BT(545, 220, 'ALL FOUR ASPECTS', 11.5, c21b.ink), eng2BT(545, 242, 'ride ONE helper:', 11.5, c21b.ink), eng2BT(545, 268, 'WILL +', 12.5, c21b.orange, 'middle', '700'), eng2BT(545, 292, 'bare / be / have been /', 11, c21b.ink), eng2BT(545, 310, 'have been + -ing', 11, c21b.ink), eng2BT(545, 336, 'no -s, no to after will', 10.5, c21b.tealInk),
  eng2BT(330, 108 + 254, 'the costume list: bare form \u00b7 -ing \u00b7 past participle \u2014 nothing else', 11, c21b.tealInk),
])

const svgIrregularRows = (() => {
  const rows = [
    ['go', 'went', 'gone'], ['write', 'wrote', 'written'], ['see', 'saw', 'seen'],
    ['take', 'took', 'taken'], ['give', 'gave', 'given'], ['eat', 'ate', 'eaten'],
    ['drink', 'drank', 'drunk'], ['sing', 'sang', 'sung'], ['drive', 'drove', 'driven'],
    ['break', 'broke', 'broken'], ['choose', 'chose', 'chosen'], ['speak', 'spoke', 'spoken'],
  ]
  const parts: string[] = [eng2BBox(10, 10, 660, 400, 'none', c21b.teal, 12),
    eng2BT(340, 42, 'THE IRREGULAR CENSUS \u2014 12 VERBS: BASE \u2192 PAST \u2192 PARTICIPLE', 13, c21b.tealInk, 'middle', '700'),
    eng2BT(340, 62, '9 end in -n \u00b7 gone ends in -ne \u00b7 drunk and sung carry the n inside', 11.5, c21b.amber),
    eng2BT(140, 88, 'BASE', 11.5, c21b.amber, 'middle', '700'), eng2BT(330, 88, 'PAST', 11.5, c21b.amber, 'middle', '700'), eng2BT(520, 88, 'PARTICIPLE', 11.5, c21b.amber, 'middle', '700')]
  rows.forEach((r, i) => {
    const y = 104 + i * 24
    parts.push(eng2BT(140, y + 4, r[0], 11.5, c21b.ink), eng2BT(230, y + 4, '\u2192', 11, c21b.mid), eng2BT(330, y + 4, r[1], 11.5, c21b.ink), eng2BT(420, y + 4, '\u2192', 11, c21b.mid), eng2BT(520, y + 4, r[2], 11.5, i < 6 ? c21b.ink : c21b.orange, 'middle', i < 6 ? '400' : '700'))
  })
  parts.push(eng2BT(340, 400, 'the whole set: one point per verb, learned like vocabulary \u2014 the Murphy way', 11, c21b.tealInk))
  return eng2BSvg(680, 420, 'The twelve-verb irregular census with base, past and participle columns and the -n ending census flagged', parts)
})()

const b22Open: Block[] = [
  { kind: 'heading', text: 'The engine room\u2019s biggest machine' },
  { kind: 'para', text: 'Lesson 2.1 counted the census; this lesson drives its busiest class. The verb is the sentence\u2019s engine \u2014 everything else in the 2.1 wheel hangs off it \u2014 and English asks its verbs to answer two questions at once: WHEN did this happen (the time: past, present or future), and WHAT KIND OF VIEW does the speaker want of it (the aspect: the bare fact, the middle of it, the finished-ness read from a second moment, or that finished-ness with the clock still running). Three times crossed with four aspects is the whole engine: three times four is twelve cells, and every English sentence you will ever speak lives in exactly one of them.' },
  { kind: 'para', text: 'The lesson\u2019s method is the method 1.4 promised and 2.1 practised: BUILD, do not memorize. Twelve tenses learned as twelve separate chants is a wall; three times learned once and four aspects learned once is a machine a learner can operate and even repair. The multiplication is the teaching: because the grid is built from two small axes, every new cell is a combination of things you already own, never a fresh item to memorise. This is why the intermediate register \u2014 Murphy\u2019s 145-unit ground \u2014 spends its earliest units exactly here: the tense engine is the intermediate learner\u2019s core terrain, and the engine is learned once, not twelve times.' },
  { kind: 'para', text: 'To build the grid honestly, the lesson follows one family for a day \u2014 Meera, who cooks. Twelve sentences, one per cell, all hers, and the story repeats in twelve costumes: what Meera did, what she was doing, what she had done, what she will have been doing. By the end of the grid the reader owns two things at once: the twelve forms and \u2014 more valuable \u2014 the four view-claims underneath them, because the claims are what transfer to every new verb the learner ever conjugates. The kitchen picture below sets the scene: one person mid-stir at the stove, another mid-sentence at the table \u2014 actions caught halfway, which is precisely what the continuous aspect claims.' },
  { kind: 'image', caption: 'The continuous\u2019s camera: one person mid-stir at the stove, another mid-sentence at the table \u2014 the picture of actions caught halfway.', src: '/figures/english/eng-2-2-kitchen-actions.webp', alt: 'A watercolor kitchen: one person stirring a pot, another writing at the table, steam and afternoon light' },
  { kind: 'para', text: 'A word about the fear before the build begins, because the fear is real and has a history. Generations of learners have met English tenses as a wall of twelve tables, each with its exceptions sheet, and the wall taught them to flinch. This lesson\u2019s promise is narrower and stronger: you will never be asked to hold twelve tables. You will be asked to hold three times, four views and fourteen small helpers \u2014 and to compose. The sections that follow take the views one at a time (the aspects are the actual thinking work), then the helpers, then the grid, then the participle supply chain, and the closing section returns to the perfect \u2014 the engine\u2019s one genuinely subtle corner \u2014 with the two dots that make it manageable. Everything else is assembly.' },
]

const b22Aspect: Block[] = [
  { kind: 'heading', text: 'The four aspects, one at a time' },
  { kind: 'para', text: 'The SIMPLE aspect makes the smallest claim: the fact. Meera cooked dinner. Nothing is said about the middle of the cooking or the moment it finished \u2014 the sentence stands outside the action and states that it happened. This is the aspect of stories, headlines and habits, and its present-tense form does double duty as English\u2019s general-truth machine: Meera cooks on Fridays states a routine, not a moment. The simple is where every learner begins because it is where the language itself begins \u2014 the plainest camera in the house.' },
  { kind: 'para', text: 'The simple\u2019s small print is that it is also the aspect most dependent on helpers when the sentence turns negative or interrogative \u2014 the territory of the do-forms that the auxiliary section counts. Meera cooked becomes Meera did not cook and Did Meera cook?, and the main verb surrenders its past tense to did. No other aspect needs this surrender, because the others already own an auxiliary to carry the question or the negation: is cooking becomes is not cooking, has cooked becomes has not cooked, each helper doing its second job. The simple\u2019s do-support is thus not an extra rule to memorise but a window into the engine\u2019s design: English wants exactly one helper per clause, and the simple is the one aspect that owns none \u2014 so do is borrowed, and the verb goes bare.' },
  { kind: 'para', text: 'Do also moonlights as an emphatic, and the moonlight job explains its personality. Meera does cook on Fridays \u2014 with stress on does \u2014 insists on the fact someone doubted; Meera did call back pushes against an accusation. This emphatic do is the same borrowed helper doing a third shift: when English needs to ASSERT in the simple aspects, it borrows do and sets the stress on it. The learner\u2019s takeaway is not a new rule but a unified picture: every question, negation and emphasis in the simple aspects runs through the same three do-forms, because the design of the engine is one-helper-per-clause and the simple has none of its own.' },
  { kind: 'para', text: 'The CONTINUOUS aspect moves the camera INSIDE the action: the middle of it. Meera was chopping onions at six puts six o\u2019clock inside the chopping and asks the listener to see the onions mid-fall; Meera is cooking now points the camera at the pot this instant. Its form always pairs a form of BE with the -ing costume: was chopping, is cooking, will be cooking. The aspect\u2019s teaching name is the middle-of-it view, and its honest strength is atmosphere \u2014 no other aspect puts the reader inside a moment the way the continuous does.' },
  { kind: 'para', text: 'The continuous has one honest boundary worth meeting early: a small family of verbs refuses the inside-camera because their meaning is a STATE, not an action in progress. Know, love, believe, own, belong, understand \u2014 these describe conditions that simply hold, and English says I know the answer rather than I am knowing it. The refusal is not random pedantry; the camera-inside claim needs an ongoing event to sit inside, and knowing has no middle to stand in. Learners who own the state-verb family stop making the most conspicuous continuous error of the intermediate years \u2014 I am agreeing with you \u2014 and the family is small enough to learn in one sitting. The usage pole keeps its full register; the working set is these six.' },
  { kind: 'para', text: 'The continuous also carries a future job the grid makes visible: will be cooking and is cooking tomorrow both point a camera at a booked moment, and the choice between them is a register choice rather than a grammar one. The present continuous with a future time (we are landing at six) is the natural sound of arrangements \u2014 plans already agreed \u2014 while will be cooking reads as the neutral future-in-progress, the schedule voice of timetables and itineraries. Both cells are on the grid; both borrow the -ing costume; the learner\u2019s only new cargo is the politeness arithmetic of when to use which. It is a first-class example of the grid\u2019s deeper lesson: cells carry claims, and speakers choose claims.' },
  { kind: 'para', text: 'The PERFECT aspect is the two-time trick. Meera has cooked lunch already claims a finished action AND holds it connected to the present moment: the before-point (the cooking, finished) is read FROM the now-point (the listener\u2019s moment, where the consequence lives \u2014 lunch is ready, no one needs to cook). The trick is why the perfect feels hard: its claim is about TWO moments at once, while simple and continuous each claim one. But the trick is also why the perfect is indispensable \u2014 experience, news, and consequences all live between two moments. Had set the table before the guests arrived runs the same trick entirely in the past: one past moment (the setting) read from another past moment (the arriving).' },
  { kind: 'para', text: 'The PERFECT CONTINUOUS aspect is the two-time trick with the clock still ticking. Meera has been cooking since noon holds the before-point (noon) and the now-point (this minute) and claims the action has been RUNNING between them \u2014 the viewer sees the duration, not the finish. Meera had been cooking for an hour when they rang the bell ran the same clock in the past; Meera will have been cooking for an hour by eight books it for the future. The form always ends in been + -ing \u2014 have been cooking, had been cooking, will have been cooking \u2014 and the aspect\u2019s whole personality is duration: it answers how long, not whether.' },
  { kind: 'figure', caption: 'What each aspect claims: one moment, the middle of it, two connected moments, and the running clock.', svg: svgTwoTime },
  { kind: 'callout', tone: 'insight', title: 'Aspects are cameras, not times', text: 'Read the four aspects as four cameras parked beside the same event: the simple stands outside, the continuous stands inside, the perfect watches two moments at once, the perfect continuous watches two moments and the running clock between them. The tense grid is then only 3 parking lots by 4 cameras \u2014 and every sentence is one camera in one lot.' },
]

const b22Aux: Block[] = [
  { kind: 'heading', text: 'The auxiliary arithmetic' },
  { kind: 'para', text: 'Every cell\u2019s form is built from a shockingly small toolbox, and the toolbox is worth counting out loud. BE owns SEVEN forms \u2014 am, is, are, was, were, been, being \u2014 and drives every continuous and every passive. HAVE owns three \u2014 have, has, had \u2014 and drives every perfect. DO owns three \u2014 do, does, did \u2014 and drives every question and negation of the simple aspects. And the future brings one magic helper: WILL, which takes every main verb in its BARE form (no -s, no to, no ending), and which combines with be and have to carry all four future aspects on one shoulder. That is the whole auxiliary census: seven plus three plus three plus one.' },
  { kind: 'para', text: 'BE deserves one extra paragraph because it holds two jobs and learners conflate them. As a LINKING verb, be is the main verb itself: the stall is quiet, Meera is the cook \u2014 no action is claimed, only a connection between subject and description. As an AUXILIARY, be is the helper that carries another verb\u2019s -ing (is cooking) or another verb\u2019s passive frame (is cooked \u2014 2.3\u2019s territory). The test is simple: if a second verb follows in -ing or participle costume, be is helping; if a noun or adjective follows, be is the whole verb. The distinction matters for questions and negatives \u2014 is the stall quiet? needs no borrowed do, because be is already an auxiliary \u2014 and it matters for the passive, where be\u2019s seven forms become the entire tense carrier.' },
  { kind: 'para', text: 'The helpers also own the spoken register, and the ownership is worth teaching openly. In conversation the auxiliaries contract \u2014 I\u2019m cooking, she\u2019s cooked, we\u2019ll see, they\u2019d left \u2014 and the contractions are not slang but the default sound of English speech; the full forms are the careful, emphatic or written register. One honest asymmetry: the NEGATIVE contractions differ in flavour \u2014 she\u2019s not cooking and she isn\u2019t cooking are both natural, while the full form is not stands behind both. Learners who practise contractions early stop sounding like a textbook and, more usefully, start HEARING the helpers in fast speech \u2014 which is half the battle of listening, the skill chapter 7 will take up in full.' },
  { kind: 'para', text: 'The main verb, meanwhile, wears only three costumes in the entire grid: the bare form (cook), the -ing form (cooking) and the past participle (cooked). Every one of the twelve cells is just an auxiliary string plus one costume. Past simple dresses the verb alone (cooked); present continuous pairs am-is-are with cooking; past perfect pairs had with the participle; future perfect continuous strings will + have + been + cooking. When a learner feels lost in a tense, the repair is always the same two-question walk: which TIME, which ASPECT \u2014 then read the auxiliary string off the tree and put on the costume. The figure below is that walk drawn honestly.' },
  { kind: 'figure', caption: 'The auxiliary choice tree: time first, then aspect, then the exact auxiliary string and the main verb\u2019s costume.', svg: svgAuxTree },
  { kind: 'callout', tone: 'warn', title: 'The third-person -s lives in only two cells', text: 'The famous he-cooks -s is not a twelve-cell law; it appears only in the present simple (cooks) and inside does. Everything else in the grid is -s-free, because the auxiliaries carry the agreement (she is, she has, she will). Learners who over-apply the -s everywhere are fighting a two-cell rule with a twelve-cell fear.' },
]

const b22Grid: Block[] = [
  { kind: 'heading', text: 'The twelve cells, one family\u2019s day' },
  { kind: 'para', text: 'Now the grid itself, and the build pays off in one figure. Twelve cells, three rows by four columns, each cell holding ONE original sentence from Meera\u2019s day \u2014 and the sentences are pinned in this lesson deliberately, because a grid learned from one consistent story is a grid that transfers: the reader can re-run any verb they own through the same twelve costumes. Read the PAST row and the story is over before it starts; read the PRESENT row and the kitchen is live; read the FUTURE row and the day is booked. Down each column the SAME aspect claim repeats in three times \u2014 that repetition is the multiplication made visible.' },
  { kind: 'figure', caption: 'The twelve-cell grid with Meera\u2019s day: three times by four aspects, one pinned sentence per cell, the perfect column tinted.', svg: svgGrid12 },
  { kind: 'para', text: 'Three honest reading notes make the grid permanent. First, the tinted column: the perfect and perfect-continuous cells are the two-time cells, and they are tinted in the figure to say so \u2014 a learner who feels those four cells as before-point-plus-now-point has already defused the tense engine\u2019s only genuine difficulty. Second, the rows are not equal in daily weight: conversation lives mostly in six cells (past simple, present simple, present continuous, present perfect, future simple and the continuous future), with the remaining six called in for narration and precision \u2014 which is why drills can start with the working six without lying about the grid. Third, the grid is exhaustive: there is no thirteenth English tense, whatever a learner\u2019s fears suggest; every English verb on every page lives in one of these twelve cells, and going-to futures and other periphrases are costume choices inside the same cells.' },
  { kind: 'para', text: 'One last reading of the grid turns it into a revision map, which is the note this lesson wants left on the learner’s desk. The twelve cells are twelve REVIEW PROMPTS: cover any cell and reconstruct its form from the axes (which helpers? which costume?), then reconstruct its claim (which camera? which dots?), then rebuild the pinned sentence and one new sentence of your own. A full pass of the grid done this way is ten honest minutes, and three passes spaced by the schedule 1.4 drew \u2014 one day, six days, fifteen \u2014 put the engine into the long-term hold the curve promises. The grid is not a poster; it is the syllabus of its own revision, and 2.4’s mastery tracker will colour it in cell by cell.' },
  { kind: 'para', text: 'The going-to periphrase deserves its honest line because learners meet it on day one and puzzle over it for years. We are going to cook is, in grid terms, a present continuous of GO plus an intention infinitive \u2014 a costume that ENGLISH wears for planned futures, sitting in the same cell as the present-continuous-with-future-time and shading differently from will: going-to leans on evidence in the room (the pot is out, so we are going to cook), while will leans on decision or promise (we will cook if you need us). The grid absorbs the distinction without strain \u2014 the cell\u2019s claim (a booked future) is shared, and the costume\u2019s flavour is chosen by the speaker. A learner who stops asking which is correct and starts asking which claim do I want has graduated from the wall to the machine.' },
  { kind: 'para', text: 'The grid also teaches listening, which few learners expect of it. In fast speech the main verbs blur but the auxiliaries survive \u2014 they are the stress-bearing skeleton \u2014 and a listener who tracks been, was, will, has is already tracking the cell: has + participle hears the perfect\u2019s two dots; was + -ing hears the camera go inside a past moment; will have + participle hears the future\u2019s done-by-a-point. This is why the auxiliary census (seven, three, three, one) is not form-drudgery but the actual listening skill in miniature, and why the drills of 2.4 include a choose-the-cell form run on HEARD sentences rather than written ones. The engine teaches the ear as it teaches the pen.' },
]

const b22Participle: Block[] = [
  { kind: 'heading', text: 'The participle\u2019s two families' },
  { kind: 'para', text: 'Four of the twelve cells demand the past participle, so the participle\u2019s supply chain deserves its own honest section. The regular family is the -ed machine: cook becomes cooked, walk becomes walked, and the machine never misses. The irregular family refuses the machine, and its refusal is vocabulary \u2014 learned form by form, the Murphy way, one point at a time. This lesson carries a census of twelve, chosen because they are the highest-frequency verbs a learner\u2019s first hundred hours will meet: go/went/gone, write/wrote/written, see/saw/seen, take/took/taken, give/gave/given, eat/ate/eaten, drink/drank/drunk, sing/sang/sung, drive/drove/driven, break/broke/broken, choose/chose/chosen, speak/spoke/spoken.' },
  { kind: 'para', text: 'The census\u2019s endings tell an honest little story. Nine of the twelve participles end in -n \u2014 written, seen, taken, given, eaten, driven, broken, chosen, spoken \u2014 an old Germanic fingerprint that makes the family easier to feel than to fear. Gone ends in -ne, wearing its n as part of the whole word. And two verbs carry their n INSIDE rather than at the end: drank becomes drunk and sang becomes sung, the n migrated into the vowel change. The chart below lays out all twelve with those flags \u2014 and the learner\u2019s assignment is not derivation but ownership: twelve forms, like twelve items of vocabulary, priced by frequency and drilled by the error log that 2.4 will build.' },
  { kind: 'para', text: 'The participle has a second employment that foreshadows two later chapters: it serves as an adjective. A written note, a spoken word, a broken latch, a chosen path \u2014 the participle steps into the adjective\u2019s slot of the 2.1 census and describes whatever the action has marked. The regular family borrows the -ed machine (a cooked meal), the irregulars borrow their census forms (a written note), and the learner\u2019s only new skill is hearing the difference between the verb\u2019s frame (the note was written yesterday) and the adjective\u2019s frame (a written note needs no time at all). Chapter 3\u2019s relative clauses and chapter 4\u2019s word-formation both assume this double life; the census here is where it is first named.' },
  { kind: 'para', text: 'The learning strategy for the irregular dozen deserves its own honest paragraph, because the family is the tense engine\u2019s one true memory tax. The Murphy way is frequency batches: not a hundred verbs in a weekend, but the high dozen first \u2014 this lesson\u2019s census \u2014 then the next twenty as they appear in real reading, each owned like vocabulary with its three forms spoken aloud together (write, wrote, written \u2014 one breath, one item). The error log of 2.4 prices the misses: a learner who writes has went has logged a cell-joint error (past form where the participle slot stands), and the log\u2019s reschedule will return the pair until went and gone sit in separate chairs forever. Ownership by batches plus rescheduling by log is how the tax stays small.' },
  { kind: 'para', text: 'The regular family\u2019s spelling small print, for completeness: the -ed machine has three honest spellings \u2014 plain -ed after most verbs (cooked), doubled final consonant after short stressed vowels (planned, stopped), and consonant-y trading for -ied (carried). The irregular dozen, by contrast, owes the orthography nothing \u2014 gone, written, drunk are sight-words to be seen and owned, and that is precisely why the census treats them as vocabulary: the -ed machine spells itself; the irregulars must simply be met, spoken in one breath, and rescheduled by the log until they stick.' },
  { kind: 'figure', caption: 'The irregular census: twelve verbs declined base to past to participle, with the -n ending story flagged.', svg: svgIrregularRows },
]

const b22Perfect: Block[] = [
  { kind: 'heading', text: 'The perfect, demystified' },
  { kind: 'para', text: 'The perfect deserves its closing section because it is the tense learners fear most \u2014 and the fear has a nameable cause and a nameable cure. The cause: every other aspect makes a claim about ONE moment, and the perfect makes a claim about TWO, so the learner\u2019s one-moment instincts misfire. The cure: hold the two moments in your hand and name them. Present perfect: the before-point is the finished action, the now-point is the moment of speaking, and the sentence\u2019s whole job is the CONNECTION between them \u2014 Meera has cooked lunch already, so lunch is ready now. The moment you can point at both dots, the fear turns into a diagram.' },
  { kind: 'para', text: 'The trick\u2019s honest cost is the reading it demands: has cooked is NOT the same claim as cooked, and the difference is not subtlety but grammar. Meera cooked lunch says the fact, finished and parked in finished time; Meera has cooked lunch says the fact is FINISHED BUT PRESENT \u2014 its result stands in the room with you. That is why the present perfect refuses finished-time adverbs (yesterday, last week) that the past simple welcomes: a finished-time stamp cuts the two-time connection the aspect exists to make. The usage pole\u2019s pages of exceptions all shrink to that one law once the two dots are drawn \u2014 which is why this lesson spent its figure on dots and not on exception lists.' },
  { kind: 'para', text: 'The present perfect carries three signal words that are worth owning as a set, because they are the aspect\u2019s everyday fingerprints: ALREADY (sooner than expected \u2014 Meera has already cooked), JUST (a moment ago \u2014 she has just sat down) and YET (the question-and-negative partner \u2014 has she cooked yet?; she has not cooked yet). All three point the before-point\u2019s shadow toward the now-point: already and just celebrate the connection, yet asks whether it exists at all. They are the fastest vocabulary-to-grammar conversion in the whole engine \u2014 learn three adverbs, unlock a whole aspect\u2019s natural habitat \u2014 and they are the reason the present perfect sounds at home in news, announcements and kitchens rather than in stories, which belong to the past simple\u2019s finished-time world.' },
  { kind: 'para', text: 'Since and for close the duration register with their clean division of labour: SINCE names the before-point itself (since noon \u2014 a moment), FOR names the stretch between the dots (for an hour \u2014 a duration). The pair rides both perfect cells \u2014 has cooked since noon, has been cooking for an hour \u2014 and the choice between the cells often follows from the word chosen: a since-phrase begs the running clock of the perfect continuous, while a bare result prefers the plain perfect. The honest summary of the whole perfect territory: two dots, three fingerprints (already, just, yet), two duration words (since, for) \u2014 five small words that carry the engine\u2019s subtlest corner, which is the strongest possible argument that the corner is manageable.' },
  { kind: 'para', text: 'The perfect continuous’s register honesty is the last brick in the corner. It is the rarest of the twelve cells in everyday speech \u2014 the careful narrator’s tense \u2014 and learners should know that meeting it rarely is normal, not a failure: conversation prefers the plain perfect for results and saves the running clock for explanations (she has been cooking, which is why the kitchen is hot). The cell’s value is precision, and precision is bought with occasions; when an occasion comes \u2014 an explanation, a complaint about duration, a story’s background stretch \u2014 the cell is there, fully formed from helpers the learner already owns. Rare cells owned cheaply are the grid’s quiet gift: nothing in the engine costs more than it pays.' },
  { kind: 'para', text: 'And the perfect continuous closes the engine\u2019s inventory with the same trick, running: has been cooking since noon holds noon and now and claims the run between them. Its gift is precision about DURATION \u2014 the one claim no other cell makes \u2014 and its cost is honesty about register: it is the rarest of the twelve in everyday speech, the cell of the careful narrator. A learner who owns the working six cells cold, feels the two-time trick in the perfect four, and knows the irregular dozen has the engine\u2019s full operating manual \u2014 and the drills of 2.4 will keep it warm.' },
  { kind: 'terms', items: [
    { term: 'Aspect', def: 'the VIEW a tense takes of an action \u2014 the fact (simple), the middle of it (continuous), the two-time trick (perfect), the running clock (perfect continuous); the grid\u2019s four columns.' },
    { term: 'Auxiliary', def: 'the helper verb that builds a cell\u2019s form: be (seven forms), have (three), do (three), will (one) \u2014 seven plus three plus three plus one.' },
    { term: 'Continuous', def: 'the inside-the-action aspect: a form of be + the -ing costume; the camera parked in the middle of the moment.' },
    { term: 'Perfect', def: 'the two-time aspect: a form of have + the past participle; a before-point read from a now-point, the two dots connected.' },
    { term: 'Past participle', def: 'the third verb costume \u2014 cooked, gone, written; demanded by the four perfect cells and by every passive (2.3\u2019s territory).' },
    { term: 'Bare form', def: 'the verb with nothing on it \u2014 cook, not cooks, cooking or to cook; the only costume will ever accepts after itself.' },
    { term: 'The working six', def: 'this lesson\u2019s honest drill priority: past simple, present simple, present continuous, present perfect, future simple and future continuous \u2014 the six cells conversation lives in.' },
    { term: 'The irregular dozen', def: 'the lesson\u2019s pinned census of twelve high-frequency irregular verbs, owned form by form like vocabulary \u2014 with the -n ending story as the memory hook.' },
  ] },
]

const b22Quiz: Block[] = [
  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'How many cells does the English tense engine hold, and by what arithmetic?',
      options: ['Sixteen \u2014 four times by four aspects', 'Twelve \u2014 three times by four aspects', 'Eight \u2014 the two real times doubled by four aspects', 'Three \u2014 one per time, aspects are styles not tenses'],
      answer: 1,
      explain: 'The grid is 3 \u00d7 4: past, present, future \u00d7 simple, continuous, perfect, perfect continuous = twelve cells, and the multiplication IS the lesson \u2014 build two axes once rather than memorising twelve chants. Sixteen inflates the times; eight denies the future its cells; three throws the aspects away.' },
    { q: 'What does the CONTINUOUS aspect claim about an action?',
      options: ['That it is finished and its result matters now', 'That it happens every Friday', 'That the camera is inside it \u2014 the middle of the action', 'That it will happen after the speaker finishes speaking'],
      answer: 2,
      explain: 'The continuous\u2019s whole claim is the middle-of-it view: was chopping, is cooking \u2014 the camera parked inside the moment. The finished-and-connected claim is the perfect\u2019s; the every-Friday habit is the present simple\u2019s; the after-speaking claim belongs to no aspect at all.' },
    { q: 'Which auxiliary string builds the PRESENT PERFECT?',
      options: ['have/has + the past participle', 'am/is/are + -ing', 'will + the bare form', 'do/does + the bare form'],
      answer: 0,
      explain: 'Present perfect = have or has + the participle: Meera has cooked lunch. The be-ing string builds the present continuous; will + bare builds the future simple; do-support builds present-simple questions and negatives. Every perfect, present or past, runs on have-forms.' },
    { q: 'TAKE climbs its three forms how, in the lesson\u2019s irregular census?',
      options: ['take / taked / taked \u2014 the regular machine', 'take / took / tooked \u2014 irregular with a doubled past', 'take / taken / took \u2014 past and participle swapped', 'take / took / taken \u2014 irregular, and its participle ends in -n'],
      answer: 3,
      explain: 'Take is irregular: past took, participle taken \u2014 and taken is one of the nine census participles ending in -n. Taked is the -ed machine misapplied; tooked does not exist; and swapping past with participle (has took) is the classic perfect-cell error the error log will catch.' },
    { q: 'What does the PERFECT CONTINUOUS add to the perfect\u2019s two-time trick?',
      options: ['A finished-time stamp like yesterday', 'A running clock \u2014 the duration between the two moments still counts', 'A third moment between the two', 'Nothing \u2014 it is the same tense with longer words'],
      answer: 1,
      explain: 'Has been cooking since noon holds noon and now AND claims the action ran the whole way between them \u2014 the duration is the added claim, which is why the aspect answers how long. Yesterday belongs to the past simple; there is no third moment; and the -ing-plus-duration claim is genuinely new information, not padding.' },
  ] },
]

const b22Ex: Block[] = [
  { kind: 'exercises', title: 'Practice', sets: [
    { level: 'L1', questions: [
      { q: 'The aspect read \u2014 name the aspect each sentence claims: (a) Meera cooks on Fridays. (b) Meera was chopping onions at six. (c) Meera has cooked lunch already. (d) Meera had been cooking for an hour when they rang the bell.',
        solution: ['Split \u2014 read the claim, not the words: which camera is parked where?', 'Take \u2014 (a) states a routine fact: present SIMPLE \u2014 the camera outside, the habit named.', 'Take \u2014 (b) parks the camera inside a past moment: past CONTINUOUS \u2014 was + -ing, the middle of the chopping.', 'Take \u2014 (c) holds a finished action against the present: present PERFECT \u2014 the two dots, before-point read from now.', 'Check \u2014 (d) runs the clock between two past moments: past perfect CONTINUOUS \u2014 had been + -ing, duration claimed.', 'Hence \u2014 four sentences, four different cameras \u2014 the aspects are readable from the claim alone.'],
                figures: [{ caption: 'Four cameras over one kitchen day: each sentence of the aspect read parked beside the claim it makes.', svg: (() => { const parts: string[] = [eng2BBox(10, 10, 640, 260, 'none', c21b.teal, 12), eng2BT(320, 42, 'FOUR SENTENCES, FOUR CAMERAS', 13, c21b.tealInk, 'middle', '700'), eng2BBox(30, 62, 580, 40, c21b.paper, c21b.green, 6), eng2BT(320, 88, '(a) cooks on Fridays \u2014 present simple \u00b7 the habit camera', 11.5), eng2BBox(30, 110, 580, 40, c21b.paper, c21b.green, 6), eng2BT(320, 136, '(b) was chopping at six \u2014 past continuous \u00b7 inside the moment', 11.5), eng2BBox(30, 158, 580, 40, c21b.panel, c21b.orange, 6), eng2BT(320, 184, '(c) has cooked already \u2014 present perfect \u00b7 the two dots', 11.5), eng2BBox(30, 206, 580, 40, c21b.panel, c21b.orange, 6), eng2BT(320, 232, '(d) had been cooking for an hour \u2014 running clock in the past', 11.5)]; return eng2BSvg(660, 260, 'Four sentences parked beside the aspect claims they make', parts) })() }],
        answer: 'present simple \u00b7 past continuous \u00b7 present perfect \u00b7 past perfect continuous' },
    ] },
    { level: 'L2', questions: [
      { q: 'The auxiliary build \u2014 write the exact auxiliary string + costume for: present continuous, past perfect, future perfect continuous, and the question form of past simple.',
        solution: ['Split \u2014 walk the tree: which time, which aspect, then read the string.', 'Take \u2014 present continuous: am/is/are + -ing (the be-forms drive the middle-of-it view).', 'Take \u2014 past perfect: had + the past participle (one helper, one costume).', 'Take \u2014 future perfect continuous: will + have + been + -ing (all three helpers in one string).', 'Check \u2014 the past-simple QUESTION brings the do-forms in: did + subject + bare form (Did Meera cook?), because English needs an auxiliary to ask a simple-aspect question.', 'Take \u2014 read each string against its aspect claim: helpers first, costume last, and the string is unguessable only before the tree is owned.',
        'Hence \u2014 four builds, four strings, one costume each: the toolbox never grows.'],
        answer: 'am/is/are + -ing \u00b7 had + participle \u00b7 will + have + been + -ing \u00b7 did + subject + bare form' },
    ] },
    { level: 'L3', questions: [
      { q: 'The cell locator \u2014 name the cell for each: (a) Meera will cook tomorrow. (b) Meera is cooking now. (c) Meera had set the table before the guests arrived. (d) Meera has been cooking since noon. Then place two new sentences: Meera will be cooking when we land. / Meera will have cooked by the time we land.',
        solution: ['Split \u2014 find the time row first, then the aspect column.', 'Take \u2014 (a) future + fact: future simple. (b) present + inside-the-action: present continuous.', 'Take \u2014 (c) one past moment (the setting) read from another past moment (the arriving): past perfect.', 'Take \u2014 (d) noon-to-now with the clock running: present perfect continuous.', 'Check \u2014 the new pair: will be cooking is future continuous (camera booked ahead); will have cooked is future perfect (done, read from the landing moment).', 'Take \u2014 the two new sentences differ exactly as the claims differ: will be cooking keeps the camera inside a future stretch; will have cooked stands at the landing and looks back at finished cooking.',
        'Hence \u2014 all six placed; the locator grid below marks them on the twelve-cell board.'],
        figures: [{ caption: 'The cell-locator grid: the six asked sentences marked on the twelve-cell board.', svg: (() => {
          const cells = [
            { x: 150, y: 100, label: 'PS' }, { x: 360, y: 100, label: 'PC' }, { x: 570, y: 100, label: 'PP' }, { x: 780, y: 100, label: 'PPC' },
            { x: 150, y: 214, label: 'PrS' }, { x: 360, y: 214, label: 'PrC' }, { x: 570, y: 214, label: 'PrP' }, { x: 780, y: 214, label: 'PrPC' },
            { x: 150, y: 328, label: 'FS' }, { x: 360, y: 328, label: 'FC' }, { x: 570, y: 328, label: 'FP' }, { x: 780, y: 328, label: 'FPC' },
          ]
          const marked = ['PS', 'PrC', 'PP', 'PrPC', 'FS', 'FC', 'FP']
          const parts: string[] = [
            eng2BBox(10, 10, 940, 470, 'none', c21b.teal, 12),
            eng2BT(480, 42, 'THE LOCATOR \u2014 SIX SENTENCES ON THE TWELVE-CELL BOARD', 13.5, c21b.tealInk, 'middle', '700'),
            eng2BT(80, 130, 'PAST', 13, c21b.ink, 'middle', '700'), eng2BT(80, 244, 'PRESENT', 13, c21b.ink, 'middle', '700'), eng2BT(80, 358, 'FUTURE', 13, c21b.ink, 'middle', '700'),
            eng2BT(250, 66, 'SIMPLE', 11, c21b.amber, 'middle', '700'), eng2BT(460, 66, 'CONT.', 11, c21b.amber, 'middle', '700'), eng2BT(670, 66, 'PERFECT', 11, c21b.amber, 'middle', '700'), eng2BT(860, 66, 'PERF. CONT.', 11, c21b.amber, 'middle', '700'),
          ]
          cells.forEach((c) => {
            const on = marked.includes(c.label)
            parts.push(eng2BBox(c.x, c.y, 200, 100, on ? c21b.panel : 'none', on ? c21b.orange : c21b.sep, 8))
            parts.push(eng2BT(c.x + 100, c.y + 44, c.label, 13, on ? c21b.orange : c21b.faint, 'middle', on ? '700' : '400'))
            if (on) parts.push(eng2BDot(c.x + 100, c.y + 70, 5, c21b.orange))
          })
          parts.push(eng2BT(480, 452, 'orange = the six asked cells \u00b7 the two new sentences land in future continuous and future perfect', 11.5, c21b.tealInk))
          return eng2BSvg(960, 490, 'The twelve-cell locator grid with the six asked cells marked in orange', parts)
        })() }],
        answer: 'future simple \u00b7 present continuous \u00b7 past perfect \u00b7 present perfect continuous \u00b7 future continuous \u00b7 future perfect' },
    ] },
    { level: 'L4', questions: [
      { q: 'The two-time trick applied \u2014 for "Meera has cooked lunch already", name both moments and say precisely why "Meera cooked lunch" changes the claim. Then say why "Meera has cooked lunch yesterday" is not English.',
        solution: ['Split \u2014 draw the two dots before arguing anything.', 'Take \u2014 the before-point: the cooking, finished sometime before now. The now-point: the moment of speaking, where the result lives.', 'Take \u2014 the present perfect\u2019s claim is the CONNECTION: lunch is ready in the room with you \u2014 the sentence spends its grammar on that link.', 'Check \u2014 "Meera cooked lunch" parks the fact in finished time: the connection is not made, the result is not presented as present; the claim changes from news-with-consequence to finished history.', 'Take \u2014 "has cooked yesterday" is not English because the finished-time stamp (yesterday) SEVERS the two-time connection the aspect exists to make \u2014 say "Meera cooked lunch yesterday".', 'Check \u2014 the same test runs backwards: any finished-time word (last night, in 2019, two hours ago) is a severed-dot stamp and calls the past simple.',
        'Hence \u2014 the two dots decide everything: connected, present perfect; disconnected, past simple.'],
        figures: [{ caption: 'The two dots, drawn for this exercise: the connected pair the present perfect claims, and the severed pair the past simple states.', svg: (() => {
          const parts: string[] = [
            eng2BBox(10, 10, 640, 300, 'none', c21b.teal, 12),
            eng2BT(320, 42, 'TWO DOTS, TWO CLAIMS', 13.5, c21b.tealInk, 'middle', '700'),
            eng2BLine(50, 150, 590, 150, c21b.ink, 2),
            eng2BDot(180, 150, 8, c21b.orange), eng2BDot(360, 150, 8, c21b.orange), eng2BLine(180, 150, 360, 150, c21b.orange, 4),
            eng2BT(180, 176, 'BEFORE-POINT', 10, c21b.orange), eng2BT(360, 176, 'NOW-POINT', 10, c21b.orange),
            eng2BT(270, 118, 'HAS COOKED \u2014 connected', 11.5, c21b.orange, 'middle', '700'),
            eng2BDot(470, 150, 8, c21b.green), eng2BT(470, 176, 'a finished', 9.5, c21b.green), eng2BT(470, 190, 'past moment', 9.5, c21b.green),
            eng2BT(560, 118, 'COOKED (yesterday)', 10.5, c21b.green, 'middle', '700'), eng2BT(560, 132, 'severed', 9.5, c21b.green),
            eng2BT(320, 240, 'the present perfect spends its grammar on the LINK', 11.5, c21b.tealInk),
            eng2BT(320, 266, 'a yesterday-stamp cuts the link \u2014 so the past simple takes over', 11.5, c21b.tealInk),
          ]
          return eng2BSvg(660, 300, 'Two dots on a timeline: the connected orange pair for the present perfect and the severed green dot for the past simple', parts)
        })() }],
        answer: 'before-point (finished cooking) + now-point (speaking), connected \u00b7 cooked parks the fact in finished time \u00b7 has cooked yesterday severs the link, so it is not English' },
    ] },
    { level: 'L5', questions: [
      { q: 'The participle sorter \u2014 sort into regular and irregular lanes and decline the irregulars fully: walk, write, cook, drink, choose, see, break, speak.',
        solution: ['Split \u2014 test the -ed machine first; whatever it refuses is irregular.', 'Take \u2014 walk and cook board the machine: walked/walked, cooked/cooked \u2014 regular lane.', 'Take \u2014 write refuses it: wrote, written. See refuses: saw, seen.', 'Take \u2014 drink carries its n inside: drank, drunk. Choose ends -n: chose, chosen.', 'Check \u2014 break: broke, broken. Speak: spoke, spoken \u2014 both -n endings, both irregular.', 'Take \u2014 say each irregular trio in one breath (drink, drank, drunk) \u2014 the spoken breath is what makes the three forms one owned item instead of three.',
        'Hence \u2014 two regular, six irregular; the sorter figure below parks all eight in their lanes.'],
        figures: [{ caption: 'The participle sorter with this exercise\u2019s eight verbs parked in the regular and irregular lanes.', svg: (() => {
          const parts: string[] = [
            eng2BBox(10, 10, 640, 300, 'none', c21b.teal, 12),
            eng2BT(320, 42, 'THE SORTER \u2014 EIGHT VERBS, TWO LANES', 13.5, c21b.tealInk, 'middle', '700'),
            eng2BBox(30, 70, 280, 190, c21b.paper, c21b.green, 10), eng2BT(170, 96, 'REGULAR LANE (-ed)', 12, c21b.ink, 'middle', '700'),
            eng2BT(170, 130, 'walk \u2192 walked \u2192 walked', 12), eng2BT(170, 158, 'cook \u2192 cooked \u2192 cooked', 12),
            eng2BT(170, 210, 'the machine never misses', 10.5, c21b.tealInk),
            eng2BBox(330, 70, 280, 190, c21b.panel, c21b.orange, 10), eng2BT(470, 96, 'IRREGULAR LANE', 12, c21b.ink, 'middle', '700'),
            eng2BT(470, 124, 'write \u2192 wrote \u2192 written', 11.5), eng2BT(470, 146, 'see \u2192 saw \u2192 seen', 11.5), eng2BT(470, 168, 'drink \u2192 drank \u2192 drunk', 11.5, c21b.orange), eng2BT(470, 190, 'choose \u2192 chose \u2192 chosen', 11.5), eng2BT(470, 212, 'break \u2192 broke \u2192 broken', 11.5), eng2BT(470, 234, 'speak \u2192 spoke \u2192 spoken', 11.5),
            eng2BT(320, 282, 'six of the census dozen \u2014 the n-endings (and drunk) carry the old fingerprint', 10.5, c21b.tealInk),
          ]
          return eng2BSvg(660, 300, 'The participle sorter with walk and cook in the regular lane and six irregular verbs declined in the irregular lane', parts)
        })() }],
        answer: 'regular: walked/walked, cooked/cooked \u00b7 irregular: wrote/written, saw/seen, drank/drunk, chose/chosen, broke/broken, spoke/spoken' },
    ] },
    { level: 'L6', questions: [
      { q: 'Essay \u2014 "Built, not memorized." Defend the 3 \u00d7 4 build against the twelve-tables approach: use the aspect logic (four cameras), the auxiliary arithmetic (seven plus three plus three plus one) and the working-six priority; concede one honest limit of the build method.',
        solution: ['Split \u2014 the claim: twelve tenses learned as two small axes beat twelve tenses learned as twelve separate items.', 'Take \u2014 the aspect logic is the transfer engine: once a learner owns four camera-claims, every new verb conjugates for free, because the claims \u2014 fact, middle, two dots, running clock \u2014 are verb-independent. The twelve-tables approach re-buys the same claim twelve times.', 'Take \u2014 the auxiliary arithmetic is the form engine: fourteen helpers and three costumes generate every cell (will + have + been + -ing is four familiar pieces, not one new monster), so forms are composed at need rather than recalled as lists.', 'Take \u2014 the working six keep the method honest about weight: conversation lives in six cells, so drills can run deep where speech actually lives while the remaining six wait as readable territory \u2014 depth first, coverage second, never thin coverage everywhere.', 'Concede \u2014 the honest limit: building still requires MEMORY at the joints \u2014 the irregular dozen, the seven be-forms, the two-time trick\u2019s adverb laws are chunks that must simply be owned; the build organises the memory, it does not abolish it.', 'Hence \u2014 built, not memorized \u2014 with the honest footnote that the build\u2019s joints are themselves memorised, once, and small.'],
        answer: 'two axes \u00d7 composition beats twelve chants: four transferable camera-claims, fourteen helpers and three costumes, depth in the working six \u2014 with the honest limit that the build\u2019s own joints (the irregular dozen, the be-forms, the two-time laws) are memory chunks owned once' },
    ] },
  ] },
]

const b22Close: Block[] = [
  { kind: 'para', text: 'The engine stands built: three times, four cameras, twelve cells, fourteen helpers, three costumes, one family\u2019s day to hold it all. The verb now has a full operating manual \u2014 but the engine room has two more machines on this chapter\u2019s floor. Lesson 2.3, The Voice and the Agreement Traps, takes the same twelve cells and teaches their most elegant trick \u2014 promoting the object into the subject\u2019s chair while be carries the tense \u2014 and then walks the guard-rails where verbs and their subjects must agree; the passive will borrow this lesson\u2019s participle supply chain wholesale.' },
]

export const lessonEng202: Lesson = {
  id: 'eng-twelve-tenses-built',
  number: '2.2',
  title: 'The Twelve Tenses Built',
  concepts: ['the twelve tenses', 'aspect', 'simple', 'continuous', 'perfect', 'perfect continuous', 'auxiliary verbs', 'past participle', 'irregular verbs'],
  objectives: [
    'Build the 3 \u00d7 4 grid and name all twelve cells',
    'State what each aspect claims \u2014 the fact, the middle, the two-time trick, the running clock',
    'Pick the right auxiliary per cell from the seven be-forms, three have-forms, three do-forms and will',
    'Form every cell\u2019s shape including the participle, regular and irregular',
    'Explain why the perfect feels hard and why the two dots demystify it',
  ],
  sources: ['murphy-egu-5e', 'swan-peu', 'cefr-coe-table1'],
  blocks: [...b22Open, ...b22Aspect, ...b22Aux, ...b22Grid, ...b22Participle, ...b22Perfect, ...b22Quiz, ...b22Ex, ...b22Close],
}
