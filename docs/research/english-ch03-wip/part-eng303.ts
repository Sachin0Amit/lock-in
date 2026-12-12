import type { Block, Lesson } from '../../../src/data/library/types'

const c31 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f31 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const eng3T = (x: number, y: number, s: string, size = 13, color = c31.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f31}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const eng3Box = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const eng3Line = (x1: number, y1: number, x2: number, y2: number, color = c31.ink, w = 1.5): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"/>`
const eng3Dot = (cx: number, cy: number, r: number, fill: string): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`
const eng3Svg = (w: number, h: number, label: string, parts: string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${parts.join('')}</svg>`

/* F1 — the backshift staircase: three steps, eight cells landing */
const svgStaircase = eng3Svg(740, 320, 'The backshift staircase with three steps, present at the top, past in the middle and past perfect at the bottom, and the eight backshift cells arriving as labelled arrows onto the correct step', [
  eng3Box(10, 10, 720, 300, c31.paper, c31.teal, 12),
  eng3T(370, 40, 'THE BACKSHIFT STAIRCASE \u2014 EIGHT CELLS, THREE STEPS', 14, c31.tealInk, 'middle', '700'),
  eng3Box(60, 60, 200, 44, c31.white, c31.mid, 6), eng3T(160, 86, 'present \u2014 the top step', 12.5, c31.ink, 'middle', '700'),
  eng3Box(280, 128, 200, 44, c31.white, c31.amber, 6), eng3T(380, 154, 'past \u2014 the middle step', 12.5, c31.ink, 'middle', '700'),
  eng3Box(500, 196, 200, 44, c31.white, c31.orange, 6), eng3T(600, 222, 'past perfect \u2014 the floor', 12.5, c31.ink, 'middle', '700'),
  eng3Line(260, 82, 280, 146, c31.mid), eng3Line(480, 150, 500, 214, c31.amber),
  eng3T(160, 122, 'present simple \u2192 past simple', 10.5, c31.tealInk),
  eng3T(160, 136, 'present continuous \u2192 past continuous', 10.5, c31.tealInk),
  eng3T(380, 190, 'past simple \u2192 past perfect', 10.5, c31.amber),
  eng3T(380, 204, 'present perfect \u2192 past perfect', 10.5, c31.amber),
  eng3T(600, 258, 'will \u2192 would;  can \u2192 could', 10.5, c31.orange),
  eng3T(600, 272, 'may \u2192 might;  must \u2192 had to', 10.5, c31.orange),
  eng3T(370, 296, 'the honest collision: past simple AND present perfect both land on the floor', 11, c31.tealInk),
])

/* F2 — the six deictic shifts */
const svgShiftMap = eng3Svg(740, 260, 'The six time-and-place shifts as arrow pairs between a left column of near words and a right column of distant words', [
  eng3Box(10, 10, 720, 240, c31.paper, c31.teal, 12),
  eng3T(370, 40, 'THE SIX SHIFTS \u2014 NEAR WORDS GO DISTANT', 14, c31.tealInk, 'middle', '700'),
  eng3T(180, 72, 'NEAR (the original room)', 12, c31.ink, 'middle', '700'),
  eng3T(560, 72, 'DISTANT (the reporting room)', 12, c31.ink, 'middle', '700'),
  const6Shifts(),
  eng3T(370, 238, 'the reporter stands one room away \u2014 every near word walks the same direction', 11, c31.tealInk),
])
function const6Shifts(): string {
  const rows: Array<[string, string, number]> = [
    ['now', 'then', 92], ['today', 'that day', 116], ['here', 'there', 140],
    ['this', 'that', 164], ['tomorrow', 'the next day', 188], ['yesterday', 'the day before', 212],
  ]
  return rows.map(([a, b, y]) =>
    eng3Box(90, y - 14, 120, 26, c31.white, c31.mid, 6) + eng3T(150, y + 4, a, 12, c31.ink)
      + eng3Line(210, y, 430, y, c31.amber, 2) + eng3Line(430, y - 4, 442, y, c31.amber, 2) + eng3Line(430, y + 4, 442, y, c31.amber, 2)
      + eng3Box(450, y - 14, 160, 26, c31.panel, c31.amber, 6) + eng3T(530, y + 4, b, 12, c31.ink)).join('')
}

/* F3 — the polarity seesaw */
const svgSeesaw = eng3Svg(700, 280, 'The polarity seesaw with two beams: a positive statement tips to a negative tag and a negative statement tips to a positive tag, with the three tag laws listed beside', [
  eng3Box(10, 10, 680, 260, c31.paper, c31.teal, 12),
  eng3T(350, 40, 'THE POLARITY SEESAW \u2014 THE TAG ALWAYS TIPS', 14, c31.tealInk, 'middle', '700'),
  eng3Line(150, 120, 330, 120, c31.mid, 2.5), eng3Dot(240, 132, 6, c31.mid),
  eng3Box(60, 80, 120, 30, c31.white, c31.mid, 6), eng3T(120, 100, 'You are ready', 11, c31.ink),
  eng3Box(280, 80, 120, 30, c31.panel, c31.amber, 6), eng3T(340, 100, 'aren\u2019t you?', 11, c31.ink),
  eng3T(240, 66, '+ statement \u2192 \u2212 tag', 11.5, c31.ink, 'middle', '700'),
  eng3Line(370, 190, 550, 190, c31.amber, 2.5), eng3Dot(460, 202, 6, c31.amber),
  eng3Box(280, 216, 120, 30, c31.white, c31.amber, 6), eng3T(340, 236, 'You aren\u2019t late', 11, c31.ink),
  eng3Box(490, 216, 120, 30, c31.panel, c31.mid, 6), eng3T(550, 236, 'are you?', 11, c31.ink),
  eng3T(460, 176, '\u2212 statement \u2192 + tag', 11.5, c31.ink, 'middle', '700'),
  const3Laws(),
])
function const3Laws(): string {
  const laws: Array<[string, number]> = [
    ['1. polarity flips', 74], ['2. copy the auxiliary (or do/does/did)', 92], ['3. pronoun matches the subject', 110],
  ]
  return eng3Box(470, 56, 200, 60, c31.panel, c31.mid, 6) + laws.map(([s, y]) => eng3T(478, y, s, 10, c31.ink, 'start')).join('')
}

