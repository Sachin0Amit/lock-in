import type { Block, Lesson } from '../../src/data/library/types'
export const blocks8Ra: Block[] = [
  {
    kind: 'heading',
    text: 'The Unit Census — Four Lessons, One Arc'
  },
  {
    kind: 'para',
    text: 'Unit 8 is complete. Three content lessons plus this review make four. Together they walk one arc — the craft that marks a professional. And what is that craft? Making better choices, over and over. The Sahyadri Trek Club of Pune knows this well. It was founded in 2016, and the club year is 2026. This unit taught the club no new syntax at all. It taught better choices instead. Choices about how a professional’s objects are born. Choices about how a professional’s classes are shaped. Choices about how a professional’s mistakes are catalogued and fenced. Lesson 8.1 took the creation doors. Lesson 8.2 took the immutable design. Lesson 8.3 took the professional traps, together with the ecosystem that polices them. This review recites that **unit census** — the counted recital of all four lessons — walks the concept map edge by edge, drills the exam craft, and ends at the doorstep of chapter 9. Nothing new arrives in this review. Only the recital, the map, the drill and the plan. And you already own every piece of it.'
  },
  {
    kind: 'para',
    text: 'The review runs in four moves, and the order is the pedagogy itself. First the census. Every lesson is recited with its pinned witnesses — the exact numbers the unit verified — so anything unfamiliar is flagged for a re-read. Second the concept map. The lessons are drawn as stations on one spine, and then walked edge by edge. Why edge by edge? Because the connections are the curriculum. The constructor meets the factory. The factory’s control becomes the cache. The builder hands its result to the seals. And the sealed object still meets the traps that wait for it. Third the exam craft. The unit is tested by three question shapes — the recognition, the predict-the-output and the find-the-bug — and each is drilled with a worked chain. Fourth the plan and the doorstep. A five-day schedule makes the unit permanent, and the census of chapter 9 waits on the other side of it. Can you guess why the census comes first? Because you cannot connect what you do not yet hold. Each move feeds the next.'
  },
  {
    kind: 'para',
    text: 'Lesson 8.1 recited the creation doors. The **static factory** — a static method that returns an instance, wearing the conventional names from, of, valueOf and getInstance — was priced against the constructor census of 3.1, and it won five ways. A NAME: no constructor’s class name can offer that. No new-object obligation: caching becomes possible. Any return TYPE: an interface may be declared while the implementation is chosen. Instance CONTROL: the singleton power. And the provider door: the class behind the factory need not exist yet. Trail.of("Kalsubai", 1646) names what it builds. And the same door assembles the club’s 3-trail roster — Kalsubai at 1,646 metres, Harishchandragad at 1,422, Rajgad at 1,318 — the 4,386-metre census again. The chapter’s standing exam lens was named there too: the telescoping recognition, the builder choice and the Integer-cache trap are standing OCA questions.'
  },
  {
    kind: 'para',
    text: 'The **telescoping problem** priced the default door’s cost. Watch the constructor grow: 2 → 4 → 6 parameters. Now look at the 4-arg call Trip("Kalsubai", 500, 12, "Asha"). Which number is the 500-rupee trail fee? Which is the 12 seats? The call cannot say. The compiler cannot catch the mix-up — so a wrong number walks out the door, not an error. The **builder** repaired the silence. The TripItinerary builder — built for Kalsubai, asked for 12 seats, Asha guiding, built once — names every parameter at its call site. It hands back an object that is immutable at the end. And it leaves the invalid states unrepresentable — a trip with no seats cannot be built at all. The arithmetic is the unit’s most-quoted witness. The trail fee 500 × 12 seats = 6,000, plus the guide fee 2,400, totals 8,400 rupees for the honest Kalsubai itinerary.'
  },
  {
    kind: 'equation',
    latex: '500 \\times 12 + 2400 = 8400',
    note: 'The builder’s arithmetic, read slowly: the Kalsubai trail fee is 500 a seat, across 12 seats. Add the guide fee of 2,400. The honest itinerary total is 8,400 — immutable from the moment build() returns.'
  },
  {
    kind: 'para',
    text: 'Two verdicts and one pin closed the creation census. The utility verdict first: a class of only static methods — the club’s RosterMath — gets a private constructor, so the instantiation refusal stands at the door rather than in the documentation. Then the DI verdict: **dependency injection** — a class that needs a resource must have it passed in as a constructor parameter, never reaching out to build its own. The roster tool is handed the ledger it works on. And the **Integer cache** pin: Integer.valueOf caches the values from −128 to 127, so two boxed 100s compare true under == — one shared object answers both boxings — while two boxed 200s, beyond the cache, compare false. Why? Because == on boxes reads references, and equals is the honest comparison. Say both verdicts out loud once. The refusal stands at the door. The resource is handed in at the constructor. One craft, two doors.'
  },
  {
    kind: 'para',
    text: 'Lesson 8.2 promoted immutability from a concurrency verdict into the design default. The recipe is four rules, drawn as four seals on one object. Seal one: no setters. Seal two: all fields final. Seal three: the class final — or private constructors plus factories. Seal four: defensive copies for any mutable interior. The benefits census priced what the seals buy. The sealed object is SIMPLE — one state, forever. It is THREAD-SAFE — the 7.3 verdict, cashed. It is FREELY SHARED — no defensive copy needed on read. It is a building block every holder can trust. And the honest cost stands beside the seals: a new object per change, because the immutable never edits itself in place.'
  },
  {
    kind: 'para',
    text: 'Then the unit planted its loudest bug. A Trip carried a mutable List of 3 trails. It exposed the list through a plain getter. A caller added a 4th — and the census read 4 where the construction had pinned 3. That is 3 + 1 = 4: the silent corruption, the invalid state arriving through a legal door. The **defensive copy** fix guards both directions. Copy IN — the constructor copies its argument, so the caller retains no reference to the interior. Copy OUT — the getter returns an unmodifiable view such as List.of, so the caller’s add is refused with an exception. The lesson’s verdict is worth reciting exactly: the loud refusal is preferred over the silent corruption.'
  },
  {
    kind: 'para',
    text: 'The equals craft was deepened from 3.2’s proof. The 5 laws — reflexive, symmetric, transitive, consistent, and false for null — plus the hash law: equal objects must carry equal hash codes, with the SAME fields hashed on both sides, Objects.hash for the composite and getClass for the strict comparison. On Trail the fields are name and altitude. So two Kalsubai 1,646 trails are equal wherever they meet, and the HashSet census rides the 3.2 proof unchanged. The record verdict cashed 3.3 in one line — the TripLedger record, with final components, no setters, and equals and hashCode generated free, is the whole playbook written once. And the **with-pattern** priced the immutable’s change ritual: itinerary.withSeats(14) returns a FRESH sibling priced 500 × 14 + 2,400 = 9,400, while the original stands untouched at 8,400.'
  },
  {
    kind: 'equation',
    latex: '500 \\times 14 + 2400 = 9400',
    note: 'The with-pattern’s arithmetic, read slowly: the same Kalsubai walk, now at 14 seats. A fresh sibling at 9,400 stands beside the untouched 8,400 original. Why two objects? Because the immutable changes by rebirth, never by edit.'
  },
  {
    kind: 'para',
    text: 'Lesson 8.3 collected the traps that survive code review into one census of six, each with its fix. First, the null return. It forces a check on every caller, and one forgotten check is the NullPointerException. The fix is the **Optional** door — returning an Optional of Member, so the absence is visible in the type rather than hiding in a crash. Second, the empty collection must never be null. The empty roster is a 0-row list, and the caller’s for-each rides it cleanly, with no special case. Third, the boxed comparison trap recites the Integer cache again: == on boxed types compares references — two boxed 200s are false — so equals is the honest comparison for boxes. Three traps down, three to go. Each fix is one line, and each fix has a name you already know.'
  },
  {
    kind: 'para',
    text: 'The other three traps are priced just as sharply. Fourth, the quadratic concatenation: a loop building one string from 5,000 appends re-copies the growing buffer on every pass. The answer is the linear **StringBuilder**. Fifth, the float exactness echo — 0.1 + 0.2 = 0.30000000000000004, the ch.2 lesson cashed — which prices the rupee ledger in integers, never in floating point. Sixth, the hidden varargs array: an allocation behind every call, even the call with no arguments. So varargs stays off the performance-critical path, where named parameters carry the weight.'
  },
  {
    kind: 'equation',
    latex: '0.1 + 0.2 = 0.30000000000000004',
    note: 'The float exactness echo, read slowly: binary fractions cannot hold decimal tenths exactly, and the wobble above is the proof. So money is counted in integers — the rupee ledger never rides a double.'
  },
  {
    kind: 'para',
    text: 'The ecosystem tour closed the lesson with the build census and the test discipline. Maven (2004) and Gradle (2012) are the two standard build doors. Maven brings the pom.xml and its convention over configuration. Gradle brings the build.gradle, its incremental builds and its Kotlin/Groovy DSL. And every dependency they resolve is named by the group / artifact / version triple. JUnit is the standard test frame: @Test marks a method as a test, the assertion census runs assertEquals, assertTrue and assertThrows, and each test walks arrange-act-assert. The suite cycles red-green-refactor — fail first, pass honestly, clean without breaking. And the **coverage** honesty priced the vanity number: coverage measures what ran, not what was checked. The honest test is the one that fails when the code breaks.'
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The unit in one sentence',
    text: 'Ask how an object is born before asking what it holds. The door you choose — factory, builder, or plain constructor — is the first design decision. The immutability of what that door produces is the second. And the census of ways the result can still betray you — six traps, six fixes — is the third. Unit 8 is those three questions asked in order, and chapter 9 synthesizes every answer the book has given. In five-year-old words: before you play with a new toy, ask three things about it. Which shop did it come from? Can it break while you play? Where are its sharp edges? Shop, sturdiness, sharp edges — that is unit 8, start to finish.'
  },
  {
    kind: 'table',
    caption: 'The unit census at a glance — four lessons, one arc, every witness pinned.',
    head: ['Seat', 'The vocabulary it owns', 'The pinned witnesses'],
    rows: [
      ['8.1 The creation idioms', 'the static factory and its five wins, the telescoping problem, the builder walk, the utility private door, the DI verdict, the Integer cache', 'the five wins · the 4-arg ambiguity · the builder’s 8,400 · RosterMath · the cache −128 to 127 (100 true, 200 false) · the 4,386-metre roster'],
      ['8.2 The immutability playbook', 'the 4-rule recipe, the benefits census, the exposure bug, defensive copies, the equals craft (5 laws + the hash law), the record, the with-pattern', 'the exposure 3 + 1 = 4 · copy in, copy out · two Kalsubai 1,646 trails equal · withSeats(14) = 9,400 beside the untouched 8,400'],
      ['8.3 The pitfalls census + the ecosystem', 'the six traps and their fixes, the Optional door, the StringBuilder, the integer ledger, Maven and Gradle, the JUnit discipline, the coverage honesty', '0.1 + 0.2 = 0.30000000000000004 · Maven 2004 / Gradle 2012 · @Test, arrange-act-assert, red-green-refactor · what ran is not what was checked'],
      ['8.R This review', 'the census recited, the map walked edge by edge, the exam craft drilled, the week plan, the doorstep', '3 content seats + this review = 4 lessons · the map’s three stations and two emblems · the ch.9 census of three']
    ]
  },
  {
    kind: 'algorithm',
    title: 'The unit in one program — three seats, one walk',
    lines: [
      { code: 'Trail kalsubai = Trail.of("Kalsubai", 1646);', note: 'The factory door of 8.1. It has a name for what it builds. The 1,646-metre trail arrives.' },
      { code: 'Trip monsoon = new Trip(List.of(kalsubai,', note: 'The 3-trail roster is copied in at the door. List.of hands the constructor a list nobody can edit.' },
      { code: '    Trail.of("Harishchandragad", 1422), Trail.of("Rajgad", 1318)));', note: 'The full roster: 1,646 + 1,422 + 1,318 = 4,386 metres. One named door assembled it all.' },
      { code: 'System.out.println(monsoon.trails().size());', note: 'The census reads 3. The construction pinned it, and the guarded doors keep it pinned.' },
      { code: 'TripItinerary it = new TripItinerary.Builder("Kalsubai")', note: 'The builder walk of 8.1. The parameters arrive named at their call sites.' },
      { code: '    .seats(12).guide("Asha").build();', note: 'The result is immutable. The invalid states were never representable.' },
      { code: 'System.out.println(it.total());', note: 'The arithmetic: 500 × 12 = 6,000, plus the guide fee 2,400.' },
      { code: 'TripItinerary bigger = it.withSeats(14);', note: 'The with-pattern of 8.2. The change is a rebirth: a fresh sibling, the original untouched.' },
      { code: 'System.out.println(it.total() + " " + bigger.total());', note: 'Both totals print, and the split is the whole lesson.' },
      { code: 'Integer a = 100, b = 100, c = 200, d = 200;', note: 'The cache bench. valueOf boxes −128 to 127 once, and builds fresh beyond.' },
      { code: 'System.out.println((a == b) + " " + (c == d));', note: 'The cache decides. The two 100s share one object. The two 200s do not.' },
      { code: 'Optional<Member> guide = roster.find("Asha");', note: 'The Optional door of 8.3. Absence is visible in the type, never hidden in a null.' }
    ],
    note: 'Twelve lines carry all three seats. The factory names the roster. The builder books the itinerary. The with-pattern rebirths it. The cache splits the box comparisons. And the Optional door reports absence without a null. The printed lines are pinned in the table below.'
  },
  {
    kind: 'table',
    caption: 'The program’s four printed lines — every number pinned by the unit’s census.',
    head: ['The printed line', 'What it witnesses'],
    rows: [
      ['3', 'the guarded interior — the Trip was built with 3 trails and no caller can add a 4th'],
      ['8400', 'the builder’s arithmetic — 500 × 12 = 6,000 plus the guide fee 2,400'],
      ['8400 9400', 'the with-pattern — the fresh 14-seat sibling beside the untouched original'],
      ['true false', 'the Integer cache — the two boxed 100s share one object, the two boxed 200s do not']
    ]
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The review’s three temptations',
    text: 'Reciting a census is not knowing it. Three temptations wait here. The first temptation: nodding at the five factory wins without the pricing that earned them. The telescoping 4-arg call is the concrete silence the factory and the builder answer — and the exam asks for the call, not the slogan. The second temptation: calling the builder fluent sugar. It is not decoration. The named call sites repair a real ambiguity the compiler cannot catch, priced at 8,400 rupees on the Kalsubai walk. The third temptation: treating the Integer cache as folklore. It is a range, −128 to 127, with two pinned verdicts — two boxed 100s true, two boxed 200s false — that the predict-the-output question prints verbatim. Remember this: every slogan collapses a law the exam tests.'
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'unit census',
        def: 'The recital of a unit’s lessons as one counted list. Here: 3 content seats plus this review, walking one arc — from the creation doors, through the immutable design, to the professional traps.'
      },
      {
        term: 'static factory',
        def: 'A static method that returns an instance. It wears the conventional names from, of, valueOf and getInstance. And it holds five wins over any constructor: a name, no new-object obligation, any return type, instance control, and the provider door.'
      },
      {
        term: 'telescoping problem',
        def: 'The constructor that grows 2 → 4 → 6 parameters until its positional calls turn silent. Trip("Kalsubai", 500, 12, "Asha") cannot say which number is the fee and which the seats — and the compiler cannot catch the swap.'
      },
      {
        term: 'builder',
        def: 'The object that collects its parameters through named, chainable methods. The TripItinerary builder chains Kalsubai, then 12 seats, then the guide Asha, then the build. It hands back an immutable result whose invalid states were never representable.'
      },
      {
        term: 'dependency injection (DI)',
        def: 'The verdict that a class receives its resources as constructor parameters, rather than reaching out to build them. The roster tool is handed the ledger. It never constructs its own.'
      },
      {
        term: 'Integer cache',
        def: 'The range −128 to 127 inside which Integer.valueOf hands back one shared boxed object. Two boxed 100s compare true under ==. Two boxed 200s compare false.'
      },
      {
        term: 'defensive copy',
        def: 'The fresh copy taken at a boundary, so a mutable interior never leaks. The argument is copied in at the constructor. The unmodifiable view is handed out at the getter.'
      },
      {
        term: 'with-pattern',
        def: 'The immutable’s change ritual. withSeats(14) returns a fresh sibling priced 9,400 while the 8,400 original stands untouched. The immutable changes by rebirth, never by edit.'
      }
    ]
  },
  {
    kind: 'example',
    title: 'Illustration 1. Retell the effective-craft journey, station by station',
    steps: [
      'Take the journey as the club takes a trek: three stations, one trail. Retell it without looking back at the lessons.',
      'So, station one is the creation doors (8.1). The professional’s objects enter through chosen doors — the static factory with its five wins, the builder with its named call sites, the utility class with its private door, the resource passed in by dependency injection. And the telescoping constructor’s 4-arg ambiguity was the price of the default door. The builder walk repaired it, pricing the Kalsubai itinerary at 500 × 12 = 6,000 plus 2,400 = 8,400.',
      'Now, station two is the immutable design (8.2). The four seals — no setters, all fields final, the class final, defensive copies — bought the benefits census: simple, thread-safe and freely shared, at the honest cost of a new object per change. The exposure bug was caught leaking 3 + 1 = 4 through a plain getter, and fenced with copy in, copy out. And the with-pattern priced the change honestly at 9,400, with the 8,400 original untouched.',
      'Now, station three is the professional traps (8.3). Six traps with six fixes — the null return against the Optional door, empty never null, the boxed comparison against the cache, the quadratic concatenation against the linear StringBuilder, the float exactness echo 0.1 + 0.2 = 0.30000000000000004 against the integer ledger, the hidden varargs array against named parameters. And the ecosystem holds it all honest: Maven 2004 and Gradle 2012, JUnit’s arrange-act-assert inside red-green-refactor, and the coverage honesty that separates what ran from what was checked.',
      'Hence the retell. Creation is a choice. Immutability is a design. The pitfalls are a census. Three stations, one arc — the craft that marks a professional. And the doorstep of chapter 9 stands at the end of the trail.'
    ],
    answer: 'One arc: choice at creation, design in immutability, census in the pitfalls — five wins, four seals, six fixes; 8,400 the builder’s price, 9,400 the with-pattern’s sibling, and the ecosystem holding all of it honest.'
  },
  {
    kind: 'figure',
    caption: 'The Unit 8 concept map. The three content seats sit as stations on one spine — the creation doors, the immutable design, the professional traps — each carrying its one-line laws and its pinned witnesses. Beneath them stand the unit’s two emblems: the builder chain ending in the immutable 8,400 itinerary, and the test cycle — red, green, refactor — with arrange, act and assert inside. The spine continues on to chapter 9.',
    svg: jav8RMapSvg()
  }
]

