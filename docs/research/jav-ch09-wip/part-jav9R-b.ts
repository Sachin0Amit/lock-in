import type { Block } from '../../../src/data/library/types'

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
    text: 'The strip recites the book’s most-quoted witnesses, each with the chapter that priced it. The roster 4,386 is the world census of the opening chapters — the three trails summed, 1,646 + 1,422 + 1,318. The fees 10,400 with the honest mean 2,080 are the vocabulary chapter’s ledger, five annual fees summed and averaged. The discount 1,920 is the type machinery’s guide pricing — 2,400 × 0.8 — and both guides carry it, their discounts summing 3,840. The trips 6,000 and 7,000 are the abstract Trip census: the DayTrip at 500 × 12, the Expedition at 450 × 10 + 2,500, merged as 13,000 — the number the concurrency chapter’s Futures carried to their own merge.',
  },
  {
    kind: 'para',
    text: 'The second half of the strip walks the machinery’s later rungs. The refunds 500 and 250 are the robustness census: eight days out the walk refunds 500, three days out 250, and the day-of-departure refusal stands beside them unpriced. The ratings 21 with the mean 4.2 are the {4, 5, 4, 5, 3} pipeline, summed and averaged. The counter 2,000 and the honest 43 are the concurrency chapter’s twin honesty checks: two desks at 1,000 each for the honest total, and the tiny walk from 41 whose crossed read lands 42 / 42 against the honest 43. The itineraries 8,400 and 9,400 are the effective craft’s builder arithmetic — 500 × 12 + 2,400 and its with-pattern sibling 500 × 14 + 2,400 — the immutable’s original beside its rebirth.',
  },
  {
    kind: 'para',
    text: 'The strip counts twelve witnesses, and the counting has rules worth stating before the sum. The trips ride merged: their 6,000 and 7,000 components are pinned in ch.4, but the strip counts their 13,000 merge once — counting both the components and the merge would price the trips twice. The ratings’ mean 4.2 rides as a label beside the counted 21, not as a counted term: a fractional star-average is not a rupee, and the strip is honest about units. The fee mean 2,080, by contrast, counts — it is one of the book’s most-quoted witnesses in its own right, the honest average of the five fees. With the rules set, the strip sums, and the sum is the synthesis number: 52,400.',
  },
  {
    kind: 'equation',
    latex: '4386 + 10400 + 2080 + 1920 + 13000 + 500 + 250 + 21 + 2000 + 43 + 8400 + 9400 = 52400',
    note: 'The synthesis strip: twelve counted witnesses — the roster, the fees and their mean, the discount, the merged trips, the two refunds, the ratings, the honest counter with its honest 43, and the two itineraries — summing to the book’s closing number, 52,400.',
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
    text: 'Lesson 9.1 drew the platform on one page, and the review recites its arc whole: the JVM contract → the fundamental structures → the objects → the type machinery → the robustness machinery → the library spine → the concurrency craft → the effective craft → the synthesis. Read it as a ladder: the contract of ch.1 rides beneath everything; the structures of ch.2 build on it; the objects of ch.3 wrap the structures in blueprints; the type machinery of ch.4 wires the blueprints together; the robustness machinery of ch.5 arms them against failure; the library spine of ch.6 hands them the collections and the streams; the concurrency craft of ch.7 takes them to many threads; the effective craft of ch.8 teaches them the professional’s choices; and the synthesis of ch.9 gathers all of it for the exam shelf. The disciplines stood beside the arc the whole way — catch or declare; the reverse close order; the 5 equals laws with the hash law; the five happens-before rules; the creation recipe; red-green-refactor — six disciplines, one guard rail.',
  },
  {
    kind: 'para',
    text: 'Lesson 9.2 took the craft census — twenty-two rows priced the way the registers ask them, every row drawn from the eight shipped units and every row carrying its witness. The census recites in three batteries: eight question shapes, eight planted bugs, six recognition families. Recite each battery cold before the exam craft walks one shape from each.',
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
    note: 'The override applies the guide discount — the 2,400 × 0.8 of ch.4, priced here as integer arithmetic: 2,400 × 4 ÷ 5. The variable’s type decides what compiles; the object’s type decides what runs.',
  },
  {
    kind: 'list',
    items: [
      'Take the bench cold: read the declaration first — a Member variable — and the construction second — a Guide object built on 2,400 — and predict the printed line before walking any rule.',
      'So, the compile-time check rides the declared type: the call m.fee() must exist on Member, and it does — the base class promises the read.',
      'Now, the runtime dispatch rides the object: the object is a Guide, and Guide overrides the read, so the override runs — super.fee() reads the base 2,400 and the discount applies: 2,400 × 4 ÷ 5 = 1,920.',
      'Check the arithmetic against the pin: the guide discount is 2,400 × 0.8 = 1,920 — the same number both guides of the roster carry, their discounts summing 3,840.',
      'Hence the printed line is 1920 — the dispatch verdict: a Member variable holding a Guide prices the fee through the override, never the base read.',
    ],
  },
  {
    kind: 'para',
    text: 'The find-the-bug shape is won by naming laws, not by staring at characters. The planted snippet below breaks one law in one line — and it compiles, which is exactly what makes it an exam plant. The law is the empty catch, the ignored exception Effective Java’s item 77 names: a failure caught and dropped leaves the program running in a state nobody understands.',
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
    note: 'The empty catch is the EJ 77 plant: the exception is caught and ignored, the failure swallowed whole. The fix is the item’s own sentence — never ignore an exception: at minimum log it; honestly, handle the failure or declare it up the chain so a caller who can fix it sees it.',
  },
  {
    kind: 'list',
    items: [
      'Take the snippet as the exam prints it: a store method, a guarded write, a catch with nothing inside it, and a success line that prints regardless.',
      'So, name the broken law: the exception discipline of ch.5 — catch or declare — is obeyed to the letter and betrayed in spirit: the catch exists, but its block is empty.',
      'Now, price the symptom honestly: the write fails, the IOException is caught and dropped, and the line prints stored 5 — the program continues in a state nobody understands, reporting a store that may never have happened.',
      'Check the fix, one line: never ignore an exception — at minimum the catch logs the failure; the honest repair handles it or declares it up the chain, where a caller who can respond sees it.',
      'Hence the audit: the law is named, the plant is the empty block, and the repair gives the failure a voice — the exam’s favourite version of this bug is exactly this silence.',
    ],
  },
  {
    kind: 'para',
    text: 'The recognition shape prices doors, and the library spine’s O-table is its standing bench. Three club jobs, three structures, three complexity verdicts — the chain below prices all three at exam speed, with the sorted walk of ch.6 standing as the third job’s own witness.',
  },
  {
    kind: 'list',
    items: [
      'Take the three jobs as they arrive: look up the fifth roster row by its position; ask whether Asha is on the roster; keep the three trails sorted by altitude at all times.',
      'So, job one is an index read — the ArrayList answers get in constant time, O(1), because an index is exactly what an array-backed list is built to serve.',
      'Now, job two is a membership test — the HashSet answers contains at O(1), the hash leading straight to the bucket, no walk required.',
      'Check job three against the library spine’s own witness: the sorted walk ran Rajgad 1,318 first to Kalsubai 1,646 last — the TreeMap keeps that order at O(log n) per put, with firstKey and lastKey reading the ends.',
      'Hence the O-table recited: ArrayList get O(1), HashSet contains O(1), TreeMap O(log n) — three doors, three jobs, the recognition shape answered before it is asked.',
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The registers, named for the whole book',
    text: 'The Java SE Programmer I — the OCA — covers chs 1-6: the platform, the vocabulary, the objects, the type machinery, the robustness machinery and the library spine. The Java SE Programmer II — the OCP — covers chs 4-8: the type machinery through the effective craft. The AP CS A units ride chs 1-4. The standing shapes the whole book drilled — the constructor order, the dispatch, the erasure verdict, the close order with the suppressed rider, the pipeline laziness, the lost update, the Integer cache, the boxed comparison — are the registers’ recurring plants; this completion review is the last rehearsal before the exam shelf.',
  },
  {
    kind: 'heading',
    text: 'The Doorsteps — Three Roads from the Last Page',
  },
  {
    kind: 'para',
    text: 'The book’s last content lessons named their doorsteps, and the review walks them one by one. The first door is Backend Engineering’s Spring ecosystem — the framework world where the server craft lives. Two of the book’s own lessons cash directly into it: the dependency-injection verdict of 8.1 — a class receives its resources as parameters rather than reaching out to build its own — becomes the framework’s whole architecture, the container wiring the objects together; and the annotation discipline of 5.3 — metadata the compiler and the tools read — becomes the wiring itself, the framework reading annotated fields and methods and assembling the application from them. The reader who owns those two lessons already speaks the framework’s grammar.',
  },
  {
    kind: 'para',
    text: 'The second door is the JVM’s modern language family: Kotlin, Groovy and Scala — three languages that compile to the same bytecode the reader has been writing since ch.1. The same platform, the same virtual machine contract, the same library spine: a Kotlin class calls the club’s Java classes, a Groovy script rides the same jars, and the family’s compilers target the same class files. Groovy has already crossed the reader’s path once — the Gradle build scripts of ch.8’s ecosystem tour were written in the Groovy DSL, with the Kotlin DSL standing beside it. The language family door costs nothing to open: the platform is already owned.',
  },
  {
    kind: 'para',
    text: 'The third door is the shelf’s own next book. The DBMS book waits at 2 of 10 with its ch.3 bank standing — the SKS 7e arc — and the CS shelf’s remaining planned books continue per the standing never-stop directive. The book that closes here does not end the shelf; it ends one lane of it. The next section takes the close itself: the shelf resumes, and the reader’s hand-off is named in three hands.',
  },
  {
    kind: 'figure',
    caption: 'The doorstep: the reader standing at the book’s edge — the closed Java book at the left (complete, 9 of 9, 38 lessons, the platform owned), and the three doors standing open at the right: Backend Engineering’s Spring ecosystem (the DI of 8.1 cashed into the framework, the annotations of 5.3 cashed into the wiring), the JVM’s modern language family (Kotlin, Groovy, Scala — the same bytecode, the same platform), and the shelf’s next book (the DBMS volume waiting at 2 of 10 with its ch.3 bank standing).',
    svg: jav9RDoorSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk the doorsteps and choose a road',
    steps: [
      'Take the doorsteps the way the club takes a fork in a trail: stand at the marker, read all three boards, and choose with the season — the reader’s season — in mind.',
      'So, board one, the server doorstep: Backend Engineering’s Spring ecosystem — the dependency-injection verdict of 8.1 cashed into the framework, the annotation discipline of 5.3 cashed into the wiring — the road where the book’s idioms meet production soonest: the creation doors, the immutability playbook and the test discipline are the framework world’s daily bread.',
      'Now, board two, the language doorstep: Kotlin, Groovy and Scala — the same bytecode, the same platform — the road for a reader who wants new syntax on old foundations; the JVM contract of ch.1 carries every language in the family, so nothing owned is lost by walking through it.',
      'Check board three, the shelf doorstep: the DBMS book waiting at 2 of 10 with its ch.3 bank standing — the road for a reader who wants breadth next, and the data layer the server doorstep will eventually need anyway.',
      'Hence the choice, priced honestly: the server doorstep first — the idioms of ch.8 are production-shaped, and the framework world pays the book’s craft back soonest — with the language family ridden whenever it calls and the shelf’s next book waiting in reserve; three roads, one reader, and none of them closed.',
    ],
    answer: 'Three doors — the Spring ecosystem (the DI of 8.1, the annotations of 5.3), the JVM language family (Kotlin, Groovy, Scala — the same bytecode), and the shelf’s next book (the DBMS volume at 2 of 10 with its ch.3 bank standing); the honest first road is the server doorstep, where the book’s idioms meet production soonest.',
  },
]
