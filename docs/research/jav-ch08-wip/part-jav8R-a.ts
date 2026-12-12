import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE UNIT CONCEPT MAP: the three content seats as   */
/* stations on one spine (the creation doors → the immutable design → */
/* the professional traps), with the builder chain and the test      */
/* cycle drawn beneath as the unit's two emblems; the spine runs on   */
/* to chapter 9.                                                      */
/* ------------------------------------------------------------------ */

function jav8RMapSvg(): string {
  const stations = [
    {
      chip: '8.1', title: 'The creation doors',
      law1: 'five factory wins · the builder', law2: 'the telescoping problem priced',
      w1: '500 × 12 + 2,400 = 8,400', w2: 'cache −128 to 127 · RosterMath'
    },
    {
      chip: '8.2', title: 'The immutable design',
      law1: 'four seals · defensive copies', law2: 'equals 5 laws + the hash law',
      w1: 'exposure: 3 + 1 = 4', w2: 'withSeats(14) → 9,400'
    },
    {
      chip: '8.3', title: 'The professional traps',
      law1: 'six traps · six fixes', law2: 'JUnit · the build doors',
      w1: 'Maven 2004 · Gradle 2012', w2: '0.1 + 0.2 = 0.30000000000000004'
    }
  ]
  const xs = [36, 386, 736]
  let s = '<svg viewBox="0 0 1092 356" role="img" aria-label="Unit 8 concept map: three stations on one spine. Station 8.1 The creation doors: five factory wins and the builder, the telescoping problem priced; witnesses 500 × 12 + 2,400 = 8,400 and the cache −128 to 127 with RosterMath. Station 8.2 The immutable design: four seals and defensive copies, equals 5 laws plus the hash law; witnesses the exposure 3 + 1 = 4 and withSeats(14) = 9,400. Station 8.3 The professional traps: six traps and six fixes, JUnit and the build doors; witnesses Maven 2004, Gradle 2012 and the float echo 0.1 + 0.2 = 0.30000000000000004. Beneath, two emblems: the builder chain ending in the immutable 8,400, and the test cycle red, green, refactor with arrange, act, assert inside. The spine continues to chapter 9.">'
  s += '<defs><marker id="j8rMapArr" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#64748b"/></marker></defs>'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<text x="36" y="40" font-size="12" fill="#64748b">the unit spine — the craft that marks a professional</text>'
  s += '<text x="1020" y="118" font-size="12" fill="#64748b">to ch.9</text>'
  s += '<line x1="16" y1="130" x2="30" y2="130" stroke="#94a3b8" stroke-width="1.5"/>'
  s += '<circle cx="24" cy="130" r="3" fill="#94a3b8"/>'
  s += '<line x1="1012" y1="130" x2="1080" y2="130" stroke="#64748b" stroke-width="1.5" marker-end="url(#j8rMapArr)"/>'
  for (let i = 0; i < 2; i++) {
    const x1 = xs[i] + 270 + 6
    const x2 = xs[i + 1] - 6
    s += `<line x1="${x1}" y1="130" x2="${x2}" y2="130" stroke="#64748b" stroke-width="1.5" marker-end="url(#j8rMapArr)"/>`
  }
  xs.forEach((x, i) => {
    const st = stations[i]
    s += `<rect x="${x}" y="64" width="270" height="118" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`
    s += `<rect x="${x + 10}" y="72" width="44" height="18" rx="5" fill="#2563eb"/>`
    s += `<text x="${x + 32}" y="85" font-size="12" fill="#ffffff" text-anchor="middle" font-weight="700">${st.chip}</text>`
    s += `<text x="${x + 62}" y="86" font-size="13" fill="#1e293b" font-weight="700">${st.title}</text>`
    s += `<text x="${x + 10}" y="112" font-size="12" fill="#334155">${st.law1}</text>`
    s += `<text x="${x + 10}" y="129" font-size="12" fill="#334155">${st.law2}</text>`
    s += `<line x1="${x + 10}" y1="140" x2="${x + 260}" y2="140" stroke="#94a3b8" stroke-width="1"/>`
    s += `<text x="${x + 10}" y="158" font-size="12" fill="#2563eb">${st.w1}</text>`
    s += `<text x="${x + 10}" y="173" font-size="12" fill="#059669">${st.w2}</text>`
  })
  // emblem 1 — the builder chain
  s += '<rect x="36" y="210" width="500" height="132" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>'
  s += '<text x="48" y="232" font-size="13" fill="#1e293b" font-weight="700">emblem 1 — the builder chain</text>'
  const pills = [
    { x: 48, w: 136, t: 'Builder("Kalsubai")' },
    { x: 196, w: 74, t: '.seats(12)' },
    { x: 282, w: 96, t: '.guide("Asha")' },
    { x: 390, w: 60, t: '.build()' }
  ]
  pills.forEach(p => {
    s += `<rect x="${p.x}" y="252" width="${p.w}" height="26" rx="5" fill="#1e293b"/>`
    s += `<text x="${p.x + p.w / 2}" y="269" font-size="12" fill="#ffffff" text-anchor="middle">${p.t}</text>`
  })
  s += '<rect x="462" y="252" width="56" height="26" rx="5" fill="#059669"/>'
  s += '<text x="490" y="269" font-size="12" fill="#ffffff" text-anchor="middle" font-weight="700">8,400</text>'
  const chainArrows = [[184, 196], [270, 282], [378, 390], [450, 462]]
  chainArrows.forEach(a => {
    s += `<line x1="${a[0]}" y1="265" x2="${a[1]}" y2="265" stroke="#64748b" stroke-width="1.5" marker-end="url(#j8rMapArr)"/>`
  })
  s += '<text x="48" y="302" font-size="12" fill="#334155">every parameter named at its call site — the result immutable</text>'
  s += '<text x="48" y="322" font-size="12" fill="#059669">the arithmetic: 500 × 12 = 6,000 + the guide 2,400 = 8,400</text>'
  // emblem 2 — the test cycle
  s += '<rect x="556" y="210" width="500" height="132" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>'
  s += '<text x="568" y="232" font-size="13" fill="#1e293b" font-weight="700">emblem 2 — the test cycle</text>'
  const cycle = [
    { x: 568, w: 150, t: 'red — a failing test', c: '#dc2626' },
    { x: 731, w: 150, t: 'green — make it pass', c: '#059669' },
    { x: 894, w: 150, t: 'refactor — keep green', c: '#2563eb' }
  ]
  cycle.forEach(b => {
    s += `<rect x="${b.x}" y="252" width="${b.w}" height="26" rx="6" fill="#e2e8f0" stroke="${b.c}" stroke-width="1.5"/>`
    s += `<text x="${b.x + b.w / 2}" y="269" font-size="12" fill="#1e293b" text-anchor="middle">${b.t}</text>`
  })
  s += '<line x1="718" y1="265" x2="731" y2="265" stroke="#64748b" stroke-width="1.5" marker-end="url(#j8rMapArr)"/>'
  s += '<line x1="881" y1="265" x2="894" y2="265" stroke="#64748b" stroke-width="1.5" marker-end="url(#j8rMapArr)"/>'
  s += '<path d="M 969 278 L 969 294 L 643 294 L 643 281" fill="none" stroke="#64748b" stroke-width="1.5" marker-end="url(#j8rMapArr)"/>'
  s += '<text x="660" y="312" font-size="12" fill="#334155">repeat — the cycle is the discipline</text>'
  s += '<text x="568" y="332" font-size="12" fill="#7c3aed">arrange · act · assert — inside every test</text>'
  s += '</g></svg>'
  return s
}

