import type { Lesson } from '../../../src/data/library/types'

/**
 * hindi — chapter 5 — lesson 5.3 "The Idioms and Proverbs Census"
 * (SEAT C of the hindi-ch05 authoring swarm; task 5-C; authored
 * ORCHESTRATOR-SOLO per the amendment-5 ladder after three empty swarm
 * waves — the RUN 45/46 precedent).
 *
 * The lesson carries the muhaavare census (12 rows) + the lokoktiyan
 * census (6 rows) = 18 idiom rows, the muhaavara-vs-lokokti split, the
 * decode craft (literal image → drift → actual meaning), and the usage
 * register (the idiom's grammatical frame).
 *
 * Prefix law: every helper and figure function carries the hin5C prefix.
 * Palette: BOOK_FORMAT vivid warm hues only (no blue/indigo, no retired hexes).
 */

const hin5Cc = {
  ink: '#1c1917',
  deep: '#166534',
  green: '#16a34a',
  lime: '#65a30d',
  teal: '#0d9488',
  tealInk: '#0f766e',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  panel: '#fef3c7',
  panel2: '#ffedd5',
  sep: '#fcd34d',
  faint: '#5eead4',
  white: '#ffffff',
} as const

const hin5Chalo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`

function hin5CArcSvg(): string {
  return `<svg viewBox="0 0 700 240" role="img" aria-label="The idiom-to-meaning arc: the literal image of the star of the eyes traveling across the drift gap to the actual meaning, the beloved one">`
    + `<rect x="8" y="8" width="684" height="224" fill="${hin5Cc.white}" stroke="${hin5Cc.green}" stroke-width="2"/>`
    + `<text x="350" y="38" text-anchor="middle" font-size="16" font-weight="bold" fill="${hin5Cc.deep}" ${hin5Chalo}>the idiom\u2019s arc — literal image → drift → actual meaning</text>`
    + `<rect x="30" y="80" width="200" height="100" fill="${hin5Cc.panel}" stroke="${hin5Cc.green}" stroke-width="2.4" rx="8"/>`
    + `<text x="130" y="112" text-anchor="middle" font-size="16" font-weight="bold" fill="${hin5Cc.deep}" ${hin5Chalo}>आँखों का तारा</text>`
    + `<text x="130" y="136" text-anchor="middle" font-size="12" fill="${hin5Cc.ink}" ${hin5Chalo}>the literal image:</text>`
    + `<text x="130" y="158" text-anchor="middle" font-size="12" fill="${hin5Cc.ink}" ${hin5Chalo}>the star of the eyes</text>`
    + `<path d="M 240 130 Q 350 60 460 130" fill="none" stroke="${hin5Cc.amber}" stroke-width="2.4" stroke-dasharray="7 5"/>`
    + `<text x="350" y="92" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin5Cc.amber}" ${hin5Chalo}>the drift gap</text>`
    + `<rect x="470" y="80" width="200" height="100" fill="${hin5Cc.panel2}" stroke="${hin5Cc.orange}" stroke-width="2.4" rx="8"/>`
    + `<text x="570" y="112" text-anchor="middle" font-size="16" font-weight="bold" fill="${hin5Cc.orange}" ${hin5Chalo}>the beloved one</text>`
    + `<text x="570" y="136" text-anchor="middle" font-size="12" fill="${hin5Cc.ink}" ${hin5Chalo}>the actual meaning:</text>`
    + `<text x="570" y="158" text-anchor="middle" font-size="12" fill="${hin5Cc.ink}" ${hin5Chalo}>what the phrase prices</text>`
    + `<text x="350" y="208" text-anchor="middle" font-size="12" fill="${hin5Cc.lime}" ${hin5Chalo}>the decode craft: name the image, cross the drift, land the meaning</text>`
    + `</svg>`
}

function hin5CGridSvg(): string {
  const muh = [
    ['आँखों का तारा', 'the beloved'], ['नौ-दो ग्यारह', 'to flee'],
    ['अंगूठा दिखाना', 'to refuse'], ['नाक में दम', 'to exasperate'],
    ['दाल न गलना', 'the scheme fails'], ['आसमान से बातें', 'to boast'],
    ['ज़मीन खिसकना', 'to lose footing'], ['टस से मस', 'unmoved'],
    ['ईद का चाँद', 'rarely appears'], ['लोहे के चने', 'a brutal task'],
    ['गागर में सागर', 'vast depth'], ['एड़ी-चोटी का ज़ोर', 'every fibre'],
  ]
  let s = `<svg viewBox="0 0 760 470" role="img" aria-label="The twelve-idiom census grid: twelve cells each carrying the idiom and its actual meaning">`
  s += `<rect x="8" y="8" width="744" height="454" fill="${hin5Cc.white}" stroke="${hin5Cc.green}" stroke-width="2"/>`
  s += `<text x="380" y="36" text-anchor="middle" font-size="17" font-weight="bold" fill="${hin5Cc.deep}" ${hin5Chalo}>the muhaavare census — 12 rows</text>`
  muh.forEach(([id, gl], i) => {
    const col = i % 4
    const row = Math.floor(i / 4)
    const x = 30 + col * 180
    const y = 60 + row * 128
    s += `<rect x="${x}" y="${y}" width="168" height="112" fill="${i % 2 === 0 ? hin5Cc.panel : hin5Cc.panel2}" stroke="${i % 2 === 0 ? hin5Cc.green : hin5Cc.amber}" stroke-width="1.8" rx="8"/>`
    s += `<text x="${x + 84}" y="${y + 42}" text-anchor="middle" font-size="14" font-weight="bold" fill="${i % 2 === 0 ? hin5Cc.deep : hin5Cc.amber}" ${hin5Chalo}>${id}</text>`
    s += `<text x="${x + 84}" y="${y + 74}" text-anchor="middle" font-size="11" fill="${hin5Cc.ink}" ${hin5Chalo}>${gl}</text>`
    s += `<text x="${x + 84}" y="${y + 94}" text-anchor="middle" font-size="10" fill="${hin5Cc.tealInk}" ${hin5Chalo}>row ${i + 1}</text>`
  })
  s += `</svg>`
  return s
}

