import type { Block } from '../../../src/data/library/types'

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
    text: 'The book closes, and the shelf resumes. The owner directive that opened this lane paused the DBMS book at 2 of 10 — its ch.3 bank standing, the SKS 7e arc — and the Java book now returns the shelf to it: the database chapters wait exactly where they stood, the bank intact, the resumption a matter of schedule rather than repair. The CS shelf’s remaining planned books continue per the standing never-stop directive: the shelf does not stop when a book closes; it takes the next volume down. This book was the shelf’s most urgent lane; it is now its most recently finished one.',
  },
  {
    kind: 'para',
    text: 'The reader’s hand-off is named in three hands, and the close states them plainly. The first hand is the server doorstep: Backend Engineering’s Spring ecosystem, where the dependency-injection verdict and the annotation discipline become a working framework — the road the review priced first. The second hand is the idioms in production: the creation doors, the immutability playbook, the pitfalls census and the test discipline of ch.8 carried into real code — the craft that marks a professional, used where professionals use it. The third hand is the next book: the shelf’s own resumption, the DBMS volume with its ch.3 bank standing — because the engineer who owns the platform needs the data layer beside it. Three hands, one hand-off: the book ends by handing the reader onward, not inward.',
  },
  {
    kind: 'para',
    text: 'And the book’s last word is priced on the world that carried it. Thirty-eight lessons walked the Sahyadri Trek Club of Pune — founded 2016, club year 2026 — through the platform: five members and their fees 10,400 with the mean 2,080; three trails standing 4,386 metres altogether; refunds honoured at 500 and 250; ratings summed to 21 with the mean 4.2; a counter that reached its honest 2,000 only through discipline, and its honest 43 only when the interleaving was kind; itineraries built at 8,400 and reborn at 9,400. The synthesis strip sums the witnesses at 52,400, and that sum is the last word in one number: every figure in these pages was earned on a world the reader now owns. The book closes as it opened — on the club, on the trail, on the honest ledger. The door is open; walk on.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The close’s three hands',
    text: 'Ask what a finished textbook owes its reader: a road, a craft and a next book. The road is the server doorstep — the Spring ecosystem, where the DI of 8.1 and the annotations of 5.3 become a working framework. The craft is the idioms in production — ch.8’s playbook carried into real code, policed by the test discipline. The next book is the shelf’s own resumption — the DBMS volume at 2 of 10, its ch.3 bank standing. A book that closes without handing its reader onward has not closed; it has stopped. This one hands off.',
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
    text: 'The census is recited, the poles are cashed, the strip is summed, the doorsteps are walked and the close is named. The quiz below checks the whole book’s spine — take it cold, and let the misses name the chapter to reopen. The exercises are the final review bar: three sets spanning every chapter of the book, each solution a worked chain. After them, the covers close — 9 of 9, 38 lessons, the four-pole home complete.',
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
        explain: 'Option 1 is the pinned census: the unit is 2 + 1 = 3 lessons, the book closes at 9 of 9 with 38 lessons — 4 + 6 + 4 + 4 + 4 + 4 + 5 + 4 + 3 — and 35 of them shipped before this chapter’s three. Option 0 undercounts the synthesis chapter at 2 lessons and lands a 37-lesson book; the synthesis owns 3. Option 2 invents a third content seat and a 39th lesson no chapter claims. Option 3 refuses the close — 35 was the pre-chapter-9 count, and this review is the 38th lesson itself. Option 4 keeps the total but swaps the rungs: the concurrency craft owns 5 lessons and the effective craft 4, not the other way round.',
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
        explain: 'Option 2 is the pinned provenance: Core Java 12e the reference arc, Thinking in Java 4e the WHY pole, Effective Java 3e the idioms, Java Concurrency in Practice the craft. Option 0 swaps both pairs — the reference arc and the WHY pole trade places, and so do the idioms and the craft. Option 1 gets the first pair right and swaps the second: Effective Java 3e is the idioms pole and Java Concurrency in Practice the craft pole — chapter 8 cashed the former, chapter 7 the latter. Option 3 scrambles all four roles at once. Option 4 mistakes the poles for lessons — they are the four ground books the whole house stood on, not units of this book.',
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
        explain: 'Option 2 is the pinned strip: twelve counted witnesses — 4,386 + 10,400 + 2,080 + 1,920 + 13,000 + 500 + 250 + 21 + 2,000 + 43 + 8,400 + 9,400 = 52,400 — with the trips merged (their components 6,000 and 7,000 pinned in ch.4) and the ratings’ mean 4.2 riding beside the counted 21 as a label. Option 0 excludes the fee mean 2,080 and lands 50,320 — but the mean is one of the book’s most-quoted witnesses, and the pin counts it. Option 1 cannot trade the means: dropping the counted 2,080 and adding the label 4.2 lands 50,324.2, not 52,400. Option 3 double-prices the trips — 13,000 already is the 6,000 + 7,000 merge, so counting both adds 13,000 twice and lands 65,400. Option 4 drops the with-pattern sibling — the 9,400 fresh itinerary is a pinned witness of ch.8, the immutable’s change ritual, and the strip without it sums 43,000.',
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
        explain: 'Option 0 is the pinned doorstep census: the Spring ecosystem cashes the DI of 8.1 into the framework and the annotations of 5.3 into the wiring, and the language family — Kotlin, Groovy, Scala — rides the same bytecode on the same platform. Option 1 swaps the lesson pins: the DI verdict is 8.1’s and the annotation discipline is 5.3’s. Option 2 fabricates Clojure — the pinned family is Kotlin, Groovy and Scala — and inverts the family’s whole point: the languages compile to the SAME bytecode, with no shared translator. Option 3 collapses the doorsteps to one: the server doorstep and the language family are pinned doors in their own right, and the shelf’s next book is the third, not the only. Option 4 turns the close into a loop — the book ends by opening roads outward (the server ecosystem, the language family, the shelf), not by reopening its first chapter.',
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
        explain: 'Option 4 is the pinned close: the DBMS book waits at 2 of 10 with its ch.3 bank standing (the SKS 7e arc), the shelf continues per the never-stop directive, and the hand-off runs the three hands. Option 0 invents a completed DBMS book — it stands at 2 of 10, mid-arc, with its bank intact. Option 1 moves the bank to ch.2 — the pin is ch.3. Option 2 contradicts the standing never-stop directive: the shelf’s remaining planned books continue; nothing pauses. Option 3 turns every hand inward — the doorstep is the SERVER ecosystem, the idioms live in PRODUCTION, and the third hand is the NEXT BOOK, not a reread: the close hands the reader onward.',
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
            q: 'Recite the book census chapter by chapter — every chapter’s name, its lesson count and one standing witness — and give the total the close pins.',
            solution: [
              'Take the census as an exam-room recital: nine chapters, each with its name, its count and one witness, delivered before any checking.',
              'So, the first rungs: the platform chapter, 4 lessons, the JVM contract with the file census; the vocabulary chapter, 6 lessons, the fees 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400 with the honest mean 2,080; the objects chapter, 4 lessons, the constructor census stamping the five roster objects.',
              'Now, the middle rungs: the type machinery, 4 lessons, the dispatch 1,920 and the abstract Trip census 500 × 12 = 6,000 with 450 × 10 + 2,500 = 7,000; the robustness machinery, 4 lessons, the refunds 500 and 250 with the ratings 21 and the mean 4.2; the library spine, 4 lessons, the sorted walk from Rajgad 1,318 through Harishchandragad 1,422 to Kalsubai 1,646.',
              'Check the last rungs: the concurrency craft, 5 lessons, the honest counter 2,000, the tiny walk from 41 landing 42 / 42 against the honest 43, the Futures merging 13,000; the effective craft, 4 lessons, the itinerary 8,400 with its 9,400 sibling and the cache from −128 to 127; the synthesis, 3 lessons, the platform on one page with the 22-row craft census.',
              'Hence the total: 4 + 6 + 4 + 4 + 4 + 4 + 5 + 4 + 3 = 38 lessons — the book complete at 9 of 9, with 35 of the 38 shipped before this chapter’s three.',
            ],
            answer: 'Nine chapters — 4, 6, 4, 4, 4, 4, 5, 4, 3 — total 38 lessons; the book closes at 9 of 9, every chapter carrying its standing witness.',
          },
          {
            q: 'The synthesis strip prices the book’s most-quoted witnesses on one bar. Name the twelve counted witnesses, show the sum, and state which numbers ride as labels or components rather than counted terms.',
            solution: [
              'Take the strip as the book’s closing ledger: the witnesses the chapters quoted most, counted once each, on one bar.',
              'So, the world’s witnesses: the roster 4,386 (the trails 1,646 + 1,422 + 1,318); the fees 10,400 (2,400 + 1,800 + 2,000 + 1,800 + 2,400) with the honest mean 2,080; the guide discount 1,920 (2,400 × 0.8).',
              'Now, the machinery’s witnesses: the trips merged at 13,000 — the DayTrip 6,000 and the Expedition 7,000 riding as the merge’s components; the refunds 500 and 250; the ratings 21, with the mean 4.2 riding as a label; the honest counter 2,000 with the honest 43.',
              'Check the craft’s witnesses: the builder’s itinerary 8,400 (500 × 12 + 2,400) and the with-pattern sibling 9,400 (500 × 14 + 2,400) — twelve counted terms in all.',
              'Hence the sum, term by term: 4,386 + 10,400 + 2,080 + 1,920 + 13,000 + 500 + 250 + 21 + 2,000 + 43 + 8,400 + 9,400 = 52,400 — with the ratings’ 4.2 a label, and the trips’ 6,000 with 7,000 the components inside the counted 13,000.',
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
            q: 'The world census carried the book. Recite the club, the roster and the trails, price the annual fees, and verify the roster’s altitude census.',
            solution: [
              'Take the world as pinned: the Sahyadri Trek Club of Pune, founded 2016, walking its club year 2026 — five members, Asha, Bala, Chetan, Divya and Esha; three trails, Kalsubai, Harishchandragad and Rajgad.',
              'So, the fees by tier: the guides Asha and Esha at 2,400 each, the trekkers Bala and Divya at 1,800 each, and Chetan the maintenance lead at 2,000 — the ledger the vocabulary chapter priced first.',
              'Now, the fee census: 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400 rupees, and the honest mean 10,400 ÷ 5 = 2,080.',
              'Check the trails: Kalsubai 1,646 metres, Harishchandragad 1,422, Rajgad 1,318 — 1,646 + 1,422 + 1,318 = 4,386 metres, the roster’s standing census.',
              'Hence the world census recited whole: five members, three trails, 10,400 in fees with the mean 2,080, and the 4,386-metre roster — the numbers every chapter priced its laws on.',
            ],
            answer: 'Five members (fees 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400, mean 2,080); three trails (1,646 + 1,422 + 1,318 = 4,386 metres) — the club census whole.',
          },
          {
            q: 'The craft census prices everything the book taught the way the registers ask it. Recite the 22 rows — the eight question shapes, the eight planted bugs and the six recognition families — with one pinned witness each.',
            solution: [
              'Take the census as 8 + 8 + 6 = 22 rows, every row carrying its unit and its witness.',
              'So, the eight shapes: the constructor order (the static counter walks to 5, the super rungs first); the dispatch (a Member variable holding a Guide prints 1,920); the erasure verdict (both lists are java.util.ArrayList at runtime); the close order with the suppressed rider (two resources, closed in reverse); the pipeline laziness (nothing runs until a terminal asks); the lost update (the walk from 41 lands 42 / 42 against the honest 43); the Integer cache (two boxed 100s true, two boxed 200s false); the boxed comparison (== reads references on boxes, equals reads values).',
              'Now, the eight bugs: the empty catch (EJ 77); the forgotten close; the for-each remove (the ConcurrentModificationException); the blind Optional get; the null-returning find; the mutable key; the exposure bug (the caller’s 4th trail makes the census read 4); the this-escape.',
              'Check the six recognition families: override versus overload; checked versus unchecked; the O-table (ArrayList get O(1), HashSet contains O(1), TreeMap O(log n)); PECS; the five happens-before rules; the three concurrent collections.',
              'Hence the census table recited: 8 shapes + 8 bugs + 6 families = 22 rows — the whole book priced the way the exam shelf asks it.',
            ],
            answer: '8 + 8 + 6 = 22 rows — the shapes from the constructor order to the boxed comparison, the bugs from the empty catch to the this-escape, the families from override versus overload to the three concurrent collections.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Predict-the-output, the constructor-order walk: a Member class keeps a static census counter and prints member plus the count at every construction; a Guide subclass prints guide plus the count after its own super rung; the program constructs Member, then Guide, then Member, then Guide, then Member. Predict all seven printed lines, and say where the static counter ends.',
            solution: [
              'Take the bench apart before predicting: the counter is static — one copy for the whole class, shared by every construction — and each construction runs the super rung first, the subclass body second.',
              'So, the first new Member(): the counter moves 0 to 1, and the line prints member 1.',
              'Now, the first new Guide(): the super rung runs first — the Member constructor moves the counter 1 to 2 and prints member 2 — and only then the Guide body prints guide 2.',
              'Check the remaining constructions the same way: new Member() prints member 3; new Guide() prints member 4 then guide 4; new Member() prints member 5.',
              'Hence the seven lines — member 1; member 2; guide 2; member 3; member 4; guide 4; member 5 — and the static counter ends at 5: five constructions, five increments, the super rungs first every time.',
            ],
            answer: 'member 1 · member 2 · guide 2 · member 3 · member 4 · guide 4 · member 5 — the static counter ends at 5, the super rung printing before each Guide line.',
          },
          {
            q: 'Predict-the-output, the mixed bench: the program declares a Member variable holding a Guide constructed on the fee 2,400 (the Guide override applies the discount as 2,400 × 4 ÷ 5); boxes Integer a = 100, b = 100, c = 200, d = 200; builds the itinerary through the builder — Kalsubai, then 12 seats, then the guide Asha, then built — and keeps the with-pattern sibling at 14 seats; then prints four lines: the fee read, then a == b, then c == d, then the two totals side by side.',
            solution: [
              'Take the first line through the dispatch: the variable is a Member but the object is a Guide, so the override runs — 2,400 × 4 ÷ 5 = 1,920, and the line prints 1920.',
              'So, the second line through the cache: Integer.valueOf keeps one shared box for each value from −128 to 127, so both 100-boxings receive the SAME cached object — a == b prints true.',
              'Now, the third line: 200 sits beyond the cache, so each boxing builds a fresh object and == compares two references — c == d prints false.',
              'Check the fourth line through the builder’s arithmetic: the original totals 500 × 12 + 2,400 = 8,400, and the with-pattern sibling totals 500 × 14 + 2,400 = 9,400 — the line prints 8400 9400, the original untouched beside its fresh rebirth.',
              'Hence the four lines: 1920, true, false, 8400 9400 — the dispatch, the cache and the immutable’s change ritual priced in one bench.',
            ],
            answer: '1920 · true · false · 8400 9400 — the override’s discount, the cache’s range −128 to 127, and the builder’s two totals, the original untouched by its sibling’s rebirth.',
          },
          {
            q: 'The robustness census, priced: a member cancels 8 days before departure, another 3 days before, a third on the day of departure itself — and the five post-walk ratings arrive as {4, 5, 4, 5, 3}. State each refund verdict, sum the honoured refunds, and price the ratings pipeline.',
            solution: [
              'Take the refund ladder as the robustness chapter pinned it: the refund shrinks as departure nears, and the day of departure refuses altogether.',
              'So, the verdicts: 8 days out the walk refunds 500; 3 days out it refunds 250; the day-of-departure cancellation is refused — no refund row, the refusal standing as the ladder’s honest floor.',
              'Now, the honoured refunds sum 500 + 250 = 750 — two verdicts paid, one refused, the ladder walked without a special case.',
              'Check the ratings pipeline: mapToInt over {4, 5, 4, 5, 3} sums 4 + 5 + 4 + 5 + 3 = 21, and the mean 21 ÷ 5 = 4.2 — the honest average the robustness census quoted.',
              'Hence the census recited: refunds 500 / 250 / refused, the honoured sum 750, the ratings 21 with the mean 4.2 — the robustness machinery priced on the club’s own season.',
            ],
            answer: '500 (8 days out), 250 (3 days out), refused on the day — the honoured refunds sum 750; the ratings sum 21 with the mean 4.2.',
          },
          {
            q: 'The concurrency census, priced: two desks each sell 1,000 tickets off one shared counter standing at 41; two Futures carry a 6,000 trip and a 7,000 trip to a merge. State the honest totals, the broken counter’s verdict, and the merged result.',
            solution: [
              'Take the broken counter first: two desks, each incrementing 1,000 times — the honest total is 1,000 + 1,000 = 2,000, and the broken run lands somewhere fewer, varying by interleaving.',
              'So, the tiny walk prices the loss exactly: the counter stands at 41, two desks each add one — the honest arrival is 43 — and the crossed read, both desks reading 41 before either writes, lands 42 / 42, one sign-up lost.',
              'Now, the verdict’s cause: the increment is three steps — read, add, write — and the scheduler may pause between any two, so the lost update is the standing trap the memory contract legitimises.',
              'Check the Futures: one task carries the 6,000 trip, another the 7,000 trip, and the merge sums 6,000 + 7,000 = 13,000 — the executor’s honest payoff when the tasks are independent.',
              'Hence the census: the honest 2,000 against the broken fewer; the honest 43 against the landed 42 / 42; and the merge 13,000 — the concurrency chapter’s three witnesses in one walk.',
            ],
            answer: 'The honest counter 2,000 (the broken run lands fewer, varying); the tiny walk from 41 lands 42 / 42 against the honest 43; the Futures merge 6,000 + 7,000 = 13,000.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The doorsteps audit: name the book’s doorsteps, match each to the lesson that cashed into it, and state what the JVM language family shares that makes it a doorstep rather than a departure.',
            solution: [
              'Take the doorsteps as the book’s roads out: the server doorstep, the language doorstep and the shelf doorstep.',
              'So, the server doorstep: Backend Engineering’s Spring ecosystem — the dependency-injection verdict of 8.1, a class receiving its resources rather than building its own, cashed into the framework’s architecture, and the annotation discipline of 5.3 cashed into the wiring the framework reads.',
              'Now, the language doorstep: the JVM’s modern family — Kotlin, Groovy and Scala — sharing the SAME bytecode and the SAME platform: the ch.1 JVM contract carries them all, so the family is a doorstep, not a departure; Groovy already crossed the path in the Gradle DSL of ch.8’s ecosystem tour.',
              'Check the shelf doorstep: the DBMS book waiting at 2 of 10 with its ch.3 bank standing — the resumption the close names.',
              'Hence the audit: DI from 8.1 and annotations from 5.3 cash into the framework; the shared bytecode makes the language family a doorstep; and the shelf’s next book stands as the third road — three doors, all open from the last page.',
            ],
            answer: 'The Spring ecosystem (the DI of 8.1, the annotations of 5.3); the JVM language family — Kotlin, Groovy, Scala — sharing the same bytecode and platform; and the shelf’s next book, the DBMS volume at 2 of 10 with its ch.3 bank standing.',
          },
          {
            q: 'The exam-craft close: name the three worked shapes with their methods and standing plants, then map the book’s chapters onto the registers — the Java SE Programmer I, the Java SE Programmer II and the AP CS A units.',
            solution: [
              'Take the three shapes as the registers’ whole grammar: recognition, predict-the-output and find-the-bug.',
              'So, the recognition method — name the door or the family: the O-table (ArrayList get O(1), HashSet contains O(1), TreeMap O(log n)), override versus overload, checked versus unchecked, PECS, the five happens-before rules, the three concurrent collections.',
              'Now, the predict-the-output method — walk every line, never guess: the constructor order (the static counter to 5, the super rungs first), the dispatch (1,920 through the override), the Integer cache (two 100s true, two 200s false).',
              'Check the find-the-bug method — name the law, then write the repair: the empty catch (EJ 77), the forgotten close, the for-each remove, the exposure (3 + 1 = 4), the this-escape.',
              'Hence the register map: the Java SE Programmer I — the OCA — covers chs 1-6; the Programmer II — the OCP — covers chs 4-8; the AP CS A units ride chs 1-4 — the whole book seated on the exam shelf, three shapes and three registers named.',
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
            q: 'Stand at the close and audit the shelf: where does the DBMS book wait, what stands banked, what does the never-stop directive promise — and what are the reader’s three hands?',
            solution: [
              'Take the shelf at the moment the book closes: the Java book complete — 9 of 9, 38 lessons, the four-pole home finished — and the shelf already holding its next volumes.',
              'So, the DBMS book waits at 2 of 10, its ch.3 bank standing — the SKS 7e arc — the pause that opened this lane ending exactly where it stood: the bank intact, the resumption a matter of schedule.',
              'Now, the never-stop directive: the CS shelf’s remaining planned books continue — the shelf does not pause when a book closes; it takes the next volume down.',
              'Check the reader’s hand-off, three hands: the server doorstep (Backend Engineering’s Spring ecosystem), the idioms in production (ch.8’s craft carried into real code), and the next book (the shelf’s own resumption).',
              'Hence the close audited: one book complete, one book waiting with its bank standing, a shelf that never stops, and a reader handed onward with three hands — the book’s last word, priced honestly.',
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
            q: 'Price the book’s last word: recite the synthesis strip’s sum with the twelve witnesses, and name the six disciplines that walked beside the arc the whole way.',
            solution: [
              'Take the last word as the book’s own ledger — the witnesses the world earned, summed once, honestly.',
              'So, the strip: the roster 4,386; the fees 10,400 with the mean 2,080; the discount 1,920; the trips merged 13,000; the refunds 500 and 250; the ratings 21; the counter 2,000 with the honest 43; the itineraries 8,400 and 9,400 — twelve counted witnesses, the labels and components riding beside them.',
              'Now, the sum, term by term: 4,386 + 10,400 + 2,080 + 1,920 + 13,000 + 500 + 250 + 21 + 2,000 + 43 + 8,400 + 9,400 = 52,400 — the synthesis number.',
              'Check the disciplines beside the arc: the exception discipline (catch or declare); the resource discipline (the reverse close order); the equality discipline (the 5 laws plus the hash law); the memory discipline (the five happens-before rules); the creation discipline (the recipe); the test discipline (red-green-refactor).',
              'Hence the last word: the book closes priced on the world that carried it — five members, three trails, the strip at 52,400 — with six disciplines standing guard, and the door open.',
            ],
            answer: 'The strip sums 52,400 over its twelve witnesses; the six disciplines — catch or declare, the reverse close order, the 5 equals laws plus the hash law, the five happens-before rules, the creation recipe, red-green-refactor — walked the whole arc; the book closes priced on the world that carried it.',
          },
        ],
      },
    ],
  },
]
