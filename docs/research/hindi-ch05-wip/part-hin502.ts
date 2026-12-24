import type { Lesson } from '../../../src/data/library/types'

/**
 * hindi — chapter 5 — lesson 5.2 "The Modern Floor's Citizenship Line"
 * (SEAT B of the hindi-ch05 authoring swarm; task 5-B; authored
 * ORCHESTRATOR-SOLO per the amendment-5 ladder after two empty swarm
 * waves — the RUN 45/46 precedent).
 *
 * The lesson carries the modern floor's citizenship line: 5 naturalised
 * loans (रेल, स्कूल, कम्प्यूटर, टिकट, फ़ोटो) vs 3 code-mix guests
 * (मीटिंग कल है, वह बस्य है, प्लान बनाओ), the adaptation engine, the
 * purist register's honest pricing.
 *
 * Prefix law: every helper and figure function carries the hin5B prefix.
 * Palette: BOOK_FORMAT vivid warm hues only (no blue/indigo, no retired hexes).
 */

const hin5Bc = {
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

const hin5Bhalo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`

function hin5BGatesSvg(): string {
  return `<svg viewBox="0 0 720 320" role="img" aria-label="The citizenship line: the naturalisation gate with the Devanagari-script and Hindi-endings checks, and the code-mix guest lane where the English form is preserved inside a Hindi frame">`
    + `<rect x="8" y="8" width="704" height="304" fill="${hin5Bc.white}" stroke="${hin5Bc.green}" stroke-width="2"/>`
    + `<text x="360" y="40" text-anchor="middle" font-size="18" font-weight="bold" fill="${hin5Bc.deep}" ${hin5Bhalo}>the citizenship line — two gates, one language</text>`
    + `<rect x="40" y="70" width="300" height="150" fill="${hin5Bc.panel}" stroke="${hin5Bc.green}" stroke-width="2.4" rx="10"/>`
    + `<text x="190" y="100" text-anchor="middle" font-size="16" font-weight="bold" fill="${hin5Bc.deep}" ${hin5Bhalo}>the naturalisation gate</text>`
    + `<text x="190" y="128" text-anchor="middle" font-size="13" fill="${hin5Bc.ink}" ${hin5Bhalo}>check 1: Devanagari script ✓</text>`
    + `<text x="190" y="152" text-anchor="middle" font-size="13" fill="${hin5Bc.ink}" ${hin5Bhalo}>check 2: Hindi plural/case endings ✓</text>`
    + `<text x="190" y="182" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin5Bc.tealInk}" ${hin5Bhalo}>स्कूलों में · टिकटों पर · रेल गई</text>`
    + `<text x="190" y="206" text-anchor="middle" font-size="12" fill="${hin5Bc.tealInk}" ${hin5Bhalo}>a citizen: रेल · स्कूल · कम्प्यूटर · टिकट · फ़ोटो</text>`
    + `<rect x="390" y="70" width="300" height="150" fill="${hin5Bc.white}" stroke="${hin5Bc.amber}" stroke-width="2.4" rx="10"/>`
    + `<text x="540" y="100" text-anchor="middle" font-size="16" font-weight="bold" fill="${hin5Bc.amber}" ${hin5Bhalo}>the code-mix guest lane</text>`
    + `<text x="540" y="128" text-anchor="middle" font-size="13" fill="${hin5Bc.ink}" ${hin5Bhalo}>check 1: the English form preserved ✗</text>`
    + `<text x="540" y="152" text-anchor="middle" font-size="13" fill="${hin5Bc.ink}" ${hin5Bhalo}>check 2: only the FRAME is Hindi</text>`
    + `<text x="540" y="182" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin5Bc.orange}" ${hin5Bhalo}>मीटिंग कल है · वह बस्य है · प्लान बनाओ</text>`
    + `<text x="540" y="206" text-anchor="middle" font-size="12" fill="${hin5Bc.tealInk}" ${hin5Bhalo}>a guest: the word visits, the frame hosts</text>`
    + `<line x1="360" y1="250" x2="360" y2="270" stroke="${hin5Bc.green}" stroke-width="2"/>`
    + `<text x="360" y="292" text-anchor="middle" font-size="13" fill="${hin5Bc.lime}" ${hin5Bhalo}>Devanagari script + Hindi plural/case endings = naturalised; the English form preserved = code-mix</text>`
    + `</svg>`
}

function hin5BFlowSvg(): string {
  return `<svg viewBox="0 0 700 240" role="img" aria-label="The loan adaptation flow: English word to Devanagari phonology to Hindi endings, with ticket adapted at each station">`
    + `<rect x="8" y="8" width="684" height="224" fill="${hin5Bc.white}" stroke="${hin5Bc.green}" stroke-width="2"/>`
    + `<text x="350" y="38" text-anchor="middle" font-size="16" font-weight="bold" fill="${hin5Bc.deep}" ${hin5Bhalo}>the adaptation engine — one loan\u2019s journey (ticket)</text>`
    + `<rect x="30" y="80" width="180" height="90" fill="${hin5Bc.panel2}" stroke="${hin5Bc.amber}" stroke-width="2.4" rx="8"/>`
    + `<text x="120" y="112" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin5Bc.amber}" ${hin5Bhalo}>English arrival</text>`
    + `<text x="120" y="140" text-anchor="middle" font-size="16" fill="${hin5Bc.ink}" ${hin5Bhalo}>ticket</text>`
    + `<text x="120" y="160" text-anchor="middle" font-size="11" fill="${hin5Bc.tealInk}" ${hin5Bhalo}>the unadapted form</text>`
    + `<line x1="210" y1="125" x2="260" y2="125" stroke="${hin5Bc.green}" stroke-width="2.4"/>`
    + `<rect x="262" y="80" width="180" height="90" fill="${hin5Bc.panel}" stroke="${hin5Bc.green}" stroke-width="2.4" rx="8"/>`
    + `<text x="352" y="112" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin5Bc.deep}" ${hin5Bhalo}>Devanagari phonology</text>`
    + `<text x="352" y="140" text-anchor="middle" font-size="16" fill="${hin5Bc.ink}" ${hin5Bhalo}>टिकट</text>`
    + `<text x="352" y="160" text-anchor="middle" font-size="11" fill="${hin5Bc.tealInk}" ${hin5Bhalo}>the vowel adapted, the final vowel clipped</text>`
    + `<line x1="442" y1="125" x2="492" y2="125" stroke="${hin5Bc.green}" stroke-width="2.4"/>`
    + `<rect x="494" y="80" width="180" height="90" fill="${hin5Bc.white}" stroke="${hin5Bc.teal}" stroke-width="2.4" rx="8"/>`
    + `<text x="584" y="112" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin5Bc.tealInk}" ${hin5Bhalo}>Hindi grammar</text>`
    + `<text x="584" y="140" text-anchor="middle" font-size="16" fill="${hin5Bc.ink}" ${hin5Bhalo}>टिकटों पर</text>`
    + `<text x="584" y="160" text-anchor="middle" font-size="11" fill="${hin5Bc.tealInk}" ${hin5Bhalo}>the plural + the postposition — owned</text>`
    + `<text x="350" y="205" text-anchor="middle" font-size="12" fill="${hin5Bc.lime}" ${hin5Bhalo}>arrival → phonology → grammar: the three stations every citizen passes</text>`
    + `</svg>`
}