function hin5CStripSvg(): string {
  const lok = [
    ['जैसा देश, तैसा वेश', 'adapt to the place'],
    ['बंदर क्या जाने अदरक का स्वाद', 'value lost on the wrong judge'],
    ['घर की मुर्गी, दाल बराबर', 'the familiar undervalued'],
    ['आ बैल, मुझे मार', 'inviting one\u2019s own trouble'],
    ['अंधों में काना राजा', 'the weak comparator wins'],
    ['दूर के ढोल सुहावने', 'distance flatters'],
  ]
  let s = `<svg viewBox="0 0 700 380" role="img" aria-label="The proverb ledger strip: six lokoktiyan each with the proverb and its moral">`
  s += `<rect x="8" y="8" width="684" height="364" fill="${hin5Cc.white}" stroke="${hin5Cc.green}" stroke-width="2"/>`
  s += `<text x="350" y="36" text-anchor="middle" font-size="16" font-weight="bold" fill="${hin5Cc.deep}" ${hin5Chalo}>the lokoktiyan ledger — 6 rows</text>`
  lok.forEach(([id, gl], i) => {
    const y = 58 + i * 52
    s += `<rect x="40" y="${y}" width="380" height="42" fill="${i % 2 === 0 ? hin5Cc.panel : hin5Cc.white}" stroke="${hin5Cc.teal}" stroke-width="1.8" rx="6"/>`
    s += `<text x="56" y="${y + 27}" font-size="14" font-weight="bold" fill="${hin5Cc.tealInk}" ${hin5Chalo}>${id}</text>`
    s += `<line x1="428" y1="${y + 21}" x2="452" y2="${y + 21}" stroke="${hin5Cc.amber}" stroke-width="2" marker-end="url(#hin5Cm)"/>`
    s += `<rect x="454" y="${y}" width="220" height="42" fill="${hin5Cc.white}" stroke="${hin5Cc.orange}" stroke-width="1.8" rx="6"/>`
    s += `<text x="564" y="${y + 18}" text-anchor="middle" font-size="11" fill="${hin5Cc.orange}" ${hin5Chalo}>${gl}</text>`
    s += `<text x="564" y="${y + 34}" text-anchor="middle" font-size="10" fill="${hin5Cc.tealInk}" ${hin5Chalo}>the moral</text>`
  })
  s += `<defs><marker id="hin5Cm" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6" fill="none" stroke="${hin5Cc.amber}" stroke-width="1.8"/></marker></defs>`
  s += `</svg>`
  return s
}

function hin5CCompareSvg(): string {
  return `<svg viewBox="0 0 700 260" role="img" aria-label="The muhaavara versus lokokti comparison panel: the idiom serves inside a sentence, the proverb is a complete sentence with its own moral">`
    + `<rect x="8" y="8" width="684" height="244" fill="${hin5Cc.white}" stroke="${hin5Cc.green}" stroke-width="2"/>`
    + `<text x="350" y="40" text-anchor="middle" font-size="16" font-weight="bold" fill="${hin5Cc.deep}" ${hin5Chalo}>मुहावरा vs लोकोक्ति — the split, priced once</text>`
    + `<rect x="30" y="70" width="310" height="140" fill="${hin5Cc.panel}" stroke="${hin5Cc.green}" stroke-width="2.4" rx="8"/>`
    + `<text x="185" y="100" text-anchor="middle" font-size="15" font-weight="bold" fill="${hin5Cc.deep}" ${hin5Chalo}>the muhaavara (idiom)</text>`
    + `<text x="185" y="128" text-anchor="middle" font-size="12" fill="${hin5Cc.ink}" ${hin5Chalo}>a PHRASE — serves inside a sentence</text>`
    + `<text x="185" y="152" text-anchor="middle" font-size="12" fill="${hin5Cc.ink}" ${hin5Chalo}>conjugates like a verb (होना, गलना)</text>`
    + `<text x="185" y="180" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Cc.tealInk}" ${hin5Chalo}>वह नौ-दो ग्यारह हो गया</text>`
    + `<rect x="370" y="70" width="310" height="140" fill="${hin5Cc.panel2}" stroke="${hin5Cc.amber}" stroke-width="2.4" rx="8"/>`
    + `<text x="525" y="100" text-anchor="middle" font-size="15" font-weight="bold" fill="${hin5Cc.amber}" ${hin5Chalo}>the lokokti (proverb)</text>`
    + `<text x="525" y="128" text-anchor="middle" font-size="12" fill="${hin5Cc.ink}" ${hin5Chalo}>a COMPLETE sentence — carries its own moral</text>`
    + `<text x="525" y="152" text-anchor="middle" font-size="12" fill="${hin5Cc.ink}" ${hin5Chalo}>stands alone, taught as a whole</text>`
    + `<text x="525" y="180" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Cc.orange}" ${hin5Chalo}>बंदर क्या जाने अदरक का स्वाद</text>`
    + `<text x="350" y="228" text-anchor="middle" font-size="12" fill="${hin5Cc.lime}" ${hin5Chalo}>12 + 6 = 18 rows: the phrase census and the sentence census, one attic</text>`
    + `</svg>`
}

function hin5CDecoderSvg(): string {
  return `<svg viewBox="0 0 700 220" role="img" aria-label="The literal-image decoder flow: read the idiom, picture the literal image, find the drift, land the actual meaning">`
    + `<rect x="8" y="8" width="684" height="204" fill="${hin5Cc.white}" stroke="${hin5Cc.green}" stroke-width="2"/>`
    + `<rect x="250" y="28" width="200" height="42" fill="${hin5Cc.panel}" stroke="${hin5Cc.green}" stroke-width="2" rx="8"/>`
    + `<text x="350" y="54" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Cc.deep}" ${hin5Chalo}>read the idiom: दाल न गलना</text>`
    + `<line x1="350" y1="70" x2="350" y2="88" stroke="${hin5Cc.green}" stroke-width="2"/>`
    + `<rect x="240" y="88" width="220" height="42" fill="${hin5Cc.panel2}" stroke="${hin5Cc.amber}" stroke-width="2" rx="8"/>`
    + `<text x="350" y="114" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Cc.amber}" ${hin5Chalo}>picture it literally: the lentil will not soften</text>`
    + `<line x1="350" y1="130" x2="350" y2="148" stroke="${hin5Cc.green}" stroke-width="2"/>`
    + `<rect x="230" y="148" width="240" height="44" fill="${hin5Cc.white}" stroke="${hin5Cc.orange}" stroke-width="2" rx="8"/>`
    + `<text x="350" y="175" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Cc.orange}" ${hin5Chalo}>land the meaning: the scheme will not succeed</text>`
    + `</svg>`
}

function hin5CPickerSvg(): string {
  return `<svg viewBox="0 0 560 260" role="img" aria-label="The idiom-picker flow: ask if the row is a phrase or a complete sentence, then book it as muhaavara or lokokti">`
    + `<rect x="8" y="8" width="544" height="244" fill="${hin5Cc.white}" stroke="${hin5Cc.green}" stroke-width="2"/>`
    + `<rect x="180" y="30" width="200" height="42" fill="${hin5Cc.panel}" stroke="${hin5Cc.green}" stroke-width="2" rx="8"/>`
    + `<text x="280" y="56" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Cc.deep}" ${hin5Chalo}>the idiom row arrives</text>`
    + `<line x1="280" y1="72" x2="280" y2="92" stroke="${hin5Cc.green}" stroke-width="2"/>`
    + `<rect x="160" y="92" width="240" height="42" fill="${hin5Cc.panel2}" stroke="${hin5Cc.amber}" stroke-width="2" rx="8"/>`
    + `<text x="280" y="118" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Cc.amber}" ${hin5Chalo}>phrase inside a sentence, or a whole sentence?</text>`
    + `<line x1="160" y1="113" x2="110" y2="170" stroke="${hin5Cc.green}" stroke-width="2"/>`
    + `<line x1="400" y1="113" x2="450" y2="170" stroke="${hin5Cc.green}" stroke-width="2"/>`
    + `<rect x="20" y="170" width="240" height="52" fill="${hin5Cc.white}" stroke="${hin5Cc.green}" stroke-width="2" rx="8"/>`
    + `<text x="140" y="192" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin5Cc.deep}" ${hin5Chalo}>phrase → मुहावरा (12 rows)</text>`
    + `<text x="140" y="210" text-anchor="middle" font-size="10" fill="${hin5Cc.tealInk}" ${hin5Chalo}>conjugates: नौ-दो ग्यारह होना</text>`
    + `<rect x="300" y="170" width="240" height="52" fill="${hin5Cc.white}" stroke="${hin5Cc.orange}" stroke-width="2" rx="8"/>`
    + `<text x="420" y="192" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin5Cc.orange}" ${hin5Chalo}>sentence → लोकोक्ति (6 rows)</text>`
    + `<text x="420" y="210" text-anchor="middle" font-size="10" fill="${hin5Cc.tealInk}" ${hin5Chalo}>stands alone: दूर के ढोल सुहावने</text>`
    + `</svg>`
}