/* F4 — the four specials panel */
const svgSpecials = eng3Svg(720, 260, 'The four tag specials as four boxes with their triggers and fixed echoes', [
  eng3Box(10, 10, 700, 240, c31.paper, c31.teal, 12),
  eng3T(360, 40, 'THE FOUR SPECIALS \u2014 WHERE THE LAWS BEND', 14, c31.tealInk, 'middle', '700'),
  const4Specials(),
  eng3T(360, 238, 'memorise the four as a family \u2014 they are the tag system\u2019s only honest exceptions', 11, c31.tealInk),
])
function const4Specials(): string {
  const cards: Array<[string, string, string, number, number, string]> = [
    ['I am on the list,', 'aren\u2019t I?', 'am never becomes isn\u2019t in a tag', 40, 70, c31.mid],
    ['Let\u2019s take the metro,', 'shall we?', 'the suggestion\u2019s built-in echo', 370, 70, c31.mid],
    ['Open the window,', 'will you?', 'the polite demand\u2019s check', 40, 150, c31.amber],
    ['Nobody called,', 'did they?', 'nobody rides they \u2014 positive tag', 370, 150, c31.orange],
  ]
  return cards.map(([a, b, n, x, y, ring]) =>
    eng3Box(x, y, 290, 62, c31.white, ring, 8) + eng3T(x + 145, y + 22, a + ' ' + b, 12, c31.ink, 'middle', '700') + eng3T(x + 145, y + 44, n, 9.5, c31.tealInk)).join('')
}

/* ---------------- the lesson body ---------------- */
const b33Open: Block[] = [
  { kind: 'para', text: 'Speech does not stay where it was said. A sentence your friend utters at the gate \u2014 "I am taking the early train" \u2014 travels to your family over dinner, to your teacher in a note, to the office in a message. English has a machine for carrying another person\u2019s words to a new room, and the machine does two things at once: it steps the tense grid BACK one room (the reported speech shift), and it ends the carry with a small echo that asks the listener to confirm the room (the question tag). This lesson owns both machines, because in real conversation they almost never travel apart.' },
  { kind: 'para', text: 'The shift is ch.2\u2019s tense grid working in reverse gear. You already own the grid \u2014 twelve cells, four aspects, the two-time trick. Reported speech asks one question of that grid: if the moment of speaking has moved into the past, what does each cell become? Present becomes past; past becomes past perfect; will becomes would; can becomes could. Nothing new is invented \u2014 the grid simply walks one step down its own staircase. That is why the shift feels mysterious only to learners who never owned the grid; you did, so this is a homecoming.' },
  { kind: 'para', text: 'One register distinction frames the whole lesson before the machinery starts. DIRECT speech quotes the original words inside their marks \u2014 She said, \u201cI am taking the early train\u201d \u2014 and preserves everything: tense, pronouns, anchors, even the speaker\u2019s hesitations. REPORTED speech carries the MEANING into the reporter\u2019s own sentence and pays the shift. Neither is more correct; they are different instruments. The court record wants direct; the dinner-table retelling wants reported. The exam\u2019s transformation section is simply the bridge between the two instruments \u2014 and this lesson builds that bridge plank by plank.' },
  { kind: 'para', text: 'The tag is the listener\u2019s half of the machine. "You are coming, aren\u2019t you?" is one sentence wearing two faces: a statement that declares, and a two-word echo that asks the listener to nod. The echo obeys three small laws \u2014 polarity flips, the auxiliary is copied, the pronoun matches \u2014 and it bends in exactly four honest places. By the end of this lesson you will build tags that never stumble, and you will recognise the one habit this chapter\u2019s home learners carry that the laws do not sanction: the universal isn\u2019t-it.' },
]

const b33Stair: Block[] = [
  { kind: 'heading', text: 'The backshift staircase' },
  { kind: 'para', text: 'Here is the shift\u2019s whole engine. When the reporting verb sits in the past \u2014 she said, he asked, they told us \u2014 every tense inside the carried words steps DOWN one floor of the staircase. Present simple lands on past simple: "I am tired" becomes "She said she was tired". Present continuous lands on past continuous: "We are waiting" becomes "They said they were waiting". Will becomes would, can becomes could, may becomes might, must becomes had to. Eight cells in all, and every one of them is a cell you already own from ch.2 \u2014 the shift introduces no new tense, it only re-floors the ones you know.' },
  { kind: 'para', text: 'The staircase\u2019s honest collision needs saying out loud. Past simple AND present perfect both land on the same floor \u2014 past perfect. "I called yesterday" and "I have already called" both report as "She said she had called." The distinction the two tenses carried in the direct room (the finished-time difference you drilled in ch.2) is erased by the shift\u2019s one-step descent. Professional reporters live with this: if the time genuinely matters, they add it back with words \u2014 "she said she had called the previous day" \u2014 not with tense heroics. Know the collision; refuse to pretend the shift preserves what it does not.' },
  { kind: 'para', text: 'Three moments legitimately refuse to shift, and naming them keeps the machine honest. First, universal truths: "The teacher said the Ganga rises in the Himalayas" keeps the present simple because the river has not moved. Second, a present-tense reporter: "She says she is tired" shifts nothing because the room never changed \u2014 the reporting verb is still in the now. Third, modals with no further past: would, should, might and ought to are already the staircase\u2019s lower floors; there is nowhere below to step. Everything else descends \u2014 and the descent is not a correction of the speaker, it is the grammar of distance, the same distance the conditional ladder priced in 3.2.' },
  { kind: 'para', text: 'Newsrooms are the staircase\u2019s professional tenants, and reading them is free practice. A press note that said "the board will meet on Thursday" becomes, in the evening\u2019s report, "the board said it would meet on Thursday" \u2014 will descended to would, and the named day survived because named days resist the walk. Announcements, match briefings and exam notifications all carry this register; when you read them, trace each quoted clause\u2019s descent and you are drilling the eight cells without a worksheet. The habit costs nothing and it keeps the staircase warm between study sessions.' },
  { kind: 'para', text: 'The reporting verbs themselves deserve a short census, because choosing them well is half the carry\u2019s craft. SAY is the neutral workhorse (she said she was tired); TELL needs its listener attached (she told ME she was tired \u2014 never \u201cshe told she was tired\u201d); ASK carries questions and requests (he asked whether the gate was open); WARN, PROMISE, SUGGEST and EXPLAIN each colour the carry with the speaker\u2019s intent, and the exam\u2019s transformation section rewards the exact choice. One small law rides along: tell takes the listener, say does not \u2014 the fastest correction in Indian English\u2019s exam hall, where \u201cshe told to me\u201d appears with affectionate regularity and leaves without one.' },
  { kind: 'figure', caption: 'The backshift staircase with its eight cells landing \u2014 and the one honest collision where two source floors share the bottom step', svg: svgStaircase },
  { kind: 'table', caption: 'The eight pinned cells of the backshift grid', head: ['direct room', 'reported room', 'our own carry'], rows: [
    ['present simple', 'past simple', 'I am tired \u2192 she said she was tired'],
    ['past simple', 'past perfect', 'I called yesterday \u2192 she said she had called'],
    ['present continuous', 'past continuous', 'we are waiting \u2192 they said they were waiting'],
    ['present perfect', 'past perfect', 'I have finished \u2192 she said she had finished'],
    ['will', 'would', 'the train will halt \u2192 he said the train would halt'],
    ['can', 'could', 'I can swim \u2192 she said she could swim'],
    ['may', 'might', 'it may rain \u2192 they said it might rain'],
    ['must', 'had to', 'you must sign \u2192 the clerk said I had to sign'],
  ] },
]