// ---------------------------------------------------------------------------
// seat 8R part part-jav8R-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE WEEK PLAN: the five-day board — one content    */
/* seat per day for three days, the map redrawn on day 4, and the     */
/* ch.9 doorstep standing on day 5, banner drawn beneath.            */
/* ------------------------------------------------------------------ */

function jav8RWeekSvg(): string {
  const days = [
    { chip: 'Day 1', color: '#2563eb', title: '8.1 Creation idioms', d1: 'the five factory wins', d2: 'builder 8,400 · cache' },
    { chip: 'Day 2', color: '#2563eb', title: '8.2 The playbook', d1: 'four seals · exposure', d2: '3 + 1 = 4 · with 9,400' },
    { chip: 'Day 3', color: '#2563eb', title: '8.3 Traps + ecosystem', d1: 'six traps · six fixes', d2: 'Maven 2004 · Gradle 2012' },
    { chip: 'Day 4', color: '#7c3aed', title: 'Redraw the map', d1: 'three stations', d2: 'witnesses from memory' },
    { chip: 'Day 5', color: '#7c3aed', title: 'The doorstep', d1: 'ch.9 census of three', d2: 'platform · craft · doors' }
  ]
  const xs = [36, 240, 444, 648, 852]
  let s = '<svg viewBox="0 0 1092 272" role="img" aria-label="The week plan board: Day 1 the creation idioms — the five factory wins, the builder 8,400, the Integer cache. Day 2 the immutability playbook — four seals, the exposure 3 plus 1 equals 4, the with-pattern 9,400. Day 3 the pitfalls census and the ecosystem — six traps, six fixes, Maven 2004, Gradle 2012. Day 4 redraw the map — three stations, witnesses from memory. Day 5 the doorstep — the chapter 9 census of three: the platform on one page, the craft census at exam level, and the doorsteps Backend Engineering’s Spring ecosystem and the JVM’s modern language family.">'
  s += '<defs><marker id="j8rWeekArr" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#64748b"/></marker></defs>'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<text x="36" y="40" font-size="12" fill="#64748b">the five-day board — three seats, one redraw, one doorstep</text>'
  xs.forEach((x, i) => {
    const d = days[i]
    s += `<rect x="${x}" y="56" width="188" height="112" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`
    s += `<rect x="${x + 10}" y="66" width="52" height="18" rx="5" fill="${d.color}"/>`
    s += `<text x="${x + 36}" y="79" font-size="12" fill="#ffffff" text-anchor="middle" font-weight="700">${d.chip}</text>`
    s += `<text x="${x + 10}" y="106" font-size="13" fill="#1e293b" font-weight="700">${d.title}</text>`
    s += `<text x="${x + 10}" y="128" font-size="12" fill="#334155">${d.d1}</text>`
    s += `<text x="${x + 10}" y="146" font-size="12" fill="#334155">${d.d2}</text>`
  })
  for (let i = 0; i < 4; i++) {
    const x1 = xs[i] + 188 + 2
    const x2 = xs[i + 1] - 3
    s += `<line x1="${x1}" y1="112" x2="${x2}" y2="112" stroke="#64748b" stroke-width="1.5" marker-end="url(#j8rWeekArr)"/>`
  }
  s += '<line x1="946" y1="168" x2="946" y2="196" stroke="#64748b" stroke-width="1.5" marker-end="url(#j8rWeekArr)"/>'
  s += '<rect x="36" y="200" width="1004" height="64" rx="8" fill="#059669"/>'
  s += '<text x="56" y="224" font-size="13" fill="#ffffff" font-weight="700">the doorstep — ch.9 “The Synthesis and the Doorstep”</text>'
  s += '<text x="56" y="246" font-size="12" fill="#ffffff">the platform on one page · the craft census at exam level · the doorsteps: the Spring ecosystem, the JVM’s language family</text>'
  s += '</g></svg>'
  return s
}

