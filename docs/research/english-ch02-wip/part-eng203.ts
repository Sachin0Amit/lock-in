import type { Block, Lesson } from '../../../src/data/library/types'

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
  eng2CT(350, 394, 'eight strings, one participle \u2014 the whole passive supply chain', 11.5, c21c.tealInk),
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
