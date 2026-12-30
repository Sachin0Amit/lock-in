
import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Java Programming - chapter 9 "The Synthesis and the Doorstep" (
 * whole-chapter 3-of-3: CS RUN 54, 2026-12-11 — THE BOOK CLOSE). The
 * pins engine ALL GREEN 32/32 before any prose: the full eight-chapter
 * arc recited with every pinned witness. The platform on one page (the
 * arc ch.1-9; the world census 4,386 / 10,400 / 2,080; the type
 * machinery 1,920 / 3,840 / 6,000 / 7,000 / 13,000; the robustness
 * 500 / 250 / refused / 21 / 4.2; the library spine the sorted walk /
 * 4,800 / Pune 2 Delhi 2 Nashik 1; the concurrency the counter 2,000
 * / the tiny walk the honest 43 / the Futures 13,000; the craft 8,400
 * / 9,400 / the Integer cache -128 to 127; the six disciplines beside
 * the arc). The craft census (the eight predict-the-output shapes,
 * the eight find-the-bug traps, the six recognition families - 22
 * rows; the registers OCA chs 1-6 / OCP chs 4-8 / AP CS A chs 1-4).
 * The review and the book close (the census 4+6+4+4+4+4+5+4+3 = 38
 * lessons; the four poles recited; the synthesis strip summing the
 * twelve witnesses to 52,400; the doorsteps Spring / Kotlin / Groovy
 * / Scala; the DBMS resumption 2 of 10 with the ch.3 bank standing).
 * The palette is the DLD slate scheme - the library-wide standard
 * since 2284c81f.)
 *
 * PROVENANCE: ground = all four poles - cs-jav-cj12e (Horstmann,
 * Core Java 12e vol 1), cs-jav-ej3e (Bloch, Effective Java 3e),
 * cs-jav-jcip (Goetz et al.), cs-jav-tij4e (Eckel, Thinking in Java
 * 4e) - the jav-src extracts. STUDY-NEVER-REPRODUCE absolute: every
 * roster, program, output, figure, quiz item and exercise below is
 * OUR OWN, engine-pinned in scripts/pins_jav9.py and closed
 * per-lesson by the Z census (verify-cs-jav-ch09.ts).
 */
// ---------------------------------------------------------------------------
// seat 91 part part-jav91-a.ts
// ---------------------------------------------------------------------------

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