export const blocks8Rb: Block[] = [
  {
    kind: 'heading',
    text: 'The Concept Map, Walked Edge by Edge'
  },
  {
    kind: 'para',
    text: 'The figure above draws the unit the way the club draws a trail. Three stations sit on one spine. The creation doors feed the immutable design. The immutable design feeds the professional traps. Beneath the spine stand the unit’s two emblems: the builder chain and the test cycle. Here is the thing to notice. The map’s value is not the stations. It is the edges — the reasons each lesson needed the next. This section walks all of them. The full chain runs from the constructor to the factory. From the factory to the cache. From the cache to the builder. From the builder to the immutable result. From the sealed result to the guarded exposure. From the guarded object to the equals contract. From the contract to the fenced pitfalls. And from the fences to the ecosystem. Read each edge as a question one lesson asked — and the next lesson answered.'
  },
  {
    kind: 'para',
    text: 'The first edge runs from the constructor to the factory. It is the edge of the NAME. Chapter 3’s constructor census was honest but mute. A constructor says only the class name. And when a class needs several births — the roster, the ledger, the placeholder — the constructor must whisper through overloading. The static factory speaks. Trail.of("Kalsubai", 1646) says what it builds. And the five wins follow from the name: no new-object obligation, any return type, instance control, the provider door. The recognition shape of the exam lives on this edge. Given a job, the professional names the door. The door is the first design decision.'
  },
  {
    kind: 'para',
    text: 'The second edge runs from the factory to the cache. It is the edge of instance CONTROL. A factory that may return a cached object is a factory that owns its births. And the Java library itself ships the sharpest example. Integer.valueOf keeps one shared box for each value from −128 to 127. Two boxed 100s therefore name one object, and == prints true. Two boxed 200s sit beyond the cache. They name two fresh objects, and == prints false. The edge’s lesson is double-edged. Instance control is a factory power. And the cache it powers is a trap for anyone who compares boxes with == instead of equals.'
  },
  {
    kind: 'para',
    text: 'The third edge runs to the builder. It is the edge of the NAMED CALL SITE. The telescoping constructor grew 2 → 4 → 6 parameters. Now its 4-arg call Trip("Kalsubai", 500, 12, "Asha") is a silence. The compiler accepts the fee and the seats in either order. The wrong number walks out the door — not an error. The builder answers by naming every parameter where it is supplied. .seats(12) cannot be the fee. .guide("Asha") cannot be the seats. And build() closes the walk with an immutable result whose invalid states were never representable. The 8,400 itinerary is this edge’s witness. It is priced at 500 × 12 = 6,000 plus the 2,400 guide fee — and it is impossible to book with the numbers swapped.'
  },
  {
    kind: 'para',
    text: 'The fourth edge runs from the builder to its result. It is the edge of the SEALS. The builder’s product is born immutable — no setters, all fields final, the class final, defensive copies for any mutable interior. That is why the builder and the recipe belong to one craft. The builder is the recipe’s delivery room. The benefits census rides across the edge. The sealed object is simple, thread-safe and freely shared, at the honest cost of a new object per change. And that cost is not a footnote. It is the with-pattern’s whole reason — the fresh 9,400 sibling standing beside the untouched 8,400 original.'
  },
  {
    kind: 'para',
    text: 'The fifth edge is the unit’s loudest. The immutable result still carries a mutable interior — and an unguarded interior leaks. The Trip was built with a List of 3 trails and a plain getter. The getter handed the caller the interior itself. The caller’s 4th trail made the census read 4 where construction pinned 3. No exception. No warning. The corruption arrived through a legal door. The defensive copies seal both directions. The constructor copies its argument IN — the caller holds nothing of the interior. The getter hands an unmodifiable view OUT — the add is refused loudly. This edge is the find-the-bug shape’s favourite plant. Illustration 4 audits it cold.'
  },
  {
    kind: 'para',
    text: 'The sixth edge runs to the equals contract. Why? Because a freely shared object is only as good as its identity. The 5 laws — reflexive, symmetric, transitive, consistent, and false for null — and the hash law — equal objects, equal hash codes — were cashed from 3.2’s proof. The recipe is pinned: the SAME fields on both sides, Objects.hash for the composite, getClass for the strict comparison. On Trail the fields are name and altitude. So two Kalsubai 1,646 trails are equal wherever they meet, and the HashSet census holds. The record verdict stands at the end of this edge. Final components and generated equals and hashCode — the whole contract written by the compiler. The bug class is dead by construction.'
  },
  {
    kind: 'para',
    text: 'The last two edges close the map. The guarded, equal, immutable object still meets the world. And the world is a census of traps: the null return, the null-for-empty confusion, the boxed comparison, the quadratic concatenation, the float exactness echo, the hidden varargs array. Six traps, each fenced with its fix. Beyond the traps sits the ecosystem that polices them. The build doors — Maven 2004 with the pom.xml, Gradle 2012 with the build.gradle — resolving every dependency by the group / artifact / version triple. And the JUnit test cycle — @Test, the assertion census, arrange-act-assert, red-green-refactor — with the coverage honesty keeping score. The two emblems beneath the map’s spine are these edges made visible. The builder chain produces a trustworthy object. And the test cycle keeps it honest.'
  },
  {
    kind: 'table',
    caption: 'The concept map redrawn as a table — the law each seat taught, with its pinned witness.',
    head: ['Seat', 'The law it taught', 'The pinned witness'],
    rows: [
      ['8.1', 'Objects enter through chosen doors — the factory’s five wins, the builder’s named call sites, the private door, the injected resource', 'the 4-arg ambiguity · the builder’s 8,400 · the cache −128 to 127 (100 true, 200 false)'],
      ['8.2', 'The well-made class is immutable — four seals, guarded doors, and equality on the same fields both sides', '3 + 1 = 4 · copy in, copy out · two Kalsubai 1,646 trails equal · withSeats(14) = 9,400'],
      ['8.3', 'The betrayals are a census with a fix each — and the ecosystem polices the fence', 'the six traps with six fixes · Maven 2004 / Gradle 2012 · red-green-refactor · the coverage honesty'],
      ['8.R', 'The spine holds, and the trail continues into the synthesis', 'the census recited · the map redrawn · the doorstep named']
    ]
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The spine, as one law',
    text: 'Every lesson of unit 8 reduces to one question asked three times: what does this class promise? The creation door promises how it is born. The four seals promise that it never changes behind your back. The pitfalls census promises the betrayals are named and fenced. In five-year-old words: every toy in this unit comes with a promise. The shop promises how it was made. The sturdy toy promises never to change. And the first-aid kit promises the sharp edges are all listed. Ask the promise before the code — the factory names it, the builder spells it, the record generates it, the test enforces it. And all three exam shapes are this one question in costume.'
  },
  {
    kind: 'heading',
    text: 'The Exam Craft — the Unit’s Question Shapes'
  },
  {
    kind: 'para',
    text: 'This unit’s exams ask in three shapes. The **recognition** question names a job and asks for the door — which creation idiom fits, and why. The OCA register asks it as the telescoping-versus-builder choice and the factory-versus-constructor call. The **predict-the-output** question prints a program and demands its exact lines. This unit’s signatures are the Integer cache — two boxed 100s true, two boxed 200s false — and the boxed comparison riding it. The **find-the-bug** question plants one broken law — the exposure, the telescoping ambiguity, the null-returning find — and asks for the law’s name and the repair. The OCP register favours the exposure and the null-versus-empty recognition. Three worked chains follow, coldest shape first. Why first? Because the predict-the-output is the one no bluff survives.'
  },
  {
    kind: 'algorithm',
    title: 'The exam bench — the cache, four prints',
    lines: [
      { code: 'Integer a = 100;', note: 'The boxing consults the cache. 100 sits inside −128 to 127.' },
      { code: 'Integer b = 100;', note: 'The SAME cached box answers. The two variables name one object.' },
      { code: 'Integer c = 200;', note: 'Beyond the cache. This boxing builds a fresh object.' },
      { code: 'Integer d = 200;', note: 'Another fresh object. A second reference, a second birth.' },
      { code: 'System.out.println(a == b);', note: 'One reference compared with itself: true.' },
      { code: 'System.out.println(c == d);', note: 'Two references to two objects: false. The pinned trap.' },
      { code: 'System.out.println(a.equals(b));', note: 'equals reads the wrapped value: true, cached or not.' },
      { code: 'System.out.println(c.equals(d));', note: 'The values match at 200: true. The operator split is the whole lesson.' }
    ],
    note: 'Four printed lines: true, false, true, true. The cache decides the == lines. equals decides by value. Illustration 2 walks this bench cold — exactly as an exam room demands.'
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk an Integer-cache predict-the-output cold',
    steps: [
      'Take the bench cold, the way an exam room demands. Four boxings. Four prints. Predict all four lines before reading on.',
      'So, the first line. Both 100-boxings ask valueOf for 100, and 100 sits inside the cache of −128 to 127. The SAME cached object answers twice. a == b compares one reference with itself, and prints true.',
      'Now, the second line. 200 sits beyond the cache, so each boxing builds a fresh object. c == d compares two references to two different objects, and prints false.',
      'Now, the third and fourth lines. equals on boxes reads the WRAPPED VALUES. a.equals(b) prints true. And c.equals(d) prints true — cached or not.',
      'Check the law that split them. == reads references, and the cache decides which references match. equals reads values. So the honest comparison for boxes is equals. And the exam’s trap is printing == where equals belongs.',
      'Hence the four lines: true, false, true, true. The cache’s range −128 to 127 decides the operator’s verdicts.'
    ],
    answer: 'true · false · true · true — the cache (−128 to 127) decides the == lines; equals decides by value.'
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Why the exams love the cache',
    text: 'The Integer-cache question is invisible in the source: nothing about Integer a = 100 looks trapped. The trap is a range, −128 to 127, and the verdicts split on it — two boxed 100s print true, two boxed 200s print false — because == reads references and the cache decides which references match. The honest answer needs BOTH laws: the cache’s range, and the reference semantics of ==. In five-year-old words: some toys come from a big shared toy box, and some are made fresh just for you. Two friends asking for the same small toy get the very same one. Two friends asking for a big toy each get their own. == asks “same toy?”, not “same size?” — and only equals asks “same size?”. If a question ever prints == on boxed types, recite the range before answering.'
  },
  {
    kind: 'para',
    text: 'The recognition shape is the unit’s fastest points — and its slowest trap. It is won by pricing doors, not by memorising them. Here is the bench. A plain, fully-known carrier takes the constructor. A named creation with caching or instance control takes the static factory. Many parameters that must be named take the builder. A static-only class takes the private constructor — the club’s RosterMath. And a class that needs a resource takes it as a constructor parameter — the DI verdict. Every door was priced on the club this unit. Illustration 3 runs the whole bench at exam speed.'
  },
  {
    kind: 'example',
    title: 'Illustration 3. Recognition — which creation door for which job',
    steps: [
      'Take the recognition question as it arrives. Five club jobs. Five doors on the bench. Match each job to its door before reading on.',
      'So, job one: build the named 3-trail roster. The static factory — Trail.of — because the five wins are exactly what the job needs. A name that says what it builds. No new-object obligation. Any return type. Instance control. And the provider door.',
      'Now, job two: book the 12-seat Kalsubai itinerary with Asha guiding. The builder — Kalsubai chained, then 12 seats, then the guide Asha, then the build. Why? The parameters are many, and they must be named at their call sites. The telescoping constructor’s 4-arg ambiguity is the door this job must not take.',
      'Now, job three: house the roster’s static calculations. The utility class with its PRIVATE constructor — RosterMath — because a static-only class should refuse instantiation at the door, not in the documentation. And job four: give the tool its ledger. Dependency injection — the resource passed in as a constructor parameter, because the class must not reach out and build its own.',
      'Check job five: box the value 100. The valueOf door — whose cache from −128 to 127 may hand back a shared object. That is the door the predict-the-output question traps.',
      'Hence the recognition verdict: factory, builder, private door, injected resource, cached box. Five doors — and the exam’s recognition shape is this bench under a timer.'
    ],
    answer: 'Trail.of the factory for the roster · the builder for the itinerary · RosterMath’s private door for the static craft · the handed-in ledger for the DI verdict · valueOf’s cache for the boxing — five jobs, five doors.'
  },
  {
    kind: 'para',
    text: 'The find-the-bug shape is won by naming laws, not by staring at characters. The unit’s three standing plants: the exposure — a constructor that stores its List argument directly, beside a getter that returns the field. The telescoping ambiguity — the 4-arg positional call with two bare numbers. And the null-returning find — a method that answers a miss with null and forces the check on every caller. The bench below plants all three. Illustration 4 audits them in one chain.'
  },
  {
    kind: 'algorithm',
    title: 'The exam bench — three planted bugs',
    lines: [
      { code: '// snippet A — the exposure', note: 'The plant: a mutable interior with both doors open.' },
      { code: 'class Trip {', note: 'A trainee’s Trip, carrying trails.' },
      { code: '  private final List<Trail> trails;', note: 'final refuses REASSIGNMENT. It does not freeze the list object the field names.' },
      { code: '  Trip(List<Trail> source) { trails = source; }', note: 'BUG, door 1: no copy in. The caller keeps a live reference to the interior.' },
      { code: '  List<Trail> trails() { return trails; }', note: 'BUG, door 2: no copy out. The getter hands out the interior itself.' },
      { code: '}', note: 'The class closes. The trap is armed.' },
      { code: '// snippet B — the telescoping ambiguity', note: 'The plant: two same-typed numbers in a positional call.' },
      { code: 'Trip weekend = new Trip("Kalsubai", 500, 12, "Asha");', note: 'The 4-arg draft. Which number is the 500-rupee fee? Which the 12 seats? The compiler cannot say.' },
      { code: '// snippet C — the null-returning find', note: 'The plant: absence reported as a value.' },
      { code: 'Member find(String name) {', note: 'The roster’s find — every caller now owes a null check.' },
      { code: '  for (Member m : roster) { if (m.name().equals(name)) return m; }', note: 'The hit returns the member. The miss is the trap.' },
      { code: '  return null;', note: 'BUG: one forgotten check downstream is the NullPointerException.' },
      { code: '}', note: 'The bench closes. Illustration 4 audits all three.' }
    ],
    note: 'Three snippets, three broken laws. The exposure law: both doors open. The named-parameter law: the ambiguous positional call. The absence law: null where a type could speak. None of them fails to compile — and that is exactly what makes them exam plants.'
  },
  {
    kind: 'example',
    title: 'Illustration 4. Find-the-bug — the triple audit',
    steps: [
      'Take the three planted snippets one at a time. The Trip that stores its List argument directly and returns the field from its getter. The 4-arg Trip call with two bare numbers. The find that returns null on a miss.',
      'So, snippet A breaks the exposure law twice — no copy in, no copy out. Its symptom is the silent corruption. The caller adds a 4th trail to the 3-trail list. The census reads 4 where construction pinned 3. No exception fires.',
      'Now, snippet B breaks no law the compiler knows — and that is the trap. The telescoping call compiles with the fee and the seats swapped. A wrong number walks out, not an error. The repair names every parameter through the builder’s call sites.',
      'Now, snippet C forces a null check on every caller. One forgotten check is the NullPointerException. The repair is the Optional door — it makes the absence visible in the type, instead of in a crash.',
      'Check the pattern across all three. Each bug is a broken LAW — the exposure law, the named-parameter law, the absence law. Find-the-bug is won by naming the law each line relies on, then checking it.',
      'Hence the repairs. Copy in and copy out. Build with named call sites. Return the Optional. Three laws, three one-line answers.'
    ],
    answer: 'The exposure (repair: copy in, copy out) · the telescoping ambiguity (repair: the builder’s named call sites) · the null-returning find (repair: the Optional door).'
  },
  {
    kind: 'list',
    items: [
      'The telescoping recognition. A 4-arg positional call with two same-typed numbers is the standing OCA plant. Name the ambiguity, then choose the builder.',
      'The Integer-cache trap. Two boxed 100s print true. Two boxed 200s print false. The range −128 to 127 decides — and equals is the honest comparison.',
      'The exposure find-the-bug. A final field holding a mutable List still leaks through a plain getter. final refuses reassignment, never mutation.',
      'The null-versus-empty recognition. The empty roster is a 0-row list, never a null. And a find that misses returns an Optional, never a bare null.',
      'The concatenation verdict. 5,000 appends through + re-copy the growing buffer — the quadratic trap. The StringBuilder walks it once.',
      'The float exactness echo. 0.1 + 0.2 = 0.30000000000000004. Money lives in integers, never in floating point.'
    ]
  },
  {
    kind: 'heading',
    text: 'The Week Plan and the Doorstep'
  },
  {
    kind: 'para',
    text: 'The unit closes better than it opens — if the closing is scheduled. Day 1 reopens 8.1. The five factory wins recited. The telescoping 4-arg ambiguity named. The builder walk rebuilt by hand, until the 8,400 total is a reflex. And the cache −128 to 127 pinned with its two verdicts. Day 2 reopens 8.2. The four seals. The benefits census. The exposure bug replayed as 3 + 1 = 4. And the with-pattern priced at 9,400, with the original untouched at 8,400. Day 3 reopens 8.3. The six traps against their six fixes. Maven 2004 and Gradle 2012. The JUnit census with arrange-act-assert inside red-green-refactor. And the coverage honesty. Day 4 is the honest test: redraw the concept map from memory — three stations, two emblems, every witness in place — and check it against the figure. The witness that will not come back is the lesson to reopen. Day 5 stands on the doorstep, and reads chapter 9’s census of three before crossing. That is the whole plan. Three days to reopen. One day to redraw. One day to cross. Nothing in it is new, and nothing in it is extra.'
  },
  {
    kind: 'figure',
    caption: 'The week plan. One content seat per day for three days — the creation idioms, the immutability playbook, then the pitfalls census and the ecosystem. Day 4 redraws the concept map from memory. Day 5 stands on the doorstep. The banner marks chapter 9, “The Synthesis and the Doorstep”, with its census of three.',
    svg: jav8RWeekSvg()
  },
  {
    kind: 'para',
    text: 'The redraw is not decoration. It is the review’s one real examination. A census recited from the page feels like knowledge — but it tests like a slogan. A map redrawn from memory shows exactly which station is weak. That is retrieval practice: pulling the knowledge out, rather than pushing it in again. And retrieval is what turns a unit from visited into owned. When the map comes back whole — three stations, two emblems, every witness in place — the unit is done, and the trail keeps going. Day 5 stands on the doorstep. And the census waiting there has three items. One club tip: draw the spine first, then the three stations, then the witnesses under each. The map you can draw is the map you own.'
  }
]

