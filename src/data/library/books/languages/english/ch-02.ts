/* ==================================================================
 * English — chapter 2 "The Grammar Core I" — CLOSED COMPLETE 4 of 4.
 *
 * Authored by LANG RUN 3 (seats 2.1-2.3, the 0/6/12/18 :35 IST lane's fire,
 * job 556586, orchestrator-written after the empty-response wall) and
 * LANG RUN 4 (seat 2.4, the 12:35 IST fire, job 556586 — orchestrator-
 * written after two empty subagent relaunches, per the MATHS RUN 138/139
 * and LANG RUN 3 precedents; the swarm spec, pins and the banked raster
 * carried the seat whole).
 *
 * The seats: 2.1 'The Parts of Speech Census' (nine classes, five noun
 * kinds, the 35-cell pronoun table, the comparative lanes, the preposition
 * map); 2.2 'The Twelve Tenses Built' (3 x 4 grid, the four aspect claims,
 * the auxiliary arithmetic, the irregular dozen, the two-time trick);
 * 2.3 'The Voice and the Agreement Traps' (the swap bench, the eight
 * be-strings, the five agreement traps, the Indian English census);
 * 2.4 'The First Drills' Craft' (the four drill forms, the 36-slot
 * mastery tracker, the SM-2 sail and the miss's reset, the five-field
 * error log, Murphy's diagnostic method, the 130-hour honest division).
 *
 * PROVENANCE: ground = the RUN 1 bank (Murphy EGU 5e 145 units, Swan PEU,
 * Lewis WPME, CEFR coe.int Table 1, WALS 81A, Krashen, SM-2, Cambridge GLH)
 * + the new cefr-coe-table3 key (the B2 grammatical-control row, live-read
 * 2026-12-02). NO Murphy unit ranges printed (live re-verification was
 * blocked; the honesty note is in SOURCE_LOG's LANG RUN 3 block). Every
 * ARITHMETIC fact is brute-force pinned in
 * docs/research/english-ch02-wip/pin_check_eng201.py (56/56 GREEN) and
 * re-checked by scripts/verify-english-ch02.ts against THIS file.
 * STUDY-NEVER-REPRODUCE absolute: every example, figure, quiz item and
 * exercise below is OUR OWN.
 *
 * Assembled by scripts/assemble_eng2_close.py from
 * docs/research/english-ch02-wip/part-eng201.ts / part-eng202.ts /
 * part-eng203.ts / part-eng204.ts.
 * ================================================================== */
import type { Block, Chapter, Lesson } from '../../../types'

const c21 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f21 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const eng2AT = (x: number, y: number, s: string, size = 13, color = c21.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f21}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const eng2ABox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const eng2ALine = (x1: number, y1: number, x2: number, y2: number, color = c21.ink, w = 1.5): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"/>`
const eng2ADot = (cx: number, cy: number, r: number, fill: string): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`
const eng2ASvg = (w: number, h: number, label: string, parts: string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${parts.join('')}</svg>`

/* F2 — the seven-person case table, 35 cells (the two same-word traps amber) */
const svgCaseTable = eng2ASvg(760, 470, 'The seven personal pronouns declined through five cases, 35 cells with the her-hers and his-his traps highlighted', [
  eng2ABox(30, 30, 700, 410, 'none', c21.teal, 12),
  eng2AT(380, 62, 'THE SEVEN PERSONS \u00d7 FIVE CASES = 35 CELLS', 15, c21.tealInk, 'middle', '700'),
  eng2AT(380, 82, 'read a row across: one person wearing five forms', 11.5, c21.tealInk),
  /* column heads */
  eng2AT(190, 112, 'SUBJECT', 11.5, c21.amber, 'middle', '700'),
  eng2AT(300, 112, 'OBJECT', 11.5, c21.amber, 'middle', '700'),
  eng2AT(410, 112, 'POSS. ADJ', 11.5, c21.amber, 'middle', '700'),
  eng2AT(520, 112, 'POSS. PRON', 11.5, c21.amber, 'middle', '700'),
  eng2AT(630, 112, 'REFLEXIVE', 11.5, c21.amber, 'middle', '700'),
  eng2ALine(45, 122, 715, 122, c21.sep, 2),
  /* rows */
  eng2AT(100, 148, 'I', 13, c21.ink, 'middle', '700'),
  eng2AT(190, 148, 'I', 12.5), eng2AT(300, 148, 'me', 12.5), eng2AT(410, 148, 'my', 12.5), eng2AT(520, 148, 'mine', 12.5), eng2AT(630, 148, 'myself', 12.5),
  eng2AT(100, 186, 'YOU', 13, c21.ink, 'middle', '700'),
  eng2AT(190, 186, 'you', 12.5), eng2AT(300, 186, 'you', 12.5), eng2AT(410, 186, 'your', 12.5), eng2AT(520, 186, 'yours', 12.5), eng2AT(630, 186, 'yourself', 12.5),
  eng2AT(100, 224, 'HE', 13, c21.ink, 'middle', '700'),
  eng2AT(190, 224, 'he', 12.5), eng2AT(300, 224, 'him', 12.5),
  eng2ABox(385, 210, 50, 20, c21.panel, c21.amber, 4), eng2AT(410, 224, 'his', 12.5, c21.amber, 'middle', '700'),
  eng2ABox(495, 210, 50, 20, c21.panel, c21.amber, 4), eng2AT(520, 224, 'his', 12.5, c21.amber, 'middle', '700'),
  eng2AT(630, 224, 'himself', 12.5),
  eng2AT(100, 262, 'SHE', 13, c21.ink, 'middle', '700'),
  eng2AT(190, 262, 'she', 12.5), eng2AT(300, 262, 'her', 12.5),
  eng2ABox(385, 248, 50, 20, c21.panel, c21.orange, 4), eng2AT(410, 262, 'her', 12.5, c21.orange, 'middle', '700'),
  eng2ABox(495, 248, 50, 20, c21.panel, c21.orange, 4), eng2AT(520, 262, 'hers', 12.5, c21.orange, 'middle', '700'),
  eng2AT(630, 262, 'herself', 12.5),
  eng2AT(100, 300, 'IT', 13, c21.ink, 'middle', '700'),
  eng2AT(190, 300, 'it', 12.5), eng2AT(300, 300, 'it', 12.5),
  eng2ABox(385, 286, 50, 20, c21.panel, c21.amber, 4), eng2AT(410, 300, 'its', 12.5, c21.amber, 'middle', '700'),
  eng2ABox(495, 286, 50, 20, c21.panel, c21.amber, 4), eng2AT(520, 300, 'its', 12.5, c21.amber, 'middle', '700'),
  eng2AT(630, 300, 'itself', 12.5),
  eng2AT(100, 338, 'WE', 13, c21.ink, 'middle', '700'),
  eng2AT(190, 338, 'we', 12.5), eng2AT(300, 338, 'us', 12.5), eng2AT(410, 338, 'our', 12.5), eng2AT(520, 338, 'ours', 12.5), eng2AT(630, 338, 'ourselves', 12.5),
  eng2AT(100, 376, 'THEY', 13, c21.ink, 'middle', '700'),
  eng2AT(190, 376, 'they', 12.5), eng2AT(300, 376, 'them', 12.5), eng2AT(410, 376, 'their', 12.5), eng2AT(520, 376, 'theirs', 12.5), eng2AT(630, 376, 'themselves', 12.5),
  /* trap legend */
  eng2ALine(45, 398, 715, 398, c21.sep, 2),
  eng2ABox(60, 408, 14, 14, c21.panel, c21.amber, 3), eng2AT(80, 420, 'the SAME word fills two columns (his, its)', 11, c21.ink, 'start'),
  eng2ABox(340, 408, 14, 14, c21.panel, c21.orange, 3), eng2AT(360, 420, 'two DIFFERENT words (her vs hers) \u2014 the classic trap', 11, c21.ink, 'start'),
])

/* F3 — the adjective-adverb axis with the comparative ladder */
const svgCompLadder = eng2ASvg(660, 380, 'The adjective-adverb axis and the three comparative lanes with quick, happy and careful climbing', [
  eng2ABox(20, 20, 620, 340, 'none', c21.teal, 12),
  eng2AT(330, 52, 'THE ADJECTIVE\u2013ADVERB AXIS, THEN THE COMPARATIVE LADDER', 14, c21.tealInk, 'middle', '700'),
  eng2AT(330, 72, 'adjective dresses a noun \u00b7 an adverb dresses a verb, an adjective or another adverb', 11.5, c21.ink),
  /* the axis bar */
  eng2ABox(60, 92, 250, 34, c21.panel, c21.teal, 8), eng2AT(185, 114, 'quick (adjective) \u2192 quickly (adverb)', 12, c21.tealInk),
  eng2ABox(350, 92, 250, 34, c21.panel2, c21.amber, 8), eng2AT(475, 114, 'the -ly craft, with honest exceptions', 12, c21.amber),
  eng2AT(330, 146, 'exceptions to the -ly craft: fast, hard, well, late \u2014 already adverbs', 11, c21.ink),
  /* three lanes */
  eng2ALine(60, 170, 600, 170, c21.sep, 2),
  eng2AT(150, 196, 'LANE 1 \u00b7 one syllable', 12, c21.ink, 'middle', '700'),
  eng2ABox(60, 210, 180, 46, c21.paper, c21.green, 8),
  eng2AT(150, 230, 'quick \u2192 quicker', 12), eng2AT(150, 248, '\u2192 quickest', 12),
  eng2AT(150, 286, 'LANE 2 \u00b7 ends in -y', 12, c21.ink, 'middle', '700'),
  eng2ABox(60, 300, 180, 46, c21.paper, c21.green, 8),
  eng2AT(150, 320, 'happy \u2192 happier', 12), eng2AT(150, 338, '\u2192 happiest', 12),
  eng2AT(400, 196, 'LANE 3 \u00b7 longer words', 12, c21.ink, 'middle', '700'),
  eng2ABox(310, 210, 180, 46, c21.paper, c21.green, 8),
  eng2AT(400, 230, 'careful \u2192 more careful', 12), eng2AT(400, 248, '\u2192 most careful', 12),
  eng2AT(400, 286, 'THE IRREGULAR TRIO', 12, c21.ink, 'middle', '700'),
  eng2ABox(310, 300, 180, 46, c21.panel, c21.orange, 8),
  eng2AT(400, 320, 'good/bad/far climb', 12), eng2AT(400, 338, 'better/worse/farther', 12),
  eng2AT(560, 230, 'one rule', 11, c21.amber, 'middle', '700'),
  eng2AT(560, 246, 'per lane \u2014', 11, c21.amber),
  eng2AT(560, 262, 'count the', 11, c21.amber),
  eng2AT(560, 278, 'syllables first', 11, c21.amber),
])

/* F4 — the preposition's three-family map */
const svgPrepMap = eng2ASvg(660, 340, 'The preposition map with the place, time and movement families and example phrases in each region', [
  eng2ABox(20, 20, 620, 300, 'none', c21.teal, 12),
  eng2AT(330, 52, 'THE PREPOSITION\u2019S MAP \u2014 THREE FAMILIES', 14, c21.tealInk, 'middle', '700'),
  eng2AT(330, 72, 'a preposition builds a relation between two things: where, when, or which way', 11.5, c21.ink),
  eng2ABox(50, 96, 180, 190, c21.panel, c21.green, 10),
  eng2AT(140, 124, 'PLACE', 13, c21.ink, 'middle', '700'),
  eng2AT(140, 152, 'in the market', 12), eng2AT(140, 176, 'on the counter', 12),
  eng2AT(140, 200, 'under the awning', 12), eng2AT(140, 224, 'beside the stall', 12),
  eng2AT(140, 258, 'answers: where?', 11, c21.tealInk),
  eng2ABox(240, 96, 180, 190, c21.panel2, c21.amber, 10),
  eng2AT(330, 124, 'TIME', 13, c21.ink, 'middle', '700'),
  eng2AT(330, 152, 'before noon', 12), eng2AT(330, 176, 'after six', 12),
  eng2AT(330, 200, 'during the night', 12), eng2AT(330, 224, 'since Monday', 12),
  eng2AT(330, 258, 'answers: when?', 11, c21.amber),
  eng2ABox(430, 96, 180, 190, c21.paper, c21.orange, 10),
  eng2AT(520, 124, 'MOVEMENT', 13, c21.ink, 'middle', '700'),
  eng2AT(520, 152, 'into the stall', 12), eng2AT(520, 176, 'towards the bus', 12),
  eng2AT(520, 200, 'across the lane', 12), eng2AT(520, 224, 'past the lamps', 12),
  eng2AT(520, 258, 'answers: which way?', 11, c21.orange),
  eng2AT(330, 308, 'the same little word can serve two families \u2014 read the relation, not the word', 11.5, c21.tealInk),
])