function hin5BFrameSvg(): string {
  return `<svg viewBox="0 0 700 220" role="img" aria-label="The frame-ride anatomy: the Hindi sentence hosting the English island, the frame words labelled hosting and the English word labelled riding">`
    + `<rect x="8" y="8" width="684" height="204" fill="${hin5Bc.white}" stroke="${hin5Bc.green}" stroke-width="2"/>`
    + `<text x="350" y="40" text-anchor="middle" font-size="16" font-weight="bold" fill="${hin5Bc.deep}" ${hin5Bhalo}>the frame-ride anatomy — मीटिंग कल है</text>`
    + `<rect x="60" y="80" width="170" height="60" fill="${hin5Bc.white}" stroke="${hin5Bc.orange}" stroke-width="2.4" rx="8"/>`
    + `<text x="145" y="108" text-anchor="middle" font-size="18" font-weight="bold" fill="${hin5Bc.orange}" ${hin5Bhalo}>मीटिंग</text>`
    + `<text x="145" y="130" text-anchor="middle" font-size="11" fill="${hin5Bc.tealInk}" ${hin5Bhalo}>the English island — riding</text>`
    + `<rect x="250" y="80" width="120" height="60" fill="${hin5Bc.panel}" stroke="${hin5Bc.green}" stroke-width="2.4" rx="8"/>`
    + `<text x="310" y="108" text-anchor="middle" font-size="18" font-weight="bold" fill="${hin5Bc.deep}" ${hin5Bhalo}>कल</text>`
    + `<text x="310" y="130" text-anchor="middle" font-size="11" fill="${hin5Bc.tealInk}" ${hin5Bhalo}>Hindi frame — hosting</text>`
    + `<rect x="390" y="80" width="120" height="60" fill="${hin5Bc.panel}" stroke="${hin5Bc.green}" stroke-width="2.4" rx="8"/>`
    + `<text x="450" y="108" text-anchor="middle" font-size="18" font-weight="bold" fill="${hin5Bc.deep}" ${hin5Bhalo}>है</text>`
    + `<text x="450" y="130" text-anchor="middle" font-size="11" fill="${hin5Bc.tealInk}" ${hin5Bhalo}>the copula — hosting</text>`
    + `<text x="350" y="180" text-anchor="middle" font-size="13" fill="${hin5Bc.lime}" ${hin5Bhalo}>the island rides the frame: the noun stays English, the time-word and the copula stay Hindi</text>`
    + `</svg>`
}

function hin5BNewsSvg(): string {
  return `<svg viewBox="0 0 720 260" role="img" aria-label="The mixed-register newspaper line annotated: one sentence carrying the naturalised citizens and the code-mix guests side by side">`
    + `<rect x="8" y="8" width="704" height="244" fill="${hin5Bc.white}" stroke="${hin5Bc.green}" stroke-width="2"/>`
    + `<text x="360" y="40" text-anchor="middle" font-size="16" font-weight="bold" fill="${hin5Bc.deep}" ${hin5Bhalo}>one newspaper line, four floors of citizenship</text>`
    + `<rect x="40" y="70" width="640" height="70" fill="${hin5Bc.panel}" stroke="${hin5Bc.green}" stroke-width="2"/>`
    + `<text x="360" y="105" text-anchor="middle" font-size="17" font-weight="bold" fill="${hin5Bc.ink}" ${hin5Bhalo}>रेल स्टेशन पर नए टिकट मशीनों की मीटिंग आज है</text>`
    + `<text x="360" y="128" text-anchor="middle" font-size="11" fill="${hin5Bc.tealInk}" ${hin5Bhalo}>at the railway station, the meeting about the new ticket machines is today</text>`
    + `<rect x="60" y="160" width="150" height="56" fill="${hin5Bc.panel2}" stroke="${hin5Bc.teal}" stroke-width="2" rx="6"/>`
    + `<text x="135" y="184" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Bc.tealInk}" ${hin5Bhalo}>रेल · टिकट</text>`
    + `<text x="135" y="203" text-anchor="middle" font-size="10" fill="${hin5Bc.tealInk}" ${hin5Bhalo}>naturalised citizens</text>`
    + `<rect x="230" y="160" width="150" height="56" fill="${hin5Bc.white}" stroke="${hin5Bc.orange}" stroke-width="2" rx="6"/>`
    + `<text x="305" y="184" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Bc.orange}" ${hin5Bhalo}>मीटिंग</text>`
    + `<text x="305" y="203" text-anchor="middle" font-size="10" fill="${hin5Bc.tealInk}" ${hin5Bhalo}>code-mix guest (English form)</text>`
    + `<rect x="400" y="160" width="160" height="56" fill="${hin5Bc.white}" stroke="${hin5Bc.deep}" stroke-width="2" rx="6"/>`
    + `<text x="480" y="184" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Bc.deep}" ${hin5Bhalo}>स्टेशन · मशीनों</text>`
    + `<text x="480" y="203" text-anchor="middle" font-size="10" fill="${hin5Bc.tealInk}" ${hin5Bhalo}>citizens mid-adaptation (मशीनों carries the oblique plural)</text>`
    + `<text x="360" y="236" text-anchor="middle" font-size="12" fill="${hin5Bc.lime}" ${hin5Bhalo}>the line is normal Hindi — no speaker stops at the borders; the classifier is the reader\\u2019s craft</text>`
    + `</svg>`
}

function hin5BClassifierSvg(): string {
  return `<svg viewBox="0 0 700 230" role="img" aria-label="The classifier flow for loan words: script check then endings check then frame check, sorting naturalised from code-mix">`
    + `<rect x="8" y="8" width="684" height="214" fill="${hin5Bc.white}" stroke="${hin5Bc.green}" stroke-width="2"/>`
    + `<rect x="270" y="26" width="160" height="42" fill="${hin5Bc.panel}" stroke="${hin5Bc.green}" stroke-width="2" rx="8"/>`
    + `<text x="350" y="52" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Bc.deep}" ${hin5Bhalo}>the loan word arrives</text>`
    + `<line x1="350" y1="68" x2="350" y2="88" stroke="${hin5Bc.green}" stroke-width="2"/>`
    + `<rect x="250" y="88" width="200" height="40" fill="${hin5Bc.panel2}" stroke="${hin5Bc.amber}" stroke-width="2" rx="8"/>`
    + `<text x="350" y="113" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Bc.amber}" ${hin5Bhalo}>is the script Devanagari?</text>`
    + `<line x1="250" y1="108" x2="150" y2="160" stroke="${hin5Bc.green}" stroke-width="2"/>`
    + `<line x1="450" y1="108" x2="550" y2="160" stroke="${hin5Bc.green}" stroke-width="2"/>`
    + `<rect x="30" y="160" width="240" height="40" fill="${hin5Bc.white}" stroke="${hin5Bc.green}" stroke-width="2" rx="8"/>`
    + `<text x="150" y="185" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin5Bc.deep}" ${hin5Bhalo}>no → code-mix guest (मीटिंग)</text>`
    + `<rect x="430" y="160" width="240" height="40" fill="${hin5Bc.white}" stroke="${hin5Bc.teal}" stroke-width="2" rx="8"/>`
    + `<text x="550" y="179" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin5Bc.tealInk}" ${hin5Bhalo}>yes → do Hindi endings ride it?</text>`
    + `<text x="550" y="195" text-anchor="middle" font-size="11" fill="${hin5Bc.deep}" ${hin5Bhalo}>yes → citizen (टिकटों); bare → mid-adaptation</text>`
    + `</svg>`
}