const b33Shifts: Block[] = [
  { kind: 'heading', text: 'The time-place shifts and the vantage' },
  { kind: 'para', text: 'The tenses are not the only words that walk down the staircase. The little room-anchors \u2014 now, here, this, today, tomorrow, yesterday \u2014 all point at the ORIGINAL room, and when the sentence moves to the reporting room, its anchors must point there instead. Now becomes then; today becomes that day; here becomes there; this becomes that; tomorrow becomes the next day; yesterday becomes the day before. Six shifts, one direction: near words go distant. The pattern is not six rules to memorise but one law repeated \u2014 the reporter stands one room away, and every near word walks with the sentence.' },
  { kind: 'para', text: 'The pronouns walk the same direction, but they walk by VANTAGE, not by table. "I am tired" reported by me about my sister becomes "She said she was tired" \u2014 the I became she because the person holding the tiredness changed vantage. Reported by me about myself, it stays first person: "I said I was tired." Reported by her about me, the I lands as he or you depending on who listens. There is no table to memorise; there is a question to ask at every pronoun: WHO is speaking NOW, and to WHOM? The vantage law answers every case \u2014 which is why this lesson teaches the question and not the cases.' },
  { kind: 'para', text: 'Put the three machines together and a full carry reads like a small translation into the past\u2019s dialect. Direct: "I will show you my project here tomorrow," Meena said. Reported: "Meena said she would show us her project there the next day." will stepped to would; I stepped to she by vantage; you became us because the listeners moved into the sentence; here became there; tomorrow became the next day. Five shifts, one sentence, and none of them optional \u2014 a carry that leaves even one anchor in the original room reads as direct speech wearing a fake moustache, and examiners spot fake moustaches instantly.' },
  { kind: 'para', text: 'One practice habit ties the six shifts together: the ANCHOR AUDIT. After writing any reported sentence, point at every small pointer word \u2014 now, here, this, that, today, tomorrow, yesterday, these \u2014 and ask which room it currently faces. If it still faces the original room, walk it: now to then, here to there, this to that, today to that day, tomorrow to the next day, yesterday to the day before. The audit takes ten seconds and it catches the single most common carry-error in real writing \u2014 the half-shifted sentence, where the tenses walked but the anchors stayed home. The exam hunts half-shifts; the audit retires them.' },
  { kind: 'figure', caption: 'The six shifts as arrows walking one direction \u2014 near words to distant words, the reporter\u2019s room deciding every landing', svg: svgShiftMap },
  { kind: 'callout', tone: 'insight', title: 'The vantage question replaces the pronoun table', text: 'At every pronoun in a reported sentence, ask: who is speaking now, and to whom? The answer re-seats the pronoun automatically. No table survives contact with a real conversation; the question does.' },
  { kind: 'image', caption: 'The office relay \u2014 one colleague speaks, another carries the words to a third: the shift\u2019s three rooms made visible. The picture carries no words.', src: '/figures/english/eng-3-3-message-relay.webp', alt: 'One colleague speaking on a phone while another carries a printed note across an office desk toward a listening teammate' },
]

const b33Tags: Block[] = [
  { kind: 'heading', text: 'The question tag\u2019s three laws' },
  { kind: 'para', text: 'Now the echo. A question tag is a two-word engine bolted to the end of a statement, and it runs on three laws. LAW ONE, the polarity flips: a positive statement takes a negative tag and a negative statement takes a positive tag \u2014 "You are ready, aren\u2019t you?" against "You aren\u2019t late, are you?" The seesaw never rests level; the tag exists to test the opposite of what was declared. LAW TWO, copy the auxiliary: the tag uses the statement\u2019s own auxiliary \u2014 are takes aren\u2019t, can takes can\u2019t, will takes won\u2019t, have takes haven\u2019t \u2014 and if the statement has no auxiliary at all, do, does or did steps in: "She plays well, doesn\u2019t she?" "They went home, didn\u2019t they?" LAW THREE, the pronoun matches the subject, always lowered to its pronoun form: "Meena plays" becomes doesn\u2019t SHE; "the train halts" becomes doesn\u2019t IT.' },
  { kind: 'para', text: 'Twelve worked tags pin the laws, and they deserve reading as a family because together they cover every auxiliary you will meet. Six positive statements tipping negative: You are ready, aren\u2019t you? \u2014 She plays well, doesn\u2019t she? \u2014 They went home, didn\u2019t they? \u2014 He can swim, can\u2019t he? \u2014 It will rain, won\u2019t it? \u2014 We have finished, haven\u2019t we? Six negative statements tipping positive: You aren\u2019t late, are you? \u2014 She doesn\u2019t know, does she? \u2014 They didn\u2019t call, did they? \u2014 He can\u2019t drive, can he? \u2014 plus the two specials the next section owns: I am on the list, aren\u2019t I? and Nobody called, did they? Read them aloud; the rhythm of the flip is the fastest way to own it.' },
  { kind: 'para', text: 'Why does English bolt this echo onto sentences at all? Because a tag converts a declaration into an invitation. "The report is ready" informs; "The report is ready, isn\u2019t it?" hands the listener the pen \u2014 confirm, correct, or add. Tags are the conversational handshake: in the office, on the train, in the exam\u2019s speaking test, the speaker who tags correctly sounds collaborative rather than bossy. The grammar is tiny \u2014 two words \u2014 but the social engineering inside it is enormous, which is why examiners drill it and why fluency examiners listen for it specifically.' },
  { kind: 'para', text: 'Intonation is the tag\u2019s secret third law, and it is worth a paragraph even though no exam prints it. A tag spoken with a FALLING tone \u2014 "You are ready, aren\u2019t you?" with the voice dropping \u2014 expects agreement; it is a confirmation dressed as a question. The same two words with a RISING tone genuinely ask; the speaker does not know the answer. Read the twelve worked tags both ways aloud and you will hear two different sentences wearing one spelling. In the speaking test, choosing the right tune for the right purpose \u2014 falling when you expect the nod, rising when you truly ask \u2014 is the fluency examiner\u2019s quiet tell of a speaker who owns the machine, not just its grammar.' },
  { kind: 'para', text: 'The do-support law also has a rhythm you can feel. Say the bare-verb statements aloud with their tags \u2014 \u201cShe plays well, doesn\u2019t she?\u201d, \u201cThey went home, didn\u2019t they?\u201d, \u201cYou take the metro, don\u2019t you?\u201d \u2014 and the do/does/did arrives half a beat before you think about it, because the English ear expects ONE auxiliary per clause: if the statement owned none, the tag must rent one, and rent is paid in tense. Does for the present-she, do for the present-you, did for any past. The rented auxiliary is the tag\u2019s only borrowed part; everything else \u2014 polarity, pronoun \u2014 is copied from the statement\u2019s own furniture.' },
  { kind: 'figure', caption: 'The polarity seesaw with the three tag laws \u2014 positive tips negative, negative tips positive, and the auxiliary always rides along', svg: svgSeesaw },
  { kind: 'table', caption: 'The twelve worked tags \u2014 the polarity engine\u2019s full family', head: ['statement', 'polarity', 'tag', 'the law at work'], rows: [
    ['You are ready', '+', 'aren\u2019t you?', 'copy are, flip, match you'],
    ['She plays well', '+', 'doesn\u2019t she?', 'no auxiliary \u2192 does steps in'],
    ['They went home', '+', 'didn\u2019t they?', 'no auxiliary \u2192 did steps in'],
    ['He can swim', '+', 'can\u2019t he?', 'copy can, flip'],
    ['It will rain', '+', 'won\u2019t it?', 'copy will, flip (will\u2019s negative is won\u2019t)'],
    ['We have finished', '+', 'haven\u2019t we?', 'copy have, flip'],
    ['You aren\u2019t late', '\u2212', 'are you?', 'negative statement, positive tag'],
    ['She doesn\u2019t know', '\u2212', 'does she?', 'flip back to positive'],
    ['They didn\u2019t call', '\u2212', 'did they?', 'flip; did returns alone'],
    ['He can\u2019t drive', '\u2212', 'can he?', 'flip; can returns alone'],
    ['I am on the list', '+', 'aren\u2019t I?', 'the am-special (never isn\u2019t)'],
    ['Nobody called', '+ form', 'did they?', 'nobody rides they + positive tag'],
  ] },
]