/* F1 — the nine-class census wheel (hub + nine labelled spokes) */
const svgCensusWheel = eng2ASvg(660, 470, 'The nine word classes arranged as spokes around a central hub, the determiner marked as the newer promotion', [
  eng2ABox(10, 10, 640, 450, 'none', c21.teal, 12),
  eng2AT(330, 42, 'THE NINE-CLASS CENSUS WHEEL', 15, c21.tealInk, 'middle', '700'),
  eng2AT(330, 62, 'count a sentence by the JOB each word does', 11.5, c21.ink),
  /* hub */
  eng2ADot(330, 255, 66, c21.panel), eng2ALine(330, 189, 330, 321, c21.teal, 2),
  eng2AT(330, 248, 'ANY', 14, c21.tealInk, 'middle', '700'),
  eng2AT(330, 266, 'SENTENCE,', 14, c21.tealInk, 'middle', '700'),
  eng2AT(330, 284, 'COUNTED', 14, c21.tealInk, 'middle', '700'),
  /* spokes: 9 boxes around */
  eng2ALine(330, 189, 330, 130, c21.mid, 1.5),
  eng2ABox(255, 86, 150, 40, c21.paper, c21.green, 8), eng2AT(330, 106, '1 \u00b7 NOUN', 12, c21.ink, 'middle', '700'), eng2AT(330, 120, 'the stall', 10.5, c21.tealInk),
  eng2ALine(430, 130, 490, 168, c21.mid, 1.5),
  eng2ABox(475, 130, 150, 40, c21.paper, c21.green, 8), eng2AT(550, 150, '2 \u00b7 VERB', 12, c21.ink, 'middle', '700'), eng2AT(550, 164, 'weighs', 10.5, c21.tealInk),
  eng2ALine(396, 255, 475, 240, c21.mid, 1.5),
  eng2ABox(475, 220, 150, 40, c21.paper, c21.green, 8), eng2AT(550, 240, '3 \u00b7 ADJECTIVE', 12, c21.ink, 'middle', '700'), eng2AT(550, 254, 'ripe', 10.5, c21.tealInk),
  eng2ALine(372, 295, 475, 320, c21.mid, 1.5),
  eng2ABox(475, 305, 150, 40, c21.paper, c21.green, 8), eng2AT(550, 325, '4 \u00b7 ADVERB', 12, c21.ink, 'middle', '700'), eng2AT(550, 339, 'briskly', 10.5, c21.tealInk),
  eng2ALine(330, 321, 330, 375, c21.mid, 1.5),
  eng2ABox(255, 372, 150, 40, c21.paper, c21.green, 8), eng2AT(330, 392, '5 \u00b7 PRONOUN', 12, c21.ink, 'middle', '700'), eng2AT(330, 406, 'she', 10.5, c21.tealInk),
  eng2ALine(288, 295, 185, 320, c21.mid, 1.5),
  eng2ABox(35, 305, 150, 40, c21.paper, c21.green, 8), eng2AT(110, 325, '6 \u00b7 PREPOSITION', 11.5, c21.ink, 'middle', '700'), eng2AT(110, 339, 'into', 10.5, c21.tealInk),
  eng2ALine(264, 255, 185, 240, c21.mid, 1.5),
  eng2ABox(35, 220, 150, 40, c21.paper, c21.green, 8), eng2AT(110, 240, '7 \u00b7 CONJUNCTION', 11, c21.ink, 'middle', '700'), eng2AT(110, 254, 'and', 10.5, c21.tealInk),
  eng2ALine(230, 130, 170, 168, c21.mid, 1.5),
  eng2ABox(35, 130, 150, 46, c21.panel, c21.amber, 8), eng2AT(110, 150, '8 \u00b7 DETERMINER', 11, c21.amber, 'middle', '700'), eng2AT(110, 164, 'the (newer class)', 10.5, c21.amber),
  eng2ALine(390, 285, 455, 372, c21.mid, 1.5),
  eng2ABox(455, 372, 170, 40, c21.panel2, c21.orange, 8), eng2AT(540, 392, '9 \u00b7 INTERJECTION', 11.5, c21.ink, 'middle', '700'), eng2AT(540, 406, 'oh! (the footnote)', 10.5, c21.orange),
  eng2AT(330, 442, 'the traditional census counts eight \u2014 the modern census promotes the determiner to its own class', 11, c21.tealInk),
])

const b21Open: Block[] = [
  { kind: 'heading', text: 'The census before the drill' },
  { kind: 'para', text: 'Chapter 1 ended with a method: meet the language you understand, name what you met, keep it against the curve. This chapter begins that naming at the widest aperture a language offers. Before you can drill a tense or swap a voice, you need to know what kinds of building blocks the language counts \u2014 because every rule this book will ever teach you is a rule about one of those kinds. The grammar\u2019s engine room, to stay with the metaphor this book has been building since the ladder, does not run on words in general; it runs on nouns doing one job, verbs doing another, little relation-words doing a third. The census is the inventory of those jobs.' },
  { kind: 'para', text: 'A word class, the census\u2019s own first finding, is a JOB and not a shape. This is the single most liberating sentence in the lesson. Learners who try to classify words by their endings or their look run into the language\u2019s playfulness at once: round can be a noun (a round of applause), an adjective (a round table), a verb (the bow rounds the ends) or even a preposition-adjacent adverb (he turned round). Nothing about the letters r-o-u-n-d decides its class; the sentence decides, by assigning the word a job. The census therefore counts jobs, and it re-counts them every time a word changes employment.' },
  { kind: 'para', text: 'The census this book carries has nine classes: noun, verb, adjective, adverb, pronoun, preposition, conjunction, determiner and interjection. The count is honest about its own history. The traditional school census ran to eight \u2014 the list above without the determiner, which spent centuries folded into the adjectives. The modern reference grammars, and the usage pole this book leans on, pulled the little pointing words (the, a, this, my, some) out into a class of their own, because their job \u2014 opening a noun phrase and steering it \u2014 is genuinely different from describing. We teach nine and name the eight, so that whichever census a reader meets elsewhere, they know which wheel it is spinning.' },
  { kind: 'para', text: 'Raymond Murphy\u2019s grammar \u2014 the 145-unit intermediate register that has been this book\u2019s grammar pole since the ladder chapter \u2014 assumes this census as its entry condition: one point per unit, each point built from the parts of speech you are about to count. The census, in other words, is not trivia before the real lessons; it is the real lessons\u2019 alphabet. And the market picture below gives the census its field: every person, object, action and manner in that scene is a word waiting for its class.' },
  { kind: 'image', caption: 'The census field: every person, object, action and manner in this market is a word waiting for its class.', src: '/figures/english/eng-2-1-street-market.webp', alt: 'A watercolor street market with sellers, buyers, goods and actions \u2014 a field of words to classify' },
  { kind: 'para', text: 'Stand at the market picture\u2019s edge and read it as the census reads a sentence. There is a stall (noun), a seller who weighs (verb) ripe (adjective) oranges briskly (adverb); she (pronoun) stands into (preposition) her awning\u2019s shade; a child points and (conjunction) asks; the (determiner) baskets are stacked; and oh (interjection), the noise. One picture, nine classes, all employed at once. Every section that follows takes one spoke of the census wheel and walks it until the job is yours to spot.' },
  { kind: 'para', text: 'The census also teaches you HOW to read a new sentence, and the habit is worth naming before the sections begin. The working order is verbs first \u2014 the verb is the sentence\u2019s engine and everything else hangs off it \u2014 then the nouns that serve it as subject and object, then the staff: determiners opening noun phrases, adjectives dressing them, adverbs trimming the verb, prepositions chaining extra nouns into the frame, conjunctions doubling it. Two passes of that walk and almost any English sentence surrenders its plan. The census is not a poster to admire; it is a reading order to run.' },
  { kind: 'para', text: 'One spoke deserves an early appointment of its own: the determiner\u2019s drawer holds a sub-census the reader will meet in every line of this book \u2014 articles (a, an, the), demonstratives (this, that, these, those), possessives (my, your, her, our, their) and quantifiers (some, any, many, much, few). They look small and they behave small, but they are the FIRST word of almost every noun phrase in the language, and they are precisely the class whose promotion from the adjectives gave the modern census its ninth slot. Their deep craft \u2014 the article\u2019s the-a-zero arithmetic \u2014 is chapter 3\u2019s territory; here they need only their seats at the wheel.' },
  { kind: 'figure', caption: 'The nine-class census wheel: any sentence, counted by the job each word does \u2014 with the determiner marked as the newer class.', svg: svgCensusWheel },
  { kind: 'para', text: 'The wheel\u2019s last spoke earns a kind word before the sections begin. The interjection \u2014 oh!, ah!, well, ouch \u2014 is the census\u2019s footnote class: grammatically unemployed, emotionally overemployed. It attaches to no clause and answers to no rule; its whole job is to carry the speaker\u2019s pulse into the sentence. English keeps interjections at the sentence\u2019s edge (Oh, the market was closed; Well, we tried) precisely because they stand outside the grammar they interrupt. The census counts them honestly but briefly \u2014 nine classes, one of them a door-knock \u2014 and the reader who can smile at that honesty has already learned the census\u2019s deepest lesson: classes are jobs, and some jobs barely touch the machinery at all.' },
]

const b21Nouns: Block[] = [
  { kind: 'heading', text: 'The noun\u2019s five kinds' },
  { kind: 'para', text: 'Nouns are the census\u2019s largest class \u2014 the naming words \u2014 and the first sort to learn is their five kinds. The sort matters because each kind carries its own small laws: proper nouns keep their capitals, collectives negotiate singular and plural, abstracts refuse to be touched. The kinds are common, proper, abstract, concrete and collective, and the market scene supplies an example of each without leaving the frame: seller is common (a general name shared by a whole trade), Meera is proper (one particular seller\u2019s name, capitalised), honesty is abstract (a quality no hand can lift), onion is concrete (a thing the senses can meet), and the crowd at the stall is collective (many people counted as one unit).' },
  { kind: 'table', caption: 'The noun\u2019s five kinds with their tests \u2014 all five kinds appear in the market scene.', head: ['Kind', 'Names', 'The honest test'], rows: [
    ['Common', 'seller, market, basket', 'a general name for a class of things; no capital'],
    ['Proper', 'Meera, Delhi, Monday', 'one particular name; keeps its capital'],
    ['Abstract', 'honesty, patience, price', 'an idea or quality; the senses cannot meet it'],
    ['Concrete', 'onion, basket, coin', 'a thing the senses can meet'],
    ['Collective', 'crowd, team, bunch', 'many members counted as one unit'],
  ] },
  { kind: 'para', text: 'Beside the kinds sits the noun\u2019s most useful property: countability. A noun is countable when English is willing to number it \u2014 one onion, two onions, three baskets \u2014 and uncountable when it treats the stuff as a mass \u2014 rice, water, honesty, information. The quick test lives in the quantifiers: many pairs with countables (many baskets) and much pairs with uncountables (much rice). The property is worth learning early because it drives later machinery: the uncountables take singular verbs (the news IS good, never the news are good), and the deep census of English\u2019s uncountables \u2014 the furniture-information-advice family \u2014 is waiting in lesson 2.3, where it becomes an agreement trap.' },
  { kind: 'para', text: 'The kinds and the property do not compete; they describe different axes. Onion is concrete AND countable; rice is concrete AND uncountable; honesty is abstract AND uncountable. A learner who keeps the two axes apart stops asking the confused question (is honesty common or uncountable?) and starts asking the useful one (what job is this noun doing, and how does English number it?). The drills in lesson 2.4 will run exactly that question, and the census here is where its vocabulary comes from.' },
  { kind: 'para', text: 'The noun\u2019s plural craft rides the same drawer, and it is worth a census of its own. The regular plural is the -s machine with its two honest spellings: -s after most sounds (baskets, onions) and -es after the hissy ones (boxes, watches), with the consonant-y trading y for -ies (babies). A small museum of older plurals refuses the machine entirely \u2014 men, women, children, feet, teeth, mice \u2014 and a handful of -f nouns trade the f for -ves (leaves, shelves). None of this needs derivation; the plurals are vocabulary, and the census counts them as it finds them. The property to carry forward is the one already met: the UNCOUNTABLES simply do not board the plural machine at all, which is why their singular-verb law in 2.3 will come as no surprise.' },
  { kind: 'para', text: 'Proper nouns deserve their own honest sentence, because their one rule \u2014 keep the capital \u2014 is the rule learners break most quietly. Names of particular people (Meera), places (Delhi), days (Monday), months (March), languages (English) and brands all claim the capital; seasons and generic trades do not (summer, the market). The market scene gives the contrast in one glance: the seller is common, Meera is proper, and the capital letter is the only visible difference between them \u2014 a difference that carries no sound at all, only the census\u2019s stamp of particularity.' },
  { kind: 'callout', tone: 'warn', title: 'The countability trap', text: 'English sometimes counts uncountables through their containers: two coffees means two cups of coffee, and three sugars means three spoonfuls. The stuff stays uncountable; the container borrows the plural. Read two coffees as two cups, not as coffee changing its nature.' },
  { kind: 'para', text: 'One homophone guard closes the noun drawer before the pronouns begin: ITS versus IT\u2019S. The possessive its \u2014 the case-table cell \u2014 carries no apostrophe, exactly like his, hers, ours and theirs, which are likewise possessives without marks. It\u2019s with the apostrophe is ALWAYS the contraction of it is or it has. The test is substitution: if it is fits, write it\u2019s; if the sentence wants possession, write its. The confusion is so common that it has become a census exercise of its own, and the error log of 2.4 will meet it on day one.' },

]

const b21Pronouns: Block[] = [
  { kind: 'heading', text: 'The pronoun\u2019s seven persons, five cases' },
  { kind: 'para', text: 'Pronouns stand in for nouns so that speech need not repeat them \u2014 but their real craft is case: the form a pronoun wears depends on the JOB it is doing in its sentence. English declines its seven personal pronouns through five cases, and the whole system fits one honest table: seven persons (I, you, he, she, it, we, they) crossed with five columns (subject, object, possessive adjective, possessive pronoun, reflexive) makes thirty-five cells. The table below is that census. Learn it as a grid, not as a chant \u2014 the grid is what lets you repair a sentence, because every pronoun error is a cell chosen from the wrong column.' },
  { kind: 'figure', caption: 'The seven-person case table: 35 cells, with the two same-word traps and the her\u2013hers trap highlighted.', svg: svgCaseTable },
  { kind: 'para', text: 'Read the table\u2019s traps rather than its routine. The first trap is the polite blur of you: its subject cell and object cell hold the same word (you gave, gave you), so only the sentence\u2019s grammar tells them apart. The second trap is the doubled columns of his and its: the same little word fills both the possessive-adjective cell and the possessive-pronoun cell (his book; the book is his). The third trap is the one learners fall into most: her does NOT double. Her fills the possessive-adjective column (her book) while hers owns the pronoun column (the book is hers) \u2014 swap them and the sentence stumbles.' },
  { kind: 'callout', tone: 'warn', title: 'my and mine are not neighbours', text: 'The possessive-adjective column never stands alone: my book, your book, her book. The possessive-pronoun column always does: the book is mine, yours, hers. A test sentence: this is my pen and that is yours \u2014 my needs its noun, yours needs none.' },
  { kind: 'para', text: 'The reflexive column earns its own paragraph, because it does two honest jobs and one dishonest one. Reflexively, it bounces the action back to the doer (she taught herself; he hurt himself). Emphatically, it lays stress on a noun or pronoun (I did it myself). The dishonest job is the introduction slip \u2014 myself I am Ravi \u2014 which lesson 2.3 will correct with the rest of the Indian English census: the reflexive is never an introducer. Five columns, seven persons, three traps: the pronoun census is small enough to own in a week and sharp enough to repair sentences for life.' },
  { kind: 'para', text: 'The possessive-pronoun column keeps one more secret worth a line: the stand-alone five (mine, yours, his, hers, its, ours, theirs \u2014 the seven, honestly) can also ride the OF-phrase, and the pair of mine construction is its most graceful result. A friend of mine means one of my friends, but the of-version sounds like affection rather than arithmetic; a friend of ours, a play of hers, that temper of yours \u2014 the construction appears constantly in real speech and never once in a school list, which is exactly why the census records it. The case table is not only for repairs; it is the source of constructions a learner can adopt as whole phrases, cells combined by pattern rather than by rule.' },
]

