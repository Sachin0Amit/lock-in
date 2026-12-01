import type { Block, Lesson } from '../../../src/data/library/types'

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

