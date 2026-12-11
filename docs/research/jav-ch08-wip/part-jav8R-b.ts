import type { Block } from '../../../src/data/library/types'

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
    text: 'The figure above draws the unit the way the club draws a trail: three stations on one spine, the creation doors feeding the immutable design, the immutable design feeding the professional traps, with the builder chain and the test cycle beneath as the unit’s two emblems. The map’s value is not the stations but the edges — the reasons each lesson needed the next — and this section walks all of them. The full chain runs from the constructor to the factory, from the factory to the cache, from the cache to the builder, from the builder to the immutable result, from the sealed result to the guarded exposure, from the guarded object to the equals contract, from the contract to the fenced pitfalls, and from the fences to the ecosystem. Read each edge as a question one lesson asked and the next answered.'
  },
  {
    kind: 'para',
    text: 'The first edge runs from the constructor to the factory, and it is the edge of the NAME. Chapter 3’s constructor census was honest but mute: a constructor says only the class name, and when a class needs several births — the roster, the ledger, the placeholder — the constructor must whisper through overloading. The static factory speaks: Trail.of("Kalsubai", 1646) says what it builds, and the five wins follow from the name — no new-object obligation, any return type, instance control, the provider door. The recognition shape of the exam lives on this edge: given a job, the professional names the door, because the door is the first design decision.'
  },
  {
    kind: 'para',
    text: 'The second edge runs from the factory to the cache, and it is the edge of instance CONTROL. A factory that may return a cached object is a factory that owns its births — and the Java library itself ships the sharpest example: Integer.valueOf keeps one shared box for each value from −128 to 127. Two boxed 100s therefore name one object, and == prints true; two boxed 200s, beyond the cache, name two fresh objects, and == prints false. The edge’s lesson is double-edged: instance control is a factory power, and the cache it powers is a trap for anyone who compares boxes with == instead of equals.'
  },
  {
    kind: 'para',
    text: 'The third edge runs to the builder, and it is the edge of the NAMED CALL SITE. The telescoping constructor — grown 2 → 4 → 6 parameters — makes the 4-arg call Trip("Kalsubai", 500, 12, "Asha") a silence: the compiler accepts the fee and the seats in either order, and the wrong number, not an error, walks out the door. The builder answers by naming every parameter where it is supplied: .seats(12) cannot be the fee, .guide("Asha") cannot be the seats, and build() closes the walk with an immutable result whose invalid states were never representable. The 8,400 itinerary is this edge’s witness — priced at 500 × 12 = 6,000 plus the 2,400 guide fee, and impossible to book with the numbers swapped.'
  },
  {
    kind: 'para',
    text: 'The fourth edge runs from the builder to its result, and it is the edge of the SEALS. The builder’s product is born immutable — no setters, all fields final, the class final, defensive copies for any mutable interior — which is why the builder and the recipe belong to one craft: the builder is the recipe’s delivery room. The benefits census rides across the edge: the sealed object is simple, thread-safe and freely shared, at the honest cost of a new object per change. That cost is not a footnote — it is the with-pattern’s whole reason, the fresh 9,400 sibling standing beside the untouched 8,400 original.'
  },
  {
    kind: 'para',
    text: 'The fifth edge is the unit’s loudest: the immutable result still carries a mutable interior, and an unguarded interior leaks. The Trip built with a List of 3 trails and a plain getter handed the caller the interior itself; the caller’s 4th trail made the census read 4 where construction pinned 3 — no exception, no warning, the corruption arriving through a legal door. The defensive copies seal both directions: the constructor copies its argument IN, so the caller holds nothing of the interior, and the getter hands an unmodifiable view OUT, so the add is refused loudly. This edge is the find-the-bug shape’s favourite plant, and Illustration 4 audits it cold.'
  },
  {
    kind: 'para',
    text: 'The sixth edge runs to the equals contract, because a freely shared object is only as good as its identity. The 5 laws — reflexive, symmetric, transitive, consistent, and false for null — and the hash law — equal objects, equal hash codes — were cashed from 3.2’s proof, with the recipe pinned: the SAME fields on both sides, Objects.hash for the composite, getClass for the strict comparison. On Trail the fields are name and altitude, so two Kalsubai 1,646 trails are equal wherever they meet, and the HashSet census holds. The record verdict stands at the end of this edge: final components and generated equals and hashCode — the whole contract written by the compiler, the bug class dead by construction.'
  },
  {
    kind: 'para',
    text: 'The last two edges close the map. The guarded, equal, immutable object still meets the world — and the world is a census of traps: the null return, the null-for-empty confusion, the boxed comparison, the quadratic concatenation, the float exactness echo, the hidden varargs array — six traps, each fenced with its fix. Beyond the traps sits the ecosystem that polices them: the build doors — Maven 2004 with the pom.xml, Gradle 2012 with the build.gradle — resolving every dependency by the group / artifact / version triple, and the JUnit test cycle — @Test, the assertion census, arrange-act-assert, red-green-refactor — with the coverage honesty keeping score. The two emblems beneath the map’s spine are these edges made visible: the builder chain that produces a trustworthy object, and the test cycle that keeps it honest.'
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
    text: 'Every lesson of unit 8 reduces to one question asked three times: what does this class promise? The creation door promises how it is born; the four seals promise that it never changes behind your back; the pitfalls census promises the betrayals are named and fenced. Ask the promise before the code — the factory names it, the builder spells it, the record generates it, the test enforces it — and all three exam shapes are this one question in costume.'
  },
  {
    kind: 'heading',
    text: 'The Exam Craft — the Unit’s Question Shapes'
  },
  {
    kind: 'para',
    text: 'This unit’s exams ask in three shapes. The RECOGNITION question names a job and asks for the door — which creation idiom fits, and why; the OCA register asks it as the telescoping-versus-builder choice and the factory-versus-constructor call. The PREDICT-THE-OUTPUT question prints a program and demands its exact lines; this unit’s signatures are the Integer cache — two boxed 100s true, two boxed 200s false — and the boxed comparison riding it. The FIND-THE-BUG question plants one broken law — the exposure, the telescoping ambiguity, the null-returning find — and asks for the law’s name and the repair; the OCP register favours the exposure and the null-versus-empty recognition. Three worked chains follow, the coldest shape first, because the predict-the-output is the one no bluff survives.'
  },
  {
    kind: 'algorithm',
    title: 'The exam bench — the cache, four prints',
    lines: [
      { code: 'Integer a = 100;', note: 'The boxing consults the cache — 100 sits inside −128 to 127.' },
      { code: 'Integer b = 100;', note: 'The SAME cached box answers; the two variables name one object.' },
      { code: 'Integer c = 200;', note: 'Beyond the cache — this boxing builds a fresh object.' },
      { code: 'Integer d = 200;', note: 'Another fresh object — a second reference, a second birth.' },
      { code: 'System.out.println(a == b);', note: 'One reference compared with itself: true.' },
      { code: 'System.out.println(c == d);', note: 'Two references to two objects: false — the pinned trap.' },
      { code: 'System.out.println(a.equals(b));', note: 'equals reads the wrapped value: true, cached or not.' },
      { code: 'System.out.println(c.equals(d));', note: 'The values match at 200: true — the operator split is the whole lesson.' }
    ],
    note: 'Four printed lines: true, false, true, true. The cache decides the == lines; equals decides by value. Illustration 2 walks this bench cold, exactly as an exam room demands.'
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk an Integer-cache predict-the-output cold',
    steps: [
      'Take the bench cold, the way an exam room demands: four boxings and four prints — predict all four lines before reading on.',
      'So, the first line: both 100-boxings ask valueOf for 100, and 100 sits inside the cache of −128 to 127, so the SAME cached object answers twice — a == b compares one reference with itself and prints true.',
      'Now, the second line: 200 sits beyond the cache, so each boxing builds a fresh object — c == d compares two references to two different objects and prints false.',
      'Now, the third and fourth lines: equals on boxes reads the WRAPPED VALUES — a.equals(b) prints true and c.equals(d) prints true, cached or not.',
      'Check the law that split them: == reads references and the cache decides which references match; equals reads values — so the honest comparison for boxes is equals, and the exam’s trap is printing == where equals belongs.',
      'Hence the four lines: true, false, true, true — the cache’s range −128 to 127 deciding the operator’s verdicts.'
    ],
    answer: 'true · false · true · true — the cache (−128 to 127) decides the == lines; equals decides by value.'
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Why the exams love the cache',
    text: 'The Integer-cache question is invisible in the source: nothing about Integer a = 100 looks trapped. The trap is a range, −128 to 127, and the verdicts split on it — two boxed 100s print true, two boxed 200s print false — because == reads references and the cache decides which references match. The honest answer needs BOTH laws: the cache’s range and the reference semantics of ==. If a question ever prints == on boxed types, recite the range before answering.'
  },
  {
    kind: 'para',
    text: 'The recognition shape is the unit’s fastest points and its slowest trap, because it is won by pricing doors rather than memorising them. The bench: a plain, fully-known carrier takes the constructor; a named creation with caching or instance control takes the static factory; many parameters that must be named take the builder; a static-only class takes the private constructor (the club’s RosterMath); and a class that needs a resource takes it as a constructor parameter — the DI verdict. Every door was priced on the club this unit, and Illustration 3 runs the whole bench at exam speed.'
  },
  {
    kind: 'example',
    title: 'Illustration 3. Recognition — which creation door for which job',
    steps: [
      'Take the recognition question as it arrives: five club jobs, five doors on the bench — match each job to its door before reading on.',
      'So, job one, build the named 3-trail roster: the static factory — Trail.of — because the five wins are exactly what the job needs: a name that says what it builds, no new-object obligation, any return type, instance control, and the provider door.',
      'Now, job two, book the 12-seat Kalsubai itinerary with Asha guiding: the builder — Kalsubai chained, then 12 seats, then the guide Asha, then the build — because the parameters are many and must be named at their call sites; the telescoping constructor’s 4-arg ambiguity is the door this job must not take.',
      'Now, job three, house the roster’s static calculations: the utility class with its PRIVATE constructor — RosterMath — because a static-only class should refuse instantiation at the door rather than in the documentation. And job four, give the tool its ledger: dependency injection — the resource passed in as a constructor parameter, because the class must not reach out and build its own.',
      'Check job five, box the value 100: the valueOf door, whose cache from −128 to 127 may hand back a shared object — the door the predict-the-output question traps.',
      'Hence the recognition verdict: factory, builder, private door, injected resource, cached box — five doors, and the exam’s recognition shape is this bench under a timer.'
    ],
    answer: 'Trail.of the factory for the roster · the builder for the itinerary · RosterMath’s private door for the static craft · the handed-in ledger for the DI verdict · valueOf’s cache for the boxing — five jobs, five doors.'
  },
  {
    kind: 'para',
    text: 'The find-the-bug shape is won by naming laws, not by staring at characters. The unit’s three standing plants: the exposure — the constructor that stores its List argument directly, beside the getter that returns the field; the telescoping ambiguity — the 4-arg positional call with two bare numbers; and the null-returning find — the method that answers a miss with null and forces the check on every caller. The bench below plants all three, and Illustration 4 audits them in one chain.'
  },
  {
    kind: 'algorithm',
    title: 'The exam bench — three planted bugs',
    lines: [
      { code: '// snippet A — the exposure', note: 'The plant: a mutable interior with both doors open.' },
      { code: 'class Trip {', note: 'A trainee’s Trip, carrying trails.' },
      { code: '  private final List<Trail> trails;', note: 'final refuses REASSIGNMENT — it does not freeze the list object the field names.' },
      { code: '  Trip(List<Trail> source) { trails = source; }', note: 'BUG, door 1: no copy in — the caller keeps a live reference to the interior.' },
      { code: '  List<Trail> trails() { return trails; }', note: 'BUG, door 2: no copy out — the getter hands out the interior itself.' },
      { code: '}', note: 'The class closes; the trap is armed.' },
      { code: '// snippet B — the telescoping ambiguity', note: 'The plant: two same-typed numbers in a positional call.' },
      { code: 'Trip weekend = new Trip("Kalsubai", 500, 12, "Asha");', note: 'The 4-arg draft — which number is the 500-rupee fee, which the 12 seats? The compiler cannot say.' },
      { code: '// snippet C — the null-returning find', note: 'The plant: absence reported as a value.' },
      { code: 'Member find(String name) {', note: 'The roster’s find — every caller now owes a null check.' },
      { code: '  for (Member m : roster) { if (m.name().equals(name)) return m; }', note: 'The hit returns the member; the miss is the trap.' },
      { code: '  return null;', note: 'BUG: one forgotten check downstream is the NullPointerException.' },
      { code: '}', note: 'The bench closes — Illustration 4 audits all three.' }
    ],
    note: 'Three snippets, three broken laws: the exposure law (both doors open), the named-parameter law (the ambiguous positional call), and the absence law (null where a type could speak). None of them fails to compile — that is what makes them exam plants.'
  },
  {
    kind: 'example',
    title: 'Illustration 4. Find-the-bug — the triple audit',
    steps: [
      'Take the three planted snippets one at a time: the Trip that stores its List argument directly and returns the field from its getter; the 4-arg Trip call with two bare numbers; the find that returns null on a miss.',
      'So, snippet A breaks the exposure law twice — no copy in, no copy out — and its symptom is the silent corruption: the caller adds a 4th trail to the 3-trail list and the census reads 4 where construction pinned 3, with no exception fired.',
      'Now, snippet B breaks no law the compiler knows — and that is the trap: the telescoping call compiles with the fee and the seats swapped, a wrong number rather than an error; the repair names every parameter through the builder’s call sites.',
      'Now, snippet C forces a null check on every caller, and one forgotten check is the NullPointerException; the repair is the Optional door, which makes the absence visible in the type instead of in a crash.',
      'Check the pattern across all three: each bug is a broken LAW — the exposure law, the named-parameter law, the absence law — and find-the-bug is won by naming the law each line relies on, then checking it.',
      'Hence the repairs: copy in and copy out; build with named call sites; return the Optional — three laws, three one-line answers.'
    ],
    answer: 'The exposure (repair: copy in, copy out) · the telescoping ambiguity (repair: the builder’s named call sites) · the null-returning find (repair: the Optional door).'
  },
  {
    kind: 'list',
    items: [
      'The telescoping recognition: a 4-arg positional call with two same-typed numbers is the standing OCA plant — name the ambiguity, then choose the builder.',
      'The Integer-cache trap: two boxed 100s print true, two boxed 200s print false — the range −128 to 127 decides, and equals is the honest comparison.',
      'The exposure find-the-bug: a final field holding a mutable List still leaks through a plain getter — final refuses reassignment, never mutation.',
      'The null-versus-empty recognition: the empty roster is a 0-row list, never a null — and a find that misses returns an Optional, never a bare null.',
      'The concatenation verdict: 5,000 appends through + re-copy the growing buffer — the quadratic trap — while the StringBuilder walks it once.',
      'The float exactness echo: 0.1 + 0.2 = 0.30000000000000004 — money lives in integers, never in floating point.'
    ]
  },
  {
    kind: 'heading',
    text: 'The Week Plan and the Doorstep'
  },
  {
    kind: 'para',
    text: 'The unit closes better than it opens if the closing is scheduled. Day 1 reopens 8.1 — the five factory wins recited, the telescoping 4-arg ambiguity named, the builder walk rebuilt by hand until the 8,400 total is a reflex, and the cache −128 to 127 pinned with its two verdicts. Day 2 reopens 8.2 — the four seals, the benefits census, the exposure bug replayed as 3 + 1 = 4, and the with-pattern priced at 9,400 with the original untouched at 8,400. Day 3 reopens 8.3 — the six traps against their six fixes, Maven 2004 and Gradle 2012, the JUnit census with arrange-act-assert inside red-green-refactor, and the coverage honesty. Day 4 is the honest test: redraw the concept map from memory — three stations, two emblems, every witness in place — and check it against the figure; the witness that will not come back is the lesson to reopen. Day 5 stands on the doorstep and reads chapter 9’s census of three before crossing.'
  },
  {
    kind: 'figure',
    caption: 'The week plan: one content seat per day for three days — the creation idioms, the immutability playbook, the pitfalls census and the ecosystem — then day 4 redraws the concept map from memory and day 5 stands on the doorstep; the banner marks chapter 9, “The Synthesis and the Doorstep”, with its census of three.',
    svg: jav8RWeekSvg()
  },
  {
    kind: 'para',
    text: 'The redraw is not decoration; it is the review’s one real examination. A census recited from the page feels like knowledge and tests like a slogan; a map redrawn from memory shows exactly which station is weak — retrieval practice, pulling the knowledge out rather than pushing it in again, is what turns a unit from visited into owned. When the map comes back whole — three stations, two emblems, every witness in place — the unit is done, and the trail keeps going. Day 5 stands on the doorstep, and the census waiting there has three items.'
  }
]