const b33Specials: Block[] = [
  { kind: 'heading', text: 'The four specials and the universal-tag habit' },
  { kind: 'para', text: 'The three laws bend in exactly four places, and each bend has a story. SPECIAL ONE: "I am on the list" takes "aren\u2019t I?" \u2014 never "isn\u2019t I", which no English speaker has ever said with a straight face; am simply has no natural negative contraction that fits the tag slot, and aren\u2019t was elected centuries ago and never stood down. SPECIAL TWO: "Let\u2019s take the metro" takes "shall we?" \u2014 the suggestion already carries its we, and shall is the old agreeable auxiliary that still works for a living in exactly this one sentence pattern. SPECIAL THREE: the imperative takes "will you?" (or won\u2019t you for emphasis) \u2014 "Open the window, will you?" \u2014 because a command politely checks the listener\u2019s willingness. SPECIAL FOUR: nobody, everybody, someone and their family ride they as their tag pronoun, and a semantically-negative subject with a positive FORM ("Nobody called") takes the POSITIVE tag: "Nobody called, did they?" \u2014 the form\u2019s polarity drives the engine, the meaning sits quietly in the pronoun.' },
  { kind: 'para', text: 'And now the affectionate census. Indian English carries a beloved habit: "isn\u2019t it?" as THE universal tag, bolted onto every statement regardless of its auxiliary \u2014 "You are coming, isn\u2019t it?", "She plays well, isn\u2019t it?", "They went home, isn\u2019t it?" The habit is democratic to a fault: every statement gets the same echo. The laws above are kinder to the listener: the auxiliary-copy law lets the tag echo the statement\u2019s own engine, which is why "You are coming, aren\u2019t you?" confirms more precisely and "They went home, didn\u2019t they?" sounds effortlessly native. Nobody is mocked here \u2014 the universal tag is a system, just not THIS system. Drill the twelve tags aloud for a week and the per-auxiliary echo starts arriving before you think about it; that is the whole method.' },
  { kind: 'para', text: 'The tag also closes this chapter\u2019s arc with the shift, because reported questions are where the two machines meet. A reported yes/no question drops into statement order and, in speech, often lands with a tag: "He asked if the report was ready" on paper; "He asked if the report was ready, didn\u2019t he?" in the corridor \u2014 the tag now reporting the ASKER\u2019S confidence, not the statement\u2019s content. And a reported wh-question never keeps the question\u2019s word order: "Where do you live?" becomes "He asked where I lived" \u2014 statement order, backshifted tense, vantage-shifted pronoun, no do-support anywhere. The shift and the tag, both owned, make the whole family of carried speech read like one machine instead of five exceptions.' },
  { kind: 'para', text: 'The specials also grade POLITENESS, and knowing their temperatures makes them useful rather than merely correct. "Let\u2019s..., shall we?" is the warmest invitation in the family \u2014 nobody refuses a shall-we; "Open the window, will you?" sits mid-scale, the polite demand between colleague-friends; "Open the window, won\u2019t you?" adds insistence \u2014 the speaker fully expects the window to open. And "aren\u2019t I?" carries no temperature at all: it is simply the only key that fits the am-lock. Match the tag to the moment and the listener feels the difference before they can name it \u2014 which is the whole craft of the small echo.' },
  { kind: 'para', text: 'Commands carry differently, and the difference is worth its own paragraph because the exam tests it. A reported command does NOT backshift into a that-clause; it walks into the to-infinitive with tell: \u201cClose the door\u201d becomes \u201cShe told me to close the door\u201d \u2014 and the negative rides the infinitive: \u201cShe told me not to close it.\u201d The tense never changes because the infinitive has none to lose; the machine here is verb PATTERN, not the staircase. Requests soften the same frame with ask: \u201cPlease pass the salt\u201d reports as \u201che asked me to pass the salt\u201d \u2014 the please dissolving into the politeness of ask. A learner who owns both frames \u2014 that-clauses for statements and questions, to-infinitives for commands and requests \u2014 owns the transformation section\u2019s whole answer key.' },
  { kind: 'figure', caption: 'The four specials \u2014 the only honest exceptions the tag system owns, each with its trigger and its fixed echo', svg: svgSpecials },
  { kind: 'callout', tone: 'warn', title: 'The two catches the exam hunts', text: 'One: "I am..." takes aren\u2019t I, never isn\u2019t I. Two: nobody/everybody take THEY \u2014 and a positive-form subject with negative meaning (Nobody called) takes the POSITIVE tag. Everything else runs the three laws straight.' },
]