const b21AdjAdv: Block[] = [
  { kind: 'heading', text: 'The adjective\u2013adverb axis' },
  { kind: 'para', text: 'Adjectives and adverbs are the census\u2019s describing pair, and they divide the work cleanly: an adjective dresses a NOUN (the ripe oranges), while an adverb dresses a verb, an adjective or another adverb (weighs briskly; truly ripe; very briskly). The axis between them is the -ly craft: most adjectives admit an adverbial partner by adding -ly (quick becomes quickly, careful becomes carefully). The craft has honest exceptions that the usage pole names: fast, hard, late and well are already adverbs without any ending \u2014 he runs fast, not fastly \u2014 and a few -ly words are adjectives all along (a friendly seller). Read the job, not the ending; the census\u2019s first law applies here too.' },
  { kind: 'para', text: 'The axis also carries the comparative machinery, and here the census becomes arithmetic you can trust. English builds comparatives and superlatives by three lanes. One-syllable adjectives take -er and -est: quick, quicker, quickest. Adjectives ending in -y trade the y for -ier and -iest: happy, happier, happiest. Longer adjectives refuse the endings and bring helpers instead: careful, more careful, most careful. The rule of thumb is syllable count \u2014 count the syllables first, then pick the lane \u2014 and the ladder figure below shows the three lanes climbing side by side.' },
  { kind: 'figure', caption: 'The adjective\u2013adverb axis with the three comparative lanes \u2014 quick, happy and careful each climbing by its own rule.', svg: svgCompLadder },
  { kind: 'para', text: 'Three irregulars refuse every lane and must simply be owned: good climbs better and best; bad climbs worse and worst; far climbs farther and farthest (with the honest note that further also lives in English and prefers the job of meaning additional \u2014 further questions \u2014 where farther prefers measurable distance). The trio is small, high-frequency and drillable, which makes it the ideal first catch for the error log that lesson 2.4 will build: a learner who logs worse and worst once rarely loses them again.' },
  { kind: 'para', text: 'The axis\u2019s last gift is a writing habit rather than a rule. Adjectives tell; adverbs often hedge. A sentence stacked with adjectives (the very big, extremely ripe, quite beautiful oranges) narrates its own uncertainty, while a well-chosen adverb moves the action (the seller weighed the oranges briskly and moved on). The census\u2019s lesson is not to fear either class but to notice which one a sentence is leaning on \u2014 the describing pair, more than any other, shows whether a writer is showing or merely telling.' },
  { kind: 'para', text: 'A quiet census within the census: adjectives queue in an ORDER, and English enforces it without ever announcing it. The native sequence runs opinion before size, size before age, age before colour, colour before origin, origin before the noun\u2019s material and purpose \u2014 a little bench (opinion-size-age-colour-origin-material-purpose) that the market scene obeys without trying: those lovely big new brown Indian wicker baskets. Learners who meet the bench as a chant acquire it in a week; the honest teaching point is smaller and stronger \u2014 English HAS a preferred order, your ear can learn it, and a wrong order is understood but instantly marked as foreign. The usage pole treats the order as convention; this census treats it as furniture worth knowing exists.' },
  { kind: 'para', text: 'Adverbs also answer a question the adjectives never face: WHERE DO I STAND? English gives the describing adverb three legal positions \u2014 mid (the seller briskly weighed the oranges), end (the seller weighed the oranges briskly) and front (Briskly, the seller weighed the oranges) \u2014 and the choice is a meaning dial, not a decoration. The mid position reads as neutral narration; the end leans weight onto the manner; the front announces a scene-change or a contrast. Frequency adverbs (always, often, never) obey their own stricter law and prefer the mid position before the main verb (she always arrives); the two habits together explain most adverb-placement corrections a learner will ever need. Placement, like everything else in the census, is read off the JOB, not off a memorised slot list.' },
  { kind: 'para', text: 'The adverb\u2019s own staff includes the degree words \u2014 very, quite, too, enough, almost \u2014 which are adverbs whose whole job is to tune ANOTHER describing word up or down. They are worth counting because they misbehave in two learnable ways: enough follows its adjective (ripe enough, not enough ripe), and too carries a complaint by default (too ripe means unacceptably ripe, not merely very). The degree words also refuse to tune verbs in standard English \u2014 very weighs is not English, while weighs very briskly is \u2014 which quietly reinforces the axis\u2019s first law: tune a verb with an adverb, tune an adjective with a degree word, and never confuse the two jobs.' },
]

const b21Prep: Block[] = [
  { kind: 'heading', text: 'The preposition\u2019s map' },
  { kind: 'para', text: 'Prepositions are the census\u2019s relation-words: small, frequent, and almost invisible until they are wrong. Their job is to build a relation between two things \u2014 where, when, or which way \u2014 and the map sorts the family\u2019s traffic into three regions. PLACE prepositions answer where (in the market, on the counter, under the awning, beside the stall). TIME prepositions answer when (before noon, after six, during the night, since Monday). MOVEMENT prepositions answer which way (into the stall, towards the bus, across the lane, past the lamps). Three families, one job: attach a thing to its position in space, time or motion.' },
  { kind: 'figure', caption: 'The preposition\u2019s three-family map: place answers where, time answers when, movement answers which way.', svg: svgPrepMap },
  { kind: 'para', text: 'The map\u2019s honest wrinkle is that the same little word can serve two regions and only the relation decides: in the market is place, in an hour is time; the word did not change \u2014 the question it answers did. That is why the census drills prepositions by phrase and not by word: a learner who owns in the morning, at night and on Monday as three whole phrases never has to parse the logic of English\u2019s time idioms, which even the usage pole treats as convention rather than system. Ownership by phrase, not by derivation, is the preposition craft.' },
  { kind: 'para', text: 'Prepositions also foreshadow this book\u2019s next chapter: the collocation register, where verb + preposition families (listen to, wait for, arrive at) and noun + preposition families (reason for, cause of) get their own honest census. The map here is the ground floor of that building. A reader who can sort any phrase into place, time or movement is already reading collocations with the right eye \u2014 asking not what the little word means in the abstract, but what relation this phrase is building.' },
  { kind: 'para', text: 'The preposition\u2019s phrase \u2014 the preposition plus its noun \u2014 is worth naming as a unit because it does two jobs beyond its map: it modifies nouns (the basket UNDER THE AWNING tells which basket) and it modifies verbs (weighed FOR THE BUYER tells for whom). That double employment makes prepositional phrases the sentence\u2019s most flexible staff: they attach anywhere, they chain (the ring ON HER finger IN the display), and they are the safe way to add detail without adding clauses. The reading habit they teach is bracketing \u2014 see the whole phrase as one block \u2014 and the habit pays off loudly in chapter 3, where longer sentences are built from exactly such blocks.' },
  { kind: 'callout', tone: 'insight', title: 'The preposition at the end', text: 'English happily ends clauses with prepositions \u2014 the stall I walked into, the buyer I weighed it for \u2014 and has for centuries; the old classroom ban (never end with a preposition) is folklore, not law. The census\u2019s advice: in formal writing prefer the fronted order where it reads smoothly, but never twist a sentence to avoid a natural ending.' },


]
const b21Conj: Block[] = [
  { kind: 'heading', text: 'The conjunction\u2019s joins' },
  { kind: 'para', text: 'Conjunctions are the census\u2019s joiners, and they come in two temperaments. The coordinating seven \u2014 for, and, nor, but, or, yet, so \u2014 join EQUALS: two words, two phrases, two clauses of the same rank, each partner keeping its dignity (the seller weighed and the buyer paid; ripe but expensive). The seven are few enough to memorise and frequent enough that every sentence you read rehearses them. Their job is balance: what one side of the conjunction can claim, the other side claims too.' },
  { kind: 'para', text: 'The subordinators bend instead of balance: because, although, when, if, while, since and their kin attach a dependent clause to a main one and announce the attachment\u2019s logic \u2014 cause with because, concession with although, time with when and while, condition with if. The difference in temperament matters in writing: coordination adds information at equal rank, while subordination decides what the sentence treats as foreground and what as support. A reader who feels that difference already writes better paragraphs without being told a single rule about them.' },
  { kind: 'para', text: 'A third joiner stands between the two temperaments and earns its honest census line: the conjunctive adverbs \u2014 however, therefore, moreover, meanwhile, otherwise \u2014 which join IDEAS but not clauses. They carry their own punctuation law: a full stop or semicolon before them, a comma after (the stall closed; however, the crowd stayed). Learners who splice with them \u2014 the stall closed, however the crowd stayed \u2014 commit the run-on that the usage chapter will one day drill; the census here merely seats them at the bench and records their punctuation signature. Three temperaments, then: coordinators balance equals, subordinators bend dependents, conjunctive adverbs comment between sentences.' },
  { kind: 'para', text: 'The joiner\u2019s bench also seats the correlative pairs \u2014 either...or, neither...nor, both...and, not only...but also \u2014 which are conjunctions that work in brace: one half stands before the first claim, the other half before the second, and the pair must wrap PARALLEL goods (either the seller or the buyer closes the stall; not only ripe but also cheap). The pairs matter to this chapter\u2019s arc for one forward-pointing reason: lesson 2.3\u2019s first agreement trap lives inside either...or, where the verb follows the NEARER subject and the pair becomes a grammar machine as well as a bridge. Meet them here as joiners; meet their arithmetic there.' },
  { kind: 'callout', tone: 'warn', title: 'so and because point opposite ways', text: 'The clause order encodes which side is the CLAIM and which the reason: because it rained, the market closed announces the cause first, while the market closed, because it rained presents the closing as the claim with the cause riding behind. Read the conjunction\u2019s direction, not just its presence \u2014 so waits for its result and because waits for its reason, and swapping the order changes what the sentence asserts.' },
  { kind: 'para', text: 'The census closes where lesson 1.3 began, and the two lessons now hold each other. That chapter built the sentence\u2019s frame \u2014 subject, verb, object \u2014 and priced English\u2019s word order against the world\u2019s: 488 of 1,376 documented languages (35.47 percent) put subject, verb, object in that order, the census of the World Atlas of Language Structures records, while 564 (40.99 percent) prefer subject, object, verb and a tail of smaller families trail behind. This chapter has filled that frame\u2019s slots with named tenants: the nouns that sit in the subject and object chairs, the verb that runs the predicate, the census\u2019s seven other classes staffing everything else. A sentence, met again after the census, is no longer a stream of words; it is a filled form, and every slot has a name.' },
  { kind: 'para', text: 'One reading habit carries the whole census home. When a sentence resists you, do not reread it harder \u2014 census it: find the verb (the engine), find its subject and object (the frame 1.3 built), then bracket every prepositional phrase and leftover describing word. A sentence that looked like a stream becomes a filled form with labelled slots, and the resistance usually dissolves into a single hard phrase you can look up. This is the census\u2019s quiet promise: it does not merely name the classes; it hands you a repair order for every sentence you will ever meet.' },
  { kind: 'callout', tone: 'insight', title: 'What the census buys', text: 'Every rule in the rest of this book names a census class: the tense engine drives verbs, the voice swap promotes objects, the agreement traps guard verbs against their subjects. Own the nine classes and every later lesson arrives with its vocabulary already paid for.' },
]

const b21Terms: Block[] = [
  { kind: 'terms', items: [
    { term: 'Word class (part of speech)', def: 'the JOB a word does in its sentence \u2014 noun, verb, adjective, adverb, pronoun, preposition, conjunction, determiner or interjection; decided by the sentence, never by the word\u2019s shape.' },
    { term: 'Determiner', def: 'the newer ninth class: the little steering words (the, a, this, my, some) that open a noun phrase; the traditional census folded them into adjectives.' },
    { term: 'Collective noun', def: 'a noun that counts many members as one unit (crowd, team, bunch); it negotiates singular and plural agreement, the subject of lesson 2.3\u2019s traps.' },
    { term: 'Countability', def: 'a noun\u2019s property, not a kind: countable nouns take many and numbers; uncountables take much and singular verbs.' },
    { term: 'Case', def: 'the form a pronoun wears by job; English declines seven persons through five cases \u2014 subject, object, possessive adjective, possessive pronoun, reflexive \u2014 thirty-five cells in all.' },
    { term: 'Comparative', def: 'the form that weighs two things, built by three lanes (quicker, happier, more careful) with three irregulars to own (better, worse, farther).' },
    { term: 'Preposition', def: 'a relation-word building where, when or which way; owned best by phrase (in the morning, at night, on Monday), not by derivation.' },
    { term: 'Coordinator', def: 'one of the seven equal-rank joiners (for, and, nor, but, or, yet, so); its partner temperament, the subordinator, attaches a dependent clause and announces the logic.' },
  ] },
]

