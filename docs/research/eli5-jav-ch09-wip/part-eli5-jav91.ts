import type { Block, Lesson } from '../../src/data/library/types'
export const blocks91a: Block[] = [
  {
    kind: 'heading',
    text: 'The book closes — the census and the arc',
  },
  {
    kind: 'para',
    text: 'Every good trek ends with one long look back at the map. This book ends the same way. It opened with a promise. It closes with a **census** — a counted list you can check. The promise came from chapter 1: source compiles once, and any conforming **JVM** — the engine that runs your program — runs the result. Moving between machines is the platform’s job, not the programmer’s. That is the contract. That was the promise. Now the count. Nine chapters. Thirty-eight lessons. Thirty-five shipped before this final trio. And the four-pole home is complete. **Core Java 12e** is the reference arc. **Thinking in Java 4e** is the WHY pole. **Effective Java 3e** is the idioms pole. And **Java Concurrency in Practice** is the craft pole. Can you guess what lesson 9.1 introduces? Nothing new. Really. No new keyword. No new library door. No new trap. The whole lesson is the arc itself, recited chapter by chapter, with the pinned **witnesses** — small, checkable numbers — each chapter earned.',
  },
  {
    kind: 'para',
    text: 'Why call it a platform rather than a language? Think of the trek club. The club is more than its members. It has members, trails and a rulebook — three things, one club. Java is like that. A **platform** — language, library and engine sold as one thing — is three gifts in one box. Gift one: a language that says what you mean. Gift two: a **library** — a big shelf of ready-made code — that has already said what everyone means. Gift three: an **execution environment** — the engine, the JVM again — that runs the result anywhere the contract holds. Java’s designers built all three. This book walked them in order. The execution contract came first. The language’s fundamental structures came second. The objects came third. Then came the machinery chapters — the ones that turn a known language into a working program. So platform is the honest name for what you now own. And this lesson is its inventory.',
  },
  {
    kind: 'para',
    text: 'Here is the **arc** — the road of chapters, in order. Said in one breath, it runs: the JVM contract, the fundamental structures, the objects, the type machinery, the robustness machinery, the library spine, the concurrency craft, the effective craft, the synthesis. Now breathe again. Read it as stations on one road, not as nine unrelated shelves. Each station feeds the next. The structures exist because objects need fields. The objects exist because the library needs element types. The library exists because shared state needs managing. And the craft exists because all of it can be done badly. Each station owns two or three pinned witnesses — small, checkable numbers — and the recitation ahead names every one.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'ch.1 — the JVM contract: source compiles once to **bytecode** — the engine’s own packed instructions — and any conforming JVM runs it. Portability is the platform’s promise, kept a layer below the language.',
      'ch.2 — the fundamental structures: the types, the decisions, the strings, the arrays. This is the chapter that priced the fee census 10,400 and the honest mean 2,080.',
      'ch.3 — the objects: one class Member — the blueprint — and five living instances. The constructor census finally held each roster row whole.',
      'ch.4 — the type machinery: inheritance, interfaces, generics and dispatch — the chapter of the Guide discount 2,400 × 0.8 = 1,920 and the abstract Trip census 6,000 / 7,000 / 13,000.',
      'ch.5 — the robustness machinery: exceptions and resources — the refund ladder 8 days → 500, 3 days → 250, the day of departure refused.',
      'ch.6 — the library spine: the collections and the streams — the sorted walk Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646, the guides filter 4,800, the grouping Pune 2 / Delhi 2 / Nashik 1.',
      'ch.7 — the concurrency craft: **threads** — little workers running side by side — locks and executors — the broken counter against the honest 2,000, the tiny walk 41 → 42 against the honest 43, the Futures merge 13,000.',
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
    text: 'Read the map from the bottom. That is the order the book climbed. The ink layer at the bottom is the JVM contract. Everything above it is portable only because that layer keeps its word. The blue layer at the top is this chapter. It adds no new floor. It only looks down the stack. Now look at the violet rail. It is drawn beside the tower, not inside it. That is on purpose. Catch or declare, the reverse close order, the equality laws, the happens-before rules, the creation recipe and red-green-refactor are not chapters. They are habits. Each habit guards more than one floor. The final section of this lesson recites that rail as one strip.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The four poles, and what each gave',
    text: 'Every claim in this book was checked against four ground poles. The census can name what each one gave. Core Java 12e is the reference arc — the platform’s own framing of language, library and execution environment. Thinking in Java 4e is the WHY pole — the reasons references, objects and cleanup behave as they do. Effective Java 3e is the idioms pole — the builder, the static factories, the immutability recipe, the equals and hashCode contract. Java Concurrency in Practice is the craft pole — the happens-before rules and the lost update, priced in two desks. The book you hold is our own. But its facts stand on those four.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'What a synthesis lesson is',
    text: 'A synthesis chapter adds no new material — it recites the arc and checks it. In five-year-old words: it is the end-of-trek photo — nothing new is bought, but every old thing is counted and shown. The check is real, not decoration. Every witness number in this lesson is pinned to the chapter that earned it. So a wrong recitation can be caught. If a number here failed to match its chapter, one of the two would be lying. The mismatch would be the finding. That is why the lesson reads like an **audit** — a careful re-counting of the books. An audit is what synthesis means when the stakes are honest.',
  },
  {
    kind: 'para',
    text: 'Recitation has a bad name. It gets confused with parroting. The difference is the check. A parrot repeats the sound. A recitation re-derives the meaning. When this lesson says the guides pay 1,920 each, it expects you to hear 2,400 × 0.8 underneath. When it says the tiny walk loses one of the honest 43, it expects you to see the **interleaving**. That is two workers taking turns, their steps mixing. Read every number below as a small proof that you were there.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Say the platform arc out loud, one witness per chapter',
    steps: [
      'Take the base first: ch.1 owns the JVM contract. Its witness is structural — one public class per file, one compiled class per source, runnable on any conforming JVM. No rupee figure attaches to the contract. The contract is what lets every later figure travel.',
      'So, ch.2 — the fundamental structures — carries the fee census: 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400 rupees across the five annual fees. The honest mean is 2,080 — the book’s first pinned arithmetic.',
      'Now, ch.3 — the objects — carries the blueprint: one class Member with six instance fields. Five living instances sit on the 2026 roster. The constructor census held each row whole.',
      'Take ch.4 — the type machinery — at its pinned price: the Guide discount takes each 2,400 fee to 2,400 × 0.8 = 1,920. So both guides pay 1,920 + 1,920 = 3,840. And the abstract Trip’s two doors pay 500 × 12 = 6,000 and 450 × 10 + 2,500 = 7,000 — together 13,000.',
      'So, ch.5 — the robustness machinery — owns the refund ladder: 8 days of notice returns 500. 3 days returns 250. The day of departure is refused outright — the honest no, written down.',
      'Now, ch.6 — the library spine — owns the sorted walk: Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646, with firstKey Rajgad and lastKey Kalsubai. Add the guides filter at 4,800, and the grouping Pune 2 / Delhi 2 / Nashik 1.',
      'Take ch.7 — the concurrency craft — at its honest numbers: two desks crediting 1,000 each total 2,000 when serialized. When raced, they print fewer — and the number varies run to run. The tiny walk’s honest 43 loses one, to print 42. And the Futures merge 6,000 + 7,000 = 13,000.',
      'So, ch.8 — the effective craft — owns the itinerary arithmetic: the builder’s 500 × 12 + 2,400 = 8,400. Its 14-seat with-pattern sibling is 9,400. And the Integer cache bounds are −128 to 127 — two boxed 100s compare true there, two boxed 200s compare false.',
      'Hence the arc closes: ch.9 — the synthesis — owns this page. Its witness is the book census itself, 9 chapters and 38 lessons, with every number above still standing.',
    ],
    answer: 'The nine stations with one witness each: the contract itself (ch.1), 10,400 / 2,080 (ch.2), the blueprint and its five instances (ch.3), 1,920 / 3,840 and 6,000 / 7,000 / 13,000 (ch.4), 500 / 250 / refused (ch.5), the sorted walk Rajgad → Harishchandragad → Kalsubai (ch.6), 2,000 and the honest 43 (ch.7), 8,400 / 9,400 / −128 to 127 (ch.8), and the census 9 chapters / 38 lessons (ch.9).',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Platform',
        def: 'A language, a library and an execution environment, sold as one thing. The honest name for everything this book taught, taken together.',
      },
      {
        term: 'The JVM contract',
        def: 'The base promise: your source compiles once to bytecode, and any conforming JVM runs that bytecode. Portability is the platform’s job, not the programmer’s.',
      },
      {
        term: 'Census',
        def: 'A counted, checkable inventory. This book’s word for a list whose total matters as much as its rows — like the fee census 10,400.',
      },
      {
        term: 'Witness',
        def: 'A pinned number that vouches for a chapter’s claim — 2,080 for the mean, 1,920 for the discount. Any retelling can be checked against it.',
      },
      {
        term: 'The arc',
        def: 'The nine stations in order: contract, structures, objects, type machinery, robustness, library, concurrency, craft, synthesis.',
      },
      {
        term: 'Synthesis',
        def: 'The chapter that adds no new material. Instead it recites the whole arc, checking every pinned number on the way through.',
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
    text: 'Count the lessons column with me. 4 + 6 + 4 + 4 + 4 + 4 + 5 + 4 + 3 = 38, with 35 shipped before this trio. The count matters. It is the book keeping its own books. A synthesis chapter that could not recite its own table of contents would be a poor synthesis. One that can, can also be checked. Do you doubt a number on this page? Good — walking is allowed. Walk back down the arc and find it. That is the point.',
  },
  {
    kind: 'heading',
    text: 'The world the book stood on',
  },
  {
    kind: 'para',
    text: 'Every census in this book ran on one standing world: the Sahyadri Trek Club, founded in Pune in 2016, in its club year 2026. The roster holds five members. Asha: 34, Pune, tier G, fee 2,400. Bala: 28, Nashik, tier T, fee 1,800. Chetan: 41, Pune, tier M, fee 2,000. Divya: 25, Delhi, tier T, fee 1,800. Esha: 31, Delhi, tier G, fee 2,400. The trail book holds three peaks: Kalsubai at 1,646 metres, Harishchandragad at 1,422, Rajgad at 1,318 — with fees of 500, 450 and 400 respectively. And here is the sweet part. Nothing about this world ever changed, while the machinery around it grew nine chapters tall. That was the point.',
  },
  {
    kind: 'para',
    text: 'Two censuses anchored the world from ch. 2 onward. First, the height census: 1,646 + 1,422 + 1,318 = 4,386 metres of trail under the club’s boots — the 4,386-metre roster. Second, the fee census: 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400 rupees across the five annual fees, for an honest mean of 2,080. Now watch those two numbers. 4,386 and 10,400 appeared in nearly every chapter. Why? Because nearly every chapter needed a list of real things — things to count, filter, sort, refund, discount or defend. When the recitation below needs an example, it reaches for one of these rows. Every time.',
  },
  {
    kind: 'equation',
    latex: '1646 + 1422 + 1318 = 4386',
    note: 'The height census — Kalsubai 1,646 + Harishchandragad 1,422 + Rajgad 1,318 = 4,386 metres of trail under the club’s boots. Ch. 2 priced it by hand. Ch. 6 walked it sorted. The number never changed.',
  },
  {
    kind: 'equation',
    latex: '2400 + 1800 + 2000 + 1800 + 2400 = 10400',
    note: 'The fee census, in five rows: the two guides at 2,400, the two trekkers at 1,800, the maintenance lead at 2,000. Ten thousand four hundred rupees across the five annual fees of the 2026 roster.',
  },
  {
    kind: 'derivation',
    title: 'The honest mean of the annual fees',
    statement: 'Rebuild the roster’s mean fee from the five pinned fees — the first arithmetic ch. 2 priced, and the number every later chapter reused.',
    steps: [
      {
        label: 'Sum the five fees',
        formula: '2400 + 1800 + 2000 + 1800 + 2400',
        explanation: 'The two guides at 2,400, the two trekkers at 1,800, the maintenance lead at 2,000. The roster’s whole fee column, in roster order.',
      },
      {
        label: 'Divide by the count',
        formula: '10400 \\div 5',
        explanation: 'Five members, five fees. The mean is the roster’s honest per-member fee — not the fee any one member actually pays.',
      },
    ],
    result: 'The honest mean is 2,080 rupees. Ch. 2 priced it by hand; the library spine later printed the same number through its average terminal, with no hand-written loop.',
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
    text: 'Why one world for the whole book? Because a standing world makes every new machine **falsifiable** — checkable, able to be caught in a lie. Think of a kitchen scale you already trust. New things weighed on it stay honest. When ch. 6 grouped the roster by home city, the answer — Pune 2, Delhi 2, Nashik 1 — was checkable by eye against the table above. When ch. 7 raced the registration counter, the honest 2,000 was checkable by hand. A reader who meets a new structure over numbers they already trust can watch the structure do only what it claims. A reader meeting new numbers and new structures together cannot. The synthesis chapter leans on that trust one last time. Every number in the recitation ahead is a number you have already checked.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The world census, recited',
    text: 'Five members. Three trails. One club year — 2026. The height census: 4,386 metres (1,646 + 1,422 + 1,318). The fee census: 10,400 rupees (2,400 + 1,800 + 2,000 + 1,800 + 2,400). The honest mean: 2,080. Asha and Esha are the tier-G guides. Bala and Divya are the tier-T trekkers. Chetan is the tier-M maintenance lead. Hold those five rows in view — the next sections recite the machinery that read them.',
  },
]