const b33Terms: Block = { kind: 'terms', items: [
  { term: 'reported speech', def: 'carrying another speaker\u2019s words into a new room \u2014 the tenses, pronouns and room-anchors all re-seated by one machine.' },
  { term: 'reporting verb', def: 'the verb that does the carrying \u2014 said, asked, told, warned; a past-tense reporter pulls the shift, a present-tense one does not.' },
  { term: 'the backshift', def: 'the one-step descent of every tense on the staircase \u2014 present to past, past to past perfect, will to would, can to could, may to might, must to had to.' },
  { term: 'the collision', def: 'the shift\u2019s honest cost: past simple and present perfect both land on past perfect, so the direct room\u2019s distinction is erased and time must be re-added with words.' },
  { term: 'no-shift moments', def: 'universal truths, a present-tense reporter, and modals with no further past \u2014 the three legitimate refusals.' },
  { term: 'deictic shift', def: 'the room-anchors\u2019 walk: now-then, today-that day, here-there, this-that, tomorrow-the next day, yesterday-the day before.' },
  { term: 'vantage', def: 'the pronoun law\u2019s engine: who is speaking now, and to whom \u2014 the question that re-seats every pronoun without a table.' },
  { term: 'question tag', def: 'the two-word echo at a statement\u2019s end \u2014 polarity flipped, auxiliary copied, pronoun matched \u2014 turning a declaration into an invitation.' },
  { term: 'the universal tag', def: 'the Indian English habit of isn\u2019t-it on every statement \u2014 named with affection, drilled back to the per-auxiliary echo.' },
  { term: 'tell vs say', def: 'tell carries its listener (told ME), say stands alone (said TO me at most) \u2014 the transformation section\u2019s fastest correction.' },
  { term: 'do-support', def: 'the rented auxiliary: a statement with no engine of its own borrows do/does/did for its tag, paid in tense.' },
] }

const b33Formula: Block[] = [
  { kind: 'formula', name: 'The staircase', latex: 'present \\rightarrow past \\rightarrow past\\ perfect', note: 'every tense descends one floor when the reporter stands in the past.' },
  { kind: 'formula', name: 'The polarity law', latex: 'tag\\ polarity = \\neg\\ statement\\ polarity', note: 'the seesaw never rests level \u2014 positive tips negative and back.' },
  { kind: 'formula', name: 'The auxiliary-copy law', latex: 'no\\ auxiliary \\rightarrow do/does/did', note: 'the tag borrows the statement\u2019s engine; bare verbs borrow do-support.' },
  { kind: 'formula', name: 'The vantage law', latex: 'pronoun = f(reporter,\\ listener)', note: 'who is speaking now, and to whom \u2014 the question replaces the table.' },
]

const b33Quiz: Block = { kind: 'quiz', title: 'The shift and the tag \u2014 five checks', items: [
  { q: '"I have already eaten," Rahul said. Reported:', options: ['Rahul said he has already eaten.', 'Rahul said he ate already.', 'Rahul said he would have eaten.', 'Rahul said he had already eaten.'], answer: 3, explain: 'The reporting verb said stands in the past, so the present perfect descends one floor to past perfect \u2014 had already eaten. The eight-cell grid pins this landing exactly, and it is the same floor the past simple reaches \u2014 the staircase\u2019s honest collision.' },
  { q: 'Which statement\u2019s tag is built correctly?', options: ['She plays well, isn\u2019t it?', 'They went home, didn\u2019t they?', 'He can\u2019t drive, can\u2019t he?', 'It will rain, isn\u2019t it?'], answer: 1, explain: 'They went home has no auxiliary, so did steps in, the polarity flips (positive statement into negative tag didn\u2019t), and the pronoun they matches the subject \u2014 all three laws honoured. The universal isn\u2019t-it ignores the auxiliary-copy law; the can\u2019t-can pair forgot to flip; and will\u2019s tag is won\u2019t it.' },
  { q: '"Nobody called, ___?" The correct completion:', options: ['didn\u2019t they? \u2014 to match the negative meaning', 'did nobody? \u2014 copying the subject word', 'did they? \u2014 the positive tag the positive FORM demands', 'doesn\u2019t it? \u2014 the universal echo'], answer: 2, explain: 'Nobody is semantically negative but grammatically positive, and the polarity engine runs on FORM: a positive-form statement takes the positive tag. The pronoun law seats nobody\u2019s tag on they. The four specials\u2019 fourth case, pinned and drilled.' },
  { q: '"We are waiting here for the results," they said. Which reported version shifts EVERY anchor correctly?', options: ['They said they were waiting there for the results.', 'They said they are waiting here for the results.', 'They said they were waiting here for the results.', 'They said they had waited there for the results.'], answer: 0, explain: 'Three shifts in one: are descends to were, here walks to there, and the present continuous lands on past continuous. Option three leaves the anchor in the original room; option four over-shifts into the past perfect and changes the aspect; option one never shifts at all.' },
  { q: 'The no-shift moment in "The teacher said the Ganga rises in the Himalayas" survives because:', options: ['the reporting verb is said, and all said-sentences skip the shift', 'geography words are exempt from tense rules', 'the present simple has no past form', 'universal truths keep the present \u2014 the river has not moved'], answer: 3, explain: 'Universal truths are the first of the three honest no-shift moments: the fact holds in every room, so the descent would only lie. The other two refusals are the present-tense reporter and modals already parked on the lower floors \u2014 would, should, might, ought to.' },
] }

const svgDescentGrid = eng3Svg(720, 240, 'The eight-cell backshift descent as eight paired chips in four rows, with the collision row ringed where past simple and present perfect both land on past perfect', [
  eng3Box(10, 10, 700, 220, c31.paper, c31.teal, 12),
  eng3T(360, 30, 'THE EIGHT-CELL DESCENT \u2014 EVERY BACKSHIFT AS ONE PAIR', 12.5, c31.tealInk, 'middle', '700'),
  eng3Box(30, 48, 335, 30, c31.white, c31.mid, 6), eng3T(197, 68, 'present simple \u2192 past simple', 10.5, c31.ink),
  eng3Box(365, 48, 335, 30, c31.white, c31.mid, 6), eng3T(532, 68, 'present continuous \u2192 past continuous', 10.5, c31.ink),
  eng3Box(30, 84, 335, 30, c31.panel2, c31.red, 6), eng3T(197, 104, 'past simple \u2192 past perfect', 10.5, c31.ink),
  eng3Box(365, 84, 335, 30, c31.panel2, c31.red, 6), eng3T(532, 104, 'present perfect \u2192 past perfect', 10.5, c31.ink),
  eng3Box(30, 120, 335, 30, c31.white, c31.mid, 6), eng3T(197, 140, 'will \u2192 would', 10.5, c31.ink),
  eng3Box(365, 120, 335, 30, c31.white, c31.mid, 6), eng3T(532, 140, 'can \u2192 could', 10.5, c31.ink),
  eng3Box(30, 156, 335, 30, c31.white, c31.mid, 6), eng3T(197, 176, 'may \u2192 might', 10.5, c31.ink),
  eng3Box(365, 156, 335, 30, c31.white, c31.mid, 6), eng3T(532, 176, 'must \u2192 had to', 10.5, c31.ink),
  eng3T(360, 212, 'the ringed row is the honest collision \u2014 both cells land on past perfect, time re-added with words', 9.5, c31.tealInk),
])