const b21Quiz: Block[] = [
  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'In "The bow rounds the ends", the word ROUND is which class \u2014 and by what evidence?',
      options: ['A noun, because it names a shape', 'An adjective, because it looks like one', 'A preposition, because it is a short word', 'A verb, because it takes the object "the ends" and carries the action'],
      answer: 3,
      explain: 'The census counts JOBS, not shapes: here "round" carries the sentence\u2019s action and takes the object "the ends", which is exactly what a verb does. The noun reading (a round of applause) and the adjective reading (a round table) belong to other sentences; and no class is decided by being short.' },
    { q: 'In the market scene, the CROWD at the stall is which kind of noun?',
      options: ['Collective \u2014 many people counted as one unit', 'Abstract \u2014 because a crowd cannot be touched', 'Proper \u2014 because it names a particular group', 'Common \u2014 and nothing more needs saying'],
      answer: 0,
      explain: 'A crowd is many members counted as one unit, which is the collective definition; it will negotiate singular and plural agreement in lesson 2.3. It is also concrete (the senses can meet it) and common (no capital), but the kind the question asks about \u2014 the one that changes grammar \u2014 is collective.' },
    { q: 'In "This pen is MINE", the word MINE fills which cell of the case table?',
      options: ['The possessive-adjective cell, like "my"', 'The object cell, like "me"', 'The possessive-pronoun cell \u2014 it stands alone, needing no noun after it', 'The reflexive cell, like "myself"'],
      answer: 2,
      explain: '"Mine" owns the possessive-PRONOUN column: it stands alone ("the pen is mine"), while the possessive adjective "my" must be followed by its noun ("my pen"). The paired cells mine/my are the table\u2019s cleanest illustration of why the two columns exist.' },
    { q: 'HAPPY climbs its comparative ladder by which lane?',
      options: ['The longer-word lane: more happy, most happy', 'The -y lane: trade the y for -ier and -iest \u2014 happier, happiest', 'The one-syllable lane: happyer, happyest', 'It is irregular: good climbs better, so happy climbs batter'],
      answer: 1,
      explain: 'Happy ends in -y, so the -y lane applies: drop the y, add -ier and -iest \u2014 happier, happiest. The more/most lane is for longer words like careful; the -er/-est spelling of the one-syllable lane would produce a wrong form; and happy is regular, not one of the three irregulars.' },
    { q: 'The choice between MUCH and MANY tests which property of a noun?',
      options: ['The noun\u2019s size \u2014 much for big amounts', 'The noun\u2019s kind \u2014 much for abstract nouns only', 'Countability \u2014 much pairs with uncountables, many with countables', 'The noun\u2019s formality \u2014 much for written English'],
      answer: 2,
      explain: 'Much and many are the countability test: many baskets (countable, numberable) versus much rice (uncountable, a mass). Size, abstractness and formality all mispredict \u2014 much patience and much luggage are small and formal-neutral. The property, not the sense, decides.' },
  ] },
]

const b21Ex: Block[] = [
  { kind: 'exercises', title: 'Practice', sets: [
    { level: 'L1', questions: [
      { q: 'The census warm-up \u2014 classify each word from the market scene into its class: stall, weighs, ripe, briskly, she, into, and, the, oh.',
        solution: ['Split \u2014 read each word\u2019s job in its phrase, not its shape; say the job aloud in a question if unsure (names a thing? carries an action? tells how?).', 'Take \u2014 stall names a thing (noun); weighs carries the action (verb); ripe dresses a noun (adjective).', 'Take \u2014 briskly tells HOW the weighing goes (adverb); she stands in for the seller (pronoun); into builds a place relation (preposition).', 'Take \u2014 the small words earn their seats by the same test: the steers a noun phrase (determiner), and joins equals (conjunction), oh! bursts free of the grammar (interjection).', 'Check \u2014 nine words offered, nine classes returned, one job each \u2014 and no word was classified by its spelling.', 'Hence \u2014 the nine classes all appear in one market breath: noun, verb, adjective, adverb, pronoun, preposition, conjunction, determiner, interjection.'],
        answer: 'noun, verb, adjective, adverb, pronoun, preposition, conjunction, determiner, interjection \u2014 one of each' },
    ] },
    { level: 'L2', questions: [
      { q: 'The sentence census \u2014 count every word of "She quickly weighed the ripe oranges for the buyer" class by class.',
        solution: ['Split \u2014 the census works best in passes: nouns and verbs first, then the staff.', 'Take \u2014 She is a subject pronoun; weighed is the verb; oranges is the object noun.', 'Take \u2014 quickly tells how the weighing went (adverb); the opens each noun phrase (determiner, twice); ripe dresses oranges (adjective).', 'Check \u2014 for builds the beneficiary relation (preposition); buyer is its noun (noun).', 'Hence \u2014 nine words, eight classes employed, one census complete: the workbench below shows the count colour-coded.'],
        figures: [{ caption: 'The sentence-census workbench: each word of the counted sentence parked in its class lane.', svg: eng2ASvg(660, 300, 'The sentence She quickly weighed the ripe oranges for the buyer with each word colour-coded into its class lane', [
          eng2ABox(15, 15, 630, 270, 'none', c21.teal, 12),
          eng2AT(330, 45, 'THE SENTENCE, COUNTED \u2014 CLASS BY CLASS', 13.5, c21.tealInk, 'middle', '700'),
          eng2ABox(30, 66, 90, 56, c21.paper, c21.green, 6), eng2AT(75, 92, 'She', 12.5, c21.ink, 'middle', '700'), eng2AT(75, 110, 'pronoun', 10, c21.tealInk),
          eng2ABox(128, 66, 110, 56, c21.paper, c21.green, 6), eng2AT(183, 92, 'quickly', 12.5, c21.ink, 'middle', '700'), eng2AT(183, 110, 'adverb', 10, c21.tealInk),
          eng2ABox(246, 66, 104, 56, c21.paper, c21.green, 6), eng2AT(298, 92, 'weighed', 12.5, c21.ink, 'middle', '700'), eng2AT(298, 110, 'verb', 10, c21.tealInk),
          eng2ABox(358, 66, 66, 56, c21.panel, c21.amber, 6), eng2AT(391, 92, 'the', 12.5, c21.ink, 'middle', '700'), eng2AT(391, 110, 'determiner', 9.5, c21.amber),
          eng2ABox(432, 66, 70, 56, c21.paper, c21.green, 6), eng2AT(467, 92, 'ripe', 12.5, c21.ink, 'middle', '700'), eng2AT(467, 110, 'adjective', 10, c21.tealInk),
          eng2ABox(510, 66, 110, 56, c21.paper, c21.green, 6), eng2AT(565, 92, 'oranges', 12.5, c21.ink, 'middle', '700'), eng2AT(565, 110, 'noun', 10, c21.tealInk),
          eng2ABox(30, 140, 70, 56, c21.paper, c21.green, 6), eng2AT(65, 166, 'for', 12.5, c21.ink, 'middle', '700'), eng2AT(65, 184, 'preposition', 9.5, c21.tealInk),
          eng2ABox(108, 140, 66, 56, c21.panel, c21.amber, 6), eng2AT(141, 166, 'the', 12.5, c21.ink, 'middle', '700'), eng2AT(141, 184, 'determiner', 9.5, c21.amber),
          eng2ABox(182, 140, 84, 56, c21.paper, c21.green, 6), eng2AT(224, 166, 'buyer', 12.5, c21.ink, 'middle', '700'), eng2AT(224, 184, 'noun', 10, c21.tealInk),
          eng2AT(330, 232, 'eight classes in nine words \u2014 only the interjection stayed home', 11.5, c21.tealInk),
          eng2AT(330, 258, 'every slot of the SVO frame is staffed by a named census class', 11, c21.ink),
        ]) }],
        answer: 'she (pronoun), quickly (adverb), weighed (verb), the (determiner), ripe (adjective), oranges (noun), for (preposition), the (determiner), buyer (noun)' },
    ] },
    { level: 'L3', questions: [
      { q: 'The case repair \u2014 three pronoun cells were chosen from the wrong column: "Meera gave the book to my sister and I", "The basket is her", "They hurt theirselves". Repair each and name the correct cell.',
        solution: ['Split \u2014 every pronoun error is a cell picked from the wrong column; find the JOB, then find the cell.', 'Take \u2014 "to my sister and I": after the preposition "to", the pronoun is an OBJECT, so "I" must wear its object form: to my sister and me.', 'Take \u2014 "The basket is her": standing alone after the verb, the pronoun is a possessive PRONOUN, so her becomes hers \u2014 the trap the case table highlights.', 'Take \u2014 "They hurt theirselves": the reflexive column holds themselves, not theirselves \u2014 the reflexive is an irregular cell, not a build-your-own.', 'Hence \u2014 the repaired census: to my sister and me (object cell), the basket is hers (possessive-pronoun cell), they hurt themselves (reflexive cell).'],
        figures: [{ caption: 'The case-table repair: the three misused cells crossed and the correct column cells filled.', svg: eng2ASvg(660, 280, 'Three pronoun cell repairs with the wrong form crossed and the correct column filled', [
          eng2ABox(15, 15, 630, 250, 'none', c21.teal, 12),
          eng2AT(330, 44, 'THE CASE REPAIRS \u2014 WRONG CELL CROSSED, RIGHT CELL FILLED', 12.5, c21.tealInk, 'middle', '700'),
          eng2ALine(45, 58, 615, 58, c21.sep, 2),
          eng2AT(60, 84, 'to my sister and I', 12, c21.red, 'start'), eng2ALine(60, 78, 200, 78, c21.red, 2),
          eng2AT(240, 84, '\u2192', 14, c21.amber), eng2AT(280, 84, 'to my sister and me', 12, c21.green, 'start'), eng2AT(480, 84, 'OBJECT cell', 10.5, c21.tealInk, 'start', '700'),
          eng2AT(60, 128, 'The basket is her', 12, c21.red, 'start'), eng2ALine(60, 122, 205, 122, c21.red, 2),
          eng2AT(240, 128, '\u2192', 14, c21.amber), eng2AT(280, 128, 'The basket is hers', 12, c21.green, 'start'), eng2AT(480, 128, 'POSS. PRON cell', 10.5, c21.tealInk, 'start', '700'),
          eng2AT(60, 172, 'They hurt theirselves', 12, c21.red, 'start'), eng2ALine(60, 166, 230, 166, c21.red, 2),
          eng2AT(240, 172, '\u2192', 14, c21.amber), eng2AT(280, 172, 'They hurt themselves', 12, c21.green, 'start'), eng2AT(480, 172, 'REFLEXIVE cell', 10.5, c21.tealInk, 'start', '700'),
          eng2AT(330, 216, 'the job decides the cell \u2014 the table has all 35 answers', 11.5, c21.tealInk),
          eng2AT(330, 240, 'her vs hers: the highlighted trap of the seven-person census', 11, c21.ink),
        ]) }],
        answer: 'to my sister and me (object) \u00b7 the basket is hers (possessive pronoun) \u00b7 they hurt themselves (reflexive)' },
    ] },
    { level: 'L4', questions: [
      { q: 'The comparative build \u2014 send four adjectives down their lanes: quick, happy, careful, dangerous. Name each lane and give both the comparative and the superlative.',
        solution: ['Split \u2014 count the syllables first, then pick the lane.', 'Take \u2014 quick is one syllable, so the -er/-est lane: quicker, quickest.', 'Take \u2014 happy ends in -y, so the -y lane trades y for -ier/-iest: happier, happiest.', 'Take \u2014 careful and dangerous are longer words, so the helper lane: more careful, most careful; more dangerous, most dangerous.', 'Check \u2014 no lane-jumping: more quicker and carefuller are the two classic wrong turns the lanes exist to prevent.', 'Hence \u2014 the ladder figure below places all four climbs; the irregular trio (good, bad, far) never enters these lanes at all.'],
        figures: [{ caption: 'The comparative ladder re-drawn with this exercise\u2019s four adjectives placed on their lanes.', svg: eng2ASvg(660, 300, 'Four adjectives placed on their comparative lanes with the comparative and superlative forms', [
          eng2ABox(15, 15, 630, 270, 'none', c21.teal, 12),
          eng2AT(330, 44, 'THE FOUR CLIMBS, EACH ON ITS OWN LANE', 12.5, c21.tealInk, 'middle', '700'),
          eng2AT(70, 80, 'LANE 1 (-er/-est)', 11, c21.ink, 'start', '700'), eng2AT(70, 104, 'quick \u2192 quicker \u2192 quickest', 12, c21.green, 'start'),
          eng2AT(70, 150, 'LANE 2 (-ier/-iest)', 11, c21.ink, 'start', '700'), eng2AT(70, 174, 'happy \u2192 happier \u2192 happiest', 12, c21.green, 'start'),
          eng2AT(70, 220, 'LANE 3 (more/most)', 11, c21.ink, 'start', '700'), eng2AT(70, 244, 'careful \u2192 more careful \u2192 most careful', 12, c21.green, 'start'),
          eng2AT(400, 80, 'LANE 3 again', 11, c21.ink, 'start', '700'), eng2AT(400, 104, 'dangerous \u2192 more dangerous \u2192 most dangerous', 12, c21.green, 'start'),
          eng2ABox(400, 140, 220, 60, c21.panel, c21.orange, 8),
          eng2AT(510, 162, 'NEVER MIXED', 11.5, c21.orange, 'middle', '700'),
          eng2AT(510, 182, 'more quicker \u00b7 carefuller', 11.5, c21.red),
          eng2AT(330, 256, 'count syllables first \u2014 the lane follows the count', 11.5, c21.tealInk),
        ]) }],
        answer: 'quicker/quickest \u00b7 happier/happiest \u00b7 more careful/most careful \u00b7 more dangerous/most dangerous' },
    ] },
    { level: 'L5', questions: [
      { q: 'The preposition sort \u2014 six phrases into the three families: under the awning, since Monday, across the lane, during the night, beside the stall, towards the bus.',
        solution: ['Split \u2014 ask each phrase the map\u2019s three questions: where? when? which way? The question, not the little word, assigns the family.', 'Take \u2014 under the awning and beside the stall answer where: PLACE \u2014 both pin a thing to a spot that could be pointed at.', 'Take \u2014 since Monday and during the night answer when: TIME \u2014 both ride the clock, one counting from a start, one spanning a stretch.', 'Take \u2014 across the lane and towards the bus answer which way: MOVEMENT \u2014 both draw a path rather than a parking place.', 'Check \u2014 no phrase answers two questions here, but remember the honest wrinkle: in the market (place) and in an hour (time) share a word and split a family.', 'Hence \u2014 two place, two time, two movement \u2014 the map holds all six without strain, and every sort after this one goes faster.'],
        answer: 'place: under the awning, beside the stall \u00b7 time: since Monday, during the night \u00b7 movement: across the lane, towards the bus' },
    ] },
    { level: 'L6', questions: [
      { q: 'Essay \u2014 "Count before you drill." Defend the census-first method: why does a learner who owns the nine classes, the 35 pronoun cells and the three comparative lanes drill faster and better than one who starts with rules alone? Use lesson 1.3\u2019s SVO frame, the market picture and one honest limit of the argument.',
        solution: ['Split \u2014 the claim has two halves: the census buys vocabulary for every later rule, and it buys error-reading power immediately.', 'Take \u2014 the SVO frame of 1.3 gave the sentence its slots; the census names the tenants of every slot. A rule like "the object takes the object case" is unreadable without the noun-pronoun vocabulary the census supplies \u2014 after it, the same rule is one glance at the 35-cell table.', 'Take \u2014 the market picture showed the method\u2019s daily payoff: nine classes counted in one breath of real language, which means every sentence a learner meets becomes drillable inventory at no extra cost.', 'Take \u2014 the drills themselves sharpen: spot-the-error (2.4\u2019s first form) is precisely a census walk \u2014 which cell, which lane, which class does this job? \u2014 so census-first is also drill-first, just quieter.', 'Concede \u2014 the honest limit: counting is not producing. A learner can own all 35 cells and still hesitate mid-speech; fluency needs the input engine of 1.4 running alongside the census, not instead of it.', 'Hence \u2014 count before you drill, because the census is the grammar\u2019s own alphabet: every rule this book prints is written in it.'],
        answer: 'census-first: the nine classes and the 35 cells turn every later rule into a lookup and every sentence into drillable inventory \u2014 with the honest limit that counting builds accuracy, not fluency' },
    ] },
  ] },
]