// ---------------------------------------------------------------------------
// seat 8R part part-jav8R-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Solution figure — THE EXAM-CRAFT PLATE: the three question        */
/* shapes of the unit (recognition / predict-the-output / find-the-   */
/* bug), each with its standing traps named.                           */
/* ------------------------------------------------------------------ */

function jav8RCraftSvg(): string {
  const panels = [
    {
      title: 'Recognition',
      s1: 'which creation door for',
      s2: 'which job — price all five',
      t1: 'constructor · factory · builder',
      t2: 'RosterMath · the DI verdict'
    },
    {
      title: 'Predict the output',
      s1: 'walk every line — never',
      s2: 'guess from the last one',
      t1: 'the cache: 100 true · 200 false',
      t2: '== on boxes reads references'
    },
    {
      title: 'Find the bug',
      s1: 'name the law each line',
      s2: 'relies on — then check it',
      t1: 'exposure 3 + 1 = 4 · telescoping',
      t2: 'the null-returning find'
    }
  ]
  const xs = [36, 384, 732]
  let s = '<svg viewBox="0 0 1092 214" role="img" aria-label="The exam-craft plate: three question shapes. Recognition — which creation door for which job, with the constructor, the factory, the builder, RosterMath and the DI verdict on the bench. Predict the output — walk every line, never guess; the standing traps are the Integer cache with 100 true and 200 false, and == on boxes reading references. Find the bug — name the law each line relies on, then check it; the standing plants are the exposure 3 plus 1 equals 4, the telescoping ambiguity and the null-returning find.">'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<text x="36" y="28" font-size="12" fill="#64748b">the exam craft — three shapes, three strategies</text>'
  xs.forEach((x, i) => {
    const p = panels[i]
    s += `<rect x="${x}" y="44" width="316" height="150" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`
    s += `<rect x="${x}" y="44" width="316" height="26" rx="8" fill="#2563eb"/>`
    s += `<rect x="${x}" y="58" width="316" height="12" fill="#2563eb"/>`
    s += `<text x="${x + 16}" y="62" font-size="13" fill="#ffffff" font-weight="700">${p.title}</text>`
    s += `<text x="${x + 16}" y="94" font-size="12" fill="#334155">${p.s1}</text>`
    s += `<text x="${x + 16}" y="112" font-size="12" fill="#334155">${p.s2}</text>`
    s += `<line x1="${x + 16}" y1="124" x2="${x + 300}" y2="124" stroke="#94a3b8" stroke-width="1"/>`
    s += `<text x="${x + 16}" y="146" font-size="12" fill="#2563eb">${p.t1}</text>`
    s += `<text x="${x + 16}" y="166" font-size="12" fill="#d97706">${p.t2}</text>`
  })
  s += '</g></svg>'
  return s
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE INTEGER-CACHE PLATE: the cache band −128 to   */
/* 127, the two boxed 100s sharing one object (true), the two boxed   */
/* 200s beyond it (false), and the honest-comparison law beneath.     */
/* ------------------------------------------------------------------ */

function jav8RCacheSvg(): string {
  let s = '<svg viewBox="0 0 1012 296" role="img" aria-label="The Integer-cache plate: Integer.valueOf keeps one shared box for each value from −128 to 127. Two boxed 100s both receive the SAME cached object, so a double-equals prints true. Two boxed 200s sit beyond the cache — no entry exists, each boxing builds a fresh object — so a double-equals prints false. equals reads values and prints true for both pairs. The honest comparison: double-equals for primitives, equals for boxes.">'
  s += '<defs><marker id="j8rCacheArr" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#2563eb"/></marker><marker id="j8rCacheArr2" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#d97706"/></marker></defs>'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<text x="36" y="26" font-size="12" fill="#64748b">Integer.valueOf keeps one shared box for each value from −128 to 127 — beyond the range, every boxing builds fresh</text>'
  s += '<rect x="256" y="40" width="500" height="36" rx="8" fill="#2563eb"/>'
  s += '<text x="506" y="63" font-size="13" fill="#ffffff" text-anchor="middle" font-weight="700">the cache — one shared box per value · −128 to 127</text>'
  s += '<line x1="306" y1="76" x2="306" y2="100" stroke="#2563eb" stroke-width="1.5" marker-end="url(#j8rCacheArr)"/>'
  s += '<text x="746" y="94" font-size="12" fill="#dc2626" text-anchor="middle">no cache entry for 200</text>'
  s += '<rect x="36" y="104" width="440" height="136" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>'
  s += '<text x="48" y="126" font-size="13" fill="#1e293b" font-weight="700">two boxed 100s — the cache answers</text>'
  s += '<rect x="70" y="138" width="130" height="26" rx="5" fill="#1e293b"/>'
  s += '<text x="135" y="155" font-size="12" fill="#ffffff" text-anchor="middle">Integer a = 100</text>'
  s += '<rect x="230" y="138" width="130" height="26" rx="5" fill="#1e293b"/>'
  s += '<text x="295" y="155" font-size="12" fill="#ffffff" text-anchor="middle">Integer b = 100</text>'
  s += '<line x1="135" y1="164" x2="200" y2="174" stroke="#2563eb" stroke-width="1.5" marker-end="url(#j8rCacheArr)"/>'
  s += '<line x1="295" y1="164" x2="270" y2="174" stroke="#2563eb" stroke-width="1.5" marker-end="url(#j8rCacheArr)"/>'
  s += '<rect x="170" y="174" width="140" height="20" rx="5" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>'
  s += '<text x="240" y="188" font-size="12" fill="#1e293b" text-anchor="middle">the ONE cached 100</text>'
  s += '<text x="48" y="222" font-size="13" fill="#059669" font-weight="700">a == b → true — one object, two names</text>'
  s += '<rect x="536" y="104" width="440" height="136" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>'
  s += '<text x="548" y="126" font-size="13" fill="#1e293b" font-weight="700">two boxed 200s — beyond the cache</text>'
  s += '<rect x="570" y="138" width="130" height="26" rx="5" fill="#1e293b"/>'
  s += '<text x="635" y="155" font-size="12" fill="#ffffff" text-anchor="middle">Integer c = 200</text>'
  s += '<rect x="730" y="138" width="130" height="26" rx="5" fill="#1e293b"/>'
  s += '<text x="795" y="155" font-size="12" fill="#ffffff" text-anchor="middle">Integer d = 200</text>'
  s += '<line x1="635" y1="164" x2="630" y2="174" stroke="#d97706" stroke-width="1.5" marker-end="url(#j8rCacheArr2)"/>'
  s += '<line x1="795" y1="164" x2="810" y2="174" stroke="#d97706" stroke-width="1.5" marker-end="url(#j8rCacheArr2)"/>'
  s += '<rect x="580" y="174" width="120" height="20" rx="5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>'
  s += '<text x="640" y="188" font-size="12" fill="#1e293b" text-anchor="middle">a fresh box</text>'
  s += '<rect x="760" y="174" width="120" height="20" rx="5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>'
  s += '<text x="820" y="188" font-size="12" fill="#1e293b" text-anchor="middle">a fresh box</text>'
  s += '<text x="548" y="222" font-size="13" fill="#dc2626" font-weight="700">c == d → false — two objects, two references</text>'
  s += '<rect x="36" y="254" width="940" height="34" rx="8" fill="#1e293b"/>'
  s += '<text x="506" y="275" font-size="13" fill="#ffffff" text-anchor="middle">the honest comparison — == for primitives · equals for boxes</text>'
  s += '</g></svg>'
  return s
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE EXPOSURE FIND-THE-BUG WALK: the leak, the    */
/* silent corruption (3 + 1 = 4), and the fix wall (copy in, copy     */
/* out) drawn as three panels.                                         */
/* ------------------------------------------------------------------ */

function jav8RBugSvg(): string {
  let s = '<svg viewBox="0 0 1012 304" role="img" aria-label="The exposure find-the-bug walk: first the leak — a Trip built with a mutable List of 3 trails, its getter returning the field itself, so the caller holds the interior. Second the silent corruption — the caller adds a 4th trail and the census reads 4 where construction pinned 3, with no exception. Third the fix wall — copy in, the constructor copies the argument, and copy out, the getter returns an unmodifiable view so the add is refused loudly. The loud refusal beats the silent corruption.">'
  s += '<defs><marker id="j8rBugArr" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#dc2626"/></marker></defs>'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<text x="36" y="26" font-size="12" fill="#64748b">the exposure walk — the leak, the silent corruption, the fix wall</text>'
  s += '<rect x="36" y="44" width="296" height="204" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>'
  s += '<rect x="36" y="44" width="296" height="24" rx="8" fill="#dc2626"/>'
  s += '<rect x="36" y="58" width="296" height="10" fill="#dc2626"/>'
  s += '<text x="48" y="61" font-size="12" fill="#ffffff" font-weight="700">the leak — the getter</text>'
  s += '<rect x="60" y="80" width="248" height="44" rx="6" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>'
  s += '<text x="68" y="98" font-size="12" fill="#1e293b">built with a 3-trail List</text>'
  s += '<text x="68" y="116" font-size="12" fill="#1e293b">the field IS that List</text>'
  s += '<line x1="184" y1="124" x2="184" y2="150" stroke="#dc2626" stroke-width="1.5" marker-end="url(#j8rBugArr)"/>'
  s += '<text x="68" y="168" font-size="12" fill="#334155">trails() hands out the interior</text>'
  s += '<text x="68" y="196" font-size="12" fill="#dc2626">the caller now holds the inside</text>'
  s += '<rect x="372" y="44" width="296" height="204" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>'
  s += '<rect x="372" y="44" width="296" height="24" rx="8" fill="#dc2626"/>'
  s += '<rect x="372" y="58" width="296" height="10" fill="#dc2626"/>'
  s += '<text x="384" y="61" font-size="12" fill="#ffffff" font-weight="700">the silent corruption</text>'
  s += '<rect x="384" y="80" width="272" height="24" rx="5" fill="#1e293b"/>'
  s += '<text x="520" y="96" font-size="12" fill="#ffffff" text-anchor="middle">trails().add(a 4th trail)</text>'
  s += '<text x="520" y="134" font-size="14" fill="#dc2626" font-weight="700" text-anchor="middle">3 + 1 = 4</text>'
  s += '<text x="520" y="158" font-size="12" fill="#334155" text-anchor="middle">the census reads 4</text>'
  s += '<text x="520" y="178" font-size="12" fill="#334155" text-anchor="middle">where construction pinned 3</text>'
  s += '<text x="520" y="204" font-size="12" fill="#dc2626" text-anchor="middle">no exception — silence</text>'
  s += '<rect x="708" y="44" width="296" height="204" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>'
  s += '<rect x="708" y="44" width="296" height="24" rx="8" fill="#059669"/>'
  s += '<rect x="708" y="58" width="296" height="10" fill="#059669"/>'
  s += '<text x="720" y="61" font-size="12" fill="#ffffff" font-weight="700">the fix wall — both doors</text>'
  s += '<rect x="736" y="80" width="240" height="40" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>'
  s += '<text x="744" y="96" font-size="12" fill="#1e293b">copy IN — the constructor</text>'
  s += '<text x="744" y="112" font-size="12" fill="#1e293b">copies the argument List</text>'
  s += '<rect x="736" y="130" width="240" height="40" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>'
  s += '<text x="744" y="146" font-size="12" fill="#1e293b">copy OUT — the getter hands</text>'
  s += '<text x="744" y="162" font-size="12" fill="#1e293b">out List.of — the add throws</text>'
  s += '<text x="856" y="200" font-size="13" fill="#059669" font-weight="700" text-anchor="middle">both doors guarded — census 3</text>'
  s += '<rect x="36" y="262" width="940" height="34" rx="8" fill="#1e293b"/>'
  s += '<text x="506" y="283" font-size="13" fill="#ffffff" text-anchor="middle">the loud refusal beats the silent corruption — copy in, copy out</text>'
  s += '</g></svg>'
  return s
}

export const blocks8Rc: Block[] = [
  {
    kind: 'para',
    text: 'Chapter 9 is “The Synthesis and the Doorstep”. Its first item draws the platform on one page. The book’s whole journey fits one drawing. The types and their two worlds come first. Then the objects that carry them. Then the type machinery — inheritance, interfaces, generics — that relates them. Then the library of collections and streams that holds them. And concurrency last, where the threads share them all. Beside the platform stand the disciplines: the exception doors, the test cycle, and this unit’s craft — creation, immutability, the census of traps. The synthesis adds no new world. It is the same platform, finally seen whole.'
  },
  {
    kind: 'para',
    text: 'The second item recites the craft census at exam level. The creation doors recognized: factory, builder, private door, injected resource. The immutability playbook applied: four seals, guarded doors, the same fields on both sides of equals. The pitfalls fenced: six traps, six fixes, the Optional door, the StringBuilder, the integer ledger. And the three exam shapes drilled in this review are the recital’s meter. Recognition, predict-the-output, find-the-bug — each answered in one breath. What took a lesson to teach takes a sentence at the doorstep. That is what synthesis means.'
  },
  {
    kind: 'para',
    text: 'The third item opens the doorsteps themselves. The first is Backend Engineering’s Spring ecosystem — the server-side craft where the dependency-injection verdict grows into a framework’s whole architecture. The resource is handed in, at scale, by the container itself. The second is the JVM’s modern language family. Kotlin and Groovy — already met in the Gradle DSL — prove the platform outlives any one syntax. The craft of this unit travels to them unchanged. Both doors stand open. And both grow from roots this unit planted.'
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The arc closes',
    text: 'The book opened with types and their two worlds. Unit 8 closes with the craft that assembles them professionally. Chapter 9 does not add a new world either. It draws the whole platform on one page, and it stands you at two doors. The Spring ecosystem, where the DI verdict becomes a framework. And the JVM’s language family, where the platform you now know hosts more than one tongue. The craft travels with you: doors, seals, censuses.'
  },
  {
    kind: 'algorithm',
    title: 'The doorstep, in six lines — the craft already at exam level',
    lines: [
      { code: 'record TripLedger(String trail, int fee, int seats, int guideFee) {}', note: '3.3’s cashed record: the playbook in one line. Final components, no setters, equality generated.' },
      { code: 'TripLedger day1 = new TripLedger("Kalsubai", 500, 12, 2400);', note: 'The creation door that fits the job: a plain, fully-known carrier walks the constructor.' },
      { code: 'TripLedger day3 = new TripLedger("Rajgad", 400, 12, 2400);', note: 'The same craft on the 400-rupee trail — the discipline travels.' },
      { code: 'assertEquals(8400, day1.fee() * day1.seats() + day1.guideFee());', note: 'The honest total asserted: 500 × 12 = 6,000 plus the guide fee 2,400.' },
      { code: 'assertEquals(7200, day3.fee() * day3.seats() + day3.guideFee());', note: 'The Rajgad walk: 400 × 12 = 4,800 plus 2,400 = 7,200. The arithmetic again.' },
      { code: 'assertTrue(day1.equals(new TripLedger("Kalsubai", 500, 12, 2400)));', note: 'The generated equals: two ledgers, one truth. The craft census at exam level, in six lines.' }
    ],
    note: 'Chapter 9 draws the whole platform on one page. This little bench is the craft already standing there — a record, a plain construction, two assertions, and a generated equals. The printed verdicts are all pinned: 8,400 and 7,200 and true.'
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'concept map',
        def: 'The unit drawn as stations and edges. Here: three stations on one spine, with their laws and witnesses — redrawn from memory on day 4 of the week plan.'
      },
      {
        term: 'recognition',
        def: 'The exam shape that names a job and asks for the creation door. The answers on this bench: factory, builder, private constructor, or injected resource.'
      },
      {
        term: 'predict-the-output',
        def: 'The exam shape that prints a program and demands its exact lines. This unit’s signatures: the Integer cache (100 true, 200 false) and the boxed comparison.'
      },
      {
        term: 'find-the-bug',
        def: 'The exam shape that plants one broken law — the exposure, the telescoping ambiguity, the null-returning find — and asks for its name and its repair.'
      },
      {
        term: 'coverage',
        def: 'The measure of what ran, not what was checked. The vanity number the honest test refuses to trust.'
      },
      {
        term: 'doorstep',
        def: 'The first threshold of the next chapter. Chapter 9’s census of three: the platform on one page, the craft census at exam level, and the two doorsteps.'
      }
    ]
  },
  {
    kind: 'para',
    text: 'The unit is now one census, one map, one craft and one plan. The quiz below checks the spine. The exercises walk every seat one more time. And the doorstep stands open beyond them. Take the quiz cold. Grade yourself honestly. Let the misses tell you which station of the map to revisit — before the trail continues into chapter 9.'
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The club books the Kalsubai itinerary through the builder. The TripItinerary builder is given Kalsubai, then 12 seats, then the guide Asha, then built. The trail fee is 500 rupees a seat, and the guide fee is 2,400 rupees. What is the honest total? And what does the builder walk buy over the telescoping constructor?',
        options: [
          'The total is 6,000 rupees — the trail fee times the seats. The guide fee stays outside the itinerary, billed separately.',
          'The total is 9,400 rupees — the fresh-sibling price of the with-pattern, charged here because the builder chains.',
          'The total is 2,900 rupees — the trail fee plus the guide fee, added once, no matter how many seats walk.',
          'The total is 8,400 rupees — but the build step hands back a mutable itinerary, so the caller can adjust seats later, because flexibility is the builder’s point.',
          'The total is 8,400 rupees — 500 × 12 = 6,000 for the seats, plus the 2,400 guide fee. Every parameter is named at its call site. The finished object is immutable. And the invalid states are unrepresentable.'
        ],
        answer: 4,
        explain: 'The pinned arithmetic runs 500 × 12 = 6,000, plus the guide fee 2,400, for 8,400. And the builder’s priced wins travel with the number: the named call sites, the immutable result, and the unrepresentable invalid states. So option 4 is the honest report. Option 0 stops at 6,000. It forgets that the itinerary carries the guide fee the census pinned at 2,400. Option 1 quotes the with-pattern’s 9,400. That is the price of the fresh sibling that withSeats(14) builds on 14 seats — not of this 12-seat walk. Option 2 adds where it must multiply. The fee is per seat, so the 12 seats multiply the 500. Option 3 gets the number right and the design wrong. build() hands back an immutable object. A mutable result would reopen the very exposure 8.2 sealed. And the builder’s promise is the named call sites, not flexibility.'
      },
      {
        q: 'A Trip is constructed holding a mutable List of 3 trails. Its getter returns that field directly. A caller receives the list and adds a 4th trail. What does the roster census read afterwards? Which door was left open? And what is the honest repair?',
        options: [
          'The census still reads 3 — a getter always hands the caller a private copy of the field. The add lands on the copy, and the object never notices.',
          'The census reads 4, and the repair is to declare the field final — final fields refuse the add at compile time.',
          'The census reads 4, and the repair is to synchronize the getter — the corruption was a race between two threads reading the same list.',
          'The census reads 4 where construction pinned 3 — the mutable interior leaked through the getter. The repair is defensive copies at both doors: copy the argument in at the constructor, and hand out an unmodifiable view such as List.of at the getter.',
          'The census reads 3 — the caller’s add throws immediately, because a getter’s return value is read-only by default in Java.'
        ],
        answer: 3,
        explain: 'Here is the pinned bug. The construction pinned 3. The caller’s 4th arrives through a legal door. And the census silently reads 4 — 3 + 1 = 4 — with the interior reference leaked through the plain getter. The repair guards both doors: the copy-in at the constructor and the copy-out (List.of) at the getter. That is option 3. Option 0 invents a copy Java never makes. Returning a field copies the REFERENCE, never the object. Option 1 confuses the two finalities. final refuses REASSIGNMENT of the field, not mutation of the list it names — the add succeeds on the object a final field points to. Option 2 reaches for a concurrency fix in a single-threaded bug. No race is needed. One caller holding the reference is enough. Option 4 invents read-only returns. A plain getter hands out the live interior, and nothing throws until the fix replaces it with the unmodifiable view.'
      },
      {
        q: 'Predict the output. The program says Integer a = 100; Integer b = 100; Integer c = 200; Integer d = 200; — then it prints a == b, then c == d. What prints, and why?',
        options: [
          'true then true — == on boxed types always compares the wrapped values, so two 100s and two 200s both match.',
          'true then false — Integer.valueOf caches the values from −128 to 127. The two 100s share one cached object. The two 200s are two fresh objects, and == compares references. equals is the honest comparison for boxes.',
          'false then false — == on boxed types always compares references, and every boxing call builds a fresh object, whatever the value.',
          'false then true — the cache favours the rounder numbers programmers use most, so the 200s are shared and the 100s are not.',
          'The program does not compile — == cannot be applied to two boxed references at all.'
        ],
        answer: 1,
        explain: 'Here is the pinned cache. valueOf boxes each value from −128 to 127 once. So both 100-boxings receive the SAME cached object, and a == b is true. 200 sits beyond the cache. Each boxing builds a fresh object. And == compares references, so c == d is false. Option 1 is the honest report, with equals as the honest comparison for boxes. Option 0 assumes value semantics for ==, which boxes do not have. == reads references on objects — always. Option 2 makes the opposite error. The cache is real exactly inside −128 to 127, so the two 100s DO share one object. Option 3 invents a taste for round numbers the cache does not have. The boundary is the range, not the shape of the value. Option 4 invents a compile error. Comparing references with == is always legal — and that legality is exactly what makes the trap print.'
      },
      {
        q: 'The review recites the ecosystem tour. Which statement is the honest one — about the build census and the test discipline?',
        options: [
          'Gradle arrived in 2004 with the pom.xml and convention over configuration; Maven answered in 2012 with the build.gradle and incremental builds.',
          'A dependency’s coordinates are its class name and its jar size, with the version optional. The build resolves the rest by convention.',
          'Maven arrived in 2004 — the pom.xml, convention over configuration. And Gradle in 2012 — the build.gradle, incremental builds, the Kotlin/Groovy DSL. JUnit marks tests with @Test, asserts through assertEquals, assertTrue and assertThrows, and walks arrange-act-assert inside the red-green-refactor cycle.',
          'Coverage is the honest measure of a test suite’s quality — once every line has run, every behaviour has been checked.',
          'The assert statement is the professional’s testing door in production code: it runs by default, and it documents the checks where they matter.'
        ],
        answer: 2,
        explain: 'Here is the pinned census. Maven 2004, with the pom.xml and convention over configuration. Gradle 2012, with the build.gradle, incremental builds and the Kotlin/Groovy DSL. And the JUnit discipline: @Test, the three assertions, arrange-act-assert inside red-green-refactor. That is option 2. Option 0 swaps the two doors’ years and their signature files. Option 1 mangles the coordinates. A dependency is named by the group / artifact / version triple — and the version is never optional. Option 3 is the coverage vanity the lesson priced. Coverage measures what ran, not what was checked. The honest test is the one that fails when the code breaks. Option 4 confuses the two assertion doors. assert in production code is a debug door behind the −ea flag, off by default. The test frame is the honest door.'
      },
      {
        q: 'Day 5 stands on the doorstep. Which census names the three items of chapter 9, “The Synthesis and the Doorstep”?',
        options: [
          'The platform on one page — types, then objects, then the type machinery, then the library, then concurrency, with the disciplines beside. Plus the craft census at exam level. Plus the doorsteps: Backend Engineering’s Spring ecosystem and the JVM’s modern language family.',
          'The four seals of the immutability recipe, re-derived from first principles — with a fifth seal added for the builder’s mutable stage.',
          'The six traps recited with six new fixes — the census grows by six, as every chapter adds its own betrayals.',
          'The telescoping ladder extended to eight parameters, priced on a new trail with two guides and a cook.',
          'The DBMS book’s normalization census — the two books merge their chapters at the synthesis.'
        ],
        answer: 0,
        explain: 'The doorstep census is three items, pinned at the unit’s close. First, the platform drawn on one page — the whole journey from types through objects, the type machinery, the library and concurrency, with the craft disciplines beside. Second, the craft census recited at exam level. Third, the two doorsteps: Backend Engineering’s Spring ecosystem and the JVM’s modern language family. That is option 0. Option 1 re-derives 8.2’s recipe and invents a fifth seal no lesson taught. Option 2 treats the traps as a growing ledger, rather than a closed census whose fixes are already pinned. Option 3 extends a problem the builder already solved. The whole point of 8.1 was that the telescoping ladder never needs to reach eight. Option 4 crosses shelves that stay separate. The synthesis is this book’s own platform, not the DBMS book’s tables.'
      }
    ]
  },
  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'The club’s Trip constructor grew from 2 parameters to 4 to 6, and a trainee writes new Trip("Kalsubai", 500, 12, "Asha"). Name the problem this call cannot escape. Say which two numbers the compiler cannot tell apart. Give the builder form that repairs it — then price the itinerary it builds (the trail fee is 500 rupees a seat, the guide fee 2,400 rupees).',
            solution: [
              'Take the call as the census reads it. Four positional arguments — a name, then 500, then 12, then a guide — inside a constructor that grew 2 → 4 → 6. That is the telescoping problem.',
              'So, the ambiguity. 500 reads naturally as the trail fee, and 12 as the seats. But nothing in the call says so. Hand the constructor 12 and 500 the other way round, and the call still compiles. That is exactly the ambiguity the compiler cannot catch.',
              'Now, the repair is the builder walk. The TripItinerary builder: given Kalsubai, then 12 seats, then the guide Asha, then built. Every parameter is named at its call site, so the fee and the seats can never trade places. And the invalid states are unrepresentable.',
              'Check the arithmetic it pins. The trail fee 500 × 12 seats = 6,000. Add the guide fee 2,400. That makes 8,400 — the honest itinerary total.',
              'Hence the verdict. The telescoping constructor’s silence is repaired by the named call sites. And the 12-seat Kalsubai walk with Asha guiding totals 8,400 rupees.'
            ],
            answer: 'The telescoping problem — the 4-arg call cannot say which number is the fee and which the seats; the builder names every parameter, and the itinerary totals 500 × 12 + 2,400 = 8,400.'
          },
          {
            q: 'A Trip is built with a mutable List holding the club’s 3 trails — Kalsubai, Harishchandragad and Rajgad. Its getter returns the field directly. A caller adds a 4th trail. State what the census reads, name the bug, and give the repair at both doors.',
            solution: [
              'Take the construction as pinned. The Trip holds a mutable List of 3 trails. And the getter hands the caller the interior reference itself. That is the exposure bug’s open door.',
              'So, the caller’s add lands on the SAME list the object holds. No copy. No refusal. The census now reads 4 where the construction pinned 3 — the silent corruption 3 + 1 = 4.',
              'Now, name the door that failed. The invalid state arrived through a legal door — a plain getter. That is why no exception fired, and no review flagged it.',
              'Check the repair at both doors. Copy IN — the constructor copies its argument into its own list, so the caller retains no reference to the interior. And copy OUT — the getter returns an unmodifiable view such as List.of, so the add is refused loudly.',
              'Hence the law: copy in, copy out. Both doors guarded, the census stays 3. And the loud refusal beats the silent corruption.'
            ],
            answer: 'The census reads 4 — 3 + 1 = 4; the bug is the mutable interior leaking through the getter; the repair is copy in (the constructor-side copy) plus copy out (List.of), both doors guarded.'
          },
          {
            q: 'Recite the pitfalls census cold. Name the six traps of 8.3, and pair each with its fix.',
            solution: [
              'Take the census as a bench of six. The null return. The null-for-empty return. The boxed comparison. The quadratic concatenation. The float exactness. And the hidden varargs array.',
              'So, the null return’s fix is the Optional door. The roster’s find returns an Optional of Member. The absence becomes visible in the type, instead of forcing a null check on every caller.',
              'Now, the empty return’s fix is emptiness itself. The empty roster is a 0-row list, never a null. The caller’s for-each rides it cleanly, with zero special cases.',
              'Now, the boxed comparison’s fix is equals. == on boxes reads references — the cache −128 to 127 makes two 100s true and two 200s false. And the concatenation’s fix is the linear StringBuilder, against the loop that re-copies the growing buffer.',
              'Check the last two. The float exactness echo — 0.1 + 0.2 = 0.30000000000000004 — prices the rupee ledger in integers. And the hidden varargs array’s fix is named parameters on the performance-critical path, since every varargs call allocates.',
              'Hence six traps, six fixes. The census is what a review walks line by line, before it signs anything.'
            ],
            answer: 'Null returns become Optional; empty comes back as a 0-row list, never null; boxes compare through equals; the loop’s concatenation becomes a StringBuilder; the rupee ledger lives in integers; the hot path drops varargs for named parameters.'
          },
          {
            q: 'The club writes Trail.of("Kalsubai", 1646) and assembles its 3-trail roster — Kalsubai at 1,646 metres, Harishchandragad at 1,422, Rajgad at 1,318. Name the creation door this call uses. Recite the five wins it holds over any constructor. And give the roster’s total altitude census.',
            solution: [
              'Take the call first. of is one of the conventional static-factory names — from, of, valueOf, getInstance. So Trail.of walks the static-factory door, not a constructor.',
              'So, win one: a NAME — of says what it builds, which no constructor’s class name can. Win two: no new-object obligation — the factory may cache, and hand back a shared object.',
              'Now, win three: any return TYPE — the factory may declare an interface and choose the implementation. Win four: instance CONTROL — the singleton power, the cache. Win five: the provider door — the class behind the factory need not exist yet.',
              'Check the census it builds: 1,646 + 1,422 + 1,318 = 4,386. That is the 4,386-metre roster the factory assembles in one named call.',
              'Hence the pricing: five wins the constructor cannot offer. And the club’s three trails standing at 4,386 metres altogether.'
            ],
            answer: 'The static-factory door — five wins (a name, no new-object obligation, any return type, instance control, the provider door) — and the 3-trail roster totalling 4,386 metres.'
          }
        ]
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Predict the output of the cache bench. The program says Integer a = 100; Integer b = 100; Integer c = 200; Integer d = 200; — then prints a == b, then c == d, then a.equals(b), then c.equals(d). Give all four lines, and the law behind the split.',
            solution: [
              'Take the first line through the cache. valueOf boxes each value from −128 to 127 once. So both 100-boxings receive the SAME cached object — a == b prints true.',
              'So, the second line. 200 sits beyond the cache, so each boxing builds a fresh object. And == compares references, so c == d prints false.',
              'Now, the third line. equals on boxes compares the wrapped VALUES, not the references. a.equals(b) prints true — cached or not.',
              'Check the fourth line the same way. c.equals(d) also prints true — the values match at 200, even though the objects differ. And the split between the two operators is the whole lesson.',
              'Hence the four lines: true, false, true, true. == reads references, and the cache decides which references match. equals reads values — so the honest comparison for boxes is equals.'
            ],
            answer: 'true · false · true · true — the cache from −128 to 127 decides the == lines, equals decides by value; boxes compare honestly only through equals.'
          },
          {
            q: 'The committee reopens the Trip design. Recite the four-rule immutability recipe, the benefits census it buys, and the honest cost. Then price the with-pattern: itinerary.withSeats(14) applied to the 8,400-rupee Kalsubai itinerary (trail fee 500 a seat, guide fee 2,400).',
            solution: [
              'Take the recipe as four seals. Seal one: no setters. Seal two: all fields final. Seal three: the class final — or private constructors plus factories. Seal four: defensive copies for any mutable interior.',
              'So, the benefits census. The sealed object is SIMPLE — one state, forever. It is THREAD-SAFE — the 7.3 verdict, no lock needed. And it is FREELY SHARED — no defensive copy needed on read. A building block every holder can trust.',
              'Now, the honest cost. Every change is a NEW object. The immutable never edits itself in place — it is reborn.',
              'Check the with-pattern on the numbers. withSeats(14) returns a fresh sibling priced 500 × 14 = 7,000, plus the guide fee 2,400 = 9,400. And the original still reads 8,400 — untouched.',
              'Hence the design verdict: four seals, three benefits, one cost. The 9,400 sibling stands beside its untouched 8,400 original.'
            ],
            answer: 'No setters, all fields final, the class final, defensive copies — simple, thread-safe, freely shared, at the cost of a new object per change; withSeats(14) returns the fresh 9,400 sibling while the 8,400 original stands.'
          },
          {
            q: 'The ecosystem tour is recited. Name the two build doors — with their years and their signature files. Name the dependency triple they resolve. And name the four-part JUnit census a club test walks.',
            solution: [
              'Take the build doors first. Maven (2004) — the pom.xml, convention over configuration. And Gradle (2012) — the build.gradle, incremental builds, the Kotlin/Groovy DSL.',
              'So, the coordinates. Every dependency is named by the group / artifact / version triple. The build resolves the jar from those three names.',
              'Now, the test census. @Test marks a method as a test — the 5.3 annotation cashed. And the assertion census runs assertEquals, assertTrue and assertThrows.',
              'Check the discipline. Each test walks arrange-act-assert — set the scene, run the move, check the result. And the suite cycles red-green-refactor: fail first, pass honestly, clean without breaking.',
              'Hence the ecosystem in one breath. Two build doors. One coordinate triple. One test frame. And the coverage honesty beside: what ran is not what was checked.'
            ],
            answer: 'Maven 2004 (the pom.xml, convention over configuration) and Gradle 2012 (the build.gradle, incremental builds, the Kotlin/Groovy DSL); the group / artifact / version triple; @Test with assertEquals, assertTrue and assertThrows, walking arrange-act-assert in the red-green-refactor cycle.'
          },
          {
            q: 'Two verdicts close the creation census: the utility private door, and the dependency-injection verdict. State what each forbids, what each demands. Then match each to its club witness — RosterMath, and the roster tool handed the ledger.',
            solution: [
              'Take the utility door first. A class of only static methods — the club’s RosterMath — gets a PRIVATE constructor. The instantiation refusal happens at the door, not in the documentation.',
              'So, what it forbids: new RosterMath(). The class was never meant to exist as an object. And the constructor makes that a law, rather than a comment.',
              'Now, the DI verdict. A class that needs a resource must have it passed IN — as a constructor parameter — rather than reaching out and building its own.',
              'Check the witness. The roster tool is handed the ledger it works on — the caller chooses the ledger — instead of constructing its own inside. So the tool serves any ledger. And a test can hand it a pretend one.',
              'Hence the pair. The private constructor refuses objects a static-only class should never birth. Dependency injection hands the resource in — and the class stops reaching for the world.'
            ],
            answer: 'RosterMath’s private constructor refuses instantiation of a static-only class; dependency injection demands the resource as a constructor parameter — the tool handed the ledger, never building its own.'
          }
        ]
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Predict-the-output, the full walk. The program declares Integer a = 100, b = 100, c = 200, d = 200. It builds the itinerary through the builder — Kalsubai, then 12 seats, then the guide Asha, then built. It keeps the result of it.withSeats(14) in bigger. Then it prints five lines — a == b, then c == d, then it.total(), then it.total() again after the with-pattern call, then bigger.total(). Write all five lines in order, with the arithmetic shown.',
            solution: [
              'Take the first two lines through the cache. The two 100s share one cached object (valueOf caches −128 to 127), so a == b prints true. The two 200s are fresh objects, so c == d prints false.',
              'So, the third line prices the builder’s work. The trail fee 500 × 12 seats = 6,000, plus the guide fee 2,400 — it.total() prints 8400.',
              'Now, the fourth line is the with-pattern’s honesty. withSeats(14) returns a NEW itinerary, and it never touches the original. So it.total() STILL prints 8400 after the call.',
              'Check the fifth line through the fresh sibling’s arithmetic. 500 × 14 = 7,000, plus the guide fee 2,400 = 9,400 — bigger.total() prints 9400.',
              'Hence the five lines: true, false, 8400, 8400, 9400. The cache decides the first two. The builder prices the third. And the with-pattern leaves the 8,400 original untouched, while its 9,400 sibling answers.'
            ],
            answer: 'true · false · 8400 · 8400 · 9400 — the cache splits the comparisons; the with-pattern rebirths rather than mutates, so the original totals 8,400 both times and the fresh 14-seat sibling totals 9,400.',
            figures: [
              {
                caption: 'The Integer-cache plate. valueOf keeps one shared box for each value from −128 to 127. The two boxed 100s receive the same cached object, and print true under ==. The two boxed 200s sit beyond the cache — two fresh objects — and print false. equals reads values, and prints true for both pairs. The honest law rides beneath.',
                svg: jav8RCacheSvg()
              }
            ]
          },
          {
            q: 'Find-the-bug, the triple audit. Three trainee snippets arrive. (A) A Trip whose constructor stores the caller’s List argument directly, and whose getter returns the field. (B) The call new Trip("Kalsubai", 500, 12, "Asha"). (C) A find method that returns null when no member matches. Name each bug, its symptom, and its repair.',
            solution: [
              'Take snippet A through the exposure law. The constructor stores the caller’s list without copying IN. And the getter returns the interior without guarding OUT. Both doors open.',
              'So, its symptom is the silent corruption. The caller adds a 4th trail to the 3-trail list. The census reads 4 where construction pinned 3 — no exception, no warning. And its repair is defensive copies at both doors: copy the argument in, and hand an unmodifiable view such as List.of out.',
              'Now, snippet B is the telescoping ambiguity. The constructor grew 2 → 4 → 6. And nothing in the call says whether 500 is the fee and 12 the seats — swap them, and it still compiles. Its repair is the builder walk, where every parameter is named at its call site.',
              'Check snippet C through the null-return law. Returning null forces a check on every caller, and one forgotten check is the NullPointerException. Its repair is the Optional door — return an Optional of Member, so the absence is visible in the type.',
              'Hence the audit. Three bugs: the leaking interior, the ambiguous call, the null return. Three symptoms: the census reading 4, the compilable swap, the NPE. Three repairs: copy in and copy out, the named call sites, the Optional door.'
            ],
            answer: 'A: the exposure — repair: copy in and copy out. B: the telescoping ambiguity — repair: the builder’s named call sites. C: the null-returning find — repair: the Optional door. The symptoms: the census reading 4, the compilable swap, the NullPointerException.',
            figures: [
              {
                caption: 'The exposure find-the-bug walk. First the leak: the getter returns the interior List. Then the silent corruption: the caller’s 4th trail makes the census read 4 where construction pinned 3, with no exception. Then the fix wall — copy in at the constructor, copy out with an unmodifiable view at the getter.',
                svg: jav8RBugSvg()
              }
            ]
          },
          {
            q: 'The recognition audit, five jobs on one bench. (1) Build a named 3-trail roster. (2) Book a 12-seat Kalsubai itinerary with a guide. (3) House six static roster calculations. (4) Give a tool the ledger it works on. (5) Box the value 100. Name the creation door for each job, and the verdict each carries.',
            solution: [
              'Take job 1. The roster is a NAMED creation with caching potential. The static factory — Trail.of — with the five wins priced: a name, no new-object obligation, any return type, instance control, the provider door.',
              'So, job 2. Many parameters, and they must be named at their call sites. The builder chains Kalsubai, seats, guide and build. The invalid states are unrepresentable, and the result is immutable.',
              'Now, job 3. A static-only class — the utility private door. RosterMath’s private constructor. The instantiation is refused at the door, rather than in the docs.',
              'Check job 4. The class needs a resource — the DI verdict. The ledger is passed in as a constructor parameter, never built inside. And job 5: boxing the value 100 — the valueOf door, which caches −128 to 127. The box may be shared, and equals is the honest comparison for it.',
              'Hence the bench: factory, builder, private door, injected resource, cached box. Five doors, five verdicts — the recognition shape in one walk.'
            ],
            answer: 'Trail.of the factory, the builder walk, RosterMath’s private door, the handed-in ledger, and valueOf’s cached box — each job matched to its door and its verdict.',
            figures: [
              {
                caption: 'The exam-craft plate. The three question shapes, one panel each. Recognition — which creation door for which job, with the constructor, the factory, the builder, RosterMath and the DI verdict on the bench. Predict the output — walk every line; the cache bench reads 100 true / 200 false. Find the bug — name the law each line relies on: the exposure, the telescoping ambiguity, the null-returning find.',
                svg: jav8RCraftSvg()
              }
            ]
          },
          {
            q: 'Stand on the doorstep, and audit the handover. Name chapter 9’s three-item census — “The Synthesis and the Doorstep” — and match each item to the root it grows from.',
            solution: [
              'Take the census as pinned. Three items: the platform on one page, the craft census at exam level, and the doorsteps.',
              'So, item one draws the whole platform on one page. Types, then objects. Then the type machinery of inheritance, interfaces and generics. Then the library of collections and streams. Then concurrency — with the disciplines beside. And this unit’s craft is one of those disciplines.',
              'Now, item two recites the craft census at exam level. The creation doors, the immutability playbook, and the pitfalls census — drilled through the three exam shapes this review walked: recognition, predict-the-output and find-the-bug, at OCA/OCP speed.',
              'Check item three, the doorsteps. Backend Engineering’s Spring ecosystem — where the dependency-injection verdict grows into a framework. And the JVM’s modern language family — Kotlin and Groovy, already met in the Gradle DSL.',
              'Hence the handover. The synthesis gathers the platform, drills the craft, and opens two doors. And the unit’s verdicts walk straight through both.'
            ],
            answer: 'The platform on one page (with the disciplines beside), the craft census at exam level, and the two doorsteps — the Spring ecosystem and the JVM’s modern language family (Kotlin, Groovy) — grown from the whole book’s arc and this unit’s craft.'
          }
        ]
      }
    ]
  }
]

