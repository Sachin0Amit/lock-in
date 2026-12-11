import type { Block } from '../../../src/data/library/types'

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
    text: 'Chapter 9 is “The Synthesis and the Doorstep”, and its first item draws the platform on one page. The book’s whole journey fits one drawing: the types and their two worlds, then the objects that carry them, then the type machinery — inheritance, interfaces, generics — that relates them, then the library of collections and streams that holds them, and concurrency last, where the threads share them all. Beside the platform stand the disciplines: the exception doors, the test cycle, and this unit’s craft — creation, immutability, the census of traps. The synthesis adds no new world; it is the same platform, finally seen whole.'
  },
  {
    kind: 'para',
    text: 'The second item recites the craft census at exam level. The creation doors recognized — factory, builder, private door, injected resource; the immutability playbook applied — four seals, guarded doors, the same fields on both sides of equals; the pitfalls fenced — six traps, six fixes, the Optional door, the StringBuilder, the integer ledger. The three exam shapes drilled in this review are the recital’s meter: recognition, predict-the-output, find-the-bug, each answered in one breath. What took a lesson to teach takes a sentence at the doorstep — that is what synthesis means.'
  },
  {
    kind: 'para',
    text: 'The third item opens the doorsteps themselves. Backend Engineering’s Spring ecosystem is the first: the server-side craft where the dependency-injection verdict grows into a framework’s whole architecture — the resource handed in, at scale, by the container itself. The JVM’s modern language family is the second: Kotlin and Groovy, already met in the Gradle DSL, prove the platform outlives any one syntax — the craft of this unit travels to them unchanged. Both doors stand open, and both grow from roots this unit planted.'
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The arc closes',
    text: 'The book opened with types and their two worlds; unit 8 closes with the craft that assembles them professionally. Chapter 9 does not add a new world either — it draws the whole platform on one page and stands you at two doors: the Spring ecosystem, where the DI verdict becomes a framework, and the JVM’s language family, where the platform you now know hosts more than one tongue. The craft travels: doors, seals, censuses.'
  },
  {
    kind: 'algorithm',
    title: 'The doorstep, in six lines — the craft already at exam level',
    lines: [
      { code: 'record TripLedger(String trail, int fee, int seats, int guideFee) {}', note: '3.3’s cashed record: the playbook in one line — final components, no setters, equality generated.' },
      { code: 'TripLedger day1 = new TripLedger("Kalsubai", 500, 12, 2400);', note: 'The creation door that fits the job: a plain, fully-known carrier walks the constructor.' },
      { code: 'TripLedger day3 = new TripLedger("Rajgad", 400, 12, 2400);', note: 'The same craft on the 400-rupee trail — the discipline travels.' },
      { code: 'assertEquals(8400, day1.fee() * day1.seats() + day1.guideFee());', note: 'The honest total asserted: 500 × 12 = 6,000 plus the guide fee 2,400.' },
      { code: 'assertEquals(7200, day3.fee() * day3.seats() + day3.guideFee());', note: 'The Rajgad walk: 400 × 12 = 4,800 plus 2,400 = 7,200 — the arithmetic again.' },
      { code: 'assertTrue(day1.equals(new TripLedger("Kalsubai", 500, 12, 2400)));', note: 'The generated equals: two ledgers, one truth — the craft census at exam level in six lines.' }
    ],
    note: 'Chapter 9 draws the whole platform on one page; this little bench is the craft already standing there — a record, a plain construction, two assertions, and a generated equals. The printed verdicts are all pinned: 8,400 and 7,200 and true.'
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'concept map',
        def: 'The unit drawn as stations and edges — three stations on one spine with their laws and witnesses, redrawn from memory on day 4 of the week plan.'
      },
      {
        term: 'recognition',
        def: 'The exam shape that names a job and asks for the creation door — factory, builder, private constructor, or injected resource.'
      },
      {
        term: 'predict-the-output',
        def: 'The exam shape that prints a program and demands its exact lines — this unit’s signatures are the Integer cache (100 true, 200 false) and the boxed comparison.'
      },
      {
        term: 'find-the-bug',
        def: 'The exam shape that plants one broken law — the exposure, the telescoping ambiguity, the null-returning find — and asks for its name and its repair.'
      },
      {
        term: 'coverage',
        def: 'The measure of what ran, not what was checked — the vanity number the honest test refuses to trust.'
      },
      {
        term: 'doorstep',
        def: 'The first threshold of the next chapter — chapter 9’s census of three: the platform on one page, the craft census at exam level, and the two doorsteps.'
      }
    ]
  },
  {
    kind: 'para',
    text: 'The unit is now one census, one map, one craft and one plan. The quiz below checks the spine; the exercises walk every seat one more time; and the doorstep stands open beyond them. Take the quiz cold, grade yourself honestly, and let the misses tell you which station of the map to revisit before the trail continues into chapter 9.'
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The club books the Kalsubai itinerary through the builder: the TripItinerary builder, given Kalsubai, then 12 seats, then the guide Asha, then built. The trail fee is 500 rupees a seat and the guide fee is 2,400 rupees. What is the honest total, and what does the builder walk buy over the telescoping constructor?',
        options: [
          'The total is 6,000 rupees — the trail fee times the seats; the guide fee stays outside the itinerary, billed separately.',
          'The total is 9,400 rupees — the fresh-sibling price of the with-pattern, charged here because the builder chains.',
          'The total is 2,900 rupees — the trail fee plus the guide fee, added once regardless of how many seats walk.',
          'The total is 8,400 rupees — but the build step hands back a mutable itinerary so the caller can adjust seats later, because flexibility is the builder’s point.',
          'The total is 8,400 rupees — 500 × 12 = 6,000 for the seats plus the 2,400 guide fee; every parameter is named at its call site, the finished object is immutable, and the invalid states are unrepresentable.'
        ],
        answer: 4,
        explain: 'The pinned arithmetic runs 500 × 12 = 6,000, plus the guide fee 2,400, for 8,400 — and the builder’s priced wins are the named call sites, the immutable result and the unrepresentable invalid states, so option 4 is the honest report. Option 0 stops at 6,000, forgetting that the itinerary carries the guide fee the census pinned at 2,400. Option 1 quotes the with-pattern’s 9,400 — the price of the fresh sibling that withSeats(14) builds on 14 seats, not of this 12-seat walk. Option 2 adds where it must multiply: the fee is per seat, so the 12 seats multiply the 500. Option 3 gets the number right and the design wrong — build() hands back an immutable object, a mutable result would reopen the very exposure 8.2 sealed, and the named call sites, not flexibility, are the builder’s promise.'
      },
      {
        q: 'A Trip is constructed holding a mutable List of 3 trails, and its getter returns that field directly. A caller receives the list and adds a 4th trail. What does the roster census read afterwards, which door was left open, and what is the honest repair?',
        options: [
          'The census still reads 3 — a getter always hands the caller a private copy of the field, so the add lands on the copy and the object never notices.',
          'The census reads 4, and the repair is to declare the field final — final fields refuse the add at compile time.',
          'The census reads 4, and the repair is to synchronize the getter — the corruption was a race between two threads reading the same list.',
          'The census reads 4 where construction pinned 3 — the mutable interior leaked through the getter; the repair is defensive copies at both doors: copy the argument in at the constructor, and hand out an unmodifiable view such as List.of at the getter.',
          'The census reads 3 — the caller’s add throws immediately, because a getter’s return value is read-only by default in Java.'
        ],
        answer: 3,
        explain: 'The pinned bug: the construction pinned 3, the caller’s 4th arrives through a legal door, and the census silently reads 4 — 3 + 1 = 4 — with the interior reference leaked through the plain getter; the repair guards both doors, the copy-in at the constructor and the copy-out (List.of) at the getter, which is option 3. Option 0 invents a copy Java never makes — returning a field copies the REFERENCE, never the object. Option 1 confuses the two finalities: final refuses REASSIGNMENT of the field, not mutation of the list it names — the add succeeds on the object a final field points to. Option 2 reaches for a concurrency fix in a single-threaded bug: no race is needed, one caller holding the reference is enough. Option 4 invents read-only returns — a plain getter hands out the live interior, and nothing throws until the fix replaces it with the unmodifiable view.'
      },
      {
        q: 'Predict the output: Integer a = 100; Integer b = 100; Integer c = 200; Integer d = 200; — and the program prints a == b, then c == d. What prints, and why?',
        options: [
          'true then true — == on boxed types always compares the wrapped values, so two 100s and two 200s both match.',
          'true then false — Integer.valueOf caches the values from −128 to 127, so the two 100s share one cached object, while the two 200s are two fresh objects and == compares references; equals is the honest comparison for boxes.',
          'false then false — == on boxed types always compares references, and every boxing call builds a fresh object regardless of value.',
          'false then true — the cache favours the rounder numbers programmers use most, so the 200s are shared and the 100s are not.',
          'The program does not compile — == cannot be applied to two boxed references at all.'
        ],
        answer: 1,
        explain: 'The pinned cache: valueOf boxes each value from −128 to 127 once, so both 100-boxings receive the SAME cached object and a == b is true; 200 sits beyond the cache, each boxing builds a fresh object, and == compares references — false — so option 1 is the honest report, with equals as the honest comparison for boxes. Option 0 assumes value semantics for ==, which boxes do not have: == reads references on objects, always. Option 2 makes the opposite error — the cache is real exactly inside −128 to 127, so the two 100s DO share one object. Option 3 invents a taste for round numbers the cache does not have; the boundary is the range, not the shape of the value. Option 4 invents a compile error — comparing references with == is always legal, and that legality is exactly what makes the trap print.'
      },
      {
        q: 'The review recites the ecosystem tour. Which statement is the honest one about the build census and the test discipline?',
        options: [
          'Gradle arrived in 2004 with the pom.xml and convention over configuration; Maven answered in 2012 with the build.gradle and incremental builds.',
          'A dependency’s coordinates are its class name and its jar size, with the version optional — the build resolves the rest by convention.',
          'Maven arrived in 2004 — the pom.xml, convention over configuration — and Gradle in 2012 — the build.gradle, incremental builds, the Kotlin/Groovy DSL; JUnit marks tests with @Test, asserts through assertEquals, assertTrue and assertThrows, and walks arrange-act-assert inside the red-green-refactor cycle.',
          'Coverage is the honest measure of a test suite’s quality — once every line has run, every behaviour has been checked.',
          'The assert statement is the professional’s testing door in production code: it runs by default and documents the checks where they matter.'
        ],
        answer: 2,
        explain: 'The pinned census: Maven 2004 with the pom.xml and convention over configuration, Gradle 2012 with the build.gradle, incremental builds and the Kotlin/Groovy DSL — and the JUnit discipline: @Test, the three assertions, arrange-act-assert inside red-green-refactor — which is option 2. Option 0 swaps the two doors’ years and their signature files. Option 1 mangles the coordinates: a dependency is named by the group / artifact / version triple, and the version is never optional. Option 3 is the coverage vanity the lesson priced — coverage measures what ran, not what was checked; the honest test is the one that fails when the code breaks. Option 4 confuses the two assertion doors: assert in production code is a debug door behind the −ea flag, off by default — the test frame is the honest door.'
      },
      {
        q: 'Day 5 stands on the doorstep. Which census names the three items of chapter 9, “The Synthesis and the Doorstep”?',
        options: [
          'The platform on one page — types, then objects, then the type machinery, then the library, then concurrency, with the disciplines beside — plus the craft census at exam level, plus the doorsteps: Backend Engineering’s Spring ecosystem and the JVM’s modern language family.',
          'The four seals of the immutability recipe, re-derived from first principles with a fifth seal added for the builder’s mutable stage.',
          'The six traps recited with six new fixes — the census grows by six as every chapter adds its own betrayals.',
          'The telescoping ladder extended to eight parameters, priced on a new trail with two guides and a cook.',
          'The DBMS book’s normalization census — the two books merge their chapters at the synthesis.'
        ],
        answer: 0,
        explain: 'The doorstep census is three items, pinned at the unit’s close: the platform drawn on one page — the whole journey from types through objects, the type machinery, the library and concurrency, with the craft disciplines beside — the craft census recited at exam level, and the two doorsteps, Backend Engineering’s Spring ecosystem and the JVM’s modern language family; that is option 0. Option 1 re-derives 8.2’s recipe and invents a fifth seal no lesson taught. Option 2 treats the traps as a growing ledger rather than a closed census whose fixes are already pinned. Option 3 extends a problem the builder already solved — the whole point of 8.1 was that the telescoping ladder never needs to reach eight. Option 4 crosses shelves that stay separate: the synthesis is this book’s own platform, not the DBMS book’s tables.'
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
            q: 'The club’s Trip constructor grew from 2 parameters to 4 to 6, and a trainee writes new Trip("Kalsubai", 500, 12, "Asha"). Name the problem this call cannot escape, say which two numbers the compiler cannot tell apart, and give the builder form that repairs it — then price the itinerary it builds (the trail fee is 500 rupees a seat, the guide fee 2,400 rupees).',
            solution: [
              'Take the call as the census reads it: four positional arguments — a name, then 500, then 12, then a guide — inside a constructor that grew 2 → 4 → 6: the telescoping problem.',
              'So, the ambiguity: 500 reads naturally as the trail fee and 12 as the seats, but nothing in the call says so — hand the constructor 12 and 500 the other way round and the call still compiles, which is exactly the ambiguity the compiler cannot catch.',
              'Now, the repair is the builder walk: the TripItinerary builder, given Kalsubai, then 12 seats, then the guide Asha, then built — every parameter named at its call site, so the fee and the seats can never trade places, and the invalid states unrepresentable.',
              'Check the arithmetic it pins: the trail fee 500 × 12 seats = 6,000, plus the guide fee 2,400 = 8,400 — the honest itinerary total.',
              'Hence the verdict: the telescoping constructor’s silence is repaired by the named call sites, and the 12-seat Kalsubai walk with Asha guiding totals 8,400 rupees.'
            ],
            answer: 'The telescoping problem — the 4-arg call cannot say which number is the fee and which the seats; the builder names every parameter, and the itinerary totals 500 × 12 + 2,400 = 8,400.'
          },
          {
            q: 'A Trip is built with a mutable List holding the club’s 3 trails — Kalsubai, Harishchandragad and Rajgad — and its getter returns the field directly. A caller adds a 4th trail. State what the census reads, name the bug, and give the repair at both doors.',
            solution: [
              'Take the construction as pinned: the Trip holds a mutable List of 3 trails, and the getter hands the caller the interior reference itself — the exposure bug’s open door.',
              'So, the caller’s add lands on the SAME list the object holds: no copy, no refusal — the census now reads 4 where the construction pinned 3, the silent corruption 3 + 1 = 4.',
              'Now, name the door that failed: the invalid state arrived through a legal door — a plain getter — which is why no exception fired and no review flagged it.',
              'Check the repair at both doors: copy IN — the constructor copies its argument into its own list, so the caller retains no reference to the interior — and copy OUT — the getter returns an unmodifiable view such as List.of, so the add is refused loudly.',
              'Hence the law: copy in, copy out — both doors guarded, the census stays 3, and the loud refusal beats the silent corruption.'
            ],
            answer: 'The census reads 4 — 3 + 1 = 4; the bug is the mutable interior leaking through the getter; the repair is copy in (the constructor-side copy) plus copy out (List.of), both doors guarded.'
          },
          {
            q: 'Recite the pitfalls census cold: name the six traps of 8.3 and pair each with its fix.',
            solution: [
              'Take the census as a bench of six: the null return, the null-for-empty return, the boxed comparison, the quadratic concatenation, the float exactness and the hidden varargs array.',
              'So, the null return’s fix is the Optional door — the roster’s find returns an Optional of Member, making the absence visible in the type instead of forcing a null check on every caller.',
              'Now, the empty return’s fix is emptiness itself: the empty roster is a 0-row list, never a null — the caller’s for-each rides it cleanly with zero special cases.',
              'Now, the boxed comparison’s fix is equals: == on boxes reads references — the cache −128 to 127 makes two 100s true and two 200s false — and the concatenation’s fix is the linear StringBuilder against the loop that re-copies the growing buffer.',
              'Check the last two: the float exactness echo — 0.1 + 0.2 = 0.30000000000000004 — prices the rupee ledger in integers; and the hidden varargs array’s fix is named parameters on the performance-critical path, since every varargs call allocates.',
              'Hence six traps, six fixes — the census a review walks line by line before it signs anything.'
            ],
            answer: 'Null returns become Optional; empty comes back as a 0-row list, never null; boxes compare through equals; the loop’s concatenation becomes a StringBuilder; the rupee ledger lives in integers; the hot path drops varargs for named parameters.'
          },
          {
            q: 'The club writes Trail.of("Kalsubai", 1646) and assembles its 3-trail roster — Kalsubai at 1,646 metres, Harishchandragad at 1,422, Rajgad at 1,318. Name the creation door this call uses, recite the five wins it holds over any constructor, and give the roster’s total altitude census.',
            solution: [
              'Take the call first: of is one of the conventional static-factory names — from, of, valueOf, getInstance — so Trail.of walks the static-factory door, not a constructor.',
              'So, win one: a NAME — of says what it builds, which no constructor’s class name can. Win two: no new-object obligation — the factory may cache and hand back a shared object.',
              'Now, win three: any return TYPE — the factory may declare an interface and choose the implementation. Win four: instance CONTROL — the singleton power, the cache. Win five: the provider door — the class behind the factory need not exist yet.',
              'Check the census it builds: 1,646 + 1,422 + 1,318 = 4,386 — the 4,386-metre roster the factory assembles in one named call.',
              'Hence the pricing: five wins the constructor cannot offer, and the club’s three trails standing at 4,386 metres altogether.'
            ],
            answer: 'The static-factory door — five wins (a name, no new-object obligation, any return type, instance control, the provider door) — and the 3-trail roster totalling 4,386 metres.'
          }
        ]
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Predict the output of the cache bench: Integer a = 100; Integer b = 100; Integer c = 200; Integer d = 200; — and the program prints a == b, then c == d, then a.equals(b), then c.equals(d). Give all four lines and the law behind the split.',
            solution: [
              'Take the first line through the cache: valueOf boxes each value from −128 to 127 once, so both 100-boxings receive the SAME cached object — a == b prints true.',
              'So, the second line: 200 sits beyond the cache, so each boxing builds a fresh object; == compares references, so c == d prints false.',
              'Now, the third line: equals on boxes compares the wrapped VALUES, not the references — a.equals(b) prints true, cached or not.',
              'Check the fourth line the same way: c.equals(d) also prints true — the values match at 200 even though the objects differ, and the split between the two operators is the whole lesson.',
              'Hence the four lines: true, false, true, true — == reads references and the cache decides which references match; equals reads values, so the honest comparison for boxes is equals.'
            ],
            answer: 'true · false · true · true — the cache from −128 to 127 decides the == lines, equals decides by value; boxes compare honestly only through equals.'
          },
          {
            q: 'The committee reopens the Trip design. Recite the four-rule immutability recipe, the benefits census it buys, and the honest cost — then price the with-pattern: itinerary.withSeats(14) applied to the 8,400-rupee Kalsubai itinerary (trail fee 500 a seat, guide fee 2,400).',
            solution: [
              'Take the recipe as four seals: no setters; all fields final; the class final — or private constructors plus factories; and defensive copies for any mutable interior.',
              'So, the benefits census: the sealed object is SIMPLE — one state, forever; THREAD-SAFE — the 7.3 verdict, no lock needed; FREELY SHARED — no defensive copy needed on read — a building block every holder can trust.',
              'Now, the honest cost: every change is a NEW object — the immutable never edits itself in place, it is reborn.',
              'Check the with-pattern on the numbers: withSeats(14) returns a fresh sibling priced 500 × 14 = 7,000 plus the guide fee 2,400 = 9,400 — and the original still reads 8,400, untouched.',
              'Hence the design verdict: four seals, three benefits, one cost — the 9,400 sibling standing beside its untouched 8,400 original.'
            ],
            answer: 'No setters, all fields final, the class final, defensive copies — simple, thread-safe, freely shared, at the cost of a new object per change; withSeats(14) returns the fresh 9,400 sibling while the 8,400 original stands.'
          },
          {
            q: 'The ecosystem tour is recited. Name the two build doors with their years and their signature files, the dependency triple they resolve, and the four-part JUnit census a club test walks.',
            solution: [
              'Take the build doors first: Maven (2004) — the pom.xml, convention over configuration — and Gradle (2012) — the build.gradle, incremental builds, the Kotlin/Groovy DSL.',
              'So, the coordinates: every dependency is named by the group / artifact / version triple — the build resolves the jar from those three names.',
              'Now, the test census: @Test marks a method as a test — the 5.3 annotation cashed — and the assertion census runs assertEquals, assertTrue and assertThrows.',
              'Check the discipline: each test walks arrange-act-assert — set the scene, run the move, check the result — and the suite cycles red-green-refactor: fail first, pass honestly, clean without breaking.',
              'Hence the ecosystem in one breath: two build doors, one coordinate triple, one test frame — with the coverage honesty beside: what ran is not what was checked.'
            ],
            answer: 'Maven 2004 (the pom.xml, convention over configuration) and Gradle 2012 (the build.gradle, incremental builds, the Kotlin/Groovy DSL); the group / artifact / version triple; @Test with assertEquals, assertTrue and assertThrows, walking arrange-act-assert in the red-green-refactor cycle.'
          },
          {
            q: 'Two verdicts close the creation census: the utility private door and the dependency-injection verdict. State what each forbids, what each demands, and match each to its club witness — RosterMath, and the roster tool handed the ledger.',
            solution: [
              'Take the utility door first: a class of only static methods — the club’s RosterMath — gets a PRIVATE constructor, so the instantiation refusal happens at the door, not in the documentation.',
              'So, what it forbids: new RosterMath() — the class was never meant to exist as an object, and the constructor makes that a law rather than a comment.',
              'Now, the DI verdict: a class that needs a resource must have it passed IN — as a constructor parameter — rather than reaching out and building its own.',
              'Check the witness: the roster tool is handed the ledger it works on — the caller chooses the ledger — instead of constructing its own inside, so the tool serves any ledger, and a test can hand it a pretend one.',
              'Hence the pair: the private constructor refuses objects a static-only class should never birth; dependency injection hands the resource in, and the class stops reaching for the world.'
            ],
            answer: 'RosterMath’s private constructor refuses instantiation of a static-only class; dependency injection demands the resource as a constructor parameter — the tool handed the ledger, never building its own.'
          }
        ]
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Predict-the-output, the full walk. The program declares Integer a = 100, b = 100, c = 200, d = 200; builds the itinerary through the builder — Kalsubai, then 12 seats, then the guide Asha, then built; keeps the result of it.withSeats(14) in bigger; and prints five lines — a == b, then c == d, then it.total(), then it.total() again after the with-pattern call, then bigger.total(). Write all five lines in order, with the arithmetic shown.',
            solution: [
              'Take the first two lines through the cache: the two 100s share one cached object (valueOf caches −128 to 127), so a == b prints true; the two 200s are fresh objects, so c == d prints false.',
              'So, the third line prices the builder’s work: the trail fee 500 × 12 seats = 6,000, plus the guide fee 2,400 — it.total() prints 8400.',
              'Now, the fourth line is the with-pattern’s honesty: withSeats(14) returns a NEW itinerary and never touches the original — so it.total() STILL prints 8400 after the call.',
              'Check the fifth line through the fresh sibling’s arithmetic: 500 × 14 = 7,000 plus the guide fee 2,400 = 9,400 — bigger.total() prints 9400.',
              'Hence the five lines: true, false, 8400, 8400, 9400 — the cache deciding the first two, the builder pricing the third, and the with-pattern leaving the 8,400 original untouched while its 9,400 sibling answers.'
            ],
            answer: 'true · false · 8400 · 8400 · 9400 — the cache splits the comparisons; the with-pattern rebirths rather than mutates, so the original totals 8,400 both times and the fresh 14-seat sibling totals 9,400.',
            figures: [
              {
                caption: 'The Integer-cache plate: valueOf keeps one shared box for each value from −128 to 127 — the two boxed 100s receive the same cached object and print true under ==, while the two boxed 200s, beyond the cache, are two fresh objects and print false; equals reads values and prints true for both pairs, and the honest law rides beneath.',
                svg: jav8RCacheSvg()
              }
            ]
          },
          {
            q: 'Find-the-bug, the triple audit. Three trainee snippets arrive: (A) a Trip whose constructor stores the caller’s List argument directly and whose getter returns the field; (B) the call new Trip("Kalsubai", 500, 12, "Asha"); (C) a find method that returns null when no member matches. Name each bug, its symptom, and its repair.',
            solution: [
              'Take snippet A through the exposure law: the constructor stores the caller’s list without copying IN, and the getter returns the interior without guarding OUT — both doors open.',
              'So, its symptom is the silent corruption: the caller adds a 4th trail to the 3-trail list and the census reads 4 where construction pinned 3 — no exception, no warning — and its repair is defensive copies at both doors: copy the argument in, hand an unmodifiable view such as List.of out.',
              'Now, snippet B is the telescoping ambiguity: the constructor grew 2 → 4 → 6, and nothing in the call says whether 500 is the fee and 12 the seats — swap them and it still compiles; its repair is the builder walk, where every parameter is named at its call site.',
              'Check snippet C through the null-return law: returning null forces a check on every caller, and one forgotten check is the NullPointerException; its repair is the Optional door — return an Optional of Member so the absence is visible in the type.',
              'Hence the audit: three bugs — the leaking interior, the ambiguous call, the null return; three symptoms — the census reading 4, the compilable swap, the NPE; three repairs — copy in and copy out, the named call sites, the Optional door.'
            ],
            answer: 'A: the exposure — repair: copy in and copy out. B: the telescoping ambiguity — repair: the builder’s named call sites. C: the null-returning find — repair: the Optional door. The symptoms: the census reading 4, the compilable swap, the NullPointerException.',
            figures: [
              {
                caption: 'The exposure find-the-bug walk: the leak (the getter returns the interior List), the silent corruption (the caller’s 4th trail makes the census read 4 where construction pinned 3, with no exception), and the fix wall — copy in at the constructor, copy out with an unmodifiable view at the getter.',
                svg: jav8RBugSvg()
              }
            ]
          },
          {
            q: 'The recognition audit, five jobs on one bench: (1) build a named 3-trail roster; (2) book a 12-seat Kalsubai itinerary with a guide; (3) house six static roster calculations; (4) give a tool the ledger it works on; (5) box the value 100. Name the creation door for each job and the verdict each carries.',
            solution: [
              'Take job 1: the roster is a NAMED creation with caching potential — the static factory, Trail.of, with the five wins priced: a name, no new-object obligation, any return type, instance control, the provider door.',
              'So, job 2: many parameters that must be named at their call sites — the builder chaining Kalsubai, seats, guide and build, the invalid states unrepresentable and the result immutable.',
              'Now, job 3: a static-only class — the utility private door, RosterMath’s private constructor, the instantiation refused at the door rather than in the docs.',
              'Check job 4: the class needs a resource — the DI verdict, the ledger passed in as a constructor parameter, never built inside; and job 5: boxing the value 100 — the valueOf door, which caches −128 to 127, so the box may be shared, and equals is the honest comparison for it.',
              'Hence the bench: factory, builder, private door, injected resource, cached box — five doors, five verdicts, the recognition shape in one walk.'
            ],
            answer: 'Trail.of the factory, the builder walk, RosterMath’s private door, the handed-in ledger, and valueOf’s cached box — each job matched to its door and its verdict.',
            figures: [
              {
                caption: 'The exam-craft plate: the three question shapes — recognition (which creation door for which job, with the constructor, the factory, the builder, RosterMath and the DI verdict on the bench), predict the output (walk every line; the cache bench 100 true / 200 false), and find the bug (name the law each line relies on: the exposure, the telescoping ambiguity, the null-returning find).',
                svg: jav8RCraftSvg()
              }
            ]
          },
          {
            q: 'Stand on the doorstep and audit the handover. Name chapter 9’s three-item census — “The Synthesis and the Doorstep” — and match each item to the root it grows from.',
            solution: [
              'Take the census as pinned: three items — the platform on one page, the craft census at exam level, and the doorsteps.',
              'So, item one draws the whole platform on one page: types, then objects, then the type machinery of inheritance, interfaces and generics, then the library of collections and streams, then concurrency — with the disciplines beside, and this unit’s craft is one of those disciplines.',
              'Now, item two recites the craft census at exam level: the creation doors, the immutability playbook and the pitfalls census — drilled through the three exam shapes this review walked, recognition, predict-the-output and find-the-bug, at OCA/OCP speed.',
              'Check item three, the doorsteps: Backend Engineering’s Spring ecosystem — where the dependency-injection verdict grows into a framework — and the JVM’s modern language family, Kotlin and Groovy, already met in the Gradle DSL.',
              'Hence the handover: the synthesis gathers the platform, drills the craft, and opens two doors — and the unit’s verdicts walk straight through both.'
            ],
            answer: 'The platform on one page (with the disciplines beside), the craft census at exam level, and the two doorsteps — the Spring ecosystem and the JVM’s modern language family (Kotlin, Groovy) — grown from the whole book’s arc and this unit’s craft.'
          }
        ]
      }
    ]
  }
]