const b21Close: Block[] = [
  { kind: 'para', text: 'The census stands counted: nine classes on the wheel, five kinds in the noun\u2019s drawer, thirty-five cells in the pronoun\u2019s table, three lanes on the comparative ladder, three families on the preposition\u2019s map, seven coordinators on the joiner\u2019s bench. With the inventory in hand, the engine room\u2019s biggest machine is next. Lesson 2.2, The Twelve Tenses Built, takes the verb \u2014 the census\u2019s busiest class \u2014 and multiplies its three times by its four aspects into the twelve cells that carry every story English can tell; the same build-not-memorize method that just counted the census will assemble the grid.' },
]

export const lessonEng201: Lesson = {
  id: 'eng-parts-of-speech-census',
  number: '2.1',
  title: 'The Parts of Speech Census',
  concepts: ['parts of speech', 'word classes', 'noun kinds', 'countability', 'pronoun cases', 'adjective-adverb axis', 'preposition families', 'conjunctions'],
  objectives: [
    'Run the nine-class census over any sentence you meet',
    'Sort nouns into their five kinds and test countability with much/many',
    'Decline the seven personal pronouns through five cases (35 cells) and repair case errors',
    'Walk the adjective-adverb axis and build comparatives by the three lanes',
    'Map prepositions into place, time and movement families',
    'Join clauses with the seven coordinators and the common subordinators',
  ],
  sources: ['murphy-egu-5e', 'swan-peu', 'wals-81a', 'cefr-coe-table1'],
  blocks: [...b21Open, ...b21Nouns, ...b21Pronouns, ...b21AdjAdv, ...b21Prep, ...b21Conj, ...b21Terms, ...b21Quiz, ...b21Ex, ...b21Close],
}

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

const c21c = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f21c = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const eng2CT = (x: number, y: number, s: string, size = 13, color = c21c.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f21c}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const eng2CBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const eng2CLine = (x1: number, y1: number, x2: number, y2: number, color = c21c.ink, w = 1.5): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"/>`
const eng2CDot = (cx: number, cy: number, r: number, fill: string): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`
const eng2CSvg = (w: number, h: number, label: string, parts: string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${parts.join('')}</svg>`

/* F1 — the active<->passive swap bench */
const svgSwapDiagram = eng2CSvg(680, 340, 'The active to passive swap bench: the object slides into the subject chair, be carries the tense, the by-phrase waits as an optional coach', [
  eng2CBox(10, 10, 660, 320, 'none', c21c.teal, 12),
  eng2CT(340, 42, 'THE SWAP BENCH \u2014 ACTIVE LEFT, PASSIVE RIGHT', 14, c21c.tealInk, 'middle', '700'),
  /* active bench */
  eng2CBox(40, 80, 180, 60, c21c.paper, c21c.green, 8), eng2CT(130, 106, 'SUBJECT', 12, c21c.ink, 'middle', '700'), eng2CT(130, 126, 'the rider', 12, c21c.tealInk),
  eng2CBox(230, 80, 150, 60, c21c.paper, c21c.green, 8), eng2CT(305, 106, 'VERB', 12, c21c.ink, 'middle', '700'), eng2CT(305, 126, 'delivered', 12, c21c.tealInk),
  eng2CBox(390, 80, 180, 60, c21c.paper, c21c.green, 8), eng2CT(480, 106, 'OBJECT', 12, c21c.ink, 'middle', '700'), eng2CT(480, 126, 'the parcel', 12, c21c.tealInk),
  eng2CT(120, 200, 'ACTIVE \u2014 the doer owns the sentence', 10.5, c21c.ink),
  /* the promotion arrow */
  eng2CLine(480, 148, 130, 218, c21c.orange, 2.5), eng2CT(575, 182, 'the object slides', 11, c21c.orange),
  eng2CT(575, 199, 'into the subject\u2019s chair', 11, c21c.orange),
  /* passive bench */
  eng2CBox(40, 224, 180, 60, c21c.panel, c21c.orange, 8), eng2CT(130, 250, 'SUBJECT (was object)', 10.5, c21c.orange, 'middle', '700'), eng2CT(130, 270, 'the parcel', 12, c21c.orange),
  eng2CBox(230, 224, 150, 60, c21c.panel, c21c.orange, 8), eng2CT(305, 250, 'BE + PP', 12, c21c.orange, 'middle', '700'), eng2CT(305, 270, 'was delivered', 12, c21c.orange),
  eng2CBox(390, 224, 180, 60, c21c.paper, c21c.sep, 8), eng2CT(480, 250, 'BY-PHRASE (optional)', 10.5, c21c.tealInk, 'middle', '700'), eng2CT(480, 270, '(by the rider)', 12, c21c.tealInk),
  eng2CT(310, 306, 'PASSIVE \u2014 be carries the tense; the participle never changes', 11.5, c21c.ink),
])

/* F2 — the be-conjugation passive grid */
const svgPassiveGrid = eng2CSvg(700, 420, 'The passive across eight tense cells with the exact be plus participle strings, tinted by time', [
  eng2CBox(10, 10, 680, 400, 'none', c21c.teal, 12),
  eng2CT(350, 42, 'BE CONJUGATES, THE PARTICIPLE NEVER CHANGES', 13.5, c21c.tealInk, 'middle', '700'),
  eng2CT(350, 62, 'the passive across eight cells of 2.2\u2019s grid', 11.5, c21c.ink),
  eng2CT(120, 92, 'PAST', 12, c21c.ink, 'middle', '700'), eng2CT(390, 92, 'PRESENT', 12, c21c.ink, 'middle', '700'), eng2CT(580, 92, 'FUTURE', 12, c21c.ink, 'middle', '700'),
  eng2CBox(30, 104, 640, 88, c21c.paper, c21c.sep, 8),
  eng2CT(150, 130, 'simple: was/were + pp', 12), eng2CT(150, 150, 'the parcel was delivered', 10.5, c21c.tealInk),
  eng2CT(430, 130, 'continuous: am/is/are being + pp', 11.5), eng2CT(430, 150, 'the parcel is being delivered', 10.5, c21c.tealInk),
  eng2CBox(30, 200, 640, 88, c21c.panel, c21c.sep, 8),
  eng2CT(150, 226, 'perfect: has/have been + pp', 12), eng2CT(150, 246, 'the parcel has been delivered', 10.5, c21c.tealInk),
  eng2CT(430, 226, 'past perfect: had been + pp', 12), eng2CT(430, 246, 'the parcel had been delivered', 10.5, c21c.tealInk),
  eng2CBox(30, 296, 640, 88, c21c.panel2, c21c.sep, 8),
  eng2CT(150, 322, 'future: will be + pp', 12), eng2CT(150, 342, 'the parcel will be delivered', 10.5, c21c.tealInk),
  eng2CT(430, 322, 'future perfect: will have been + pp', 11.5), eng2CT(430, 342, 'the parcel will have been delivered', 10.5, c21c.tealInk),
  eng2CT(350, 398, 'eight strings, one participle \u2014 the whole passive supply chain', 11.5, c21c.tealInk),
])

/* F3 — the nearest-wins agreement tree */
const svgNearestTree = eng2CSvg(660, 340, 'The nearest-wins tree for either-or sentences: the verb agrees with the nearer subject', [
  eng2CBox(10, 10, 640, 320, 'none', c21c.teal, 12),
  eng2CT(330, 42, 'NEAREST-WINS \u2014 THE EITHER/OR LAW', 14, c21c.tealInk, 'middle', '700'),
  eng2CBox(240, 70, 180, 40, c21c.paper, c21c.green, 8), eng2CT(330, 95, 'EITHER \u00b7\u00b7\u00b7 OR \u00b7\u00b7\u00b7', 12.5, c21c.ink, 'middle', '700'),
  eng2CLine(330, 110, 170, 150, c21c.mid, 1.5), eng2CLine(330, 110, 490, 150, c21c.mid, 1.5),
  eng2CBox(60, 150, 260, 120, c21c.paper, c21c.sep, 8),
  eng2CT(190, 176, 'Either the seller or his sons', 11.5), eng2CT(190, 198, 'OPENS the stall at dawn.', 11.5, c21c.green, 'middle', '700'),
  eng2CT(190, 228, 'the nearer subject is', 10.5, c21c.tealInk), eng2CT(190, 246, 'PLURAL \u2192 plural verb', 10.5, c21c.tealInk),
  eng2CBox(340, 150, 260, 120, c21c.paper, c21c.sep, 8),
  eng2CT(470, 176, 'Either his sons or the seller', 11.5), eng2CT(470, 198, 'OPENS the stall at dawn.', 11.5, c21c.green, 'middle', '700'),
  eng2CT(470, 228, 'the nearer subject is', 10.5, c21c.tealInk), eng2CT(470, 246, 'SINGULAR \u2192 singular verb', 10.5, c21c.tealInk),
  eng2CT(330, 302, 'same sentence, two orders, two verbs \u2014 the verb\u2019s eye is on the NEARER noun', 11.5, c21c.tealInk),
])

const svgUncountRows = (() => {
  const jars = ['furniture', 'information', 'advice', 'news', 'luggage', 'equipment']
  const pos = [[70, 110], [280, 110], [490, 110], [70, 200], [280, 200], [490, 200]]
  const parts: string[] = [
    eng2CBox(10, 10, 640, 310, 'none', c21c.teal, 12),
    eng2CT(330, 42, 'THE UNCOUNTABLES \u2014 SIX SEALED JARS', 14, c21c.tealInk, 'middle', '700'),
    eng2CT(330, 62, 'always singular \u00b7 no plural \u00b7 much (not many) \u00b7 a singular verb', 11.5, c21c.amber),
  ]
  jars.forEach((name, i) => {
    const [x, y] = pos[i]
    parts.push(eng2CBox(x - 60, y, 120, 62, c21c.panel, c21c.orange, 30))
    parts.push(eng2CT(x, y + 26, name.toUpperCase(), 11.5, c21c.orange, 'middle', '700'))
    parts.push(eng2CLine(x - 40, y, x - 40, y - 8, c21c.teal, 2), eng2CLine(x + 40, y, x + 40, y - 8, c21c.teal, 2), eng2CLine(x - 40, y - 8, x + 40, y - 8, c21c.teal, 2))
  })
  parts.push(eng2CT(160, 296, 'much furniture \u00b7 much advice \u00b7 the news IS good', 11.5, c21c.green, 'middle', '700'))
  parts.push(eng2CT(330, 296, ' ', 8))
  parts.push(eng2CT(500, 296, 'never: furnitures \u00b7 many advices', 11.5, c21c.red, 'middle', '700'))
  return eng2CSvg(660, 330, 'Six uncountable nouns drawn as sealed jars with the much and singular-verb laws beneath', parts)
})()

const b23Open: Block[] = [
  { kind: 'heading', text: 'Two machines, one guard-rail' },
  { kind: 'para', text: 'The engine room\u2019s remaining floor holds two machines that work the same twelve cells of lesson 2.2 from opposite directions, and one guard-rail that keeps every machine honest. The first machine is the VOICE: every English sentence chooses between watching the doer act (the active voice) and watching the deed arrive (the passive voice), and the swap between the two is one of the language\u2019s most elegant pieces of grammar. The second machine is the AGREEMENT check \u2014 the small, relentless law that the verb\u2019s ending must answer its true subject \u2014 and its traps are where intermediate learners lose the marks the CEFR\u2019s grammatical-control row prices. This lesson builds both machines and walks the traps with the census of 2.1 in hand.' },
  { kind: 'para', text: 'The parcel picture below is the passive\u2019s whole argument in one frame: the parcel IS on the mat, the rider is already walking away, and the sentence the scene begs for \u2014 the parcel was delivered \u2014 says nothing about who carried it. That nothing is the passive\u2019s gift. English lets a sentence put the DONE-NESS first and the DOER second, or leave the doer out entirely, and this lesson\u2019s first craft is learning when that swap serves the truth and when it hides in it. The voice is a tool, not a fault \u2014 the essay exercise will defend exactly that.' },
  { kind: 'para', text: 'The lesson\u2019s map, before the machines start: the voice section builds the swap craft \u2014 three moves, the eight be-strings, the four honest jobs and the fog warning; the agreement section walks the guard-rail\u2019s five traps \u2014 nearest-wins, the one-of sandwich, the every- family, the collective\u2019s honest wobble, countability\u2019s sealed jars \u2014 and adds the phrase-mask, the there-is frames and the compound-subject laws that complete the set; the Indian English census closes the lesson with six named-and-repaired slips. Two of the traps are 2.1 vocabulary returning with teeth (the collective noun, the uncountables), and every cure in the lesson is drillable by the four drill forms that 2.4 will run. Read the machines as one system: the voice rearranges the grid\u2019s furniture; the agreement keeps the grid\u2019s wiring honest.' },
  { kind: 'para', text: 'The lesson\u2019s map, before the machines start: the voice section builds the swap craft (three moves, the eight be-strings, the four honest jobs, the fog warning); the agreement section walks the guard-rail\u2019s five traps \u2014 nearest-wins, the one-of sandwich, the every- family, the collective\u2019s honest wobble, countability\u2019s sealed jars \u2014 and adds the phrase-mask and there-is laws that complete the set; the Indian English census closes the lesson with six named-and-repaired slips and the affectionate register the topic deserves. Two of the traps are 2.1 vocabulary returning with teeth (the collective noun, the uncountables); all five are the errors the CEFR\u2019s B2 control row prices most directly. Everything the lesson teaches is drillable by the forms 2.4 will run.' },
  { kind: 'image', caption: 'Done-ness over doer: the parcel is on the mat, the rider already walking away \u2014 the passive\u2019s picture.', src: '/figures/english/eng-2-3-delivered-parcel.webp', alt: 'A watercolor doorstep: a plain string-tied parcel on the mat, the delivery rider walking away, the door ajar' },
]