/* __ELI5_JAV_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 8.R export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson8R: Lesson = {
  id: 'jav-unit-8-completion-review',
  number: '8.R',
  title: 'Unit 8 Completion Review',
  concepts: [
    'the unit census: the creation doors (the five factory wins, the telescoping problem 2 → 4 → 6, the builder walk with the 8,400 itinerary, the utility private door, the DI verdict, the Integer cache −128 to 127), the immutable design (the 4-rule recipe, the benefits census, the exposure bug 3 + 1 = 4 with the defensive-copy fix, the equals craft with the 5 laws + the hash law, the with-pattern 9,400), the professional traps (the six traps with their fixes, the build census Maven 2004 / Gradle 2012, the JUnit discipline, the coverage honesty)',
    'the concept map walked edge by edge: the constructor → the factory → the cache → the builder → the immutable result → the exposure guarded → the equals contract → the pitfalls trapped → the ecosystem; the map redrawn as a table: seat | the law it taught | the pinned witness',
    'the exam craft: the recognition (which creation door for which job), the predict-the-output (the Integer cache 100 true / 200 false; the boxed comparison), the find-the-bug (the exposure bug; the telescoping ambiguity; the null-returning find) — the OCA/OCP registers named',
    'the week plan: one seat per day (3 days), the map redrawn, the doorstep on day 5',
    'the doorstep: ch.9 The Synthesis and the Doorstep — the platform on one page (types → objects → the type machinery → the library → concurrency with the disciplines beside), the craft census at exam level, the doorsteps — Backend Engineering’s Spring ecosystem and the JVM’s modern language family named',
  ],
  objectives: [
    'recite the unit census seat by seat, so every pinned number comes back (8,400; 9,400; −128 to 127; 2004 / 2012)',
    'walk the concept map and name the law on each edge',
    'solve the three exam question shapes cold (recognition, predict-the-output, find-the-bug)',
    'state the five factory wins and the exposure fix in one breath',
    'say what chapter 9 adds (the synthesis and the doorsteps)',
  ],
  prerequisites: [
    'jav-creation-idioms',
    'jav-immutability-playbook',
    'jav-pitfalls-census-ecosystem',
  ],
  sources: [
    'cs-jav-ej3e',
    'cs-jav-tij4e',
  ],
  blocks: [...blocks8Ra, ...blocks8Rb, ...blocks8Rc],
}