const b33Ex: Block = { kind: 'exercises', title: 'The shift and the tag \u2014 fifteen questions', sets: [
  { level: 'L1', questions: [
    { q: 'Name the three laws every question tag runs on, in one breath each.', solution: ['Sol. \u2014 The three laws: polarity flips, auxiliary copies, pronoun matches.', 'Now, \u2014 polarity: a positive statement tips to a negative tag and the reverse.', 'Then, \u2014 the auxiliary: the tag reuses the statement\u2019s own engine, or do/does/did steps in.', 'So, \u2014 the pronoun: lowered to match the subject every time.', 'Hence, \u2014 three checks, two words, one echo that always tips.', 'And the speed \u2014 the three checks run in one breath once the auxiliary is spotted; the whole tag costs under five seconds of attention.'], answer: 'polarity flips; auxiliary copied (or do-support); pronoun matched' },
    { q: 'Give the eight backshift cells for: present simple, past simple, present continuous, present perfect, will, can, may, must.', solution: ['Sol. \u2014 The staircase descends floor by floor.', 'Now, \u2014 present simple lands on past simple; present continuous on past continuous.', 'Then, \u2014 past simple and present perfect BOTH land on past perfect (the collision).', 'So, \u2014 will becomes would, can becomes could, may becomes might, must becomes had to.', 'Hence, \u2014 eight cells, three floors, no new tense invented.'], answer: 'past simple / past perfect / past continuous / past perfect / would / could / might / had to',
      figures: [{ svg: svgDescentGrid, caption: 'The eight-cell descent \u2014 every backshift cell as one paired chip, the collision row ringed' }] },
    { q: 'Report this with the shift: "I am locking the office," the guard said.', solution: ['Sol. \u2014 The reporter (said) stands in the past, so the shift runs.', 'Now, \u2014 the present continuous descends to past continuous: was locking.', 'Then, \u2014 the vantage law re-seats I as he: the guard said he...', 'So, \u2014 "The guard said he was locking the office."', 'Hence, \u2014 two shifts, one sentence, no anchor left behind.',
    'And the read-aloud test \u2014 say the reported line into the room you are actually in; if any word still points at the guard\u2019s gate, it has not walked yet.'], answer: 'The guard said he was locking the office.' },
  ] },
  { level: 'L2', questions: [
    { q: 'Build the tags: (a) You are ready, (b) She plays well, (c) They went home, (d) He can swim, (e) It will rain.', solution: ['Sol. \u2014 Run the three laws on each engine.', 'Now, \u2014 (a) aren\u2019t you? (copy are, flip), (b) doesn\u2019t she? (do-support), (c) didn\u2019t they? (do-support).', 'Then, \u2014 (d) can\u2019t he? (copy can, flip), (e) won\u2019t it? (will\u2019s negative is won\u2019t).', 'So, \u2014 five tags, five flips, every auxiliary echoing its own statement.', 'Hence, \u2014 the per-auxiliary echo, not the universal one.'], answer: 'aren\u2019t you? / doesn\u2019t she? / didn\u2019t they? / can\u2019t he? / won\u2019t it?',
      figures: [{ svg: eng3Svg(740, 280, 'A backshift grid with four arrows carrying direct sentences onto their reported landings, each arrow labelled with the cell it rides', [
        eng3Box(10, 10, 720, 260, c31.paper, c31.teal, 12),
        eng3T(370, 38, 'THE GRID AT WORK \u2014 FOUR CARRIES, FOUR CELLS', 14, c31.tealInk, 'middle', '700'),
        eng3Box(40, 62, 300, 34, c31.white, c31.mid, 6), eng3T(190, 84, '"I am tired" \u2192 she said she WAS tired', 10.5, c31.ink),
        eng3Box(40, 106, 300, 34, c31.white, c31.mid, 6), eng3T(190, 128, '"We are waiting" \u2192 they said they WERE waiting', 10.5, c31.ink),
        eng3Box(40, 150, 300, 34, c31.panel2, c31.amber, 6), eng3T(190, 172, '"I called yesterday" \u2192 she said she HAD called', 10.5, c31.ink),
        eng3Box(40, 194, 300, 34, c31.panel2, c31.amber, 6), eng3T(190, 216, '"I have finished" \u2192 she said she HAD finished', 10.5, c31.ink),
        eng3Box(430, 66, 250, 46, c31.panel, c31.mid, 6), eng3T(555, 84, 'present simple \u2192 past simple', 11, c31.ink, 'middle', '700'), eng3T(555, 102, 'present continuous \u2192 past continuous', 10.5, c31.tealInk),
        eng3Box(430, 158, 250, 46, c31.panel2, c31.amber, 6), eng3T(555, 176, 'past simple \u2192 past perfect', 11, c31.ink, 'middle', '700'), eng3T(555, 194, 'present perfect \u2192 past perfect', 10.5, c31.amber),
        eng3Line(340, 79, 430, 84, c31.mid, 2), eng3Line(340, 123, 430, 127, c31.mid, 2), eng3Line(340, 167, 430, 172, c31.amber, 2), eng3Line(340, 211, 430, 216, c31.amber, 2),
        eng3T(370, 246, 'two cells share the floor \u2014 the collision the staircase honestly owns', 11, c31.tealInk),
      ]), caption: 'The backshift grid at work: four carries, four cells, one shared floor' }] },
    { q: 'Report with ALL anchors shifted: "I will show you my project here tomorrow," Meena said.', solution: ['Sol. \u2014 Five anchors, five walks.', 'Now, \u2014 will descends to would; the vantage law re-seats I as she and you as us (the listeners move into the sentence).', 'Then, \u2014 here walks to there; tomorrow walks to the next day.', 'So, \u2014 "Meena said she would show us her project there the next day."', 'Hence, \u2014 every near word went distant; nothing wears the original room anymore.'], answer: 'Meena said she would show us her project there the next day.' },
    { q: 'Tag these negatives: (a) You aren\u2019t late, (b) She doesn\u2019t know, (c) They didn\u2019t call, (d) He can\u2019t drive.', solution: ['Sol. \u2014 Negative statements tip positive tags.', 'Now, \u2014 (a) are you? \u2014 are returns alone.', 'Then, \u2014 (b) does she? and (c) did they? \u2014 do-support without the n\u2019t.', 'So, \u2014 (d) can he? \u2014 can returns alone.', 'Hence, \u2014 the seesaw levels only when the polarity flips.'], answer: 'are you? / does she? / did they? / can he?' },
  ] },
  { level: 'L3', questions: [
    { q: 'Report the question without question order: "Where do you live?" he asked her.', solution: ['Sol. \u2014 Reported questions drop into statement order \u2014 no do-support survives.', 'Now, \u2014 do disappears; the main verb descends: live becomes lived.', 'Then, \u2014 the vantage law re-seats you as she.', 'So, \u2014 "He asked her where she lived."', 'Hence, \u2014 statement order, backshift, vantage \u2014 the question\u2019s shape stays, its grammar walks.',
    'And the check \u2014 reread the reported line and confirm it can end with a full stop: if it still wants a question mark or a do-support, the question\u2019s old clothes are still on; strip them again.'], answer: 'He asked her where she lived.' },
    { q: 'Explain the collision with your own pair: give a direct past-simple sentence and a direct present-perfect sentence that report IDENTICALLY, then repair the ambiguity with words.', solution: ['Sol. \u2014 Two floors, one landing.', 'Now, \u2014 "I called yesterday" and "I have already called" both report as she said she had called.', 'Then, \u2014 the direct room\u2019s finished-time difference is erased by the one-step descent.', 'So, \u2014 repair with words, not tense heroics: "...she had called the previous day" or "...she had already called."', 'Hence, \u2014 know the collision; never pretend the shift preserves what it flattens.'], answer: 'both land on had called; the time walks back in with words' },
    { q: 'Tag the specials: (a) I am on the list, (b) Let\u2019s take the metro, (c) Open the window, (d) Nobody called.', solution: ['Sol. \u2014 The four bends of the three laws.', 'Now, \u2014 (a) aren\u2019t I? \u2014 am never contracts to isn\u2019t in a tag.', 'Then, \u2014 (b) shall we? \u2014 the suggestion\u2019s built-in echo; (c) will you? \u2014 the command\u2019s polite check.', 'So, \u2014 (d) did they? \u2014 nobody rides they, and the positive FORM takes the positive tag.', 'Hence, \u2014 four specials, memorised as a family, never as exceptions to fear.', 'And the lock \u2014 only the am-special and the nobody-special truly bend the three laws; shall-we and will-you merely plug empty slots, which is why the family stays small enough to carry.'], answer: 'aren\u2019t I? / shall we? / will you? / did they?' },
  ] },
  { level: 'L4', questions: [
    { q: 'A colleague writes: "She said she will submit the report tomorrow." Find both shift-errors and repair.', solution: ['Sol. \u2014 Two anchors refused to walk.', 'Now, \u2014 will must descend to would (said is past); tomorrow must walk to the next day (or that day).', 'Then, \u2014 repaired: "She said she would submit the report the next day."', 'So, \u2014 a carry that leaves one anchor behind reads as direct speech in disguise.', 'Hence, \u2014 audit tense and room-anchors as one pass, not two.'], answer: 'will becomes would; tomorrow becomes the next day' },
    { q: 'Convert to reported speech with the vantage law shown: "You must sign here before Friday," the clerk told me. Report it to your family.', solution: ['Sol. \u2014 The vantage question: who speaks now, to whom?', 'Now, \u2014 must descends to had to; here walks to there.', 'Then, \u2014 you becomes I (the family hears about ME); Friday survives as a named day \u2014 named dates are the anchors that resist the walk.', 'So, \u2014 "The clerk told me I had to sign there before Friday."', 'Hence, \u2014 vantage decides the pronoun; named dates are the anchors that may stay.'], answer: 'The clerk told me I had to sign there before Friday.' },
  ] },
  { level: 'L5', questions: [
    { q: 'Diagnose the classroom line: "You are coming, isn\u2019t it?" \u2014 name the habit, state which law it breaks, and give the two correct versions (statement tagged, and the whole line reported).',
      solution: ['Sol. \u2014 The universal-tag habit, named with affection.', 'Now, \u2014 isn\u2019t-it copies NO auxiliary: the statement\u2019s engine is are, so the tag must be aren\u2019t you.', 'Then, \u2014 correct as a tag: "You are coming, aren\u2019t you?"', 'So, \u2014 correct as a carry: "She asked if I was coming."', 'Hence, \u2014 the habit is a system, but not this system; the per-auxiliary echo is a week of drills away.'], answer: 'isn\u2019t-it breaks auxiliary-copy; aren\u2019t you? is the lawful echo' },
    { q: 'An editor\u2019s page: report these three at once, keeping every anchor honest \u2014 (1) "We may announce the results today," the principal said. (2) "I cannot open the portal," the student said. (3) "Have you seen my spectacles?" grandmother asked.',
      solution: ['Sol. \u2014 Three carries: a modal, a cannot, a yes/no question.', 'Now, \u2014 (1) may descends to might; today walks to that day: "...the principal said they might announce the results that day."', 'Then, \u2014 (2) can descends to could: "...the student said she could not open the portal."', 'So, \u2014 (3) statement order + vantage + backshift: "...grandmother asked whether I had seen her spectacles." (whether for the yes/no frame.)', 'Hence, \u2014 three machines, one pass, no anchor left in the direct room.'], answer: '(1) the principal said they might announce the results that day. (2) the student said she could not open the portal. (3) grandmother asked whether I had seen her spectacles.',
      figures: [{ svg: eng3Svg(760, 260, 'A relay carrying three sentences from the direct room through the reporting verb to their reported landings, with the shifts labelled on each lane', [
        eng3Box(10, 10, 740, 240, c31.paper, c31.teal, 12),
        eng3T(380, 38, 'THE RELAY \u2014 THREE CARRIES, ONE PASS', 14, c31.tealInk, 'middle', '700'),
        const3Lanes(),
        eng3T(380, 232, 'every lane walks tense, pronoun and anchor in the same pass', 11, c31.tealInk),
      ]), caption: 'The relay\u2019s three lanes: modal, negative modal, yes/no question \u2014 each carried whole' }] },
  ] },
  { level: 'L6', questions: [
    { q: 'The essay: "The echo and the staircase." Argue that reported speech and question tags are one social machine \u2014 the staircase carrying distance, the echo carrying invitation \u2014 using the collision\u2019s honesty, the vantage law and the universal-tag habit as your three grounds, and close on what a learner who owns both can do in a real conversation.', solution: ['Thesis \u2014 the shift and the tag are the same machine facing two directions: one carries words across rooms, the other invites the listener into the room.', 'Ground one \u2014 the collision: the staircase flattens past simple and present perfect, and the honest reporter re-adds time with words \u2014 grammar serves truth, not the other way round.', 'Ground two \u2014 the vantage law: pronouns re-seat by who-speaks-now, proof that reported speech is perspective management, not tense arithmetic.', 'Ground three \u2014 the universal tag: the isn\u2019t-it habit is a real system of a real speech community, and the per-auxiliary laws are the precision upgrade \u2014 grammar grows by refinement, not by mockery.', 'Synthesis \u2014 a learner who owns both machines can carry anyone\u2019s words to any room AND hand the listener the pen at every sentence\u2019s end.', 'The close \u2014 that double power is fluency\u2019s quiet signature: the staircase keeps the story honest, the echo keeps the conversation alive.',
    'And the method note \u2014 none of this mastery came from reading rules; it came from carrying real lines and reading real tags aloud, the same evidence-first discipline the tracker has been enforcing since ch.2 \u2014 grammar, too, is a craft kept on dates.'], answer: 'the staircase carries distance, the echo carries invitation \u2014 one machine, two faces' },
    { q: 'Stage the machine: write a six-line family WhatsApp exchange where a message is forwarded twice \u2014 once with the shift intact and once with the shift broken \u2014 then label every shift and tag decision, and state the rule the broken forward violated.', solution: ['Sol. \u2014 The forward chain is the shift\u2019s natural habitat.', 'Line one (original) \u2014 Dev: "I am reaching tonight; can you pick me up?"', 'Line two (forwarded intact) \u2014 Mausi: "Dev said he was reaching tonight and asked if I could pick him up." (am becomes was, can becomes could, vantage re-seats.)', 'Line three (forwarded broken) \u2014 Mama: "Dev said he is reaching tonight and asked if you can pick him up." (no backshift, no vantage walk.)', 'Line four (the repair) \u2014 the rule violated: the reporting verb\u2019s past pulls the staircase \u2014 said demands was and could.', 'Line five (the tag) \u2014 Dev\u2019s closing echo: "You\u2019re still coming, aren\u2019t you?"', 'Hence, \u2014 six lines, every shift and tag visible, and the broken forward shows why the laws exist.'], answer: 'the broken forward skipped the backshift and the vantage walk \u2014 said demands was and could' },
  ] },
] }