const b23Voice: Block[] = [
  { kind: 'heading', text: 'The voice\u2019s swap craft' },
  { kind: 'para', text: 'The swap itself is three moves, and the bench figure below walks them. Move one: the OBJECT of the active sentence is promoted into the subject\u2019s chair \u2014 in the rider delivered the parcel, the parcel steps forward. Move two: the verb is rebuilt as BE + PAST PARTICIPLE, with be carrying the tense \u2014 was delivered, where was is 2.2\u2019s be-form doing 2.2\u2019s work. Move three: the old subject is demoted to an optional by-phrase \u2014 by the rider \u2014 which the sentence may keep for credit or drop entirely. Three moves, and the sentence\u2019s spotlight has moved from the doer to the deed without changing a single fact.' },
  { kind: 'figure', caption: 'The swap bench: the object slides into the subject\u2019s chair, be carries the tense, the by-phrase waits as an optional coach.', svg: svgSwapDiagram },
  { kind: 'para', text: 'The craft\u2019s deepest point hides in move two: because BE carries the tense, the passive can ride ANY cell of 2.2\u2019s grid \u2014 the participle never changes, only be conjugates. The parcel was delivered (past simple), is being delivered (present continuous), has been delivered (present perfect), will be delivered (future simple), had been delivered (past perfect), will have been delivered (future perfect) \u2014 eight strings cover the passive\u2019s working range, and every one of them is a 2.2 auxiliary set wearing the same participle. A learner who built the grid owns the passive\u2019s whole supply chain already; the figure below lays the eight strings out in their rows.' },
  { kind: 'para', text: 'The by-phrase deserves its own craft note because it is the passive\u2019s honesty dial. Keeping it gives credit where credit is due \u2014 the symphony was conducted by Meera (a credit worth naming); dropping it leaves the deed alone \u2014 the symphony was conducted beautifully (the performance, not the conductor, is the news). The writer\u2019s test is informational: would naming the doer ADD anything the reader needs? If yes, keep the by-phrase; if the name adds nothing but paperwork, drop it. What the by-phrase must never do is fake an attribution \u2014 mistakes were made by everyone is the fog habit wearing a credit badge. The dial has three settings \u2014 named, dropped, evasive \u2014 and only the first two are honest.' },
  { kind: 'para', text: 'Two passive neighbours belong in the census because learners meet them in the wild and wonder. The GET-passive \u2014 the parcel got delivered \u2014 is the passive\u2019s informal twin: same promotion, same participle, but be swapped for get, and the register shifts to speech, mishap and personal involvement (she got promoted; my phone got stolen). Careful writing and exam registers keep be; conversation reaches for get. And the notional passive \u2014 the door OPENED, the shirt WASHES well \u2014 is an active FORM carrying a passive MEANING: no doer named, the subject undergoing, and yet the grammar is simply the active voice being economical. Neither neighbour breaks the swap craft; both show how deep the deed-first instinct runs in the language.' },
  { kind: 'para', text: 'The passive also owns a register all its own in the news, and recognizing it is a reading skill. Headlines compress it to the participle alone \u2014 PARCEL FOUND ON MAT, SUSPECT ARRESTED \u2014 because the auxiliary is the first thing headline grammar amputates; body texts restore the be-string but keep the deed-first order for neutrality \u2014 the decision was taken late last night \u2014 precisely because naming the decider would colour the sentence. The reader who knows the passive\u2019s honest jobs reads such sentences without paranoia: sometimes the doer is genuinely beside the point, and sometimes the fog is doing fog\u2019s work. The four-job test \u2014 unknown, obvious, process, done-ness \u2014 separates the honest cases from the evasive ones on contact.' },
  { kind: 'para', text: 'One mechanical wrinkle completes the swap craft: verbs that carry TWO objects give the passive a choice of chair. She gave Meera a parcel promotes either the nearer object (Meera was given a parcel) or the thing (a parcel was given to Meera), and both are correct passives with slightly different spotlights \u2014 the person-first version suits news about people, the thing-first version suits inventory. The same double-door opens for send, offer, show, teach. The craft note is small and useful: whichever chair you promote, the OTHER object usually needs its preposition if it stays behind \u2014 and forgetting that preposition is the double-object passive\u2019s one classic slip.' },
  { kind: 'para', text: 'The passive\u2019s supply chain also runs on 2.2\u2019s irregular dozen, which is worth saying aloud: every passive of an irregular verb borrows the census participle \u2014 the window was BROKEN, the song was SUNG, the choice was MADE \u2014 so the voice lesson and the tense lesson share one vocabulary of participles. A learner who mixed up drank and drunk in 2.2 will mix them again here; a learner who owned the dozen pays the voice nothing new. That hand-off is deliberate: this chapter\u2019s machines are designed to share parts, and the drills of 2.4 will run voice-swaps on the dozen\u2019s own verbs so both machines rehearse in one motion.' },
  { kind: 'para', text: 'The academic and official register deserves its honest line, because it is where learners MEET the passive in bulk. Reports, procedures and scholarly prose lean on the passive because their business is process and finding rather than person: the samples were tested, the route was surveyed, it is recommended that... The register\u2019s habit is lawful by the four-job test \u2014 the researcher\u2019s name is usually beside the point \u2014 but the same register also breeds the foggiest fog, which is why this lesson pairs the passive\u2019s licence with its warning in one breath. The reader\u2019s skill is diagnostic: when a passive names no doer, ask whether the four jobs excuse it, and the sentence either earns its shape or confesses its evasion.' },
  { kind: 'para', text: 'The by-phrase deserves its own craft note because it is the passive\u2019s honesty dial. Keeping it gives credit where credit is due \u2014 the symphony was conducted by Meera (a credit worth naming); dropping it leaves the deed alone \u2014 the symphony was conducted beautifully (the performance, not the conductor, is the news). The writer\u2019s test is informational: would naming the doer ADD anything the reader needs? If yes, keep the by-phrase; if the name adds nothing but paperwork, drop it. What the by-phrase must never do is fake an attribution \u2014 mistakes were made by everyone is the fog habit wearing a credit badge, and examiners smell it at once. The dial has three settings \u2014 named, dropped, evasive \u2014 and only the first two are honest.' },
  { kind: 'para', text: 'Two passive neighbours belong in the census because learners meet them in the wild and wonder. The GET-passive \u2014 the parcel got delivered \u2014 is the passive\u2019s informal twin: same promotion, same participle, but be swapped for get, and the register shifts to speech, mishap and personal involvement (she got promoted; my phone got stolen). Careful writing and exam registers keep be; conversation reaches for get. And the notional passive \u2014 the door OPENED, the shirt WASHES well \u2014 is an active FORM carrying a passive MEANING: no doer named, the subject undergoing, and yet the grammar is simply the active voice being economical. English allows it with verbs of starting, selling and handling. Neither neighbour breaks the swap craft; both show how deep the deed-first instinct runs in the language.' },
  { kind: 'para', text: 'The passive also owns a register all its own in the news, and recognizing it is a reading skill. Headlines compress it to the participle alone \u2014 PARCEL FOUND ON MAT, SUSPECT ARRESTED \u2014 because the auxiliary is the first thing headline grammar amputates; body texts restore the be-string but keep the deed-first order for neutrality \u2014 the decision was taken late last night \u2014 precisely because naming the decider would colour the sentence. The reader who knows the passive\u2019s honest jobs reads such sentences without paranoia: sometimes the doer is genuinely beside the point, and sometimes the fog is doing fog\u2019s work. The four-job test \u2014 unknown, obvious, process, done-ness \u2014 separates the honest cases from the evasive ones on contact.' },
  { kind: 'figure', caption: 'The passive across eight cells: be conjugates, the participle never changes \u2014 the supply chain 2.2 already built.', svg: svgPassiveGrid },
  { kind: 'para', text: 'But craft means choosing the voice, not merely performing the swap, and the passive\u2019s honest jobs are four. The doer is UNKNOWN (my bicycle was stolen \u2014 no amount of grammar supplies the thief). The doer is OBVIOUS or UNIMPORTANT (the suspect was arrested \u2014 by whom is the police force\u2019s business, not the sentence\u2019s). The PROCESS matters more than the doer (the rice is soaked for an hour, then boiled \u2014 the recipe voice). The DONE-NESS matters most (the parcel was delivered \u2014 the scene on the mat). Against those four jobs stands one honest warning: prose that hides EVERY doer reads like fog. The examiner\u2019s register, the usage pole notes, tolerates a passive where the deed is the point; a paragraph of nothing-but-passives is usually a writer avoiding responsibility for claims.' },
  { kind: 'callout', tone: 'exam', title: 'The transformation drill\u2019s exam shape', text: 'Voice-swap questions are the grammar exam\u2019s most reliable item: keep the TENSE (the passive must sit in the same cell as the active), keep the PARTICIPLE\u2019S form, and keep the by-phrase only when the question\u2019s wording demands it. Two-thirds of lost marks are tense slips \u2014 be conjugated wrongly \u2014 not participle slips. The drills of 2.4 will run this form until the swap is reflex.' },
]

const b23Agreement: Block[] = [
  { kind: 'heading', text: 'The agreement traps' },
  { kind: 'para', text: 'The guard-rail behind every English sentence is agreement: the verb\u2019s form answers its true subject. The base law is comfortable \u2014 the rider delivers, the riders deliver \u2014 and comfort is exactly why the traps bite: each one HIDES the true subject behind a phrase or a pairing, and the verb\u2019s ending follows the mask instead of the face. The CEFR\u2019s B2 row for grammatical accuracy reads, in the Council of Europe\u2019s own words, \u201cShows a relatively high degree of grammatical control. Does not make errors which cause misunderstanding, and can correct most of his/her mistakes\u201d \u2014 and agreement slips are precisely the errors that row exists to price, because they are the rare slips that change what a sentence MEANS. This section walks the five traps in order of frequency.' },
  { kind: 'para', text: 'Trap one is NEAREST-WINS. When either...or or neither...nor pairs two subjects, the verb agrees with the NEARER one \u2014 Either the seller or his sons open the stall, but Either his sons or the seller opens it. The law looks arbitrary until you hear it as a proximity reflex: the verb\u2019s ear sits closest to whatever noun just passed. The tree figure below draws both orders of the same sentence and the two verbs they legitimately take \u2014 and its practical advice is the writer\u2019s, not the grammarian\u2019s: when the two subjects disagree in number, put the one you mean to agree with NEAREST the verb, and the sentence sounds right because it is right.' },
  { kind: 'figure', caption: 'The nearest-wins tree: the same sentence in two orders, the verb\u2019s eye on the nearer subject each time.', svg: svgNearestTree },
  { kind: 'para', text: 'Trap two is the ONE-OF sandwich: one of + plural noun + SINGULAR verb \u2014 one of my friends IS late, never one of my friends are late. The mask is the plural right next to the verb; the face is the word ONE doing the subject\u2019s work. Trap three is the EVERY- family: everyone, everybody, everything take singular verbs because each packs every single one into one grammatical body \u2014 everyone HAS arrived, everyone IS here. The mask is the crowd the word conjures; the face is its singular grammar. Both traps share a cure: find the grammatical head, ignore the crowd around it.' },
  { kind: 'para', text: 'Trap four is the COLLECTIVE noun\u2019s honest wobble \u2014 and the honesty is owed to two varieties of English. American usage treats the team, the crowd, the committee as ONE unit and prefers the singular: the team IS winning. British usage allows the plural when the members act INDIVIDUALLY: the team ARE arguing among themselves \u2014 while keeping the singular for the unit acting together: the team IS winning the league. Neither variety is wrong; the trap is only MIXING the instincts mid-document. The census of 2.1 met the collective as a noun kind; here it shows its grammatical teeth.' },
  { kind: 'para', text: 'Trap five is COUNTABILITY\u2019S return visit. The uncountables of 2.1 \u2014 furniture, information, advice, news, luggage, equipment in this lesson\u2019s census panel \u2014 take singular verbs without exception: the news IS good, the furniture LOOKS new, her advice WAS helpful. They carry no plural, take much rather than many, and mask as plurals only through their miscounted reputations. The panel figure seals the six jars; the Indian English census in the next section unseals the two most common. Between the five traps runs one rule of repair: the verb answers its SUBJECT\u2019S GRAMMAR, not its neighbourhood\u2019s noise.' },
  { kind: 'para', text: 'The phrase-mask deserves the guard-rail\u2019s own paragraph, because it is the trap behind most of the others. A subject followed by a phrase \u2014 of-onions, with-pepper, along-with \u2014 keeps its number no matter how crowded the phrase gets: the basket of onions IS heavy, the list of names WAS long, the seller, along with her sons, OPENS at dawn. The mask works because the nearest noun \u2014 onions, names, sons \u2014 is right beside the verb, and the verb\u2019s ear (the same ear nearest-wins exploits) snaps onto it. The cure is the head-hunt: cross out every prepositional phrase and interrupter in pencil, and the surviving noun is the subject whose grammar the verb must answer. Every trap in this section is that one move wearing a costume.' },
  { kind: 'para', text: 'The THERE-IS frame adds one honest wrinkle: when a sentence opens with there and announces its real subject afterwards, the verb agrees with the ANNOUNCED subject, not with the stand-in \u2014 there ARE three baskets on the counter; there IS one parcel on the mat; here COMES the rider. The stand-in exists to hold the spotlight while the real subject walks on stage, and it carries no agreement of its own. Learners who forget the announcement fall into there\u2019s three baskets \u2014 the contraction\u2019s singularity leaking onto a plural announcement. The fix is to hear the frame as what it is: a curtain line, followed by the play\u2019s true subject.' },
  { kind: 'para', text: 'The phrase-mask deserves the guard-rail\u2019s own paragraph, because it is the trap behind most of the others. A subject followed by a phrase \u2014 of-onions, with-pepper, as-well-as \u2014 keeps its number no matter how crowded the phrase gets: the basket of onions IS heavy (the basket is the head), the list of names WAS long, the seller, along with her sons, OPENS at dawn. The mask works because the nearest noun \u2014 onions, names, sons \u2014 is right beside the verb, and the verb\u2019s ear (the same ear nearest-wins exploits) snaps onto it. The cure is the head-hunt: cross out every prepositional phrase and interrupter in pencil, and the surviving noun is the subject whose grammar the verb must answer. Every trap in this section is that one move wearing a costume.' },
  { kind: 'para', text: 'The THERE-IS and HERE-IT-IS frames add one honest wrinkle: when a sentence opens with there or here and announces its real subject afterwards, the verb agrees with the ANNOUNCED subject, not with the stand-in \u2014 there ARE three baskets on the counter; there IS one parcel on the mat; here COMES the rider. The stand-in exists to hold the spotlight while the real subject walks on stage, and it carries no agreement of its own. Learners who forget the announcement fall into there\u2019s three baskets \u2014 the contraction\u2019s singularity leaking onto a plural announcement. The fix is to hear the frame as what it is: a curtain line, followed by the play\u2019s true subject.' },
  { kind: 'para', text: 'Compound subjects joined by AND complete the set, and their law is the simplest of all: AND makes plural \u2014 Meera and her sister ARE cooking, the seller and the buyer WERE arguing \u2014 with one graceful exception for single conceptions: dal and rice IS my usual lunch, where the pair names one dish, not two claims. The exception is sense-governed, not word-governed, and the writer who hears the dish as a unit writes is without ceremony. The full guard-rail now reads as one manual: head-hunt the subject, ignore the masks, respect the every- family\u2019s singular body, let nearest-wins arbitrate the either-or pairs, seal the uncountable jars, and let AND multiply \u2014 unless the pair is one thing wearing two names.' },
  { kind: 'para', text: 'Agreement also runs through the QUESTIONS, invisibly, and the run is worth watching once. In the simple aspects the do-forms carry the agreement \u2014 DOES the team play?, DO the players play? \u2014 and the main verb goes bare, so the verb\u2019s number has moved to the helper. In the other aspects the first auxiliary takes the shift \u2014 IS the team playing?, ARE the players playing?, HAS everyone arrived? \u2014 which is how the every- family keeps its singular body even upside-down. The questions therefore offer the cleanest agreement diagnosis available: invert any doubtful sentence and the helper\u2019s form (does/do, is/are, has/have) shows which head the grammar believes the subject has.' },
  { kind: 'para', text: 'Across the tenses, agreement is lighter than learners fear, because English spread its -s thinly on purpose. Only the PRESENT SIMPLE conjugates person (delivers/deliver); every other cell agrees only in the be-strings (was/were) or not at all \u2014 has cooked and have cooked split by person, but will cook is everywhere identical. The practical reading: a learner who owns the present-simple -s, the was/were pair and the have/has split has bought every agreement decision the twelve-cell grid will ever ask. The traps of this lesson are not many rules but few rules meeting crowded sentences \u2014 and the crowded sentences are exactly where the head-hunt earns its pencil.' },
  { kind: 'callout', tone: 'warn', title: 'NONE of the plural \u2014 the honest wobble', text: 'None of my friends IS coming and none of my friends ARE coming are both attested; the singular is the formally preferred reading (not one of them), the plural is the natural spoken one. Pick by register and stay consistent \u2014 exams and formal writing take the singular; conversation follows the room.' },
  { kind: 'figure', caption: 'The uncountables\u2019 census panel: six sealed jars \u2014 always singular, no plural, much and a singular verb.', svg: svgUncountRows },
]