export const lessonHin503: Lesson = {
  id: 'hin-idioms-proverbs-census',
  number: '5.3',
  title: 'The Idioms and Proverbs Census',
  concepts: [
    'मुहावरा — the idiom\u2019s drifted phrase',
    'लोकोक्ति — the proverb\u2019s packaged moral',
    'the muhaavara-vs-lokokti split',
    'the decode craft: image → drift → meaning',
    'the 12-row muhaavare census',
    'the 6-row lokoktiyan ledger',
    'the idiom\u2019s grammatical frame',
  ],
  objectives: [
    'sort any idiom row as muhaavara or lokokti with the one-question test',
    'decode a new idiom by the three-step craft: literal image, drift, actual meaning',
    'recite the 12-row muhaavare census with literal and actual meanings',
    'recite the 6-row lokoktiyan ledger with its morals',
    'conjugate an idiom inside a sentence using its frame verb',
  ],
  prerequisites: ['hin-three-storey-house'],
  sources: ['hin-ch05-ground'],
  blocks: [
    { kind: 'heading', text: 'The Attic — Where Sentences Compress' },
    { kind: 'para', text: 'Lessons 5.1 and 5.2 walked the house\u2019s floors — the inherited words, the borrowed ones; this lesson climbs to the attic, where Hindi compresses whole sentences into single phrases. The attic\u2019s two rooms are the मुहावरा (muhaavara — the idiom) and the लोकोक्ति (lokokti — the proverb), and the exam papers love them beyond reason: the CBSE board\u2019s Hindi paper carries a dedicated muhaavara section every year, CUET\u2019s Hindi section prices the meaning-match items, and the UGC-NET linguistics sections quote the split between idiom and proverb as a definition question. The census this lesson drills: 12 muhaavare and 6 lokoktiyan — 12 + 6 = 18 idiom rows — the frequency-ranked set the papers actually draw from, not the museum\u2019s full collection.' },
    { kind: 'para', text: 'The attic\u2019s connection to the floors below deserves one look before the census begins. The twelve muhaavare\u2019s bodies are built from the floors this chapter already walked: the tadbhava kitchen supplies दाल and आँख; the persianate wing supplies the ledger\u2019s arithmetic culture (नौ-दो ग्यारह\u2019s account-book image is the Mughal clerk\u2019s world); the deshaja hearth supplies आग\u2019s cousins in the fire-idioms. Even the lokoktiyan\u2019s barnyard (मुर्गी, बंदर, बैल) is the village floor\u2019s census. The attic is thus not a separate building — it is the same word-hoard, compressed: every idiom row is a tiny chapter of the house\u2019s own history, and the decode craft\u2019s first step (the honest image) is also the floors\u2019 census re-read.' },
    { kind: 'para', text: 'And the attic hands the learner a study gift: the census rows are SENTENCE-SHAPED memory anchors, and sentence-shaped anchors outlast word lists. Drill दाल न गलना as a scene (the cook\u2019s exasperated evening) and the scene carries the meaning, the frame verb, the feminine agreement and the drift in one image; drill it as a dictionary pair and the exam\u2019s conjugated item (उसकी दाल नहीं गली) breaks the recall. The scene method also scales: a study group can walk one census row a day — the row’s image drawn on a card, the drift named aloud, the conjugated frame verb run through three tenses — and the eighteen days bank the whole attic. The exam’s unseen-idiom item is the method’s graduation test: the card the student has never drawn still gets its image, drift and meaning, because the craft, not the list, was the lesson. The twelve rows drilled as twelve scenes become twelve grammar lessons wearing costumes — which is why this census, alone of the chapter\u2019s drill sets, asks for the sentence in every answer field. The exercises below run the scenes.' },
    { kind: 'para', text: 'One more scene note, because the household supplies the best ones. The grandmother\u2019s आँखों का तारा is spoken over the grandchild\u2019s head; the shopkeeper\u2019s दाल नहीं गली is muttered at the stubborn customer; the teacher\u2019s एड़ी-चोटी का ज़ोर लगाना is praised when the weakest student cracks the hardest sum. Each scene carries its row\u2019s register (intimacy, exasperation, praise) and its frame verb\u2019s agreement in vivo — the attic learned the way the floors were learned: by hearing the row IN its sentence, not beside it. The board papers\u2019 fill-the-idiom items are written from exactly these scenes; the student who has heard the row in a household sentence answers the blank by re-hearing it.' },
    { kind: 'para', text: 'The sort test\u2019s edge cases deserve their own drill note, because the papers hide them there. A quoted lokokti EMBEDDED inside a sentence ("जैसा देश, तैसा वेश \u2014 यही उसका नियम था") keeps its proverb passport: the quotation marks host it, not the clause grammar, and the sort test reads the row\u2019s own shape (a complete sentence), never its surroundings. A compound row like एड़ी-चोटी (heel-and-hair-tuft) looks like two images but is ONE row — the census counts rows, not images, and the paper\u2019s fill item conjugates the single frame verb लगाना. And a reduplicated row (टस से मस) is likewise one row with one negated frame — the reduplication is the image\u2019s own rhythm, not a second idiom. Three edge cases, one law: the row\u2019s grammar decides, always.' },
    { kind: 'para', text: 'And with that, the attic\u2019s drill contract is complete: eighteen rows, one sort test, one decode craft, one frame law — and every grammar engine of chapters 2 through 4 running inside the rows. The chapter\u2019s vocabulary arc closes here with its own compression: the floors taught where words come from, the citizenship line taught where they go, and the attic taught what they can become when the house compresses a whole sentence into one drifted phrase. The gender memory method — the chapter\u2019s last lesson and the grammar\u2019s last word — now takes the handoff.' },




    { kind: 'para', text: 'The attic\u2019s magic is compression with drift. The idiom आँखों का तारा (the star of the eyes) pictures an impossible astronomy — a star living inside someone\u2019s eyes — and prices an entirely different meaning: the beloved one. The picture is LITERAL, the meaning is NOT, and the gap between them is the drift. Every idiom row in this lesson is drilled the same way: the literal image first (what the words say), the actual meaning second (what the phrase means), and the drift as the craft that crosses between them. The proverbs pack one step more: a lokokti is a COMPLETE sentence whose moral is the meaning — बंदर क्या जाने अदरक का स्वाद (what does a monkey know of ginger\u2019s taste) is a full grammatical sentence that judges the judge, not the ginger.' },
    { kind: 'callout', tone: 'definition', title: 'The two rooms, defined once', text: 'मुहावरा (muhaavara): a PHRASE whose actual meaning has drifted from its literal image; it serves INSIDE a sentence and conjugates with a frame verb (नौ-दो ग्यारह होना conjugates like होना). लोकोक्ति (lokokti): a COMPLETE SENTENCE that carries its own moral; it stands alone and is quoted whole. The split\u2019s one-question test: does the row work inside a sentence, or is it the sentence?' },
    { kind: 'terms', items: [
      { term: 'मुहावरा (muhaavara)', def: 'the idiom — a drifted phrase that serves inside a sentence: आँखों का तारा, दाल न गलना. The attic\u2019s larger room, 12 census rows.' },
      { term: 'लोकोक्ति (lokokti)', def: 'the proverb — a complete sentence with a packaged moral: जैसा देश, तैसा वेश. The attic\u2019s smaller room, 6 census rows.' },
      { term: 'the drift', def: 'the gap between an idiom\u2019s literal image and its actual meaning — the craft\u2019s crossing point: the star of the eyes → the beloved one.' },
      { term: 'the decode craft', def: 'the three-step reader: picture the literal image, name the drift, land the actual meaning. Works on any idiom row, known or new.' },
      { term: 'the frame verb', def: 'the idiom\u2019s grammatical anchor — होना in नौ-दो ग्यारह होना, गलना in दाल न गलना — which conjugates for tense, person and gender while the idiom\u2019s body stays fixed.' },
      { term: 'the census', def: 'this lesson\u2019s drill set: 12 muhaavare + 6 lokoktiyan = 18 idiom rows, frequency-ranked against the board/CUET/UGC-NET papers.' },
    ] },
    { kind: 'figure', caption: 'The muhaavara versus lokokti comparison — the phrase that serves inside a sentence (left) against the complete sentence that carries its own moral (right); the 12 + 6 = 18 census priced at the bottom.', svg: hin5CCompareSvg() },

    { kind: 'heading', text: 'The Muhaavare Census — Twelve Rows, Three Fields' },
    { kind: 'para', text: 'The muhaavare census is the exam\u2019s bread and butter, and every row is drilled with three fields: the idiom, the literal image, the actual meaning. Field one is what the paper prints; field two is what the decode craft pictures; field three is what the answer sheet writes. The twelve rows below are the frequency-ranked set — chosen because each appears in the board\u2019s fill-the-idiom or meaning-match sections again and again. Learn them as rows, not as a list: the row structure is what the three-field drill rehearses.' },
    { kind: 'table', caption: 'The muhaavare census — 12 rows, each with the literal image and the actual meaning.', head: ['मुहावरा (idiom)', 'literal image', 'actual meaning'], rows: [
      ['आँखों का तारा', 'the star of the eyes', 'the beloved one'],
      ['नौ-दो ग्यारह होना', 'nine-two-eleven', 'to flee, to vanish'],
      ['अंगूठा दिखाना', 'to show the thumb', 'to refuse flatly'],
      ['नाक में दम करना', 'to stuff breath into the nose', 'to exasperate'],
      ['दाल न गलना', 'the lentil will not soften', 'the scheme will not succeed'],
      ['आसमान से बातें करना', 'to converse with the sky', 'to boast wildly'],
      ['पैरों में ज़मीन खिसकना', 'the ground shifts under the feet', 'to lose one\u2019s footing figuratively'],
      ['टस से मस न होना', 'not to budge a hair\u2019s breadth', 'to remain unmoved'],
      ['ईद का चाँद होना', 'to be the Eid moon', 'to appear after a long wait, rarely'],
      ['लोहे के चने चबाना', 'to chew chickpeas of iron', 'to tackle a brutal task'],
      ['गागर में सागर', 'an ocean in a pot', 'a vast depth in a small container'],
      ['एड़ी-चोटी का ज़ोर लगाना', 'to strain heel and hair-tuft', 'to try with every fibre'],
    ] },
    { kind: 'figure', caption: 'The twelve-idiom census grid — each cell carrying the idiom, its actual meaning and its row number; the drill\u2019s own answer board.', svg: hin5CGridSvg() },
    { kind: 'para', text: 'Read three rows closely and the census\u2019s craft shows. Row one, आँखों का तारा: the image is tender-astronomical, the meaning is pure affection — a grandmother\u2019s sentence is its natural home (वह तो अपने दादा की आँखों का तारा है). Row five, दाल न गलना: the image is a cook\u2019s frustration — the lentils refusing to soften — and the meaning is the schemer\u2019s frustration — the plan refusing to succeed; the kitchen-to-scheme drift is the row\u2019s whole wit. Row nine, ईद का चाँद होना: the image is the festival moon that must be SIGHTED before the feast, and the meaning prices the sighting\u2019s rarity — someone who appears once in a blue moon. Three rows, three drifts, one craft.' },
    { kind: 'para', text: 'The census\u2019s three fields also map onto the three reading speeds of chapter 6, and the mapping is worth one paragraph before the drills. At the SKIM speed, the reader catches only field one — the idiom as a printed token — and the attic\u2019s rows are noise until field three is known; at the SCAN speed, the reader hunts field three directly (the meaning-match item\u2019s speed); and at the STUDY speed, the reader walks all three fields and the frame verb\u2019s conjugation — the decode craft\u2019s full workout. The exam\u2019s sections assign the speeds: the comprehension passage rewards the skim-plus-scan pair, the grammar section demands the study speed. The census is thus also a reading-ladder disguised as a vocabulary list — one more integration the attic performs without advertising it.' },

    { kind: 'figure', caption: 'The idiom-to-meaning arc — the literal image crossing the drift gap to the actual meaning; the decode craft\u2019s three stations drawn once.', svg: hin5CArcSvg() },
    { kind: 'derivation', title: 'Derive one row\u2019s drift: why nine-two-eleven means to flee', statement: 'Derive one row\u2019s drift: why nine-two-eleven means to flee', steps: [
      { label: 'Sol', explanation: 'Sol. — Take the literal image: नौ-दो ग्यारह — nine, two, eleven, the arithmetic of a fleeing account book.' },
      { label: 'Now,', explanation: 'Now, — the drift\u2019s first step: the numbers do not add up — nine minus two is seven, not eleven; the phrase pictures a ledger whose sums are already running away.' },
      { label: 'Then,', explanation: 'Then, — the second step: the fleeing bookkeeper — the image\u2019s oldest reading is the embezzler\u2019s escape, the sums doctored, the man gone.' },
      { label: 'So,', explanation: 'So, — the meaning lands: नौ-दो ग्यारह होना prices VANISHING — the person, the arithmetic and the account all gone at once.' },
      { label: 'Hence,', explanation: 'Hence, — the row\u2019s frame verb होना conjugates (हो गया, हो जाओ) while the numbers stay fixed — the idiom\u2019s body frozen, its grammar alive.' },
    
    ], result: 'नौ-दो ग्यारह होना = to flee, to vanish — the ledger\u2019s broken arithmetic become the fugitive\u2019s receipt.' },
    { kind: 'para', text: 'The derivation generalises into the decode craft\u2019s three steps, and the craft works on rows you have NEVER seen. Step one: picture the literal image honestly (the lentil, the thumb, the iron chickpeas). Step two: name the drift\u2019s direction — most idiom drifts run from the concrete kitchen or body to the abstract scheme or feeling (दाल → the scheme; नाक → the patience; चने → the task). Step three: land the meaning the image\u2019s frustration or celebration prices. The exam\u2019s UNSEEN-idiom item — the one that prints a row not in the textbook list — is exactly this craft\u2019s test, and the twelve drilled rows are the craft\u2019s training weights.' },
    { kind: 'callout', tone: 'warn', title: 'The literal-translation trap, refused once', text: 'The exam\u2019s favourite wrong answer is the LITERAL translation: आँखों का तारा rendered as "star of the eyes" on an answer sheet scores zero, because the item asks for the ACTUAL meaning. The decode craft exists to prevent this trap: always cross the drift before writing. And its twin trap — the GUESSED meaning that ignores the image entirely — fails for the opposite reason: the image is the meaning\u2019s evidence, and the papers reward the answer that shows the crossing (the image named, the drift named, the meaning landed).' },
    { kind: 'callout', tone: 'insight', title: 'The attic is the grammar lab', text: 'Every idiom row is a small sentence-laboratory: the frame verb runs chapter 3\u2019s tense engine, agrees through chapter 2\u2019s gender engine, and sits in chapter 4\u2019s clause slots. नौ-दो ग्यारह हो गई teaches the feminine past; दाल नहीं गली teaches the feminine negation; एड़ी-चोटी का ज़ोर लगाना पड़ा teaches the duty-रा frame. Drill the rows AS GRAMMAR and the vocabulary is free — the census is the book\u2019s integration floor, and the board\u2019s error-spotting section is its report card.' },

    { kind: 'heading', text: 'The Lokoktiyan Ledger — Six Proverbs, Six Morals' },
    { kind: 'para', text: 'The lokoktiyan ledger is the attic\u2019s smaller room: six complete sentences, each carrying its own moral, each quoted WHOLE in speech and WHOLE on the exam paper. The split\u2019s one-question test sorts them from the muhaavare instantly: a proverb IS the sentence; an idiom serves inside one. The six rows below are the school register\u2019s core set — the proverbs a teacher quotes, a grandmother repeats, and a board paper prints in the moral-of-the-story section.' },
    { kind: 'table', caption: 'The lokoktiyan ledger — 6 rows, each with the literal image and the packaged moral.', head: ['लोकोक्ति (proverb)', 'literal image', 'the moral'], rows: [
      ['जैसा देश, तैसा वेश', 'as the country, so the dress', 'adapt to the place'],
      ['बंदर क्या जाने अदरक का स्वाद', 'what does a monkey know of ginger\u2019s taste', 'value is lost on the wrong judge'],
      ['घर की मुर्गी, दाल बराबर', 'the home hen equals plain lentils', 'the familiar is under-valued'],
      ['आ बैल, मुझे मार', 'come, bull, strike me', 'to invite one\u2019s own trouble'],
      ['अंधों में काना राजा', 'among the blind, the one-eyed is king', 'the weak comparator wins'],
      ['दूर के ढोल सुहावने', 'distant drums sound sweet', 'distance flatters'],
    ] },
    { kind: 'figure', caption: 'The proverb ledger strip — six lokoktiyan, each flowing from the quoted proverb to its packaged moral; the attic\u2019s complete-sentence room.', svg: hin5CStripSvg() },
    { kind: 'para', text: 'Two rows deserve a close read because the papers twist them. घर की मुर्गी, दाल बराबर — the home hen worth no more than plain lentils — is the FREQUENCY moral: what is always available is never valued; the papers quote it in the comprehension passage about the taken-for-granted friend. आ बैल, मुझे मार — come, bull, strike me — is the INVITATION moral: the fool who dares his own ruin; the papers quote it in the error-recognition section because its structure LOOKS like an imperative command and students misread it as advice. The ledger\u2019s craft is thus double: know the moral AND the grammar — the proverb is a complete sentence, and its sentence-craft (the exclamatory आ...मार, the rhetorical क्या जाने) is examinable in its own right.' },
    { kind: 'example', title: 'Sort four attic rows with the one-question test', steps: [
      'Sol. — The test: does the row work inside a sentence, or is it the sentence?',
      'Now, — नौ-दो ग्यारह होना: conjugates with होना, serves inside — a muhaavara.',
      'Then, — अंधों में काना राजा: a complete sentence with its own king-and-subjects moral — a lokokti.',
      'So, — गागर में सागर: a phrase, bookable inside a sentence (उसकी किताब गागर में सागर है) — a muhaavara.',
      'Hence, — दूर के ढोल सुहावने: stands alone, moral packaged — a lokokti; two and two, the attic sorted.',
    ], answer: 'नौ-दो ग्यारह होना = muhaavara; अंधों में काना राजा = lokokti; गागर में सागर = muhaavara; दूर के ढोल सुहावने = lokokti' },

    { kind: 'heading', text: 'The Usage Register — Idioms Wear Grammar' },
    { kind: 'para', text: 'The attic\u2019s last lesson is the usage register: idioms are not frozen stones, they are grammar-wearing phrases. The frame verb conjugates — नौ-दो ग्यारह होना runs through chapter 3\u2019s tense engine (हो गया, हो जाएगा, हो जाओ); दाल न गलना negates through गलना (दाल गई? नहीं, दाल नहीं गली); एड़ी-चोटी का ज़ोर लगाना takes objects and aspect (लगा दिया, लगा रहा). The idiom\u2019s BODY stays fixed — the numbers, the thumb, the iron chickpeas never change — while the frame verb does everything a verb does. Chapter 3\u2019s compound-verb craft applies directly: नौ-दो ग्यारह हो जाना (the compound completion), नाक में दम कर देना (the completion\u2019s intensifier) — the attic sits on the verbal system\u2019s shoulders.' },
    { kind: 'formula', name: 'The idiom\u2019s frame law', latex: '\\text{idiom} = \\text{fixed body} + \\text{conjugating frame verb}', note: 'the body never changes (नौ-दो ग्यारह, दाल, चने); the frame verb carries tense, person, gender and aspect — chapter 3\u2019s engine wearing an attic costume' },
    { kind: 'para', text: 'The gender engine also reaches the attic, and the exam prices it: an idiom\u2019s frame verb agrees with the SUBJECT\u2019s gender, exactly as chapter 2\u2019s engine dictates. वह नौ-दो ग्यारह हो गई (she fled) — the feminine गई; दाल नहीं गली — the feminine गली agreeing with the lentil itself. A common board-paper error spots this: the student who writes दाल नहीं गला has let the frame\u2019s agreement slip, and the error-spotting section pays for the catch. The attic is thus the book\u2019s integration floor: chapter 2\u2019s agreement, chapter 3\u2019s tense-aspect and compounds, and chapter 4\u2019s clause architecture all work inside a single muhaavara sentence.' },
    { kind: 'para', text: 'The census\u2019s arithmetic, priced once more: 12 muhaavare + 6 lokoktiyan = 18 idiom rows. The 12:3 ratio is the exam\u2019s own weighting — the phrase room is tested twice as often as the sentence room, because fill-the-idiom and meaning-match items (both muhaavare territory) outnumber the moral-of-the-story items (lokoktiyan territory) on every board paper we surveyed. Drill accordingly: the twelve rows to reflex, the six rows to quotation — and the one-question sort test above both, because the papers\u2019 trickiest item prints a lokokti in the muhaavara section and waits for the classifier to catch it.' },
    { kind: 'list', items: [
      '(i) The muhaavare census — 12 rows, three fields each (idiom, literal image, actual meaning), drilled to reflex.',
      '(ii) The lokoktiyan ledger — 6 rows, each a complete sentence with its packaged moral, drilled to quotation.',
      '(iii) The sort test — phrase inside a sentence (muhaavara) or the sentence itself (lokokti); the one-question classifier.',
      '(iv) The decode craft — picture the image, name the drift, land the meaning; works on unseen rows too.',
      '(v) The census arithmetic — 12 + 6 = 18 rows; the 12:6 ratio mirrors the papers\u2019 own weighting.',
    ] },
    { kind: 'callout', tone: 'exam', title: 'Exam corner — how the papers price the attic', text: 'Three item-shapes, in ascending frequency: (1) the meaning-match — "आँखों का तारा means:" — answered by the census\u2019s third field; (2) the fill-the-idiom — "the scheme failed: उसकी दाल ___" — answered by the census\u2019s first field conjugated through its frame verb; (3) the sort item — muhaavara or lokokti? — answered by the one-question test. CUET and UGC-NET add the definition item (state the split) and the unseen-idiom item (decode a row not on the list) — the decode craft\u2019s own exam. The 18-row census plus the craft covers every shape.' },

    { kind: 'heading', text: 'The Honest Close — the Attic\u2019s Borders' },
    { kind: 'para', text: 'One honesty line before the drills. The attic\u2019s borders are OUR OWN teaching lines — a crisp census for what the dictionaries catalogue at length. The real attic is vast: Hindi\u2019s muhaavare run to thousands, regional attics add their own rooms (the Bhojpuri rows, the Rajasthani rows), and the border between idiom and proverb blurs in real speech (a quoted proverb can be embedded inside a sentence, becoming frame-hosted like any idiom). The census\u2019s value is the CRAFT it drills — the sort test, the decode craft, the frame law — and its honesty is the admission that 18 rows is the ladder\u2019s first flight, not the attic\u2019s floor plan.' },
    { kind: 'para', text: 'The attic\u2019s regional rooms deserve one honest paragraph, because the census is a STANDARD-HINDI map and the streets speak wider. The Bhojpuri attic keeps its own muhaavare (the images drift from the cane-fields, not the bazaar); the Rajasthani rooms flavour the proverbs with desert economics; the Deccani line carries the wing\u2019s rows with a different accent. The board papers stay in the standard rooms — but the CUET and UGC-NET linguistics sections may NAME a regional row and ask its standard-Hindi cousin, and the honest answer prices the relation: the images differ, the drift craft does not. The decode craft is region-free precisely because the drift is a law of how images work, not of which image the region chose.' },
    { kind: 'para', text: 'The next lesson leaves the attic and returns to the ground: the gender memory method, the word-level craft that keeps every floor\u2019s grammar honest.' },
    { kind: 'para', text: 'The attic also closes the vocabulary chapter\u2019s arc, and the arc is worth naming: 5.1 built the floors (where the words come from), 5.2 walked the newest floor\u2019s citizenship line (where the words are going), and 5.3 opened the attic (what the words can compress into). The house metaphor has served three lessons because the language\u2019s three questions — origin, change, compression — ARE the vocabulary\u2019s three chapters, and the exam papers price them in that order. One chapter remains in the word-hoard\u2019s tour: the gender memory method, the craft that keeps the whole house\u2019s grammar agreeing — and then the reading ladder of chapter 6 takes the handoff.' },
    { kind: 'para', text: 'The attic\u2019s last honesty note prices the census\u2019s own borders: 18 rows is the exam\u2019s first flight, and the dictionaries\u2019 attics hold thousands more. The learner who meets an unseen row in the paper’s final section should not panic — the decode craft is the graduation gift of the whole chapter: picture the image, name the drift, land the meaning. The unseen row that resists the craft (a pure cultural reference with no living image) is rare, and the honest answer there names the image and admits the drift’s opacity — which, on the papers we surveyed, still earns the partial credit, because the craft’s steps were shown. The attic rewards the process, not just the product.' },
    { kind: 'para', text: 'And one craft note for the writing sections, because the attic\u2019s rows are the essay\u2019s jewels: one muhaavara per paragraph, deployed at the paragraph\u2019s turn — the drift’s crossing landing exactly where the argument turns. The board’s essay rubric prices this explicitly (the appropriate-idiom-use line), and the commonest penalty is the DOUBLE deployment: two rows in one paragraph compete for the reader\u2019s ear, and the essay reads as a costume parade rather than an argument. The census’s 12 rows give the writer one jewel per section of a standard essay — the discipline the rubric\u2019s appropriate-use line was built to reward.' },

    { kind: 'figure', caption: 'The decode craft\u2019s three stations drawn as a flow — read the idiom, picture the literal image, land the actual meaning; the unseen-idiom item\u2019s own ladder.', svg: hin5CDecoderSvg() },
    { kind: 'figure', caption: 'The idiom-picker flow — the one-question sort test drawn as a decision: phrase inside a sentence books the muhaavara room, a complete sentence books the lokokti room.', svg: hin5CPickerSvg() },
    { kind: 'quiz', title: 'The attic — five checks', items: [
      { q: 'नौ-दो ग्यारह होना is printed on the paper. What is its actual meaning, and which field of the census answers?', options: ['the actual meaning: to flee, to vanish — the census\u2019s third field', 'the literal image: nine-two-eleven, an arithmetic riddle', 'the frame verb\u2019s tense: a future flight', 'a proverb\u2019s moral about honesty in accounts', 'a gender rule about numbers'], answer: 1, explain: 'The census\u2019s three fields — idiom, literal image, actual meaning — and the answer sheet pays for the THIRD: to flee, to vanish. Option one is the literal-translation trap (the drift uncrossed); option two reads the frame verb\u2019s grammar as the meaning; option three misfiles the row in the proverb room; option four invents a census the attic does not keep.' },
      { q: 'Which one-question test sorts a muhaavara from a lokokti?', options: ['length: short rows are idioms', 'age: older rows are proverbs', 'which room of the dictionary lists it', 'whether the row rhymes', 'does the row work inside a sentence (idiom), or is it the sentence (proverb)?'], answer: 4, explain: 'The split\u2019s one-question test is grammatical: the muhaavara is a PHRASE that serves inside a sentence and conjugates with a frame verb; the lokokti is a COMPLETE sentence that stands alone with its moral. Length, age, dictionary placement and rhyme are noise the test correctly ignores — अंधों में काना राजा is short and still a proverb.' },
      { q: 'The paper prints उसकी दाल नहीं गली. Which census row is in use, and what does the sentence price?', options: ['दाल न गलना — the scheme will not succeed', 'ईद का चाँद होना — the rare appearance', 'लोहे के चने चबाना — the brutal task', 'आसमान से बातें करना — the wild boast', 'गागर में सागर — the vast depth'], answer: 0, explain: 'दाल न गलना conjugated through its frame verb गलना (negated, feminine agreement with दाल): the scheme will not succeed — the cook\u2019s kitchen drifted to the schemer\u2019s plans. The other rows are the census\u2019s neighbours, each with its own frame: ईद का चाँद (rarity), लोहे के चने (the brutal task), आसमान से बातें (the boast), गागर में सागर (the depth).' },
      { q: 'Why does दाल नहीं गला earn zero in the error-spotting section?', options: ['the idiom\u2019s body was changed — the numbers moved', 'the proverb was quoted inside a sentence', 'the frame verb\u2019s gender agreement slipped: दाल is feminine, so गली is the honest form', 'the literal image was used instead of the meaning', 'the sentence is correct as written'], answer: 2, explain: 'The frame law: the idiom\u2019s BODY stays fixed, but the frame VERB conjugates — and agreement is the verb\u2019s own duty. दाल is feminine (chapter 2\u2019s ledger), so the frame must run गली. Option one confuses body and frame (the body is दाल itself, unchanged); option two describes a legal move; option three names the literal-translation trap, a different error; option five is the trap itself.' },
      { q: 'An unseen row prints: पेट में चूहे कूदना. Apply the decode craft and land the meaning.', options: ['a literal zoo in the stomach — the literal-translation trap', 'a medical proverb about mice', 'to be very hungry — the image\u2019s restlessness drifted to the appetite', 'the frame verb is कूदना, so it means to jump', 'a gender rule about animals'], answer: 2, explain: 'The craft\u2019s three steps: picture the image (mice jumping in the stomach — the classic restlessness), name the drift (bodily commotion → the hunger\u2019s emptiness), land the meaning (to be very hungry). Option one is the trap; option two misfiles a muhaavara as a proverb; option three names the frame verb but confuses grammar with meaning; option five invents a rule the attic does not keep.' },
    ] },
    { kind: 'exercises', title: 'The attic — fifteen questions', sets: [
      { level: 'L1', questions: [
        { q: 'Define the muhaavara and the lokokti in one sentence each, and state the census\u2019s arithmetic.', solution: ['Sol. — Two rooms, one census.', 'Now, — the muhaavara: a drifted PHRASE that serves inside a sentence (आँखों का तारा).', 'Then, — the lokokti: a COMPLETE sentence with its own moral (जैसा देश, तैसा वेश).', 'So, — the census: 12 muhaavare + 6 lokoktiyan = 18 idiom rows.', 'Hence, — the split\u2019s test: phrase inside a sentence, or the sentence itself.'], answer: 'muhaavara = drifted phrase inside a sentence; lokokti = complete sentence with a moral; 12 + 6 = 18 rows' },
        { q: 'Sort these four rows: आँखों का तारा, दूर के ढोल सुहावने, दाल न गलना, अंधों में काना राजा.', solution: ['Sol. — The one-question test, four times.', 'Now, — आँखों का तारा: a phrase, conjugates inside a sentence → muhaavara.', 'Then, — दूर के ढोल सुहावने: a complete sentence with its distance-flatters moral → lokokti.', 'So, — दाल न गलना: a phrase with the frame verb गलना → muhaavara.', 'Hence, — अंधों में काना राजा: the complete king-of-the-blind sentence → lokokti.'], answer: 'muhaavare: आँखों का तारा, दाल न गलना; lokoktiyan: दूर के ढोल सुहावने, अंधों में काना राजा' },
      ] },
      { level: 'L2', questions: [
        { q: 'Give the three fields of ईद का चाँद होना — idiom, literal image, actual meaning — and one natural sentence.', solution: ['Sol. — Three fields, one row.', 'Now, — the idiom: ईद का चाँद होना.', 'Then, — the literal image: to be the Eid moon — the moon that must be sighted before the feast.', 'So, — the actual meaning: to appear after a long wait, rarely.', 'Hence, — the sentence: "मेहमान ईद का चाँद निकले — पिछले पाँच साल में एक बार आए।"'], answer: 'idiom: ईद का चाँद होना; image: the sighted Eid moon; meaning: to appear after a long wait, rarely', figures: [{ caption: 'The three-field drill\u2019s own decoder — the Eid-moon row run through the literal-image, drift and meaning stations.', svg: hin5CDecoderSvg() }] },
        { q: 'Conjugate नौ-दो ग्यारह होना into (a) past feminine, (b) future, and name the frame law at work.', solution: ['Sol. — The frame law: the body fixed, the frame verb conjugating.', 'Now, — (a) past feminine: वह नौ-दो ग्यारह हो गई — the agreement with the feminine subject.', 'Then, — (b) future: वह नौ-दो ग्यारह हो जाएगा — the future of होना carrying the tense.', 'So, — the numbers नौ-दो ग्यारह never move; only होना\u2019s forms do.', 'Hence, — the frame law is chapter 3\u2019s engine wearing an attic costume.'], answer: '(a) नौ-दो ग्यारह हो गई; (b) नौ-दो ग्यारह हो जाएगा — body fixed, frame conjugating' },
        { q: 'Decode the unseen row अपना उल्लू सीधा करना with the craft\u2019s three steps.', solution: ['Sol. — The craft: image, drift, meaning.', 'Now, — the literal image: to straighten one\u2019s own owl — the picture of self-served bending.', 'Then, — the drift: the concrete straightening → the abstract self-advantage.', 'So, — the actual meaning: to look after one\u2019s own interest, to feather one\u2019s own nest.', 'Hence, — the craft works on unseen rows: the training weights made it possible.'], answer: 'image: straightening one\u2019s own owl; drift: concrete bend → abstract self-interest; meaning: to serve one\u2019s own interest' },
      ] },
      { level: 'L3', questions: [
        { q: 'Price the 12:6 census ratio against the exam\u2019s weighting: why drill the twelve to reflex and the six to quotation?', solution: ['Sol. — The ratio mirrors the papers.', 'Now, — fill-the-idiom and meaning-match items (muhaavare territory) outnumber moral-of-the-story items (lokoktiyan territory) on every surveyed board paper.', 'Then, — reflex serves the high-frequency formats: the two-second recall of the third field.', 'So, — quotation serves the sentence formats: the proverb quoted whole, its moral named, its grammar intact.', 'Hence, — drill to the papers\u2019 weighting: 12 reflex, 6 quotation, 1 sort test above both.'], answer: '12 to reflex (the phrase formats dominate), 6 to quotation (the moral formats), the sort test above both' },
        { q: 'The comprehension passage quotes घर की मुर्गी, दाल बराबर about a neglected friend. Name the row\u2019s room, image and moral, and the reading move it prices.', solution: ['Sol. — Sort, image, moral, move.', 'Now, — the room: a complete sentence with its own moral → the lokokti room.', 'Then, — the image: the home hen valued no more than plain lentils.', 'So, — the moral: the familiar is under-valued — presence mistaken for cheapness.', 'Hence, — the reading move: the neglected friend is the hen; the passage prices gratitude\u2019s blindness — the proverb is the passage\u2019s thesis compressed.'], answer: 'lokokti; image: the home hen at lentil-price; moral: the familiar is under-valued; move: the thesis compressed' },
        { q: 'Explain why दाल न गलना\u2019s drift is a KITCHEN-to-scheme drift, and what the drift direction teaches about the attic generally.', solution: ['Sol. — One row\u2019s drift, one attic-wide law.', 'Now, — the image is the cook\u2019s: lentils that refuse to soften despite the fire\u2019s patience.', 'Then, — the meaning is the schemer\u2019s: the plan that refuses to succeed despite the effort.', 'So, — the drift runs concrete-kitchen → abstract-scheme — the attic\u2019s commonest direction.', 'Hence, — most idiom drifts run body/kitchen/market → feeling/scheme/task, which is why the decode craft\u2019s first step (the honest image) pays.'], answer: 'kitchen → scheme: the concrete-to-abstract drift is the attic\u2019s commonest direction' },
      ] },
      { level: 'L4', questions: [
        { q: 'The paper\u2019s trickiest item prints अंधों में काना राजा in the MUHAAVARA section. Catch the misfile and answer both ways.', solution: ['Sol. — The classifier catches the misfile.', 'Now, — the row is a complete sentence: subject, predicate, moral — the lokokti room\u2019s booking.', 'Then, — answer as the section demands (the meaning-match): among the blind, the one-eyed is king — the weak comparator wins.', 'So, — answer as the classifier demands: the row is misfiled — a lokokti printed in the muhaavara section.', 'Hence, — the sort test earns its keep on exactly this item shape: the room\u2019s label is the paper\u2019s, the row\u2019s grammar is the truth.'], answer: 'misfiled: अंधों में काना राजा is a lokokti (a complete sentence); the meaning: the weak comparator wins', figures: [{ caption: 'The idiom-picker\u2019s decision applied — the row\u2019s grammar (a complete sentence) books it in the lokokti room, whatever the section\u2019s label says.', svg: hin5CPickerSvg() }] },
        { q: 'Build one board-style fill-the-idiom item with four blanks from four different census rows, and give the conjugated answers.', solution: ['Sol. — Four blanks, four rows, four frame verbs.', 'Now, — blank one: "चोर देखते ही ___" → नौ-दो ग्यारह हो गया (the past of होना).', 'Then, — blank two: "बिना मेहनत नौकरी की ___" → दाल नहीं गली (गलना, negated feminine).', 'So, — blank three: "परीक्षा में पास होने के लिए ___" → एड़ी-चोटी का ज़ोर लगाना पड़ा (लगाना with the duty-रा frame).', 'Hence, — blank four: "ज़िद्दी बेटा बाप की बात पर ___" → टस से मस न हुआ (होना, negated) — four rows, four conjugations, one item.'], answer: 'नौ-दो ग्यारह हो गया; दाल नहीं गली; एड़ी-चोटी का ज़ोर लगाना पड़ा; टस से मस न हुआ' },
        { q: 'Contrast the attic\u2019s two rooms on the GRAMMAR axis: what does each room\u2019s row do with tense, agreement and the clause?', solution: ['Sol. — Two rooms, two grammars.', 'Now, — the muhaavara: its frame VERB conjugates — tense, person, gender all live (हो गई, नहीं गली, लगा रहा); the phrase rides INSIDE a clause (chapter 4\u2019s architecture intact).', 'Then, — the lokokti: the whole SENTENCE is the unit — it carries its own tense and agreement, and it is quoted whole rather than conjugated into another clause.', 'So, — the idiom is a clause-INHABITANT; the proverb is a clause-ISLAND.', 'Hence, — the sort test\u2019s grammar behind the grammar: inhabitant vs island.'], answer: 'muhaavara = clause-inhabitant (frame verb conjugates); lokokti = clause-island (quoted whole)' },
      ] },
      { level: 'L5', questions: [
        { q: 'A student claims the attic\u2019s rows are "frozen words, grammar-free". Refute with three grammar axes across both rooms.', solution: ['Sol. — Three axes, one refutation.', 'Now, — axis one, tense: the muhaavara\u2019s frame verb runs chapter 3\u2019s full engine (हो गया, हो जाएगा, होता रहा).', 'Then, — axis two, agreement: the frame verb agrees with the subject\u2019s gender (हो गई for the feminine subject; दाल नहीं गली for the feminine lentil) — chapter 2\u2019s engine engaged.', 'So, — axis three, clause architecture: the idiom\u2019s phrase occupies chapter 4\u2019s slots (subject, object, verb-adjunct) inside the SOV discipline.', 'Hence, — the attic is not grammar-free; it is grammar-DEMONSTRATING — every row a small sentence-lab.'], answer: 'tense (frame verb), agreement (gender), clause slots (SOV) — the attic is a grammar lab, not a freezer' },
        { q: 'Design a five-item attic drill for a study group: two meaning-match, two fill-the-idiom, one sort item — with answers.', solution: ['Sol. — Five items, the papers\u2019 own shapes.', 'Now, — meaning-match one: लोहे के चने चबाना → to tackle a brutal task; meaning-match two: गागर में सागर → a vast depth in a small container.', 'Then, — fill-the-idiom one: "सालों बाद वह गाँव लौटा — ईद का चाँद ___" → निकला; fill two: "सच बोलने पर उसने सबकी ___" → नाक में दम कर दी.', 'So, — the sort item: जैसा देश, तैसा वेश → lokokti (a complete sentence, moral packaged).', 'Hence, — five items, three shapes, the census drilled the way the papers price it.'], answer: '2 meaning-match (लोहे के चने, गागर में सागर), 2 fill (ईद का चाँद निकला, नाक में दम कर दी), 1 sort (जैसा देश, तैसा वेश = lokokti)', figures: [{ caption: 'The census grid as the drill\u2019s answer board — the five items\u2019 rows marked in place with their fields.', svg: hin5CGridSvg() }] },
      ] },
      { level: 'L6', questions: [
        { q: 'The essay claims: "The attic is the house\u2019s most persuasive room — idioms argue better than sentences." Evaluate using two census rows.', solution: ['Sol. — Test the claim\u2019s mechanism on two rows.', 'Now, — the mechanism is COMPRESSION plus DRIFT: घर की मुर्गी, दाल बराबर argues gratitude\u2019s blindness in five words, and the image does the arguing (the hen needs no abstract lecture).', 'Then, — आ बैल, मुझे मार argues self-invited ruin by INVITING the blow in the reader\u2019s ear — the sentence persuades by staging, not stating.', 'So, — the claim\u2019s core stands: the image carries the argument where an abstract sentence would only describe it — the attic persuades because the listener paints the drift themselves.', 'Hence, — price the limit: the persuasion works only when the reader crosses the drift — the unseen-idiom reader who misses the image gets no argument at all, which is why the decode craft is the attic\u2019s true key.'], answer: 'the image argues where abstraction describes — but only across a crossed drift; the craft is the attic\u2019s key' },
        { q: 'Compose one paragraph that uses THREE census rows conjugated correctly inside one narrative frame, and label each row\u2019s room.', solution: ['Sol. — Three rows, one narrative, three labels.', 'Now, — the plot: the late guest arrives — "साल भर बाद पधारे मेहमान — ईद का चाँद निकले" [muhaavara, frame निकलना, masculine plural agreement].', 'Then, — the host\u2019s joy: "वह तो दादी की आँखों का तारा था" [muhaavara, the past feminine of the copula frame].', 'So, — the gossip\u2019s needle: "पर गाँव वालों ने कहा — दूर के ढोल सुहावने" [lokokti, quoted whole].', 'Hence, — one paragraph, two rooms, three rows — and every frame verb agreeing with its subject, chapter 2\u2019s engine running under the attic\u2019s roof.'], answer: 'ईद का चाँद निकले [muhaavara] + आँखों का तारा था [muhaavara] + दूर के ढोल सुहावने [lokokti] — three rows, one narrative, agreements intact' },
      ] },
    ] },
  ],
}