function const3Lanes(): string {
  const lanes: Array<[string, string, number, string]> = [
    ['"We may announce the results today,"', '...said they might announce the results that day.', 66, c31.mid],
    ['"I cannot open the portal,"', '...said she could not open the portal.', 134, c31.amber],
    ['"Have you seen my spectacles?"', '...asked whether I had seen her spectacles.', 202, c31.orange],
  ]
  return lanes.map(([a, b, y, ring]) =>
    eng3Box(40, y - 16, 320, 32, c31.white, ring, 6) + eng3T(200, y + 4, a, 10.5, c31.ink)
    + eng3Line(360, y, 420, y, ring, 2) + eng3Line(420, y - 4, 432, y, ring, 2) + eng3Line(420, y + 4, 432, y, ring, 2)
    + eng3Box(440, y - 16, 270, 32, c31.panel, ring, 6) + eng3T(575, y + 4, b, 10, c31.ink)).join('')
}

const b33Close: Block[] = [
  { kind: 'para', text: 'The relay is owned when a carried sentence reads like it was BORN in the reporting room \u2014 tense descended, pronouns re-seated by vantage, every near anchor walked distant, and not one room-word left behind. The staircase gave the shift its map, the collision taught its honesty, and the vantage question replaced the pronoun table you were dreading. None of it is new grammar; it is ch.2\u2019s grid running its reverse gear with the room changed.' },
  { kind: 'para', text: 'The echo closed the loop. Three laws \u2014 polarity flips, auxiliary copies, pronoun matches \u2014 build every lawful tag; four specials bend them in the places English itself bends; and the universal isn\u2019t-it, met with affection, retires after a week of per-auxiliary drills. A tag is two words, but it is the difference between informing and inviting \u2014 and examiners in every register, from the board paper to the fluency test, listen for exactly that difference.' },
  { kind: 'para', text: 'Chapter 3 has one room left, and it is the smallest: the articles and the prepositions \u2014 a, an, the, the zero article, and the in-on-at towers. The big machines you now own (the register, the ladder, the shift, the tag) all ride on these small words; the fluent hand is marked less by its conditionals than by its willingness to put THE in the right place and leave it out in the right place. 3.4 pays the small words their full due \u2014 bring the tracker, the log and the tag drills with you.' },
  { kind: 'para', text: 'One more para of honesty before the exercises: the shift and the tag reward the SAME study method the whole book has been building \u2014 drill on evidence, not on vibes. Take ten lines from a real conversation (a film, a family call, a match interview), carry them on paper, audit the anchors, and read the tags aloud in both tunes. The ten-line drill costs fifteen minutes; a week of them retires the universal-tag habit and the half-shift both. The staircase and the echo are not hard grammar \u2014 they are precise grammar, and precision responds to exactly this kind of small, honest repetition. Twenty more honest minutes and this lesson\u2019s machines are yours for keeps.' },
]

export const lessonEng303: Lesson = {
  id: 'eng-reported-speech-tags',
  number: '3.3',
  title: 'The Reported Speech and the Tags',
  concepts: ['reported speech', 'the backshift', 'the collision', 'no-shift moments', 'deictic shifts', 'the vantage law', 'question tags', 'the four specials'],
  objectives: [
    'Backshift every tense correctly along the eight-cell staircase, naming the past/perfect collision',
    'Apply the three honest no-shift moments instead of shifting reflexively',
    'Walk the six deictic shifts and re-seat pronouns by the vantage question',
    'Build lawful question tags with the polarity, auxiliary-copy and pronoun laws',
    'Deploy the four tag specials \u2014 aren\u2019t I, shall we, will you, did they \u2014 on demand',
    'Replace the universal isn\u2019t-it habit with the per-auxiliary echo',
  ],
  sources: ['murphy-egu-5e', 'swan-peu', 'cefr-coe-table3'],
  prerequisites: ['eng-conditional-ladder'],
  blocks: [...b33Open, ...b33Stair, ...b33Shifts, ...b33Tags, ...b33Specials, b33Terms, ...b33Formula, b33Quiz, b33Ex, ...b33Close],
}