export const blocks8Ra: Block[] = [
  {
    kind: 'heading',
    text: 'The Unit Census — Four Lessons, One Arc'
  },
  {
    kind: 'para',
    text: 'Unit 8 is complete: three content lessons plus this review make four, and together they walk one arc — the craft that marks a professional. The Sahyadri Trek Club of Pune, founded 2016 and now in its club year 2026, spent this unit learning no new syntax at all; it learned better choices: how a professional’s objects are born, how a professional’s classes are shaped, and how a professional’s mistakes are catalogued and fenced. Lesson 8.1 took the creation doors, lesson 8.2 took the immutable design, and lesson 8.3 took the professional traps together with the ecosystem that polices them. This review recites that census, walks the concept map edge by edge, drills the exam craft, and ends at the doorstep of chapter 9.'
  },
  {
    kind: 'para',
    text: 'The review runs in four moves, and the order is the pedagogy. First the census: every lesson recited with its pinned witnesses — the specific numbers the unit verified — so that anything unfamiliar is flagged for a re-read. Second the concept map: the lessons drawn as stations on one spine and then walked edge by edge, because the connections are the curriculum; the constructor meets the factory, the factory’s control becomes the cache, the builder hands its result to the seals, and the sealed object still meets the traps that wait for it. Third the exam craft: the three question shapes this unit is tested by — the recognition, the predict-the-output and the find-the-bug — each drilled with a worked chain. Fourth the plan and the doorstep: a five-day schedule for making the unit permanent, and the census of chapter 9 waiting on the other side.'
  },
  {
    kind: 'para',
    text: 'Lesson 8.1 recited the creation doors. The static factory — a static method that returns an instance, under the conventional names from, of, valueOf and getInstance — was priced against the constructor census of 3.1 and won five ways: a NAME, which no constructor’s class name can offer; no new-object obligation, so caching is possible; any return TYPE, so an interface may be declared while the implementation is chosen; instance CONTROL, the singleton power; and the provider door, so the class behind the factory need not exist yet. Trail.of("Kalsubai", 1646) names what it builds, and the same door assembles the club’s 3-trail roster — Kalsubai at 1,646 metres, Harishchandragad at 1,422, Rajgad at 1,318 — the 4,386-metre census again. The chapter’s standing exam lens was named there too: the telescoping recognition, the builder choice and the Integer-cache trap are standing OCA questions.'
  },
  {
    kind: 'para',
    text: 'The telescoping problem priced the default door’s cost: the Trip constructor grew 2 → 4 → 6 parameters, and the 4-arg call Trip("Kalsubai", 500, 12, "Asha") cannot say which number is the 500-rupee trail fee and which the 12 seats — the ambiguity the compiler cannot catch, a wrong number rather than an error. The builder repaired the silence: the TripItinerary builder — built for Kalsubai, asked for 12 seats, Asha guiding, built once — names every parameter at its call site, hands back an object that is immutable at the end, and leaves the invalid states unrepresentable — a trip with no seats cannot be built at all. The arithmetic is the unit’s most-quoted witness: the trail fee 500 × 12 seats = 6,000, plus the guide fee 2,400, totals 8,400 rupees for the honest Kalsubai itinerary.'
  },
  {
    kind: 'equation',
    latex: '500 \\times 12 + 2400 = 8400',
    note: 'The builder’s arithmetic: the Kalsubai trail fee 500 a seat across 12 seats, plus the guide fee 2,400 — the honest itinerary total 8,400, immutable from the moment build() returns.'
  },
  {
    kind: 'para',
    text: 'Two verdicts and one pin closed the creation census. The utility verdict: a class of only static methods — the club’s RosterMath — gets a private constructor, so the instantiation refusal stands at the door rather than in the documentation. The DI verdict, dependency injection: a class that needs a resource must have it passed in as a constructor parameter rather than reaching out to build its own — the roster tool is handed the ledger it works on. And the Integer cache pin: Integer.valueOf caches the values from −128 to 127, so two boxed 100s compare true under == — one shared object answers both boxings — while two boxed 200s, beyond the cache, compare false, because == on boxes reads references and equals is the honest comparison.'
  },
  {
    kind: 'para',
    text: 'Lesson 8.2 promoted immutability from a concurrency verdict into the design default. The recipe is four rules, drawn as four seals on one object: no setters; all fields final; the class final — or private constructors plus factories; and defensive copies for any mutable interior. The benefits census priced what the seals buy: the sealed object is SIMPLE, one state forever; THREAD-SAFE, the 7.3 verdict cashed; FREELY SHARED, no defensive copy needed on read — a building block every holder can trust. The honest cost stands beside them: a new object per change, because the immutable never edits itself in place.'
  },
  {
    kind: 'para',
    text: 'Then the unit planted its loudest bug. A Trip carrying a mutable List of 3 trails exposed the list through a plain getter; a caller added a 4th, and the census read 4 where the construction had pinned 3 — 3 + 1 = 4, the silent corruption, the invalid state arriving through a legal door. The fix guards both directions: copy IN — the constructor copies its argument, so the caller retains no reference to the interior — and copy OUT — the getter returns an unmodifiable view such as List.of, so the caller’s add is refused with an exception. The lesson’s verdict is worth reciting exactly: the loud refusal is preferred over the silent corruption.'
  },
  {
    kind: 'para',
    text: 'The equals craft was deepened from 3.2’s proof: the 5 laws — reflexive, symmetric, transitive, consistent, and false for null — plus the hash law that equal objects must carry equal hash codes, with the SAME fields hashed on both sides, Objects.hash for the composite and getClass for the strict comparison. On Trail the fields are name and altitude, so two Kalsubai 1,646 trails are equal wherever they meet, and the HashSet census rides the 3.2 proof unchanged. The record verdict cashed 3.3 in one line — the TripLedger record, with final components, no setters, and equals and hashCode generated free, is the whole playbook written once. And the with-pattern priced the immutable’s change ritual: itinerary.withSeats(14) returns a FRESH sibling priced 500 × 14 + 2,400 = 9,400, while the original stands untouched at 8,400.'
  },
  {
    kind: 'equation',
    latex: '500 \\times 14 + 2400 = 9400',
    note: 'The with-pattern’s arithmetic: the same Kalsubai walk at 14 seats — a fresh sibling at 9,400 beside the untouched 8,400 original, because the immutable changes by rebirth, never by edit.'
  },
  {
    kind: 'para',
    text: 'Lesson 8.3 collected the traps that survive code review into one census of six, each with its fix. The null return forces a check on every caller, and one forgotten check is the NullPointerException — the fix is the Optional door, returning an Optional of Member so the absence is visible in the type rather than hiding in a crash. The empty collection must never be null: the empty roster is a 0-row list, and the caller’s for-each rides it cleanly with no special case. And the boxed comparison trap recites the Integer cache again: == on boxed types compares references — two boxed 200s are false — so equals is the honest comparison for boxes.'
  },
  {
    kind: 'para',
    text: 'The other three traps are priced just as sharply. The quadratic concatenation — a loop building one string from 5,000 appends re-copies the growing buffer on every pass — is answered by the linear StringBuilder. The float exactness echo — 0.1 + 0.2 = 0.30000000000000004, the ch.2 lesson cashed — prices the rupee ledger in integers, never in floating point. And the hidden varargs array — an allocation behind every call, even the call with no arguments — keeps varargs off the performance-critical path, where named parameters carry the weight.'
  },
  {
    kind: 'equation',
    latex: '0.1 + 0.2 = 0.30000000000000004',
    note: 'The float exactness echo: binary fractions cannot hold decimal tenths exactly, so money is counted in integers — the rupee ledger never rides a double.'
  },
  {
    kind: 'para',
    text: 'The ecosystem tour closed the lesson with the build census and the test discipline. Maven (2004) and Gradle (2012) are the two standard build doors — Maven’s pom.xml and its convention over configuration beside Gradle’s build.gradle, its incremental builds and its Kotlin/Groovy DSL — and every dependency they resolve is named by the group / artifact / version triple. JUnit is the standard test frame: @Test marks a method as a test, the assertion census runs assertEquals, assertTrue and assertThrows, each test walks arrange-act-assert, and the suite cycles red-green-refactor — fail first, pass honestly, clean without breaking. The coverage honesty priced the vanity number: coverage measures what ran, not what was checked — the honest test is the one that fails when the code breaks.'
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The unit in one sentence',
    text: 'Ask how an object is born before asking what it holds. The door you choose — factory, builder, or plain constructor — is the first design decision; the immutability of what that door produces is the second; and the census of ways the result can still betray you — six traps, six fixes — is the third. Unit 8 is those three questions asked in order, and chapter 9 synthesizes every answer the book has given.'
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
      { code: 'Trail kalsubai = Trail.of("Kalsubai", 1646);', note: 'The factory door of 8.1: a name for what it builds, and the 1,646-metre trail arrives.' },
      { code: 'Trip monsoon = new Trip(List.of(kalsubai,', note: 'The 3-trail roster is copied in at the door — List.of hands the constructor a list nobody can edit.' },
      { code: '    Trail.of("Harishchandragad", 1422), Trail.of("Rajgad", 1318)));', note: 'The full roster: 1,646 + 1,422 + 1,318 = 4,386 metres, assembled through one named door.' },
      { code: 'System.out.println(monsoon.trails().size());', note: 'The census reads 3 — the construction pinned it, and the guarded doors keep it pinned.' },
      { code: 'TripItinerary it = new TripItinerary.Builder("Kalsubai")', note: 'The builder walk of 8.1: the parameters arrive named at their call sites.' },
      { code: '    .seats(12).guide("Asha").build();', note: 'The result is immutable and the invalid states were never representable.' },
      { code: 'System.out.println(it.total());', note: 'The arithmetic: 500 × 12 = 6,000 plus the guide fee 2,400.' },
      { code: 'TripItinerary bigger = it.withSeats(14);', note: 'The with-pattern of 8.2: the change is a rebirth — a fresh sibling, the original untouched.' },
      { code: 'System.out.println(it.total() + " " + bigger.total());', note: 'Both totals print, and the split is the whole lesson.' },
      { code: 'Integer a = 100, b = 100, c = 200, d = 200;', note: 'The cache bench: valueOf boxes −128 to 127 once, and builds fresh beyond.' },
      { code: 'System.out.println((a == b) + " " + (c == d));', note: 'The cache decides: the two 100s share one object, the two 200s do not.' },
      { code: 'Optional<Member> guide = roster.find("Asha");', note: 'The Optional door of 8.3: absence visible in the type, never hidden in a null.' }
    ],
    note: 'Twelve lines carry all three seats: the factory names the roster, the builder books the itinerary, the with-pattern rebirths it, the cache splits the box comparisons, and the Optional door reports absence without a null. The printed lines are pinned in the table below.'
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
    text: 'Reciting a census is not knowing it. The first temptation is nodding at the five factory wins without the pricing that earned them — the telescoping 4-arg call is the concrete silence the factory and the builder answer, and the exam asks for the call, not the slogan. The second is calling the builder fluent sugar — the named call sites repair a real ambiguity the compiler cannot catch, priced at 8,400 rupees on the Kalsubai walk. The third is treating the Integer cache as folklore — it is a range, −128 to 127, with two pinned verdicts (two boxed 100s true, two boxed 200s false) that the predict-the-output question prints verbatim. Every slogan collapses a law the exam tests.'
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'unit census',
        def: 'The recital of a unit’s lessons as one counted list — here 3 content seats plus this review, on the arc from the creation doors through the immutable design to the professional traps.'
      },
      {
        term: 'static factory',
        def: 'A static method that returns an instance, under the conventional names from, of, valueOf and getInstance — holding five wins over any constructor: a name, no new-object obligation, any return type, instance control, and the provider door.'
      },
      {
        term: 'telescoping problem',
        def: 'The constructor that grows 2 → 4 → 6 parameters until its positional calls turn silent — Trip("Kalsubai", 500, 12, "Asha") cannot say which number is the fee and which the seats, and the compiler cannot catch the swap.'
      },
      {
        term: 'builder',
        def: 'The object that collects its parameters through named, chainable methods — the TripItinerary builder chaining Kalsubai, then 12 seats, then the guide Asha, then the build — and hands back an immutable result whose invalid states were never representable.'
      },
      {
        term: 'dependency injection (DI)',
        def: 'The verdict that a class receives its resources as constructor parameters rather than reaching out to build them — the roster tool handed the ledger, never constructing its own.'
      },
      {
        term: 'Integer cache',
        def: 'The range −128 to 127 inside which Integer.valueOf hands back one shared boxed object — two boxed 100s compare true under ==, two boxed 200s false.'
      },
      {
        term: 'defensive copy',
        def: 'The fresh copy taken at a boundary so a mutable interior never leaks — the argument copied in at the constructor, the unmodifiable view handed out at the getter.'
      },
      {
        term: 'with-pattern',
        def: 'The immutable’s change ritual — withSeats(14) returns a fresh sibling priced 9,400 while the 8,400 original stands untouched, because the immutable changes by rebirth, never by edit.'
      }
    ]
  },
  {
    kind: 'example',
    title: 'Illustration 1. Retell the effective-craft journey, station by station',
    steps: [
      'Take the journey as a trek with three stations and one trail — the club’s own way of walking — and retell it without looking back at the lessons.',
      'So, station one is the creation doors (8.1): the professional’s objects enter through chosen doors — the static factory with its five wins, the builder with its named call sites, the utility class with its private door, the resource passed in by dependency injection — and the telescoping constructor’s 4-arg ambiguity was the price of the default door, repaired by the builder walk that priced the Kalsubai itinerary at 500 × 12 = 6,000 plus 2,400 = 8,400.',
      'Now, station two is the immutable design (8.2): the four seals — no setters, all fields final, the class final, defensive copies — bought the benefits census of simple, thread-safe and freely shared at the honest cost of a new object per change; the exposure bug was caught leaking 3 + 1 = 4 through a plain getter and fenced with copy in, copy out; and the with-pattern priced the change honestly at 9,400 with the 8,400 original untouched.',
      'Now, station three is the professional traps (8.3): six traps with six fixes — the null return against the Optional door, empty never null, the boxed comparison against the cache, the quadratic concatenation against the linear StringBuilder, the float exactness echo 0.1 + 0.2 = 0.30000000000000004 against the integer ledger, the hidden varargs array against named parameters — with the ecosystem holding it all honest: Maven 2004 and Gradle 2012, JUnit’s arrange-act-assert inside red-green-refactor, and the coverage honesty that separates what ran from what was checked.',
      'Hence the retell: creation is a choice, immutability is a design, the pitfalls are a census — three stations, one arc, the craft that marks a professional, and the doorstep of chapter 9 standing at the end of the trail.'
    ],
    answer: 'One arc: choice at creation, design in immutability, census in the pitfalls — five wins, four seals, six fixes; 8,400 the builder’s price, 9,400 the with-pattern’s sibling, and the ecosystem holding all of it honest.'
  },
  {
    kind: 'figure',
    caption: 'The Unit 8 concept map: the three content seats as stations on one spine — the creation doors, the immutable design, the professional traps — each carrying its one-line laws and its pinned witnesses; beneath them the unit’s two emblems: the builder chain ending in the immutable 8,400 itinerary, and the test cycle — red, green, refactor — with arrange, act and assert inside; the spine continues to chapter 9.',
    svg: jav8RMapSvg()
  }
]