function hin5BLadderSvg(): string {
  return `<svg viewBox="0 0 560 300" role="img" aria-label="The loan ladder: three rungs from the pure purist coinage through the naturalised citizen to the code-mix guest, each with its register">`
    + `<rect x="8" y="8" width="544" height="284" fill="${hin5Bc.white}" stroke="${hin5Bc.green}" stroke-width="2"/>`
    + `<text x="280" y="36" text-anchor="middle" font-size="16" font-weight="bold" fill="${hin5Bc.deep}" ${hin5Bhalo}>one machine, three rungs</text>`
    + `<rect x="120" y="60" width="320" height="54" fill="${hin5Bc.panel}" stroke="${hin5Bc.teal}" stroke-width="2.4" rx="8"/>`
    + `<text x="280" y="86" text-anchor="middle" font-size="15" font-weight="bold" fill="${hin5Bc.tealInk}" ${hin5Bhalo}>गणना-यंत्र — the purist coinage</text>`
    + `<text x="280" y="104" text-anchor="middle" font-size="11" fill="${hin5Bc.tealInk}" ${hin5Bhalo}>the rajbhasha file\u2019s booking</text>`
    + `<rect x="120" y="134" width="320" height="54" fill="${hin5Bc.panel2}" stroke="${hin5Bc.green}" stroke-width="2.4" rx="8"/>`
    + `<text x="280" y="160" text-anchor="middle" font-size="15" font-weight="bold" fill="${hin5Bc.deep}" ${hin5Bhalo}>कम्प्यूटर — the naturalised citizen</text>`
    + `<text x="280" y="178" text-anchor="middle" font-size="11" fill="${hin5Bc.tealInk}" ${hin5Bhalo}>the street\u2019s and the school\u2019s booking</text>`
    + `<rect x="120" y="208" width="320" height="54" fill="${hin5Bc.white}" stroke="${hin5Bc.orange}" stroke-width="2.4" rx="8"/>`
    + `<text x="280" y="234" text-anchor="middle" font-size="15" font-weight="bold" fill="${hin5Bc.orange}" ${hin5Bhalo}>computer की speed — the code-mix guest</text>`
    + `<text x="280" y="252" text-anchor="middle" font-size="11" fill="${hin5Bc.tealInk}" ${hin5Bhalo}>the chat\u2019s booking — the form preserved</text>`
    + `<text x="280" y="280" text-anchor="middle" font-size="11" fill="${hin5Bc.lime}" ${hin5Bhalo}>no rung is wrong — the occasion books the rung, again</text>`
    + `</svg>`
}

function hin5BTableFigSvg(): string {
  return `<svg viewBox="0 0 700 250" role="img" aria-label="The frame-anatomy table-figure: three code-mix sentences broken into the English island and the Hindi frame parts">`
    + `<rect x="8" y="8" width="684" height="234" fill="${hin5Bc.white}" stroke="${hin5Bc.green}" stroke-width="2"/>`
    + `<text x="350" y="36" text-anchor="middle" font-size="15" font-weight="bold" fill="${hin5Bc.deep}" ${hin5Bhalo}>the three guests, anatomised</text>`
    + `<text x="150" y="70" text-anchor="middle" font-size="12" fill="${hin5Bc.tealInk}" ${hin5Bhalo}>the English island</text>`
    + `<text x="470" y="70" text-anchor="middle" font-size="12" fill="${hin5Bc.tealInk}" ${hin5Bhalo}>the Hindi frame</text>`
    + `<rect x="40" y="84" width="250" height="36" fill="${hin5Bc.white}" stroke="${hin5Bc.orange}" stroke-width="2" rx="6"/>`
    + `<text x="165" y="108" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin5Bc.orange}" ${hin5Bhalo}>मीटिंग (meeting, the NOUN)</text>`
    + `<rect x="330" y="84" width="330" height="36" fill="${hin5Bc.panel}" stroke="${hin5Bc.green}" stroke-width="2" rx="6"/>`
    + `<text x="495" y="108" text-anchor="middle" font-size="14" fill="${hin5Bc.deep}" ${hin5Bhalo}>कल है (tomorrow, the copula)</text>`
    + `<rect x="40" y="128" width="250" height="36" fill="${hin5Bc.white}" stroke="${hin5Bc.orange}" stroke-width="2" rx="6"/>`
    + `<text x="165" y="152" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin5Bc.orange}" ${hin5Bhalo}>बस्य (busy, the ADJECTIVE)</text>`
    + `<rect x="330" y="128" width="330" height="36" fill="${hin5Bc.panel}" stroke="${hin5Bc.green}" stroke-width="2" rx="6"/>`
    + `<text x="495" y="152" text-anchor="middle" font-size="14" fill="${hin5Bc.deep}" ${hin5Bhalo}>वह ... है (the subject + the copula)</text>`
    + `<rect x="40" y="172" width="250" height="36" fill="${hin5Bc.white}" stroke="${hin5Bc.orange}" stroke-width="2" rx="6"/>`
    + `<text x="165" y="196" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin5Bc.orange}" ${hin5Bhalo}>प्लान (plan, the NOUN)</text>`
    + `<rect x="330" y="172" width="330" height="36" fill="${hin5Bc.panel}" stroke="${hin5Bc.green}" stroke-width="2" rx="6"/>`
    + `<text x="495" y="196" text-anchor="middle" font-size="14" fill="${hin5Bc.deep}" ${hin5Bhalo}>बनाओ (make!, the imperative frame)</text>`
    + `</svg>`
}