const b23Indian: Block[] = [
  { kind: 'heading', text: 'The Indian English census, named with affection' },
  { kind: 'para', text: 'English in India is not a borrower\u2019s English; it is a hundred-and-fifty-year-old variety with its own music, its own vocabulary gifts to the world \u2014 and, like every variety, its own recurring slips where the grammar\u2019s engine disagrees with the home languages\u2019 habits. This census names six of those slips with the affection the topic deserves: they are not shames but signposts, and each has a one-line repair that lesson 2.4\u2019s drills will rehearse. The register\u2019s larger story \u2014 its word-hoard, its formal registers, its exam presence \u2014 belongs to chapter 8\u2019s fuller census; the six here are the ones the agreement guard-rail catches.' },
  { kind: 'para', text: 'The census\u2019s scope honesty comes first: six items is a working set, not a verdict. Indian English\u2019s variety runs far deeper than any slip-list \u2014 its distinctive vocabulary (the lakh, the prepone, the cousin-brother\u2019s affectionate redundancy), its formal flourish, its question-tag music \u2014 and most of that variety is not error at all but identity, much of it already exported into world English. What THIS census collects is the narrow band where school grammar and exam registers genuinely disagree with the variety\u2019s habits: the six patterns that board examiners and international test rubrics mark as slips in the grammatical-control row. Naming them is not submission to one standard; it is owning the switch between registers \u2014 the variety at home, the codex in the exam hall \u2014 which every confident bilingual community in history has learned to do.' },
  { kind: 'para', text: 'Why THESE six carry exam weight is worth one honest paragraph, because the answer teaches the exam\u2019s logic. Boards and international rubrics score grammatical CONTROL \u2014 the machine running without slips that disturb the reader \u2014 and each of the six disturbs exactly where control is most visible: the uncountable pair signals a missing census category; one of my friend and everyone have are agreement masks failing in their commonest costume; myself I am mis-assigns a case cell; revert back doubles a word\u2019s own meaning. None is a complex structure; all are high-frequency, so each occurrence is a visible, countable slip \u2014 which is exactly what a control rubric counts. Repairing six high-frequency items buys more rubric credit than any elegant complex sentence could.' },
  { kind: 'para', text: 'Why THESE six carry exam weight is worth one honest paragraph, because the answer teaches the exam\u2019s logic. Boards and international rubrics score grammatical CONTROL \u2014 the machine running without slips that disturb the reader \u2014 and each of the six disturbs exactly where control is most visible: the uncountable pair (furnitures, informations) signals a missing census category; one of my friend and everyone have are agreement masks failing in their commonest costume; myself I am mis-assigns a case cell; revert back doubles a word\u2019s own meaning. None is a complex structure; all are high-frequency, so each occurrence is a visible, countable slip \u2014 which is exactly what a control rubric counts. Repairing six high-frequency items buys more rubric credit than any elegant complex sentence could.' },
  { kind: 'para', text: 'The practice protocol turns the census from a list into a habit, and the habit is embarrassingly simple: run the six against your own drafts, aloud. The read-aloud test catches five of the six on ear alone \u2014 furnitures and informations clatter, one of my friend stops the breath short, myself I am trips its own speaker \u2014 and the sixth (revert back) is caught by the meaning-question: does the word already say that? Learners who keep the six on a card beside the error log of 2.4 report the slips leaving their drafts within weeks, because the slips were never knowledge gaps \u2014 they were habit lanes, and habits reroute when the check is cheap, frequent and kind. The census closes the lesson the way the census of 2.1 opened the chapter: count first, repair second, keep the music.' },
  { kind: 'para', text: 'The exam-ward protocol turns the census into marks, and it rides the error log of 2.4. The drill order is: run a draft against the six (thirty seconds, aloud), head-hunt every agreement-masked sentence, and log any slip under its category \u2014 jar, mask, reflexive, redundancy \u2014 so the reschedule revisits the CATEGORY, not just the word. Learners who log categories report the second-order effect the census hopes for: a learner who has repaired informations once starts hearing the jar-law behind every -s temptation, and the whole uncountable drawer closes at once. Six items, four categories, one habit \u2014 the cheapest marks the grammar paper sells.' },
  { kind: 'para', text: 'The six, named and repaired. FURNITURES \u2192 furniture: the word is already uncountable, the plural is already built in. INFORMATIONS \u2192 information: same law \u2014 the jars of the panel never open. ONE OF MY FRIEND \u2192 one of my friends: the plural RETURNS after one of, because one of counts from a set. EVERYONE HAVE \u2192 everyone has: the every- family is grammatically singular, the crowd in the word notwithstanding. MYSELF I AM RAVI \u2192 I am Ravi: the reflexive is never an introducer \u2014 2.1\u2019s dishonest job named in the wild. REVERT BACK \u2192 reply: revert already carries the back, and the office register wants reply anyway. Two of the six are uncountable jars, two are agreement masks, one is a reflexive mis-job, one is a redundancy \u2014 the census\u2019s categories doing census work.' },
  { kind: 'callout', tone: 'insight', title: 'Why affection is the right register', text: 'Every variety of English has its own slip-census \u2014 the American its different-than, the British its could-of by ear. Naming Indian English\u2019s slips with method (and without shame) is how the variety\u2019s writers gain the examiner\u2019s grammar row while keeping the variety\u2019s music: the slips are ONE layer, removable, and the music stays.' },
]

const b23Terms: Block[] = [
  { kind: 'terms', items: [
    { term: 'Voice', def: 'the sentence\u2019s choice of spotlight: active watches the doer act; passive watches the deed arrive \u2014 the same facts in two benches.' },
    { term: 'Object promotion', def: 'the passive\u2019s first move: the active object steps into the subject\u2019s chair and the sentence\u2019s grammar follows it.' },
    { term: 'Be + past participle', def: 'the passive\u2019s verb frame: be carries the tense through 2.2\u2019s cells; the participle never changes.' },
    { term: 'By-phrase', def: 'the demoted doer\u2019s optional seat (by the rider); kept for credit, dropped when the doer is unknown, obvious or unimportant.' },
    { term: 'Nearest-wins', def: 'the either/or law: with two subjects of different numbers, the verb agrees with the nearer one \u2014 and writers put the meant subject nearest.' },
    { term: 'Collective noun', def: 'a unit-word (team, crowd, committee) whose verb is singular in American usage and flexibly plural in British usage when members act individually.' },
    { term: 'Uncountable', def: 'a noun treated as a mass: always singular, no plural, much rather than many, a singular verb \u2014 the sealed jars of the census panel.' },
    { term: 'Grammatical control', def: 'the CEFR\u2019s accuracy currency: at B2, a relatively high degree of control, errors that do not cause misunderstanding, and the habit of correcting one\u2019s own mistakes.' },
  ] },
]

const b23Quiz: Block[] = [
  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'What exactly does the passive voice PROMOTE into the subject\u2019s chair?',
      options: ['The object of the active sentence', 'The verb\u2019s tense', 'The by-phrase', 'The past participle'],
      answer: 0,
      explain: 'The swap\u2019s first move promotes the active OBJECT: in "the rider delivered the parcel", the parcel becomes the passive subject ("the parcel was delivered"). The tense travels with be, the by-phrase is demoted (not promoted), and the participle never moves at all.' },
    { q: 'In a passive sentence, which word carries the TENSE?',
      options: ['The main verb\u2019s participle', 'The by-phrase\u2019s preposition', 'Nothing \u2014 passives have no tense', 'The word be'],
      answer: 3,
      explain: 'Be conjugates through 2.2\u2019s grid \u2014 was, is being, has been, will be \u2014 while the participle stays frozen: "was delivered", "is being delivered", "has been delivered". That is why the grid\u2019s owner builds the passive for free, and why most transformation-exam marks are lost on the be-string, never the participle.' },
    { q: '"Either the manager or her assistants ANSWER/ANSWERS the complaints" \u2014 which verb is right as written?',
      options: ['Answers \u2014 the sense is singular', 'Answer \u2014 the nearer subject (her assistants) is plural', 'Either \u2014 the sentence is ungrammatical either way', 'Both \u2014 the law allows any verb with either-or'],
      answer: 1,
      explain: 'Nearest-wins: with either-or pairing subjects of different numbers, the verb follows the NEARER subject \u2014 here "her assistants", plural, so "answer". Swap the order and the verb legitimately becomes "answers". The trap\u2019s cure is hearing the verb\u2019s ear sit next to the nearest noun.' },
    { q: 'Which verb does EVERYONE take \u2014 and why?',
      options: ['Plural \u2014 everyone means all the people', 'Either \u2014 depends on how many people', 'Singular \u2014 the every- family packs many people into one grammatical body', 'Plural in speech, singular in writing'],
      answer: 2,
      explain: 'Everyone, everybody and everything are grammatically SINGULAR: "everyone has arrived", "everyone is here". The mask is the crowd the word conjures; the face is the single grammatical body. The same law holds one of my friends IS \u2014 the grammatical head decides, not the neighbourhood.' },
    { q: 'THE NEWS IS GOOD \u2014 why IS, when news feels plural?',
      options: ['News is an uncountable \u2014 always singular, no plural, a singular verb', 'It is an Americanism; the British say are', 'News is a collective noun with British plural allowance', 'IS is a spelling variant of ARE here'],
      answer: 0,
      explain: 'News sits in the sealed-jar family \u2014 furniture, information, advice, luggage, equipment, news \u2014 uncountables that take much and singular verbs and never open into plurals. The -s ending is historical, not a plural marker. The collective-noun allowance belongs to team-style nouns and does not apply here.' },
  ] },
]