// ---------------------------------------------------------------------------
// seat 91 part part-jav91-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE WORLD STRIP: the trek-club numbers that carried */
/* the whole book — the five roster members with their tiers and      */
/* fees, the three trails, the 4,386-metre height census as one        */
/* segmented bar, and the fee census 10,400 / mean 2,080 as another.   */
/* ------------------------------------------------------------------ */

function jav91WorldSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 860 478" role="img" aria-label="The world strip: the Sahyadri Trek Club’s standing numbers. Five roster members — Asha, 34, Pune, tier G, fee 2,400; Bala, 28, Nashik, tier T, 1,800; Chetan, 41, Pune, tier M, 2,000; Divya, 25, Delhi, tier T, 1,800; Esha, 31, Delhi, tier G, 2,400. Three trails — Kalsubai, 1,646 metres, fee 500; Harishchandragad, 1,422, fee 450; Rajgad, 1,318, fee 400. The height census bar: 1,646 + 1,422 + 1,318 = 4,386 metres. The fee census bar: 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400, with the honest mean 2,080.">`)
  parts.push(`<text x="430" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the standing world — the Sahyadri Trek Club, club year 2026</text>`)
  parts.push(`<text x="26" y="50" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the roster — five members</text>`)
  parts.push(`<text x="834" y="50" text-anchor="end" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">G guide · T trekker · M maintenance</text>`)
  const roster = [
    { name: 'Asha', line: '34 · Pune', tier: 'G', fee: '2,400', col: '#059669' },
    { name: 'Bala', line: '28 · Nashik', tier: 'T', fee: '1,800', col: '#2563eb' },
    { name: 'Chetan', line: '41 · Pune', tier: 'M', fee: '2,000', col: '#7c3aed' },
    { name: 'Divya', line: '25 · Delhi', tier: 'T', fee: '1,800', col: '#2563eb' },
    { name: 'Esha', line: '31 · Delhi', tier: 'G', fee: '2,400', col: '#059669' },
  ]
  for (let i = 0; i < 5; i++) {
    const x = 26 + i * 162
    const cx = x + 76
    parts.push(`<rect x="${x}" y="58" width="152" height="92" rx="8" fill="#e2e8f0" stroke="${roster[i].col}" stroke-width="1.5"/>`)
    parts.push(`<text x="${cx}" y="80" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">${roster[i].name}</text>`)
    parts.push(`<text x="${cx}" y="102" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${roster[i].line}</text>`)
    parts.push(`<text x="${cx}" y="122" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">tier ${roster[i].tier}</text>`)
    parts.push(`<text x="${cx}" y="142" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">fee ${roster[i].fee}</text>`)
  }
  parts.push(`<text x="26" y="178" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the trails — three peaks</text>`)
  const trails = [
    { name: 'Kalsubai', line: '1,646 m · fee 500' },
    { name: 'Harishchandragad', line: '1,422 m · fee 450' },
    { name: 'Rajgad', line: '1,318 m · fee 400' },
  ]
  for (let i = 0; i < 3; i++) {
    const x = 26 + i * 274
    const cx = x + 130
    parts.push(`<rect x="${x}" y="188" width="260" height="72" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
    parts.push(`<text x="${cx}" y="212" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">${trails[i].name}</text>`)
    parts.push(`<text x="${cx}" y="234" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${trails[i].line}</text>`)
    parts.push(`<text x="${cx}" y="252" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">one of the 4,386</text>`)
  }
  parts.push(`<text x="26" y="292" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the height census — 1,646 + 1,422 + 1,318 = 4,386 metres of trail</text>`)
  const heights = [
    { w: 304, col: '#2563eb', label: 'Kalsubai 1,646' },
    { w: 262, col: '#059669', label: 'Harishchandragad 1,422' },
    { w: 242, col: '#7c3aed', label: 'Rajgad 1,318' },
  ]
  let hx = 26
  for (const seg of heights) {
    parts.push(`<rect x="${hx}" y="302" width="${seg.w}" height="40" fill="${seg.col}"/>`)
    parts.push(`<text x="${hx + seg.w / 2}" y="327" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">${seg.label}</text>`)
    hx += seg.w
  }
  parts.push(`<text x="26" y="378" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the fee census — 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400 · the mean 2,080</text>`)
  const fees = [
    { w: 186, col: '#059669', label: 'Asha 2,400' },
    { w: 140, col: '#2563eb', label: 'Bala 1,800' },
    { w: 155, col: '#7c3aed', label: 'Chetan 2,000' },
    { w: 140, col: '#2563eb', label: 'Divya 1,800' },
    { w: 187, col: '#059669', label: 'Esha 2,400' },
  ]
  let fx = 26
  for (const seg of fees) {
    parts.push(`<rect x="${fx}" y="388" width="${seg.w}" height="40" fill="${seg.col}"/>`)
    parts.push(`<text x="${fx + seg.w / 2}" y="413" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">${seg.label}</text>`)
    fx += seg.w
  }
  parts.push(`<text x="430" y="456" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">one world, every chapter — the censuses never changed; only the machinery reading them did</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks91b: Block[] = [
  {
    kind: 'figure',
    caption: 'The world strip. The five members with their tiers and fees, and the three trails with their heights and fees; then the height census as one segmented bar — 1,646 + 1,422 + 1,318 = 4,386 metres — and the fee census as another: 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400 rupees, mean 2,080. The tier colours mark the G guides in green, the T trekkers in blue and the M maintenance lead in violet.',
    svg: jav91WorldSvg(),
  },
  {
    kind: 'para',
    text: 'The strip is the world on one page. The rest of this lesson is the machinery on a few more. The middle third recites the four machinery readings in order: the type engine, the robustness engine, the library spine and the concurrency craft. Each comes with the witnesses it earned. One rule governs the walk: nothing is merely named. Every census is re-derived in a step or two. Why? Because the fastest way to prove you still own a number is to rebuild it.',
  },
  {
    kind: 'heading',
    text: 'The type machinery and the robustness machinery, recited',
  },
  {
    kind: 'para',
    text: 'Ch. 4 priced its machinery with the guides. The club rule: a guide’s annual fee is discounted to 80 per cent. So each guide pays 2,400 × 0.8 = 1,920. And the roster has exactly two guides, Asha and Esha. So the guides’ census is 1,920 + 1,920 = 3,840. Is that number decoration? No. It is **dispatch** — the engine choosing which version of a method to run — doing its own arithmetic. Watch closely. A Member variable holding a Guide object answers the plain 2,400. But the same pricing call through the Guide’s override answers 1,920. The compiler checks the **static type** — the name written on the box. The JVM follows the object — the thing inside the box. Inheritance, interfaces and generics were the chapter’s three doors. The discount walked through all of them. The Guide subtype inherited the fee field. It implemented the pricing contract. And it answered through the override.',
  },
  {
    kind: 'equation',
    latex: '2400 \\times 0.8 = 1920',
    note: 'The Guide discount — each of the two tier-G guides pays 1,920. Together they pay 1,920 + 1,920 = 3,840. This is the witness the type machinery earned, and the dispatch verdict the whole book drilled.',
  },
  {
    kind: 'para',
    text: 'The same chapter priced the abstract Trip and its two concrete doors. An **abstract class** is a promise of a shape — it says what every trip must have, not how each one pays. Door one: the day trip up Kalsubai. 500 per seat for 12 seats — that is 6,000. Door two: the expedition. 450 per seat for 10 seats — that is 4,500 — plus the 2,500 base-camp charge, for 7,000. Together the abstract type’s census is 6,000 + 7,000 = 13,000. And the total is the point. The abstract class promises a shape. The concrete shapes pay the promise in full, each with its own arithmetic. When a Guide sits in a Member variable, it answers through its own door. When a DayTrip sits in a Trip variable, it answers through its own door. That is the same lesson twice.',
  },
  {
    kind: 'table',
    caption: 'The abstract Trip census, recited — two concrete doors paying one abstract shape’s promise.',
    head: ['The door', 'Its arithmetic', 'The census'],
    rows: [
      ['DayTrip — the Kalsubai day door', '500 × 12 seats', '6,000'],
      ['Expedition — the base-camp door', '450 × 10 seats + 2,500', '7,000'],
      ['the abstract Trip together', '6,000 + 7,000', '13,000'],
    ],
  },
  {
    kind: 'derivation',
    title: 'The trips’ census, re-derived',
    statement: 'Rebuild the abstract Trip census from its two concrete doors — the arithmetic ch. 4 pinned, and this page checks.',
    steps: [
      {
        label: 'The day door',
        formula: '500 \\times 12',
        explanation: 'Kalsubai at 500 per seat, with 12 seats booked. The DayTrip — the cheaper door, with no overnight charge.',
      },
      {
        label: 'The expedition door',
        formula: '450 \\times 10 + 2500',
        explanation: 'Ten expedition seats at 450 — that is 4,500 — plus the 2,500 base-camp charge. The dearer door.',
      },
      {
        label: 'Join the doors',
        formula: '6000 + 7000',
        explanation: 'The abstract type’s promise is the sum of what its concrete shapes actually collected.',
      },
    ],
    result: 'The abstract Trip census is 6,000 + 7,000 = 13,000. Ch. 4 pinned it at the type machinery’s peak; ch. 7’s Futures later merged the same number from two threads.',
  },
  {
    kind: 'para',
    text: 'Ch. 5 earned its witnesses by refusing money. Listen to the refund ladder. Cancel with 8 days of notice, and the club returns the full 500. Cancel with 3 days, and it returns 250. Cancel on the day of departure, and the refund is refused outright — the bottom rung is a door that does not open. The ladder was the exception chapter’s spine. Why? Because an honest program must sometimes say no. And the typed way to say no is three doors wide. **Throw** — raise the alarm upward. **Catch** — take the alarm and answer it. Or **declare** — write on the method that this may fail. The refusal is not an afterthought. It is the rung that makes the ladder a policy instead of a discount schedule.',
  },
  {
    kind: 'table',
    caption: 'The refund ladder of ch. 5, recited — the robustness machinery priced as a policy.',
    head: ['Notice given', 'The verdict'],
    rows: [
      ['8 days or more', '500 returned — the full trail fee'],
      ['3 days', '250 returned — half the fee'],
      ['the day of departure', 'refused — the bottom rung does not open'],
    ],
  },
  {
    kind: 'para',
    text: 'Beside the ladder stood two smaller censuses. First, the ratings: the five pinned trail ratings {4, 5, 4, 5, 3} sum to 21, for a mean of 4.2. These are the numbers ch. 6 would later push through a pipeline. Second, the roster file: five lines, one member per line — the plain text that the IO door read and wrote. Small numbers, yes. But they carried chapters. The ratings fed the stream lessons. The five-line file fed every reading and writing lesson that followed. A census does not have to be large to be load-bearing.',
  },
  {
    kind: 'equation',
    latex: '4 + 5 + 4 + 5 + 3 = 21',
    note: 'The ratings census — five pinned trail ratings summing to 21, mean 4.2. Ch. 6 recited the same numbers through its mapToInt and average terminals. The arithmetic never changed hands.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why the ladder is the chapter',
    text: 'A refund policy is exception handling with money in it. The day-of-departure refusal is a thrown condition. The 500 and 250 rungs are caught paths. And the policy as a whole is the discipline the chapter pinned: catch or declare. Never silence. Never swallow. When the recitation says ch. 5 owns 500 / 250 / refused, it means this: the robustness machinery was priced by a program that had to say no in writing.',
  },
  {
    kind: 'heading',
    text: 'The library spine and the concurrency craft, recited',
  },
  {
    kind: 'para',
    text: 'Ch. 6 read the standing world three ways, and the three reads became its witnesses. Read one: the sorted walk. Key the three trails by height in the tree map, and visit in key order — Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646 — with firstKey Rajgad and lastKey Kalsubai. The order is the structure’s whole argument. Nobody sorted anything by hand. Yet the walk comes out sorted, from the first key to the last. Read two: the filter. It answered the guides question — keep the tier-G guides, and 2 of the 5 survive, Asha and Esha, with fees 2,400 + 2,400 = 4,800. Read three: the grouping. It answered the city question — collect by home city, and the roster falls into Pune 2, Delhi 2, Nashik 1. Three reads. One roster. No loop written by hand.',
  },
  {
    kind: 'table',
    caption: 'The grouping census of ch. 6 — the same five roster rows, collected by home city.',
    head: ['Home city', 'The members', 'The count'],
    rows: [
      ['Pune', 'Asha, Chetan', '2'],
      ['Delhi', 'Divya, Esha', '2'],
      ['Nashik', 'Bala', '1'],
    ],
  },
  {
    kind: 'algorithm',
    title: 'The whole-roster terminals, recited as ch. 6 ran them',
    lines: [
      { code: 'long count = roster.stream().count();', note: 'the count terminal — five members' },
      { code: 'int total = roster.stream()', note: 'the pipeline opens on the same five rows' },
      { code: '    .mapToInt(Member::getFee)', note: 'each Member maps to its fee — the primitive door' },
      { code: '    .sum();', note: 'the sum terminal — 2,400 + 1,800 + 2,000 + 1,800 + 2,400' },
      { code: 'double mean = total / (double) count;', note: '10,400 divided by 5 — the honest mean' },
    ],
    note: 'The terminals print 5, 10,400 and 2,080 — the whole-roster census ch. 2 priced by hand, recited here through the library spine. No loop. No index. No mutable accumulator.',
  },
  {
    kind: 'para',
    text: 'The terminals print the book’s oldest numbers. Count: 5. Sum: 10,400. Mean: 2,080. It is the same census ch. 2 priced by hand, arriving now through the library spine — with no loop, no index and no mutable accumulator. Notice what did not change: the world. Five members. Five fees. One sum. The machinery changed. The census did not. That is the library’s promise in miniature — it answers old questions more safely, not new questions differently.',
  },
  {
    kind: 'para',
    text: 'Ch. 7 earned its witnesses by breaking things on purpose. Meet the broken counter. Two registration desks each credit 1,000 updates to one shared tally. Run serially, and the program prints the honest 2,000. Run as written — two threads, one field, no lock — and it prints fewer, a number that varies from run to run. The tiny walk makes the loss visible at the smallest possible scale. The tally starts at 41. Two desks each record one ascent. The honest result is 43. Yet the race can print 42 twice, both desks certain their increment landed. One of the honest 43 is simply gone, lost in the interleaving. A **lost update** — a write that another write quietly writes over — is not a rare cosmic event. It is what always waits beside an unguarded read-modify-write.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The lost update, recited',
    text: 'Two desks. One tally. No lock. The honest 2,000 becomes fewer-and-varies. The tiny walk’s honest 43 becomes 42. The fix is not luck. It is the memory discipline the chapter pinned — the five happens-before rules. A synchronized door or an atomic class stands where the shared field lives. A recitation of ch. 7 that omits the lock has recited the bug — and not the craft.',
  },
  {
    kind: 'para',
    text: 'The tiny walk deserves its own step. It is the book’s smallest honest demonstration of a large dishonesty. Start at 41 — one tally board at the trailhead gate. Two desks each record one ascent. So the arithmetic everyone can do says 43. But the race interleaves. Both desks read 41. Both add one. Both write 42. The board settles at 42 — while both desks report success: 42 and 42. One of the honest 43 is lost forever. Nothing crashed. Nothing threw. Nothing logged a warning. The program lied quietly. And that is the most dangerous way a program can lie.',
  },
  {
    kind: 'para',
    text: 'The same chapter closed with the safe shape. The executor service holds two tasks. The DayTrip census task returns 6,000. The Expedition task returns 7,000. And the futures merge to 6,000 + 7,000 = 13,000. Do you hear the echo? The echo is the synthesis working. 13,000 is the type machinery’s number from ch. 4, arriving again through the concurrency machinery of ch. 7 — this time from two threads. When one total can be re-derived down two different chapters, and both walks agree, the book has kept its books.',
  },
  {
    kind: 'table',
    caption: 'The concurrency census of ch. 7 — each witness with its honest and its raced outcome.',
    head: ['The witness', 'The honest outcome', 'The raced outcome'],
    rows: [
      ['the registration counter', '2,000 — each desk credits 1,000', 'fewer — and it varies run to run'],
      ['the tiny walk', '43 — the tally 41 plus two ascents', '42 — one of the honest 43 lost'],
      ['the Futures merge', '13,000 — 6,000 + 7,000', '13,000 — the future hands over safely'],
    ],
  },
  {
    kind: 'para',
    text: 'Two machinery chapters recited, and the pattern should be visible by now. Each census is small — two or three numbers. But each number was load-bearing. It appeared in the chapter that earned it. It reappears here unchanged. The library read the same five rows the structures chapter counted. The concurrency craft merged the same 13,000 the type machinery promised. That is what a platform is: machinery that stacks without contradiction. One floor remains. The craft.',
  },
]

// ---------------------------------------------------------------------------
// seat 91 part part-jav91-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE WITNESSES LADDER: the book’s most-quoted       */
/* pinned numbers stacked by chapter, from the fee census 10,400 /     */
/* 2,080 at ch.2 to the itineraries 8,400 / 9,400 at ch.8 and the      */
/* book census 9 / 38 at the top.                                      */
/* ------------------------------------------------------------------ */

function jav91WitnessesSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 880 640" role="img" aria-label="The witnesses ladder: the book’s most-quoted pinned numbers, stacked by chapter. Chapter 2, the fee census 10,400 / 2,080. Chapter 3, one class and five objects. Chapter 4, the Guide discount 1,920 × 2 = 3,840. Chapter 4 again, the abstract Trip census 6,000 / 7,000 / 13,000. Chapter 5, the refund ladder 500 / 250 and the ratings 21 / 4.2. Chapter 6, the guides filter 4,800. Chapter 7, the honest counter 2,000 and the honest 43. Chapter 8, the itineraries 8,400 / 9,400. Chapter 9, the book census 9 chapters / 38 lessons.">`)
  parts.push(`<text x="440" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the witnesses ladder — the book’s most-quoted numbers, stacked by chapter</text>`)
  const rungs = [
    { tag: 'ch.2', line1: 'the fundamental structures', line2: 'the fee census · the honest mean', badge: '10,400 / 2,080' },
    { tag: 'ch.3', line1: 'the objects', line2: 'the blueprint Member · the constructor census', badge: '1 class · 5 objects' },
    { tag: 'ch.4', line1: 'the type machinery', line2: 'the Guide discount — both guides', badge: '1,920 × 2 = 3,840' },
    { tag: 'ch.4', line1: 'the abstract Trip census', line2: 'the DayTrip door + the Expedition door', badge: '6,000 / 7,000 / 13,000' },
    { tag: 'ch.5', line1: 'the robustness machinery', line2: 'the refund ladder · the ratings census', badge: '500 / 250 · 21 · 4.2' },
    { tag: 'ch.6', line1: 'the library spine', line2: 'the sorted walk · the guides filter', badge: '4,800' },
    { tag: 'ch.7', line1: 'the concurrency craft', line2: 'the broken counter · the tiny walk', badge: '2,000 · the honest 43' },
    { tag: 'ch.8', line1: 'the effective craft', line2: 'the builder itinerary + the with-pattern', badge: '8,400 / 9,400' },
    { tag: 'ch.9', line1: 'the synthesis', line2: 'the whole arc on one page', badge: '9 ch. · 38 lessons' },
  ]
  for (let i = 0; i < 9; i++) {
    const y = 56 + i * 60
    parts.push(`<rect x="30" y="${y}" width="820" height="52" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
    parts.push(`<rect x="44" y="${y + 14}" width="74" height="24" rx="5" fill="#1e293b"/>`)
    parts.push(`<text x="81" y="${y + 31}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">${rungs[i].tag}</text>`)
    parts.push(`<text x="132" y="${y + 22}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">${rungs[i].line1}</text>`)
    parts.push(`<text x="132" y="${y + 41}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${rungs[i].line2}</text>`)
    parts.push(`<rect x="672" y="${y + 10}" width="164" height="32" rx="6" fill="#2563eb"/>`)
    parts.push(`<text x="754" y="${y + 31}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">${rungs[i].badge}</text>`)
  }
  parts.push(`<text x="440" y="618" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">every rung was earned in its chapter first — the recitation adds no number, it only checks</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE TYPE MACHINERY RETOLD: the Guide discount     */
/* (2,400 × 0.8 = 1,920 per guide, 3,840 both) beside the abstract     */
/* Trip census (500 × 12 = 6,000 and 450 × 10 + 2,500 = 7,000,        */
/* joining to 13,000).                                                 */
/* ------------------------------------------------------------------ */

function jav91TypeMapSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 860 400" role="img" aria-label="The type machinery retold. Left: the Guide discount — 2,400 × 0.8 = 1,920 per guide, and 1,920 + 1,920 = 3,840 for both guides. Right: the abstract Trip census — the DayTrip door at 500 × 12 = 6,000 and the Expedition door at 450 × 10 + 2,500 = 7,000, joined as 6,000 + 7,000 = 13,000.">`)
  parts.push(`<text x="430" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the type machinery retold — the discount + the abstract Trip census</text>`)
  parts.push(`<rect x="26" y="44" width="354" height="240" rx="10" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="203" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the Guide discount</text>`)
  parts.push(`<text x="203" y="100" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#334155">2,400 × 0.8</text>`)
  parts.push(`<text x="203" y="126" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#d97706">= 1,920 per guide</text>`)
  parts.push(`<text x="203" y="156" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#334155">1,920 + 1,920 — Asha and Esha</text>`)
  parts.push(`<text x="203" y="182" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#d97706">= 3,840 both guides</text>`)
  parts.push(`<text x="203" y="212" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the two tier-G guides of the roster</text>`)
  parts.push(`<text x="203" y="244" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the dispatch witness — 1,920 through the override</text>`)
  parts.push(`<rect x="420" y="44" width="414" height="240" rx="10" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="627" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the abstract Trip census</text>`)
  parts.push(`<rect x="436" y="86" width="182" height="122" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="527" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">DayTrip</text>`)
  parts.push(`<text x="527" y="134" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the Kalsubai day door</text>`)
  parts.push(`<text x="527" y="156" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#334155">500 × 12</text>`)
  parts.push(`<text x="527" y="182" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">= 6,000</text>`)
  parts.push(`<rect x="636" y="86" width="182" height="122" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="727" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">Expedition</text>`)
  parts.push(`<text x="727" y="134" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the base-camp door</text>`)
  parts.push(`<text x="727" y="156" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#334155">450 × 10 + 2,500</text>`)
  parts.push(`<text x="727" y="182" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">= 7,000</text>`)
  parts.push(`<rect x="436" y="226" width="382" height="44" rx="8" fill="#2563eb"/>`)
  parts.push(`<text x="627" y="253" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">6,000 + 7,000 = 13,000</text>`)
  parts.push(`<rect x="26" y="320" width="808" height="48" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="430" y="349" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the two census totals — the guides’ discount 3,840 · the trips’ census 13,000</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE CONCURRENCY CRAFT RETOLD: the broken counter  */
/* (two desks at 1,000, the honest 2,000, the race fewer-and-varies), */
/* the tiny walk (41 → the honest 43, the race 42), and the Futures    */
/* merge (6,000 + 7,000 = 13,000).                                     */
/* ------------------------------------------------------------------ */

function jav91ConcurMapSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 860 430" role="img" aria-label="The concurrency craft retold. Top left, the broken counter: desk A with 1,000 and desk B with 1,000, the honest serial total 2,000, the raced total fewer and varying run to run. Top right, the tiny walk: a tally of 41, two ascents, the honest 43 against the raced 42 with one lost. Bottom, the Futures merge: the DayTrip task 6,000 plus the Expedition task 7,000 equals 13,000.">`)
  parts.push(`<defs><marker id="jav91cArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<text x="430" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the concurrency craft retold — the lost updates + the safe merge</text>`)
  parts.push(`<text x="26" y="60" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the broken counter</text>`)
  parts.push(`<rect x="26" y="72" width="180" height="40" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="116" y="97" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">desk A · 1,000</text>`)
  parts.push(`<rect x="218" y="72" width="180" height="40" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="308" y="97" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">desk B · 1,000</text>`)
  parts.push(`<line x1="116" y1="116" x2="160" y2="146" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav91cArrow)"/>`)
  parts.push(`<line x1="308" y1="116" x2="264" y2="146" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav91cArrow)"/>`)
  parts.push(`<rect x="26" y="150" width="372" height="44" rx="8" fill="#059669"/>`)
  parts.push(`<text x="212" y="177" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">the honest serial total — 2,000</text>`)
  parts.push(`<text x="26" y="216" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">the race — fewer than 2,000, and it varies run to run</text>`)
  parts.push(`<text x="436" y="60" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the tiny walk</text>`)
  parts.push(`<rect x="436" y="72" width="104" height="44" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="488" y="99" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">the tally 41</text>`)
  parts.push(`<line x1="540" y1="94" x2="576" y2="94" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav91cArrow)"/>`)
  parts.push(`<rect x="584" y="72" width="96" height="44" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="632" y="99" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">+1 · +1</text>`)
  parts.push(`<line x1="680" y1="84" x2="702" y2="80" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav91cArrow)"/>`)
  parts.push(`<line x1="680" y1="104" x2="702" y2="120" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav91cArrow)"/>`)
  parts.push(`<rect x="708" y="66" width="126" height="32" rx="6" fill="#059669"/>`)
  parts.push(`<text x="771" y="87" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">the honest 43</text>`)
  parts.push(`<rect x="708" y="104" width="126" height="32" rx="6" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="771" y="125" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">the race — 42</text>`)
  parts.push(`<text x="762" y="152" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">one of the honest 43 lost</text>`)
  parts.push(`<text x="26" y="248" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the Futures merge</text>`)
  parts.push(`<rect x="26" y="262" width="210" height="44" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="131" y="289" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">the DayTrip task — 6,000</text>`)
  parts.push(`<text x="252" y="289" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#1e293b">+</text>`)
  parts.push(`<rect x="272" y="262" width="240" height="44" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="392" y="289" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">the Expedition task — 7,000</text>`)
  parts.push(`<text x="528" y="289" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#1e293b">=</text>`)
  parts.push(`<rect x="548" y="262" width="286" height="44" rx="8" fill="#2563eb"/>`)
  parts.push(`<text x="691" y="289" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">the merged census — 13,000</text>`)
  parts.push(`<rect x="26" y="330" width="808" height="44" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="430" y="357" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">the concurrency census — 2,000 honest · 43 honest · 13,000 merged — every number recited from ch.7</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks91c: Block[] = [
  {
    kind: 'heading',
    text: 'The craft, the disciplines, and the page itself',
  },
  {
    kind: 'para',
    text: 'Ch. 8 recited begins at a construction site. First, the **telescoping constructor** — a constructor that grows a parameter at a time — was priced and rejected. Let Trip grow from 2 parameters to 4 to 6. Now a call carrying Kalsubai, 500, 12 and Asha leaves everyone guessing. Which number is the fee? Which is the seats? Nobody can tell. The **builder** — a helper that takes named calls, then builds one frozen result — answered with names. A fresh TripItinerary.Builder carries the trail Kalsubai, 12 seats and the guide Asha through named call sites. Then it builds an **immutable** result — a frozen object, safe to share. Its census: the trail fee 500 × 12 = 6,000 for the seats, plus the guide fee 2,400, for an itinerary of 8,400. Every term is named at the call site. Nothing positional is left to misread. And the result is frozen: no setters, final fields, a final class, defensive copies at the doors.',
  },
  {
    kind: 'para',
    text: 'The **with-pattern** — ask for a change, receive a fresh object — answered the change problem. Ask the built itinerary for 14 seats, and you do not edit it. You receive a fresh itinerary at 500 × 14 + 2,400 = 9,400, with the original 8,400 untouched. Immutable things are not updated. They are superseded. And the **Integer cache** — the platform’s small shelf of ready-made boxed numbers — closed the chapter’s trap census. The platform may cache boxed values from −128 to 127. So two boxed 100s compared with == can read true, while two boxed 200s read false. The comparison is unreliable by design. equals is the only honest door — the craft chapter’s last lesson in writing what you mean.',
  },
  {
    kind: 'equation',
    latex: '500 \\times 12 + 2400 = 8400',
    note: 'The builder itinerary — the trail fee 500 × 12 seats plus the guide fee 2,400, with every term named at the call site. The census the effective craft earned.',
  },
  {
    kind: 'equation',
    latex: '500 \\times 14 + 2400 = 9400',
    note: 'The with-pattern sibling — 14 seats build a fresh 9,400, and the original 8,400 is untouched. Immutability, priced: a new object per change, and the old one still true.',
  },
  {
    kind: 'figure',
    caption: 'The witnesses ladder. The book’s most-quoted numbers stacked by chapter — the fee census 10,400 / 2,080; the blueprint’s 1 class and 5 objects; the discount 1,920 × 2 = 3,840; the trips 6,000 / 7,000 / 13,000; the refunds 500 / 250 and the ratings 21 / 4.2; the guides filter 4,800; the counter 2,000 and the honest 43; the itineraries 8,400 / 9,400; and the book census 9 chapters / 38 lessons. Every rung was earned in its chapter first.',
    svg: jav91WitnessesSvg(),
  },
  {
    kind: 'para',
    text: 'The ladder is the book’s cheque stub. Walk down the rungs with me. 4,386 metres of trail. 10,400 rupees of fees, and the mean 2,080. The discount 1,920, doubling to 3,840. The trips 6,000, 7,000 and 13,000. The refunds 500 and 250, beside the ratings 21 and 4.2. The guides 4,800. The honest 2,000 and the honest 43. The itineraries 8,400 and 9,400. Each rung names the chapter that earned it, and no rung was invented for this page. A synthesis that needed new numbers would be a confession. This one needs none.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk the synthesis number strip, rung by rung',
    steps: [
      'Take the world first: the trails stand at 1,646, 1,422 and 1,318 metres — 4,386 in all. The fees stand at 2,400, 1,800, 2,000, 1,800 and 2,400. They sum to 10,400, with the honest mean 2,080.',
      'So, the type machinery: the Guide discount takes each 2,400 fee to 1,920 — 3,840 for both guides. And the abstract Trip’s doors pay 500 × 12 = 6,000 and 450 × 10 + 2,500 = 7,000 — together 13,000.',
      'Now, the robustness: the refund ladder returns 500 at 8 days of notice, and 250 at 3. The day of departure is refused. The ratings {4, 5, 4, 5, 3} sum to 21, with mean 4.2, read from a roster file of 5 lines.',
      'Check the library: the sorted walk runs Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646. The guides filter keeps 2 of 5, for 4,800. The grouping lands Pune 2, Delhi 2, Nashik 1.',
      'Take the concurrency: the counter’s honest total is 2,000 — the race prints fewer, and varies. The tiny walk’s honest 43 loses one, to print 42. And the Futures merge 6,000 + 7,000 = 13,000.',
      'Hence the craft: the builder’s itinerary 500 × 12 + 2,400 = 8,400, with its 14-seat sibling 9,400. The cache bounds are −128 to 127 — two boxed 100s compare true there, two boxed 200s compare false. The strip is complete. Every number on it has now been recited twice: once earned, once checked.',
    ],
    answer: 'The full strip: 4,386 · 10,400 / 2,080 · 1,920 / 3,840 · 6,000 / 7,000 / 13,000 · 500 / 250 · 21 / 4.2 · 4,800 · Pune 2 / Delhi 2 / Nashik 1 · 2,000 / 43 · 8,400 / 9,400 · −128 to 127.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Telescoping constructor',
        def: 'A constructor that grows a parameter at a time, until its call sites are unreadable. The 2 → 4 → 6 parameter walk that the builder replaces.',
      },
      {
        term: 'Builder',
        def: 'A creation pattern that takes named calls for every parameter, then builds one immutable result. The TripItinerary whose census is 8,400.',
      },
      {
        term: 'The with-pattern',
        def: 'A change idiom for immutable objects. Request a variation, receive a fresh object — 14 seats build 9,400 — and the original stays untouched.',
      },
      {
        term: 'The Integer cache',
        def: 'The platform’s small cache of boxed values, −128 to 127. Inside it, two boxed 100s can compare true with ==. Outside it, two boxed 200s compare false.',
      },
      {
        term: 'Immutable object',
        def: 'An object whose state cannot change after construction: no setters, final fields, a final class, defensive copies. Safe to share, and safe to read concurrently.',
      },
      {
        term: 'Discipline',
        def: 'A habit this book pinned beside the chapters: catch or declare, the reverse close order, the equality laws, the happens-before rules, the recipe, red-green-refactor.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'Beside the arc — not inside it — stand the six disciplines the book pinned as habits rather than chapters. Why one strip? Because each one guards more than one floor of the tower. Here is the strip, whole:',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'The exception discipline — catch or declare: a checked condition is either handled where it stands, or declared upward. Never silenced. Never swallowed.',
      'The resource discipline — the reverse close order: resources acquired first close last. And try-with-resources writes the close for you.',
      'The equality discipline — the 5 equals laws plus the hash law: reflexive, symmetric, transitive, consistent, and false against null. And equal objects must share hash codes — computed from the same fields on both sides.',
      'The memory discipline — the five happens-before rules: program order, the monitor lock, the volatile field, thread start and thread join. A read that must see a write needs one of the five.',
      'The creation discipline — the recipe: prefer a static factory when a name helps. Reach for the builder when parameters crowd. Keep the constructor honest when neither applies.',
      'The test discipline — red-green-refactor: watch the test fail for the right reason. Make it pass. Then clean up, with the suite still green.',
    ],
  },
  {
    kind: 'para',
    text: 'None of the six belongs to a single chapter. That is why the map draws them as a rail beside the tower. The exception discipline was pinned in the robustness chapter, but it pays daily in the library spine, where the honest door returns empty rather than null. The happens-before rules were pinned in the concurrency chapter. But they stand behind every immutable object the craft chapter built. An object safely published needs no lock to read. The equality laws pay the moment any roster member goes into a set or a map. The creation recipe pays the moment any constructor grows past three honest parameters. So remember: a discipline is a promise that survives the chapter that taught it. The arc is what you know. The disciplines are how you behave.',
  },
  {
    kind: 'para',
    text: 'So the page is full, and honesty demands an inventory — a count of what is yours. You own a language: the types and operators of ch. 2, the objects and references of ch. 3. You own the machinery that makes it large: inheritance, interfaces and generics from ch. 4; exceptions and resources from ch. 5. You own a library — the collections and streams of ch. 6 — that answers most everyday questions without a hand-written loop. You own the concurrency craft of ch. 7, or at least its honest beginnings: what races, what synchronizes, and what a future hands over. And you own the effective craft of ch. 8: how to create, how to freeze, how to compare, how to test. That is the platform on one page. And not one number on the page was invented to fill it.',
  },
  {
    kind: 'para',
    text: 'The page ends. The platform does not. Three doors stand open from here, and every one of them is made of things you already own. Door one: Backend Engineering’s Spring ecosystem, the **dependency-injection** world — a container builds the objects and hands them to you. It is the wiring of the craft chapter and the annotations of the robustness chapter, cashed into a framework. Door two: the JVM’s modern language family — Kotlin, Groovy and Scala. Different syntaxes, above the same bytecode — the ch. 1 contract paying out one more time. Door three is a return: the shelf resumes with the DBMS book at 2 of 10, its ch. 3 bank standing. The next lessons of this chapter come first — the exam census, then the review. And the OCA and OCP registers are the lens they use.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The doors, named',
    text: 'Backend Engineering owns the first door: the Spring ecosystem, where dependency injection and annotations become the framework’s daily grammar. The JVM’s language family owns the second: Kotlin, Groovy and Scala compile to the same bytecode the contract promised you. The shelf owns the third: the DBMS book waits at 2 of 10 with its ch. 3 bank standing, and the standing directive never stops. And here is the lovely part. None of these doors requires a new platform. That is precisely the point of having one.',
  },
  {
    kind: 'para',
    text: 'This lesson introduced nothing — and that was its design. Nine chapters recited. Every witness checked against the pins. The disciplines stacked beside the arc. And the world still standing: five members, three trails, 4,386 metres, 10,400 rupees. The next lesson prices the craft census at exam level — the predict-the-output shapes, the find-the-bug traps and the recognition families the whole book drilled. The review that follows closes the book’s books and hands you the registers. The platform is on one page now. The rest of the chapter teaches you to defend it.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The five annual fees of the 2026 roster are 2,400, 1,800, 2,000, 1,800 and 2,400 rupees. What is the honest mean fee?',
        options: ['2,080', '2,400', '10,400', '1,920', '4,386'],
        answer: 0,
        explain: 'Add them up: 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400. Then divide: 10,400 ÷ 5 = 2,080. That is the honest mean — the number ch. 2 priced. The 2,400 option is one guide’s fee, a single row rather than the roster’s statistic. The 10,400 option is the sum — it answers a different question, and forgets the division. The 1,920 option is a guide’s fee after the 80-per-cent discount — a ch. 4 number, not ch. 2’s mean. The 4,386 option is the trail-height census in metres, not a fee at all.',
      },
      {
        q: 'A guide’s 2,400-rupee annual fee is discounted to 80 per cent through the Guide subtype. What does each guide pay?',
        options: ['1,840', '1,920', '2,080', '3,840', '2,400'],
        answer: 1,
        explain: 'Do the tiny sum: 2,400 × 0.8 = 1,920 per guide. That is the dispatch witness of the type machinery. Both guides together pay 1,920 + 1,920 = 3,840. The 1,840 option is a slip — 0.8 × 2,300 would be 1,840, but the fee is 2,400. The 2,080 option is the roster’s mean fee from ch. 2 — imported from the wrong census. The 3,840 option is both guides added — the census sum, not one guide’s price. The 2,400 option is the undiscounted fee the discount starts from — the wrong door.',
      },
      {
        q: 'Two registration desks each credit 1,000 updates to one shared tally. What does the honest, serialized program print?',
        options: ['1,000', '2,000', 'Fewer than 2,000, and it varies run to run', '43', '42'],
        answer: 1,
        explain: 'Serialized, the two desks’ credits land one after the other: 1,000 + 1,000 = 2,000. That is the honest serial total. The 1,000 option counts one desk alone — half the work. The fewer-and-varies option describes the raced outcome, the lost update the unguarded version prints. But the question asks about the honest program — so it is the right description of the wrong program. The 43 option is the tiny walk’s honest total, a different witness from the same chapter. The 42 option is the tiny walk’s raced result, with one of the honest 43 lost.',
      },
      {
        q: 'A built itinerary carries Kalsubai at 500 per seat, 12 seats and the guide Asha at 2,400. What is the itinerary’s census?',
        options: ['7,000', '9,400', '8,400', '6,000', '13,000'],
        answer: 2,
        explain: 'The seats cost 500 × 12 = 6,000. Add the guide fee 2,400: 6,000 + 2,400 = 8,400. That is the builder itinerary the craft chapter pinned. The 7,000 option is the Expedition census from the type machinery — imported from the wrong chapter. The 9,400 option is the with-pattern sibling at 14 seats — 500 × 14 + 2,400 — a fresh itinerary, not this one. The 6,000 option stops at the trail fee, and forgets the guide. The 13,000 option is the two trips merged — the DayTrip 6,000 plus the Expedition 7,000 — the Futures number, not the builder’s.',
      },
      {
        q: 'Within which bounds may the platform cache boxed Integer values, so that two boxed 100s compared with == can read true?',
        options: ['0 to 100', '−127 to 128', '0 to 127', '−128 to 127', '−128 to 256'],
        answer: 3,
        explain: 'The cache spans −128 to 127. 100 boxes inside it — so two boxed 100s can be the same cached object, and compare true. Two boxed 200s sit outside, and compare false. The 0 to 100 option forgets the negative half and the values above 100. The −127 to 128 option is the off-by-one mirror of the true bounds, on both ends. The 0 to 127 option keeps the upper bound but drops the negatives — where the cache also lives. The −128 to 256 option invents an upper bound the platform never pinned.',
      },
    ],
  },
  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Recite the fee census of the 2026 roster and derive the honest mean. Every number must match the pins.',
            solution: [
              'Take the five fees in roster order: Asha 2,400, Bala 1,800, Chetan 2,000, Divya 1,800, Esha 2,400. Two guides, two trekkers, one maintenance lead.',
              'So, sum them step by step: 2,400 + 1,800 = 4,200; 4,200 + 2,000 = 6,200; 6,200 + 1,800 = 8,000; 8,000 + 2,400 = 10,400.',
              'Now, divide by the count of members: 10,400 ÷ 5 = 2,080. The honest per-member fee.',
              'Check the mean against the rows. No member actually pays 2,080 — the trekkers pay 1,800, the guides 2,400. That is exactly what a mean is: the roster’s statistic, not a person’s bill.',
              'Hence the world census stands recited: fees 10,400, mean 2,080. Ch. 2 priced them; every chapter since has reused them.',
            ],
            answer: 'The fees sum to 10,400 rupees; the honest mean is 2,080.',
          },
          {
            q: 'Recite the refund ladder. One member cancels a Kalsubai booking with 9 days of notice; another with 3 days; a third on the day of departure. What does each receive?',
            solution: [
              'Take the ladder as ch. 5 pinned it: 8 days of notice or more returns the full 500. 3 days returns 250. The day of departure is refused outright.',
              'So, the 9-day cancellation clears the top rung. 9 days is at least 8. The full 500 comes back.',
              'Now, the 3-day cancellation lands exactly on the middle rung: 250 returned — half the fee.',
              'Check the day-of-departure case. The bottom rung does not open — no refund. The honest program says so in writing, rather than returning a silent 0.',
              'Hence the ladder is 500 / 250 / refused — the robustness machinery priced as a policy, its refusal as explicit as its payouts.',
            ],
            answer: '9 days → 500; 3 days → 250; the day of departure → refused.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Re-derive the type machinery’s census: the Guide discount and the abstract Trip total. Draw the retelling map if it helps.',
            solution: [
              'Take the guides first: Asha and Esha, the two tier-G members. Each carries the 2,400 annual fee, before any machinery touches it.',
              'So, apply the discount: 2,400 × 0.8 = 1,920 per guide. Both guides together pay 1,920 + 1,920 = 3,840.',
              'Now, the abstract Trip’s day door: Kalsubai at 500 per seat, with 12 seats booked, is 500 × 12 = 6,000.',
              'Take the expedition door: 450 per seat for 10 seats — that is 4,500 — plus the 2,500 base-camp charge, for 7,000.',
              'Check the join: 6,000 + 7,000 = 13,000. The abstract type’s promise, paid in full by its two concrete doors.',
              'Hence the type machinery’s census reads 1,920 / 3,840 for the guides, and 6,000 / 7,000 / 13,000 for the trips. Every number the chapter pinned — none changed by the retelling.',
            ],
            answer: 'The guides pay 1,920 each, 3,840 together; the trips pay 6,000 and 7,000, totalling 13,000.',
            figures: [
              {
                caption: 'The type machinery retold. Left: the Guide discount — 2,400 × 0.8 = 1,920 per guide, 3,840 for both, with the dispatch witness named. Right: the abstract Trip census — the DayTrip door at 500 × 12 = 6,000 and the Expedition door at 450 × 10 + 2,500 = 7,000, joining to 13,000 in the blue bar. The bottom strip carries the two totals together.',
                svg: jav91TypeMapSvg(),
              },
            ],
          },
          {
            q: 'Recite the library spine’s three reads: the sorted walk, the guides filter and the city grouping.',
            solution: [
              'Take the three trails with their heights: Kalsubai 1,646, Harishchandragad 1,422, Rajgad 1,318.',
              'So, the sorted walk keys them by height: Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646, with firstKey Rajgad and lastKey Kalsubai. No hand-written sort anywhere.',
              'Now, the filter keeps only the tier-G guides: Asha and Esha survive — 2 of 5 — with fees 2,400 + 2,400 = 4,800.',
              'Check the grouping by home city: Pune holds Asha and Chetan, for 2. Delhi holds Divya and Esha, for 2. Nashik holds Bala alone, for 1.',
              'Hence the spine’s census: the walk Rajgad → Harishchandragad → Kalsubai; the guides 2 of 5 for 4,800; and the grouping Pune 2 / Delhi 2 / Nashik 1. Three reads, one roster, no loop.',
            ],
            answer: 'Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646; the guides filter 4,800; the grouping Pune 2 / Delhi 2 / Nashik 1.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Re-derive the concurrency census: the broken counter, the tiny walk and the Futures merge. Draw the retelling map if it helps.',
            solution: [
              'Take the counter: two desks, each crediting 1,000 updates to one shared tally, with no lock in sight.',
              'So, the honest serialized run totals 1,000 + 1,000 = 2,000. But the raced run loses updates and prints fewer — a number that varies from run to run.',
              'Now, the tiny walk at the smallest scale: the tally starts at 41. Two desks each record one ascent. The honest total is 43.',
              'Check the raced outcome: the walk can print 42, with both desks believing their ascent landed. One of the honest 43 is lost to the interleaving.',
              'Take the safe shape: the executor holds the DayTrip task returning 6,000, and the Expedition task returning 7,000. The futures merge to 6,000 + 7,000 = 13,000.',
              'Hence the concurrency census: 2,000 honest against fewer-that-varies; 43 honest against 42; and the merge 13,000. The same 13,000 the type machinery promised, arriving safely from two threads.',
            ],
            answer: 'The counter: honest 2,000, raced fewer-and-varies; the walk: honest 43, raced 42; the merge: 13,000.',
            figures: [
              {
                caption: 'The concurrency craft retold. Top left: the broken counter — two desks at 1,000 each, the honest serial total 2,000, the raced total fewer and varying run to run. Top right: the tiny walk — a tally of 41, two ascents, the honest 43 against the raced 42 with one lost. Bottom: the Futures merge — the DayTrip task 6,000 plus the Expedition task 7,000, equal to 13,000.',
                svg: jav91ConcurMapSvg(),
              },
            ],
          },
          {
            q: 'Recite the effective craft: the builder itinerary, its with-pattern sibling and the Integer cache bounds.',
            solution: [
              'Take the builder’s call site, every term named: the trail Kalsubai at 500 per seat; 12 seats; and the guide Asha at 2,400. Nothing positional left to misread.',
              'So, the itinerary’s census: 500 × 12 = 6,000 for the seats, plus 2,400 for the guide, is 8,400. An immutable result — no setters, final fields, a final class, defensive copies at the doors.',
              'Now, the with-pattern: ask for 14 seats, and a fresh itinerary is built at 500 × 14 + 2,400 = 9,400. The original 8,400 stays untouched.',
              'Check the cache: the platform may box from −128 to 127. So two boxed 100s can compare true with ==, while two boxed 200s compare false. equals is the only honest door.',
              'Hence the craft’s census: 8,400 / 9,400 / −128 to 127. Creation named, change safe, comparison honest.',
            ],
            answer: '8,400 for the built itinerary; 9,400 for the 14-seat sibling; the cache spans −128 to 127.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 92 part part-jav92-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE CENSUS BOARD: the lesson’s 22 rows in three     */
/* bands — 8 question shapes (blue), 8 find-the-bug traps (amber),    */
/* 6 recognition families (violet) — every row carrying its unit      */
/* chip, with the census law on the bottom strip.                     */
/* ------------------------------------------------------------------ */

function jav92CensusSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 780" role="img" aria-label="The craft census board: twenty-two rows in three bands. Band one, the eight question shapes: one, the constructor order, unit ch.3-4; two, the dispatch, ch.4; three, the erasure verdict, ch.4; four, the close order plus suppressed, ch.5; five, the pipeline laziness, ch.6; six, the lost update, ch.7; seven, the Integer cache, ch.8; eight, the boxed comparison, ch.8. Band two, the eight find-the-bug traps: nine, the empty catch, ch.5, EJ 77; ten, the forgotten close, ch.5; eleven, the for-each remove, ch.6; twelve, the mutable key, ch.6; thirteen, the this-escape, ch.7; fourteen, the blind Optional get, ch.8; fifteen, the null-returning find, ch.8; sixteen, the exposure bug, ch.8. Band three, the six recognition families: seventeen, override versus overload, ch.4; eighteen, checked versus unchecked, ch.5; nineteen, the O-table, ch.6; twenty, PECS, ch.4; twenty-one, the five happens-before rules, ch.7; twenty-two, the three concurrent collections, ch.7. The bottom strip states the census law: 8 plus 8 plus 6 equals 22 rows, every row carrying its unit and its pinned witness.">`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the craft census board — 8 shapes + 8 traps + 6 recognition families = 22 rows</text>`)

  const bands = [
    {
      title: 'THE EIGHT QUESTION SHAPES — predict the output, cold',
      color: '#2563eb',
      rows: [
        ['the constructor order', 'ch.3-4'],
        ['the dispatch', 'ch.4'],
        ['the erasure verdict', 'ch.4'],
        ['the close order + suppressed', 'ch.5'],
        ['the pipeline laziness', 'ch.6'],
        ['the lost update', 'ch.7'],
        ['the Integer cache', 'ch.8'],
        ['the boxed comparison', 'ch.8'],
      ],
    },
    {
      title: 'THE EIGHT FIND-THE-BUG TRAPS — name the trap, write the one-line fix',
      color: '#d97706',
      rows: [
        ['the empty catch', 'ch.5 · EJ 77'],
        ['the forgotten close', 'ch.5'],
        ['the for-each remove', 'ch.6'],
        ['the mutable key', 'ch.6'],
        ['the this-escape', 'ch.7'],
        ['the blind Optional get', 'ch.8'],
        ['the null-returning find', 'ch.8'],
        ['the exposure bug', 'ch.8'],
      ],
    },
    {
      title: 'THE SIX RECOGNITION FAMILIES — name the law, not the line',
      color: '#7c3aed',
      rows: [
        ['override vs overload', 'ch.4'],
        ['checked vs unchecked', 'ch.5'],
        ['the O-table', 'ch.6'],
        ['PECS', 'ch.4'],
        ['the five happens-before rules', 'ch.7'],
        ['the three concurrent collections', 'ch.7'],
      ],
    },
  ]

  let y = 40
  let rowNo = 0
  for (const band of bands) {
    const h = 32 + band.rows.length * 24 + 8
    parts.push(`<rect x="20" y="${y}" width="760" height="${h}" rx="10" fill="#e2e8f0" stroke="${band.color}" stroke-width="1.5"/>`)
    parts.push(`<text x="36" y="${y + 22}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="${band.color}">${band.title}</text>`)
    let ry = y + 46
    for (const row of band.rows) {
      rowNo++
      parts.push(`<rect x="36" y="${ry - 13}" width="26" height="18" rx="4" fill="${band.color}"/>`)
      parts.push(`<text x="49" y="${ry}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">${rowNo}</text>`)
      parts.push(`<text x="74" y="${ry}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${row[0]}</text>`)
      parts.push(`<rect x="658" y="${ry - 13}" width="106" height="18" rx="4" fill="none" stroke="#94a3b8" stroke-width="1.0"/>`)
      parts.push(`<text x="711" y="${ry}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${row[1]}</text>`)
      ry += 24
    }
    y += h + 14
  }

  parts.push(`<rect x="20" y="${y - 8}" width="760" height="48" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="${y + 12}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">8 + 8 + 6 = 22 rows — every row carries its unit and its pinned witness</text>`)
  parts.push(`<text x="400" y="${y + 32}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">predict the output · find the bug · recognize the law</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* __ELI5_JAV_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 9.1 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson91: Lesson = {
  id: 'jav-platform-one-page',
  number: '9.1',
  title: 'The Platform on One Page',
  concepts: [
    'the book census: 9 chapters, 38 lessons (35 shipped + these three), the four-pole home complete; THE PLATFORM ARC RECITED: the JVM contract (ch.1) → the fundamental structures (ch.2) → the objects (ch.3) → the type machinery (ch.4) → the robustness machinery (ch.5) → the library spine (ch.6) → the concurrency craft (ch.7) → the effective craft (ch.8) → the synthesis (ch.9)',
    'the world census recited: 5 members, 3 trails (Kalsubai 1,646 m / Harishchandragad 1,422 m / Rajgad 1,318 m), the 4,386-meter roster; the fees 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400, the honest mean 2,080 — the numbers that carried every chapter',
    'the type machinery and the robustness recited: the Guide discount 2,400 × 0.8 = 1,920 both guides (sum 3,840); the abstract Trip census DayTrip 500 × 12 = 6,000, Expedition 450 × 10 + 2,500 = 7,000, together 13,000; the refund walk 8 days → 500, 3 days → 250, day-of-departure refused; the ratings {4, 5, 4, 5, 3} sum 21 mean 4.2; the roster file 5 lines',
    'the library spine and the concurrency recited: the sorted walk Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646 (firstKey Rajgad, lastKey Kalsubai); the guides filter 2 of 5 with fees 4,800; the grouping Pune 2 / Delhi 2 / Nashik 1; the broken counter (each desk 1,000, the honest 2,000, the broken fewer-that-varies); the tiny walk 41 → 42/42 with one lost of the honest 43; the Futures merging 6,000 + 7,000 = 13,000',
    'the craft and the disciplines beside: the builder itinerary 500 × 12 + 2,400 = 8,400 with the with-pattern sibling 9,400; the Integer cache −128 to 127 (100 true, 200 false); the six disciplines on one strip — catch or declare; the reverse close order; the 5 equals laws + the hash law; the five happens-before rules; the recipe; red-green-refactor. The platform on one page, honestly: what the reader now owns',
  ],
  objectives: [
    'recite the platform arc chapter by chapter, naming one witness for each',
    'recite the world census cold — the roster, the trails, the fees',
    'walk the synthesis number strip and say which chapter owns each number',
    'recite the six disciplines and name the chapter that taught each one',
    'say what you now own, and what the three doors from here are',
  ],
  prerequisites: [],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-ej3e',
    'cs-jav-jcip',
    'cs-jav-tij4e',
  ],
  blocks: [...blocks91a, ...blocks91b, ...blocks91c],
}