export const lessonHin502: Lesson = {
  id: 'hin-modern-citizenship-line',
  number: '5.2',
  title: 'The Modern Floor\u2019s Citizenship Line',
  concepts: [
    'the naturalised loan — रेल, स्कूल, कम्प्यूटर',
    'the code-mix guest — मीटिंग कल है',
    'the citizenship line: script + endings',
    'the adaptation engine (phonology → grammar)',
    'the nukta letters\u2019 modern service',
    'the purist coinage\u2019s honest pricing',
    'the loan ladder\u2019s three rungs',
  ],
  objectives: [
    'apply the citizenship line to any English word in a Hindi sentence',
    'name the five naturalised drill loans and their adaptation moves',
    'break a code-mix sentence into the English island and the Hindi frame',
    'price the purist coinage honestly: where it lives, why the street keeps the loan',
    'run the three-station adaptation flow (arrival → phonology → grammar) on a new loan',
  ],
  prerequisites: ['hin-three-storey-house'],
  sources: ['hin-ch05-ground'],
  blocks: [
    { kind: 'heading', text: 'The Newest Floor, Still Deciding' },
    { kind: 'para', text: 'Lesson 5.1 built the three-storey house; this lesson walks its newest and busiest construction site. English arrived not with a court or a scripture but with the railway, the school, the office and the screen — and its words are still deciding, word by word, whether they are guests or citizens. The question sounds philosophical, but the line that answers it is brutally practical: a loan that takes the Devanagari script AND the Hindi plural-and-case endings has become a naturalised citizen (स्कूलों में — in the schools); a loan that keeps its English form inside a Hindi frame remains a code-mix guest (मीटिंग कल है — the meeting is tomorrow). One line, two gates, and every English word in every sentence stands on one side or the other.' },
    { kind: 'para', text: 'The lesson\u2019s census is deliberately small, like 5.1\u2019s: five naturalised loans and three code-mix guests — the drill set the exam papers actually draw from. The five citizens: रेल (rail — clipped and owned), स्कूल (school — its plural स्कूलों carries the Hindi oblique ending), कम्प्यूटर (computer — fully re-spelled in Devanagari phonology), टिकट (ticket — the vowel adapted and the word owned), फ़ोटो (photo — the final vowel clipped like a ticket-stub). The three guests: मीटिंग कल है (the English noun rides the Hindi frame), वह बस्य है (the English adjective rides the Hindi copula है), प्लान बनाओ (the English noun takes the Hindi imperative frame). Five plus three — 5 + 3 = 8 rows — and the citizenship line stated once, used everywhere.' },
    { kind: 'callout', tone: 'definition', title: 'The citizenship line, stated once', text: 'Devanagari script + Hindi plural/case endings = naturalised (a citizen of the modern floor). The English form preserved inside a Hindi frame = code-mix (a guest). The line is grammatical, not moral: citizens and guests are both correct Hindi — the line only names what each word has chosen to become so far.' },
    { kind: 'terms', items: [
      { term: 'naturalised loan', def: 'an English word that took Devanagari phonology AND Hindi grammar — स्कूल declines like any chapter-2 noun (स्कूल, स्कूलों, स्कूल का). A citizen of the modern floor.' },
      { term: 'code-mix', def: 'the English form preserved inside a Hindi frame — मीटिंग कल है. The word visits; the frame hosts. Fully acceptable speech, priced by occasion.' },
      { term: 'the citizenship line', def: 'script + endings = citizen; form preserved = guest. The lesson\u2019s one-line classifier, applied to every loan it meets.' },
      { term: 'the adaptation engine', def: 'the three-station journey of a loan: arrival (the English form) → Devanagari phonology (टिकट) → Hindi grammar (टिकटों पर). Citizens have passed all three stations.' },
      { term: 'the nukta letters', def: 'क़ ख़ ग़ ज़ फ़ — the dotted letters that served the persianate wing\u2019s sounds and now serve the modern floor\u2019s too (फ़ोटो). The wing\u2019s gift to the newest floor.' },
      { term: 'the purist coinage', def: 'the rajbhasha commissions\u2019 Sanskrit-built alternative (गणना-यंत्र for computer) — the file\u2019s booking, priced honestly against the street\u2019s loan.' },
    ] },
    { kind: 'figure', caption: 'The citizenship line — the naturalisation gate\u2019s two checks (Devanagari script, Hindi endings) against the code-mix guest lane\u2019s single condition (the English form preserved); the line\u2019s one-sentence law at the bottom.', svg: hin5BGatesSvg() },
    { kind: 'para', text: 'Run the line on the five citizens and see why each passes. रेल: written in Devanagari, conjugated like a feminine noun (रेल गई — the train left), clipped from railway the way a stamp is clipped from its sheet — a citizen with a shortened name. स्कूल: Devanagari script, plural स्कूल, oblique plural स्कूलों, possessive स्कूल का — a full grammar-carrying citizen. कम्प्यूटर: the English sound re-spelled into Devanagari syllables (kam-pyoo-tar) — the phonology station fully passed. टिकट: the English vowel tamed (टि-कट) and the plural टिकटों riding the postpositions — the exam\u2019s favourite citizen. फ़ोटो: the nukta फ़ serving a modern loan and the final vowel clipped — the wing\u2019s letters serving the newest floor.' },
    { kind: 'para', text: 'Now run the line on the three guests and see why each stays a guest. In मीटिंग कल है, the noun मीटिंग keeps its English form (no देवनागरी-isation beyond transcription, no Hindi plural in the sentence — nobody says मीटिंगों comfortably in fast speech; the plural is more natural as मीटिंग्स). In वह बस्य है, the adjective बस्य keeps the English form and, tellingly, never agrees — an English adjective ignores chapter 2\u2019s agreement engine (nobody says बसी for a feminine subject; the form is frozen, which is the guest\u2019s signature). In प्लान बनाओ, the noun प्लान rides the imperative frame but keeps its cluster प्ल- intact — the phonology station has NOT been fully passed. The guests are real Hindi — chapter 4\u2019s frames are doing all the grammatical work around them — but the words themselves have not moved in.' },
    { kind: 'para', text: 'Set the two rows side by side and the line\u2019s economy shows itself: ONE check, TWO questions, THREE states. The script check asks: did the word take the Devanagari dress? The endings check asks: did the grammar adopt it? Both yes → the citizen (स्कूल). Script yes, endings no → the guest (मीटिंग). And between them, the honest third state this lesson prices and most textbooks skip: script yes, endings yes, but the sound still settling — the mid-adaptation citizen (मशीन, whose मशीनों now rides the case engine while the casual spelling still drops its tail). Three states, one line, no moral ranking — the classifier\u2019s whole power in one breath, and the exercise set below drills all three states until the sort is reflex.' },
    { kind: 'callout', tone: 'warn', title: 'The transcript trap, refused once', text: 'A lazy classifier sorts by SPELLING: Devanagari letters = naturalised, Roman letters = code-mix. The line refuses it. मीटिंग is written in Devanagari letters and is still a guest — the script alone is not citizenship; the ENDINGS are. The check is grammatical (does the word take स्कूलों-type endings? does it agree? does it ride the postpositions?), never orthographic. The exam papers price exactly this distinction, and the wrong answer usually stops at the script.' },
    { kind: 'para', text: 'The drill set\u2019s geography, one more time, because the borders are where the exam items live. The five citizens all share one property: their grammar is Hindi\u2019s, whatever their sound is. The three guests all share the other property: their FORM is English’s, whatever their frame is. Everything else — spelling, era, register, subject matter — is noise the line correctly ignores. A learner who internalises the two properties stops needing the eight rows and starts classifying the eight thousand words the rows stand for; the rows are the ladder, the properties are the climbing skill. This is why the census (5 + 3 = 8 rows) is small on purpose: it drills the CHECK, not the list.' },
    { kind: 'para', text: 'A last vocabulary of the floor, because the exam papers use it: the loan that becomes a citizen is said to be प्रवेशित (naturalised — entered in); the guest is अप्रवेशित (not yet entered); and the mid-adaptation citizen is अर्ध-प्रवेशित (half-entered) in the dictionaries’ gentler registers. The board papers rarely use these labels — they ask the QUESTION and expect the CLASSIFICATION — but the UGC-NET paper’s linguistics sections price the vocabulary, and the learner who can name the three states in Hindi as well as in English holds both registers of the same map. Write the three labels beside the drill-set rows once, and the vocabulary stops being trivia: it is the line’s own grammar, spoken in the language it classifies.' },

    { kind: 'heading', text: 'The Adaptation Engine — the Three Stations' },
    { kind: 'para', text: 'How does a guest become a citizen? Through the adaptation engine\u2019s three stations, and the journey of one ticket is the whole story. Station one, ARRIVAL: the English word enters with its English sound shape — ticket. Station two, PHONOLOGY: Hindi\u2019s syllable structure re-spells it — the English टि-कट vowel settles into Hindi\u2019s five-vowel economy, the final consonant cluster is clipped (English \u201cket\u201d → Hindi टिकट), and the word now looks born here. Station three, GRAMMAR: the re-spelled word takes the Hindi plural (टिकटें / टिकटों) and rides the postpositions (टिकट पर, टिकटों के लिए) — chapter 2\u2019s case engine accepts it without a blink. A loan that has passed station three is a citizen; the exam\u2019s classification question is really asking which station the word reached.' },
    { kind: 'figure', caption: 'The adaptation engine — one loan\u2019s journey across the three stations: English arrival, Devanagari phonology, Hindi grammar; the ticket adapted at each stop.', svg: hin5BFlowSvg() },
    { kind: 'derivation', title: 'Derive the adaptation of one new loan: bus', statement: 'Derive the adaptation of one new loan: bus', steps: [
      { label: 'Sol', explanation: 'Sol. — Station one, arrival: the English bus enters with its cluster and its vowel.' },
      { label: 'Now,', explanation: 'Now, — station two, phonology: Hindi\u2019s syllable economy shortens the vowel and drops the final s-cluster to the natural बस (bas) — the shape the whole country now speaks.' },
      { label: 'Then,', explanation: 'Then, — station three, grammar: बस takes the plural बसें and the oblique बसों में, and the feminine agreement follows (बस गई — the bus left) — chapter 2\u2019s engine fully engaged.' },
      { label: 'So,', explanation: 'So, — the three stations are passed in order; बस is a citizen of exactly the same standing as टिकट — different gender, same naturalisation.' },
      { label: 'Hence,', explanation: 'Hence, — the engine generalises: any new loan\u2019s citizenship is just its station count — and the exam\u2019s classification item is the station report.' },
    
    ], result: 'bus → बस (phonology) → बसें/बसों (grammar): a full citizen, feminine class, the three-station journey complete.' },
    { kind: 'para', text: 'The engine\u2019s station two has a helper the wing built long ago: the nukta letters. क़, ख़, ग़, ज़, फ़ were invented to write the persianate wing\u2019s sounds that Devanagari did not carry — and the modern floor reuses them for its own borrowings (फ़ोटो, ज़ोन, ग़ेज़). Everyday spelling often drops the dots (फोटो, जरूर) — the nukta\u2019s service is real but optional in casual print — yet the exam papers and the dictionaries keep the dotted forms, and the learner should write them. The wing\u2019s old letters serving the new floor is exactly the kind of continuity this house loves: no borrowing is as new as its publicity.' },
    { kind: 'formula', name: 'The adaptation engine\u2019s three stations', latex: '\\text{citizen} = \\text{arrival} \\to \\text{Devanagari phonology} \\to \\text{Hindi grammar}', note: 'station one takes the English form as it lands (ticket); station two re-spells it in the language\u2019s sound economy (टिकट); station three hands it to the case engine (टिकटों पर) — a loan that has passed station three is a citizen' },

    { kind: 'heading', text: 'The Frame-Ride Anatomy — Inside a Code-Mix Sentence' },
    { kind: 'para', text: 'The code-mix sentence is not a broken sentence; it is a perfectly ordered Hindi sentence that carries one English island. The anatomy: the island rides, the frame hosts. In मीटिंग कल है, the time-word कल and the copula है are pure chapter-4 machinery — the tense frame, the agreement, the clause-final verb — and the English noun simply occupies the subject slot. In वह बस्य है, the demonstrative वह and the copula है carry the sentence; the frozen adjective sits where an adjective sits. In प्लान बनाओ, the imperative frame (chapter 4\u2019s command engine) does the commanding; प्लान just supplies the thing commanded. The grammar never left home — only the word-stock borrowed.' },
    { kind: 'figure', caption: 'The frame-ride anatomy — मीटिंग कल है broken into the English island (riding) and the Hindi frame parts (hosting): the time-word and the copula carry the sentence.', svg: hin5BFrameSvg() },
    { kind: 'table', caption: 'The three guests, anatomised — the English island and the Hindi frame in each.', head: ['code-mix sentence', 'the English island (riding)', 'the Hindi frame (hosting)'], rows: [
      ['मीटिंग कल है', 'मीटिंग — the noun, form preserved', 'कल है — the time-word + the copula'],
      ['वह बस्य है', 'बस्य — the adjective, frozen (no agreement)', 'वह ... है — the demonstrative + the copula'],
      ['प्लान बनाओ', 'प्लान — the noun, cluster intact', 'बनाओ — the imperative frame'],
    ] },
    { kind: 'figure', caption: 'The three guests anatomised as a table-figure — islands left, frames right; the guest\u2019s signature is the frozen form, the host\u2019s signature is the working grammar.', svg: hin5BTableFigSvg() },
    { kind: 'para', text: 'The anatomy explains why code-mix FEELS natural and why purists cannot ban it: the frame does all the grammatical labour, so the sentence never loses its Hindi bones. A listener parses मीटिंग कल है exactly as they parse बैठक कल है — the frame carries tense, agreement and word order (chapter 4\u2019s SOV discipline held: the verb-cluster still closes the clause). The exam papers that include code-mix sentences are testing the anatomy: can you name which part rides and which part hosts? The answer is always the same shape — the English WORD rides, the Hindi GRAMMAR hosts.' },
    { kind: 'para', text: 'The anatomy also predicts WHERE code-mix concentrates, and the prediction is checkable on any street. Grammatical glue is always Hindi: the copulas (है, होगा), the postpositions (में, को, के लिए), the conjunctions (और, लेकिन), the light verbs (करना, होना). Content words are where the guests visit: nouns first (मीटिंग, प्लान, फील), frozen adjectives second (बस्य, टेंशन in its adjective use), and verbs almost never — because a verb must carry tense, and tense is the frame\u2019s deepest machinery, so Hindi hosts verbs with the light-verb frame (कॉल करना, डिस्कशन करना) instead of borrowing them whole. The learner who hears this pattern stops hearing "broken Hindi" and starts hearing the frame’s boundaries — exactly the ear the anatomy was built to train.' },
    { kind: 'para', text: 'And the anatomy explains the SPEED of change, which is why the census rows keep moving. A guest becomes a citizen when the community’s mouths collectively pass it through the stations — and that happens fastest where the frequency is highest: the school (स्कूल), the ticket counter (टिकट), the station (स्टेशन), the machine (मशीन) — high-frequency words naturalised within a generation. The rare words stay guests for decades: मीटिंग is rare enough in some households that the frame keeps hosting it, while a parallel guest in the same sentence (कल, है) never left the language at all. The citizenship line is thus a LIVE line: it sorts the language as it stands today, and the exam papers, which price the present state, are the line\u2019s best customers.' },

    { kind: 'heading', text: 'The Purist Register — the Coinage\u2019s Honest Pricing' },
    { kind: 'para', text: 'Beside the loan stands the purist alternative: the rajbhasha commissions\u2019 Sanskrit-built coinages. The machine register: गणना-यंत्र (calculation-instrument) for computer, दूरदर्शी (far-seeing) for television, चल-चित्र (moving-picture) for film. Price these honestly, because both extremes lie. The purist claim — that the coinages are "real Hindi" and the loans are lazy — fails on the street: nobody asks the shopkeeper for a गणना-यंत्र. The lazy claim — that the coinages are dead on arrival — fails on the file: the government notification writes गणना-यंत्र and the exam paper quotes it. The honest pricing: the coinage is the FILE\u2019S booking (chapter 9\u2019s rajbhasha register), the naturalised loan is the STREET\u2019S booking, and the code-mix guest is the CHAT\u2019S booking. Three rungs, one machine, the occasion books the rung — the register-picker of 5.1 running on the newest floor.' },
    { kind: 'figure', caption: 'The loan ladder — one machine priced on three rungs: the purist coinage (the file), the naturalised citizen (the street), the code-mix guest (the chat); no rung wrong, the occasion books.', svg: hin5BLadderSvg() },
    { kind: 'callout', tone: 'insight', title: 'The coinage works where the occasion is the point', text: 'The purist coinages survive precisely where the OCCASION demands distance: the gazette, the oath, the textbook\u2019s formal definition. The same government office that writes गणना-यंत्र in the notification says कम्प्यूटर in the corridor — and nobody in the building is confused about either. The coinage is not a replacement law; it is a register booking. When the exam asks why the notification prefers the coinage, answer with the picker: the file\u2019s distance books the loft\u2019s word-stock, exactly as 5.1\u2019s notice booked जल over पानी.' },
    { kind: 'para', text: 'The coinage\u2019s own craft is worth one honest look, because it is chapter 5\u2019s whole story pointed backwards. The rajbhasha commissions build their alternatives with the tatsama loft\u2019s compound engine: गणना (calculation) + यंत्र (instrument) = गणना-यंत्र; दूर (far) + दर्शी (seeing) = दूरदर्शी. The coinages are Sanskrit loans — the SAME borrowing structure as the English loans, one floor up. This is the modern floor\u2019s deepest honesty: the purist alternative is itself a borrowing, just from an older well. A learner who sees this stops treating the coinage-versus-loan question as a purity war and starts treating it as what it is: two wells, one house, and the occasion choosing the tap. The exam’s register items reward exactly this reading — "why does the file prefer the Sanskrit-built word?" has the same answer shape as "why does the kitchen prefer पानी?" — the distance dial, again, and always.' },
    { kind: 'para', text: 'The ladder\u2019s rungs also answer the question every study group eventually asks: which form should I USE? The honest answer is the picker\u2019s, not the purist\u2019s: use the rung the OCCASION books. The essay\u2019s examiner reads गणना-यंत्र as register-control and कम्प्यूटर as natural fluency — both score; the chat\u2019s reader reads गणना-यंत्र as a joke and computer की speed as normal — both pass; the file\u2019s clerk reads the coinage as compliance. The learner\u2019s craft is knowing which room of the house the sentence stands in, and the loan ladder is the room map: the rung is never a grammar error, only a booking — the one mistake available on this floor is booking the file\u2019s word into the chat, or the chat\u2019s word into the file, and even that mistake is a SOCIAL slip, not a grammatical one.' },
    { kind: 'example', title: 'Run the classifier on one newspaper line', steps: [
      'Sol. — The line: "रेल स्टेशन पर नए टिकट मशीनों की मीटिंग आज है" (the meeting about the new ticket machines at the railway station is today).',
      'Now, — रेल and टिकट: Devanagari script + Hindi grammar (नए टिकट carries the agreeing adjective) — naturalised citizens.',
      'Then, — मशीनों: the oblique plural ending rides it — a citizen mid-adaptation, its spelling still young.',
      'So, — मीटिंग: the English form preserved, the frame (आज है) hosting — the code-mix guest.',
      'Hence, — one line, three citizenship states: citizens (रेल, टिकट, मशीनों), a guest (मीटिंग), and pure Hindi frame-words (पर, नए, की, आज, है) — the modern floor\u2019s whole story in one headline.',
    ], answer: 'रेल/टिकट/मशीनों = citizens; मीटिंग = guest; the frame = pure Hindi grammar hosting' },
    { kind: 'figure', caption: 'One newspaper line, four citizenship states — the naturalised citizens, the mid-adaptation citizen, the code-mix guest, and the pure frame-words, annotated in place.', svg: hin5BNewsSvg() },
    { kind: 'callout', tone: 'exam', title: 'Exam corner — how the papers price the modern floor', text: 'The board and CUET/UGC-NET papers price this lesson in three shapes: (1) the classification item — "naturalised or code-mix?" — answered by the citizenship line (endings, never spelling); (2) the anatomy item — name the frame in a code-mix sentence — answered by the frame-ride anatomy (the English word rides, the Hindi grammar hosts); (3) the register item — why the notification says गणना-यंत्र while the corridor says कम्प्यूटर — answered by the loan ladder (the occasion books the rung). The 8-row drill set covers every shape: classify the five, anatomise the three.' },

    { kind: 'heading', text: 'The Drill Set and the Honest Close' },
    { kind: 'para', text: 'The drill set: five citizens and three guests, 5 + 3 = 8 rows. The citizens: रेल (clipped and owned), स्कूल (स्कूलों carries the Hindi endings), कम्प्यूटर (Devanagari phonology), टिकट (the vowel adapted, the word owned), फ़ोटो (the final vowel clipped, the nukta serving). The guests: मीटिंग कल है (the English noun rides the Hindi frame), वह बस्य है (the English adjective rides the Hindi copula), प्लान बनाओ (the English noun takes the Hindi imperative frame). Drill them the 5.1 way: read one real sentence aloud, point at each borrowed word, and call its citizenship state — the classifier becomes a habit of the ear, and the exam\u2019s two-second answer follows.' },
    { kind: 'list', items: [
      '(i) The citizens — grammar\u2019s own: रेल, स्कूल, कम्प्यूटर, टिकट, फ़ोटो — five rows that took the Devanagari script AND the Hindi endings.',
      '(ii) The guests — frame\u2019s riders: मीटिंग (कल है hosting), बस्य (वह ... है hosting), प्लान (बनाओ hosting) — three rows whose English form is preserved.',
      '(iii) The line: script + endings = naturalised; form preserved = code-mix — one check, two gates, every loan sorted.',
      '(iv) The ladder: coinage (file) / citizen (street) / guest (chat) — the occasion books the rung, and no rung is wrong.',
    ] },
    { kind: 'para', text: 'The modern floor\u2019s neighbours deserve one honest paragraph, because the citizenship line does not work alone. The floor meets chapter 2\u2019s gender system at station three: every loan must DECLARE a gender (होटल masculine, बस feminine, मीटिन्ग wobbling), and the natural-gender rule of the next lesson (5.4) takes over where the ending rules fall short of living beings. The floor meets chapter 3\u2019s tense engine nowhere — verbs are the hardest citizenship of all, and Hindi borrowed almost no English verbs (the frame conjugates a Hindi verb around the guest: कॉल करना, प्लान बनाना — the light verb करना carrying the tense while the guest rides the object slot). And the floor meets chapter 6\u2019s reading ladder at the newspaper: the reading craft\u2019s mixed-register passages are exactly the frame-ride anatomy at speed. The modern floor is not an island either; it is wired into every chapter the book has built.' },
    { kind: 'para', text: 'The exam strategy for this floor is one sentence: classify by grammar, answer by anatomy, price by ladder. When the classification item comes ("naturalised or code-mix?"), run the two checks IN ORDER — script first, endings second — and trust the second check when they disagree (the transcript trap). When the anatomy item comes ("which part rides?"), name the frame\u2019s parts first and the island second — the frame earns the marks because the grammar is what the question is really about. And when the register item comes ("why the coinage here?"), answer with the ladder and the distance dial, never with purity talk. Three shapes, three answers, one lesson — and the 8-row drill set rehearses all three shapes in the exercises below.' },
    { kind: 'para', text: 'The exam strategy for this floor is one sentence: classify by grammar, answer by anatomy, price by ladder. When the classification item comes ("naturalised or code-mix?"), run the two checks IN ORDER — script first, endings second — and trust the second check when they disagree (the transcript trap). When the anatomy item comes ("which part rides?"), name the frame\u2019s parts first and the island second — the frame earns the marks because the grammar is what the question is really about. And when the register item comes ("why the coinage here?"), answer with the ladder and the distance dial, never with purity talk. Three shapes, three answers, one lesson — and the 8-row drill set rehearses all three shapes in the exercises below.' },
    { kind: 'para', text: 'One closing honesty line. The citizenship line is OUR OWN teaching line — a crisp classifier for what sociolinguists describe with whole chapters of nuance. The real language is mid-motion: मीटिंग grows Hindi plurals in some mouths and not in others; मशीन is a citizen in Delhi and a guest in a grandmother\u2019s kitchen; the same sentence mixes states without a pause. The line\u2019s value is the GRAMMAR CHECK it builds — script plus endings, form versus frame — and its honesty is admitting that citizenship is a spectrum the language itself is still walking. The next lesson stays in the word-hoard\u2019s attic: the idioms and proverbs, the compressed registers where whole sentences live inside single phrases.' },
    { kind: 'figure', caption: 'The classifier\u2019s decision flow for loans — the script check, then the endings check, sorting the guest lane from the citizens.', svg: hin5BClassifierSvg() },
    { kind: 'quiz', title: 'The citizenship line — five checks', items: [
      { q: 'स्कूल is a naturalised citizen. Which observation PROVES it under the citizenship line?', options: ['it is written in Devanagari letters', 'it is short and easy to say', 'its oblique plural स्कूलों carries the Hindi ending and it rides the postpositions', 'it came to Hindi before independence', 'the dictionary lists it first'], answer: 2, explain: 'The line is grammatical: script PLUS endings. स्कूलों में shows the chapter-2 case engine accepting the loan — the proof of citizenship. Option one alone is the transcript trap (मीटिंग is also written in Devanagari and stays a guest); option two is feel, not grammar; option four invents a date rule the language keeps no record of; option five confuses the dictionary\u2019s job with the grammar\u2019s.' },
      { q: 'In वह बस्य है, what is the guest\u2019s signature move?', options: ['the adjective takes the feminine form to agree with वह', 'the adjective stays frozen in its English form — no agreement, the form preserved', 'the copula है drops to match English', 'the sentence switches to SVO order', 'the adjective takes a Hindi plural'], answer: 1, explain: 'The guest\u2019s signature is the FROZEN FORM: बस्य never agrees (nobody says बसी for a feminine subject), because the English word is riding, not dwelling. Option one would be the citizen\u2019s move — an agreeing adjective; option three invents a copula change; option four is backwards — the SOV order is the Hindi frame\u2019s own discipline (chapter 4), which is exactly what HOSTS the guest; option five invents a plural an adjective never takes here.' },
      { q: 'Which of these is a code-mix guest by the line\u2019s own test?', options: ['टिकटों पर — the plural and the postposition riding', 'कम्प्यूटर — the Devanagari re-spelling', 'फ़ोटो — the nukta letter and the clipped vowel', 'स्कूलों में — the oblique plural engaged', 'मीटिंग कल है — the English noun\u2019s form preserved inside the Hindi frame'], answer: 4, explain: 'मीटिंग keeps its English form and lets the Hindi frame (कल है) host it — the guest lane\u2019s exact condition. The other four are citizens\u2019 moves: टिकटों पर (grammar station passed), कम्प्यूटर (phonology station passed), फ़ोटो (phonology with the nukta\u2019s help), स्कूलों में (the case engine engaged).' },
      { q: 'The government notification writes गणना-यंत्र while the office corridor says कम्प्यूटर. What prices the difference?', options: ['the occasion books the rung: the file\u2019s distance books the purist coinage, the street\u2019s distance books the naturalised loan', 'the notification is wrong and the corridor is right', 'the corridor is careless Hindi that should adopt the coinage', 'the two words mean different machines', 'the coinage is for English speakers only'], answer: 0, explain: 'The loan ladder\u2019s whole point: no rung is wrong, the occasion books. The gazette\u2019s distance reaches for the coinage (the loft\u2019s word-stock, 5.1\u2019s जल-booking again); the corridor\u2019s distance keeps the citizen loan. Options two and three impose a virtue ranking the language does not carry; option four invents a semantic difference that does not exist; option five misprices the coinage\u2019s audience entirely.' },
      { q: 'A new loan wants citizenship. Which path does the adaptation engine prescribe?', options: ['stay English in sound, add Hindi endings', 'pass the stations in order: arrival → Devanagari phonology → Hindi grammar', 'skip phonology, take the endings — grammar alone decides', 'wait for the dictionary to grant it', 'ask the purist commission for permission'], answer: 1, explain: 'The engine is a journey in order: the word arrives (bus), the phonology re-spells it (बस), the grammar accepts it (बसें, बसों में). Option one is the permanent guest\u2019s state (form preserved, frame hosting); option three skips the sound-shaping the language actually performs; option four reverses the causality — the dictionary RECORDS citizenship, it does not grant it; option five invents a licensing office the language does not run.' },
    ] },
    { kind: 'exercises', title: 'The citizenship line — fifteen questions', sets: [
      { level: 'L1', questions: [
        { q: 'State the citizenship line in one sentence, and classify टिकट with it.', solution: ['Sol. — The line: Devanagari script + Hindi plural/case endings = naturalised; the English form preserved inside a Hindi frame = code-mix.', 'Now, — टिकट: written in Devanagari (the vowel adapted, टि-कट).', 'Then, — and its plural टिकटों carries the Hindi oblique ending, riding the postpositions (टिकटों पर).', 'So, — both checks pass: a naturalised citizen of the modern floor.', 'Hence, — classify by the grammar, never the spelling alone.'], answer: 'script + endings = naturalised; टिकट passes both checks — a citizen' },
        { q: 'Name the five naturalised loans of the drill set and the three code-mix guests.', solution: ['Sol. — Eight rows: five citizens, three guests.', 'Now, — the citizens: रेल, स्कूल, कम्प्यूटर, टिकट, फ़ोटो.', 'Then, — the guests: मीटिंग कल है, वह बस्य है, प्लान बनाओ.', 'So, — 5 + 3 = 8 rows, the lesson\u2019s drill census.', 'Hence, — the citizens carry Hindi grammar; the guests keep their English form inside Hindi frames.'], answer: 'citizens: रेल, स्कूल, कम्प्यूटर, टिकट, फ़ोटो; guests: मीटिंग कल है, वह बस्य है, प्लान बनाओ' },
      ] },
      { level: 'L2', questions: [
        { q: 'Break वह बस्य है into the English island and the Hindi frame, and say what each contributes.', solution: ['Sol. — The anatomy: the island rides, the frame hosts.', 'Now, — the island: बस्य, the English adjective frozen in its form — no agreement.', 'Then, — the frame: वह (the demonstrative subject) + है (the copula, chapter 4\u2019s tense engine).', 'So, — the grammar is entirely Hindi; only the word-stock is borrowed.', 'Hence, — the guest\u2019s signature: the frozen form; the host\u2019s signature: the working grammar.'], answer: 'island: बस्य (frozen, no agreement); frame: वह ... है (demonstrative + copula)', figures: [{ caption: 'The three guests anatomised — islands and frames separated; वह बस्य है on the second row with the frozen adjective and the working copula.', svg: hin5BTableFigSvg() }] },
        { q: 'Why is मीटिंग in Devanagari letters still a guest? Price the transcript trap.', solution: ['Sol. — The transcript trap sorts by spelling; the line sorts by grammar.', 'Now, — मीटिंग is transcribed into Devanagari, but it takes no Hindi plural in natural speech and its form is preserved.', 'Then, — the citizenship line\u2019s second check — the Hindi endings — fails: script alone is not citizenship.', 'So, — the guest lane holds it: the frame (कल है) hosts the preserved English noun.', 'Hence, — classify by endings and agreement, never by letters.'], answer: 'the script check passes but the endings check fails — the guest lane keeps मीटिंग' },
        { q: 'Give the three-station journey of स्कूल and name the station each of its features passed.', solution: ['Sol. — The engine: arrival → phonology → grammar.', 'Now, — arrival: the English school enters.', 'Then, — phonology: the Devanagari re-spelling स्कूल (the sound shape settled).', 'So, — grammar: the plural स्कूल and the oblique स्कूलों, the possessive स्कूल का — the case engine engaged.', 'Hence, — स्कूल has passed all three stations: a full citizen, exactly टिकट\u2019s standing.'], answer: 'school → स्कूल (phonology) → स्कूलों/स्कूल का (grammar): three stations, full citizenship' },
      ] },
      { level: 'L3', questions: [
        { q: 'Derive the adaptation of one NEW loan yourself: hotel. Name each station\u2019s output.', solution: ['Sol. — Station one, arrival: the English hotel enters.', 'Now, — station two, phonology: Hindi\u2019s syllable economy settles the vowel and the final consonant — होटल.', 'Then, — station three, grammar: the plural होटलों and the postpositions (होटल में, होटल का) — the case engine accepts it.', 'So, — the word is a citizen: masculine class (होटल अच्छा है — the agreement masculine), endings riding.', 'Hence, — the engine prescribed the path; the exam\u2019s classification item is the station report.'], answer: 'hotel → होटल (phonology) → होटलों/होटल में (grammar): a masculine-class citizen' },
        { q: 'The line "रेल स्टेशन पर नए टिकट मशीनों की मीटिंग आज है" carries three citizenship states. Identify them with the grammar that decides each.', solution: ['Sol. — Read the line word by word with the citizenship line.', 'Now, — रेल, टिकट: Devanagari + Hindi grammar (नए टिकट agreeing) — citizens.', 'Then, — मशीनों: the oblique plural riding — a citizen mid-adaptation (the spelling still young).', 'So, — मीटिंग: the form preserved, the frame आज है hosting — the guest.', 'Hence, — one headline, the whole modern floor: citizens, a mid-adaptation citizen, and one guest.'], answer: 'citizens: रेल, टिकट; mid-adaptation: मशीनों; guest: मीटिंग', figures: [{ caption: 'The newspaper line annotated — the three citizenship states marked in place, the pure Hindi frame-words underneath.', svg: hin5BNewsSvg() }] },
        { q: 'Explain why code-mix sentences are grammatically SOUND Hindi, using the frame-ride anatomy.', solution: ['Sol. — The accusation is that mixing breaks the grammar.', 'Now, — the anatomy shows the grammar never left: मीटिंग कल है keeps chapter 4\u2019s clause-final verb-cluster and the tense frame.', 'Then, — वह बस्य है keeps the demonstrative + copula frame; प्लान बनाओ keeps the imperative frame.', 'So, — the English words occupy ordinary slots; the SOV discipline, the agreement and the tense engine all run untouched.', 'Hence, — code-mix is frame-sound by construction: the word-stock borrowed, the grammar homespun — which is why no speaker stumbles.'], answer: 'the frame does all the grammatical labour — the island rides, the grammar hosts, the sentence stays sound' },
      ] },
      { level: 'L4', questions: [
        { q: 'Price the purist coinage honestly: why does the file write गणना-यंत्र, the street say कम्प्यूटर, and the chat write computer की speed?', solution: ['Sol. — Three rungs, one machine.', 'Now, — the file\u2019s distance books the purist coinage: गणना-यंत्र, the loft\u2019s word-stock for the gazette\u2019s formality.', 'Then, — the street\u2019s distance keeps the naturalised citizen: कम्प्यूटर, the loan that passed all three stations.', 'So, — the chat\u2019s distance books the guest: computer की speed, the English form preserved inside the Hindi frame.', 'Hence, — no rung is wrong; the occasion books the rung — 5.1\u2019s picker running on the modern floor.'], answer: 'file: गणना-यंत्र (coinage); street: कम्प्यूटर (citizen); chat: computer की speed (guest)', figures: [{ caption: 'The loan ladder — the machine priced on its three rungs with each booking\u2019s occasion named.', svg: hin5BLadderSvg() }] },
        { q: 'The nukta letters served the persianate wing for centuries. What service do they give the modern floor, and with what honest caveat?', solution: ['Sol. — The dotted letters: क़ ख़ ग़ ज़ फ़.', 'Now, — they were built for the wing\u2019s sounds Devanagari did not carry (किताब-family ख़, ज़रूर\u2019s ज़).', 'Then, — the modern floor reuses them: फ़ोटो, ज़ोन, ग़ेज़ — the wing\u2019s letters serving the newest borrowings.', 'So, — the caveat: casual print drops the dots (फोटो, जरूर), but the exam papers and dictionaries keep them.', 'Hence, — write the dotted forms; the letters are the house\u2019s oldest tool doing its newest job.'], answer: 'the nukta serves modern loans (फ़ोटो, ज़ोन); casual print drops the dots, exams keep them' },
        { q: 'A colleague claims English borrowings are "ruining Hindi". Answer with the citizenship line and the loan ladder in three sentences.', solution: ['Sol. — The claim assumes purity is possible; the house refused it in 5.1.', 'Now, — the citizenship line shows the loans are not invaders but applicants: some pass all stations (टिकट), some visit (मीटिंग), and the frame decides the grammar.', 'Then, — the loan ladder shows the coinage (गणना-यंत्र) also alive — the file books it; the registers coexist without a war.', 'So, — Hindi\u2019s history IS borrowing: the tatsama loft, the persianate wing, and now the modern floor — each era\u2019s loans, the same grammar hosting them all.', 'Hence, — the language is not being ruined; it is doing what it has always done — welcoming, adapting, and keeping its grammar\u2019s spine.'], answer: 'loans are applicants, not invaders: the line classifies, the ladder coexists, the grammar hosts as it always has' },
      ] },
      { level: 'L5', questions: [
        { q: 'A student proposes sorting loans by WORD AGE: "old loans are citizens, new loans are guests." Refute with counter-rows from the drill set.', solution: ['Sol. — Test the age rule against the eight rows.', 'Now, — कम्प्यूटर is decades old yet fully naturalised; मीटिंग is equally old and still a guest in most mouths — same era, opposite states.', 'Then, — रेल is over a century old and a full citizen; प्लान is of similar vintage and still rides the frame as a guest.', 'So, — age predicts nothing: the state is decided by the grammar check (endings taken or not), not by the clock.', 'Hence, — the citizenship line stands; the age rule is refuted by its own generation\u2019s rows.'], answer: 'age is not the test — कम्प्यूटर (citizen) and मीटिंग (guest) are the same era; the grammar check decides' },
        { q: 'Design a five-item citizenship drill for a study group using one local market\u2019s signage, with the check used at each step.', solution: ['Sol. — Five items, one signboard walk.', 'Now, — item one: स्कूल on a school gate — check the endings (स्कूलों) → citizen.', 'Then, — item two: टिकट at the counter — check the plural (टिकटों) → citizen.', 'So, — item three: मीटिंग on the noticeboard — check the form (preserved) → guest.', 'Then, — item four: फ़ोटो at the studio — check the nukta + the clipped vowel → citizen; item five: प्लान in the banner — the cluster intact → guest.', 'Hence, — five real rows, one check each: the drill teaches the line, not a vocabulary list.'], answer: 'gate/counter/noticeboard/studio/banner: स्कूल, टिकट (citizens), मीटिंग, प्लान (guests), फ़ोटो (citizen) — one grammar check each' },
      ] },
      { level: 'L6', questions: [
        { q: 'The essay claims: "The citizenship line will eventually disappear — all English loans will naturalise." Evaluate the claim using the anatomy and the ladder.', solution: ['Sol. — Test the claim\u2019s mechanism against the lesson\u2019s machinery.', 'Now, — the anatomy explains why some loans NEVER need to naturalise: the frame does the grammar, so the guest stays serviceable forever (मीटिंग costs the speaker nothing).', 'Then, — the ladder shows the register system REWARDS keeping all three rungs: the file needs the coinage, the street the citizen, the chat the guest — no pressure pushes every loan through the stations.', 'So, — the line will not disappear; it will keep SORTING — citizenship stays a live, word-by-word state, exactly as the wing\u2019s words settled individually over centuries.', 'Hence, — refuse the strong claim; price the weak half: SOME loans naturalise (the station report), but the guest lane is structural, not temporary.'], answer: 'the line stays: the frame makes guests permanently serviceable and the ladder rewards all three rungs — no pressure to naturalise everything' },
        { q: 'Compose one bilingual paragraph on the metro announcement that moves through all three citizenship states, labelling each borrowed word\u2019s state in brackets.', solution: ['Sol. — One announcement, three states.', 'Now, — the citizens open the line: "अगली रेल दो मिनट में" — रेल [citizen: Devanagari + grammar].', 'Then, — the mid-adaptation citizen continues: "स्टेशन पर नई मशीनों से टिकट लें" — मशीनों [citizen, oblique plural riding], टिकट [citizen].', 'So, — the guest closes it: "मीटिंग के लिए देरी क्षमा करें" — मीटिंग [guest: form preserved, frame hosting with के लिए].', 'Hence, — one announcement walks the whole modern floor: the grammar announces, the borrowed words book their own citizenship state.'], answer: 'रेल/टिकट/मशीनों [citizens] → मीटिंग [guest] — one announcement, the modern floor walked' },
      ] },
    ] },
  ],
}