const b23Ex: Block[] = [
  { kind: 'exercises', title: 'Practice', sets: [
    { level: 'L1', questions: [
      { q: 'The voice read \u2014 active or passive, and which honest job is the writer doing? (a) My bicycle was stolen. (b) The rice is soaked for an hour, then boiled. (c) Meera cooked dinner. (d) The suspect was arrested outside the market.',
        solution: ['Split \u2014 find the verb frame first: a be + participle frame marks the passive.', 'Take \u2014 (a) passive: was stolen \u2014 the doer is UNKNOWN, the passive\u2019s first honest job.', 'Take \u2014 (b) passive: is soaked...boiled \u2014 the PROCESS matters, the recipe voice.', 'Take \u2014 (c) active: cooked \u2014 the doer owns the sentence, the default storytelling voice.', 'Check \u2014 (d) passive: was arrested \u2014 the doer is OBVIOUS and unimportant (the police).', 'Take \u2014 say each frame aloud: only (c) lets the doer keep the verb\u2019s plain past form, which is the active\u2019s signature.',
        'Hence \u2014 three passives, three different honest jobs; one active doing the default work.'],
        figures: [{ caption: 'The voice read panel: four sentences parked under their voice and the honest job each voice is doing.', svg: (() => {
          const rows = [
            ['My bicycle was stolen.', 'PASSIVE', 'doer unknown'],
            ['The rice is soaked, then boiled.', 'PASSIVE', 'process'],
            ['Meera cooked dinner.', 'ACTIVE', 'default storytelling'],
            ['The suspect was arrested.', 'PASSIVE', 'doer obvious'],
          ]
          const parts: string[] = [eng2CBox(10, 10, 660, 280, 'none', c21c.teal, 12), eng2CT(340, 42, 'THE VOICE READ \u2014 FRAME, VOICE, JOB', 13, c21c.tealInk, 'middle', '700')]
          rows.forEach((r, i) => {
            const y = 64 + i * 48
            parts.push(eng2CT(50, y + 18, r[0], 11.5, c21c.ink, 'start'))
            parts.push(eng2CBox(360, y, 110, 34, r[1] === 'ACTIVE' ? c21c.paper : c21c.panel, r[1] === 'ACTIVE' ? c21c.green : c21c.orange, 6), eng2CT(415, y + 22, r[1], 11.5, r[1] === 'ACTIVE' ? c21c.green : c21c.orange, 'middle', '700'))
            parts.push(eng2CT(490, y + 22, r[2], 11, c21c.tealInk, 'start'))
          })
          parts.push(eng2CT(340, 264, 'a be + participle frame marks the passive at a glance', 11.5, c21c.tealInk))
          return eng2CSvg(680, 280, 'Four sentences listed with their voice and the honest job each voice performs', parts)
        })() }],
        answer: 'passive (doer unknown) \u00b7 passive (process) \u00b7 active (default) \u00b7 passive (doer obvious)' },
    ] },
    { level: 'L2', questions: [
      { q: 'The swap drill \u2014 transform into the passive, keeping the tense: (a) The rider delivered the parcel. (b) The shop is honouring the coupons. (c) The committee has approved the budget. (d) The court will announce the verdict tomorrow.',
        solution: ['Split \u2014 three moves each: promote the object, rebuild be + participle in the SAME tense, park the doer in a by-phrase.', 'Take \u2014 (a) the parcel was delivered by the rider \u2014 past simple be (was) + delivered.', 'Take \u2014 (b) the coupons are being honoured by the shop \u2014 present continuous be (are being) + honouring\u2019s participle honoured.', 'Take \u2014 (c) the budget has been approved by the committee \u2014 present perfect be (has been) + approved.', 'Check \u2014 (d) the verdict will be announced by the court tomorrow \u2014 future be (will be) + announced; the time phrase rides along untouched.', 'Take \u2014 keep the time phrases untouched (tomorrow rides along in (d)); the swap moves the spotlight, never the calendar.',
        'Hence \u2014 four swaps, four be-strings, one participle law: the tense lives in be.'],
        figures: [{ caption: 'The swap workbench: four actives rebuilt into passives, each be-string labelled with its grid cell.', svg: (() => {
          const rows = [
            ['was delivered', 'past simple'],
            ['are being honoured', 'present continuous'],
            ['has been approved', 'present perfect'],
            ['will be announced', 'future simple'],
          ]
          const parts: string[] = [eng2CBox(10, 10, 660, 300, 'none', c21c.teal, 12), eng2CT(340, 42, 'THE SWAP WORKBENCH \u2014 FOUR BE-STRINGS, ONE PARTICIPLE LAW', 12.5, c21c.tealInk, 'middle', '700')]
          rows.forEach((r, i) => {
            const y = 70 + i * 56
            parts.push(eng2CBox(30, y, 300, 44, c21c.panel, c21c.orange, 6), eng2CT(180, y + 27, 'be-string: ' + r[0], 12, c21c.orange, 'middle', '700'))
            parts.push(eng2CBox(350, y, 280, 44, c21c.paper, c21c.sep, 6), eng2CT(490, y + 27, 'cell: ' + r[1], 11.5, c21c.ink))
          })
          parts.push(eng2CT(340, 286, 'the participle never changes \u2014 only be conjugates', 11.5, c21c.tealInk))
          return eng2CSvg(680, 300, 'Four passive be-strings labelled with their tense cells on the swap workbench', parts)
        })() }],
        answer: 'was delivered \u00b7 are being honoured \u00b7 has been approved \u00b7 will be announced (each with its by-phrase optional)' },
    ] },
    { level: 'L3', questions: [
      { q: 'The grid ride \u2014 name the exact be+pp string for the passive of each cell: past continuous, present perfect, past perfect, future perfect.',
        solution: ['Split \u2014 walk to the cell in 2.2\u2019s grid first, then conjugate ONLY be.', 'Take \u2014 past continuous: was/were being + pp \u2014 the parcel was being delivered when I called.', 'Take \u2014 present perfect: has/have been + pp \u2014 the parcel has been delivered.', 'Take \u2014 past perfect: had been + pp \u2014 the parcel had been delivered before noon.', 'Check \u2014 future perfect: will have been + pp \u2014 the parcel will have been delivered by Friday. Three helpers deep, and every one is a 2.2 form.', 'Take \u2014 test each string by swapping in any participle: delivered, approved, announced \u2014 the strings are participle-agnostic, which is the whole point.',
        'Hence \u2014 four strings, all built from helpers the grid already owns: the passive rides free.'],
        answer: 'was/were being + pp \u00b7 has/have been + pp \u00b7 had been + pp \u00b7 will have been + pp' },
    ] },
    { level: 'L4', questions: [
      { q: 'The trap ward \u2014 fix each by rule: (a) Either the captain or the players was blamed. (b) One of my cousin live in Pune. (c) Everyone have brought umbrellas. (d) The committee are divided on the plan (American usage). (e) Much friends attended the fair.',
        solution: ['Split \u2014 name the trap before writing the repair: five questions, five named traps.', 'Take \u2014 (a) nearest-wins: the nearer subject is the players (plural) \u2014 Either the captain or the players WERE blamed.', 'Take \u2014 (b) the one-of sandwich: one of my cousins LIVES in Pune \u2014 the plural returns after one of, and ONE takes a singular verb.', 'Take \u2014 (c) the every- family: Everyone HAS brought umbrellas \u2014 grammatically singular.', 'Take \u2014 (d) the collective: American usage prefers the unit reading \u2014 The committee IS divided... is the safer form; British usage allows are when members act individually.', 'Check \u2014 (e) countability: MANY friends attended the fair \u2014 friends is countable, so many, not much.', 'Take \u2014 in (a) and (d) the flip-side orders stay grammatical: the players or the captain WAS blamed, the committee are divided (BrE) \u2014 the laws arbitrate, they do not forbid.',
        'Hence \u2014 five repairs, five rules, one guard-rail: the verb answers its grammatical head.'],
        figures: [{ caption: 'The repair panel: five agreement slips, each with its trap named and the rule that fixes it.', svg: (() => {
          const rows = [
            ['players was', 'nearest-wins', 'players were'],
            ['one of...live', 'one-of sandwich', 'one of...lives'],
            ['everyone have', 'every- singular', 'everyone has'],
            ['committee are (AmE)', 'collective unit', 'committee is'],
            ['much friends', 'countability', 'many friends'],
          ]
          const parts: string[] = [eng2CBox(10, 10, 660, 310, 'none', c21c.teal, 12), eng2CT(340, 42, 'THE TRAP WARD \u2014 FIVE SLIPS, FIVE NAMED CURES', 13, c21c.tealInk, 'middle', '700')]
          rows.forEach((r, i) => {
            const y = 66 + i * 46
            parts.push(eng2CT(70, y + 16, r[0], 11.5, c21c.red, 'start'), eng2CLine(70, y + 22, 205, y + 22, c21c.red, 2))
            parts.push(eng2CT(255, y + 16, r[1], 11, c21c.amber, 'start', '700'))
            parts.push(eng2CT(430, y + 16, r[2], 11.5, c21c.green, 'start', '700'))
          })
          parts.push(eng2CT(340, 300, 'the verb answers its grammatical head, not its neighbourhood', 11.5, c21c.tealInk))
          return eng2CSvg(680, 310, 'Five agreement slips crossed with their trap names and repairs listed', parts)
        })() }],
        answer: 'were \u00b7 one of my cousins lives \u00b7 everyone has \u00b7 the committee is (AmE) \u00b7 many friends' },
    ] },
    { level: 'L5', questions: [
      { q: 'The census repair \u2014 correct the six Indian English items and name the category each slip belongs to: furnitures, informations, one of my friend, everyone have, myself I am Ravi, revert back.',
        solution: ['Split \u2014 each slip is a census category wearing an everyday face.', 'Take \u2014 furnitures \u2192 furniture; informations \u2192 information: the uncountable jars (always singular, no plural).', 'Take \u2014 one of my friend \u2192 one of my friends: the one-of sandwich (the plural returns). Everyone have \u2192 everyone has: the every- family\u2019s singular grammar.', 'Take \u2014 myself I am Ravi \u2192 I am Ravi: the reflexive mis-job \u2014 2.1\u2019s dishonest column at work.', 'Check \u2014 revert back \u2192 reply: the redundancy category \u2014 revert already carries the back, and reply is the office register\u2019s verb.', 'Take \u2014 say the repaired six aloud in one breath: furniture, information, one of my friends, everyone has, I am Ravi, reply \u2014 the clatter leaves and the sense stays.',
        'Hence \u2014 two uncountables, two agreement masks, one reflexive, one redundancy: six repairs, four census categories.'],
        answer: 'furniture \u00b7 information \u00b7 one of my friends \u00b7 everyone has \u00b7 I am Ravi \u00b7 reply' },
    ] },
    { level: 'L6', questions: [
      { q: 'Essay \u2014 "The passive is a tool, not a fault." Defend the passive\u2019s four honest jobs with the parcel scene; then tie the agreement traps to the CEFR B2 grammatical-control row (quote it once with attribution), and concede the one habit that gives the passive its bad name.',
        solution: ['Split \u2014 the essay\u2019s spine: jobs first, target second, concession third.', 'Take \u2014 the four jobs, argued from the mat: the doer UNKNOWN (my bicycle was stolen), OBVIOUS or unimportant (the suspect was arrested), the PROCESS voice (the rice is soaked, then boiled), and DONE-NESS first (the parcel was delivered \u2014 the picture\u2019s own sentence). Each job puts truth where the reader needs it; none hides it.', 'Take \u2014 the craft view: because be carries the tense, the passive rides every cell of 2.2\u2019s grid, so the voice is not an extra grammar but a re-arrangement of furniture the learner already owns \u2014 which is why banning it wastes a tool.', 'Take \u2014 the target: the Council of Europe\u2019s B2 row for grammatical accuracy reads \u201cShows a relatively high degree of grammatical control. Does not make errors which cause misunderstanding, and can correct most of his/her mistakes.\u201d The agreement traps \u2014 nearest-wins, one-of, everyone, the collective, the uncountables \u2014 are the misunderstanding-class errors that row prices; a writer who owns them owns the row.', 'Concede \u2014 the habit that earns the passive its bad name: fog. Prose that hides every doer \u2014 mistakes were made, it was decided \u2014 dodges responsibility, and examiners (rightly) read it as evasion. The tool\u2019s rule is the writer\u2019s honesty: passive where the deed is the point, active where the doer owes the claim.', 'Take \u2014 one more craft detail: in the four-job defence, keep the by-phrase when naming the doer ADDS information and drop it when the name is paperwork \u2014 the honesty dial from section 2 reappears as the essay\u2019s strongest concrete test.',
        'Hence \u2014 a tool, not a fault \u2014 with the fog habit named as the fault the tool gets blamed for.'],
        answer: 'the passive serves four honest jobs (unknown, obvious, process, done-ness); the agreement traps are the CEFR B2 control row\u2019s priced errors; the fault is fog, not the voice' },
    ] },
  ] },
]

const b23Close: Block[] = [
  { kind: 'para', text: 'The voice has swapped, the guard-rail has held, and the census\u2019s jars are sealed: the parcel\u2019s grammar now runs on be-strings the tense grid already built, the five agreement traps each carry a named cure, and the Indian English census has turned six slips into signposts. One machine remains on this chapter\u2019s floor. Lesson 2.4, The First Drills\u2019 Craft, takes the census, the grid and the traps and teaches the drilling method that keeps them \u2014 the four drill forms, the mastery tracker\u2019s thirty-six slots, and the spaced schedule that 1.4 promised; the editor\u2019s toolkit for everything the builder has laid down.' },
]

export const lessonEng203: Lesson = {
  id: 'eng-voice-and-agreement-traps',
  number: '2.3',
  title: 'The Voice and the Agreement Traps',
  concepts: ['active voice', 'passive voice', 'object promotion', 'be + past participle', 'by-phrase', 'subject-verb agreement', 'nearest-wins', 'collective nouns', 'uncountables', 'Indian English'],
  objectives: [
    'Transform any active sentence into its passive and back, keeping the tense',
    'Choose the passive for its four honest jobs and resist the fog habit',
    'Conjugate be across the grid cells so the passive rides 2.2\u2019s machinery',
    'Dodge the five agreement traps: nearest-wins, one-of, everyone, collective, uncountables',
    'Name and correct the six Indian English census items with affection',
  ],
  sources: ['murphy-egu-5e', 'swan-peu', 'cefr-coe-table3', 'cefr-coe-table1'],
  blocks: [...b23Open, ...b23Voice, ...b23Agreement, ...b23Indian, ...b23Terms, ...b23Quiz, ...b23Ex, ...b23Close],
}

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

export const chapter2: Chapter = {
  number: 2,
  slug: 'grammar-core-i',
  title: 'The Grammar Core I',
  summary:
    'The engine room\u2019s first shift: the parts of speech\u2019s census (the noun and its kinds, the pronoun\u2019s cases, the adjective-adverb axis, the preposition\u2019s map, the conjunction\u2019s joins); the verb\u2019s full tense engine (the simple and continuous of the past, present and future, the perfect\u2019s logic as the two-time trick, the twelve-cell grid built and drilled); the voice\u2019s turn (the active and passive\u2019s swap craft); and the subject-verb agreement\u2019s traps (the either-or, the collective noun, the Indian English\u2019s own slips named with affection).',
  status: 'complete',
  lessons: [lessonEng201, lessonEng202, lessonEng203, lessonEng204],
  plannedLessons: [],
}
