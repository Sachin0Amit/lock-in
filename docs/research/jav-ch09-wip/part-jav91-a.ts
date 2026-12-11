import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE PLATFORM ON ONE PAGE: the nine chapters stacked */
/* as one tower — the JVM contract as the ink base, the synthesis as   */
/* the blue top — each floor carrying its name and one pinned          */
/* witness, with the six disciplines drawn as a violet side rail.      */
/* ------------------------------------------------------------------ */

function jav91PlatformSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 880 648" role="img" aria-label="The platform on one page: nine chapter layers stacked as one tower, with the six disciplines as a side rail. From the base upward: chapter 1, the JVM contract — one compiled class file, any JVM; chapter 2, the fundamental structures — the fee census 10,400, the mean 2,080; chapter 3, the objects — one blueprint, five instances; chapter 4, the type machinery — the discount 1,920, the trips 6,000 and 7,000; chapter 5, the robustness machinery — the refund ladder 500 and 250; chapter 6, the library spine — the sorted walk, firstKey Rajgad; chapter 7, the concurrency craft — the honest 2,000, the Futures 13,000; chapter 8, the effective craft — the itinerary 8,400, the cache −128 to 127; chapter 9, the synthesis — 9 chapters, 38 lessons. The violet rail lists the six disciplines: catch or declare; the reverse close order; the 5 equals laws plus the hash law; the five happens-before rules; the recipe; red-green-refactor.">`)
  parts.push(`<defs><marker id="jav91pArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<text x="450" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the platform on one page — nine chapters as one tower, the disciplines beside</text>`)
  parts.push(`<line x1="26" y1="562" x2="26" y2="82" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav91pArrow)"/>`)
  const layers = [
    { tag: 'ch.9', name: 'the synthesis', wit: 'this page — 9 chapters · 38 lessons', fill: '#2563eb', ink: '#ffffff', sub: '#ffffff' },
    { tag: 'ch.8', name: 'the effective craft', wit: 'the itinerary 8,400 · the cache −128 to 127', fill: '#e2e8f0', ink: '#1e293b', sub: '#334155' },
    { tag: 'ch.7', name: 'the concurrency craft', wit: 'the honest counter 2,000 · the Futures 13,000', fill: '#e2e8f0', ink: '#1e293b', sub: '#334155' },
    { tag: 'ch.6', name: 'the library spine', wit: 'the sorted walk · firstKey Rajgad · guides 4,800', fill: '#e2e8f0', ink: '#1e293b', sub: '#334155' },
    { tag: 'ch.5', name: 'the robustness machinery', wit: 'the refund ladder 500 / 250 · the ratings 4.2', fill: '#e2e8f0', ink: '#1e293b', sub: '#334155' },
    { tag: 'ch.4', name: 'the type machinery', wit: 'the discount 1,920 · the trips 6,000 / 7,000 / 13,000', fill: '#e2e8f0', ink: '#1e293b', sub: '#334155' },
    { tag: 'ch.3', name: 'the objects', wit: 'the blueprint Member · five living instances', fill: '#e2e8f0', ink: '#1e293b', sub: '#334155' },
    { tag: 'ch.2', name: 'the fundamental structures', wit: 'the fee census 10,400 · the mean 2,080', fill: '#e2e8f0', ink: '#1e293b', sub: '#334155' },
    { tag: 'ch.1', name: 'the JVM contract', wit: 'one compiled class file · any JVM runs it', fill: '#1e293b', ink: '#ffffff', sub: '#ffffff' },
  ]
  for (let i = 0; i < 9; i++) {
    const y = 56 + i * 60
    parts.push(`<rect x="44" y="${y}" width="520" height="52" rx="8" fill="${layers[i].fill}" stroke="#64748b" stroke-width="1.5"/>`)
    parts.push(`<text x="304" y="${y + 22}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="${layers[i].ink}">${layers[i].tag} · ${layers[i].name}</text>`)
    parts.push(`<text x="304" y="${y + 41}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="${layers[i].sub}">${layers[i].wit}</text>`)
  }
  parts.push(`<rect x="588" y="56" width="268" height="532" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="722" y="80" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">the six disciplines</text>`)
  parts.push(`<text x="722" y="98" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">beside the arc, not inside it</text>`)
  const rail = [
    { n: 'catch or declare', d: 'the exception discipline · ch.5' },
    { n: 'the reverse close order', d: 'the resource discipline · ch.5' },
    { n: 'the 5 equals laws + the hash law', d: 'the equality discipline · ch.8' },
    { n: 'the five happens-before rules', d: 'the memory discipline · ch.7' },
    { n: 'the recipe', d: 'the creation discipline · ch.8' },
    { n: 'red-green-refactor', d: 'the test discipline · ch.8' },
  ]
  for (let i = 0; i < 6; i++) {
    const yb = 112 + i * 79
    if (i > 0) {
      parts.push(`<line x1="604" y1="${yb - 10}" x2="840" y2="${yb - 10}" stroke="#94a3b8" stroke-width="1.0"/>`)
    }
    parts.push(`<rect x="598" y="${yb + 8}" width="8" height="8" fill="#7c3aed"/>`)
    parts.push(`<text x="612" y="${yb + 20}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">${rail[i].n}</text>`)
    parts.push(`<text x="612" y="${yb + 38}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${rail[i].d}</text>`)
  }
  parts.push(`<text x="450" y="618" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the arc rises — the JVM contract at the base, the synthesis at the top, the disciplines beside the whole climb</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks91a: Block[] = [
  {
    kind: 'heading',
    text: 'The book closes — the census and the arc',
  },
  {
    kind: 'para',
    text: 'This book opened with a promise and closes with a census. The promise, from chapter 1: source compiles once, and any conforming JVM runs the result — the contract that makes portability the platform’s job instead of the programmer’s. The census, now: nine chapters, thirty-eight lessons — thirty-five shipped before this final trio — and a four-pole home complete, with Core Java 12e as the reference arc, Thinking in Java 4e as the WHY pole, Effective Java 3e as the idioms pole, and Java Concurrency in Practice as the craft pole. Lesson 9.1 introduces nothing. No new keyword, no new library door, no new trap — the whole lesson is the arc itself, recited chapter by chapter with the pinned witnesses each chapter earned.',
  },
  {
    kind: 'para',
    text: 'Why call it a platform rather than a language? Because a language alone would be syntax, and this book never taught syntax alone. A platform is three things sold as one: a language that says what you mean, a library that has already said what everyone means, and an execution environment — the JVM — that runs the result anywhere the contract holds. Java’s designers built all three, and this book walked them in order: the execution contract first, the language’s fundamental structures second, the objects third, and then the machinery chapters that turn a known language into a working program. The word platform is the honest name for what you now own, and this lesson is its inventory.',
  },
  {
    kind: 'para',
    text: 'The arc, recited in one breath: the JVM contract, the fundamental structures, the objects, the type machinery, the robustness machinery, the library spine, the concurrency craft, the effective craft, the synthesis. Read it as stations on one road rather than nine unrelated shelves. The structures exist because objects need fields; the objects exist because the library needs element types; the library exists because shared state needs managing; the craft exists because all of it can be done badly. Each station owns two or three pinned witnesses — small, checkable numbers — and the recitation ahead names every one.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'ch.1 — the JVM contract: source compiles once to bytecode, and any conforming JVM runs it; portability is the platform’s promise, kept a layer below the language.',
      'ch.2 — the fundamental structures: the types, the decisions, the strings, the arrays — the chapter that priced the fee census 10,400 and the honest mean 2,080.',
      'ch.3 — the objects: one class Member, the blueprint, and five living instances — the constructor census that finally held each roster row whole.',
      'ch.4 — the type machinery: inheritance, interfaces, generics and dispatch — the chapter of the Guide discount 2,400 × 0.8 = 1,920 and the abstract Trip census 6,000 / 7,000 / 13,000.',
      'ch.5 — the robustness machinery: exceptions and resources — the refund ladder 8 days → 500, 3 days → 250, the day of departure refused.',
      'ch.6 — the library spine: the collections and the streams — the sorted walk Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646, the guides filter 4,800, the grouping Pune 2 / Delhi 2 / Nashik 1.',
      'ch.7 — the concurrency craft: threads, locks and executors — the broken counter against the honest 2,000, the tiny walk 41 → 42 against the honest 43, the Futures merge 13,000.',
      'ch.8 — the effective craft: creation, immutability, equality and testing — the builder itinerary 8,400 with its with-pattern sibling 9,400, and the Integer cache −128 to 127.',
      'ch.9 — the synthesis: this page — the arc recited, the craft census at exam level in the next lesson, and the review that closes the book’s books.',
    ],
  },
  {
    kind: 'figure',
    caption: 'The platform on one page. The nine chapters as one tower — the JVM contract as the ink base layer, the synthesis as the blue top — each floor carrying its name and one pinned witness. The violet rail beside the tower carries the six disciplines that cut across every floor: catch or declare, the reverse close order, the equality laws, the happens-before rules, the creation recipe, and red-green-refactor.',
    svg: jav91PlatformSvg(),
  },
  {
    kind: 'para',
    text: 'Read the map from the bottom, because that is the order the book climbed. The ink layer is the JVM contract, and everything above it is portable only because that layer keeps its word; the blue layer at the top is this chapter, which adds no new floor and only looks down the stack. The violet rail is drawn beside the tower rather than inside it on purpose: catch or declare, the reverse close order, the equality laws, the happens-before rules, the creation recipe and red-green-refactor are not chapters — they are habits that guard more than one floor apiece. The final section of this lesson recites that rail as one strip.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The four poles, cashed',
    text: 'Every claim in this book was checked against four ground poles, and the census can name what each one contributed. Core Java 12e is the reference arc — the platform’s own framing of language, library and execution environment. Thinking in Java 4e is the WHY pole — the reasons references, objects and cleanup behave as they do. Effective Java 3e is the idioms pole — the builder, the static factories, the immutability recipe, the equals and hashCode contract. Java Concurrency in Practice is the craft pole — the happens-before rules and the lost update, priced in two desks. The book you hold is our own, but its facts stand on those four.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'What a synthesis lesson is',
    text: 'A synthesis chapter adds no new material — it recites the arc and checks it. The check is real, not decorative: every witness number in this lesson is pinned to the chapter that earned it, so a wrong recitation is detectable. If a number here failed to match its chapter, one of the two would be lying, and the mismatch would be the finding. That is why the lesson reads like an audit — an audit is what synthesis means when the stakes are honest.',
  },
  {
    kind: 'para',
    text: 'Recitation has a bad name, because it gets confused with parroting. The difference is the check: a parrot repeats the sound, a recitation re-derives the meaning. When this lesson says the guides pay 1,920 each, it expects you to hear 2,400 × 0.8 underneath; when it says the tiny walk loses one of the honest 43, it expects you to see the interleaving. Read every number below as a small proof that you were there.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Recite the platform arc, one witness per chapter',
    steps: [
      'Take the base first: ch.1 owns the JVM contract, and its witness is structural — one public class per file, one compiled class per source, runnable on any conforming JVM. No rupee figure attaches to the contract; the contract is what lets every later figure travel.',
      'So, ch.2 — the fundamental structures — carries the fee census: 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400 rupees across the five annual fees, with the honest mean 2,080 — the first pinned arithmetic of the book.',
      'Now, ch.3 — the objects — carries the blueprint: one class Member with six instance fields, five living instances on the 2026 roster, and the constructor census that held each row whole.',
      'Take ch.4 — the type machinery — at its pinned price: the Guide discount takes each 2,400 fee to 2,400 × 0.8 = 1,920, so both guides pay 1,920 + 1,920 = 3,840; and the abstract Trip’s two doors pay 500 × 12 = 6,000 and 450 × 10 + 2,500 = 7,000, together 13,000.',
      'So, ch.5 — the robustness machinery — owns the refund ladder: 8 days of notice returns 500, 3 days returns 250, and the day of departure is refused outright — the honest no, written down.',
      'Now, ch.6 — the library spine — owns the sorted walk: Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646, with firstKey Rajgad and lastKey Kalsubai, plus the guides filter at 4,800 and the grouping Pune 2 / Delhi 2 / Nashik 1.',
      'Take ch.7 — the concurrency craft — at its honest numbers: two desks crediting 1,000 each total 2,000 when serialized and fewer — varying run to run — when raced; the tiny walk’s honest 43 loses one to print 42; and the Futures merge 6,000 + 7,000 = 13,000.',
      'So, ch.8 — the effective craft — owns the itinerary arithmetic: the builder’s 500 × 12 + 2,400 = 8,400, its 14-seat with-pattern sibling 9,400, and the Integer cache bounds −128 to 127, where two boxed 100s compare true and two boxed 200s compare false.',
      'Hence the arc closes: ch.9 — the synthesis — owns this page, and its witness is the book census itself, 9 chapters and 38 lessons, with every number above still standing.',
    ],
    answer: 'The nine stations with one witness each: the contract itself (ch.1), 10,400 / 2,080 (ch.2), the blueprint and its five instances (ch.3), 1,920 / 3,840 and 6,000 / 7,000 / 13,000 (ch.4), 500 / 250 / refused (ch.5), the sorted walk Rajgad → Harishchandragad → Kalsubai (ch.6), 2,000 and the honest 43 (ch.7), 8,400 / 9,400 / −128 to 127 (ch.8), and the census 9 chapters / 38 lessons (ch.9).',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Platform',
        def: 'A language, a library and an execution environment sold as one thing — the honest name for everything this book taught, taken together.',
      },
      {
        term: 'The JVM contract',
        def: 'The base promise: source compiles once to bytecode, and any conforming JVM runs that bytecode — portability is the platform’s job, not the programmer’s.',
      },
      {
        term: 'Census',
        def: 'A counted, checkable inventory — this book’s word for a list whose total matters as much as its rows, like the fee census 10,400.',
      },
      {
        term: 'Witness',
        def: 'A pinned number that vouches for a chapter’s claim — 2,080 for the mean, 1,920 for the discount — so any retelling can be checked against it.',
      },
      {
        term: 'The arc',
        def: 'The nine stations in order: contract, structures, objects, type machinery, robustness, library, concurrency, craft, synthesis.',
      },
      {
        term: 'Synthesis',
        def: 'The chapter that adds no new material and instead recites the whole arc, checking every pinned number on the way through.',
      },
    ],
  },
  {
    kind: 'table',
    caption: 'The book’s own census — nine chapters, thirty-eight lessons: thirty-five shipped before this final trio, and the census each chapter owned.',
    head: ['Chapter', 'Its name', 'Lessons', 'The census it owned'],
    rows: [
      ['ch.1', 'the platform', '4', 'the JVM contract — one compiled file, any JVM'],
      ['ch.2', 'the vocabulary — the fundamental structures', '6', 'types, decisions, strings, arrays — the fee census 10,400 / 2,080'],
      ['ch.3', 'the objects', '4', 'the blueprint Member and the constructor census'],
      ['ch.4', 'the type machinery', '4', 'the discount 1,920 / 3,840 — the trips 6,000 / 7,000 / 13,000'],
      ['ch.5', 'the robustness machinery', '4', 'the refund ladder 500 / 250 — the ratings 21 / 4.2'],
      ['ch.6', 'the library spine', '4', 'the sorted walk — the guides 4,800 — the grouping Pune 2 / Delhi 2 / Nashik 1'],
      ['ch.7', 'the concurrency craft', '5', 'the honest 2,000 — the honest 43 — the merge 13,000'],
      ['ch.8', 'the effective craft', '4', 'the itineraries 8,400 / 9,400 — the cache −128 to 127'],
      ['ch.9', 'the synthesis', '3', 'the platform on one page — the exam census — the review'],
      ['—', 'the whole book', '38', '35 shipped + these three — the four-pole home complete'],
    ],
  },
  {
    kind: 'para',
    text: 'Count the lessons column and the census closes: 4 + 6 + 4 + 4 + 4 + 4 + 5 + 4 + 3 = 38, with 35 shipped before this trio. The count matters because it is the book keeping its own books. A synthesis chapter that could not recite its own table of contents would be a poor synthesis; one that can, can also be checked. The reader who doubts any number on this page is invited to walk back down the arc and find it.',
  },
  {
    kind: 'heading',
    text: 'The world the book stood on',
  },
  {
    kind: 'para',
    text: 'Every census in this book ran on one standing world: the Sahyadri Trek Club, founded in Pune in 2016, in its club year 2026. The roster holds five members — Asha, 34, Pune, tier G, fee 2,400; Bala, 28, Nashik, tier T, fee 1,800; Chetan, 41, Pune, tier M, fee 2,000; Divya, 25, Delhi, tier T, fee 1,800; Esha, 31, Delhi, tier G, fee 2,400. The trail book holds three peaks — Kalsubai at 1,646 metres, Harishchandragad at 1,422, Rajgad at 1,318 — with fees of 500, 450 and 400 respectively. Nothing about this world ever changed while the machinery around it grew nine chapters tall, and that was the point.',
  },
  {
    kind: 'para',
    text: 'Two censuses anchored the world from ch. 2 onward. The height census: 1,646 + 1,422 + 1,318 = 4,386 metres of trail under the club’s boots — the 4,386-metre roster. The fee census: 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400 rupees across the five annual fees, for an honest mean of 2,080. Those two numbers — 4,386 and 10,400 — appeared in nearly every chapter, because nearly every chapter needed a list of real things to count, filter, sort, refund, discount or defend. When the recitation below needs an example, it reaches for one of these rows, every time.',
  },
  {
    kind: 'equation',
    latex: '1646 + 1422 + 1318 = 4386',
    note: 'The height census — Kalsubai 1,646 + Harishchandragad 1,422 + Rajgad 1,318 = 4,386 metres of trail under the club’s boots. Ch. 2 priced it by hand and ch. 6 walked it sorted; the number never changed.',
  },
  {
    kind: 'equation',
    latex: '2400 + 1800 + 2000 + 1800 + 2400 = 10400',
    note: 'The fee census — the two guides at 2,400, the two trekkers at 1,800, the maintenance lead at 2,000. Ten thousand four hundred rupees across the five annual fees of the 2026 roster.',
  },
  {
    kind: 'derivation',
    title: 'The honest mean of the annual fees',
    statement: 'Rebuild the roster’s mean fee from the five pinned fees — the first arithmetic ch. 2 priced and the number every later chapter reused.',
    steps: [
      {
        label: 'Sum the five fees',
        formula: '2400 + 1800 + 2000 + 1800 + 2400',
        explanation: 'The two guides at 2,400, the two trekkers at 1,800, the maintenance lead at 2,000 — the roster’s whole fee column, in roster order.',
      },
      {
        label: 'Divide by the count',
        formula: '10400 \\div 5',
        explanation: 'Five members, five fees — the mean is the roster’s honest per-member fee, not the fee any one member actually pays.',
      },
    ],
    result: 'The honest mean is 2,080 rupees — the number ch. 2 priced, and the same number the library spine later printed through its average terminal without a hand-written loop.',
  },
  {
    kind: 'table',
    caption: 'The 2026 roster of the Sahyadri Trek Club — the five rows every chapter counted, filtered, grouped and defended.',
    head: ['Member', 'Age', 'Home city', 'Tier', 'Annual fee (rupees)'],
    rows: [
      ['Asha', '34', 'Pune', 'G', '2,400'],
      ['Bala', '28', 'Nashik', 'T', '1,800'],
      ['Chetan', '41', 'Pune', 'M', '2,000'],
      ['Divya', '25', 'Delhi', 'T', '1,800'],
      ['Esha', '31', 'Delhi', 'G', '2,400'],
    ],
  },
  {
    kind: 'para',
    text: 'Why one world for the whole book? Because a standing world makes every new piece of machinery falsifiable. When ch. 6 grouped the roster by home city, the answer — Pune 2, Delhi 2, Nashik 1 — was checkable by eye against the table above. When ch. 7 raced the registration counter, the honest 2,000 was checkable by hand. A reader who meets a new structure over numbers they already trust can watch the structure do only what it claims; a reader meeting new numbers and new structures together cannot. The synthesis chapter leans on that trust one last time — every number in the recitation ahead is a number you have already checked.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The world census, recited',
    text: 'Five members, three trails, one club year — 2026. The height census 4,386 metres (1,646 + 1,422 + 1,318); the fee census 10,400 rupees (2,400 + 1,800 + 2,000 + 1,800 + 2,400); the honest mean 2,080. Asha and Esha are the tier-G guides, Bala and Divya the tier-T trekkers, Chetan the tier-M maintenance lead. Hold those five rows in view — the next sections recite the machinery that read them.',
  },
]