export const blocks92a: Block[] = [
  {
    kind: 'heading',
    text: 'The craft census: the book priced the way the registers ask it',
  },
  {
    kind: 'para',
    text: 'Close your eyes and picture the club desk. Lesson 9.1 set the whole platform on one page there. Nine chapters were recited. Every pinned witness was carried forward. The story ran from the JVM contract all the way to the craft itself. Now this lesson turns the same book to its second page. This is the page the examinations read. Who are the examiners? They are the **registers** — the official exams that price Java craft. The Java SE Programmer I exam is one of them. Its short name is the OCA. The Java SE Programmer II exam is the OCP. The AP Computer Science A course is the third. Here is the funny part. Not one of them asks for essays. They speak three dialects. Predict what this program prints. Find the bug in this fragment. Recognize which law this line obeys. The craft census is the whole book drilled in those three dialects. And **census** is the right word — a careful count: every row counted, named, and pinned to its home unit. Take a breath. You already know every fact on this page.',
  },
  {
    kind: 'para',
    text: 'The census has one admission rule. The rule is the lesson’s spine. A row without its **unit** and its pinned **witness** is not admitted. What is a unit? It is the chapter that shipped the row — the lesson of this book where the material was built, walked and priced. And what is a witness? It is the number or verdict the club’s own programs already answered there. Never a new fact. Always a re-billed one. Lesson 9.1 recited the platform the way a teacher tells the story. This lesson re-bills the same material the way a register buys it, question by question. And the arithmetic is fixed at the outset. Eight question shapes from the predict-the-output world. Eight find-the-bug traps. Six recognition families. That is the whole board, and you will walk all of it.',
  },
  {
    kind: 'para',
    text: 'Why price the book this way at all, one lesson from the end? Because the registers mix their material cold. Picture a shuffled deck of cards. A constructor-order question sits beside a streams question. A concurrency fragment sits beside a generics fragment. Nothing on the page announces which chapter a card came from. You supply that context yourself — or you fail for the lack of it. Each of the eight unit reviews of this book ended with an exam-lens callout. That callout named the standing questions of its own chapter. This lesson gathers all eight lenses onto one board. So the context is rehearsed exactly where the marks are won: on a mixed, unlabelled page, under time, from memory. You have done this before. The census only makes it official.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Why a census and not another review',
    text: 'Each unit review recited its own chapter. It drilled its own pins. That was revision with the labels still on. The registers ask all of it at once, mixed and unlabelled. And the three of them weight it differently. The Programmer I register — the OCA — bills chs 1-6. The Programmer II — the OCP — bills chs 4-8. The AP units ride chs 1-4. One board, three price lists. The census method is therefore the honest final drill. In five-year-old words: go through all 22 rows of this board cold, with no unit chips in view. Predict the output. Name the trap. Cite the law. If you can do that, you can sit any of the three registers. The week plans of the eight reviews built toward exactly this board. One seat per day. The map redrawn. The doorstep marked on the final day.',
  },
  {
    kind: 'table',
    caption: 'The eight question shapes — the predict-the-output census. Every row carries its unit, and the pinned witness the club’s programs already answered.',
    head: ['The question shape', 'Home unit', 'The pinned witness'],
    rows: [
      ['the constructor order', 'ch.3-4', 'the static counter reaching 5 — the super rungs first'],
      ['the dispatch', 'ch.4', 'a Member variable holding a Guide answers 1,920 through the override'],
      ['the erasure verdict', 'ch.4', 'both lists are java.util.ArrayList at run time'],
      ['the close order + the suppressed rider', 'ch.5', 'two resources closed in reverse; the rider carried at getSuppressed()[0]'],
      ['the pipeline laziness', 'ch.6', 'a filter without a terminal does nothing'],
      ['the lost update', 'ch.7', 'the tiny walk 41 → 42/42 — the honest 43 never arrives'],
      ['the Integer cache', 'ch.8', '−128 to 127: two boxed 100s compare true, two boxed 200s false'],
      ['the boxed comparison', 'ch.8', '== on two boxed values compares references, never the numbers inside'],
    ],
  },
  {
    kind: 'para',
    text: 'Read the witness column again. Notice what it is: every number is a shipped number. Nothing here is new. The 5 is the static counter the roster lifted in ch. 3 — one increment per construction, in the one room every door shares. The 1,920 is the guide discount the ch. 4 dispatch priced — $2,400 \\times 0.8 = 1,920$ — answering through a Member variable. The 41 → 42/42 walk is the lost update ch. 7 timed on its two desks. The cache bounds −128 to 127 came from ch. 8’s creation craft. So the census adds no facts to the book. It prices the facts the book already owns, in the shape the registers buy them.',
  },
  {
    kind: 'figure',
    caption: 'The census board — the lesson’s 22 rows in three bands. Band one is blue: the eight question shapes, units ch.3-4 through ch.8. Band two is amber: the eight find-the-bug traps, from the empty catch of ch.5 to the exposure bug of ch.8. Band three is violet: the six recognition families. Every row carries its unit chip. And the bottom strip states the census law — 8 + 8 + 6 = 22 rows, every row carrying its unit and its pinned witness.',
    svg: jav92CensusSvg(),
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Question shape',
        def: 'A predict-the-output pattern that keeps coming back, drawn from one unit — the constructor order, the dispatch, the erasure verdict and the rest. The shape names the pattern. The walk supplies the verdict.',
      },
      {
        term: 'Pinned witness',
        def: 'The number or verdict a club program already answered in the unit that shipped the row — 5 for the static counter, 1,920 for the dispatch, 22 for the census itself. The census re-bills the witness. It never invents a new one.',
      },
      {
        term: 'The census table',
        def: 'The 22-row board this lesson assembles: 8 question shapes + 8 find-the-bug traps + 6 recognition families. Every row carries its unit and its pinned witness.',
      },
      {
        term: 'Predict-the-output battery',
        def: 'The first bench of the census. Short programs, no prose. The answer is a number, an order or a verdict. You read the card cold and walk it on paper before anything is run.',
      },
      {
        term: 'Find-the-bug battery',
        def: 'The second bench. Fragments that compile but fail — eight traps, from the empty catch to the this-escape. Each card is answered by naming the trap and writing the one-line fix.',
      },
      {
        term: 'Recognition battery',
        def: 'The third bench. Six families of law questions — override versus overload, checked versus unchecked, the O-table, PECS, the five happens-before rules, and the three concurrent collections.',
      },
      {
        term: 'The registers (OCA / OCP)',
        def: 'The Java SE Programmer I exam (the OCA), which bills chs 1-6 of this book, and the Java SE Programmer II exam (the OCP), which bills chs 4-8. These are the professional registers the census serves.',
      },
      {
        term: 'AP CS A',
        def: 'The Advanced Placement Computer Science A course. Its units ride chs 1-4 of this book. It is the classroom register the same census also serves.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'The predict-the-output battery: reading the rungs cold',
  },
  {
    kind: 'para',
    text: 'The first bench holds the eight question shapes. The battery drills the four classic cards. They are the constructor order, the dispatch, the erasure verdict, and the close order with its suppressed rider. A predict-the-output card is a short program with no explanation and one question — what does this print? The discipline is an old friend by now. Never run first. Read the rungs on paper. Decide the order. Write the verdict. Only then — if at all — run the program to confirm. The answer itself is always short: a number, an order, a single word. The marks live in the walk. And the walk is where the battery trains. You will get very good at it.',
  },
  {
    kind: 'para',
    text: 'The constructor-order card is the oldest shape in the book. It is also the one shape shipped from two chapters at once. That is why its census chip reads ch.3-4. Chapter 3 built the constructor census. It gave us the static rung that runs once at class load. It gave us the instance rungs that run for every construction. And it gave us the one room where every field is assigned. Chapter 4 added the inheritance ladder. The **super rung** — the climb into the parent’s body — goes up before the child body runs. And when you write no super call at all? The compiler inserts the free super() anyway. The parent is still climbed first. Put the two chapters together and the card writes itself: a shared static counter, a parent body that increments it, a child body that prints a second line.',
  },
  {
    kind: 'algorithm',
    title: 'The constructor-order card — two classes, one shared counter, five constructions',
    lines: [
      { code: 'public class Member {', note: 'the parent class — Member.java, the ch.3 blueprint' },
      { code: '  static int count = 0;', note: 'ONE class-level copy — the static rung sets it at class load' },
      { code: '  Member(String name, int fee) {', note: 'the card’s reduced door — name and fee only' },
      { code: '    count++;', note: 'the one room: every construction pays exactly one increment' },
      { code: '    System.out.println("member " + name + " born");', note: 'the parent line' },
      { code: '  }', note: '' },
      { code: '}', note: '' },
      { code: '', note: '' },
      { code: 'public class Guide extends Member {', note: 'the child class — Guide.java, the ch.4 ladder' },
      { code: '  Guide(String name, int fee) {', note: 'the child door' },
      { code: '    super(name, fee);', note: 'the super rung FIRST — the parent body runs before this body' },
      { code: '    System.out.println("guide " + name + " certified");', note: 'the child line — prints after the parent line' },
      { code: '  }', note: '' },
      { code: '}', note: '' },
    ],
    note: 'The desk then constructs the roster in roster order — Asha and Esha through the Guide door, Bala, Chetan and Divya through the Member door — and prints the counter last. Why the tiny doors? The card reduces each member to name and fee, so the rungs, not the paperwork, stay in view. The full six-fact doors walk exactly the same ladder.',
  },
  {
    kind: 'algorithm',
    title: 'The desk — five constructions in roster order, the counter printed last',
    lines: [
      { code: 'public class Desk {', note: 'the driver — Desk.java, the card’s question lives here' },
      { code: '  public static void main(String[] args) {', note: 'the register’s fragment: five constructions' },
      { code: '    new Guide("Asha", 2400);', note: 'the super rung first — member line, then guide line' },
      { code: '    new Member("Bala", 1800);', note: 'the plain door — one member line' },
      { code: '    new Member("Chetan", 2000);', note: 'the maintenance lead — one member line' },
      { code: '    new Member("Divya", 1800);', note: 'the plain door again' },
      { code: '    new Guide("Esha", 2400);', note: 'the last construction — the counter reaches 5 here' },
      { code: '    System.out.println("count " + Member.count);', note: 'the card’s question: the console order and the counter' },
      { code: '  }', note: '' },
      { code: '}', note: '' },
    ],
    note: 'Predict before running. The two Guide constructions print two lines each — parent first, child second. The three plain constructions print one line each. And the shared counter takes one increment per construction. Eight console lines in all: seven births and certifications, plus the counter line.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Walk the constructor-order card cold',
    steps: [
      'Take the card exactly as the register hands it over. Two classes. One shared static counter. Five constructions in roster order — Asha and Esha through the Guide door, Bala, Chetan and Divya through the Member door. No prose is offered, so none is needed. The ladder alone decides the answer.',
      'So, walk the first construction. new Guide("Asha", 2400) climbs the ch.4 ladder. The super rung runs the Member body first. It lifts the counter 0 → 1 and prints member Asha born. Only then does the Guide body run, printing guide Asha certified. Two lines, parent before child. Why? Because the free super(name, fee) call stands first — even when you had written none.',
      'Now, the three plain constructions. Bala, Chetan and Divya each walk only the Member door. Each prints a single member line. Each lifts the counter once — 1 → 2, 2 → 3, 3 → 4. No guide line appears. The Guide body is simply not on the Member door’s road.',
      'Check the last construction. new Guide("Esha", 2400) walks the ladder again. The super rung goes first. The counter lifts 4 → 5. Then come member Esha born and guide Esha certified. Count it up: one increment per construction, five constructions, five increments, all in the one room.',
      'Hence the console in order: member Asha born, guide Asha certified, member Bala born, member Chetan born, member Divya born, member Esha born, guide Esha certified. The final line reads count 5 — the pinned witness, answering through the roster’s own names.',
    ],
    answer: 'Seven construction lines. The two Guide constructions print the member line first (the super rung), then the guide line. The three plain constructions print one member line each. The final line prints count 5 — five constructions, one increment each, in the one room.',
  },
  {
    kind: 'table',
    caption: 'The console verdict, line by line — the rung that printed each line. Read it cold, before any run.',
    head: ['The printed line', 'The rung that printed it'],
    rows: [
      ['member Asha born', 'the super rung — the Member body of Asha’s Guide construction'],
      ['guide Asha certified', 'the child rung — the Guide body, after the parent body'],
      ['member Bala born', 'the plain door — Bala’s single Member construction'],
      ['member Chetan born', 'the plain door — Chetan’s construction'],
      ['member Divya born', 'the plain door — Divya’s construction'],
      ['member Esha born', 'the super rung — the Member body of Esha’s Guide construction'],
      ['guide Esha certified', 'the child rung — the Guide body, closing the card'],
      ['count 5', 'the desk’s last line — one increment per construction, five constructions'],
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The two ways this card is missed',
    text: 'First, the rung reversal. That means writing the child line before the parent line. It cannot happen. The child body cannot run before the parent body it extends. The super rung is inserted first, written or not, and every predict-the-output answer must honor it. Second, the counter arithmetic. Some solvers double-count the Guide constructions. They pay the parent room twice. Others excuse them, letting them dodge the increment. Neither happens. A Guide construction is one construction. Its super call walks into the one room, and the increment is paid exactly once. One more small thing. The static rung is a once-per-class-load event, not a per-construction one. The counter is set to 0 when the class loads. Only the body’s increments move it — 5 for the five-name roster of this card. Read the card twice. Walk it once. The order never lies.',
  },
  {
    kind: 'para',
    text: 'Notice what the battery is training. It is not memory. The card never says the words constructor order. It simply prints. And the candidate who owns the ladder reads the parent line before the child line without being told. That is the census method in miniature. The shape is recognized from the fragment alone. The unit chip is supplied from memory. The witness is computed from the rungs. The battery’s other three cards — the dispatch, the erasure verdict, the close order — train the same recognition on the ch.4 and ch.5 material. They wait on the next bench. Ready? Let us climb.',
  },
]

// ---------------------------------------------------------------------------
// seat 92 part part-jav92-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE BATTERY BENCH: the census as three benches —   */
/* bench 1 the four predict-the-output walks, bench 2 the eight       */
/* find-the-bug traps, bench 3 the six recognition families — every   */
/* card naming its unit and its pinned witness.                       */
/* ------------------------------------------------------------------ */

function jav92BatterySvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 556" role="img" aria-label="The battery bench: three benches of question cards. Bench one, predict the output, four cards: the constructor order, static counter 5; the dispatch, 1,920 through the override; the erasure verdict, java.util.ArrayList for both lists; the close order, reverse close plus the suppressed rider. Bench two, find the bug, eight cards in two rows of four: the empty catch, ch.5, EJ 77; the forgotten close, ch.5; the for-each remove, ch.6; the mutable key, ch.6; the this-escape, ch.7; the blind Optional get, ch.8; the null-returning find, ch.8; the exposure bug, ch.8. Bench three, recognition, six cards in two rows of three: override vs overload, the signature decides; checked vs unchecked, catch or declare; the O-table, get O(1), contains O(1), TreeMap O(log n); PECS, producer extends, consumer super; happens-before, the five rules; concurrent collections, the three families. The footer strip: every card was shipped in a unit — the census only re-bills it.">`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the three benches — every card drawn from a shipped unit</text>`)

  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'

  // Bench 1 — the predict-the-output bench
  parts.push(`<rect x="20" y="40" width="760" height="118" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="36" y="62" ${F} font-size="13" font-weight="600" fill="#2563eb">BENCH 1 · PREDICT THE OUTPUT — four walks, answered cold</text>`)
  const bench1 = [
    ['the constructor order', 'static counter · 5'],
    ['the dispatch', '1,920 through the override'],
    ['the erasure verdict', 'java.util.ArrayList · both'],
    ['the close order', 'reverse close · suppressed rider'],
  ]
  for (let i = 0; i < bench1.length; i++) {
    const x = 36 + i * 185.33
    parts.push(`<rect x="${x}" y="74" width="172" height="66" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.0"/>`)
    parts.push(`<text x="${x + 86}" y="99" text-anchor="middle" ${F} font-size="12" font-weight="600" fill="#1e293b">${bench1[i][0]}</text>`)
    parts.push(`<text x="${x + 86}" y="121" text-anchor="middle" ${F} font-size="12" fill="#64748b">${bench1[i][1]}</text>`)
  }

  // Bench 2 — the find-the-bug bench
  parts.push(`<rect x="20" y="172" width="760" height="144" rx="10" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`)
  parts.push(`<text x="36" y="194" ${F} font-size="13" font-weight="600" fill="#d97706">BENCH 2 · FIND THE BUG — eight traps, eight one-line fixes</text>`)
  const bench2 = [
    ['the empty catch', 'ch.5 · EJ 77'],
    ['the forgotten close', 'ch.5'],
    ['the for-each remove', 'ch.6'],
    ['the mutable key', 'ch.6'],
    ['the this-escape', 'ch.7'],
    ['the blind Optional get', 'ch.8'],
    ['the null-returning find', 'ch.8'],
    ['the exposure bug', 'ch.8'],
  ]
  for (let i = 0; i < bench2.length; i++) {
    const col = i % 4
    const row = Math.floor(i / 4)
    const x = 36 + col * 185.33
    const yy = 206 + row * 54
    parts.push(`<rect x="${x}" y="${yy}" width="172" height="46" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.0"/>`)
    parts.push(`<text x="${x + 86}" y="${yy + 20}" text-anchor="middle" ${F} font-size="12" font-weight="600" fill="#1e293b">${bench2[i][0]}</text>`)
    parts.push(`<text x="${x + 86}" y="${yy + 38}" text-anchor="middle" ${F} font-size="12" fill="#64748b">${bench2[i][1]}</text>`)
  }

  // Bench 3 — the recognition bench
  parts.push(`<rect x="20" y="330" width="760" height="144" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="36" y="352" ${F} font-size="13" font-weight="600" fill="#7c3aed">BENCH 3 · RECOGNIZE — six families of law questions</text>`)
  const bench3 = [
    ['override vs overload', 'the signature decides'],
    ['checked vs unchecked', 'catch or declare'],
    ['the O-table', 'O(1) · O(1) · O(log n)'],
    ['PECS', 'producer extends · consumer super'],
    ['happens-before', 'the five rules'],
    ['concurrent collections', 'the three families'],
  ]
  for (let i = 0; i < bench3.length; i++) {
    const col = i % 3
    const row = Math.floor(i / 3)
    const x = 36 + col * 247.33
    const yy = 364 + row * 54
    parts.push(`<rect x="${x}" y="${yy}" width="234" height="46" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.0"/>`)
    parts.push(`<text x="${x + 117}" y="${yy + 20}" text-anchor="middle" ${F} font-size="12" font-weight="600" fill="#1e293b">${bench3[i][0]}</text>`)
    parts.push(`<text x="${x + 117}" y="${yy + 38}" text-anchor="middle" ${F} font-size="12" fill="#64748b">${bench3[i][1]}</text>`)
  }

  // the law strip
  parts.push(`<rect x="20" y="490" width="760" height="48" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="510" text-anchor="middle" ${F} font-size="13" fill="#ffffff">every card was shipped in a unit — the census only re-bills it</text>`)
  parts.push(`<text x="400" y="530" text-anchor="middle" ${F} font-size="13" fill="#ffffff">predict · find · recognize — the three dialects of the registers</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks92b: Block[] = [
  {
    kind: 'para',
    text: 'The second card on the bench is the dispatch. It is the shortest walk in the battery. Here is the scene. A variable of the parent type holds a child object. An overridden method is called through it. The question is what the console shows. The two-sided law from ch. 4 decides it in one breath. The compiler checks the call against the variable’s declared type — the method must exist on Member. And **dispatch** — the run-time choosing of which version runs — prices the call on the actual object on the heap. The Guide override runs. The card’s fragment and its verdict follow. Short, remember?',
  },
  {
    kind: 'algorithm',
    title: 'The dispatch card — a Member variable, a Guide object, one call',
    lines: [
      { code: 'public class Member {', note: 'the parent — the filed fee lives here' },
      { code: '  private int fee;', note: '2,400 for a guide year — set at construction' },
      { code: '  int annualFee() { return fee; }', note: 'the parent door — answers the filed fee' },
      { code: '}', note: '' },
      { code: '', note: '' },
      { code: 'public class Guide extends Member {', note: 'the child — one bloodline up' },
      { code: '  Guide(String name, int age, String city, int fee, int km) {', note: 'the five-fact door' },
      { code: '    super(name, age, city, \'G\', fee, km);', note: 'the Guide class confers the G tier itself' },
      { code: '  }', note: '' },
      { code: '  @Override int annualFee() { return super.annualFee() * 4 / 5; }', note: 'the guide discount — 80 percent, exact in integers' },
      { code: '}', note: '' },
      { code: '', note: '' },
      { code: '// the card’s two lines:', note: '' },
      { code: 'Member m = new Guide("Asha", 34, "Pune", 2400, 412);', note: 'a Member variable holding a Guide' },
      { code: 'System.out.println(m.annualFee());', note: 'the question: which door answers?' },
    ],
    note: 'The override multiplies by four and divides by five. That is exact integer arithmetic, and it lands the pinned witness: $2,400 \\times 0.8 = 1,920$. The fee FIELD still holds the filed 2,400. Construction never re-prices a fact. The override is a method, and methods answer per call.',
  },
  {
    kind: 'table',
    caption: 'The dispatch verdict — one call, two types, one console line. The compiler’s side and the JVM’s side agree to differ.',
    head: ['The line', 'The compiler checks', 'The object answers', 'The console'],
    rows: [
      [
        'Member m = new Guide("Asha", 34, "Pune", 2400, 412); then m.annualFee()',
        'that Member has an annualFee() method — the call must compile against the declared type',
        'the Guide override runs — dispatch follows the heap object, not the variable',
        '1920',
      ],
    ],
  },
  {
    kind: 'para',
    text: 'The verdict generalizes across the whole roster. Try it. Run the same call on both guides, and the override answers twice: Asha 1,920 and Esha 1,920. That is a combined 3,840, against the 4,800 the two would pay at full price. Now run it on the three plain members. The parent door answers the filed fees: 1,800, 2,000, 1,800. The census row carries the short form — 1,920 through the override. Why so short? Because that is the number the register prints, and the number the candidate must produce cold. The full renewal ledger the dispatch produces — 9,440 across five members — was ch. 4’s own worked census. The register only ever asks for one line of it.',
  },
  {
    kind: 'para',
    text: 'The third card is the erasure verdict. It is the one card whose answer surprises everyone the first time. Really, everyone. Two lists of two different element types are asked their class at run time. The question is what prints. Ch. 4’s two-sided honesty decides it. The compiler knows the difference between a shelf of Trail and a shelf of Member. It checks every add at the boundary and refuses the wrong cargo. But the type argument is a compile-time label, not a runtime fact. **Erasure** — the compiler wiping the type label off before the program runs — strikes it through before the program ever runs.',
  },
  {
    kind: 'algorithm',
    title: 'The erasure card — two shelves, one runtime question',
    lines: [
      { code: 'ArrayList<Trail> trails = new ArrayList<>();', note: 'the 3-trail shelf' },
      { code: 'trails.add(kalsubai);   trails.add(harishchandragad);   trails.add(rajgad);', note: 'three trails aboard — Trail cargo, checked at the boundary' },
      { code: 'ArrayList<Member> members = new ArrayList<>();', note: 'the 5-member shelf of the same census' },
      { code: 'members.add(asha);   // then Bala, Chetan, Divya, Esha — five aboard', note: 'Member cargo, checked the same way' },
      { code: 'System.out.println(trails.getClass());', note: 'ask the trail shelf its class at run time' },
      { code: 'System.out.println(members.getClass());', note: 'ask the member shelf the same question' },
    ],
    note: 'The question is put to the objects themselves, after erasure has done its work. So both answers come from the one class the two shelves share. Predict before running. The element types are gone. Only the raw container class remains to answer.',
  },
  {
    kind: 'table',
    caption: 'The erasure verdict — both console lines, read cold. The compiler knew the difference; the JVM cannot.',
    head: ['The question put', 'The console line'],
    rows: [
      ['trails.getClass()', 'class java.util.ArrayList'],
      ['members.getClass()', 'class java.util.ArrayList'],
    ],
  },
  {
    kind: 'para',
    text: 'Both lines print the same class. Why? Because at run time both shelves ARE the same class — java.util.ArrayList. The elements inside are plain Object references. That is the erasure verdict. And the register prices it in exactly this shape: two lists, one runtime identity. Now the second half of the card, the honest follow-up. The checks were real. They simply happened earlier. The compiler refuses trails.add(asha) at the boundary, before any code runs. The runtime then carries no memory of the refusal’s reason. The candidate who can hold both halves at once — compile-time checking, runtime forgetting — owns the card.',
  },
  {
    kind: 'para',
    text: 'The fourth card is the close-order walk. It is ch. 5’s discipline shipped as one fragment. The scene: two resources in one try-with-resources header. A body that throws. And a close that throws too. The header’s law is short. Resources are closed in the REVERSE of their creation order. And the rider law completes it. When the body throws the primary and a close throws as well, the close’s exception is not lost and not primary. It rides alongside as a **suppressed exception** — a rider carried next to the main one — and you carry it out with getSuppressed()[0].',
  },
  {
    kind: 'algorithm',
    title: 'The close-order card — two resources, two throws, one caller',
    lines: [
      { code: 'try (var rosterIn = new Scanner(Path.of("roster.txt"));', note: 'resource A — opened FIRST, closed LAST' },
      { code: '     var auditOut = new AuditWriter(Path.of("audit.txt"))) {', note: 'resource B — opened SECOND, closed FIRST' },
      { code: '  while (rosterIn.hasNextLine()) {', note: 'the copy loop — roster lines into the audit log' },
      { code: '    auditOut.writeLine(rosterIn.nextLine());', note: '' },
      { code: '  }', note: '' },
      { code: '  throw new IOException("ledger torn");', note: 'the body throws the PRIMARY' },
      { code: '} catch (IOException ex) {', note: 'the caller’s arm — which story arrives here?' },
      { code: '  System.out.println(ex.getMessage());', note: 'ledger torn — the primary propagates' },
      { code: '  System.out.println(ex.getSuppressed()[0].getMessage());', note: 'log jam — the close’s rider, carried alongside' },
      { code: '}', note: '' },
    ],
    note: 'AuditWriter is the club’s own AutoCloseable from ch. 5. Its close throws IOException("log jam") on this card. On the way out of the body, B is closed first — its exception is suppressed — then A, which is clean. The caller catches one primary and finds one rider. Both stories reach the log.',
  },
  {
    kind: 'table',
    caption: 'The close-order timeline — opened A then B, closed B then A, the rider carried alongside the primary at every step.',
    head: ['Step', 'What happens', 'The exception story'],
    rows: [
      ['1', 'roster.txt opened (A)', 'no story yet'],
      ['2', 'audit.txt opened (B)', 'no story yet'],
      ['3', 'the body throws IOException("ledger torn")', 'the PRIMARY is on its way out'],
      ['4', 'B is closed FIRST — its close throws IOException("log jam")', 'the rider: suppressed, riding alongside'],
      ['5', 'A is closed SECOND — its close is clean', 'nothing added'],
      ['6', 'the caller’s arm runs', 'ledger torn printed; getSuppressed()[0] carries log jam'],
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The four verdicts are short — the walk is the answer',
    text: 'Look at what the battery’s four cards actually print. One: 1920. Two: class java.util.ArrayList, twice. Three: ledger torn, with log jam riding alongside. Four: the constructor card’s seven lines ending count 5. The verdicts are one line each. The marks are not in them. The marks live in the walk that produces them. The super rung before the child rung. The heap object over the declared type. The erased runtime over the checked boundary. The reverse close over the creation order. Practise the walk until the verdict falls out of it. A memorized verdict fails the first time a register re-dresses the card. An owned walk never does.',
  },
  {
    kind: 'heading',
    text: 'The find-the-bug battery: eight traps, eight one-line fixes',
  },
  {
    kind: 'para',
    text: 'The second bench changes the dialect. A find-the-bug card hands you a fragment that compiles. Yes — every trap on this bench is legal Java. It also hands you a symptom. An exception at run time. A wrong number. A silent failure. The answer has exactly two parts. NAME the trap. WRITE the fix. And the fix is one line on every card on this bench. There is no partial credit for recognizing the smell without the cure. The registers and the craft agree on this one. A bug you can name but not fix is a bug you still have. Two little jobs. You can do both.',
  },
  {
    kind: 'figure',
    caption: 'The battery bench — the census drawn as three benches of question cards. Bench 1 is blue: the four predict-the-output walks with their witnesses. Bench 2 is amber: the eight find-the-bug traps, each card carrying its unit. Bench 3 is violet: the six recognition families with their one-line laws. The footer strip states the bench law: every card was shipped in a unit — the census only re-bills it.',
    svg: jav92BatterySvg(),
  },
  {
    kind: 'para',
    text: 'The traps are spread across the book the way the registers spread them. No unit owns the bench. Chapter 5 shipped the exception-discipline pair. That is the empty catch — which the craft counsel priced at its own item 77 — and the forgotten close, the leak the old way could not prevent. Chapter 6 shipped the container-discipline pair: the for-each remove and the mutable key. Chapter 7 shipped the publication trap: the this-escape. Chapter 8 shipped the absence pair and the exposure bug — the blind Optional get, the null-returning find, and the mutable list that walked out through a getter. Walk them pair by pair, trap and fix together.',
  },
  {
    kind: 'algorithm',
    title: 'The robustness pair — the empty catch and the forgotten close (unit ch.5)',
    lines: [
      { code: '// TRAP 1 — the empty catch', note: 'the symptom: the roster read fails and nothing is said' },
      { code: 'try { readRoster(); } catch (IOException e) { }', note: 'compiles, runs, fails in silence — the story dies in the braces' },
      { code: '// FIX 1 — log it and rethrow it: never ignore an exception', note: 'the craft counsel’s item 77, priced as one honest line' },
      { code: 'try { readRoster(); }', note: '' },
      { code: 'catch (IOException e) { log.log(Level.SEVERE, "roster read failed", e); throw e; }', note: 'the failure reaches the log AND the caller' },
      { code: '', note: '' },
      { code: '// TRAP 2 — the forgotten close', note: 'the symptom: the file door never shuts — the leak' },
      { code: 'var in = new Scanner(Path.of("roster.txt"));', note: 'opened by hand…' },
      { code: 'readAll(in);   // and the method simply ends', note: 'no close anywhere — the old way’s first honest failure' },
      { code: '// FIX 2 — let the header own the close', note: 'try-with-resources: guaranteed on every exit path' },
      { code: 'try (var in2 = new Scanner(Path.of("roster.txt"))) { readAll(in2); }', note: 'closed even on the exception path — one line' },
    ],
  },
  {
    kind: 'para',
    text: 'The first pair fails on opposite sides of the same discipline. The empty catch catches too much. The exception is seized — and then ignored. So the program continues in a state it no longer understands. The counsel’s own verdict: this is tantamount to omitting the check, with one line of code as the whole difference. The forgotten close fails the other way. It never seizes anything. It simply leaves the door open behind it. The two fixes share a shape. Move the responsibility somewhere it cannot be forgotten — into an honest rethrow, or into the header that owns the close. Two small doors, two honest fixes.',
  },
  {
    kind: 'algorithm',
    title: 'The container pair — the for-each remove and the mutable key (unit ch.6)',
    lines: [
      { code: '// TRAP 3 — the for-each remove', note: 'the symptom: ConcurrentModificationException, mid-loop' },
      { code: 'for (Member m : roster) {', note: 'the enhanced for hands out an iterator under the hood' },
      { code: '  if (m.getTier() == \'M\') roster.remove(m);', note: 'the list changed under the iterator’s feet' },
      { code: '}', note: 'the very next iterator ask detects the change — and throws' },
      { code: '// FIX 3 — the library’s own door, one line', note: '' },
      { code: 'roster.removeIf(m -> m.getTier() == \'M\');', note: 'Chetan removed — no exception, no iterator quarrel' },
      { code: '', note: '' },
      { code: '// TRAP 4 — the mutable key', note: 'the symptom: the entry is lost — the map denies it exists' },
      { code: 'Map<Trail, Integer> permitFees = new HashMap<>();', note: 'the trail itself is the key — placed by its hash code' },
      { code: 'permitFees.put(kalsubai, 500);', note: 'hashed into a bucket chosen by its fields' },
      { code: '// later: a draft-era setter changes kalsubai’s fee', note: 'the hash code changes with the field' },
      { code: 'System.out.println(permitFees.containsKey(kalsubai));', note: 'false — the entry sits in its OLD bucket, unreachable' },
      { code: '// FIX 4 — immutable keys', note: 'an object that cannot change cannot fall out of its bucket' },
    ],
  },
  {
    kind: 'para',
    text: 'The second pair is the container chapter’s twin warning. The structures are honest. But they trust you to keep your promises. The for-each remove breaks a promise the enhanced for made on your behalf. The hidden iterator expects the list it is walking. A structural change mid-loop voids the contract at the very next question it asks. The mutable key breaks a promise the hash table depends on. The bucket was chosen by a hash code. The mutation silently changed that code. So the entry is not deleted — it is stranded. It is present in the map and unreachable by every lookup. The fixes are one line and one law. removeIf for the loop. Immutability for the key.',
  },
  {
    kind: 'algorithm',
    title: 'The publication pair — the this-escape and the exposure bug (units ch.7 and ch.8)',
    lines: [
      { code: '// TRAP 5 — the this-escape', note: 'the symptom: another thread reads a half-built object' },
      { code: 'public LedgerDesk(Registry r) {', note: 'the constructor begins' },
      { code: '  r.register(this);', note: 'this published BEFORE the body finishes — the registry may call at once' },
      { code: '  this.rows = new ArrayList<>();', note: 'the field is set AFTER publication — a reader can see null' },
      { code: '}', note: '' },
      { code: '// FIX 5 — publish after construction', note: 'a static factory builds first, registers last' },
      { code: 'public static LedgerDesk open(Registry r) {', note: '' },
      { code: '  var desk = new LedgerDesk();  r.register(desk);  return desk;', note: 'a fully built object walks out — never a half-built this' },
      { code: '', note: '' },
      { code: '// TRAP 6 — the exposure bug', note: 'the symptom: the caller’s 4th trail corrupts the census' },
      { code: 'private final List<Trail> trails = new ArrayList<>(List.of(kalsubai, harishchandragad, rajgad));', note: 'the club’s 3-trail census, private and final' },
      { code: 'public List<Trail> trails() { return trails; }', note: 'the LIVE list walks out — the caller holds the club’s own state' },
      { code: '// a caller:  catalog.trails().add(aFourthTrail);', note: '3 + 1 = 4 — the census quietly reads four' },
      { code: '// FIX 6 — the defensive copy', note: 'copy in, copy out' },
      { code: 'public List<Trail> trails() { return List.copyOf(trails); }', note: 'one line — the caller holds a copy, the census stays three' },
    ],
  },
  {
    kind: 'para',
    text: 'The third pair leaks in two directions. The this-escape leaks an unfinished object outward. The constructor hands this to a registry before the body has finished. Any reader — another thread, another desk, a callback fired at once — can observe the half-built state. The exposure bug leaks the club’s own state outward in a quieter way. The getter returns the live list. Yes, the field is private and final. Still, every caller’s add lands directly in the club’s census. The final keyword never promised immutability. It promised one assignment. And a mutable list assigned once is still mutable. The fixes mirror the leaks. Publish only after construction. Hand out copies, never the live state. Two leaks, two fixes. Both are one line each.',
  },
  {
    kind: 'algorithm',
    title: 'The absence pair — the blind Optional get and the null-returning find (unit ch.8)',
    lines: [
      { code: '// TRAP 7 — the blind Optional get', note: 'the symptom: NoSuchElementException, cold' },
      { code: 'Optional<Member> farid = findByName("Farid");', note: 'Farid is ch.3’s newcomer — NOT on the 5-member roster' },
      { code: 'Member m = farid.get();', note: 'BLIND: get() assumes presence — the empty Optional throws here' },
      { code: '// FIX 7 — take the honest door', note: 'or orElse(default) / ifPresent(…) — absence handled, never assumed' },
      { code: 'Member m = farid.orElseThrow(() -> new NoSuchElementException("no such member"));', note: 'one line, and the absence is now a story' },
      { code: '', note: '' },
      { code: '// TRAP 8 — the null-returning find', note: 'the symptom: NullPointerException at the caller’s desk' },
      { code: 'Member findByName(String name) {', note: '' },
      { code: '  for (Member m : roster) { if (m.getName().equals(name)) return m; }', note: 'the honest finds return here' },
      { code: '  return null;', note: 'the absence is INVISIBLE in the type — every caller must remember' },
      { code: '}', note: '' },
      { code: '// FIX 8 — return the Optional door: empty, never null', note: '' },
      { code: 'Optional<Member> findByName(String name) {', note: '' },
      { code: '  return roster.stream().filter(m -> m.getName().equals(name)).findFirst();', note: 'absence visible in the signature — the caller cannot forget' },
      { code: '}', note: '' },
    ],
  },
  {
    kind: 'para',
    text: 'The absence pair is one lesson wearing two coats. A method that returns null pushes the absence onto every caller, invisibly. The type says Member. The value says nothing. The first caller who forgets to check pays with a NullPointerException at their own desk — far from the method that caused it. The blind get inverts the failure. The Optional door makes the absence visible. Then the caller kicks it shut with get(). The two fixes are the same fix. Treat absence as a value the type can carry. Handle it at the point of call. Empty, never null. Asked, never assumed. Two coats, one warm lesson.',
  },
  {
    kind: 'table',
    caption: 'The find-the-bug census — eight traps, eight symptoms, eight one-line fixes, every row carrying its unit.',
    head: ['The trap', 'Unit', 'The symptom', 'The one-line fix'],
    rows: [
      ['the empty catch', 'ch.5', 'the failure vanishes — silence where a story belongs', 'log it and rethrow it (the counsel’s item 77)'],
      ['the forgotten close', 'ch.5', 'the file door never shuts — the leak', 'move the resource into the try-with-resources header'],
      ['the for-each remove', 'ch.6', 'ConcurrentModificationException, mid-loop', 'roster.removeIf(…) — the library’s own door'],
      ['the mutable key', 'ch.6', 'the entry is stranded in its old bucket — lookups miss', 'immutable keys, or remove-mutate-reinsert'],
      ['the this-escape', 'ch.7', 'a reader sees the half-built object mid-construction', 'a static factory: build first, register last'],
      ['the blind Optional get', 'ch.8', 'NoSuchElementException on the empty', 'orElseThrow / orElse / ifPresent — never bare get()'],
      ['the null-returning find', 'ch.8', 'NullPointerException at the caller’s desk', 'return the Optional door — empty, never null'],
      ['the exposure bug', 'ch.8', 'the caller’s 4th trail corrupts the census: 3 + 1 = 4', 'the defensive copy — copy in, copy out'],
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 2. Solve one card from each battery, cold',
    steps: [
      'Take the drill as the register sets it. Three cards. Three benches. No unit chips in view. Card one comes from the predict bench: Integer a = 100, Integer b = 100, Integer c = 200, Integer d = 200, then print a == b and c == d. Card two comes from the find-the-bug bench — a TrailCatalog whose trails() getter returns the live list, and a caller who adds a fourth trail. Card three comes from the recognition bench: which structure answers contains in O(1)?',
      'So, card one. The two boxed 100s are served from the Integer cache — the shared object handed back for every value from −128 to 127. So a == b compares one object with itself, and prints true. The two boxed 200s stand outside the cache. Each boxing stamps a fresh object. And c == d compares two references that merely hold equal numbers: false.',
      'Now, card two. Name the trap first: the exposure bug. The getter hands out the live list. The caller’s add lands in the club’s own census. The next count reads 3 + 1 = 4 trails, where the club shipped three. The one-line fix is the defensive copy — return List.copyOf(trails). Now the caller’s add corrupts only the copy.',
      'Check card three. A recognition question is answered by the O-table, not by walking any code. ArrayList answers indexed get in O(1). TreeMap answers contains and put in O(log n), on the sorted keys. HashSet answers contains in O(1) — the hash lands the question directly in one bucket. So the answer is HashSet, cited by table, in one line.',
      'Hence the drill’s shape. The predict card was computed from the rungs. The bug card was named and fixed in one line. The recognition card was answered from the table, without a single run. Three dialects, one census. And every number used is a number the book already shipped.',
    ],
    answer: 'Card one prints true then false — the Integer cache serves −128 to 127. Card two is the exposure bug, fixed with the defensive copy: List.copyOf. Card three is HashSet — contains in O(1), straight from the O-table.',
  },
]

// ---------------------------------------------------------------------------
// seat 92 part part-jav92-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE REGISTER MAP: the book’s nine chapters priced   */
/* by three exams — the OCA lane over chs 1-6, the OCP lane over       */
/* chs 4-8, the AP CS A lane over chs 1-4, the double-billed span      */
/* chs 4-6 bracketed, and ch.9 standing outside all three registers.   */
/* ------------------------------------------------------------------ */

function jav92RegisterSvg(): string {
  const parts: string[] = []
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  parts.push(`<svg viewBox="0 0 800 384" role="img" aria-label="The register map: the book’s nine chapters priced by three exams. The Java SE Programmer I lane, the OCA, spans chs 1-6. The Programmer II lane, the OCP, spans chs 4-8. The AP CS A lane spans chs 1-4. The chapter ruler below lists ch.1 platform, ch.2 structures, ch.3 objects, ch.4 types, ch.5 robustness, ch.6 library, ch.7 concurrency, ch.8 craft, ch.9 synthesis. The span chs 4-6 is bracketed as billed on two registers. The footer states: the Java SE Programmer I, the OCA, covers chs 1-6; the Programmer II, the OCP, covers chs 4-8; the AP CS A units ride chs 1-4; ch.9, the synthesis, is the book’s own unit — no register bills it, all three are served by it.">`)
  parts.push(`<text x="400" y="24" text-anchor="middle" ${F} font-size="13" fill="#64748b">the register map — the book’s chapters priced by three exams</text>`)

  // dashed chapter guides (drawn first, the lanes cover the crossings)
  for (let k = 0; k <= 9; k++) {
    const x = 60 + k * 76
    parts.push(`<line x1="${x}" y1="44" x2="${x}" y2="200" stroke="#94a3b8" stroke-width="1.0" stroke-dasharray="3 3"/>`)
  }

  // the three register lanes
  parts.push(`<rect x="60" y="48" width="456" height="36" rx="8" fill="#2563eb"/>`)
  parts.push(`<text x="288" y="71" text-anchor="middle" ${F} font-size="13" font-weight="600" fill="#ffffff">Java SE Programmer I — the OCA · chs 1-6</text>`)
  parts.push(`<rect x="288" y="96" width="380" height="36" rx="8" fill="#059669"/>`)
  parts.push(`<text x="478" y="119" text-anchor="middle" ${F} font-size="13" font-weight="600" fill="#ffffff">Programmer II — the OCP · chs 4-8</text>`)
  parts.push(`<rect x="60" y="144" width="304" height="36" rx="8" fill="#7c3aed"/>`)
  parts.push(`<text x="212" y="167" text-anchor="middle" ${F} font-size="13" font-weight="600" fill="#ffffff">AP CS A units · chs 1-4</text>`)

  // the chapter ruler
  parts.push(`<line x1="60" y1="200" x2="744" y2="200" stroke="#334155" stroke-width="1.5"/>`)
  const names = ['platform', 'structures', 'objects', 'types', 'robustness', 'library', 'concurrency', 'craft', 'synthesis']
  for (let k = 0; k < 9; k++) {
    const cx = 60 + (k + 0.5) * 76
    parts.push(`<text x="${cx}" y="222" text-anchor="middle" ${F} font-size="12" fill="#1e293b">ch.${k + 1}</text>`)
    parts.push(`<text x="${cx}" y="240" text-anchor="middle" ${F} font-size="12" fill="#64748b">${names[k]}</text>`)
  }

  // the double-billed bracket
  parts.push(`<rect x="288" y="258" width="228" height="30" rx="6" fill="none" stroke="#d97706" stroke-width="1.5"/>`)
  parts.push(`<text x="402" y="278" text-anchor="middle" ${F} font-size="12" fill="#d97706">chs 4-6 — billed on two registers</text>`)

  // the law strip
  parts.push(`<rect x="20" y="308" width="760" height="64" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="332" text-anchor="middle" ${F} font-size="13" fill="#ffffff">the Java SE Programmer I — the OCA — covers chs 1-6 · the Programmer II — the OCP — covers chs 4-8</text>`)
  parts.push(`<text x="400" y="354" text-anchor="middle" ${F} font-size="13" fill="#ffffff">the AP CS A units ride chs 1-4 · ch.9 — the synthesis — no register bills it; all three are served by it</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE CONSTRUCTOR-ORDER TRACE: the ladder for one   */
/* Guide construction (the static rung once, the super rung first,     */
/* the child rung last) beside the shared counter’s walk 0 → 5.        */
/* ------------------------------------------------------------------ */

function jav92TraceSvg(): string {
  const parts: string[] = []
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  parts.push(`<svg viewBox="0 0 800 344" role="img" aria-label="The constructor-order trace. Left panel, the ladder for one Guide construction, new Guide with Asha, 34, Pune, 2,400, 412: rung one, static, once at class load, the shared count starts 0; rung two, super, the Member body runs first, count incremented, printing member Asha born; rung three, child, the Guide body runs last, leadCount 3, printing guide Asha certified. Right panel, the shared counter — one class-level copy, five constructions: Asha through the Guide door lifts 0 to 1; Bala through the Member door 1 to 2; Chetan 2 to 3; Divya 3 to 4; Esha through the Guide door 4 to 5. The verdict chip reads count 5. The law strip: the super rung prints first — the parent body before the child body; five constructions, five increments — the one room lifts the count to 5.">`)
  parts.push(`<text x="400" y="24" text-anchor="middle" ${F} font-size="13" fill="#64748b">the constructor-order trace — the super rung first, the shared counter to 5</text>`)

  // left panel — the ladder
  parts.push(`<rect x="24" y="40" width="380" height="214" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="214" y="62" text-anchor="middle" ${F} font-size="12" font-weight="600" fill="#2563eb">the ladder — new Guide("Asha", 34, "Pune", 2400, 412)</text>`)
  const rungs = [
    { chip: 'STATIC · once', color: '#2563eb', l1: 'class load — the shared count starts 0', l2: 'one copy at class level, not in any object' },
    { chip: 'SUPER', color: '#059669', l1: 'Member body runs FIRST — count++', l2: 'prints member Asha born' },
    { chip: 'CHILD', color: '#7c3aed', l1: 'Guide body runs LAST — leadCount 3', l2: 'prints guide Asha certified' },
  ]
  for (let i = 0; i < rungs.length; i++) {
    const y = 78 + i * 58
    parts.push(`<rect x="36" y="${y}" width="96" height="20" rx="4" fill="${rungs[i].color}"/>`)
    parts.push(`<text x="84" y="${y + 14}" text-anchor="middle" ${F} font-size="12" fill="#ffffff">${rungs[i].chip}</text>`)
    parts.push(`<text x="142" y="${y + 8}" ${F} font-size="12" fill="#1e293b">${rungs[i].l1}</text>`)
    parts.push(`<text x="142" y="${y + 26}" ${F} font-size="12" fill="#334155">${rungs[i].l2}</text>`)
  }

  // right panel — the counter walk
  parts.push(`<rect x="428" y="40" width="348" height="214" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="602" y="62" text-anchor="middle" ${F} font-size="12" font-weight="600" fill="#059669">the shared counter — five constructions</text>`)
  const walk = [
    'Asha — Guide door · 0 → 1',
    'Bala — Member door · 1 → 2',
    'Chetan — Member door · 2 → 3',
    'Divya — Member door · 3 → 4',
    'Esha — Guide door · 4 → 5',
  ]
  for (let i = 0; i < walk.length; i++) {
    parts.push(`<text x="446" y="${88 + i * 24}" ${F} font-size="12" fill="#1e293b">${walk[i]}</text>`)
  }
  parts.push(`<rect x="444" y="208" width="316" height="34" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="602" y="230" text-anchor="middle" ${F} font-size="13" font-weight="600" fill="#ffffff">count reads 5</text>`)

  // the law strip
  parts.push(`<rect x="24" y="270" width="752" height="54" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="292" text-anchor="middle" ${F} font-size="13" fill="#ffffff">the super rung prints FIRST — the parent body before the child body</text>`)
  parts.push(`<text x="400" y="312" text-anchor="middle" ${F} font-size="13" fill="#ffffff">five constructions, five increments — the one room lifts the count to 5</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE LOST-UPDATE TRACE: the tiny walk — the        */
/* counter at 41, both desks reading 41, both writing 42, one sign-up   */
/* lost, the honest 43 struck through and never arriving.              */
/* ------------------------------------------------------------------ */

function jav92LostSvg(): string {
  const parts: string[] = []
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  parts.push(`<svg viewBox="0 0 800 312" role="img" aria-label="The lost-update trace. Top centre, the shared counter reads 41. Desk A, Pune, in three chips: read 41, add 1, write 42. Desk B, Nashik, in three chips: read the same stale 41, add 1, write 42 — desk B read the 41 before desk A’s write landed. Bottom left, the law strip: read, modify, write — three steps, not one; at scale, each desk 1,000, the honest 2,000. Bottom right, the honest 43 struck through — never arrives. The verdict: two sign-ups happened, the counter holds 42, one increment is lost.">`)
  parts.push(`<text x="400" y="24" text-anchor="middle" ${F} font-size="13" fill="#64748b">the lost update — the tiny walk 41 → 42 / 42</text>`)

  // the shared counter
  parts.push(`<rect x="310" y="38" width="180" height="38" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="62" text-anchor="middle" ${F} font-size="13" font-weight="600" fill="#dc2626">the shared counter · 41</text>`)

  // desk lanes
  const lanes = [
    { label: 'desk A — Pune', y: 94, color: '#2563eb' },
    { label: 'desk B — Nashik', y: 162, color: '#7c3aed' },
  ]
  const chips = ['read · 41', 'add 1', 'write · 42']
  for (const lane of lanes) {
    parts.push(`<text x="36" y="${lane.y + 23}" ${F} font-size="12" font-weight="600" fill="#1e293b">${lane.label}</text>`)
    for (let i = 0; i < chips.length; i++) {
      const x = 150 + i * 190
      parts.push(`<rect x="${x}" y="${lane.y}" width="140" height="36" rx="8" fill="none" stroke="${lane.color}" stroke-width="1.5"/>`)
      parts.push(`<text x="${x + 70}" y="${lane.y + 23}" text-anchor="middle" ${F} font-size="12" fill="#334155">${chips[i]}</text>`)
    }
  }
  parts.push(`<text x="400" y="216" text-anchor="middle" ${F} font-size="12" fill="#64748b">desk B read the SAME 41 — before desk A’s write landed</text>`)

  // the three-step census strip
  parts.push(`<rect x="24" y="232" width="460" height="64" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="254" y="256" text-anchor="middle" ${F} font-size="13" fill="#ffffff">read → modify → write — three steps, not one</text>`)
  parts.push(`<text x="254" y="276" text-anchor="middle" ${F} font-size="13" fill="#ffffff">at scale: each desk 1,000 — the honest 2,000</text>`)

  // the honest 43, struck
  parts.push(`<rect x="504" y="232" width="272" height="64" rx="8" fill="none" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="640" y="258" text-anchor="middle" ${F} font-size="13" font-weight="600" fill="#dc2626">the honest 43</text>`)
  parts.push(`<line x1="592" y1="254" x2="688" y2="254" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="640" y="282" text-anchor="middle" ${F} font-size="12" fill="#dc2626">never arrives</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks92c: Block[] = [
  {
    kind: 'heading',
    text: 'The recognition battery and the census table',
  },
  {
    kind: 'para',
    text: 'The third bench changes the dialect again, more quietly than the second. A recognition card neither runs a program nor fixes a fragment. It hands you a line, a signature or a name. Then it asks which law governs it. There is nothing to compute. There is nothing to repair. The answer is a **citation** — naming the law that rules — delivered in one line, from memory. The registers love these cards. They are cheap to ask and expensive to fake. Either the law is on your bench, or it is not. Six families cover the census. Every one of them was shipped in a unit of this book. Can you name the six yet? Be patient. They arrive now, one by one.',
  },
  {
    kind: 'para',
    text: 'The first two families are the oldest recognition questions in the language. They sit together, because both are decided by one inspection. Override versus overload is decided by the **signature** — the method name plus the parameter types, in order. An identical signature in a subclass is an **override**: the child version replaces the parent plate in the dispatch table. The @Override annotation verifies it at compile time. Anything different in the parameter list is an **overload** — a new door beside the old one, never a replacement. Checked versus unchecked is decided by the family tree. A checked exception extends Exception outside RuntimeException. IOException is the book’s standing example. The compiler enforces catch or declare on every call. An unchecked exception extends RuntimeException, and the compiler stays silent. NullPointerException, IllegalStateException and ConcurrentModificationException all live there.',
  },
  {
    kind: 'list',
    items: [
      'override — same name, same parameter types, in order, in a subclass: the parent plate is replaced; @Override asks the compiler to verify',
      'overload — same name, a different parameter list: a new door beside the old; the return type alone never decides it',
      'checked — extends Exception but not RuntimeException: the compiler enforces catch or declare on every path (IOException)',
      'unchecked — extends RuntimeException: no compiler enforcement; the program fails at run time if the case ever arises (NullPointerException, ConcurrentModificationException)',
    ],
  },
  {
    kind: 'para',
    text: 'The third family is the O-table — the cost census of the structures chapter, and the most-quoted recognition table on any register. The book’s roster lived in an ArrayList, because indexed get answers in O(1). The guides were counted through a HashSet, because contains answers in O(1) — the hash lands the question directly in one bucket. The sorted trail walk rode a TreeMap, because contains, get and put all answer in O(log n) on the sorted keys. The contrast row is the list that the array beat. A LinkedList answers indexed get in O(n), walking node by node from the head. Recognition here is pure recall. The structure is named. The operation is named. The cell of the table is the answer. Keep the table close. It answers fast.',
  },
  {
    kind: 'table',
    caption: 'The O-table — the cost census of the structures, exactly as the recognition battery asks it: the structure, the question, the answer.',
    head: ['The structure', 'The question', 'The answer'],
    rows: [
      ['ArrayList', 'indexed get', 'O(1)'],
      ['ArrayList', 'middle insert', 'O(n)'],
      ['HashSet', 'contains', 'O(1)'],
      ['TreeMap', 'contains · get · put', 'O(log n)'],
      ['LinkedList', 'indexed get', 'O(n)'],
    ],
  },
  {
    kind: 'para',
    text: 'The fourth family is PECS — the generics mnemonic of the type-machinery chapter: producer extends, consumer super. The question a parameter asks is direction. Does it feed you values? Or receive them from you? A parameter that produces T for your code is declared with extends. The whole DayTrip-plus-Expedition family of lists is accepted through it. A parameter that consumes the values you write is declared with super. The mnemonic prices both directions in four letters. And the register asks it as a fill-the-boundary card: given a copy helper, which wildcard belongs on which parameter? The fifth family is the five happens-before rules of the concurrency chapter — the memory discipline that restores order between threads. Program order within a thread. An unlock before every subsequent lock of the same monitor. A volatile write before every subsequent read of that field. Thread.start before every action in the started thread. And all actions in a thread before the join that returns. The rules chain transitively — a before-edge that piggy-backs through a common action still orders the ends. Five rules, one promise: order returns.',
  },
  {
    kind: 'list',
    items: [
      'program order — every action in a thread happens-before every later action in that same thread',
      'monitor order — an unlock happens-before every subsequent lock of the same monitor',
      'volatile order — a volatile write happens-before every subsequent read of that field',
      'start order — Thread.start happens-before every action in the started thread',
      'join order — all actions in a thread happen-before the join that returns from it',
    ],
  },
  {
    kind: 'para',
    text: 'The sixth family is the three concurrent collections — the library’s answer to the traps the plain collections set. ConcurrentHashMap is the lock-striped map. No full-table lock. get is lock-free. putIfAbsent is atomic. Iteration is weakly consistent — it does not throw ConcurrentModificationException. CopyOnWriteArrayList answers the fail-fast trap directly. Every iteration walks a snapshot. So removal during iteration is safe. BlockingQueue is the producer-consumer handoff. put blocks when the queue is full. take blocks when it is empty. And the two desks of the club’s ledger never race the counter again. Name the three. Cite the one-line law of each. The sixth family is owned. Three doors, and the traps close behind you.',
  },
  {
    kind: 'list',
    items: [
      'ConcurrentHashMap — the lock-striped map: no full-table lock, atomic putIfAbsent, weakly consistent iteration',
      'CopyOnWriteArrayList — the snapshot iterate: every reader walks an immutable copy; remove-during-iteration is safe',
      'BlockingQueue — the handoff: put blocks when full, take blocks when empty — the producer-consumer queue',
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Recognition is the fastest point on the register — and the cheapest to keep',
    text: 'The six families answer in one line each. The signature decides. Catch or declare. The O-table cell. Producer extends, consumer super. The five happens-before rules. The three collections. That is roughly thirty seconds of recall for six marks. And the same recall reappears inside the other two batteries. The for-each remove trap is answered by the fail-fast law. The lost update by the happens-before rules. The erasure verdict by the generics discipline. Drill the census table until the one-line answers come without the walk. The walk is for the cards that compute. In five-year-old words: the verdict is the prize ribbon; the walk is how you win it.',
  },
  {
    kind: 'para',
    text: 'Now assemble the board. The census table is the whole lesson on one page. Eight question shapes. Eight find-the-bug traps. Six recognition families. Twenty-two rows, every row carrying its unit and its pinned witness. The table is the register’s-eye view of the book. Each row is a question a register has asked or will ask. Each unit chip is the chapter that shipped the answer. Each witness is the number or verdict the club’s own programs already produced there. Nothing in the table is new. That is the point of a census. Twenty-two rows. That is all.',
  },
  {
    kind: 'equation',
    latex: '8 + 8 + 6 = 22',
    note: 'The census arithmetic. Eight question shapes, eight find-the-bug traps, six recognition families: twenty-two rows on the board, every one carrying its unit and its pinned witness.',
  },
  {
    kind: 'table',
    caption: 'THE CENSUS TABLE — the 22 rows of the craft census, every row carrying its unit and its pinned witness.',
    head: ['#', 'The census row', 'Unit', 'The pinned witness'],
    rows: [
      ['1', 'the constructor order', 'ch.3-4', 'the static counter to 5 — the super rungs first'],
      ['2', 'the dispatch', 'ch.4', 'a Member variable holding a Guide answers 1,920'],
      ['3', 'the erasure verdict', 'ch.4', 'both lists are java.util.ArrayList at run time'],
      ['4', 'the close order + suppressed', 'ch.5', 'opened A, B — closed B, A; the rider at getSuppressed()[0]'],
      ['5', 'the pipeline laziness', 'ch.6', 'a filter without a terminal does nothing'],
      ['6', 'the lost update', 'ch.7', 'the tiny walk 41 → 42/42 — the honest 43 never arrives'],
      ['7', 'the Integer cache', 'ch.8', '−128 to 127: 100 true, 200 false'],
      ['8', 'the boxed comparison', 'ch.8', '== on boxed values compares references, not numbers'],
      ['9', 'the empty catch', 'ch.5', 'the counsel’s item 77 — never ignore an exception'],
      ['10', 'the forgotten close', 'ch.5', 'the leak — the header owns the close'],
      ['11', 'the for-each remove', 'ch.6', 'ConcurrentModificationException — removeIf is the fix'],
      ['12', 'the mutable key', 'ch.6', 'the mutated key is stranded in its old bucket'],
      ['13', 'the this-escape', 'ch.7', 'this published mid-construction — the half-built read'],
      ['14', 'the blind Optional get', 'ch.8', 'NoSuchElementException on the empty'],
      ['15', 'the null-returning find', 'ch.8', 'the caller’s NullPointerException — empty, never null'],
      ['16', 'the exposure bug', 'ch.8', 'the caller’s 4th trail corrupts the census: 3 + 1 = 4'],
      ['17', 'override vs overload', 'ch.4', 'the signature decides — identical replaces, different adds a door'],
      ['18', 'checked vs unchecked', 'ch.5', 'IOException checked — catch or declare'],
      ['19', 'the O-table', 'ch.6', 'ArrayList get O(1) · HashSet contains O(1) · TreeMap O(log n)'],
      ['20', 'PECS', 'ch.4', 'producer extends, consumer super'],
      ['21', 'the five happens-before rules', 'ch.7', 'program order · monitor · volatile · start · join'],
      ['22', 'the three concurrent collections', 'ch.7', 'ConcurrentHashMap · CopyOnWriteArrayList · BlockingQueue'],
    ],
  },
  {
    kind: 'para',
    text: 'The census closes with its own arithmetic — the two pipelines that carried the book’s numbers through the library spine. The ratings pipeline is the shorter one. It holds the five post-trek ratings, one per member, recited from the robustness chapter and streamed through the library chapter’s terminals. The whole-roster pipeline is the fee census the book has totalled since its second chapter. Count, sum, mean — answered by three terminals on one source. Both pipelines are pinned. Both are asked cold. Try both on paper first. The numbers are old friends.',
  },
  {
    kind: 'derivation',
    title: 'The ratings average, cold',
    statement: 'The five ratings {4, 5, 4, 5, 3} ride the pipeline mapToInt, sum and average — derive the honest mean one terminal at a time.',
    steps: [
      {
        label: 'The source',
        formula: '4 + 5 + 4 + 5 + 3',
        explanation: 'Five ratings, one per member — the post-trek scores the club filed in the robustness chapter, carried unchanged into the census.',
      },
      {
        label: 'The map',
        explanation: 'mapToInt converts each rating to an int. It hands the pipeline an IntStream. The intermediate is a recipe — built lazily, run only when a terminal pulls.',
      },
      {
        label: 'The sum',
        formula: '4 + 5 + 4 + 5 + 3 = 21',
        explanation: 'The sum terminal pulls the pipeline once. The five ratings total 21 — the pinned witness of the ratings census.',
      },
      {
        label: 'The average',
        formula: '21 / 5 = 4.2',
        explanation: 'The count of ratings is 5, and 21 over 5 lands at 4.2 — the honest mean, carried in one line.',
      },
    ],
    result: 'The ratings pipeline answers 4.2 — mapToInt on the five ratings, sum 21, average 4.2 — the whole derivation one pull of a terminal.',
  },
  {
    kind: 'table',
    caption: 'The census arithmetic — the two pipelines recited, with their sources, their terminals and their verdicts. Every number is pinned.',
    head: ['The pipeline', 'The source', 'The terminals', 'The verdict'],
    rows: [
      ['the ratings pipeline', 'the five ratings {4, 5, 4, 5, 3}', 'mapToInt · sum · average', 'sum 21 — average 4.2'],
      ['the whole-roster terminals', 'the five filed fees', 'count · sum · average', 'count 5 · sum 10,400 · mean 2,080'],
    ],
  },
  {
    kind: 'formula',
    name: 'The whole-roster mean',
    latex: '10400 / 5 = 2080',
    note: 'The fee census the book has totalled since ch. 2 — five members, 10,400 rupees filed, the honest mean 2,080 — answered by three terminals on one roster stream.',
  },
  {
    kind: 'heading',
    text: 'The registers and the doorstep to the review',
  },
  {
    kind: 'para',
    text: 'Name the registers. The census serves three of them, and it weights none of them. The Java SE Programmer I exam — the OCA — covers chs 1-6 of this book. That is the platform through the library spine. The Java SE Programmer II exam — the OCP — covers chs 4-8. That is the type machinery through the effective craft. The AP Computer Science A course rides chs 1-4. That is the platform through the type machinery. One book. Three bills of lading. One census that serves all three. The rows are simply weighted differently by each register. The AP course never asks the lost update. The OCP leans on the recognition families and the traps. The OCA asks the constructor order, the close order and the laziness verdicts.',
  },
  {
    kind: 'para',
    text: 'Read the map and notice the double billing. Chs 4-6 sit on two registers at once. The type machinery, the robustness machinery and the library spine are the ground both professional exams price. Chapter 9 stands outside all three. The synthesis is the book’s own unit — billed by no register, serving every one of them. That asymmetry is the honest last word on the book’s shape. The registers price the material. The synthesis prices the understanding. And the reader who owns both can sit any exam the platform’s ecosystem sets. These are the same doorsteps lesson 9.1 named. Backend Engineering’s Spring ecosystem beyond. The JVM’s language family beside. And the shelf’s next book waiting. One map. Learn its lanes.',
  },
  {
    kind: 'figure',
    caption: 'The register map — the book’s nine chapters priced by three exams. The OCA lane spans chs 1-6, the OCP lane spans chs 4-8, the AP CS A lane spans chs 1-4; the bracket marks chs 4-6 as billed on two registers, and ch.9 — the synthesis — stands outside all three, serving each of them.',
    svg: jav92RegisterSvg(),
  },
  {
    kind: 'para',
    text: 'The study method is the one the eight reviews shipped, and this census completes it. One unit per week. One seat per day. The map redrawn on the middle day. The doorstep marked on the last. Walk a chapter’s lessons. Re-run its worked programs on paper. Drill its pinned numbers cold. Rest before the next week begins. The final week is this board. Cover the unit chips. Read each row’s name. Recite its witness from memory. Then uncover the chip and confirm the unit. Twenty-two rows at thirty seconds a row is eleven minutes a day for a week. And at the end of it, the census is not revision any more. It is reflex. You already own the rows. Now own the calendar.',
  },
  {
    kind: 'para',
    text: 'One doorstep remains inside the book. The next lesson is 9.R — the whole-book review, the last lesson of the last chapter. The platform is recited one final time, every witness on one page. The four poles’ provenance is cashed. And the reader is handed to the doors. One door is the server ecosystem of Backend Engineering. There the dependency injection of ch. 8 and the annotations of ch. 5 become a living framework. Another door is the JVM’s modern language family. The third is the shelf’s resumption — the DBMS book, standing at 2 of 10. This census is the review’s drill book. 9.R will ask the rows one last time. And the reader who owns this lesson answers from reflex, not from recall.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The census stands',
    text: 'The book taught nine chapters in thirty-eight lessons. The registers will price that material in three dialects — predict, find, recognize — forever. The census is the standing answer: 8 shapes + 8 traps + 6 families, 22 rows, every row carrying its unit and its pinned witness. Learn the rows, and you do not need the book to pass the registers. Own the walks, and you do not need the rows. Do both, and the platform is yours for a career. That was the point of the whole book. You have carried it well.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The card hands over the two classes. Member holds a static counter, incremented in its constructor. Guide extends Member and prints a second line after its super call. Then come five constructions in roster order: Asha and Esha through the Guide door, Bala, Chetan and Divya through the Member door. What does the console show for the two Guide constructions? And what does count read at the end?',
        options: [
          'guide Asha certified, then member Asha born — the child body prints first — and count ends at 5.',
          'member Asha born only — the Guide body never runs — and count ends at 3.',
          'member Asha born, then guide Asha certified — but count ends at 3, because the Guide constructions dodge the increment.',
          'member Asha born, then guide Asha certified — the super rung first — and count ends at 5: five constructions, one increment each, in the one room.',
          'member Asha born, then guide Asha certified — but each Guide construction pays the increment twice, so count ends at 7.',
        ],
        answer: 3,
        explain: 'Option 3 is the honest walk. The super rung runs the Member body before the Guide body. The compiler inserts the free super(name, fee) call even when none is written. So member Asha born comes before guide Asha certified. And five constructions pay five increments in the one room, landing count at 5. Option 0 reverses the ladder. The child body cannot run before the parent body it extends. Option 1 invents a silent child body — the Guide body runs after the super rung — and drops the two Guide increments. Two errors in one option. Option 2 gets the printing right but invents a dodged increment. The Guide door’s super call walks straight into the one room where the increment lives. Option 4 invents a double increment. A Guide construction is one construction. The super rung is where the increment lives, not an extra fee on top of it.',
      },
      {
        q: 'A Member variable holds a Guide — Member m = new Guide("Asha", 34, "Pune", 2400, 412). The Guide overrides annualFee() to return the 80 percent guide discount. Member’s version returns the filed fee. What does System.out.println(m.annualFee()) print?',
        options: [
          '1,920 — the compiler checks the call against Member, but dispatch prices it on the Guide object on the heap: the override answers.',
          '2,400 — the variable’s declared type is Member, so the parent method answers.',
          '1,920 only after an explicit cast to Guide; through a Member variable the parent method answers.',
          'The program does not compile — a Member variable cannot name a Guide object.',
          '4,800 — the call runs both bodies, parent then child, and the answers add.',
        ],
        answer: 0,
        explain: 'Option 0 states the two-sided law. The declared type decides what COMPILES — annualFee() must exist on Member. The heap object decides what RUNS. So the Guide override answers 1,920, the pinned discount $2,400 \\times 0.8 = 1,920$. Option 1 prices the call by the variable. That is the classic error this card exists to catch. The override replaced the parent plate in the dispatch table the moment it compiled. Option 2 invents a cast requirement. Through a parent variable an override answers directly. A cast is needed only for child-only methods, which annualFee() is not. Option 3 invents a compile failure. A Guide IS-A Member, so the assignment is legal by the substitution the whole inheritance ladder built. Option 4 invents double dispatch. Java runs exactly one version, chosen by the dynamic type. The parent body is replaced, not stacked.',
      },
      {
        q: 'The card declares an ArrayList of Trail and an ArrayList of Member, then prints trails.getClass() == members.getClass(). What does the console show?',
        options: [
          'true — at run time both objects are java.util.ArrayList; the type argument is erased.',
          'false — each list carries its element type into run time.',
          'The program does not compile — == cannot compare two unrelated List references.',
          'true only while both lists are empty; add elements and it prints false.',
          'false — one side is ArrayList and the other is a compiler-generated List-of-Trail class.',
        ],
        answer: 0,
        explain: 'Option 0 is the erasure verdict. Both getClass() calls answer the one raw class java.util.ArrayList. So the Class objects are identical, and == prints true. The element types were compile-time labels, struck through before run time. Option 1 describes reification — the design Java does not use. The runtime carries no memory of the type argument. Option 2 invents a compile error. The comparison is between two Class objects, which is perfectly legal. Option 3 invents state-dependent types. Emptiness changes nothing. The class of a list is settled at construction, not by its contents. Option 4 invents a compiler-generated class per type argument. That is exactly what erasure prevents. There is one ArrayList class, not a family of them.',
      },
      {
        q: 'The tiny walk. The shared counter holds 41. Desk A reads 41, adds one, and writes 42. Desk B — holding the same stale 41 it read before A’s write landed — adds one and writes 42 too. What does the counter hold? And what never arrives?',
        options: [
          '43 — the second write builds on the first, so both increments land.',
          '42 — both desks wrote 42 from the same stale 41: one sign-up is lost, and the honest 43 never arrives.',
          '44 — each desk adds one to the counter it last saw, and the increments double.',
          'The program throws IllegalStateException — the language detects the collision at the second write.',
          'Either 42 or 43 — the outcome is random, so no honest prediction exists.',
        ],
        answer: 1,
        explain: 'Option 1 is the pinned tiny walk. The read-modify-write is three steps, not one. Desk B read the 41 that desk A was about to replace. So B’s write lands 42 over A’s 42. Two sign-ups, one lost, the honest 43 never arrives. Option 0 assumes the writes compose. They do not. The second write clobbers the first; it does not build on it. Option 2 double-counts. Only one increment per desk ever happens, and both desks wrote 42. Option 3 invents language-level collision detection. The race is silent by design — that is precisely the trap. Option 4 is half honest and wholly wrong for this card. Other interleavings can indeed reach 43, which is why the race is dangerous. But the walk as printed — both desks holding 41, both writing 42 — deterministically holds 42. And that is the verdict the register asks for.',
      },
      {
        q: 'The card boxes four ints — Integer a = 100, Integer b = 100, Integer c = 200, Integer d = 200 — then prints a == b and c == d. What do the two lines show?',
        options: [
          'true and true — == on two boxed values always compares the numbers inside.',
          'false and false — == on two references never compares numbers.',
          'true and false — the cache serves −128 to 127, so the two boxed 100s are one shared object, while the two boxed 200s are two distinct objects.',
          'false and true — the cache compiles fresh objects for the small values and shares the large ones.',
          'The program does not compile — == cannot be applied to Integer references.',
        ],
        answer: 2,
        explain: 'Option 2 is the pinned cache verdict. The Integer cache hands back one shared object for every value from −128 to 127. So the two boxed 100s are the same object, and == prints true. 200 stands outside the cache. So the two boxing conversions stamp two distinct objects, and == prints false. Option 0 describes unboxing semantics. If one side of the comparison were the primitive int, the boxed side would unbox and the numbers would compare. Between two Integer references, == is identity, not arithmetic. Option 1 overstates. Within the cache the two references genuinely are one object. So true is not merely possible there — it is guaranteed. Option 3 inverts the cache bounds. The small values are shared; the large values fresh. Option 4 invents a compile error. == is legal on references. It compares identities — which is exactly why the register sets the card on it.',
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
            q: 'The close-order card, cold. A try-with-resources header opens roster.txt (A), then audit.txt (B). The body throws IOException("ledger torn"). On the way out, B’s close throws IOException("log jam"), and A’s close is clean. (a) In which order do the closes run? (b) Which exception does the caller catch, and which role does the other play? (c) How is the second one carried out?',
            solution: [
              'Take the header as the law. Resources are closed in the REVERSE of their creation order. So A then B at creation means B then A at the close. audit.txt’s writer closes first. The roster reader closes second.',
              'So, the body’s throw is the primary. ledger torn is the exception that propagates to the caller’s arm. The body’s story is always the leading one.',
              'Now, B’s close throws on the way out. Because a primary is already in flight, log jam is not lost and not primary. It is attached as a suppressed exception, riding alongside.',
              'Check the close that follows. A’s close runs second and is clean. So no third story is added — one primary, one rider, both preserved.',
              'Hence the caller catches ledger torn, and log jam is carried out by ex.getSuppressed()[0] — the reverse close order and the suppressed rider, both on one card.',
            ],
            answer: 'Closed B then A — the reverse of creation; the caller catches the primary ledger torn; log jam rides alongside as suppressed, carried out by getSuppressed()[0].',
          },
          {
            q: 'The laziness card, cold. The desk writes roster.stream().filter(m -> m.getTier() == \'G\') and stops. No terminal anywhere. (a) What runs when that statement executes? (b) How many passes over the roster happen? (c) What changes when .count() is appended? (d) What does the count answer, and what would the two survivors’ fees total?',
            solution: [
              'Take the fragment exactly as written. A source. One intermediate operation. And no terminal. The pipeline is a recipe — assembled, never cooked.',
              'So, nothing runs: intermediates are lazy, and a filter without a terminal does nothing — the pinned laziness verdict.',
              'Now, append .count(). The terminal is the tap. It pulls the source once, and only then does the filter’s test run — member by member, in one pass.',
              'Check the roster the filter walks: five members, two of tier G — Asha and Esha — so count answers 2.',
              'Hence the verdicts: 0 passes with no terminal, one pass with it. The count is 2. And the two guides’ filed fees total 2,400 + 2,400 = 4,800 — the guides filter of the census.',
            ],
            answer: 'Nothing runs and zero passes happen with no terminal; with .count() appended, one pass runs, count answers 2 (Asha and Esha), and the two guides’ fees total 4,800.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The find-the-bug card. The desk wants Chetan — the one maintenance-tier member — off the roster copy. It writes for (Member m : roster) { if (m.getTier() == \'M\') roster.remove(m); }. (a) Name the trap. (b) Why does the very next iteration throw ConcurrentModificationException? (c) Write the one-line fix. (d) How many members remain, and why does the fixed line not throw?',
            solution: [
              'Take the fragment as the register hands it over: an enhanced for over roster, with a structural remove from the same roster inside the loop body.',
              'So, name the trap: the for-each remove — a standing row of the census’s trap bench, unit ch.6.',
              'Now, why it throws. The enhanced for walks a hidden iterator. That iterator expects the list it was handed. The structural change invalidates it. And the very next hasNext or next ask detects the change and throws ConcurrentModificationException.',
              'Check the fix, one line: roster.removeIf(m -> m.getTier() == \'M\'); — the library’s own door. It removes every match in a single managed pass.',
              'Hence the outcome: Chetan removed, 4 of the 5 members remain, and no exception. removeIf makes its structural changes on its own terms, never under an iterator’s feet.',
            ],
            answer: 'The trap is the for-each remove; the hidden iterator detects the mid-loop structural change and throws on the next ask; the fix is roster.removeIf(m -> m.getTier() == \'M\'); and 4 of 5 members remain.',
          },
          {
            q: 'The constructor-order card, restored to the full doors. Member declares private static int count = 0. Its 6-arg room increments it, and its six fields are assigned there. Guide extends Member. It confers the G tier itself through a 5-fact door, and its body adds leadCount 3. The desk constructs the roster in roster order — Asha and Esha through the Guide door, Bala, Chetan and Divya through the Member door. Each construction prints its rung lines as in Illustration 1. (a) Trace new Guide("Asha", 34, "Pune", 2400, 412) rung by rung, and predict all seven fields of the newborn. (b) Give the console order. (c) What does count read at the end?',
            solution: [
              'Take the ladder in order. The static rung ran once at class load — count set to 0. Asha’s construction then climbs rung by rung, the super rung first.',
              'So, the super call is super("Asha", 34, "Pune", \'G\', 2400, 412). The Guide class confers the guide tier itself. The Member room assigns all six parent fields — name Asha, age 34, city Pune, tier G, fee 2,400, km 412. Then it increments count 0 → 1 and prints member Asha born.',
              'Now, the child rung runs last. The Guide body adds leadCount 3 and prints guide Asha certified. Seven fields on the newborn. The parent half was complete before the child half began.',
              'Check the remaining constructions. Bala, Chetan and Divya walk the plain 6-arg door — count 2, 3, 4. Esha’s Guide door lifts the counter to 5, printing her member line, then her guide line.',
              'Hence the console in order: member Asha born, guide Asha certified, member Bala born, member Chetan born, member Divya born, member Esha born, guide Esha certified. And count reads 5 — one increment per construction, in the one room.',
            ],
            answer: 'Asha’s newborn carries name Asha, age 34, city Pune, tier G, fee 2,400, km 412, leadCount 3 — the six parent fields assigned in the Member room before the Guide body ran. The console prints the two Guide constructions parent-line-first; count ends at 5.',
            figures: [
              {
                caption: 'The constructor-order trace. The ladder for one Guide construction: the static rung once at class load; the super rung (the Member body) first, with the increment; the child rung (the Guide body) last. Beside it, the shared counter’s walk 0 → 5 across the five roster constructions.',
                svg: jav92TraceSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The lost-update card, cold. The shared registration counter holds 41. Desk A in Pune reads 41. Desk B in Nashik reads 41 before A’s write lands. A adds one and writes 42. B adds one and writes 42. (a) Name the three-step census that failed. (b) What does the counter hold, and what happened to the honest 43? (c) Name the two doors that restore honesty, and state the broken counter at scale — the two-desk 1,000-each walk and its honest total.',
            solution: [
              'Take the walk as printed. Read — modify — write: three separate steps. The language never promised that the three-step sequence was atomic. And the two desks interleaved inside it.',
              'So, both desks held the same stale 41. A’s write of 42 landed first. Then B’s write of 42 landed on top of it. The second write clobbers; it does not compose.',
              'Now, the verdict: the counter holds 42; two sign-ups happened; one is lost; the honest 43 never arrives — the pinned tiny walk of the census.',
              'Check the two doors that restore honesty. The lock door: synchronized makes the read-modify-write one indivisible step per desk. So each desk’s 1,000 lands whole, and the total is the honest 2,000. The CAS door: the compare-and-swap write retries when the expected value has moved underneath it. So desk B cannot write 42 over 42 unnoticed.',
              'Hence the card’s lesson. The race is silent — no exception, no log, just a wrong number. That is exactly why the concurrency census bills it as the standing trap. And it is why the two doors are drilled until they are reflex.',
            ],
            answer: 'The failed sequence is the non-atomic read-modify-write; the counter holds 42 with the honest 43 never arriving; the lock door and the CAS door both restore honesty, and at scale the two desks’ 1,000-each totals land as the honest 2,000.',
            figures: [
              {
                caption: 'The lost-update trace. The shared counter sits at 41. Both desks read the same 41, and both write 42. The left strip carries the three-step read → modify → write census. On the right, the honest 43 is struck through — never arriving.',
                svg: jav92LostSvg(),
              },
            ],
          },
          {
            q: 'The census arithmetic, cold. (a) State the census table’s row count and its three bands. (b) The ratings pipeline: give the source, the sum and the average. (c) The whole-roster terminals: give the count, the sum and the mean. (d) Name the register that bills chs 4-8, and the span that is billed on two registers at once.',
            solution: [
              'Take the board band by band: 8 question shapes + 8 find-the-bug traps + 6 recognition families. The census table carries 22 rows, every row with its unit and its pinned witness.',
              'So, the ratings pipeline: the five ratings {4, 5, 4, 5, 3} ride mapToInt, the sum terminal answers 21, and the average is $21 / 5 = 4.2$.',
              'Now, the whole-roster terminals on the five filed fees: count answers 5, sum answers 10,400, and the mean is $10,400 / 5 = 2,080$.',
              'Check the registers. The Java SE Programmer II — the OCP — bills chs 4-8. The OCA bills chs 1-6, and the AP CS A units ride chs 1-4. So the span billed on two registers at once is chs 4-6.',
              'Hence the arithmetic and the map in one recitation. 8 + 8 + 6 = 22 rows; 21 and 4.2 on the ratings pipeline; 5, 10,400 and 2,080 on the whole roster; the OCP over chs 4-8; chs 4-6 double-billed.',
            ],
            answer: '8 + 8 + 6 = 22 rows. The ratings: {4, 5, 4, 5, 3}, sum 21, average 4.2. The whole roster: count 5, sum 10,400, mean 2,080. The OCP bills chs 4-8; the OCA chs 1-6; the AP units chs 1-4 — so chs 4-6 are billed on two registers at once.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 9R part part-jav9R-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE BOOK MAP: the nine chapters as one closing      */
/* map — each bar’s length carries its lesson census (4 / 6 / 4 / 4 /  */
/* 4 / 4 / 5 / 4 / 3 = 38), each bar naming its standing witness;    */
/* the four poles stand beneath as the cornerstones, and the closing  */
/* strip prices the whole census.                                      */
/* ------------------------------------------------------------------ */

function jav9RBookSvg(): string {
  const chapters = [
    { chip: 'ch.1', lessons: 4, title: 'the platform chapter — 4 lessons', w: 'the JVM contract · the file census' },
    { chip: 'ch.2', lessons: 6, title: 'the vocabulary chapter — 6 lessons', w: 'fees 10,400 · the mean 2,080' },
    { chip: 'ch.3', lessons: 4, title: 'the objects chapter — 4 lessons', w: 'the constructor census · five objects' },
    { chip: 'ch.4', lessons: 4, title: 'the type machinery — 4 lessons', w: 'the dispatch 1,920 · trips 6,000 / 7,000' },
    { chip: 'ch.5', lessons: 4, title: 'the robustness machinery — 4 lessons', w: 'refunds 500 / 250 · ratings 21' },
    { chip: 'ch.6', lessons: 4, title: 'the library spine — 4 lessons', w: 'the sorted walk · the guides 4,800' },
    { chip: 'ch.7', lessons: 5, title: 'the concurrency craft — 5 lessons', w: 'the honest 2,000 · the honest 43' },
    { chip: 'ch.8', lessons: 4, title: 'the effective craft — 4 lessons', w: 'itinerary 8,400 / 9,400 · the cache' },
    { chip: 'ch.9', lessons: 3, title: 'the synthesis — 3 lessons', w: 'the strip 52,400' },
  ]
  const poles = [
    { x: 36, name: 'Core Java 12e', role: 'the reference arc' },
    { x: 293, name: 'Thinking in Java 4e', role: 'the WHY pole' },
    { x: 550, name: 'Effective Java 3e', role: 'the idioms' },
    { x: 807, name: 'Java Concurrency in Practice', role: 'the craft' },
  ]
  let s = '<svg viewBox="0 0 1092 508" role="img" aria-label="The book map. Nine chapter bars whose lengths carry the lesson census: chapter 1 the platform chapter, 4 lessons, the JVM contract and the file census; chapter 2 the vocabulary chapter, 6 lessons, the fees 10,400 and the mean 2,080; chapter 3 the objects chapter, 4 lessons, the constructor census and five objects; chapter 4 the type machinery, 4 lessons, the dispatch 1,920 and the trips 6,000 and 7,000; chapter 5 the robustness machinery, 4 lessons, the refunds 500 and 250 and the ratings 21; chapter 6 the library spine, 4 lessons, the sorted walk and the guides 4,800; chapter 7 the concurrency craft, 5 lessons, the honest 2,000 and the honest 43; chapter 8 the effective craft, 4 lessons, the itinerary 8,400 and 9,400 and the cache; chapter 9 the synthesis, 3 lessons, the strip 52,400. Beneath, the four cornerstones: Core Java 12e the reference arc, Thinking in Java 4e the WHY pole, Effective Java 3e the idioms, Java Concurrency in Practice the craft. The closing strip: the book closes at 9 of 9 with 38 lessons, the census 4 plus 6 plus 4 plus 4 plus 4 plus 4 plus 5 plus 4 plus 3, the four-pole home complete.">'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<text x="546" y="26" font-size="13" fill="#64748b" text-anchor="middle">the book map — nine chapters, one closing census, the four poles as cornerstones</text>'
  chapters.forEach((c, i) => {
    const y = 48 + i * 36
    const barW = c.lessons * 95
    s += `<rect x="36" y="${y + 3}" width="46" height="22" rx="5" fill="${i === 8 ? '#059669' : '#2563eb'}"/>`
    s += `<text x="59" y="${y + 18}" font-size="12" fill="#ffffff" text-anchor="middle" font-weight="700">${c.chip}</text>`
    s += `<rect x="90" y="${y}" width="${barW}" height="28" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.0"/>`
    s += `<text x="100" y="${y + 18}" font-size="12" fill="#1e293b">${c.title}</text>`
    s += `<text x="${90 + barW + 12}" y="${y + 18}" font-size="12" fill="#64748b">${c.w}</text>`
  })
  s += '<text x="546" y="384" font-size="12" fill="#64748b" text-anchor="middle">the cornerstones — the book’s provenance, the four poles cashed</text>'
  poles.forEach(p => {
    s += `<rect x="${p.x}" y="392" width="249" height="62" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`
    s += `<text x="${p.x + 124}" y="418" font-size="13" fill="#1e293b" text-anchor="middle" font-weight="700">${p.name}</text>`
    s += `<text x="${p.x + 124}" y="440" font-size="12" fill="#7c3aed" text-anchor="middle">${p.role}</text>`
  })
  s += '<rect x="36" y="466" width="1020" height="28" rx="6" fill="#1e293b"/>'
  s += '<text x="546" y="485" font-size="13" fill="#ffffff" text-anchor="middle">the book closes at 9 of 9 — 38 lessons · 4 + 6 + 4 + 4 + 4 + 4 + 5 + 4 + 3 · the four-pole home complete</text>'
  s += '</g></svg>'
  return s
}

export const blocks9Ra: Block[] = [
  {
    kind: 'heading',
    text: 'The Unit Census — and the Book Closes',
  },
  {
    kind: 'para',
    text: 'Unit 9 is the shortest unit in the book. It is the last one too. Two content lessons plus this **completion review** — the review seat that closes a unit — make three lessons. That count is the **unit census**: the counted recital of a unit’s lessons. Here it is 2 + 1. Lesson 9.1 drew the whole platform on one page. Lesson 9.2 took the craft census at exam level. And this review closes the unit, the chapter and the book itself. Say it out loud: THE BOOK CLOSES HERE. Nine of nine chapters delivered. Thirty-eight lessons written. The four-pole home complete. Who carried every one of those lessons? The Sahyadri Trek Club of Pune — founded 2016, walking its club year 2026. Asha, Bala, Chetan, Divya and Esha walked them, on the three trails Kalsubai, Harishchandragad and Rajgad. The completion review is the book’s own last ritual. It recites the census. It cashes the **provenance** — the record of what a work stood on. It walks the doorsteps. And it closes the covers honestly.',
  },
  {
    kind: 'para',
    text: 'The review runs in five moves. The order is the pedagogy itself. First, the census. The unit’s three lessons and the book’s nine chapters are recited, with every lesson counted. Anything unfamiliar is flagged for one more pass. Second, the provenance. The four poles are cashed — what each ground book gave to the shape of these chapters. Then **the synthesis strip** — the whole book’s most-quoted witnesses summed on one bar — is priced. Third, the unit review proper. Lesson 9.1’s platform is recited. Lesson 9.2’s twenty-two-row craft census is recited. Then the exam craft is drilled, through one worked chain of each shape. A predict-the-output. A find-the-bug. A recognition. Fourth, **the doorsteps** — the roads a finished book opens from its last page. Fifth, the close. The shelf resumes, and the reader walks on. Can you guess why the census comes first? Because you cannot recite what you do not yet hold. Take the five moves in order. Grade yourself honestly at every door.',
  },
  {
    kind: 'para',
    text: 'The **book census** — the counted recital of the whole book — comes first. Count it chapter by chapter. The platform chapter owns 4 lessons. The vocabulary chapter owns 6. The objects chapter owns 4. The type machinery owns 4. The robustness machinery owns 4. The library spine owns 4. The concurrency craft owns 5. The effective craft owns 4. The synthesis owns 3. Now sum the rungs: 4 + 6 + 4 + 4 + 4 + 4 + 5 + 4 + 3 = 38 lessons. Of those, 35 shipped before this chapter’s three. So the book closes at 9 of 9. And it closes complete. No chapter was left part-written. No lesson was skipped. The arc that opened with the JVM contract ends with this review. Every rung between is standing.',
  },
  {
    kind: 'para',
    text: 'Now the world census. Why does it get a census too? Because the book’s numbers were never decoration. Five members carry the club. Asha and Esha are the guides, at 2,400 rupees a year each. Bala and Divya are the trekkers, at 1,800 each. Chetan is the maintenance lead, at 2,000. Add the fees: 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400. The honest mean is 2,080. Three trails carry the roster. Kalsubai stands at 1,646 metres. Harishchandragad stands at 1,422. Rajgad stands at 1,318. Sum the heights: the roster stands at 4,386 metres altogether. Every chapter priced its laws on this world. The first fee ledger used it. The last itinerary used it too. And the close will price the book’s last word on it as well. The world that carried the book is the world the reader now owns.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Recite the book census chapter by chapter',
    steps: [
      'Take the census as the book’s final count. Recite it the way an exam room demands: chapter number, chapter name, lesson count, one standing witness. Only then check any line against the map.',
      'So, the opening rungs. The platform chapter (ch.1, 4 lessons) — the JVM contract, the compiler writing bytecode and the virtual machine reading it, with the file census standing beside it. Then the vocabulary chapter (ch.2, 6 lessons) — the fundamental structures, with the fees 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400 and the honest mean 2,080 pinned on the roster.',
      'Now, the object rungs. The objects chapter (ch.3, 4 lessons) — the constructor census stamping the five roster objects. Then the type machinery (ch.4, 4 lessons) — the dispatch verdict 1,920, and the abstract Trip census: DayTrip 500 × 12 = 6,000 and Expedition 450 × 10 + 2,500 = 7,000.',
      'Check the middle rungs. The robustness machinery (ch.5, 4 lessons) — the refunds 500 and 250, with the day-of-departure refusal, and the ratings 21 with the mean 4.2. Then the library spine (ch.6, 4 lessons) — the sorted walk from Rajgad 1,318 through Harishchandragad 1,422 to Kalsubai 1,646, with the guides filtered at 4,800.',
      'Now, the craft rungs. The concurrency craft (ch.7, 5 lessons) — the honest counter 2,000; the tiny walk from 41 landing 42 / 42 against the honest 43; the Futures merging 6,000 + 7,000 = 13,000. Then the effective craft (ch.8, 4 lessons) — the builder’s 8,400 itinerary with its 9,400 sibling, and the Integer cache from −128 to 127.',
      'Hence the synthesis (ch.9, 3 lessons) — the platform on one page, the craft census of 22 rows, and this completion review. And the census closes: 4 + 6 + 4 + 4 + 4 + 4 + 5 + 4 + 3 = 38 lessons. The book stands complete at 9 of 9.',
    ],
    answer: 'Nine chapters — 4, 6, 4, 4, 4, 4, 5, 4 and 3 lessons — total 38; every chapter carrying its standing witness, from the JVM contract of ch.1 to the synthesis strip of ch.9.',
  },
  {
    kind: 'figure',
    caption: 'The book map: the nine chapters drawn as one closing map. Each bar’s length carries its lesson census — 4 / 6 / 4 / 4 / 4 / 4 / 5 / 4 / 3 = 38. Each bar names its standing witness, from the JVM contract to the synthesis strip. Beneath stand the four cornerstones: Core Java 12e the reference arc, Thinking in Java 4e the WHY pole, Effective Java 3e the idioms, and Java Concurrency in Practice the craft. The closing strip prices the census: the book closes at 9 of 9 with 38 lessons, the four-pole home complete.',
    svg: jav9RBookSvg(),
  },
  {
    kind: 'table',
    caption: 'The book census at a glance — nine chapters, every lesson counted, every standing witness named.',
    head: ['Chapter', 'Lessons', 'The arc it owns', 'The standing witness'],
    rows: [
      ['ch.1 — the platform chapter', '4', 'the JVM contract, the tools, the first program', 'the file census — one public class per file'],
      ['ch.2 — the vocabulary chapter', '6', 'the types, the decisions, the loops, the arrays', 'the fees 10,400 · the mean 2,080'],
      ['ch.3 — the objects chapter', '4', 'classes, constructors, references, encapsulation', 'the constructor census · the five roster objects'],
      ['ch.4 — the type machinery', '4', 'inheritance, interfaces, generics, polymorphism', 'the dispatch 1,920 · the trips 6,000 / 7,000'],
      ['ch.5 — the robustness machinery', '4', 'exceptions, resources, the discipline of failure', 'the refunds 500 / 250 · the ratings 21 / 4.2'],
      ['ch.6 — the library spine', '4', 'the collections and the streams', 'the sorted walk Rajgad 1,318 to Kalsubai 1,646 · the guides 4,800'],
      ['ch.7 — the concurrency craft', '5', 'threads, the memory contract, the executors', 'the honest 2,000 · the honest 43 · the Futures 13,000'],
      ['ch.8 — the effective craft', '4', 'the creation doors, the immutability, the traps', 'the itinerary 8,400 / 9,400 · the cache −128 to 127'],
      ['ch.9 — the synthesis', '3', 'the platform on one page, the craft census, the review', 'the 22-row census · the strip 52,400'],
    ],
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Thirty-eight lessons, one arc',
    text: 'The book’s shape was not an accident of drafting. It was a census kept from the first chapter. The platform chapter opened at four lessons, because the JVM contract, the tools and the first program needed exactly that much room. The vocabulary chapter grew to six, because the fundamental structures — the book’s widest vocabulary — earned the widest chapter. The concurrency craft took five, because the memory contract deserves its own weather. When a chapter closed, its count was banked. When this chapter opened, the ledger read 35 shipped and 3 to write. The completion review is the ledger’s last page. Every count is honoured. None is rounded. In five-year-old words: the book kept a height chart, like the one a teacher marks on the classroom wall. Every chapter stood against it once. Nobody stretched a height. Nobody rounded a number up. The chart says 38, and the chart is honest.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'unit census',
        def: 'The counted recital of a unit’s lessons — here 2 content seats (9.1 the platform on one page, 9.2 the craft census) plus this completion review, 2 + 1 = 3.',
      },
      {
        term: 'book census',
        def: 'The counted recital of the whole book: nine chapters owning 4 + 6 + 4 + 4 + 4 + 4 + 5 + 4 + 3 = 38 lessons, of which 35 shipped before chapter 9’s three.',
      },
      {
        term: 'completion review',
        def: 'The review seat that closes a unit — here it closes the unit, the chapter and the book at once: the census recited, the poles cashed, the doorsteps walked, the close named.',
      },
      {
        term: 'provenance',
        def: 'The record of what a work stood on — for this book, the four ground poles recited at the close: Core Java 12e, Thinking in Java 4e, Effective Java 3e and Java Concurrency in Practice.',
      },
      {
        term: 'the four poles',
        def: 'The book’s four ground books, cashed as provenance: Core Java 12e the reference arc, Thinking in Java 4e the WHY pole, Effective Java 3e the idioms, Java Concurrency in Practice the craft.',
      },
      {
        term: 'the synthesis strip',
        def: 'The whole book’s most-quoted witnesses priced on one bar — the roster, the fees, the discount, the trips, the refunds, the ratings, the counter, the itineraries — twelve counted witnesses summing to the synthesis number 52,400.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'The Four Poles Cashed — the Book’s Provenance',
  },
  {
    kind: 'para',
    text: 'Every lesson in this book stood on four ground books — **the four poles**. The close is the place to say so plainly. Core Java 12e is the reference arc. It tells the platform with a reference’s patience. The chapters on the JVM contract, the fundamental structures and the library spine kept checking their claims against its pages. Thinking in Java 4e is the WHY pole. It gives the reasons beneath the rules — the explanations that turn a syntax fact into a design instinct. The object chapters leaned on it hardest. Effective Java 3e is the idioms pole. It owns the creation doors, the immutability playbook and the pitfalls census. Chapter 8 is its cashing in full. Java Concurrency in Practice is the craft pole. It owns the memory contract, the happens-before rules and the executor discipline. Chapter 7 walked its ground throughout. Four poles. One home. That is the book’s provenance, recited.',
  },
  {
    kind: 'para',
    text: 'The provenance carries a law, and the law deserves its own sentence at the close: the study-never-reproduce discipline. What does it mean? The ground books were read, absorbed and verified — and never copied. Every roster in these thirty-eight lessons is the club’s own. Every program is the club’s own. Every figure, every output, every sentence is the club’s own. The numbers are pinned. The walks are ours. The sentences are ours. So who supplied what? The ground supplied the laws. The world supplied the numbers. The book supplied the join. That is why the synthesis strip can be summed at all. Every witness on it was priced in our own walks first. Then it was checked against the poles.',
  },
  {
    kind: 'para',
    text: 'Which brings the review to the synthesis number. The whole book has most-quoted witnesses — the numbers the chapters reached for again and again. Recite them on one strip: 4,386 the roster; 10,400 and 2,080 the fees; 1,920 the discount; 6,000, 7,000 and 13,000 the trips; 500 and 250 the refunds; 21 and 4.2 the ratings; 2,000 and 43 the counter; 8,400 and 9,400 the itineraries. The next section prices that strip honestly. Twelve counted witnesses. One closing bar. And the sum the pins close on is 52,400. The four poles taught the laws. The strip is what the laws earned on the world.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why provenance is a study skill, not a bibliography',
    text: 'Naming the poles is not decoration. It tells the reader where to go deeper on any rung of the ladder. Need a reference’s patience again? The reference arc is the shelf to reach for. Does the WHY behind a rule itch? The WHY pole answers it. Do the professional idioms matter at work? The idioms pole is the desk book. Has the concurrency craft turned serious? The craft pole is the one to read slowly. In five-year-old words: each pole is a different grown-up you can ask. One knows all the facts. One knows the reasons. One knows the professional habits. One knows the threads. When a question grows too big, you know exactly which door to knock on. The book closes by handing its reader four more doors — one per pole. And the doorsteps section at the end of this review opens them wider.',
  },
]

// ---------------------------------------------------------------------------
// seat 9R part part-jav9R-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE DOORSTEP: the reader standing at the book’s     */
/* edge — the closed Java book at the left, the reader at the          */
/* centre, and the three doors standing open at the right: the Spring  */
/* ecosystem (the DI of 8.1, the annotations of 5.3), the JVM’s        */
/* language family (Kotlin, Groovy, Scala — the same bytecode), and    */
/* the shelf’s next book (the DBMS bank standing).                     */
/* ------------------------------------------------------------------ */

function jav9RDoorSvg(): string {
  const doors = [
    {
      y: 48,
      head: 'door 1 — Backend Engineering · the Spring ecosystem',
      l1: 'the DI of 8.1 cashed into the framework world',
      l2: 'the annotations of 5.3 cashed into the wiring',
      l3: 'the server doorstep — the idioms in production',
    },
    {
      y: 164,
      head: 'door 2 — the JVM’s modern language family',
      l1: 'Kotlin · Groovy · Scala',
      l2: 'the same bytecode — the same platform',
      l3: 'the ch.1 contract carries them all',
    },
    {
      y: 280,
      head: 'door 3 — the shelf’s next book',
      l1: 'the DBMS book waits at 2 of 10',
      l2: 'its ch.3 bank standing — the SKS 7e arc',
      l3: 'the CS shelf continues — the never-stop directive',
    },
  ]
  const targets = [100, 216, 332]
  let s = '<svg viewBox="0 0 1092 400" role="img" aria-label="The doorstep. The closed Java book stands at the left — complete, 9 of 9, 38 lessons, the platform owned. The reader stands beside it. Three doors stand open to the right. Door 1, Backend Engineering and the Spring ecosystem: the dependency injection of 8.1 cashed into the framework world, the annotations of 5.3 cashed into the wiring — the server doorstep, the idioms in production. Door 2, the JVM’s modern language family: Kotlin, Groovy and Scala — the same bytecode, the same platform; the chapter 1 contract carries them all. Door 3, the shelf’s next book: the DBMS book waits at 2 of 10 with its chapter 3 bank standing — the SKS 7e arc — and the CS shelf continues per the never-stop directive.">'
  s += '<defs><marker id="j9rDoorArr" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#64748b"/></marker></defs>'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<text x="546" y="24" font-size="13" fill="#64748b" text-anchor="middle">the doorstep — the reader at the book’s edge, three doors standing open</text>'
  s += '<rect x="36" y="130" width="230" height="140" rx="10" fill="#1e293b"/>'
  s += '<text x="151" y="180" font-size="13" fill="#ffffff" text-anchor="middle" font-weight="700">the Java book</text>'
  s += '<text x="151" y="204" font-size="12" fill="#ffffff" text-anchor="middle">complete — 9 of 9</text>'
  s += '<text x="151" y="224" font-size="12" fill="#ffffff" text-anchor="middle">38 lessons</text>'
  s += '<text x="151" y="244" font-size="12" fill="#ffffff" text-anchor="middle">the platform owned</text>'
  s += '<circle cx="306" cy="172" r="10" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>'
  s += '<rect x="296" y="184" width="20" height="28" rx="8" fill="#2563eb"/>'
  s += '<text x="306" y="232" font-size="12" fill="#64748b" text-anchor="middle">the reader</text>'
  for (let i = 0; i < 3; i++) {
    s += `<line x1="322" y1="200" x2="396" y2="${targets[i]}" stroke="#64748b" stroke-width="1.5" marker-end="url(#j9rDoorArr)"/>`
  }
  doors.forEach(d => {
    s += `<rect x="400" y="${d.y}" width="656" height="104" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`
    s += `<rect x="400" y="${d.y}" width="656" height="30" fill="#2563eb"/>`
    s += `<text x="416" y="${d.y + 21}" font-size="13" fill="#ffffff" font-weight="700">${d.head}</text>`
    s += `<text x="416" y="${d.y + 54}" font-size="12" fill="#334155">${d.l1}</text>`
    s += `<text x="416" y="${d.y + 73}" font-size="12" fill="#334155">${d.l2}</text>`
    s += `<text x="416" y="${d.y + 92}" font-size="12" fill="#059669">${d.l3}</text>`
  })
  s += '</g></svg>'
  return s
}

export const blocks9Rb: Block[] = [
  {
    kind: 'heading',
    text: 'The Synthesis Strip — the Whole Book on One Bar',
  },
  {
    kind: 'para',
    text: 'The strip recites the book’s most-quoted witnesses. Each one arrives with the chapter that priced it. The roster 4,386 is the world census of the opening chapters. It is the three trails summed: 1,646 + 1,422 + 1,318. The fees 10,400, with the honest mean 2,080, are the vocabulary chapter’s ledger. Five annual fees were summed, then averaged. The discount 1,920 is the type machinery’s guide pricing: 2,400 × 0.8. Both guides carry it. Their discounts sum 3,840. The trips 6,000 and 7,000 are the abstract Trip census. The DayTrip is priced at 500 × 12. The Expedition is priced at 450 × 10 + 2,500. Merged, they are 13,000 — the number the concurrency chapter’s Futures carried to their own merge.',
  },
  {
    kind: 'para',
    text: 'The second half of the strip walks the machinery’s later rungs. The refunds 500 and 250 are the robustness census. Cancel eight days out, and the walk refunds 500. Cancel three days out, and it refunds 250. The day-of-departure refusal stands beside them, unpriced. The ratings 21, with the mean 4.2, are the {4, 5, 4, 5, 3} pipeline, summed and averaged. The counter 2,000 and the honest 43 are the concurrency chapter’s twin honesty checks. Two desks sold 1,000 each, for the honest total. And the tiny walk from 41? Its crossed read lands 42 / 42, against the honest 43. The itineraries 8,400 and 9,400 are the effective craft’s builder arithmetic: 500 × 12 + 2,400, and its with-pattern sibling 500 × 14 + 2,400. The immutable’s original stands beside its rebirth.',
  },
  {
    kind: 'para',
    text: 'The strip counts twelve witnesses. Before the sum, the counting has rules worth stating. Rule one: the trips ride merged. Their 6,000 and 7,000 components are pinned in ch.4. But the strip counts their 13,000 merge once. Why? Counting the components AND the merge would price the trips twice. Rule two: the ratings’ mean 4.2 rides as a label, beside the counted 21. It is not a counted term. A fractional star-average is not a rupee, and the strip is honest about units. The fee mean 2,080, by contrast, counts. It is one of the book’s most-quoted witnesses in its own right — the honest average of the five fees. With the rules set, the strip sums. And the sum is the synthesis number: 52,400.',
  },
  {
    kind: 'equation',
    latex: '4386 + 10400 + 2080 + 1920 + 13000 + 500 + 250 + 21 + 2000 + 43 + 8400 + 9400 = 52400',
    note: 'The synthesis strip, read slowly: twelve counted witnesses — the roster, the fees and their mean, the discount, the merged trips, the two refunds, the ratings, the honest counter with its honest 43, and the two itineraries — summing to the book’s closing number, 52,400.',
  },
  {
    kind: 'table',
    caption: 'The strip’s ledger — every counted witness, the chapter that priced it, and the walk that earned it.',
    head: ['The witness', 'The number', 'Priced in', 'The walk that earned it'],
    rows: [
      ['the roster', '4,386', 'chs 1-2 — the world census', 'Kalsubai 1,646 + Harishchandragad 1,422 + Rajgad 1,318'],
      ['the fees', '10,400', 'ch.2 — the structures ledger', '2,400 + 1,800 + 2,000 + 1,800 + 2,400'],
      ['the mean', '2,080', 'ch.2 — the honest average', '10,400 ÷ 5'],
      ['the discount', '1,920', 'ch.4 — the type machinery', 'the guide’s 2,400 × 0.8'],
      ['the trips', '13,000', 'chs 4 and 7 — the census and the merge', 'DayTrip 6,000 + Expedition 7,000'],
      ['the refund', '500', 'ch.5 — the robustness census', 'cancelled 8 days out'],
      ['the refund', '250', 'ch.5 — the robustness census', 'cancelled 3 days out'],
      ['the ratings', '21', 'ch.5 — the pipeline', 'the {4, 5, 4, 5, 3} sum, mean 4.2'],
      ['the counter', '2,000', 'ch.7 — the broken counter', 'two desks × 1,000, the honest total'],
      ['the honest', '43', 'ch.7 — the tiny walk', '41 + 1 + 1; the crossed read lands 42 / 42'],
      ['the itinerary', '8,400', 'ch.8 — the builder', '500 × 12 + 2,400'],
      ['the with-pattern', '9,400', 'ch.8 — the fresh sibling', '500 × 14 + 2,400'],
      ['the strip’s sum', '52,400', 'ch.9 — the synthesis', 'the twelve witnesses, counted once each'],
    ],
  },
  {
    kind: 'heading',
    text: 'The Unit 9 Review — the Platform, the Craft, the Registers',
  },
  {
    kind: 'para',
    text: 'Lesson 9.1 drew the platform on one page. The review recites its arc whole: the JVM contract → the fundamental structures → the objects → the type machinery → the robustness machinery → the library spine → the concurrency craft → the effective craft → the synthesis. Read it as a ladder. The contract of ch.1 rides beneath everything. The structures of ch.2 build on it. The objects of ch.3 wrap the structures in blueprints. The type machinery of ch.4 wires the blueprints together. The robustness machinery of ch.5 arms them against failure. The library spine of ch.6 hands them the collections and the streams. The concurrency craft of ch.7 takes them to many threads. The effective craft of ch.8 teaches them the professional’s choices. And the synthesis of ch.9 gathers all of it for the exam shelf. The disciplines stood beside the arc the whole way. Catch or declare. The reverse close order. The 5 equals laws with the hash law. The five happens-before rules. The creation recipe. Red-green-refactor. Six disciplines, one guard rail.',
  },
  {
    kind: 'para',
    text: 'Lesson 9.2 took the craft census. Twenty-two rows, priced the way **the registers** — the exam lenses the whole book rode — ask them. Every row is drawn from the eight shipped units. Every row carries its witness. The census recites in three batteries. Eight question shapes. Eight planted bugs. Six recognition families. Recite each battery cold. Then the exam craft walks one shape from each.',
  },
  {
    kind: 'list',
    items: [
      'the constructor order (chs 3-4) — the static counter walks to 5, the super rungs first',
      'the dispatch (ch.4) — a Member variable holding a Guide prints 1,920 through the override',
      'the erasure verdict (ch.4) — both lists are java.util.ArrayList at runtime',
      'the close order with the suppressed rider (ch.5) — two resources, closed in reverse',
      'the pipeline laziness (ch.6) — nothing runs until a terminal asks',
      'the lost update (ch.7) — the walk from 41 lands 42 / 42 against the honest 43',
      'the Integer cache (ch.8) — two boxed 100s compare true, two boxed 200s false',
      'the boxed comparison (ch.8) — == reads references on boxes, equals reads values',
    ],
  },
  {
    kind: 'list',
    items: [
      'the empty catch (EJ 77) — the exception caught and dropped without a word',
      'the forgotten close — the resource never returned to the pool',
      'the for-each remove — the ConcurrentModificationException fires mid-walk',
      'the blind Optional get — the empty Optional crashed by demand',
      'the null-returning find — every caller owes a check the type cannot enforce',
      'the mutable key — the map entry lost to a mutated hash code',
      'the exposure bug — the caller’s 4th trail makes the census read 4 where construction pinned 3',
      'the this-escape — the object published before its constructor finishes',
    ],
  },
  {
    kind: 'list',
    items: [
      'override versus overload — the signature decides',
      'checked versus unchecked — the compiler’s quarantine',
      'the O-table — ArrayList get O(1), HashSet contains O(1), TreeMap O(log n)',
      'PECS — producer extends, consumer super',
      'the five happens-before rules — program order, unlock-lock, volatile write-read, start, join',
      'the three concurrent collections — ConcurrentHashMap, CopyOnWriteArrayList, BlockingQueue',
    ],
  },
  {
    kind: 'para',
    text: 'The exam craft closes the unit review with one worked chain of each shape — the three batteries’ methods in miniature. The predict-the-output walks a dispatch bench; the find-the-bug audits an empty catch; the recognition prices the O-table on three club jobs. Walk each chain cold, the way the exam room demands, before reading its verdict.',
  },
  {
    kind: 'algorithm',
    title: 'The exam bench — the dispatch verdict',
    lines: [
      { code: 'class Member {', note: 'the roster’s base class — one field, one read.' },
      { code: '  private int fee;', note: 'the annual fee, whole rupees — the value world.' },
      { code: '  Member(int fee) { this.fee = fee; }', note: 'the full door — one parameter, one assignment.' },
      { code: '  int fee() { return fee; }', note: 'the base read — what the base class promises.' },
      { code: '}', note: '' },
      { code: 'class Guide extends Member {', note: 'the guide — a Member, plus the guide’s own law.' },
      { code: '  Guide(int fee) { super(fee); }', note: 'the super rung: the base constructor runs first.' },
      { code: '  @Override', note: 'the annotation discipline of 5.3 — the override declared, not implied.' },
      { code: '  int fee() { return super.fee() * 4 / 5; }', note: 'the guide discount: 4 ÷ 5 — the same 0.8 the census pinned.' },
      { code: '}', note: '' },
      { code: 'Member m = new Guide(2400);', note: 'THE BENCH: a Member variable, a Guide object — the dispatch question itself.' },
      { code: 'System.out.println(m.fee());', note: 'predict the line before the chain walks it.' },
    ],
    note: 'The override applies the guide discount — the 2,400 × 0.8 of ch.4, priced here as integer arithmetic: 2,400 × 4 ÷ 5. The variable’s type decides what compiles. The object’s type decides what runs.',
  },
  {
    kind: 'list',
    items: [
      'Take the bench cold. Read the declaration first — a Member variable. Read the construction second — a Guide object built on 2,400. Predict the printed line before walking any rule.',
      'So, the compile-time check rides the declared type. The call m.fee() must exist on Member. It does — the base class promises the read.',
      'Now, the runtime dispatch rides the object. The object is a Guide, and Guide overrides the read, so the override runs. super.fee() reads the base 2,400, and the discount applies: 2,400 × 4 ÷ 5 = 1,920.',
      'Check the arithmetic against the pin: the guide discount is 2,400 × 0.8 = 1,920. Both guides of the roster carry the same number, their discounts summing 3,840.',
      'Hence the printed line is 1920. That is the dispatch verdict: a Member variable holding a Guide prices the fee through the override, never the base read.',
    ],
  },
  {
    kind: 'para',
    text: 'How is the find-the-bug shape won? By naming laws, not by staring at characters. The planted snippet below breaks one law in one line. And it compiles — which is exactly what makes it an exam plant. The law is the empty catch. Effective Java’s item 77 names it: the ignored exception. A failure caught and dropped leaves the program running in a state nobody understands.',
  },
  {
    kind: 'algorithm',
    title: 'The exam bench — the empty catch',
    lines: [
      { code: 'void store(Roster roster) {', note: 'the roster store — writing the roster file.' },
      { code: '  try {', note: 'the guarded block: the write can fail, and the signature knows it.' },
      { code: '    writer.write(roster.lines());', note: 'the five roster lines, handed to the writer — the 5-line roster file of ch.5.' },
      { code: '  } catch (IOException e) {', note: 'the failure arrives — and the block below is empty.' },
      { code: '  }', note: 'THE BUG: caught and dropped — the exception vanishes without a word.' },
      { code: '  System.out.println("stored " + roster.size());', note: 'the success line prints anyway — the program reports a store that may never have happened.' },
      { code: '}', note: '' },
    ],
    note: 'The empty catch is the EJ 77 plant. The exception is caught and ignored. The failure is swallowed whole. The fix is the item’s own sentence: never ignore an exception. At minimum, log it. Honestly, handle the failure or declare it up the chain — so a caller who can fix it sees it.',
  },
  {
    kind: 'list',
    items: [
      'Take the snippet as the exam prints it. A store method. A guarded write. A catch with nothing inside it. And a success line that prints regardless.',
      'So, name the broken law. The exception discipline of ch.5 — catch or declare — is obeyed to the letter and betrayed in spirit. The catch exists. But its block is empty.',
      'Now, price the symptom honestly. The write fails. The IOException is caught and dropped. The line prints stored 5. The program continues in a state nobody understands, reporting a store that may never have happened.',
      'Check the fix, one line: never ignore an exception. At minimum, the catch logs the failure. The honest repair handles it or declares it up the chain, where a caller who can respond sees it.',
      'Hence the audit. The law is named. The plant is the empty block. The repair gives the failure a voice. The exam’s favourite version of this bug is exactly this silence.',
    ],
  },
  {
    kind: 'para',
    text: 'The recognition shape prices doors. The library spine’s O-table is its standing bench. Three club jobs. Three structures. Three complexity verdicts. The chain below prices all three at exam speed. And the sorted walk of ch.6 stands as the third job’s own witness.',
  },
  {
    kind: 'list',
    items: [
      'Take the three jobs as they arrive. Look up the fifth roster row by its position. Ask whether Asha is on the roster. Keep the three trails sorted by altitude at all times.',
      'So, job one is an index read. The ArrayList answers get in constant time, O(1). An index is exactly what an array-backed list is built to serve.',
      'Now, job two is a membership test. The HashSet answers contains at O(1). The hash leads straight to the bucket — no walk required.',
      'Check job three against the library spine’s own witness. The sorted walk ran Rajgad 1,318 first to Kalsubai 1,646 last. The TreeMap keeps that order at O(log n) per put, with firstKey and lastKey reading the ends.',
      'Hence the O-table recited: ArrayList get O(1), HashSet contains O(1), TreeMap O(log n). Three doors. Three jobs. The recognition shape is answered before it is asked.',
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The registers, named for the whole book',
    text: 'The Java SE Programmer I — the OCA — covers chs 1-6. That is the platform, the vocabulary, the objects, the type machinery, the robustness machinery and the library spine. The Java SE Programmer II — the OCP — covers chs 4-8: the type machinery through the effective craft. The AP CS A units ride chs 1-4. The standing shapes the whole book drilled are the registers’ recurring plants. The constructor order. The dispatch. The erasure verdict. The close order with the suppressed rider. The pipeline laziness. The lost update. The Integer cache. The boxed comparison. In five-year-old words: the registers are exam rooms, and each room keeps a list of chapters it asks about. Before you walk into a room, check its list. This completion review is the last rehearsal before the exam shelf.',
  },
  {
    kind: 'heading',
    text: 'The Doorsteps — Three Roads from the Last Page',
  },
  {
    kind: 'para',
    text: 'The book’s last content lessons named their doorsteps. The review walks them one by one. The first door is Backend Engineering’s Spring ecosystem. That is the framework world where the server craft lives. Two of the book’s own lessons cash directly into it. The first is the dependency-injection verdict of 8.1: a class receives its resources as parameters, rather than reaching out to build its own. In the framework, that idea becomes the whole architecture — the container wires the objects together. The second is the annotation discipline of 5.3: metadata the compiler and the tools read. In the framework, annotations become the wiring itself. The framework reads annotated fields and methods. It assembles the application from them. Own those two lessons, and you already speak the framework’s grammar.',
  },
  {
    kind: 'para',
    text: 'The second door is the JVM’s modern language family: Kotlin, Groovy and Scala. Three languages. And here is the quiet trick: all three compile to the same bytecode the reader has been writing since ch.1. The same platform. The same virtual machine contract. The same library spine. A Kotlin class can call the club’s Java classes. A Groovy script rides the same jars. The family’s compilers target the same class files. Groovy has already crossed the reader’s path once. The Gradle build scripts of ch.8’s ecosystem tour were written in the Groovy DSL, with the Kotlin DSL standing beside it. So what does the language family door cost to open? Nothing. The platform is already owned.',
  },
  {
    kind: 'para',
    text: 'The third door is the shelf’s own next book. The DBMS book waits at 2 of 10. Its ch.3 bank is standing — the **SKS 7e arc**, the DBMS book’s standing ground. And the CS shelf’s remaining planned books continue per the standing **never-stop directive**: the shelf does not stop when a book closes; it takes the next volume down. Notice what does not happen when this book closes. The shelf does not end. Only one lane of it ends. The next section takes the close itself. The shelf resumes. And the reader’s **hand-off** — the book’s last act of teaching — is named in three hands.',
  },
  {
    kind: 'figure',
    caption: 'The doorstep: the reader stands at the book’s edge. At the left, the closed Java book — complete, 9 of 9, 38 lessons, the platform owned. At the right, three doors stand open. Door one: Backend Engineering’s Spring ecosystem — the DI of 8.1 cashed into the framework, the annotations of 5.3 cashed into the wiring. Door two: the JVM’s modern language family — Kotlin, Groovy, Scala — the same bytecode, the same platform. Door three: the shelf’s next book — the DBMS volume waiting at 2 of 10 with its ch.3 bank standing.',
    svg: jav9RDoorSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk the doorsteps and choose a road',
    steps: [
      'Take the doorsteps the way the club takes a fork in a trail. Stand at the marker. Read all three boards. Then choose with the season — the reader’s season — in mind.',
      'So, board one, the server doorstep: Backend Engineering’s Spring ecosystem. The dependency-injection verdict of 8.1 is cashed into the framework. The annotation discipline of 5.3 is cashed into the wiring. This is the road where the book’s idioms meet production soonest. The creation doors, the immutability playbook and the test discipline are the framework world’s daily bread.',
      'Now, board two, the language doorstep: Kotlin, Groovy and Scala — the same bytecode, the same platform. This is the road for a reader who wants new syntax on old foundations. The JVM contract of ch.1 carries every language in the family. So nothing owned is lost by walking through it.',
      'Check board three, the shelf doorstep: the DBMS book waiting at 2 of 10 with its ch.3 bank standing. This is the road for a reader who wants breadth next. And it is the data layer the server doorstep will eventually need anyway.',
      'Hence the choice, priced honestly. The server doorstep goes first — the idioms of ch.8 are production-shaped, and the framework world pays the book’s craft back soonest. The language family is ridden whenever it calls. The shelf’s next book waits in reserve. Three roads. One reader. And none of them closed.',
    ],
    answer: 'Three doors — the Spring ecosystem (the DI of 8.1, the annotations of 5.3), the JVM language family (Kotlin, Groovy, Scala — the same bytecode), and the shelf’s next book (the DBMS volume at 2 of 10 with its ch.3 bank standing); the honest first road is the server doorstep, where the book’s idioms meet production soonest.',
  },
]

// ---------------------------------------------------------------------------
// seat 9R part part-jav9R-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Solution figure — THE SYNTHESIS STRIP: the book’s twelve counted   */
/* witnesses on one contiguous bar — the roster, the fees and their    */
/* mean, the discount, the merged trips, the two refunds, the        */
/* ratings, the counter and the honest 43, the two itineraries —      */
/* with the chapter chips beneath and the sum 52,400 on the closing   */
/* bar.                                                                */
/* ------------------------------------------------------------------ */

function jav9RStripSvg(): string {
  const cells = [
    { v: '4,386', n: 'roster', s: 'in metres', c: '#2563eb', ch: 'chs 1-2' },
    { v: '10,400', n: 'fees', s: 'five fees', c: '#2563eb', ch: 'ch.2' },
    { v: '2,080', n: 'mean', s: '10,400 ÷ 5', c: '#2563eb', ch: 'ch.2' },
    { v: '1,920', n: 'discount', s: '2,400 × 0.8', c: '#7c3aed', ch: 'ch.4' },
    { v: '13,000', n: 'trips', s: 'the merge', c: '#7c3aed', ch: 'ch.4 + 7' },
    { v: '500', n: 'refund', s: '8 days out', c: '#d97706', ch: 'ch.5' },
    { v: '250', n: 'refund', s: '3 days out', c: '#d97706', ch: 'ch.5' },
    { v: '21', n: 'ratings', s: 'mean 4.2', c: '#d97706', ch: 'ch.5' },
    { v: '2,000', n: 'counter', s: 'two desks', c: '#dc2626', ch: 'ch.7' },
    { v: '43', n: 'honest', s: 'one lost', c: '#dc2626', ch: 'ch.7' },
    { v: '8,400', n: 'itinerary', s: 'the builder', c: '#059669', ch: 'ch.8' },
    { v: '9,400', n: 'with-pattern', s: '14 seats', c: '#059669', ch: 'ch.8' },
  ]
  let s = '<svg viewBox="0 0 1160 264" role="img" aria-label="The synthesis strip: the book’s twelve counted witnesses on one bar. The roster 4,386 in metres; the fees 10,400, five fees; the mean 2,080, ten thousand four hundred divided by 5; the discount 1,920, two thousand four hundred times 0.8; the trips 13,000, the merge of the 6,000 DayTrip and the 7,000 Expedition; the refund 500, eight days out; the refund 250, three days out; the ratings 21, mean 4.2; the counter 2,000, two desks; the honest 43, one lost; the itinerary 8,400, the builder; the with-pattern 9,400, fourteen seats. Chapter chips beneath: chapters 1-2, chapter 2, chapter 2, chapter 4, chapters 4 and 7, chapter 5, chapter 5, chapter 5, chapter 7, chapter 7, chapter 8, chapter 8. The closing bar: the strip’s sum — 4,386 plus 10,400 plus 2,080 plus 1,920 plus 13,000 plus 500 plus 250 plus 21 plus 2,000 plus 43 plus 8,400 plus 9,400 equals 52,400. The ratings’ mean 4.2 rides beside the counted 21; the trips ride merged at 13,000, their 6,000 and 7,000 the chapter 4 components.">'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<text x="580" y="24" font-size="13" fill="#64748b" text-anchor="middle">the synthesis strip — the book’s twelve counted witnesses on one bar</text>'
  for (let i = 0; i < 12; i++) {
    const x = 40 + i * 90
    const cell = cells[i]
    s += `<rect x="${x}" y="48" width="90" height="96" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.0"/>`
    s += `<rect x="${x}" y="48" width="90" height="8" fill="${cell.c}"/>`
    s += `<text x="${x + 45}" y="82" font-size="13" fill="#1e293b" text-anchor="middle" font-weight="700">${cell.v}</text>`
    s += `<text x="${x + 45}" y="102" font-size="12" fill="#334155" text-anchor="middle">${cell.n}</text>`
    s += `<text x="${x + 45}" y="122" font-size="12" fill="#64748b" text-anchor="middle">${cell.s}</text>`
    s += `<text x="${x + 45}" y="168" font-size="12" fill="#64748b" text-anchor="middle">${cell.ch}</text>`
  }
  s += '<rect x="40" y="188" width="1080" height="36" rx="8" fill="#1e293b"/>'
  s += '<text x="580" y="211" font-size="13" fill="#ffffff" text-anchor="middle" font-weight="700">the strip’s sum — 4,386 + 10,400 + 2,080 + 1,920 + 13,000 + 500 + 250 + 21 + 2,000 + 43 + 8,400 + 9,400 = 52,400</text>'
  s += '<text x="580" y="250" font-size="12" fill="#64748b" text-anchor="middle">the ratings’ mean 4.2 rides beside the counted 21 · the trips ride merged at 13,000, their 6,000 and 7,000 the chapter 4 components</text>'
  s += '</g></svg>'
  return s
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE EXAM-CRAFT CLOSE: the three worked shapes     */
/* (recognition / predict-the-output / find-the-bug), each with its   */
/* method and its standing plants, and the register bar beneath.      */
/* ------------------------------------------------------------------ */

function jav9RCraftSvg(): string {
  const panels = [
    {
      x: 24,
      title: 'Recognition — name the family',
      lines: [
        'the O-table: ArrayList get O(1)',
        'HashSet contains O(1) · TreeMap O(log n)',
        'override vs overload · checked vs unchecked',
        'PECS — producer extends, consumer super',
        'the five happens-before rules',
        'the three concurrent collections',
      ],
    },
    {
      x: 352,
      title: 'Predict the output — walk every line',
      lines: [
        'the constructor order: the static',
        'counter to 5, the super rungs first',
        'the dispatch: a Guide in a Member — 1,920',
        'the cache: two 100s true · two 200s false',
        'the close order: reverse, the suppressed rider',
        'the laziness: nothing runs until asked',
      ],
    },
    {
      x: 680,
      title: 'Find the bug — name the law',
      lines: [
        'the empty catch (EJ 77) — give it a voice',
        'the forgotten close — try-with-resources',
        'the for-each remove — the CME fires',
        'the exposure: 3 + 1 = 4 — copy both doors',
        'the null-returning find — the Optional door',
        'the this-escape — publish after birth',
      ],
    },
  ]
  let s = '<svg viewBox="0 0 1012 250" role="img" aria-label="The exam-craft close: three worked shapes. Recognition — name the family: the O-table with ArrayList get O(1), HashSet contains O(1), TreeMap O(log n); override versus overload; checked versus unchecked; PECS; the five happens-before rules; the three concurrent collections. Predict the output — walk every line: the constructor order, the static counter to 5 with the super rungs first; the dispatch, a Guide in a Member printing 1,920; the cache, two 100s true and two 200s false; the close order, reverse with the suppressed rider; the laziness, nothing runs until asked. Find the bug — name the law: the empty catch, EJ 77; the forgotten close; the for-each remove with the ConcurrentModificationException; the exposure, 3 plus 1 equals 4; the null-returning find; the this-escape. The register bar: the Java SE Programmer I, the OCA, chapters 1-6; the Programmer II, the OCP, chapters 4-8; the AP CS A units, chapters 1-4.">'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<text x="506" y="24" font-size="13" fill="#64748b" text-anchor="middle">the exam-craft close — the three shapes the book drilled</text>'
  panels.forEach(p => {
    s += `<rect x="${p.x}" y="44" width="308" height="160" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`
    s += `<text x="${p.x + 12}" y="68" font-size="13" fill="#2563eb" font-weight="700">${p.title}</text>`
    s += `<line x1="${p.x + 12}" y1="78" x2="${p.x + 296}" y2="78" stroke="#2563eb" stroke-width="1.5"/>`
    p.lines.forEach((line, i) => {
      s += `<text x="${p.x + 12}" y="${96 + i * 18}" font-size="12" fill="#334155">${line}</text>`
    })
  })
  s += '<rect x="24" y="218" width="964" height="24" rx="6" fill="#1e293b"/>'
  s += '<text x="506" y="235" font-size="13" fill="#ffffff" text-anchor="middle">the registers — Programmer I (the OCA) chs 1-6 · Programmer II (the OCP) chs 4-8 · AP CS A chs 1-4</text>'
  s += '</g></svg>'
  return s
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE SHELF AT THE CLOSE: the Java book standing    */
/* complete (9 of 9, 38 lessons), the DBMS book waiting at 2 of 10    */
/* with its ch.3 bank standing (the SKS 7e arc), the CS shelf’s        */
/* planned spines continuing per the never-stop directive, and the    */
/* reader’s three hands priced on the closing bar.                     */
/* ------------------------------------------------------------------ */

function jav9RShelfSvg(): string {
  let s = '<svg viewBox="0 0 1012 284" role="img" aria-label="The shelf at the close. On the shelf board stand three stations. The Java book, complete: 9 of 9, 38 lessons, the four-pole home, the platform owned. The DBMS book, waiting: 2 of 10, the SKS 7e arc, its chapter 3 bank standing — a bookmark marks where it paused. The CS shelf continues: the remaining planned spines per the standing never-stop directive. The closing bar: the reader’s hand-off — the server doorstep, the idioms in production, and the next book.">'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<text x="506" y="24" font-size="13" fill="#64748b" text-anchor="middle">the shelf at the close — one book complete, the shelf resumes</text>'
  s += '<rect x="36" y="210" width="940" height="6" fill="#334155"/>'
  s += '<rect x="60" y="70" width="270" height="140" rx="4" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>'
  s += '<rect x="76" y="84" width="92" height="20" rx="5" fill="#059669"/>'
  s += '<text x="122" y="98" font-size="12" fill="#ffffff" text-anchor="middle" font-weight="700">complete</text>'
  s += '<text x="76" y="126" font-size="13" fill="#1e293b" font-weight="700">the Java book</text>'
  s += '<text x="76" y="148" font-size="12" fill="#334155">9 of 9 · 38 lessons</text>'
  s += '<text x="76" y="166" font-size="12" fill="#334155">the four-pole home</text>'
  s += '<text x="76" y="184" font-size="12" fill="#334155">the platform owned</text>'
  s += '<rect x="372" y="88" width="270" height="122" rx="4" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>'
  s += '<rect x="388" y="100" width="76" height="20" rx="5" fill="#d97706"/>'
  s += '<text x="426" y="114" font-size="12" fill="#ffffff" text-anchor="middle" font-weight="700">waiting</text>'
  s += '<text x="388" y="142" font-size="13" fill="#1e293b" font-weight="700">the DBMS book</text>'
  s += '<text x="388" y="162" font-size="12" fill="#334155">2 of 10 · the SKS 7e arc</text>'
  s += '<text x="388" y="180" font-size="12" fill="#334155">its ch.3 bank standing</text>'
  s += '<rect x="606" y="76" width="14" height="26" fill="#dc2626"/>'
  for (let i = 0; i < 5; i++) {
    s += `<rect x="${684 + i * 22}" y="100" width="18" height="110" rx="2" fill="#94a3b8" stroke="#64748b" stroke-width="1.0"/>`
  }
  s += '<rect x="798" y="100" width="170" height="110" rx="6" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>'
  s += '<text x="883" y="128" font-size="12" fill="#1e293b" text-anchor="middle" font-weight="700">the CS shelf</text>'
  s += '<text x="883" y="150" font-size="12" fill="#334155" text-anchor="middle">continues per the</text>'
  s += '<text x="883" y="170" font-size="12" fill="#334155" text-anchor="middle">never-stop directive</text>'
  s += '<rect x="36" y="240" width="940" height="28" rx="6" fill="#1e293b"/>'
  s += '<text x="506" y="259" font-size="13" fill="#ffffff" text-anchor="middle">the reader’s hand-off — the server doorstep · the idioms in production · the next book</text>'
  s += '</g></svg>'
  return s
}

export const blocks9Rc: Block[] = [
  {
    kind: 'heading',
    text: 'The Close — the Shelf Resumes, the Reader Walks On',
  },
  {
    kind: 'para',
    text: 'The book closes. And the shelf resumes. The owner directive that opened this lane paused the DBMS book at 2 of 10. Its ch.3 bank is standing — the SKS 7e arc. The Java book now returns the shelf to it. The database chapters wait exactly where they stood. The bank is intact. The resumption is a matter of schedule, not repair. And the CS shelf’s remaining planned books continue per the standing never-stop directive. What does the shelf do when a book closes? It does not stop. It takes the next volume down. This book was the shelf’s most urgent lane. It is now its most recently finished one.',
  },
  {
    kind: 'para',
    text: 'The reader’s hand-off is named in three hands. The close states them plainly. The first hand is the server doorstep: Backend Engineering’s Spring ecosystem. There, the dependency-injection verdict and the annotation discipline become a working framework. That is the road the review priced first. The second hand is the idioms in production. The creation doors, the immutability playbook, the pitfalls census and the test discipline of ch.8 — carried into real code. That is the craft that marks a professional, used where professionals use it. The third hand is the next book: the shelf’s own resumption. The DBMS volume, with its ch.3 bank standing. Why? Because the engineer who owns the platform needs the data layer beside it. Three hands, one hand-off. The book ends by handing the reader onward — not inward.',
  },
  {
    kind: 'para',
    text: 'And the book’s last word is priced on the world that carried it. Thirty-eight lessons walked the Sahyadri Trek Club of Pune — founded 2016, club year 2026 — through the platform. Five members, and their fees 10,400 with the mean 2,080. Three trails, standing 4,386 metres altogether. Refunds honoured at 500 and 250. Ratings summed to 21, with the mean 4.2. A counter that reached its honest 2,000 only through discipline. And its honest 43 only when the interleaving was kind. Itineraries built at 8,400 and reborn at 9,400. The synthesis strip sums the witnesses at 52,400. That sum is the last word in one number. Every figure in these pages was earned on a world the reader now owns. The book closes as it opened — on the club, on the trail, on the honest ledger. The door is open. Walk on.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The close’s three hands',
    text: 'Ask what a finished textbook owes its reader. The answer is three things: a road, a craft and a next book. The road is the server doorstep — the Spring ecosystem, where the DI of 8.1 and the annotations of 5.3 become a working framework. The craft is the idioms in production — ch.8’s playbook carried into real code, policed by the test discipline. The next book is the shelf’s own resumption — the DBMS volume at 2 of 10, its ch.3 bank standing. In five-year-old words: a good bedtime story ends by pointing at tomorrow. It hands you the toy box. It shows you how to play well. And it tells you which story comes next. A book that closes without handing its reader onward has not closed. It has stopped. This one hands off.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'the doorstep',
        def: 'The road a finished book opens — here three: Backend Engineering’s Spring ecosystem, the JVM’s modern language family, and the shelf’s next book.',
      },
      {
        term: 'the registers',
        def: 'The exam lenses the whole book rode: the Java SE Programmer I (the OCA) covering chs 1-6, the Programmer II (the OCP) covering chs 4-8, and the AP CS A units riding chs 1-4.',
      },
      {
        term: 'the never-stop directive',
        def: 'The standing owner rule that the CS shelf’s remaining planned books continue when a lane closes — the shelf resumes rather than rests.',
      },
      {
        term: 'the hand-off',
        def: 'The close’s three hands: the server doorstep, the idioms in production, and the next book — the book’s last act of teaching.',
      },
      {
        term: 'the SKS 7e arc',
        def: 'The DBMS book’s standing ground — the volume waiting at 2 of 10 on this shelf, its ch.3 bank standing when this book closes.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'The census is recited. The poles are cashed. The strip is summed. The doorsteps are walked. And the close is named. The quiz below checks the whole book’s spine. Take it cold. Let the misses name the chapter to reopen. The exercises are the final review bar. Three sets span every chapter of the book. Each solution is a worked chain. After them, the covers close — 9 of 9, 38 lessons, the four-pole home complete.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'This lesson is the book’s last. State the unit census and the book census it closes.',
        options: [
          'Unit 9 is 2 content seats plus this review — 3 lessons — and the book closes at 9 of 9, but with 37 lessons: the census runs 4 + 6 + 4 + 4 + 4 + 4 + 5 + 4 + 2, the synthesis chapter carrying only 2.',
          'Unit 9 is 2 content seats plus this review — 3 lessons; the book closes at 9 of 9 with 38 lessons, the census 4 + 6 + 4 + 4 + 4 + 4 + 5 + 4 + 3 — of which 35 shipped before this chapter’s three.',
          'Unit 9 is 3 content seats plus this review — 4 lessons; the book closes at 9 of 9 with 39 lessons, the census gaining a lesson at the synthesis chapter’s expense.',
          'Unit 9 is 2 content seats plus this review — 3 lessons; the book does not close here — it stands at 8 of 9 with 35 lessons shipped, chapter 9 still to deliver its review.',
          'Unit 9 is 2 content seats plus this review — 3 lessons; the book closes at 9 of 9 with 38 lessons — but the census runs 4 + 6 + 4 + 4 + 4 + 4 + 4 + 5 + 3, the concurrency craft carrying 4 and the effective craft 5.',
        ],
        answer: 1,
        explain: 'Option 1 is the pinned census. The unit is 2 + 1 = 3 lessons. The book closes at 9 of 9 with 38 lessons — 4 + 6 + 4 + 4 + 4 + 4 + 5 + 4 + 3. And 35 of them shipped before this chapter’s three. Option 0 undercounts the synthesis chapter at 2 lessons and lands a 37-lesson book. The synthesis owns 3. Option 2 invents a third content seat and a 39th lesson no chapter claims. Option 3 refuses the close — 35 was the pre-chapter-9 count, and this review is the 38th lesson itself. Option 4 keeps the total but swaps the rungs: the concurrency craft owns 5 lessons and the effective craft 4, not the other way round.',
      },
      {
        q: 'The close recites the book’s provenance. Which pairing of the four poles is the honest one?',
        options: [
          'Core Java 12e the WHY pole; Thinking in Java 4e the reference arc; Effective Java 3e the craft; Java Concurrency in Practice the idioms.',
          'Core Java 12e the reference arc; Thinking in Java 4e the WHY pole; Effective Java 3e the craft; Java Concurrency in Practice the idioms.',
          'Core Java 12e the reference arc; Thinking in Java 4e the WHY pole; Effective Java 3e the idioms; Java Concurrency in Practice the craft.',
          'Thinking in Java 4e the reference arc; Core Java 12e the idioms; Effective Java 3e the WHY pole; Java Concurrency in Practice the craft.',
          'The four poles are the four review lessons of the book’s even chapters — one pole per review, the provenance a unit census.',
        ],
        answer: 2,
        explain: 'Option 2 is the pinned provenance. Core Java 12e the reference arc. Thinking in Java 4e the WHY pole. Effective Java 3e the idioms. Java Concurrency in Practice the craft. Option 0 swaps both pairs — the reference arc and the WHY pole trade places, and so do the idioms and the craft. Option 1 gets the first pair right and swaps the second: Effective Java 3e is the idioms pole and Java Concurrency in Practice the craft pole — chapter 8 cashed the former, chapter 7 the latter. Option 3 scrambles all four roles at once. Option 4 mistakes the poles for lessons. They are the four ground books the whole house stood on, not units of this book.',
      },
      {
        q: 'The synthesis strip prices the book’s most-quoted witnesses on one bar. Which report is the honest one?',
        options: [
          'The strip’s witnesses sum 50,320 — the roster 4,386, the fees 10,400, the discount 1,920, the merged trips 13,000, the refunds 500 and 250, the ratings 21, the counter 2,000, the honest 43, the itineraries 8,400 and 9,400 — with the fee mean 2,080 excluded as a derived number.',
          'The strip sums 52,400, counting the ratings’ mean 4.2 in the place of the fee mean 2,080 — the two means trade places and the total still holds.',
          'The strip’s twelve counted witnesses sum 52,400 — the roster 4,386; the fees 10,400 with their mean 2,080; the discount 1,920; the trips merged at 13,000, their 6,000 and 7,000 riding as components; the refunds 500 and 250; the ratings 21, the mean 4.2 riding as a label; the counter 2,000 with the honest 43; the itineraries 8,400 and 9,400.',
          'The strip sums 65,400 — the trips counted twice, once as their 6,000 and 7,000 components and once more merged as 13,000, every other witness counted once.',
          'The strip sums 43,000 — the with-pattern sibling 9,400 left off the bar, because only the builder’s original itinerary is a witness the book quotes.',
        ],
        answer: 2,
        explain: 'Option 2 is the pinned strip. Twelve counted witnesses — 4,386 + 10,400 + 2,080 + 1,920 + 13,000 + 500 + 250 + 21 + 2,000 + 43 + 8,400 + 9,400 = 52,400 — with the trips merged (their components 6,000 and 7,000 pinned in ch.4) and the ratings’ mean 4.2 riding beside the counted 21 as a label. Option 0 excludes the fee mean 2,080 and lands 50,320. But the mean is one of the book’s most-quoted witnesses, and the pin counts it. Option 1 cannot trade the means: dropping the counted 2,080 and adding the label 4.2 lands 50,324.2, not 52,400. Option 3 double-prices the trips — 13,000 already is the 6,000 + 7,000 merge, so counting both adds 13,000 twice and lands 65,400. Option 4 drops the with-pattern sibling — the 9,400 fresh itinerary is a pinned witness of ch.8, the immutable’s change ritual, and the strip without it sums 43,000.',
      },
      {
        q: 'The book hands its reader to the doorsteps. Which statement is the honest doorstep census?',
        options: [
          'Backend Engineering’s Spring ecosystem — the dependency-injection verdict of 8.1 cashed into the framework world, the annotation discipline of 5.3 cashed into the wiring — and the JVM’s modern language family: Kotlin, Groovy and Scala, the same bytecode, the same platform.',
          'Backend Engineering’s Spring ecosystem cashes the annotation discipline of 8.1 into the framework and the dependency-injection verdict of 5.3 into the wiring — the two lessons trade places on the way through the door.',
          'The JVM’s modern language family is Kotlin, Groovy and Clojure — three languages, three separate bytecodes, and one shared compiler that translates between them.',
          'The only doorstep is the shelf’s next book — the professional roads stay shut until every book on the CS shelf is complete, and the reader waits with them.',
          'The doorsteps lead back into this book — the close reopens ch.1 for a second pass, and no road leaves the page: the completion review is the last lesson of a loop, not a launch.',
        ],
        answer: 0,
        explain: 'Option 0 is the pinned doorstep census. The Spring ecosystem cashes the DI of 8.1 into the framework and the annotations of 5.3 into the wiring. And the language family — Kotlin, Groovy, Scala — rides the same bytecode on the same platform. Option 1 swaps the lesson pins: the DI verdict is 8.1’s and the annotation discipline is 5.3’s. Option 2 fabricates Clojure — the pinned family is Kotlin, Groovy and Scala — and inverts the family’s whole point: the languages compile to the SAME bytecode, with no shared translator. Option 3 collapses the doorsteps to one. The server doorstep and the language family are pinned doors in their own right, and the shelf’s next book is the third, not the only. Option 4 turns the close into a loop. The book ends by opening roads outward — the server ecosystem, the language family, the shelf — not by reopening its first chapter.',
      },
      {
        q: 'The book closes and the shelf resumes. Which report is the honest close?',
        options: [
          'The DBMS book is complete at 10 of 10, so the shelf starts a fresh discipline from scratch and the Java book’s lane closes with nothing waiting.',
          'The DBMS book waits at 2 of 10 with its ch.2 bank standing — the resumption picks up one chapter early, the arc’s third chapter still to be banked.',
          'The shelf pauses: with the Java book complete, no further books are planned, and the shelf waits for a new directive before anything resumes.',
          'The reader’s hand-off runs the client doorstep, the idioms in the textbook, and a reread of this book — the close looks inward and the reader revisits.',
          'The DBMS book waits at 2 of 10 with its ch.3 bank standing — the SKS 7e arc — the CS shelf’s remaining planned books continue per the standing never-stop directive, and the reader’s hand-off runs the server doorstep, the idioms in production, and the next book.',
        ],
        answer: 4,
        explain: 'Option 4 is the pinned close. The DBMS book waits at 2 of 10 with its ch.3 bank standing (the SKS 7e arc), the shelf continues per the never-stop directive, and the hand-off runs the three hands. Option 0 invents a completed DBMS book — it stands at 2 of 10, mid-arc, with its bank intact. Option 1 moves the bank to ch.2 — the pin is ch.3. Option 2 contradicts the standing never-stop directive: the shelf’s remaining planned books continue; nothing pauses. Option 3 turns every hand inward — the doorstep is the SERVER ecosystem, the idioms live in PRODUCTION, and the third hand is the NEXT BOOK, not a reread: the close hands the reader onward.',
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
            q: 'Recite the book census chapter by chapter. Every chapter’s name, its lesson count and one standing witness. Then give the total the close pins.',
            solution: [
              'Take the census as an exam-room recital. Nine chapters. Each with its name, its count and one witness. Deliver the whole recital before any checking.',
              'So, the first rungs. The platform chapter, 4 lessons — the JVM contract with the file census. The vocabulary chapter, 6 lessons — the fees 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400, with the honest mean 2,080. The objects chapter, 4 lessons — the constructor census stamping the five roster objects.',
              'Now, the middle rungs. The type machinery, 4 lessons — the dispatch 1,920, and the abstract Trip census 500 × 12 = 6,000 with 450 × 10 + 2,500 = 7,000. The robustness machinery, 4 lessons — the refunds 500 and 250, with the ratings 21 and the mean 4.2. The library spine, 4 lessons — the sorted walk from Rajgad 1,318 through Harishchandragad 1,422 to Kalsubai 1,646.',
              'Check the last rungs. The concurrency craft, 5 lessons — the honest counter 2,000; the tiny walk from 41 landing 42 / 42 against the honest 43; the Futures merging 13,000. The effective craft, 4 lessons — the itinerary 8,400 with its 9,400 sibling, and the cache from −128 to 127. The synthesis, 3 lessons — the platform on one page, with the 22-row craft census.',
              'Hence the total: 4 + 6 + 4 + 4 + 4 + 4 + 5 + 4 + 3 = 38 lessons. The book stands complete at 9 of 9. And 35 of the 38 shipped before this chapter’s three.',
            ],
            answer: 'Nine chapters — 4, 6, 4, 4, 4, 4, 5, 4, 3 — total 38 lessons; the book closes at 9 of 9, every chapter carrying its standing witness.',
          },
          {
            q: 'The synthesis strip prices the book’s most-quoted witnesses on one bar. Name the twelve counted witnesses. Show the sum. And state which numbers ride as labels or components, rather than counted terms.',
            solution: [
              'Take the strip as the book’s closing ledger. The witnesses the chapters quoted most, counted once each, on one bar.',
              'So, the world’s witnesses. The roster 4,386 (the trails 1,646 + 1,422 + 1,318). The fees 10,400 (2,400 + 1,800 + 2,000 + 1,800 + 2,400), with the honest mean 2,080. The guide discount 1,920 (2,400 × 0.8).',
              'Now, the machinery’s witnesses. The trips merged at 13,000 — the DayTrip 6,000 and the Expedition 7,000 riding as the merge’s components. The refunds 500 and 250. The ratings 21, with the mean 4.2 riding as a label. The honest counter 2,000, with the honest 43.',
              'Check the craft’s witnesses: the builder’s itinerary 8,400 (500 × 12 + 2,400) and the with-pattern sibling 9,400 (500 × 14 + 2,400). Twelve counted terms in all.',
              'Hence the sum, term by term: 4,386 + 10,400 + 2,080 + 1,920 + 13,000 + 500 + 250 + 21 + 2,000 + 43 + 8,400 + 9,400 = 52,400. The ratings’ 4.2 rides as a label. And the trips’ 6,000 with 7,000 are the components inside the counted 13,000.',
            ],
            answer: 'The twelve witnesses — 4,386; 10,400; 2,080; 1,920; 13,000; 500; 250; 21; 2,000; 43; 8,400; 9,400 — sum 52,400; the ratings’ mean 4.2 rides as a label and the trips’ 6,000 and 7,000 as components of the counted 13,000.',
            figures: [
              {
                caption: 'The synthesis strip: the book’s twelve counted witnesses on one contiguous bar — the roster, the fees and their mean, the discount, the merged trips, the two refunds, the ratings, the counter and the honest 43, and the two itineraries — with each witness’s chapter chip beneath, and the strip’s sum 52,400 priced on the closing bar.',
                svg: jav9RStripSvg(),
              },
            ],
          },
          {
            q: 'The world census carried the book. Recite the club, the roster and the trails. Price the annual fees. And verify the roster’s altitude census.',
            solution: [
              'Take the world as pinned: the Sahyadri Trek Club of Pune, founded 2016, walking its club year 2026. Five members — Asha, Bala, Chetan, Divya and Esha. Three trails — Kalsubai, Harishchandragad and Rajgad.',
              'So, the fees by tier. The guides Asha and Esha at 2,400 each. The trekkers Bala and Divya at 1,800 each. And Chetan the maintenance lead at 2,000. That is the ledger the vocabulary chapter priced first.',
              'Now, the fee census: 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400 rupees. And the honest mean 10,400 ÷ 5 = 2,080.',
              'Check the trails: Kalsubai 1,646 metres, Harishchandragad 1,422, Rajgad 1,318. Sum them: 1,646 + 1,422 + 1,318 = 4,386 metres — the roster’s standing census.',
              'Hence the world census recited whole. Five members. Three trails. 10,400 in fees, with the mean 2,080. And the 4,386-metre roster. Those are the numbers every chapter priced its laws on.',
            ],
            answer: 'Five members (fees 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400, mean 2,080); three trails (1,646 + 1,422 + 1,318 = 4,386 metres) — the club census whole.',
          },
          {
            q: 'The craft census prices everything the book taught, the way the registers ask it. Recite the 22 rows — the eight question shapes, the eight planted bugs and the six recognition families — with one pinned witness each.',
            solution: [
              'Take the census as 8 + 8 + 6 = 22 rows. Every row carries its unit and its witness.',
              'So, the eight shapes. The constructor order — the static counter walks to 5, the super rungs first. The dispatch — a Member variable holding a Guide prints 1,920. The erasure verdict — both lists are java.util.ArrayList at runtime. The close order with the suppressed rider — two resources, closed in reverse. The pipeline laziness — nothing runs until a terminal asks. The lost update — the walk from 41 lands 42 / 42 against the honest 43. The Integer cache — two boxed 100s true, two boxed 200s false. The boxed comparison — == reads references on boxes, equals reads values.',
              'Now, the eight bugs. The empty catch (EJ 77). The forgotten close. The for-each remove (the ConcurrentModificationException). The blind Optional get. The null-returning find. The mutable key. The exposure bug (the caller’s 4th trail makes the census read 4). And the this-escape.',
              'Check the six recognition families. Override versus overload. Checked versus unchecked. The O-table — ArrayList get O(1), HashSet contains O(1), TreeMap O(log n). PECS. The five happens-before rules. And the three concurrent collections.',
              'Hence the census table recited: 8 shapes + 8 bugs + 6 families = 22 rows. The whole book, priced the way the exam shelf asks it.',
            ],
            answer: '8 + 8 + 6 = 22 rows — the shapes from the constructor order to the boxed comparison, the bugs from the empty catch to the this-escape, the families from override versus overload to the three concurrent collections.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Predict-the-output, the constructor-order walk. A Member class keeps a static census counter and prints member plus the count at every construction. A Guide subclass prints guide plus the count after its own super rung. The program constructs Member, then Guide, then Member, then Guide, then Member. Predict all seven printed lines, and say where the static counter ends.',
            solution: [
              'Take the bench apart before predicting. The counter is static — one copy for the whole class, shared by every construction. And each construction runs the super rung first, the subclass body second.',
              'So, the first new Member(): the counter moves 0 to 1, and the line prints member 1.',
              'Now, the first new Guide(). The super rung runs first — the Member constructor moves the counter 1 to 2 and prints member 2. Only then does the Guide body print guide 2.',
              'Check the remaining constructions the same way. new Member() prints member 3. new Guide() prints member 4, then guide 4. new Member() prints member 5.',
              'Hence the seven lines — member 1; member 2; guide 2; member 3; member 4; guide 4; member 5. And the static counter ends at 5. Five constructions, five increments, the super rungs first every time.',
            ],
            answer: 'member 1 · member 2 · guide 2 · member 3 · member 4 · guide 4 · member 5 — the static counter ends at 5, the super rung printing before each Guide line.',
          },
          {
            q: 'Predict-the-output, the mixed bench. The program declares a Member variable holding a Guide constructed on the fee 2,400 (the Guide override applies the discount as 2,400 × 4 ÷ 5). It boxes Integer a = 100, b = 100, c = 200, d = 200. It builds the itinerary through the builder — Kalsubai, then 12 seats, then the guide Asha, then built — and keeps the with-pattern sibling at 14 seats. Then it prints four lines: the fee read, then a == b, then c == d, then the two totals side by side.',
            solution: [
              'Take the first line through the dispatch. The variable is a Member, but the object is a Guide, so the override runs — 2,400 × 4 ÷ 5 = 1,920. The line prints 1920.',
              'So, the second line through the cache. Integer.valueOf keeps one shared box for each value from −128 to 127. So both 100-boxings receive the SAME cached object — a == b prints true.',
              'Now, the third line. 200 sits beyond the cache, so each boxing builds a fresh object, and == compares two references — c == d prints false.',
              'Check the fourth line through the builder’s arithmetic. The original totals 500 × 12 + 2,400 = 8,400. The with-pattern sibling totals 500 × 14 + 2,400 = 9,400. The line prints 8400 9400 — the original untouched beside its fresh rebirth.',
              'Hence the four lines: 1920, true, false, 8400 9400. The dispatch, the cache and the immutable’s change ritual, priced in one bench.',
            ],
            answer: '1920 · true · false · 8400 9400 — the override’s discount, the cache’s range −128 to 127, and the builder’s two totals, the original untouched by its sibling’s rebirth.',
          },
          {
            q: 'The robustness census, priced. A member cancels 8 days before departure, another 3 days before, a third on the day of departure itself. And the five post-walk ratings arrive as {4, 5, 4, 5, 3}. State each refund verdict, sum the honoured refunds, and price the ratings pipeline.',
            solution: [
              'Take the refund ladder as the robustness chapter pinned it. The refund shrinks as departure nears. And the day of departure refuses altogether.',
              'So, the verdicts. 8 days out, the walk refunds 500. 3 days out, it refunds 250. The day-of-departure cancellation is refused — no refund row, the refusal standing as the ladder’s honest floor.',
              'Now, the honoured refunds sum 500 + 250 = 750. Two verdicts paid, one refused — the ladder walked without a special case.',
              'Check the ratings pipeline. mapToInt over {4, 5, 4, 5, 3} sums 4 + 5 + 4 + 5 + 3 = 21. And the mean 21 ÷ 5 = 4.2 — the honest average the robustness census quoted.',
              'Hence the census recited. Refunds 500 / 250 / refused. The honoured sum 750. The ratings 21, with the mean 4.2. The robustness machinery, priced on the club’s own season.',
            ],
            answer: '500 (8 days out), 250 (3 days out), refused on the day — the honoured refunds sum 750; the ratings sum 21 with the mean 4.2.',
          },
          {
            q: 'The concurrency census, priced. Two desks each sell 1,000 tickets off one shared counter standing at 41; two Futures carry a 6,000 trip and a 7,000 trip to a merge. State the honest totals, the broken counter’s verdict, and the merged result.',
            solution: [
              'Take the broken counter first. Two desks, each incrementing 1,000 times. The honest total is 1,000 + 1,000 = 2,000. And the broken run lands somewhere fewer, varying by interleaving.',
              'So, the tiny walk prices the loss exactly. The counter stands at 41. Two desks each add one — the honest arrival is 43. And the crossed read, both desks reading 41 before either writes, lands 42 / 42. One sign-up lost.',
              'Now, the verdict’s cause. The increment is three steps — read, add, write — and the scheduler may pause between any two. So the lost update is the standing trap the memory contract legitimises.',
              'Check the Futures. One task carries the 6,000 trip, another the 7,000 trip. And the merge sums 6,000 + 7,000 = 13,000 — the executor’s honest payoff when the tasks are independent.',
              'Hence the census. The honest 2,000 against the broken fewer. The honest 43 against the landed 42 / 42. And the merge 13,000. The concurrency chapter’s three witnesses, in one walk.',
            ],
            answer: 'The honest counter 2,000 (the broken run lands fewer, varying); the tiny walk from 41 lands 42 / 42 against the honest 43; the Futures merge 6,000 + 7,000 = 13,000.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The doorsteps audit. Name the book’s doorsteps, match each to the lesson that cashed into it, and state what the JVM language family shares that makes it a doorstep rather than a departure.',
            solution: [
              'Take the doorsteps as the book’s roads out: the server doorstep, the language doorstep and the shelf doorstep.',
              'So, the server doorstep. Backend Engineering’s Spring ecosystem. The dependency-injection verdict of 8.1 — a class receiving its resources rather than building its own — cashed into the framework’s architecture. And the annotation discipline of 5.3 cashed into the wiring the framework reads.',
              'Now, the language doorstep. The JVM’s modern family — Kotlin, Groovy and Scala — sharing the SAME bytecode and the SAME platform. The ch.1 JVM contract carries them all, so the family is a doorstep, not a departure. And Groovy already crossed the path, in the Gradle DSL of ch.8’s ecosystem tour.',
              'Check the shelf doorstep: the DBMS book waiting at 2 of 10 with its ch.3 bank standing. That is the resumption the close names.',
              'Hence the audit. DI from 8.1 and annotations from 5.3 cash into the framework. The shared bytecode makes the language family a doorstep. And the shelf’s next book stands as the third road. Three doors, all open from the last page.',
            ],
            answer: 'The Spring ecosystem (the DI of 8.1, the annotations of 5.3); the JVM language family — Kotlin, Groovy, Scala — sharing the same bytecode and platform; and the shelf’s next book, the DBMS volume at 2 of 10 with its ch.3 bank standing.',
          },
          {
            q: 'The exam-craft close. Name the three worked shapes with their methods and standing plants. Then map the book’s chapters onto the registers — the Java SE Programmer I, the Java SE Programmer II and the AP CS A units.',
            solution: [
              'Take the three shapes as the registers’ whole grammar: recognition, predict-the-output and find-the-bug.',
              'So, the recognition method — name the door or the family. The O-table — ArrayList get O(1), HashSet contains O(1), TreeMap O(log n). Override versus overload. Checked versus unchecked. PECS. The five happens-before rules. The three concurrent collections.',
              'Now, the predict-the-output method — walk every line, never guess. The constructor order — the static counter to 5, the super rungs first. The dispatch — 1,920 through the override. The Integer cache — two 100s true, two 200s false.',
              'Check the find-the-bug method — name the law, then write the repair. The empty catch (EJ 77). The forgotten close. The for-each remove. The exposure — 3 + 1 = 4. And the this-escape.',
              'Hence the register map. The Java SE Programmer I — the OCA — covers chs 1-6. The Programmer II — the OCP — covers chs 4-8. The AP CS A units ride chs 1-4. The whole book, seated on the exam shelf — three shapes and three registers named.',
            ],
            answer: 'Recognition (name the family), predict-the-output (walk every line), find-the-bug (name the law, write the repair); the OCA covers chs 1-6, the OCP chs 4-8, and the AP CS A units ride chs 1-4.',
            figures: [
              {
                caption: 'The exam-craft close: the three worked shapes as three panels — recognition with the O-table and the six families, predict-the-output with the constructor order, the dispatch 1,920 and the cache, find-the-bug with the empty catch, the exposure and the this-escape — and the register bar beneath: Programmer I chs 1-6, Programmer II chs 4-8, AP CS A chs 1-4.',
                svg: jav9RCraftSvg(),
              },
            ],
          },
          {
            q: 'Stand at the close and audit the shelf. Where does the DBMS book wait? What stands banked? What does the never-stop directive promise? And what are the reader’s three hands?',
            solution: [
              'Take the shelf at the moment the book closes. The Java book complete — 9 of 9, 38 lessons, the four-pole home finished. And the shelf already holding its next volumes.',
              'So, the DBMS book waits at 2 of 10, its ch.3 bank standing — the SKS 7e arc. The pause that opened this lane ends exactly where it stood: the bank intact, the resumption a matter of schedule.',
              'Now, the never-stop directive. The CS shelf’s remaining planned books continue. The shelf does not pause when a book closes; it takes the next volume down.',
              'Check the reader’s hand-off, three hands. The server doorstep — Backend Engineering’s Spring ecosystem. The idioms in production — ch.8’s craft carried into real code. And the next book — the shelf’s own resumption.',
              'Hence the close audited. One book complete. One book waiting, with its bank standing. A shelf that never stops. And a reader handed onward with three hands. The book’s last word, priced honestly.',
            ],
            answer: 'The DBMS book waits at 2 of 10 with its ch.3 bank standing (the SKS 7e arc); the shelf continues per the never-stop directive; the hand-off runs the server doorstep, the idioms in production and the next book.',
            figures: [
              {
                caption: 'The shelf at the close: the Java book standing complete (9 of 9, 38 lessons, the four-pole home, the platform owned), the DBMS book waiting at 2 of 10 with its bookmark and its ch.3 bank standing (the SKS 7e arc), and the CS shelf’s remaining planned spines continuing per the never-stop directive — with the reader’s three hands priced on the closing bar.',
                svg: jav9RShelfSvg(),
              },
            ],
          },
          {
            q: 'Price the book’s last word. Recite the synthesis strip’s sum with the twelve witnesses, and name the six disciplines that walked beside the arc the whole way.',
            solution: [
              'Take the last word as the book’s own ledger — the witnesses the world earned, summed once, honestly.',
              'So, the strip. The roster 4,386. The fees 10,400, with the mean 2,080. The discount 1,920. The trips merged 13,000. The refunds 500 and 250. The ratings 21. The counter 2,000, with the honest 43. The itineraries 8,400 and 9,400. Twelve counted witnesses, the labels and components riding beside them.',
              'Now, the sum, term by term: 4,386 + 10,400 + 2,080 + 1,920 + 13,000 + 500 + 250 + 21 + 2,000 + 43 + 8,400 + 9,400 = 52,400. The synthesis number.',
              'Check the disciplines beside the arc. The exception discipline — catch or declare. The resource discipline — the reverse close order. The equality discipline — the 5 laws plus the hash law. The memory discipline — the five happens-before rules. The creation discipline — the recipe. The test discipline — red-green-refactor.',
              'Hence the last word. The book closes priced on the world that carried it — five members, three trails, the strip at 52,400 — with six disciplines standing guard, and the door open.',
            ],
            answer: 'The strip sums 52,400 over its twelve witnesses; the six disciplines — catch or declare, the reverse close order, the 5 equals laws plus the hash law, the five happens-before rules, the creation recipe, red-green-refactor — walked the whole arc; the book closes priced on the world that carried it.',
          },
        ],
      },
    ],
  },
]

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

// ---------------------------------------------------------------------------
// Lesson 9.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson92: Lesson = {
  id: 'jav-craft-census',
  number: '9.2',
  title: 'The Craft Census',
  concepts: [
    'the exam census: everything the book taught, priced the way the registers ask it; THE EIGHT QUESTION SHAPES: the constructor order (chs 3-4), the dispatch (ch.4), the erasure verdict (ch.4), the close order + suppressed (ch.5), the pipeline laziness (ch.6), the lost update (ch.7), the Integer cache (ch.8), the boxed comparison (ch.8)',
    'THE PREDICT-THE-OUTPUT BATTERY: the constructor-order walk (the static counter to 5, the super rungs first); the dispatch verdict (a Member variable holding a Guide answering 1,920 through the override); the erasure verdict (both lists java.util.ArrayList at runtime); the close-order walk (two resources closed reverse, the suppressed rider)',
    'THE FIND-THE-BUG BATTERY: the empty catch (EJ 77); the forgotten close; the for-each remove (the ConcurrentModificationException); the blind Optional get; the null-returning find; the mutable key; the exposure bug; the this-escape — eight traps with their one-line fixes',
    'THE RECOGNITION BATTERY: override vs overload; checked vs unchecked; the O-table (ArrayList get O(1), HashSet contains O(1), TreeMap O(log n)); PECS; the five happens-before rules; the three concurrent collections; THE CENSUS TABLE: 8 shapes + 8 traps + 6 families = 22 rows, every row carrying its unit and its pinned witness',
    'the close: the OCA/OCP registers named for the whole book (the Java SE Programmer I covers chs 1-6; the Programmer II covers chs 4-8; the AP CS A units ride chs 1-4); the study method recited (the week plans of the eight reviews); the doorstep to the final review',
  ],
  objectives: [
    'recite the eight question shapes and their chapters',
    'walk a constructor-order predict-the-output cold',
    'solve one trap from each battery and name its one-line fix',
    'recite the census table’s 22 rows with their witnesses',
    'map the book’s chapters onto the OCA/OCP/AP registers',
  ],
  prerequisites: [
    'jav-platform-one-page',
  ],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-ej3e',
    'cs-jav-jcip',
    'cs-jav-tij4e',
  ],
  blocks: [...blocks92a, ...blocks92b, ...blocks92c],
}

// ---------------------------------------------------------------------------
// Lesson 9.R export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson9R: Lesson = {
  id: 'jav-unit-9-completion-review',
  number: '9.R',
  title: 'Unit 9 Completion Review — and the Book Closes',
  concepts: [
    'the unit census: 2 content seats + review = 3 lessons; THE BOOK CLOSES at 9 of 9 / 38 lessons; the book census recited: the platform chapter (4 lessons), the vocabulary chapter (6), the objects chapter (4), the type machinery (4), the robustness machinery (4), the library spine (4), the concurrency craft (5), the effective craft (4), the synthesis (3)',
    'THE FOUR POLES CASHED: Core Java 12e (the reference arc), Thinking in Java 4e (the WHY pole), Effective Java 3e (the idioms), Java Concurrency in Practice (the craft) — the book’s provenance recited; THE SYNTHESIS STRIP: the whole book’s most-quoted witnesses on one bar — 4,386 the roster; 10,400 / 2,080 the fees; 1,920 the discount; 6,000 / 7,000 / 13,000 the trips; 500 / 250 the refunds; 21 / 4.2 the ratings; 2,000 / 43 the counter; 8,400 / 9,400 the itineraries — the strip’s sum 52,400',
    'the unit review: the platform-on-one-page walk and the craft census recited; the exam craft: one worked predict-the-output, one find-the-bug, one recognition — each a 4+ step chain; the OCA/OCP registers named',
    'THE DOORSTEPS: Backend Engineering’s Spring ecosystem (the dependency-injection world of 8.1 cashed into the framework; the annotations of 5.3 cashed into the wiring); the JVM’s modern language family named — Kotlin, Groovy, Scala (the same bytecode, the same platform)',
    'THE CLOSE: the shelf resumes — the DBMS book waits at 2 of 10 with its ch.3 bank standing (the SKS 7e arc); the CS shelf’s remaining planned books continue per the standing never-stop directive; the reader’s hand-off — the server doorstep, the idioms in production, the next book; the book’s last word priced on the world that carried it',
  ],
  objectives: [
    'recite the book census chapter by chapter (4+6+4+4+4+4+5+4+3 = 38)',
    'recite the four poles and the synthesis strip (the 52,400 sum)',
    'solve one exam shape from each battery cold',
    'walk the doorsteps and choose a road',
    'say where the shelf goes next (the DBMS resumption)',
  ],
  prerequisites: [
    'jav-platform-one-page',
    'jav-craft-census',
  ],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-ej3e',
    'cs-jav-jcip',
    'cs-jav-tij4e',
  ],
  blocks: [...blocks9Ra, ...blocks9Rb, ...blocks9Rc],
}

// ---------------------------------------------------------------------------
// Chapter 5 export
// ---------------------------------------------------------------------------

export const chapter9: Chapter = {
  number: 9,
  slug: 'the-synthesis-and-the-doorstep',
  title: 'The Synthesis and the Doorstep',
  summary: 'The whole platform, on one page. This chapter was the synthesis. First the platform on one page — the nine-chapter arc recited with every pinned witness, the disciplines beside it. Then the craft census at exam level — the 22-row table, eight predict-the-output shapes, eight find-the-bug traps, and six recognition families, all mapped onto the OCA/OCP registers. Last, the doorsteps: Spring\'s ecosystem, the JVM\'s language family, and the shelf\'s resumption. The book closes at 9 of 9 chapters, 38 lessons. You walked the whole trail. Take a bow.',
  status: 'complete',
  lessons: [
  lesson91,
  lesson92,
  lesson9R
  ],
  plannedLessons: [],
}
