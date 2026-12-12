
import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Java Programming - chapter 8 "The Effective Craft" (whole-chapter
 * 4-of-4: CS RUN 53, 2026-12-11). The pins engine ALL GREEN 49/49
 * before any prose: the professional idioms on the trek-club world.
 * The creation idioms (EJ item 1's five static-factory wins with
 * Trail.of on the 4,386 roster; the telescoping problem priced - the
 * Trip constructor 2 -> 4 -> 6 with the 4-arg ambiguity the compiler
 * cannot catch; THE BUILDER WALK with the named call sites and the
 * itinerary arithmetic 500 x 12 = 6,000 + the guide 2,400 = 8,400;
 * the with-pattern sibling 500 x 14 + 2,400 = 9,400; the utility
 * private door RosterMath; the DI verdict; the unnecessary-object
 * census; the obsolete reference; the cleaner verdict; the Integer
 * cache -128 to 127 with two boxed 100s true and two boxed 200s
 * false). The immutability playbook (the EJ item 17 recipe promoted
 * from 7.3 into the creation craft; the benefits census - simple,
 * thread-safe, freely shared, a new object per change; THE EXPOSURE
 * BUG - the mutable 3-trail list leaking through the getter, the
 * caller's 4th silently corrupting the census - with the
 * defensive-copy fix copy-in copy-out; the equals/hashCode craft
 * deepened with the 5 laws + the hash law; the record verdict; the
 * with-pattern). The pitfalls census and the ecosystem (the null
 * return vs the Optional door; empty never null; the boxed
 * comparison; the quadratic concatenation vs the linear
 * StringBuilder; the float exactness echo 0.1 + 0.2 =
 * 0.30000000000000004; the hidden varargs array; the
 * interface-reference verdict; Maven 2004 / Gradle 2012 the build
 * doors; the JUnit @Test census with arrange-act-assert and
 * red-green-refactor; the -ea debug door; the coverage honesty). The
 * palette is the DLD slate scheme - the library-wide standard since
 * 2284c81f.)
 *
 * PROVENANCE: ground = cs-jav-ej3e (Bloch, Effective Java 3e items
 * 1-11 + 17 + 50 + 53-54 + 60 + 63-64 - the ej3e-full extract) +
 * cs-jav-tij4e (Eckel, Thinking in Java 4e - the WHY pole).
 * STUDY-NEVER-REPRODUCE absolute: every roster, program, output,
 * figure, quiz item and exercise below is OUR OWN, engine-pinned in
 * scripts/pins_jav8.py and closed per-lesson by the Z census
 * (verify-cs-jav-ch08.ts).
 */
// ---------------------------------------------------------------------------
// seat 81 part part-jav81-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE CREATION DOORS: the constructor door beside    */
/* the static-factory door, one class Trail above both, the five      */
/* wins priced on the factory side.                                   */
/* ------------------------------------------------------------------ */

function jav81DoorsSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 520" role="img" aria-label="The creation doors. One class Trail, the blueprint holding name and altitude, offers two doors. The constructor door, left: new Trail Kalsubai 1646 — the name is fixed to the class name, every call must allocate a fresh object, the return type is exactly Trail, one signature per parameter list — safe but silent about what it builds. The static factory door, right: Trail.of Kalsubai 1646, with five wins: a name unlike any constructor; no new-object obligation, caching possible; any return type including an interface; instance control over which objects exist; the provider door, where the returned class may not exist when the factory is written. The strip below: the same object either way — the choice is about the door.">`)
  parts.push(`<defs><marker id="jav81dArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the creation doors — one blueprint, two ways to ask for an object</text>`)
  // the blueprint plate
  parts.push(`<rect x="250" y="42" width="300" height="64" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="66" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">class Trail — the one blueprint</text>`)
  parts.push(`<text x="400" y="88" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">name String · altitude int</text>`)
  // arrows from the plate down to both doors
  parts.push(`<line x1="270" y1="106" x2="206" y2="140" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav81dArrow)"/>`)
  parts.push(`<line x1="530" y1="106" x2="594" y2="140" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav81dArrow)"/>`)
  // the constructor door
  parts.push(`<rect x="24" y="144" width="360" height="298" rx="10" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="204" y="168" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#334155">the constructor door</text>`)
  parts.push(`<text x="204" y="194" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">new Trail("Kalsubai", 1646)</text>`)
  const ctorFacts = [
    'the name is fixed — the class name only',
    'every call must allocate a fresh object',
    'the return type is exactly Trail',
    'one signature per parameter list',
  ]
  for (let i = 0; i < ctorFacts.length; i++) {
    parts.push(`<circle cx="52" cy="${224 + i * 36}" r="2.5" fill="#64748b"/>`)
    parts.push(`<text x="66" y="${228 + i * 36}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${ctorFacts[i]}</text>`)
  }
  parts.push(`<line x1="44" y1="374" x2="364" y2="374" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="204" y="400" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">safe — but silent about what it builds</text>`)
  parts.push(`<text x="204" y="422" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the reader counts positions, not names</text>`)
  // the static factory door
  parts.push(`<rect x="416" y="144" width="360" height="298" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="596" y="168" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">the static factory door</text>`)
  parts.push(`<text x="596" y="194" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">Trail.of("Kalsubai", 1646)</text>`)
  const wins = [
    'a NAME — of names what it builds',
    'no new-object obligation — caching possible',
    'any return TYPE — an interface allowed',
    'instance CONTROL — which objects exist',
    'the provider door — a class not yet written',
  ]
  for (let i = 0; i < wins.length; i++) {
    const y = 222 + i * 36
    parts.push(`<circle cx="444" cy="${y - 4}" r="9" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
    parts.push(`<text x="444" y="${y}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">${i + 1}</text>`)
    parts.push(`<text x="462" y="${y}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${wins[i]}</text>`)
  }
  parts.push(`<text x="596" y="414" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#2563eb">five wins, one door — the same Trail comes out</text>`)
  // the law strip
  parts.push(`<rect x="24" y="456" width="752" height="48" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="477" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the same object either way — the choice is about the door, not the result</text>`)
  parts.push(`<text x="400" y="496" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">the five wins: a name · no new-object obligation · any return type · instance control · the provider door</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks81a: Block[] = [
  {
    kind: 'heading',
    text: 'The creation census: how objects come into being',
  },
  {
    kind: 'para',
    text: 'The gap between a student’s Java and a professional’s is rarely syntax. Both write the same keywords, call the same libraries, compile with the same compiler; the difference is that the professional makes better choices at the few doors where a choice, once made, is read at every call site forever. Object creation is the first of those doors. Chapter 3 opened it honestly with the constructor census; this chapter — the craft chapter — walks the whole creation corridor, and lesson 8.1 owns the idioms a professional reaches for when a plain constructor stops being the right answer. Lesson 8.2 then takes the object the builder hands over and guards its state with the immutability playbook; lesson 8.3 prices the professional pitfalls; the unit review recites the whole chapter as one craft census.',
  },
  {
    kind: 'para',
    text: 'Start the census the way the club starts a season: by counting. Every object the Sahyadri Trek Club will ever hold — the five members, the three trails, the itineraries — came into being through a door somebody chose. The plain constructor of lesson 3.1 is one door. The static factory is a second, and it carries five wins the constructor cannot offer. The builder is a third, built for the moment a parameter list grows past reading. And the census has negative doors too — the private constructor that refuses instantiation outright, and the dependency that is passed in rather than reached for. Because Java is garbage collected, the census also has a far end: references that outlive their work, and the honest way to close a resource when the last user walks away.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Static factory method',
        def: 'A public static method that returns an instance of its class — Trail.of("Kalsubai", 1646) is the club’s example, first met in lesson 3.1 and priced in full here. It is not the Factory Method pattern of the design-pattern books: no subclassing, no parallel hierarchy — just a named, static door to an object.',
      },
      {
        term: 'Conventional factory names',
        def: 'from · of · valueOf · getInstance — the names the platform itself uses and the names readers expect. A factory hiding behind an invented private name is a door nobody finds; the conventions keep every door visible.',
      },
      {
        term: 'Telescoping constructor pattern',
        def: 'The ladder of constructors that grows one optional parameter at a time — the club’s Trip went 2 → 4 → 6 — each rung delegating to the next, until the call site is a row of unnamed positions the reader must count.',
      },
      {
        term: 'Builder pattern',
        def: 'A staging object that takes the required facts at its own door, names every optional parameter at its call site — .seats(12) says which number is the seats — and hands back one immutable object through a single build() door.',
      },
      {
        term: 'Instance control',
        def: 'The class’s power to decide which instances exist: cache one, share it, guarantee a singleton. A constructor cannot promise it; a factory can.',
      },
      {
        term: 'Dependency injection',
        def: 'Passing an underlying resource IN through a constructor parameter — the roster tool handed the ledger — instead of the class reaching out and building its own.',
      },
      {
        term: 'Obsolete reference',
        def: 'A reference the program will never dereference again, still naming an object the collector cannot see is garbage. The pop-from-the-stack idiom nulls it at the moment it dies.',
      },
      {
        term: 'The Integer cache',
        def: 'Integer.valueOf keeps one box for each value from −128 to 127. Two boxed 100s compare true with == because they are the same box; two boxed 200s compare false because each is fresh.',
      },
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Creation is a design decision, not a formality',
    text: 'Every door in this census is visible to the compiler, and that is the whole point. A positional constructor tells the compiler only the TYPES of the arguments; a named factory, and a named builder parameter, tell the reader — and the reviewer, and the examiner — what each value MEANS. Lesson 7.1’s silent-wrong-number lesson was that the most dangerous bug is the one that raises no exception; the creation idioms are the structural cure for the same disease at the moment of birth. Choose the door that makes the wrong call hard to write.',
  },
  {
    kind: 'heading',
    text: 'The static factory: five wins over the constructor',
  },
  {
    kind: 'para',
    text: 'Lesson 3.1 took the club’s Member class through its constructor census: three doors — the full six-fact form, the three-fact newcomer form, the blank census form — all named Member, all invoked with new. The constructor is honest machinery, and nothing in this lesson retires it. But a constructor carries two structural limits that no good naming can repair: its name is always the class name, so every door of the census reads identically at the call site; and every call must allocate a fresh object, because the constructor’s whole contract is new. A static factory method is the second door a class can offer — a public static method that returns an instance. The club has been quietly using one since chapter 3, in Trail.of("Kalsubai", 1646), and it is time to price what that of is buying.',
  },
  {
    kind: 'algorithm',
    title: 'The Trail class — the constructor still offered, the factory added beside it',
    lines: [
      { code: 'public final class Trail {', note: 'the blueprint — one class, three trails' },
      { code: '  private final String name;', note: 'the trail’s name — a reference field' },
      { code: '  private final int altitude;', note: 'the summit altitude in metres — a value field' },
      { code: '  public Trail(String name, int altitude) {', note: 'the constructor door — still there' },
      { code: '    this.name = name;', note: 'the 3.1 birth ritual, unchanged' },
      { code: '    this.altitude = altitude;', note: 'two assignments, one construction' },
      { code: '  }', note: '' },
      { code: '  public static Trail of(String name, int altitude) {', note: 'the factory door — static, named, returning Trail' },
      { code: '    return new Trail(name, altitude);', note: 'it may simply delegate — the wins are about what it MAY do' },
      { code: '  }', note: '' },
      { code: '}', note: 'two doors, one blueprint' },
    ],
    note: 'Nothing here forbids the constructor — the platform’s own classes often offer both doors, and the club’s convention is to call the factory at every roster call site. The five wins are about what the factory door PERMITS, not about what every factory exploits.',
  },
  {
    kind: 'algorithm',
    title: 'The roster through the factory door — the 4,386-metre census again',
    lines: [
      { code: 'List<Trail> roster = List.of(', note: 'List.of — the platform’s own factory, doing the same work' },
      { code: '    Trail.of("Kalsubai", 1646),', note: 'of — an aggregation: the two facts become the trail' },
      { code: '    Trail.of("Harishchandragad", 1422),', note: 'the same word, the same promise, every call' },
      { code: '    Trail.of("Rajgad", 1318));', note: 'three named creations, zero counted positions' },
    ],
    note: 'The roster now reads as a sentence. List.of is itself a static factory — the collections world moved this way years ago — so the snippet stacks two factory doors and introduces not one new keyword.',
  },
  {
    kind: 'figure',
    caption: 'The creation doors. One class Trail offers the constructor door and the static-factory door side by side: the constructor is safe but silent — its name is fixed to the class name, every call must allocate, the return type is exactly Trail — while the factory carries the five wins (a name, no new-object obligation, any return type, instance control, the provider door) and produces the very same Trail objects.',
    svg: jav81DoorsSvg(),
  },
  {
    kind: 'para',
    text: 'Price the wins one at a time, against the constructor door. The first is a NAME. A constructor’s name is the class name — every door of the 3.1 census read new Member(...) — so the call site cannot say which door it took or what the creation means. A factory has a whole dictionary: of names an aggregation, from a conversion, valueOf the verbose alternative, getInstance the instance a parameter set describes. Trail.of("Kalsubai", 1646) tells the reader that the two facts aggregate into the trail. The second win is the no-new-object obligation. A constructor must allocate; a factory may hand back something it already had. The platform’s Boolean.valueOf(true) never creates — it returns one of the two constants on every call — which is caching made law, and which quietly opens the door to the fourth win before we reach it.',
  },
  {
    kind: 'para',
    text: 'The third win is any return TYPE. A constructor must return exactly its own class; a factory may declare an interface and keep the implementing class private — the caller gets the behaviour without the implementation, and the library may swap implementations without telling anyone. The fourth is instance CONTROL: because the factory decides what to return, it can guarantee that one instance, or a dozen, or none exist — the singleton is the case the examinations love, and a factory-backed singleton can even change its mind later without breaking its callers. The fifth is the provider door: the factory may return a class that did not exist — that had not been written — when the factory itself was written, provided implementers register themselves at start-up; whole frameworks stand on that one freedom, and the database-connectivity world is the classic. Five wins, priced; the constructor keeps one honest virtue, and it matters — it is the door every reader knows how to look for.',
  },
  {
    kind: 'table',
    caption: 'The five wins priced against the constructor census — what each factory freedom buys the club.',
    head: ['The win', 'The constructor door', 'The factory door'],
    rows: [
      ['1 — a NAME', 'one name only: the class name, identical for every door', 'from · of · valueOf · getInstance — the call site states its intent'],
      ['2 — no new-object obligation', 'every call must allocate', 'may return a cached instance — Boolean.valueOf(true) never creates'],
      ['3 — any return TYPE', 'exactly the class itself', 'an interface is allowed — the implementation stays hidden'],
      ['4 — instance CONTROL', 'no say in which instances exist', 'one rate card, one ledger — the singleton guaranteed'],
      ['5 — the provider door', 'the returned object is this class, today', 'the returned class may register itself later — frameworks stand here'],
    ],
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The platform’s own factories',
    text: 'None of this is club invention. Integer.valueOf and Boolean.valueOf are the platform’s caching factories; BigInteger.valueOf converts a long into a big number; EnumSet.of aggregates enum constants into a set whose implementing class the caller never learns; List.of and Map.of build the immutable collections. The professional reads these names as promises — of aggregates, from converts, valueOf boxes, getInstance hands over the described instance — and writes the same promises into the club’s classes. A strangely named factory is a door hidden behind the bookcase; the conventional names are how the club keeps every door findable.',
  },
  {
    kind: 'para',
    text: 'Take the census to the trails, where chapter 3 first cashed it. The club’s three-trail roster — Kalsubai at 1,646 metres, Harishchandragad at 1,422, Rajgad at 1,318 — builds through the factory door in three named calls, and the altitude census rides unchanged: 1,646 + 1,422 + 1,318 = 4,386 metres, the same pin lesson 3.1 totalled through constructors. The factory changed the READING of the roster, not its arithmetic — the objects come out identical, the call sites come out honest. That is the pattern of every win in this chapter: the doors never change what the program computes; they change what the program can be caught not saying.',
  },
  {
    kind: 'equation',
    latex: '1646 + 1422 + 1318 = 4386',
    note: 'The altitude census through the factory door: Trail.of builds the same three trails — Kalsubai 1,646, Harishchandragad 1,422, Rajgad 1,318 — and the metres still total 4,386, the 3.1 pin riding the new door unchanged.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Price the constructor against the factory for three club creations',
    steps: [
      'Take the first creation, the trail roster. Through the constructor door the entry reads new Trail("Kalsubai", 1646) — legal, safe, and anonymous; through the factory door it reads Trail.of("Kalsubai", 1646), and the word of says the two facts aggregate into one trail. The roster’s three entries — Kalsubai 1,646, Harishchandragad 1,422, Rajgad 1,318 — now read as three sentences instead of three counted positions.',
      'So, price the first win: the name. A constructor can only ever be called Trail; the factory carries a verb, and the verb survives into every maintenance review. When the club adds a fourth trail next season, the new line reads like its sisters — through the constructor door it reads like every other Trail call the club ever wrote, whatever it meant.',
      'Now, the second creation, the roster’s guide-paid flag. new Boolean(true) must mint a fresh object on every call; Boolean.valueOf(true) hands back the same constant, call after call, season after season. The no-new-object obligation is the second win, and the flag never costs an allocation again.',
      'Check the third creation, the club’s one rate card. A RateCard.getInstance() factory can guarantee that the whole club shares one object — instance control, the fourth win — where a public constructor lets any caller mint a second card and the club’s fees quietly fork.',
      'Hence three creations, three wins priced at real call sites — a name, no new-object obligation, instance control — and the two structural wins (any return type, the provider door) waiting in the type of the result. The constructor door would have built all three objects correctly; the factory door builds them readably.',
    ],
    answer: 'The factory door wins on reading, not arithmetic: the roster’s 4,386 metres, the flag’s zero allocations, the rate card’s one shared object — three creations, the same objects, better doors.',
  },
  {
    kind: 'para',
    text: 'The honest census prices the losses too. A class that offers only factory doors — no public or protected constructor — cannot be subclassed, because a subclass constructor has no door to call through; that is sometimes a cost, and sometimes exactly the point, since composition and immutability (lesson 8.2’s whole business) both prefer a sealed class. The second loss is findability: constructors have their own section in the documentation, while a factory is just a method among methods, invisible to a reader who was never told its name. The conventions are the cure — from, of, valueOf, getInstance are the names a scanning reader recognises — but the deeper limit is structural, and it is the next section’s whole subject: factories, like constructors, take positional parameter lists, and a parameter list that grows stops being readable no matter which door it enters.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The door that hides',
    text: 'A factory named makeTrail or buildOne is a public method that behaves like a door and is documented like a method — the reader scanning for "how do I create one of these" walks straight past it. The professional’s rule: when the door is a factory, use the conventional name and say so in the class’s first line of documentation. The club’s Trail opens with the sentence "create trails through Trail.of" — six words that make the hidden door visible. And when the parameters grow past a handful, no name saves the positional list: that is the telescoping problem, and it is priced next.',
  },
]

// ---------------------------------------------------------------------------
// seat 81 part part-jav81-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE TELESCOPING LADDER: the Trip constructor       */
/* growing 2 → 4 → 6 parameters, the 4-arg call with the two           */
/* ambiguous ints circled and priced.                                 */
/* ------------------------------------------------------------------ */

function jav81TelescopeSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 540" role="img" aria-label="The telescoping ladder. The Trip constructor grows by seasons: the founding season, 2 parameters — trail and seats; the fee season, 4 parameters — trail, fee, seats, guide; the 2026 season, 6 parameters — adding the guide rate and transport. Beside it the 4-argument call — Trip with Kalsubai, 500, 12, Asha — 33 characters, with 500 and 12 circled: the fee, or the seats? Swapped, the call still compiles — a 12-rupee fee and 500 seats — and the total even reads 12 × 500 = 6,000, the same; the compiler checks types, not meanings. The strip: the ambiguity the compiler cannot catch — two ints, either order, both legal; a wrong number, not an error.">`)
  parts.push(`<defs><marker id="jav81tArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the telescoping ladder — the Trip constructor that grew</text>`)
  // rung 1 — 2 parameters
  parts.push(`<rect x="24" y="48" width="396" height="76" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="222" y="72" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#334155">the founding season — 2 parameters</text>`)
  parts.push(`<text x="222" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">Trip(String trail, int seats)</text>`)
  parts.push(`<line x1="222" y1="124" x2="222" y2="150" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav81tArrow)"/>`)
  parts.push(`<text x="238" y="142" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">fees and guides arrive</text>`)
  // rung 2 — 4 parameters
  parts.push(`<rect x="24" y="154" width="396" height="92" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="222" y="178" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">the fee season — 4 parameters</text>`)
  parts.push(`<text x="222" y="200" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">Trip(String trail, int fee, int seats,</text>`)
  parts.push(`<text x="222" y="218" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">String guide)</text>`)
  parts.push(`<line x1="222" y1="246" x2="222" y2="272" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav81tArrow)"/>`)
  parts.push(`<text x="238" y="264" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the guide rate and transport arrive</text>`)
  // rung 3 — 6 parameters
  parts.push(`<rect x="24" y="276" width="396" height="108" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="222" y="300" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">the 2026 season — 6 parameters</text>`)
  parts.push(`<text x="222" y="322" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">Trip(String trail, int fee, int seats,</text>`)
  parts.push(`<text x="222" y="340" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">int guideFee, String guide,</text>`)
  parts.push(`<text x="222" y="358" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">String transport)</text>`)
  parts.push(`<text x="222" y="410" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">2 → 4 → 6 — each rung honest, the ladder unreadable</text>`)
  // the ambiguous call panel
  parts.push(`<rect x="436" y="48" width="340" height="340" rx="10" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="606" y="74" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#dc2626">the 4-argument call — 33 characters</text>`)
  parts.push(`<text x="606" y="106" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">Trip("Kalsubai", <tspan fill="#d97706" font-weight="600">500</tspan>, <tspan fill="#dc2626" font-weight="600">12</tspan>, "Asha")</text>`)
  parts.push(`<circle cx="546" cy="152" r="27" fill="#e2e8f0" stroke="#d97706" stroke-width="2.0"/>`)
  parts.push(`<text x="546" y="157" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#d97706">500</text>`)
  parts.push(`<text x="606" y="157" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#334155">?</text>`)
  parts.push(`<circle cx="666" cy="152" r="27" fill="#e2e8f0" stroke="#dc2626" stroke-width="2.0"/>`)
  parts.push(`<text x="666" y="157" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#dc2626">12</text>`)
  parts.push(`<text x="606" y="206" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#d97706">500 — the fee? or the seats?</text>`)
  parts.push(`<text x="606" y="228" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">12 — the seats? or the fee?</text>`)
  parts.push(`<line x1="456" y1="250" x2="756" y2="250" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="606" y="276" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#334155">swapped, it still compiles:</text>`)
  parts.push(`<text x="606" y="300" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">Trip("Kalsubai", <tspan fill="#dc2626" font-weight="600">12</tspan>, <tspan fill="#d97706" font-weight="600">500</tspan>, "Asha")</text>`)
  parts.push(`<text x="606" y="324" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">a 12-rupee fee and 500 seats</text>`)
  parts.push(`<text x="606" y="348" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the total even reads 12 × 500 = 6,000 — the same</text>`)
  parts.push(`<text x="606" y="372" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the compiler checks types, not meanings</text>`)
  // the law strip
  parts.push(`<rect x="24" y="452" width="752" height="68" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="478" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the ambiguity the compiler cannot catch — two ints, either order, both legal</text>`)
  parts.push(`<text x="400" y="500" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">a wrong number, not an error — the 7.1 lesson echoed at the construction door</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks81b: Block[] = [
  {
    kind: 'heading',
    text: 'The telescoping problem: the constructor that grew',
  },
  {
    kind: 'para',
    text: 'The club’s Trip class was born small, the way classes are. In the founding season it needed two facts — which trail, how many seats — and a two-parameter constructor was exactly the right door: every call read honestly, because two positions are two positions and nobody miscounts two. Trip("Kalsubai", 12) is ambiguous to no one. Then the club grew, and the class grew with it. Fees arrived, so the trail fee became a parameter; guides were booked by name, so the guide became a parameter; the guide’s own rate and the meeting-point transport followed later. Nobody made a bad decision at any single step — every addition was honest — and the class arrived at the 2026 season with a constructor ladder nobody could read.',
  },
  {
    kind: 'para',
    text: 'The ladder has a name, and the name is a warning: the telescoping constructor pattern. Each rung adds one more optional parameter and delegates upward — the 2-arg door inserts a default and calls the 4-arg, the 4-arg inserts its own defaults and calls the 6-arg — until one constructor, at the top, assigns every field. The mechanism works. It compiles, it runs, and the defaults live in exactly one place per rung — precisely the chaining discipline lesson 3.1 taught. What breaks is not the class but the call site, and the call site is where programs are read, reviewed and audited.',
  },
  {
    kind: 'algorithm',
    title: 'The Trip ladder — 2 → 4 → 6, each rung honest, the whole unreadable',
    lines: [
      { code: 'public Trip(String trail, int seats) {', note: 'rung one — the founding season' },
      { code: '  this(trail, DEFAULT_FEE, seats, "none");', note: 'delegates upward, inserting the era’s default fee' },
      { code: '}', note: 'the chain discipline of 3.1, intact' },
      { code: 'public Trip(String trail, int fee, int seats, String guide) {', note: 'rung two — fees and guides arrive' },
      { code: '  this(trail, fee, seats, DEFAULT_GUIDE_FEE, guide, "bus");', note: 'delegates again — four facts now' },
      { code: '}', note: 'still readable, barely' },
      { code: 'public Trip(String trail, int fee, int seats, int guideFee,', note: 'rung three — the 2026 season: six facts' },
      { code: '               String guide, String transport) {', note: 'two lines just to declare it' },
      { code: '  this.trail = trail;  this.fee = fee;  this.seats = seats;', note: 'the one room where every field is set' },
      { code: '  this.guideFee = guideFee;  this.guide = guide;', note: 'the assignments keep going' },
      { code: '  this.transport = transport;', note: 'six fields, six positions, zero names' },
      { code: '}', note: 'the top rung — the class works; the call site is next' },
    ],
    note: 'DEFAULT_FEE and DEFAULT_GUIDE_FEE are the club’s era constants — the exact numbers do not matter to the pattern; what matters is that each rung must insert SOMETHING for every fact it does not take, and the ladder grows by one rung per season. The mechanics are impeccable. The failure is at the call site, and it is next.',
  },
  {
    kind: 'para',
    text: 'Now stand at the call site. The committee books the December Kalsubai walk — the trail fee 500 a seat, 12 seats, the guide Asha — and the program writes the 4-argument call Trip("Kalsubai", 500, 12, "Asha"). Thirty-three characters; two of them ints; none of them names. The compiler reads it perfectly: a String, an int, an int, a String — the types line up, the call compiles, the object is born. The reader gets nothing. Which number is the fee and which the seats? The source cannot say; the documentation must; and the maintenance programmer at two in the morning will not. This is the ambiguity the compiler cannot catch, because the compiler checks types, not meanings — and both orders of the two ints are perfectly typed.',
  },
  {
    kind: 'para',
    text: 'Price the failure mode, because it is worse than unreadable — it is silent. The swapped call Trip("Kalsubai", 12, 500, "Asha") compiles just as cleanly: a String, an int, an int, a String. It books a 12-rupee fee and 500 seats. The manifest is absurd — five hundred trekkers on one Kalsubai dawn — but the money looks right, because multiplication commutes: 12 × 500 = 6,000 = 500 × 12. The itinerary total is 6,000 + 2,400 = 8,400 either way, so even the club’s honest ledger check cannot flag the swap. That is lesson 7.1’s silent wrong number, echoed at the construction door: the program is wrong, the arithmetic agrees with itself, and nothing anywhere raises an exception.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'A wrong number, not an error — the 7.1 echo',
    text: 'Chapter 7’s first lesson priced the arithmetic door’s cruellest property: the wrong number that computes. The telescoping constructor plants the same property at the moment of birth. Swap two same-typed parameters and every tool the platform offers — the compiler, the tests, the totals — stays green, because the types check and the arithmetic commutes. The defence is not vigilance, because vigilance is what failed. The defence is structural: make the wrong call hard to write. First, though, the census owes the classic escape an honest reading, because the obvious fix is a trap of its own.',
  },
  {
    kind: 'figure',
    caption: 'The telescoping ladder. The Trip constructor grows 2 → 4 → 6 parameters as the seasons add facts, each rung honest in itself; beside it, the 4-argument call Trip("Kalsubai", 500, 12, "Asha") — 33 characters — with the two ints circled: which is the fee, which the seats? The swapped call compiles too, and its total even reads the same, because 12 × 500 = 500 × 12.',
    svg: jav81TelescopeSvg(),
  },
  {
    kind: 'para',
    text: 'The obvious escape is to stop putting facts in the parameter list: build the object empty, then set each fact by name. That is the JavaBeans pattern — a no-arg constructor plus a setter per field — and it solves exactly what telescoping could not: the call site becomes setSeats(12) followed by setGuide("Asha"), and every number is named. But the purchase is a trade, and the trade is a bad one. Construction is now spread across many calls, so a half-built Trip is representable — a trail with no seat count, an itinerary with a guide but no fee — and the class can no longer check its invariants once, at the door. Worse, the setters make the class mutable by construction, and lesson 7.3’s whole verdict — the one lesson 8.2 turns into a playbook — is that state which can change after birth must be guarded forever. Telescoping had safety and no names; JavaBeans has names and no safety.',
  },
  {
    kind: 'table',
    caption: 'Three ways to build an object with many facts — the trade each door makes.',
    head: ['The pattern', 'Names at the call site', 'Half-built states', 'The result'],
    rows: [
      ['the telescoping ladder', 'no — positions only', 'impossible — one door, one birth', 'can be immutable — but ambiguous to read'],
      ['the JavaBeans setters', 'yes — every setter names its fact', 'representable — the real danger', 'mutable by construction'],
      ['the builder (next)', 'yes — every parameter named', 'impossible — build() is the one birth', 'immutable at the end'],
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'OCA/OCP: recognising the ladder',
    text: 'The examinations ask this as recognition: a class showing constructors of two, four, then six parameters, each delegating to the next — name the pattern (the telescoping constructor), name its danger (positional ambiguity between same-typed parameters), name the recommended cure (a builder, once the parameter count reaches a handful — four or so — especially with optional or identically typed parameters). The swapped-arguments trap is the pinned exam shape: two int parameters, either order legal, the program misbehaving at run time with no exception raised. Learn the table above and the question answers itself.',
  },
  {
    kind: 'heading',
    text: 'The builder walk: every parameter named',
  },
  {
    kind: 'para',
    text: 'The third alternative keeps what each door bought and drops what each cost. A builder is a staging object: the client first creates it, handing it the required facts at its own door; then names every optional parameter at its call site; then calls build() and receives the finished object. The naming comes from the JavaBeans world — each parameter gets its own method. The safety comes from the telescoping world — nothing real exists until build(), so no half-built Trip is ever representable. And the finished object can be immutable, because it is born once, complete, with every field final — the 7.3 recipe arriving as a consequence of the idiom rather than a discipline remembered separately. The club’s itinerary class is the pinned walk.',
  },
  {
    kind: 'algorithm',
    title: 'The TripItinerary builder — the staging object and the one birth',
    lines: [
      { code: 'public final class TripItinerary {', note: 'the finished class — immutable at the end' },
      { code: '  private final String trail;', note: 'final — set once, at birth' },
      { code: '  private final int seats;', note: 'final — no setter will ever exist' },
      { code: '  private final String guide;', note: 'final — the guide booked by name' },
      { code: '  private TripItinerary(Builder b) {', note: 'private — the only way in is through the builder' },
      { code: '    this.trail = b.trail;', note: 'the one room where fields are assigned' },
      { code: '    this.seats = b.seats;', note: 'born once, born complete' },
      { code: '    this.guide = b.guide;', note: 'no invariants to re-check later' },
      { code: '  }', note: '' },
      { code: '  public static final class Builder {', note: 'the staging object — a static member class' },
      { code: '    private final String trail;', note: 'the required fact — at the builder’s door' },
      { code: '    private int seats = 1;', note: 'the honest default: one trekker' },
      { code: '    private String guide = "none";', note: 'the honest default: no guide booked' },
      { code: '    public Builder(String trail) {', note: 'the required parameter cannot be skipped' },
      { code: '      this.trail = trail;', note: '' },
      { code: '    }', note: '' },
      { code: '    public Builder seats(int seats) {', note: 'a named parameter — the 12 is the seats, said' },
      { code: '      this.seats = seats;', note: '' },
      { code: '      return this;', note: 'return the builder itself — chaining' },
      { code: '    }', note: '' },
      { code: '    public Builder guide(String guide) {', note: 'another named parameter' },
      { code: '      this.guide = guide;', note: '' },
      { code: '      return this;', note: 'chaining again' },
      { code: '    }', note: '' },
      { code: '    public TripItinerary build() {', note: 'the one birth' },
      { code: '      return new TripItinerary(this);', note: 'the immutable object, complete' },
      { code: '    }', note: '' },
      { code: '  }', note: '' },
      { code: '}', note: 'the shape to memorise: outer constructor private, methods return the builder, build() is the one birth' },
    ],
    note: 'Validity checks belong where the facts arrive: each builder method may refuse its own bad value, and build() may refuse combinations that are individually legal but jointly absurd. That is the phrase the examinations quote — the invalid states unrepresentable — and it is why the builder can be safer than either escape above.',
  },
  {
    kind: 'algorithm',
    title: 'The pinned walk — the December Kalsubai itinerary',
    lines: [
      { code: 'TripItinerary december = new TripItinerary.Builder("Kalsubai")', note: 'the required fact at the staging door' },
      { code: '    .seats(12)', note: 'the 12 is named: seats' },
      { code: '    .guide("Asha")', note: 'the guide is named: Asha' },
      { code: '    .build();', note: 'the immutable itinerary, born once' },
    ],
    note: 'Read the chain aloud: a new TripItinerary builder for Kalsubai, with seats 12, with guide Asha, build. Every parameter named at its call site, the object immutable at the end — a half-built itinerary is a builder, a different and harmless thing, and a finished itinerary can never go back.',
  },
  {
    kind: 'para',
    text: 'The walk earns its name as a reading exercise. The required fact — the trail — stands at the builder’s own door, where it cannot be forgotten: a builder cannot exist without it. Every optional fact arrives named: .seats(12) cannot be misread as a fee, and .guide("Asha") cannot be misread as a trekker list. The build() call is the single moment of birth, and after it the object is immutable — every field final, no setters anywhere, exactly the 7.3 recipe arriving for free. Compare the walk with the 33-character positional call: the same facts, the same object, and the difference between a program that must be deciphered and a program that reads.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk the builder chain and predict the itinerary total',
    steps: [
      'Take the walk door by door. new TripItinerary.Builder("Kalsubai") — the required fact, the trail, at the staging door. Then .seats(12) — the number 12 named as the seats at its own call site. Then .guide("Asha") — the guide named. Then .build() — the one birth: an immutable itinerary with trail Kalsubai, seats 12, guide Asha.',
      'So, the object is born complete: no moment exists at which the itinerary has a trail but no seat count, and none in which Asha is booked against a trail the program never chose. The defaults were honest — one trekker, no guide — and the walk overrode both by name.',
      'Now, the arithmetic, from the club’s rate card. Kalsubai’s trail fee is 500 rupees a seat and the walk carries 12 seats, so the trail side is $500 \\times 12 = 6{,}000$ rupees. Asha guides at the G-tier rate, 2,400 — and $6{,}000 + 2{,}400 = 8{,}400$.',
      'Check the reading against the telescoping call: Trip("Kalsubai", 500, 12, "Asha") computes the same 8,400 — the doors never change the arithmetic — but the builder walk says which number is the fee and which the seats, where the 33 characters said nothing at all.',
      'Hence the honest itinerary total is 8,400 rupees — the trail fee 500 × 12 seats = 6,000, plus the guide fee 2,400 — and every fact in the sum is named at its call site.',
    ],
    answer: 'The walk builds an immutable Kalsubai itinerary — 12 seats, Asha guiding — and the honest total is 500 × 12 + 2,400 = 8,400 rupees.',
  },
  {
    kind: 'equation',
    latex: '500 \\times 12 + 2400 = 8400',
    note: 'The itinerary arithmetic, pinned: the trail fee 500 a seat times 12 seats makes 6,000, and the guide fee 2,400 makes the honest total 8,400. Lesson 8.2 carries this total forward as an immutable — one state, forever, every reader seeing the same 8,400.',
  },
  {
    kind: 'table',
    caption: 'The itinerary the walk produced — every field final, every value named at its call site.',
    head: ['Field', 'Value', 'Named where?'],
    rows: [
      ['trail', 'Kalsubai', 'the Builder’s door — the required fact'],
      ['seats', '12', 'the .seats(12) call site'],
      ['guide', 'Asha', 'the .guide("Asha") call site'],
      ['total (computed)', '8,400 rupees', 'the rate card — 500 × 12 + 2,400'],
    ],
  },
  {
    kind: 'para',
    text: 'The immutability is not decoration; it is the reason the builder exists. An object born complete with final fields has one state forever, can be shared freely, needs no defensive copying on read, and cannot be corrupted by a caller’s careless setter — the full benefits census is lesson 8.2’s opening business, where this same itinerary meets the exposure bug and the with-pattern: a 14-seat variant is not a mutated December walk but a fresh itinerary, 500 × 14 + 2,400 = 9,400 rupees, the old object untouched. And the builder composes with everything this lesson prices: the club could hand the builder a ledger through its own constructor parameter — the dependency-injection verdict below — and the finished itinerary will sit safely in a List of TripItinerary that no list can change.',
  },
  {
    kind: 'para',
    text: 'The census closes the pattern with its honest costs. A builder is verbose — a whole staging class for what telescoping did in three overloaded rungs — and it allocates one extra object per construction, the builder itself, before the real one exists. The professional’s rule of thumb comes from the same ground the pattern does: the builder earns its keep when the parameter count reaches a handful — around four, especially when parameters are optional or identically typed — or when the class is on a trajectory that ends there. Starting with a builder early is cheaper than migrating to one late: the obsolete telescoping rungs, left behind after a migration, stick out exactly like the defaults they once inserted.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Invalid states unrepresentable',
    text: 'The phrase is the builder’s one-line philosophy. A half-built itinerary cannot exist, because the half-built thing is a Builder — a staging object with no totals, no ledger and no meaning yet — and the finished TripItinerary cannot be half-built, because build() is its only door and every field is final behind it. Checks belong where the facts arrive: each builder method may refuse its own bad value, and build() may refuse combinations that are individually legal but jointly absurd. The class does not document "do not build this"; the class makes this unbuildable. That is the difference between a convention and a door.',
  },
]

// ---------------------------------------------------------------------------
// seat 81 part part-jav81-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE BUILDER WALK: the named call sites chaining    */
/* to the immutable itinerary, with the 8,400 ledger strip.           */
/* ------------------------------------------------------------------ */

function jav81BuilderSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 480" role="img" aria-label="The builder walk. The chain: new TripItinerary.Builder with Kalsubai — the required fact at the door; .seats(12) — the number 12 named at its call site; .guide(Asha) — the guide named; .build() — the one birth, the immutable object. The itinerary born: trail Kalsubai, seats 12, guide Asha, every field final, no setters ever. The ledger strip: the trail fee 500 times 12 seats = 6,000, plus the guide fee 2,400 = 8,400, the honest itinerary total. The strip below: every parameter named at its call site — the reader never counts positions.">`)
  parts.push(`<defs><marker id="jav81wArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the builder walk — every parameter named, the result immutable</text>`)
  // the chain nodes
  parts.push(`<rect x="24" y="48" width="170" height="88" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="109" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">the required fact</text>`)
  parts.push(`<text x="109" y="92" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">new TripItinerary</text>`)
  parts.push(`<text x="109" y="110" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">.Builder("Kalsubai")</text>`)
  parts.push(`<line x1="194" y1="92" x2="214" y2="92" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav81wArrow)"/>`)
  parts.push(`<rect x="218" y="48" width="170" height="88" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="303" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">the number named</text>`)
  parts.push(`<text x="303" y="92" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">.seats(12)</text>`)
  parts.push(`<text x="303" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">12 IS the seats — said</text>`)
  parts.push(`<line x1="388" y1="92" x2="408" y2="92" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav81wArrow)"/>`)
  parts.push(`<rect x="412" y="48" width="170" height="88" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="497" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">the guide named</text>`)
  parts.push(`<text x="497" y="92" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">.guide("Asha")</text>`)
  parts.push(`<text x="497" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">Asha IS the guide — said</text>`)
  parts.push(`<line x1="582" y1="92" x2="602" y2="92" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav81wArrow)"/>`)
  parts.push(`<rect x="606" y="48" width="170" height="88" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="691" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">the one birth</text>`)
  parts.push(`<text x="691" y="92" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">.build()</text>`)
  parts.push(`<text x="691" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">immutable at the end</text>`)
  // down to the itinerary plate
  parts.push(`<line x1="400" y1="136" x2="400" y2="162" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav81wArrow)"/>`)
  parts.push(`<rect x="150" y="166" width="500" height="92" rx="10" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="190" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the TripItinerary — born once, born complete</text>`)
  parts.push(`<text x="400" y="214" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">trail Kalsubai · seats 12 · guide Asha</text>`)
  parts.push(`<text x="400" y="236" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">every field final — no setters, ever</text>`)
  // the ledger strip
  parts.push(`<text x="400" y="288" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the honest itinerary total — the ledger strip</text>`)
  parts.push(`<rect x="24" y="302" width="537" height="44" fill="#2563eb"/>`)
  parts.push(`<rect x="561" y="302" width="215" height="44" fill="#7c3aed"/>`)
  parts.push(`<text x="292" y="330" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">trail fee 500 × 12 = 6,000</text>`)
  parts.push(`<text x="668" y="330" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">guide 2,400</text>`)
  parts.push(`<text x="400" y="376" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the honest total: 6,000 + 2,400 = 8,400 rupees</text>`)
  // the law strip
  parts.push(`<rect x="24" y="396" width="752" height="60" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="420" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">every parameter named at its call site — the reader never counts positions</text>`)
  parts.push(`<text x="400" y="442" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">the invalid states unrepresentable — honest defaults, one build() door</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE INTEGER CACHE PLATE: the −128 … 127 cache,   */
/* 100 inside (one shared box, true), 200 outside (fresh, false).    */
/* ------------------------------------------------------------------ */

function jav81CachePlateSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 380" role="img" aria-label="The Integer cache plate. A number line with the valueOf cache zone from −128 to 127: inside, one shared box per value — the dot at 100; outside, every call mints a fresh box — the dot at 200. Two comparisons: Integer a = 100 and b = 100 — a == b prints true, both name the one cached box; Integer c = 200 and d = 200 — c == d prints false, two fresh boxes. The strip: == compares references, the cache makes 100 true and 200 false; the honest doors are == for primitives and equals for boxes.">`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the Integer cache — one box per value, −128 to 127</text>`)
  parts.push(`<text x="360" y="118" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">the valueOf cache</text>`)
  parts.push(`<rect x="140" y="126" width="440" height="48" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<line x1="60" y1="150" x2="740" y2="150" stroke="#334155" stroke-width="1.5"/>`)
  parts.push(`<line x1="140" y1="142" x2="140" y2="158" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="140" y="176" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">−128</text>`)
  parts.push(`<line x1="360" y1="142" x2="360" y2="158" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="360" y="176" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">0</text>`)
  parts.push(`<line x1="580" y1="142" x2="580" y2="158" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="580" y="176" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">127</text>`)
  parts.push(`<circle cx="533" cy="150" r="8" fill="#059669"/>`)
  parts.push(`<text x="533" y="118" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">100</text>`)
  parts.push(`<circle cx="680" cy="150" r="8" fill="#dc2626"/>`)
  parts.push(`<text x="680" y="118" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">200</text>`)
  parts.push(`<text x="360" y="200" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">inside — one shared box per value</text>`)
  parts.push(`<text x="650" y="200" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">outside — a fresh box every call</text>`)
  parts.push(`<rect x="60" y="216" width="340" height="64" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="230" y="240" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">Integer a = 100, b = 100</text>`)
  parts.push(`<text x="230" y="262" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">a == b prints true — the one cached box</text>`)
  parts.push(`<rect x="400" y="216" width="340" height="64" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="570" y="240" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">Integer c = 200, d = 200</text>`)
  parts.push(`<text x="570" y="262" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">c == d prints false — two fresh boxes</text>`)
  parts.push(`<rect x="24" y="300" width="752" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="324" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">== compares references — the cache makes 100 true and 200 false</text>`)
  parts.push(`<text x="400" y="344" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">the honest doors: == for primitives, equals for boxes</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE DI BENCH: the tool handed the ledger vs      */
/* building its own.                                                  */
/* ------------------------------------------------------------------ */

function jav81DiBenchSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 420" role="img" aria-label="The DI bench. Left, the hardwired tool: the class reaches out — a private field initialised with new Ledger() — the dependency is welded in; a test must touch the real ledger, and a second ledger means editing the class. Right, the injected tool: the ledger — any ledger — arrives by arrow through the constructor door, TripLedgerTool with a Ledger parameter; the tool owns its work, not its dependencies; a test hands in a fake at the door, and the 2026 ledger and the test ledger both fit. The strip: pass the resource in — the constructor parameter is the door.">`)
  parts.push(`<defs><marker id="jav81bArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the DI bench — the tool handed the ledger, not building its own</text>`)
  parts.push(`<rect x="24" y="48" width="368" height="280" rx="10" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="208" y="74" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#dc2626">the hardwired tool</text>`)
  parts.push(`<text x="208" y="100" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the tool reaches out and builds its own</text>`)
  parts.push(`<text x="208" y="128" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">private Ledger ledger</text>`)
  parts.push(`<text x="208" y="146" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">= new Ledger();</text>`)
  parts.push(`<line x1="44" y1="168" x2="372" y2="168" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="208" y="196" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">the dependency is welded in</text>`)
  parts.push(`<text x="208" y="222" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">a test must touch the real ledger</text>`)
  parts.push(`<text x="208" y="248" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">a second ledger means editing the class</text>`)
  parts.push(`<text x="208" y="274" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">one ledger, chosen at write time</text>`)
  parts.push(`<rect x="408" y="48" width="368" height="280" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="592" y="74" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">the injected tool</text>`)
  parts.push(`<rect x="470" y="88" width="244" height="32" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/>`)
  parts.push(`<text x="592" y="108" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#2563eb">the ledger — any ledger</text>`)
  parts.push(`<line x1="592" y1="120" x2="592" y2="146" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav81bArrow)"/>`)
  parts.push(`<text x="592" y="172" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">TripLedgerTool(Ledger ledger)</text>`)
  parts.push(`<text x="592" y="190" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">this.ledger = ledger;</text>`)
  parts.push(`<text x="592" y="224" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">the tool owns its work, not its dependencies</text>`)
  parts.push(`<text x="592" y="248" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">a test hands in a fake at the door</text>`)
  parts.push(`<text x="592" y="272" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the 2026 ledger and the test ledger both fit</text>`)
  parts.push(`<rect x="24" y="348" width="752" height="52" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="370" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">pass the resource in — the constructor parameter is the door</text>`)
  parts.push(`<text x="400" y="390" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">the weld answers "which ledger?"; the door asks</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE TRIP QUEUE LEAK: popped cells still naming   */
/* their trips before the fix, nulled after it.                       */
/* ------------------------------------------------------------------ */

function jav81QueueLeakSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 410" role="img" aria-label="The trip queue, before and after the fix. Before: six cells — the three live ones name Kalsubai, Rajgad, Kalsubai, with size = 3; the three cells beyond size still name popped trips — Rajgad, Kalsubai, Harish — drawn dashed in red, because the array references them and the collector retains them. After: the three cells beyond size hold null, and the collector reclaims the popped trips. The idiom: Trip result = elements minus minus size, then elements size = null. The strip: a reference kept past its use is a leak the GC cannot see.">`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the trip queue — a leak the collector cannot see</text>`)
  parts.push(`<text x="60" y="52" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">before the fix — pop() hands the trip back and keeps the reference</text>`)
  const live = ['Kalsubai', 'Rajgad', 'Kalsubai']
  const stale = ['Rajgad', 'Kalsubai', 'Harish…']
  for (let i = 0; i < 6; i++) {
    const x = 60 + i * 112
    if (i < 3) {
      parts.push(`<rect x="${x}" y="64" width="100" height="56" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
      parts.push(`<text x="${x + 50}" y="96" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${live[i]}</text>`)
    } else {
      parts.push(`<rect x="${x}" y="64" width="100" height="56" rx="6" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"/>`)
      parts.push(`<text x="${x + 50}" y="96" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">${stale[i - 3]}</text>`)
    }
  }
  parts.push(`<text x="216" y="140" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#2563eb">size = 3 — the live portion</text>`)
  parts.push(`<text x="588" y="140" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">beyond size — popped, still named</text>`)
  parts.push(`<text x="60" y="184" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">after the fix — pop() nulls the cell at the moment it dies</text>`)
  for (let i = 0; i < 6; i++) {
    const x = 60 + i * 112
    if (i < 3) {
      parts.push(`<rect x="${x}" y="196" width="100" height="56" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
      parts.push(`<text x="${x + 50}" y="228" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${live[i]}</text>`)
    } else {
      parts.push(`<rect x="${x}" y="196" width="100" height="56" rx="6" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
      parts.push(`<text x="${x + 50}" y="228" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-style="italic" fill="#94a3b8">null</text>`)
    }
  }
  parts.push(`<text x="400" y="272" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the collector reclaims the popped trips — the queue stays honest</text>`)
  parts.push(`<text x="400" y="304" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">Trip result = elements[--size];  elements[size] = null;</text>`)
  parts.push(`<text x="400" y="326" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the pop-from-the-stack idiom — null the cell the moment it dies</text>`)
  parts.push(`<rect x="24" y="344" width="752" height="48" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="372" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">a reference kept past its use is a leak the GC cannot see</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks81c: Block[] = [
  {
    kind: 'para',
    text: 'The walk deserves one long look as a picture before the census moves to its verdicts. The chain below is the December itinerary end to end: the required fact at the staging door, two named call sites, the one birth, and the ledger strip the club actually bills — 500 × 12 = 6,000 for the trail, 2,400 for the guide, 8,400 the honest total. Every box in the chain is a method call the reader can quote; no box requires counting.',
  },
  {
    kind: 'figure',
    caption: 'The builder walk, end to end. The chain — new TripItinerary.Builder("Kalsubai"), then .seats(12), then .guide("Asha"), then .build() — names every parameter at its call site and produces the immutable itinerary (trail Kalsubai, seats 12, guide Asha); the ledger strip prices it: the trail fee 500 × 12 = 6,000 plus the guide fee 2,400 = 8,400 rupees, the honest total.',
    svg: jav81BuilderSvg(),
  },
  {
    kind: 'heading',
    text: 'The craft close: verdicts at the door',
  },
  {
    kind: 'para',
    text: 'The creation census closes with a handful of verdicts — short, structural rulings a professional issues without pausing, because each was priced long ago on somebody else’s bugs. Five follow, and then the pinned trap. Each verdict names the wrong door, names the right one, and moves on: the utility class, the injected dependency, the unnecessary object, the obsolete reference, the finalizer — and the Integer cache, which is not a verdict at all but a fact of the platform that every examination rides.',
  },
  {
    kind: 'para',
    text: 'The first verdict: a class that is only static methods gets a private constructor. The club’s RosterMath is the case — totalFees and totalKm are pure roster arithmetic, holding no state, needing no object, and an instance of RosterMath would name nothing. The danger is that Java hands every class with no explicit constructor a free public no-arg one, so new RosterMath() compiles and produces a nonsense object. Documentation cannot refuse a constructor, and abstract cannot either — an abstract class invites subclassing, and a subclass instantiates happily. The refusal has to be structural: a private constructor at the top of the class, throwing if it is ever called.',
  },
  {
    kind: 'algorithm',
    title: 'RosterMath — the utility class with the refusing door',
    lines: [
      { code: 'public final class RosterMath {', note: 'static methods only — nothing to instantiate' },
      { code: '  private RosterMath() {', note: 'the door itself refuses' },
      { code: '    throw new AssertionError("RosterMath is a tool, not an object");', note: 'insurance — even a call inside the class fails loudly' },
      { code: '  }', note: '' },
      { code: '  public static int totalFees(List<Member> roster) { /* the ch. 2 loop */ }', note: 'the work — callable, never instantiable' },
      { code: '  public static int totalKm(List<Member> roster) { /* the ch. 2 loop */ }', note: 'the same — methods, not objects' },
      { code: '}', note: 'the side effect: no subclass can reach this constructor either' },
    ],
    note: 'The idiom is mildly counter-intuitive — a constructor written so that it can never run — and that is exactly why it earns a comment. The AssertionError is insurance, not the mechanism; privacy is the mechanism. And the side effect is a bonus rather than a bug: because every subclass constructor must reach a superclass constructor and the only one is private, the class is sealed against subclassing too — lesson 8.2’s recipe will use that same seal on purpose.',
  },
  {
    kind: 'para',
    text: 'The second verdict: when a class depends on an underlying resource, the resource comes IN through the constructor — the class never reaches out and builds its own. The club’s roster tool is the case. A TripLedgerTool that totals itineraries against the club’s ledger could weld its ledger in place as a field initialiser — new Ledger() inside the class — and the weld looks convenient until the first test: the test wants a small fake ledger, but the tool already chose, at write time, the one ledger it will ever see. The static-utility version of the weld (one hardwired static ledger) and the singleton version (one INSTANCE handed to everyone) fail identically — both answer the question "which ledger?" with "the one I decided on". The verdict: pass it in.',
  },
  {
    kind: 'algorithm',
    title: 'TripLedgerTool — the ledger handed in at the door',
    lines: [
      { code: 'public final class TripLedgerTool {', note: 'a working object — it may be instantiated' },
      { code: '  private final Ledger ledger;', note: 'the dependency, final — set exactly once' },
      { code: '  public TripLedgerTool(Ledger ledger) {', note: 'the door: the resource arrives' },
      { code: '    this.ledger = Objects.requireNonNull(ledger);', note: 'refuse the null at the door — not later' },
      { code: '  }', note: '' },
      { code: '  public int total(TripItinerary it) {', note: 'the work — the tool owns it' },
      { code: '    /* the rate-card arithmetic from Illustration 2 */', note: 'the 8,400 arithmetic, owned here' },
      { code: '  }', note: '' },
      { code: '}', note: 'flexible, reusable, testable — the three arrive together' },
    ],
    note: 'Objects.requireNonNull is the platform’s one-line door check. The injected tool takes the 2026 ledger in production and a three-line fake in a test, with the class unchanged — and the pattern composes with every creation door in this lesson: the ledger can arrive through a constructor here, through a static factory, or through a builder’s own constructor parameter.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The weld and the door',
    text: 'Say it as a picture: the hardwired tool has a ledger welded inside it, and every question about "which ledger?" must be answered by editing the class; the injected tool has a door, and the answer is whoever walks in. Dependency injection is the pattern’s formal name, and the name is bigger than the idea — the idea is one constructor parameter. The frameworks that manage thousands of such doors at scale are chapter 9’s doorstep; the idiom itself stays this small, and it is the reason a professional’s test suites run without touching a real file.',
  },
  {
    kind: 'para',
    text: 'The third verdict is a census of waste: objects created that the program never needed. Honesty first: object creation in Java is cheap, and the modern collector makes small-object churn nearly free — the verdict is not "avoid objects". But a loop multiplies anything, and three shapes of multiplication recur. The first is the duplicated literal: new String("Kalsubai") mints a fresh copy of a string that already exists, because the literal itself is the shared object. The second is the rebuild-per-call: a value computed once — the club’s rate card, or the regular expression the ground book compiles into a matcher — gets rebuilt on every call when a single static final field would hold it forever. The third is the autoboxing tax, and it deserves the algorithm.',
  },
  {
    kind: 'algorithm',
    title: 'The autoboxing tax — one capital letter, five wasted boxes',
    lines: [
      { code: 'static long totalFees(List<Member> roster) {', note: 'the fee census — the answer will be 10,400' },
      { code: '  Long total = 0L;', note: 'Long — boxed. The tax begins' },
      { code: '  for (Member m : roster) {', note: 'five members, five passes' },
      { code: '    total += m.fee();', note: 'unbox, add, rebox — a fresh Long on every pass' },
      { code: '  }', note: '' },
      { code: '  return total;', note: '10,400 — the right answer, the wrong cost' },
      { code: '}', note: 'the cure: long total = 0L — one letter, zero boxes' },
    ],
    note: 'One capital letter — Long for long — and every pass through the loop unboxes, adds, and reboxes: five fresh boxes for the five members, where the primitive version mints none. The ground book’s own version of this loop — summing every positive int with a Long accumulator — mints roughly $2^{31}$ boxes before it finishes. Prefer primitives to boxes, and watch the seams where autoboxing blurs them.',
  },
  {
    kind: 'para',
    text: 'The census names a fourth shape and hands its full pricing to lesson 8.3: string concatenation inside a loop, where each + copies the whole growing buffer into another fresh object — quadratic work, with the StringBuilder as the linear answer. And the verdict needs its counterweight read aloud, because the point is never "avoid creating objects". Objects are cheap; clarity is dear; and a defensive copy — lesson 8.2’s fix for the exposure bug — is the cheapest object the club will ever make. The asymmetry is the real teaching: creating an unnecessary object costs style and a little speed, while reusing an object that should have been copied costs correctness. When the two verdicts collide, correctness wins.',
  },
  {
    kind: 'para',
    text: 'The fourth verdict: a reference kept past its use is a memory leak the collector cannot see. The club’s TripQueue is the case — trips queue for the season’s vans inside an array, and the queue pops by decrementing its size. The popped trip’s name, though, is still sitting in its cell: the array still references it, the collector treats every cell as equally live, and the program will never read that cell again. The reference is obsolete — and an obsolete reference retains not just its own object but every object that object names. A queue that grows through a busy season and drains by December keeps every trip it ever held alive by accident.',
  },
  {
    kind: 'algorithm',
    title: 'TripQueue.pop — the pop-from-the-stack idiom',
    lines: [
      { code: 'public Trip pop() {', note: 'hand back the oldest trip' },
      { code: '  if (size == 0) {', note: 'the honest refusal' },
      { code: '    throw new IllegalStateException("the queue is empty");', note: 'loud, at the door' },
      { code: '  }', note: '' },
      { code: '  Trip result = elements[--size];', note: 'the trip leaves the live portion' },
      { code: '  elements[size] = null;', note: 'the obsolete reference — eliminated at the moment it dies' },
      { code: '  return result;', note: 'the caller gets the trip, the collector gets the cell' },
      { code: '}', note: 'the idiom, whole' },
    ],
    note: 'This is the exception, not the norm: the professional does not null every variable the moment it is used up, because that clutters a program for no gain. The rule is narrower and sharper — whenever a CLASS MANAGES ITS OWN MEMORY, the programmer nulls the cells it frees. The broader fix is scope: a variable declared in the narrowest block dies on time by itself. And the bonus is that a future bug reading a nulled cell fails fast with a NullPointerException, at the line that erred, instead of quietly reading a popped trip.',
  },
  {
    kind: 'para',
    text: 'The fifth verdict is the platform’s own lesson, learned the hard way: finalizers and cleaners — the "code that runs when I die" machinery — are dangerous and slow, and they were never the resource door. The catalogue of failure is long. There is no guarantee they run promptly, and none that they run at all before the program exits; an uncaught exception inside one vanishes without a trace, possibly leaving other objects corrupted; every object that carries one pays a severe performance penalty — the ground book’s own measurement prices the finalizer route at roughly fifty times the cost of the honest door; and there is a security hole, the finalizer attack, in which a malformed subclass runs its finalizer on an object whose constructor threw, resurrecting a half-built thing that should never have existed. The answer was already standing in lesson 5.2: try-with-resources. The class implements AutoCloseable, the caller closes it at the door, and the resource never waits on the collector’s mood.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The cleaner verdict — 5.2 was always the answer',
    text: 'The rule the examinations quote: never depend on a finalizer or cleaner for anything time-critical or state-changing — closing a file, releasing a lock, updating a ledger. The try-with-resources door from lesson 5.2 does deterministically what the finalizer promises speculatively: the resource closes at the end of the block, exception or no exception. If a safety net is genuinely wanted behind a close() that a caller might forget, the ground book prices even that honestly — the net costs performance and buys a chance, not a guarantee. The club’s rule is the short one: the door, not the net.',
  },
  {
    kind: 'para',
    text: 'And so to the pinned trap — not a verdict but a fact of the platform, standing in examinations since boxed types existed. Integer.valueOf, which the compiler quietly writes for every Integer a = 100 assignment, keeps a cache: one box per value, from −128 to 127. Inside the range, two boxes are one object; outside it, every boxing mints a fresh one. The comparison operator == compares references, not values — and the cache makes its behaviour depend on the VALUE. A program that compares boxed 100s with == works; the same program comparing boxed 200s quietly does not.',
  },
  {
    kind: 'algorithm',
    title: 'The Integer cache, pinned — 100 true, 200 false',
    lines: [
      { code: 'Integer a = 100;', note: 'the compiler writes Integer.valueOf(100) — inside the cache' },
      { code: 'Integer b = 100;', note: 'the SAME box, handed out twice' },
      { code: 'Integer c = 200;', note: '200 sits outside the cache — a fresh box' },
      { code: 'Integer d = 200;', note: 'another fresh box — two objects, one value' },
      { code: 'System.out.println(a == b);', note: 'prints true — one shared reference' },
      { code: 'System.out.println(c == d);', note: 'prints false — two references, two boxes' },
      { code: 'System.out.println(c.equals(d));', note: 'prints true — equals compares values' },
    ],
    note: 'The output every reader should be able to write cold: a == b is true, c == d is false, and both equals calls are true. The range −128 to 127 is specified behaviour — deterministic, examinable, and exactly the wrong thing to lean on: code that happens to compare 100s with == works until the first 200 arrives, which is the meanest possible way to fail.',
  },
  {
    kind: 'table',
    caption: 'The Integer cache plate — the comparisons, and why each prints what it prints.',
    head: ['Comparison', 'Prints', 'Why'],
    rows: [
      ['a == b (both 100)', 'true', 'both name the one cached box — the same reference'],
      ['c == d (both 200)', 'false', 'both 200s sit outside the cache — two fresh boxes'],
      ['a.equals(b)', 'true', 'equals compares values — 100 is 100'],
      ['c.equals(d)', 'true', 'the honest door for boxes: 200 is 200'],
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The standing trap — and the honest rule',
    text: 'The OCA/OCP shape: predict the output of == and equals on two boxed values. The honest rule is one line — == for primitives, equals for boxes — and the boundary is where the examination lives: 127 == 127 is true (the cache’s last shelf, 127 inside) and 128 == 128 is false (the first value outside). The trap’s cruelty is that the buggy code works in testing, where the small numbers live, and fails in production, where the big ones do. Any question mixing ==, boxes and a value near the boundary is this pin in costume.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The OCA lens on the whole lesson',
    text: 'Three recognitions carry this lesson’s exam weight. The telescoping recognition: a ladder of delegating constructors, the danger of same-typed adjacent parameters, the swapped call that compiles cleanly. The builder choice: given a many-parameter construction with optional or identically typed parameters, the answer is the builder — named call sites, immutable result, invalid states unrepresentable. And the Integer-cache trap: the == on boxes, the −128 to 127 range, the equals rule. All three appear as standing multiple-choice material, and none requires a line of memorised syntax — only the verdicts, which is why they are verdicts.',
  },
  {
    kind: 'para',
    text: 'The corridor continues. The object the builder handed over — trail Kalsubai, seats 12, guide Asha, total 8,400 — is immutable by construction, but immutability is a whole playbook rather than a single final: lesson 8.2 takes this very itinerary through the exposure bug (a mutable list of three trails leaking through a getter, a caller’s fourth trail silently corrupting the census), the defensive-copy fix at both doors, the equals and hashCode craft lesson 3.2 proved, and the with-pattern — the 14-seat December variant at 500 × 14 + 2,400 = 9,400, a fresh itinerary with the old one untouched. Lesson 3.3’s records will close that playbook in a single line. Lesson 8.3 then prices the professional pitfalls — the null return against the Optional door, the boxed comparison met again, the quadratic concatenation, the float exactness, the hidden varargs array — and the unit review recites the chapter as one craft census.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'A fellow author lists the wins a static factory has over a constructor. Which line of the list is WRONG — the claim that is NOT one of the five wins?',
        options: [
          'A well-chosen name — Trail.of says what it builds, where a constructor’s name is only the class name',
          'A static factory must allocate a fresh object on every call — exactly like a constructor does',
          'The return type may be an interface, hiding the implementing class from the client',
          'Instance control — the class can guarantee which instances exist, the singleton included',
          'The provider door — the returned object’s class need not exist when the factory is written',
        ],
        answer: 1,
        explain: 'Line 1 is backwards, and that is the trap: the second win is the opposite — a static factory carries no new-object obligation at all. It may return a cached instance (Boolean.valueOf hands back the same constant on every call), and that freedom is what makes instance control possible, which is line 3’s win. Line 0 is the first win (a name), line 2 is the third (any return type), line 4 is the fifth (the provider door). Every other line is a real win; only line 1 states a constructor’s limitation as if it were the factory’s privilege.',
      },
      {
        q: 'The club’s Trip class has grown to the 4-parameter constructor Trip(String trail, int fee, int seats, String guide). The call Trip("Kalsubai", 500, 12, "Asha") compiles. What is the standing danger the compiler cannot catch?',
        options: [
          'The call fails to compile, because two int arguments cannot appear in one parameter list',
          'The call throws an ArithmeticException the moment the itinerary total is computed',
          'The guide argument is silently replaced by null, because it comes last in the list',
          'The trail fee is rounded to the nearest hundred before the total is computed',
          'The two int values may be swapped — a 12-rupee fee and 500 seats reads legal everywhere',
        ],
        answer: 4,
        explain: 'Both numbers are int, so either order satisfies the type check — the compiler checks types, not meanings — and the swapped call, Trip("Kalsubai", 12, 500, "Asha"), compiles just as cleanly. The horror is quiet: a 12-rupee fee and 500 seats, and because 12 × 500 = 6,000 = 500 × 12, even the itinerary total looks honest — a wrong number, not an error, the 7.1 lesson echoed at the construction door. Option 0 is backwards (the call compiles); option 1 names an exception that never arrives; option 2 invents a silent null that nothing produces; option 3 is the float-exactness trap of lesson 8.3, irrelevant to int rupees.',
      },
      {
        q: 'Which construction of the Kalsubai itinerary — 12 seats, the guide Asha — reads honestly at a glance AND leaves the object immutable once built?',
        options: [
          'Trip("Kalsubai", 500, 12, "Asha") — the 4-argument telescoping call',
          'A no-arg constructor followed by setSeats(12) and setGuide("Asha") — the JavaBeans escape',
          'The builder walk — Builder("Kalsubai"), then .seats(12), then .guide("Asha"), then .build()',
          'A single everything() method taking all the facts positionally in one call',
          'Trail.of("Kalsubai", 1646) — the factory door from lesson 3.1',
        ],
        answer: 2,
        explain: 'Option 2 is the builder walk: the required fact at the Builder’s door, every optional parameter named at its call site, and build() returning an object whose fields are final — the invalid states unrepresentable. Option 0 is the telescoping call the whole section priced: positional, ambiguous, the two ints swappable. Option 1 is the JavaBeans escape — named, yes, but the object is mutable and a half-built itinerary is representable mid-construction. Option 3 is a constructor in disguise: positional again, with a longer name. Option 4 builds a Trail, not an itinerary — the right door for the roster, the wrong one for the trip.',
      },
      {
        q: 'Integer a = 100; Integer b = 100; Integer c = 200; Integer d = 200; — what do (a == b) and (c == d) print?',
        options: [
          'true and true — == on boxes compares the values inside them',
          'false and false — == on boxes never coincides for two variables',
          'true and false — the cache shares one box for 100 and mints two for 200',
          'false and true — the cache holds the large numbers, not the small ones',
          'it cannot be predicted — the heap decides at run time',
        ],
        answer: 2,
        explain: 'Integer.valueOf keeps one cached box for every value from −128 to 127, so the two 100s are the SAME box and == compares that one reference to itself — true. Both 200s sit outside the cache, so each assignment mints a fresh box, and == compares two different references — false. Option 0 forgets that == on boxes compares references, never contents; option 1 overcorrects (inside the cache the references coincide); option 3 inverts the cache’s range; option 4 invents unpredictability — the −128 to 127 range is specified behaviour, which is exactly why the examination loves it. The honest doors: == for primitives, equals for boxes.',
      },
      {
        q: 'RosterMath is the club’s class of static methods — totalFees() and totalKm(). What does the professional’s version of RosterMath declare, and why?',
        options: [
          'A private constructor — the instantiation refusal happens at the door, not in the documentation',
          'An abstract class — abstract classes cannot be instantiated, which solves it',
          'A public no-arg constructor, so callers can create one and call through the instance',
          'A finalizer that closes the class when the last caller is finished with it',
          'A static INSTANCE field handing out the one shared RosterMath object',
        ],
        answer: 0,
        explain: 'A class of only static methods wants ZERO instances, and the private constructor delivers exactly that — the refusal is structural, at the door, not a plea in the documentation. Option 1 fails twice over: an abstract class can be subclassed and the subclass instantiated, and the abstract keyword misleads readers into thinking the class was designed for inheritance. Option 2 hands out nonsense instances — there is nothing in a RosterMath object to own. Option 3 is the cleaner verdict’s warning: finalizers are dangerous and slow, and no resource is even open here to close. Option 4 is the singleton — the answer for classes wanting exactly ONE instance, not zero; the static methods need no instance at all.',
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
            q: 'Build the club’s trail roster through the factory door and total the census. The three calls are Trail.of("Kalsubai", 1646), Trail.of("Harishchandragad", 1422) and Trail.of("Rajgad", 1318) — predict the roster’s total altitude before any program runs.',
            solution: [
              'Take the roster door by door: each trail enters through the factory, and the word of names the aggregation at every call site — Trail.of("Kalsubai", 1646) for Kalsubai, Trail.of("Harishchandragad", 1422) for Harishchandragad, Trail.of("Rajgad", 1318) for Rajgad.',
              'So, the census arithmetic begins with the first two trails: 1,646 + 1,422 = 3,068 metres for Kalsubai and Harishchandragad.',
              'Now, add the third: 3,068 + 1,318 = 4,386 metres — the 4,386-metre census again, this time built entirely through named factory calls.',
              'Check the door choice: through constructors the same three objects would be born — new Trail("Kalsubai", 1646) and its sisters — with the same total; the factory changed the READING of the roster, not its arithmetic.',
              'Hence the roster totals 4,386 metres, and every line of its construction names what it builds.',
            ],
            answer: 'The 3-trail roster totals 1,646 + 1,422 + 1,318 = 4,386 metres — the census pin, riding the factory door unchanged.',
          },
          {
            q: 'Price the honest itinerary. The Kalsubai rate is 500 rupees a seat, the December walk carries 12 seats, and the G-tier guide rate — Asha’s — is 2,400. Compute the honest itinerary total, then give the one-sentence verdict on why the builder walk reads more honestly than the 33-character telescoping call.',
            solution: [
              'Take the two costs separately: the trail side is the rate times the seats — 500 × 12 — and the guide side is the G-tier rate, 2,400.',
              'So, the trail side: $500 \\times 12 = 6{,}000$ rupees for twelve seats on Kalsubai.',
              'Now, add the guide: $6{,}000 + 2{,}400 = 8{,}400$ rupees — the honest itinerary total, hidden nowhere.',
              'Check it against the pinned walk — new TripItinerary.Builder("Kalsubai"), then .seats(12), then .guide("Asha"), then .build(): the seats are named, the guide is named, and the total is computed from named facts rather than counted positions.',
              'Hence 8,400 rupees — and the verdict in one sentence: the builder names every number at its call site, where Trip("Kalsubai", 500, 12, "Asha") leaves the reader counting.',
            ],
            answer: 'The honest total is 500 × 12 + 2,400 = 8,400 rupees.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The telescoping trap, priced twice. The 4-parameter constructor is Trip(String trail, int fee, int seats, String guide). Consider the two calls Trip("Kalsubai", 500, 12, "Asha") and Trip("Kalsubai", 12, 500, "Asha") — both compile. Say what each books, total each, and explain why the club’s ledger check cannot tell them apart.',
            solution: [
              'Take the first call as intended: the trail Kalsubai, the fee 500 rupees a seat, 12 seats, the guide Asha — the December walk the committee actually voted for.',
              'So, its total: the trail side is 500 × 12 = 6,000, and with the guide rate 2,400 the itinerary totals 6,000 + 2,400 = 8,400 rupees.',
              'Now, the second call: the types still line up — a String, an int, an int, a String — but the meanings have swapped: a 12-rupee fee and 500 seats, and the trail side reads 12 × 500 = 6,000, so the total is again 6,000 + 2,400 = 8,400 rupees.',
              'Check the danger precisely: the two totals are identical because multiplication commutes — 12 × 500 = 500 × 12 = 6,000 — so the ledger cannot flag the swap; only the manifest looks absurd, with five hundred trekkers booked on one Kalsubai dawn.',
              'Hence the verdict: the compiler checks types, not meanings — a wrong number, not an error — and the cure is not a better checker but a named call site, because .seats(12) cannot be read any other way.',
            ],
            answer: 'Both calls total 8,400 rupees — 500 × 12 = 12 × 500 = 6,000, plus 2,400 — which is exactly why the money check cannot catch the swap; only named parameters can.',
          },
          {
            q: 'Walk a second builder. Write the builder chain for a Rajgad itinerary — 12 seats, the guide Esha — and predict its total before it runs. Then, as a check, do the same for a Harishchandragad itinerary with 12 seats and Asha guiding.',
            solution: [
              'Take the required fact to the Builder’s door: new TripItinerary.Builder("Rajgad") — the trail is the one fact no itinerary can exist without.',
              'So, name the rest — .seats(12).guide("Esha").build() — every number and every guide visible at its call site, the object immutable at the end.',
              'Now, the rate card: Rajgad’s fee is 400 a seat and the G-tier guide rate is 2,400, so the trail side is 400 × 12 = 4,800 and the total is 4,800 + 2,400 = 7,200 rupees.',
              'Check with the second walk: Harishchandragad’s fee is 450 a seat, so 450 × 12 = 5,400, plus Asha’s guide rate 2,400 — 7,800 rupees, and again every parameter named.',
              'Hence the two totals — Rajgad 7,200, Harishchandragad 7,800 — and no reader ever counted a position to learn which number was which.',
            ],
            answer: 'Rajgad: 400 × 12 + 2,400 = 7,200 rupees; Harishchandragad: 450 × 12 + 2,400 = 7,800 rupees.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The Integer cache, pinned. A program declares Integer a = 100, b = 100, c = 200, d = 200, e = 127, f = 127. Predict the output of the three == comparisons, state what each equals call would print, and give the boundary the examinations love.',
            solution: [
              'Take the cache’s range first: Integer.valueOf keeps exactly one box for each value from −128 to 127 — every value inside is shared, and every value outside is minted fresh on each call.',
              'So, the 100s: both land inside the cache and receive the SAME box, and a == b compares that one reference to itself — it prints true.',
              'Now, the 200s: both sit outside the cache, so c and d name two different fresh boxes, and c == d compares two references — it prints false. And the 127s: 127 is the cache’s last shelf, so e == f prints true, boundary included.',
              'Check the honest door: a.equals(b), c.equals(d) and e.equals(f) all print true, because equals compares the VALUES, and 200 equals 200 no matter how many boxes hold it.',
              'Hence the standing rule — == for primitives, equals for boxes — and the boundary pair the examinations quote: 127 == 127 is true and 128 == 128 is false, the first value outside the cache.',
            ],
            answer: 'a == b is true; c == d is false; e == f is true — the cache spans −128 to 127, and equals is the honest door for boxes.',
            figures: [
              {
                caption: 'The Integer cache plate: the valueOf cache spans −128 to 127 — one shared box per value inside (the 100 dot compares true), a fresh box per call outside (the 200 dot compares false).',
                svg: jav81CachePlateSvg(),
              },
            ],
          },
          {
            q: 'The DI verdict, on the bench. The club wants a TripLedgerTool that totals itineraries against the club’s ledger. Describe the hardwired version — the tool building its own ledger at field initialisation — and the injected version, and price the difference in one test sentence.',
            solution: [
              'Take the hardwired door: the tool reaches out, its field initialiser saying new Ledger() — and from that line on, one ledger is welded inside every TripLedgerTool that can ever exist.',
              'So, the welded tool’s cost: a test that wants to total three small itineraries must go through the REAL ledger, because the test cannot hand one in — and a second ledger means editing the class, not the call.',
              'Now, the injected door: the constructor takes a Ledger parameter and stores it in the final field — the resource arrives at the door, and the tool owns its work, not its dependencies.',
              'Check the test sentence: with injection, the test builds the tool around a small fake ledger handed in at the constructor door — no real ledger touched, no class edited.',
              'Hence the verdict: pass the resource in — flexibility, reusability and testability arrive together, and the pattern composes with all three creation doors: constructor, factory and builder.',
            ],
            answer: 'The hardwired tool answers "which ledger?" with a weld; the injected tool asks — the constructor parameter is the door, and tests walk through it.',
            figures: [
              {
                caption: 'The DI bench: the hardwired tool builds its own ledger inside (welded, untestable); the injected tool receives the ledger at the constructor door — any ledger, including a test’s fake.',
                svg: jav81DiBenchSvg(),
              },
            ],
          },
          {
            q: 'The obsolete reference, on the trip queue. The club’s TripQueue keeps its trips in an array and pops by decrementing size. Explain why the popped trips survive the collector, and describe the fixed pop — the pop-from-the-stack idiom.',
            solution: [
              'Take the queue’s design: the trips live in an array named elements, and the live count lives in size — the cells beyond size are dead to the program but invisible to the collector, which sees every cell as equally live.',
              'So, the leak: the plain pop returns the trip at the decremented index and leaves the popped trip’s name in its cell — the reference is obsolete, never read again, but the collector cannot know that, and the popped trips and everything they name stay retained.',
              'Now, the fix, the idiom in two moves: take the trip out of the live portion, null the cell it left — elements[size] = null — and return the trip.',
              'Check the bonus: a future bug that reads the nulled cell fails fast with a NullPointerException at the line that erred, instead of quietly reading a popped trip — the loud failure is the kinder one.',
              'Hence the rule: whenever a class manages its own memory, the programmer nulls the cells it frees — the exception, not the norm; the best fix is the narrowest scope, letting variables die on time by themselves.',
            ],
            answer: 'The popped trips survive because the array keeps referencing them after size moves past them; nulling the cell at pop — elements[size] = null — turns a leak the GC cannot see into a cell the GC can collect.',
            figures: [
              {
                caption: 'The trip queue: before the fix, the cells beyond size still name popped trips (dashed, retained); after, those cells hold null and the collector reclaims the popped trips.',
                svg: jav81QueueLeakSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 82 part part-jav82-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE PLAYBOOK: the four rules drawn as four seals   */
/* on one object — the write door, the field drift, the subclass      */
/* door and the leak, each closed by its own rule.                    */
/* ------------------------------------------------------------------ */

function jav82PlaybookSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 446" role="img" aria-label="The immutability playbook. Four seal cards stand above one object card. Rule one, no setters, removes the write door. Rule two, all fields final, removes field drift. Rule three, the class final, or private constructors plus factories, removes the subclass door. Rule four, defensive copies for any mutable interior, removes the leak. The sealed object card reads: one state, forever — name, fee, seats and guide, every field final; no setter to call; no subclass to override; no mutable interior to reach. The verdict strip: four doors closed — writes, reassignment, subclassing, the leak; what remains is a value, one state, held forever, shared freely.">`)
  parts.push(`<defs><marker id="jav82aArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the immutability playbook — four seals on one object</text>`)
  const seals = [
    { x: 24, color: '#2563eb', tag: 'RULE 1', name: 'no setters', g1: 'no mutator method', g2: 'on the class', removes: 'removes the write door' },
    { x: 216, color: '#059669', tag: 'RULE 2', name: 'all fields final', g1: 'no field can be', g2: 'reassigned after birth', removes: 'removes field drift' },
    { x: 408, color: '#7c3aed', tag: 'RULE 3', name: 'class final', g1: 'or private constructors', g2: 'plus factories', removes: 'removes the subclass door' },
    { x: 600, color: '#d97706', tag: 'RULE 4', name: 'defensive copies', g1: 'for any mutable', g2: 'interior component', removes: 'removes the leak' },
  ]
  for (const s of seals) {
    const cx = s.x + 88
    parts.push(`<rect x="${s.x}" y="46" width="176" height="128" rx="10" fill="#e2e8f0" stroke="${s.color}" stroke-width="1.5"/>`)
    parts.push(`<text x="${cx}" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="${s.color}">${s.tag}</text>`)
    parts.push(`<text x="${cx}" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">${s.name}</text>`)
    parts.push(`<text x="${cx}" y="116" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${s.g1}</text>`)
    parts.push(`<text x="${cx}" y="136" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${s.g2}</text>`)
    parts.push(`<text x="${cx}" y="160" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${s.removes}</text>`)
  }
  const tips = [260, 353, 447, 540]
  for (let i = 0; i < 4; i++) {
    parts.push(`<line x1="${seals[i].x + 88}" y1="178" x2="${tips[i]}" y2="204" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav82aArrow)"/>`)
  }
  parts.push(`<rect x="200" y="210" width="400" height="140" rx="10" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="238" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the sealed object — one state, forever</text>`)
  parts.push(`<text x="400" y="264" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">name · fee · seats · guide — every field final</text>`)
  parts.push(`<text x="400" y="288" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">no setter to call · no subclass to override</text>`)
  parts.push(`<text x="400" y="312" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">no mutable interior to reach — or a copy at the door</text>`)
  parts.push(`<text x="400" y="336" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the state set at construction is the state at reading</text>`)
  parts.push(`<rect x="24" y="366" width="752" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="390" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">four doors closed — writes · reassignment · subclassing · the leak</text>`)
  parts.push(`<text x="400" y="412" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">what remains is a value — one state, held forever, shared freely</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks82a: Block[] = [
  {
    kind: 'heading',
    text: 'The recipe cashed: four rules for one state forever',
  },
  {
    kind: 'para',
    text: 'Chapter 7 closed on a verdict, and this lesson opens by promoting it. The verdict said: an object whose state can never change needs no lock, no synchronization, and no publication ritual — whatever a reader fetches, on any thread, is exactly what the constructor built. That was proved as a concurrency fact, about ledgers racing between threads. Here it becomes something larger — a design default. The professional’s first question about a new class is no longer "how will this object change?" but "does it need to change at all?" — and for the Sahyadri Trek Club’s trails, ledgers and 2026 season plans, the honest answer is usually no.',
  },
  {
    kind: 'para',
    text: 'Lesson 8.1 built the Kalsubai itinerary the builder way — new TripItinerary.Builder with the trail Kalsubai, 12 seats and the guide Asha, every parameter named at its call site — and the object that came back was immutable before we ever used the word: the invalid states were unrepresentable, and the ledger totalled the trail fee 500 × 12 = 6,000 plus the guide fee 2,400, the honest 8,400. The builder produced immutability as a result. What it never did was write down the RULES — the recipe that makes an object immutable on purpose, whatever door creates it. This lesson cashes that recipe — the ground book’s item 17, promoted out of the concurrency chapter where 7.3 proved it — and prices every rule on the club’s own classes.',
  },
  {
    kind: 'para',
    text: 'The recipe has four rules, and every rule closes a door. Rule 1: no setters — the class offers accessors but no mutators, so no method exists that changes its state. Rule 2: all fields final — once construction ends, no field can ever be reassigned; the compiler itself refuses. Rule 3: the class is final — or, the alternative spelling, every constructor is private and the class hands out instances through static factories, the door lesson 8.1 priced on Trail.of. Rule 4: defensive copies for any mutable interior — if a field names something that can change, a List or an array, the class must guard both doors, the one the value enters and the one it leaves by. Four rules, four doors — and the figure draws them as four seals on one object.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'THE RECIPE — the four-rule immutability playbook (item 17, promoted from 7.3)',
    text: 'Rule 1 — no setters. The class provides reads, never writes: no mutator method exists, so the state cannot change because nothing can change it. Rule 2 — all fields final. Assignment happens exactly once, in the constructor; every later assignment is a compile-time error, not a runtime discipline. Rule 3 — the class final, or private constructors plus static factories. No extends clause can exist, so no subclass can add state or behaviour that pretends the object changed. Rule 4 — defensive copies for any mutable interior. Mutable values are copied on the way in and never handed out raw on the way out — both doors guarded. What remains after the four seals is a value: one state, held forever.',
  },
  {
    kind: 'figure',
    caption: 'The immutability playbook. The four rules drawn as four seals on one object: no setters removes the write door, all fields final removes field drift, the final class — or private constructors plus factories — removes the subclass door, and defensive copies remove the leak through a mutable interior. Below the seals, the object that survives all four: one state, forever.',
    svg: jav82PlaybookSvg(),
  },
  {
    kind: 'para',
    text: 'Read the seals the way the compiler does, because each one is enforced, not requested. A final field may be assigned exactly once — in the constructor — and never again; a setter written against one does not merely misbehave, it does not compile. A final class admits no extends clause anywhere in the program: the subclass door is bricked up at compile time, and the factory spelling of rule 3 is the flexible alternative — private constructors plus the Trail.of door, which keeps every public creation flowing through one named place. Rules 1 through 3, in other words, are mechanics the language enforces. Rule 4 is different: no keyword guards an interior, because the danger is not in the class but in the objects its fields name — and that rule deserves a section of its own, two sections from now.',
  },
  {
    kind: 'para',
    text: 'Where does the recipe fit best? On value classes — classes whose objects represent values rather than identities. A Trail IS its name and altitude, the way the number 12 is just 12; nobody needs THIS 12 rather than THAT 12, only a 12. The club’s world is full of such facts: the peak Kalsubai at 1,646 metres, the trail fee 500, the guide fee 2,400, a ledger total. For entity classes — the live roster, a queue of trekkers waiting on a bus — identity is the point, and mutability may earn its place. The professional habit, and the ground book’s own advice, is to make every value class immutable unless there is a specific, priced reason not to, and to shrink the mutable surface of everything else.',
  },
  {
    kind: 'algorithm',
    title: 'The four seals applied to Trail — the sealed class',
    lines: [
      { code: 'public final class Trail {', note: 'Rule 3 — the class final: no extends clause can exist' },
      { code: '  private final String name;', note: 'Rule 2 — a reference to an immutable String, frozen' },
      { code: '  private final int altitude;', note: 'Rule 2 — the value world, frozen in place' },
      { code: '  public Trail(String name, int altitude) {', note: 'the one door — every field is set here, once' },
      { code: '    this.name = name;', note: 'the last assignment this field will ever receive' },
      { code: '    this.altitude = altitude;', note: 'and the last for the altitude' },
      { code: '  }', note: 'construction ends — the state is complete and closed' },
      { code: '  public String name() { return name; }', note: 'Rule 1 — an accessor, not a mutator' },
      { code: '  public int altitude() { return altitude; }', note: 'reads only — there is no setter anywhere' },
      { code: '}', note: 'rules 1-3 sealed; rule 4 needs no line here' },
    ],
    note: 'Rule 1 is visible as an absence: there is no setName and no setAltitude to write, because there is nothing they could do — rule 2 already froze the fields. The factory door still stands beside the constructor: Trail.of("Kalsubai", 1646), the call lessons 3.1 and 8.1 priced, builds the same sealed object; and if the club ever wants instance control — one shared Kalsubai, cached — it turns the constructor private and lets the factory be the only door, the alternative spelling of rule 3. Rule 4 has no line here because Trail has no mutable interior: a String and an int cannot change. The seal earns its section the moment a field names something that can.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'final is a promise about the variable, not the object',
    text: 'The oldest trap in the craft, and the exposure bug in miniature. A final field whose type is a mutable reference type — a List of Trail, an array — is frozen as a POINTER: it will name that one object forever. The object it names is not frozen at all: anyone who holds that object can add, remove or replace elements, and the final field will faithfully name the changed thing afterwards. Immutability of the object needs either an immutable interior type — String, the primitives, the unmodifiable List family — or rule 4’s defensive copies at the doors. When an exam shows a final field naming a mutable interior, the bug is already found; only the pricing is left.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Seal a mutable Trip with the four rules and say what each removes',
    steps: [
      'Take the mutable Trip as the club first drafted it: fields for the trail, the seats and the guide; a setSeats method for the committee’s changes; a public constructor; and — the detail that will cost a section — an ArrayList of trails handed in at the constructor and handed back out by the getter. Four doors stand open: writes, reassignment, subclassing, and the leak.',
      'So, apply Rule 1 — delete the setters. What it removes: the write door. No method exists that changes a Trip after construction, so no caller, however careless, can change one through the class’s own interface. The committee’s "just change the seats to 14" has no method to call any more — it will need a different spelling, and the last section of this lesson provides it.',
      'Now, Rule 2 — mark every field final. What it removes: field drift. Even a future maintainer who reinstates a setter by mistake cannot compile it: the assignment inside it is refused at compile time. The state set at birth is the state at reading, enforced by the language rather than by anyone’s discipline.',
      'Check Rule 3 — mark the class final. What it removes: the subclass door. No extends Trip can exist anywhere in the program, so no subclass can add mutable state or override a method to behave as if the object had changed. The alternative spelling — private constructors plus the Trail.of factory — reaches the same end while leaving the class room for its own implementations behind the factory door.',
      'Hence Rule 4 is the one that remains, and the ArrayList is why: the first three rules froze the reference, but the List behind it still changes. The fourth seal — defensive copies at both doors — is the next section’s whole story: a caller’s add, a silent fourth row, and a census that reads 4 where the construction pinned 3.',
    ],
    answer: 'Rule 1 removes the write door, Rule 2 removes reassignment, Rule 3 removes the subclass door — and Rule 4, walked in the next section, removes the leak through the mutable interior. The Trip that survives all four seals has one state, forever.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Immutable object',
        def: 'An object whose state is fixed for its whole life — constructed once through one door, read forever after, never written. The four-rule playbook is how a class guarantees it.',
      },
      {
        term: 'Mutator (setter)',
        def: 'A method whose job is to change the object’s state. Rule 1 removes them: with no mutator, the state cannot change because no method can change it.',
      },
      {
        term: 'Defensive copy',
        def: 'A fresh copy of a mutable value made at the class boundary — on the way in at the constructor, on the way out at the getter — so no outside reference ever reaches the interior.',
      },
      {
        term: 'Unmodifiable list',
        def: 'A List from the List.of family — built by List.of element by element, or List.copyOf from a whole collection — whose mutator methods throw instead of writing.',
      },
      {
        term: 'With-method',
        def: 'The immutable spelling of a change: a method named for what it returns — withSeats — that builds a fresh object with one component different and leaves the receiver untouched.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'The benefits census: simple, thread-safe, freely shared',
  },
  {
    kind: 'para',
    text: 'Why seal four doors? Because of what the seals buy, and the census has rows. The first row is SIMPLE — a census word, not a compliment. A mutable object’s state space is everything it could ever become: every setter multiplies the possibilities, and reasoning about the object means reasoning about its whole possible history. An immutable object has exactly one state — the one it was constructed in — and holds it for life. The club’s witness is the 8,400 ledger: the moment the builder returned, the total was fixed, and there is no branch of any program, however tangled, in which that object reads anything else. The invariant was established once, at the door, and nothing after the door can touch it.',
  },
  {
    kind: 'para',
    text: 'The second row cashes lesson 7.3 directly: immutable objects are THREAD-SAFE, with no synchronization whatsoever. Chapter 7 priced the mutable ledger shared between threads — the lock, the visibility rituals, the publication doors — and then proved the escape: a state that cannot change cannot be corrupted by concurrent access, because there is nothing to write and therefore nothing to race over. Every publication door from that proof works for an immutable object. Hand it to another thread unsynchronized, stash it in a field, publish it beside a static constant — every reader still sees the constructed state, the same 8,400 on every thread. It is the easiest thread-safety in Java, and it is not an idiom to memorize: it is a consequence of the four seals.',
  },
  {
    kind: 'table',
    caption: 'The immutability benefits census — three rows bought, one row priced honestly.',
    head: ['The census row', 'What immutability buys', 'The club’s witness'],
    rows: [
      ['SIMPLE', 'one state, forever — the invariant set once at construction', 'the 8,400 ledger: born 8,400, reads 8,400 forever'],
      ['THREAD-SAFE', 'no locks, no synchronization, no publication ritual — the 7.3 verdict', 'the ledger read from any thread, always 8,400'],
      ['FREELY SHARED', 'no defensive copies needed on read; safe as building blocks — map keys, set elements', 'a Trip handed to every caller without a guard'],
      ['THE COST', 'a new object per change — the change is a fresh sibling, not an edit', 'withSeats(14) builds a 9,400 sibling; the old stands'],
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 82 part part-jav82-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE EXPOSURE BUG: the mutable interior leaking      */
/* through the getter, the caller's 4th trail corrupting the census    */
/* (3 pinned at construction, 4 after the add) — and the               */
/* defensive-copy wall that turns the silent corruption into a loud    */
/* refusal: copy in, copy out, both doors guarded.                     */
/* ------------------------------------------------------------------ */

function jav82ExposureSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 492" role="img" aria-label="The exposure bug and its fix. Before: a final class Trip carries one final field naming a mutable List of three trails — Kalsubai 1,646, Harishchandragad 1,422, Rajgad 1,318. The getter returns the interior itself. Caller code receives the List and calls add with a fourth trail; the add is legal and succeeds, and the census reads 4 where the construction pinned 3. After: the defensive-copy fix guards both doors — the constructor copies the caller's List in with List.copyOf and freezes the interior; the caller's add is refused with an exception, the loud refusal preferred over the silent corruption. The strip reads: copy in, copy out — both doors guarded, one state forever.">`)
  parts.push(`<defs><marker id="jav82bArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#dc2626"/></marker></defs>`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the exposure bug — the leak, and the wall that closes it</text>`)
  parts.push(`<text x="400" y="54" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">BEFORE — the interior handed out through a legal door</text>`)
  // the broken Trip card, with the caller's 4th row inside
  parts.push(`<rect x="24" y="66" width="308" height="190" rx="10" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="178" y="90" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#dc2626">class Trip — three seals, one leak</text>`)
  parts.push(`<text x="178" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">one final field: a mutable List of Trail</text>`)
  parts.push(`<text x="178" y="136" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">1 · Kalsubai 1,646</text>`)
  parts.push(`<text x="178" y="156" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">2 · Harishchandragad 1,422</text>`)
  parts.push(`<text x="178" y="176" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">3 · Rajgad 1,318</text>`)
  parts.push(`<text x="178" y="200" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">4 · the caller’s add — the silent 4th row</text>`)
  parts.push(`<text x="178" y="226" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">construction pinned 3 · census reads 4</text>`)
  // the getter door box
  parts.push(`<rect x="360" y="88" width="156" height="64" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="438" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the getter returns</text>`)
  parts.push(`<text x="438" y="132" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the interior itself —</text>`)
  parts.push(`<text x="438" y="152" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the door left open</text>`)
  // the caller card
  parts.push(`<rect x="556" y="88" width="220" height="104" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`)
  parts.push(`<text x="666" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#334155">caller code</text>`)
  parts.push(`<text x="666" y="134" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">List&lt;Trail&gt; t = trip.trails();</text>`)
  parts.push(`<text x="666" y="156" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">t.add(aFourthTrail);</text>`)
  parts.push(`<text x="666" y="178" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">compiles clean — a legal door</text>`)
  // the arrows through the open door
  parts.push(`<line x1="556" y1="120" x2="522" y2="120" stroke="#dc2626" stroke-width="1.5" marker-end="url(#jav82bArrow)"/>`)
  parts.push(`<line x1="360" y1="120" x2="336" y2="120" stroke="#dc2626" stroke-width="1.5" marker-end="url(#jav82bArrow)"/>`)
  // the verdict card
  parts.push(`<rect x="556" y="204" width="220" height="52" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="666" y="226" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">the census reads 4</text>`)
  parts.push(`<text x="666" y="244" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">where 3 was pinned</text>`)
  // divider and the fix panel
  parts.push(`<line x1="24" y1="272" x2="776" y2="272" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="400" y="298" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">AFTER — copy in, copy out, both doors guarded</text>`)
  parts.push(`<rect x="24" y="310" width="460" height="122" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="254" y="334" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">the defensive-copy fix — both doors guarded</text>`)
  parts.push(`<text x="254" y="358" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">copy IN — the constructor copies the caller’s List</text>`)
  parts.push(`<text x="254" y="380" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">freeze — the interior becomes an unmodifiable List</text>`)
  parts.push(`<text x="254" y="402" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">copy OUT — the getter hands out the frozen value</text>`)
  parts.push(`<text x="254" y="424" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the add now meets a refusal, not an opening</text>`)
  parts.push(`<rect x="516" y="310" width="260" height="122" rx="10" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`)
  parts.push(`<text x="646" y="334" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#d97706">the loud refusal</text>`)
  parts.push(`<text x="646" y="358" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the caller’s add is refused</text>`)
  parts.push(`<text x="646" y="380" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">with an exception —</text>`)
  parts.push(`<text x="646" y="402" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">at the call, in the caller’s stack</text>`)
  parts.push(`<text x="646" y="424" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the loud failure beats the silent row</text>`)
  parts.push(`<line x1="488" y1="371" x2="512" y2="371" stroke="#d97706" stroke-width="1.5"/>`)
  parts.push(`<rect x="24" y="444" width="752" height="40" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="469" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">copy in · copy out — both doors guarded, one state forever</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks82b: Block[] = [
  {
    kind: 'para',
    text: 'The third census row deserves its own walk: immutable objects are FREELY SHARED. A mutable interior read through a getter needs a defensive copy on every read — or a lock, or a prayer — because handing out the interior hands out the ability to change it. An immutable interior needs none of that: since nobody can change it, nobody needs to be protected from anybody. This is why the fourth seal, once applied, retires: after the constructor freezes the List of trails, the getter can hand the interior itself to every caller, forever, with no guard and no copy. The same freedom makes immutable objects the honest building blocks of larger structures — a set or a map can hold them without worrying that a key will change underneath the hash table, because a value that cannot change cannot fall out of its bucket.',
  },
  {
    kind: 'para',
    text: 'And the census prices its own cost, because a design lesson that hides its bill is a sales pitch. The immutable change is a NEW OBJECT: every withSeats, every fresh total, every "just one field different" is a fresh allocation, and the old object is not edited but succeeded. For the club’s ledger — a handful of fields — the price is invisible. For a structure of a million parts changed one part at a time, it is the design’s real constraint, and the honest answers are the ones the platform itself uses: keep the small value objects immutable, and hand the big changing jobs to a mutable companion built for them. Lesson 8.3 will meet exactly such a pair again when the concatenation verdict prices the String against its StringBuilder; the cost row is not a secret, it is a budget line.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The census, priced on the ledger',
    text: 'Hold the builder’s arithmetic from 8.1 up against the census. The trail fee 500 × 12 seats = 6,000, plus the guide fee 2,400, the total 8,400 — set once at build time, read forever after. SIMPLE: one state, the state it was born in. THREAD-SAFE: the 7.3 verdict, no lock in sight. FREELY SHARED: any reader, any thread, no defensive copy on the read. The cost: the moment the club wants 14 seats, the arithmetic runs on a fresh object — 500 × 14 + 2,400 = 9,400 — and the 8,400 original is not edited but succeeded. The rest of this lesson is that sentence taken slowly: first the bug that punishes a half-sealed class, then the change pattern that spends the cost honestly.',
  },
  {
    kind: 'equation',
    latex: '500 \\times 12 + 2400 = 8{,}400',
    note: 'The builder’s ledger from lesson 8.1, now read as an immutability fact: the total was fixed by construction, and no code path in the program can make this object read anything else. One state, forever — the census’s first three rows resting on a single line of arithmetic.',
  },
  {
    kind: 'heading',
    text: 'The exposure bug and the defensive-copy fix',
  },
  {
    kind: 'para',
    text: 'Rule 4 exists because of a story, and the story is the club’s. A Trip carries its season roster as a List of Trail — the three peaks the committee pinned for 2026: Kalsubai at 1,646 metres, Harishchandragad at 1,422, Rajgad at 1,318, the 4,386-metre season. The class LOOKS sealed: it is final, its field is final, there is not a setter in sight. The constructor takes the List, the getter returns it, and both lines are perfectly legal Java. The bug is not in any line — it lives between them. The constructor stored the caller’s List itself, and the getter hands that same List out again; the object’s state is reachable from outside, through a door the class opened with the best intentions.',
  },
  {
    kind: 'algorithm',
    title: 'The broken Trip — three seals, one leak',
    lines: [
      { code: 'public final class Trip {', note: 'Rule 3 sealed — the class cannot be extended' },
      { code: '  private final List<Trail> trails;', note: 'Rule 2 sealed — the reference is frozen for life' },
      { code: '  public Trip(List<Trail> source) {', note: 'the caller’s List arrives at the door' },
      { code: '    this.trails = source;', note: 'stored AS-IS — the caller keeps the handle' },
      { code: '  }', note: 'legal Java — the compiler is satisfied' },
      { code: '  public List<Trail> trails() {', note: 'the read door' },
      { code: '    return trails;', note: 'the interior itself — every caller now holds it' },
      { code: '  }', note: 'no setter exists — Rule 1 sealed too' },
      { code: '}', note: 'three seals closed, one leak left open' },
    ],
    note: 'Every seal but the fourth holds. The class is final, the field is final, there is no setter — and yet the object’s state is fully reachable from outside, through two legal lines. The final on the field froze the REFERENCE, not the List: trails will name that one List forever, but whoever else names it can change it. This is the gap rule 4 exists to close, and the walk below prices it to the rupee.',
  },
  {
    kind: 'para',
    text: 'Now the corruption, in three legal moves. The committee constructs the Trip with the three-trail List, and the construction pins 3 — the honest census. A caller — well-intentioned, a weekend plan in hand — asks for the trails, receives the interior List itself, and calls add to append a fourth trail for a one-day extension. Nothing throws: the add is an ordinary method on an ordinary ArrayList, and the loud world of exceptions never notices. But the List the caller just mutated is the Trip’s own interior, so the next census reads 4 where the construction pinned 3. The invalid state did not break in; it walked in through the front door, using the class’s own getter as the invitation — which is exactly what makes it worse than a crash: silent, legal, and untraceable after the fact.',
  },
  {
    kind: 'figure',
    caption: 'The exposure bug and the defensive-copy fix. Above: the sealed Trip whose final field names a mutable List — the getter hands out the interior itself, the caller’s legal add plants a silent 4th row, and the census reads 4 where the construction pinned 3. Below: both doors guarded — the constructor copies the caller’s List in, the interior is frozen unmodifiable, and the caller’s add is refused with an exception, the loud refusal.',
    svg: jav82ExposureSvg(),
  },
  {
    kind: 'table',
    caption: 'The exposure bug priced — the census reads 4 where the construction pinned 3, and every move was legal.',
    head: ['The moment', 'What the code did', 'The trails counted'],
    rows: [
      ['the construction', 'the Trip stores the caller’s three-trail List — Kalsubai 1,646, Harishchandragad 1,422, Rajgad 1,318', '3, pinned'],
      ['the getter call', 'a caller asks for the trails — and receives the interior List itself, not a copy', 'still 3'],
      ['the caller’s add', 'an ordinary add on the List the caller now holds — the Trip’s own interior, mutated in place', '4, silently'],
      ['the census', 'the count is taken again, and the reading disagrees with the construction', '4, where 3 was pinned'],
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk the exposure bug, then close both doors',
    steps: [
      'Take the broken Trip exactly as written: a final class, a final field naming a mutable List, a constructor that stores the caller’s List as-is, a getter that returns the interior. Construct it with the committee’s three peaks — Kalsubai 1,646, Harishchandragad 1,422, Rajgad 1,318 — and the construction pins 3.',
      'So, walk the leak: the caller receives the interior List itself through the getter, and calls add with a fourth trail. The call compiles, runs, and returns normally — nothing illegal happened anywhere, which is precisely the problem.',
      'Now, check the damage: the census reads 4. The Trip object still believes it carries three trails — its construction pinned 3 — but the List it counts was edited underneath it. The corruption is silent precisely because the door it used was a legal one.',
      'Now apply the fourth seal at the getter: it returns a frozen unmodifiable List — the List.of family’s product, List.copyOf when a whole collection arrives — and the caller’s add is refused with an exception at the call site. The loud refusal, priced against the silent corruption, is the bargain the club takes every time.',
      'Then close the second door: the constructor copies the argument IN before freezing it, so the caller’s original List and the Trip’s interior are two different objects. The caller may mutate their own List all season — the interior never learns about it.',
      'Hence both doors are guarded — copy in, copy out — and the Trip’s state is finally unreachable from outside. The three seals that looked sufficient in the listing are now actually true, and the census reads 3 forever.',
    ],
    answer: 'The bug: the census read 4 where the construction pinned 3 — a legal getter, a legal add, a silent corruption. The fix: copy in at the constructor, freeze the interior, and hand out the frozen value at the getter — both doors guarded.',
  },
  {
    kind: 'para',
    text: 'Notice which failure the fix chooses, because the choice is the lesson. The broken Trip failed silently — the worst kind of wrong, the kind chapter 7 priced when it showed that a program which stops loudly can be debugged while a program that continues wrongly cannot. The fixed Trip refuses loudly: the add meets an exception the moment it is attempted, at the call site, in the caller’s own stack trace, naming the exact line that tried to write. Between a silent 4 and a loud exception, the professional takes the exception every time — the loud failure is information, and the silent one is a season of corrupt ledgers discovered in December.',
  },
  {
    kind: 'algorithm',
    title: 'The fix — both doors guarded',
    lines: [
      { code: 'public final class Trip {', note: 'the same sealed shell as before' },
      { code: '  private final List<Trail> trails;', note: 'the same frozen reference — now to a frozen List' },
      { code: '  public Trip(List<Trail> source) {', note: 'the caller’s List arrives — and stops at the door' },
      { code: '    this.trails = List.copyOf(source);', note: 'copy IN — a fresh unmodifiable List of the elements' },
      { code: '  }', note: 'the caller’s original and the interior are now two objects' },
      { code: '  public List<Trail> trails() {', note: 'the read door — reopened honestly' },
      { code: '    return trails;', note: 'the frozen interior, shared freely — no copy needed on read' },
      { code: '  }', note: 'an add attempted on it is refused with an exception' },
      { code: '}', note: 'both doors guarded: copy in, freeze, share' },
    ],
    note: 'The pinned fix names List.of — the family name on the door. List.of builds an unmodifiable List from elements spelled out one by one; its collection sibling List.copyOf takes a whole List at once and returns the same unmodifiable result — the spelling that fits a collection arriving at a constructor. Either way, the caller’s add now meets an exception instead of an opening. And because the interior was frozen at the door, the getter needs no copy on the way out: handing out an unmodifiable List IS handing out a value — the census’s free-sharing row, cashed in code. Before the constructor door was fixed, the honest transitional spelling guarded the getter alone — return List.copyOf(trails), the copy out — which stops the caller’s add but not the caller’s own handle on the original. Both doors, or the seal is not held.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'A read-only view is not a copy',
    text: 'The platform offers a subtler door, and the exam registers know it: an unmodifiable VIEW — a read-only window over a list that still exists, mutably, behind it. Reading through the view is safe, and the view refuses writes; but the list behind the window can still be changed by whoever holds it, and every reader of the view watches the change arrive. A defensive COPY is detached: a fresh object, its own state, backed by nothing the caller can reach. Freezing the interior once — List.copyOf at the constructor — turns the interior itself into an unmodifiable copy, and then sharing it is the same as sharing a value. One sentence of distinction now saves a season of "who changed my list?" later; and the exposure find-the-bug — a final field naming a mutable interior, handed out through both doors — is a standing OCA and OCP trap on both registers.',
  },
  {
    kind: 'para',
    text: 'With the fourth seal in place, the Trip is what its first three seals always claimed: one state, forever. But an object that never changes raises the question the roster has been carrying since chapter 3 — when are two of them the SAME? Two separately constructed Kalsubai trails are plainly two objects on the heap, and just as plainly one mountain in the season plan. That question is the equals and hashCode craft: lesson 3.2 proved its contract, and the next section deepens the proof into the working recipe — the same fields on both sides, the hash law riding beside it, and the HashSet census depending on both.',
  },
]

// ---------------------------------------------------------------------------
// seat 82 part part-jav82-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE WITH-PATTERN: the 8,400 itinerary beside its   */
/* fresh 9,400 sibling (withSeats(14)), the old object untouched.      */
/* ------------------------------------------------------------------ */

function jav82WithSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 330" role="img" aria-label="The with-pattern. The original itinerary, built in lesson 8.1: Kalsubai, 12 seats, guide Asha — trail fee 500 × 12 = 6,000 plus the guide fee 2,400, total 8,400, one state forever, still reading 8,400. Beside it, the fresh sibling built by withSeats(14): Kalsubai, 14 seats, guide Asha — trail fee 500 × 14 = 7,000 plus the guide fee 2,400, total 9,400, a new object, never an edit. The bottom strip: withSeats(14) returns a NEW itinerary, 500 × 14 + 2,400 = 9,400, and the old itinerary is untouched — every reader still sees 8,400.">`)
  parts.push(`<defs><marker id="jav82cArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#059669"/></marker></defs>`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the with-pattern — the change is a fresh sibling</text>`)
  // the original itinerary
  parts.push(`<rect x="24" y="48" width="330" height="180" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`)
  parts.push(`<text x="189" y="74" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the original — built in 8.1</text>`)
  parts.push(`<text x="189" y="98" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">Kalsubai · 12 seats · guide Asha</text>`)
  parts.push(`<text x="189" y="120" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">trail fee 500 × 12 = 6,000</text>`)
  parts.push(`<text x="189" y="142" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">guide fee 2,400</text>`)
  parts.push(`<rect x="40" y="158" width="298" height="52" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="189" y="180" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">total 8,400</text>`)
  parts.push(`<text x="189" y="200" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">one state, forever — still reads 8,400</text>`)
  // the fresh sibling
  parts.push(`<rect x="446" y="48" width="330" height="180" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="611" y="74" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the fresh sibling — withSeats(14)</text>`)
  parts.push(`<text x="611" y="98" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">Kalsubai · 14 seats · guide Asha</text>`)
  parts.push(`<text x="611" y="120" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">trail fee 500 × 14 = 7,000</text>`)
  parts.push(`<text x="611" y="142" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">guide fee 2,400</text>`)
  parts.push(`<rect x="462" y="158" width="298" height="52" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="611" y="180" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">total 9,400</text>`)
  parts.push(`<text x="611" y="200" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">a new object — never an edit</text>`)
  // the with-arrow between the cards
  parts.push(`<line x1="358" y1="150" x2="440" y2="150" stroke="#059669" stroke-width="1.5" marker-end="url(#jav82cArrow)"/>`)
  parts.push(`<text x="400" y="130" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">withSeats(14)</text>`)
  parts.push(`<text x="400" y="172" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">a fresh object</text>`)
  // the verdict strip
  parts.push(`<rect x="24" y="248" width="752" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="272" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">itinerary.withSeats(14) returns a NEW itinerary — 500 × 14 + 2,400 = 9,400</text>`)
  parts.push(`<text x="400" y="294" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the old itinerary is untouched — every reader still sees 8,400</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE EQUALS-CRAFT PLATE: the 5 laws and the hash   */
/* law on the Trail walk — two Kalsubai 1,646 trails, one value.       */
/* ------------------------------------------------------------------ */

function jav82EqualsSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 760 316" role="img" aria-label="The equals craft on the Trail walk. Trail a, built by the constructor, carries name Kalsubai and altitude 1,646. Trail b, built by the factory Trail.of, carries the same name and altitude. a equals b is true — one logical value in two objects. The recipe: the SAME significant fields on both sides, name and altitude; hashCode returns Objects.hash of name and altitude, the 31-based composite; getClass for the strict door — on a final class no subclass exists to exclude. The strip: the hash law — equal objects must have equal hash codes; the two Kalsubai trails hash alike, so the HashSet census finds the value it holds.">`)
  parts.push(`<text x="380" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the equals craft — two Kalsubai 1,646 trails</text>`)
  parts.push(`<rect x="24" y="44" width="340" height="76" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`)
  parts.push(`<text x="194" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">Trail a — the constructor’s build</text>`)
  parts.push(`<text x="194" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">name Kalsubai · altitude 1,646</text>`)
  parts.push(`<rect x="396" y="44" width="340" height="76" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`)
  parts.push(`<text x="566" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">Trail b — the factory’s build (Trail.of)</text>`)
  parts.push(`<text x="566" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">name Kalsubai · altitude 1,646</text>`)
  parts.push(`<text x="380" y="140" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">a.equals(b) → true — one logical value in two objects</text>`)
  parts.push(`<rect x="24" y="156" width="712" height="88" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="380" y="180" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the SAME significant fields both sides — (name, altitude)</text>`)
  parts.push(`<text x="380" y="202" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">hashCode: Objects.hash(name, altitude) — the 31-based composite</text>`)
  parts.push(`<text x="380" y="224" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the strict door: getClass — on a final class, no subclass to exclude</text>`)
  parts.push(`<rect x="24" y="256" width="712" height="44" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="380" y="272" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">the hash law — equal objects must have equal hash codes</text>`)
  parts.push(`<text x="380" y="290" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">the two trails hash alike — the HashSet census finds the value it holds</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE COPY-IN, COPY-OUT BENCH: both doors           */
/* guarded — the caller's List stops at the constructor wall; the     */
/* frozen interior is all any reader ever receives.                    */
/* ------------------------------------------------------------------ */

function jav82CopySvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 760 300" role="img" aria-label="Copy in, copy out — both doors guarded. The caller’s List, three trails, mutable — the caller keeps this handle. Door one, the constructor: copy in, List.copyOf of source; the caller’s handle ends at the wall. The Trip interior: an unmodifiable List, frozen at construction. Door two, the getter: the frozen interior shared — or a copy out; never the raw interior. Every reader receives a value, with no handle to the interior.">`)
  parts.push(`<defs><marker id="jav82dArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<text x="380" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">copy in, copy out — both doors guarded</text>`)
  parts.push(`<rect x="24" y="48" width="200" height="96" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`)
  parts.push(`<text x="124" y="72" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">the caller’s List</text>`)
  parts.push(`<text x="124" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">3 trails — mutable</text>`)
  parts.push(`<text x="124" y="116" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the caller keeps this handle</text>`)
  parts.push(`<rect x="252" y="48" width="256" height="96" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="380" y="72" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">DOOR 1 — the constructor</text>`)
  parts.push(`<text x="380" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">copy IN: List.copyOf(source)</text>`)
  parts.push(`<text x="380" y="116" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the caller’s handle ends at the wall</text>`)
  parts.push(`<rect x="536" y="48" width="200" height="96" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="636" y="72" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">the Trip interior</text>`)
  parts.push(`<text x="636" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">an unmodifiable List</text>`)
  parts.push(`<text x="636" y="116" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">frozen at construction</text>`)
  parts.push(`<line x1="228" y1="96" x2="248" y2="96" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav82dArrow)"/>`)
  parts.push(`<line x1="512" y1="96" x2="532" y2="96" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav82dArrow)"/>`)
  parts.push(`<rect x="24" y="180" width="200" height="96" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`)
  parts.push(`<text x="124" y="204" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">every reader</text>`)
  parts.push(`<text x="124" y="226" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">receives a value</text>`)
  parts.push(`<text x="124" y="248" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">no handle to the interior</text>`)
  parts.push(`<rect x="252" y="180" width="256" height="96" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="380" y="204" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">DOOR 2 — the getter</text>`)
  parts.push(`<text x="380" y="226" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the frozen interior shared —</text>`)
  parts.push(`<text x="380" y="248" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">or a copy out; never the raw one</text>`)
  parts.push(`<line x1="620" y1="148" x2="504" y2="176" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav82dArrow)"/>`)
  parts.push(`<line x1="248" y1="228" x2="228" y2="228" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav82dArrow)"/>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks82c: Block[] = [
  {
    kind: 'heading',
    text: 'The equals and hashCode craft, deepened',
  },
  {
    kind: 'para',
    text: 'A value class — a class whose objects represent values, like Trail or the ledger — has a notion of sameness that reference comparison cannot express. Two Kalsubai 1,646 trails built by two separate constructor calls are two objects on the heap; to the == operator they are as different as Kalsubai and Rajgad. But the club does not care which heap object a trail is — it cares which mountain the trail names. Logical equality is that caring, encoded: equals answers "is this the same value?" where == answers "is this the same object?" Lesson 3.2 proved the contract that keeps the collections honest; this section turns the proof into the working recipe, because an immutable value class is exactly the place the craft pays full wage.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE FIVE LAWS, AND THE HASH LAW (the 3.2 contract, cashed)',
    text: 'Reflexive: x.equals(x) is true — every object equals itself. Symmetric: if x.equals(y) is true then y.equals(x) is true — the two sides must agree, always, in both directions. Transitive: if x.equals(y) and y.equals(z) are true, then x.equals(z) is true. Consistent: repeated calls of x.equals(y) return the same answer, provided nothing the comparison reads ever changes. Non-nullity: x.equals(null) is false — never true, never an exception. And beside the five, the hash law: EQUAL OBJECTS MUST HAVE EQUAL HASH CODES — the law every hash-based collection rides, and the law broken most often by accident.',
  },
  {
    kind: 'table',
    caption: 'The equals contract on the club’s own witness — two separately constructed Kalsubai 1,646 trails are one logical value, and every law holds.',
    head: ['The law', 'What it says', 'The Trail check — Kalsubai 1,646 twice'],
    rows: [
      ['reflexive', 'x.equals(x) is true', 'the trail equals itself — held by construction'],
      ['symmetric', 'x.equals(y) and y.equals(x) agree', 'two Kalsubai trails: true from either side'],
      ['transitive', 'x = y and y = z give x = z', 'any third Kalsubai 1,646: all three equal'],
      ['consistent', 'the answer never changes between calls', 'immutable fields — the answer cannot change'],
      ['non-nullity', 'x.equals(null) is false, never a crash', 'no trail equals the absent trail'],
      ['the hash law', 'equal objects have equal hash codes', 'the two Kalsubai trails hash alike'],
    ],
  },
  {
    kind: 'para',
    text: 'The recipe itself is short enough to pin in one breath: the SAME significant fields on both sides — equals compares exactly the fields hashCode hashes; Objects.hash for the composite — the one-line hash that folds the fields through the platform’s 31-based mix; and getClass for the strict door — the comparison proceeds only when both objects are of the same runtime class. On a final class the strict door costs nothing, because no subclass exists to be excluded: that is rule 3 of the playbook paying a second wage. For Trail the significant fields are its whole value — the name and the altitude, the pair (name, altitude), nothing more.',
  },
  {
    kind: 'algorithm',
    title: 'Trail — the equals and hashCode craft',
    lines: [
      { code: '@Override', note: 'the override marker — the compiler checks the signature' },
      { code: 'public boolean equals(Object o) {', note: 'the parameter is Object — the craft’s first rule' },
      { code: '  if (o == this) {', note: 'identity — fast, and reflexive by construction' },
      { code: '    return true;', note: 'the same object: no fields need reading' },
      { code: '  }', note: 'the identity door closes' },
      { code: '  if (o == null || o.getClass() != getClass()) {', note: 'the strict door — null and foreign classes refused' },
      { code: '    return false;', note: 'non-nullity holds: never an exception, just false' },
      { code: '  }', note: 'the type door closes' },
      { code: '  Trail other = (Trail) o;', note: 'the cast is safe — the door above proved the class' },
      { code: '  return name.equals(other.name)', note: 'the first significant field — (name, altitude)' },
      { code: '      && altitude == other.altitude;', note: 'the second — the same pair the hash uses' },
      { code: '}', note: 'equals: the significant fields, compared' },
      { code: '@Override', note: 'the other half of the craft' },
      { code: 'public int hashCode() {', note: 'ride it beside equals, always' },
      { code: '  return Objects.hash(name, altitude);', note: 'Objects.hash — the composite over the SAME fields' },
      { code: '}', note: 'the 31-based composite, one line' },
    ],
    note: 'Read the two methods as one rule in two spellings: the fields equals compares — (name, altitude) — are exactly the fields hashCode hashes. Break that symmetry, compare the altitude but forget it in the hash, and equal trails land in different buckets: the HashSet census answers false for a value that is standing right there in the set — lesson 3.2’s proof, priced on the club. The strict door — getClass — costs nothing on a final class: no subclass can exist, so the strict spelling and the lenient one agree on every possible pair.',
  },
  {
    kind: 'para',
    text: 'Walk two trails through the craft. One: new Trail("Kalsubai", 1646), built for the season roster by the constructor. Another: Trail.of("Kalsubai", 1646), built by the factory for a different feature — a separate object at a separate address. The census calls a.equals(b): the identity door misses, the strict-class door passes — both are Trail — and the significant fields agree: the name Kalsubai equals the name Kalsubai, the altitude 1,646 equals 1,646. True — one logical value in two objects. Then the hash law keeps the HashSet honest, riding the 3.2 proof: the set hashes the second trail with the same Objects.hash composite, lands in the same bucket as the first, confirms with equals, and reports "already present" instead of quietly storing a duplicate peak. And immutability holds the consistent law for free — the fields cannot change, so the answer cannot change: the census’s SIMPLE row, cashed a second time.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The three classic breaks — and how the seals prevent them',
    text: 'Symmetry breaks when equals knows about another class: a trail that compares equal to a string spelling its name, while the string’s own equals knows nothing about trails — the two sides disagree, and a collection holding one starts answering contains unpredictably. Transitivity breaks when a subclass adds a value component: the parent calls two objects equal, the child calls them unequal, and the chain collapses — but rule 3 sealed the subclass door, so the break cannot be written. Consistency breaks when equals reads mutable state: two trails equal today and unequal after a setter runs — but rule 1 removed the setter and rule 2 froze the fields. The playbook does not merely coexist with the equals contract; it enforces the hard rows of it.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Equivalence relation',
        def: 'A comparison that partitions objects into groups whose members are interchangeable — the five laws (reflexive, symmetric, transitive, consistent, non-nullity) are exactly what makes equals one.',
      },
      {
        term: 'Significant field',
        def: 'A field that participates in the equality of the value. The craft’s rule: the significant fields are compared in equals and hashed in hashCode — the same fields, both sides.',
      },
      {
        term: 'Logical equality',
        def: 'Sameness of value, as distinct from sameness of object. Two Kalsubai 1,646 trails are logically equal — one mountain, two heap objects.',
      },
      {
        term: 'Value class',
        def: 'A class whose objects represent values rather than identities — Trail, the ledger, a fee. The classes the immutability recipe fits best, and the classes that owe the world an equals.',
      },
      {
        term: 'Record',
        def: 'The platform’s one-line spelling of the playbook: final components, no setters, and equals and hashCode generated over all the components — the recipe automated, the interior discipline still the author’s.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'The record verdict and the with-pattern',
  },
  {
    kind: 'para',
    text: 'Now count what the four rules cost to write by hand: a final class, private final fields, a constructor, accessors, no setters — and then equals and hashCode done right, the same fields both sides, the hash law riding beside. Lesson 3.3 introduced the platform’s answer, and this is where it cashes: a RECORD is the playbook in one line. The components are final; the class is final; there are no setters; and equals and hashCode are generated over all the components — the same fields both sides, for free. One line of declaration does what this lesson spent three sections doing by hand. The recipe is not being discarded; it is being automated — and knowing the recipe is what lets you read what the record actually gives you.',
  },
  {
    kind: 'algorithm',
    title: 'The TripLedger record — the playbook in one line',
    lines: [
      { code: 'public record TripLedger(String trail, int fee,', note: 'the components ARE the state — one line' },
      { code: '                         int seats, int guideFee) {', note: 'final components: the record freezes them' },
      { code: '  public int total() {', note: 'a derived read — no field is written' },
      { code: '    return fee * seats + guideFee;', note: 'the 8.1 arithmetic: 500 × 12 + 2,400 = 8,400' },
      { code: '  }', note: 'the census reads; it never writes' },
      { code: '  public TripLedger withSeats(int newSeats) {', note: 'the with-method — the immutable change' },
      { code: '    return new TripLedger(trail, fee, newSeats, guideFee);', note: 'a fresh ledger, one component different' },
      { code: '  }', note: 'the receiver untouched — change without mutation' },
      { code: '}', note: 'equals and hashCode: generated, all components, free' },
    ],
    note: 'Count what the header replaces from this lesson: a final class (records are final), private final fields (the components), no setters (none are generated), accessors (one per component, free), and the equals and hashCode craft — generated over ALL the components, the same fields both sides, exactly the recipe this lesson wrote by hand. What the record does not replace is rule 4: a record whose component is a mutable List still leaks, because the compiler freezes the reference, not the interior. The playbook is automated; the interior discipline is still the author’s.',
  },
  {
    kind: 'para',
    text: 'The with-method is the immutable change, spelled honestly. A mutable design would edit: a setSeats(14) call, the object’s total quietly becoming something else under every reader holding it. The immutable design returns: withSeats(14) builds a NEW itinerary — same trail, same guide, 14 seats — and hands that back. The arithmetic happens on the fresh object: the trail fee 500 × 14 = 7,000 plus the guide fee 2,400, a total of 9,400. And the original? Untouched — uneditable, in fact — still reading 8,400, so every reader holding it keeps the total it was promised. The change is priced where it happens: one new object, one clear owner of the new state, zero readers surprised. Even the naming keeps the semantics audible — with, a preposition, a new thing with one field different; never set, a verb that would lie about what happens.',
  },
  {
    kind: 'figure',
    caption: 'The with-pattern. The original 8,400 itinerary beside its fresh sibling built by withSeats(14): the same trail and guide, 14 seats, the arithmetic 500 × 14 = 7,000 plus the guide fee 2,400 — a total of 9,400 on a NEW object. The original is never edited; every reader of the old object still sees 8,400.',
    svg: jav82WithSvg(),
  },
  {
    kind: 'algorithm',
    title: 'withSeats on the 8.1 itinerary — the class spelling',
    lines: [
      { code: 'public TripItinerary withSeats(int newSeats) {', note: 'a preposition, not a verb — the functional style' },
      { code: '  return new TripItinerary.Builder(trail)', note: 'the 8.1 builder, cashed: every parameter named' },
      { code: '      .seats(newSeats)', note: 'the one component that changes' },
      { code: '      .guide(guide)', note: 'the rest carried over, unchanged' },
      { code: '      .build();', note: 'a NEW immutable itinerary, returned' },
      { code: '}', note: 'the receiver never ran a line — with is not set' },
    ],
    note: 'On the builder-built itinerary, the with-method is a one-line builder call: the same named-parameter discipline from lesson 8.1, spent on a change instead of a creation. The fresh object carries the arithmetic — the trail fee 500 × 14 = 7,000 plus the guide fee 2,400, the total 9,400 — and the original keeps its 8,400 forever. On the record, the same move is the three-line withSeats above: a new TripLedger with one component different, everything else carried across.',
  },
  {
    kind: 'derivation',
    title: 'The with-pattern arithmetic, read three times',
    statement: 'The original itinerary and its fresh sibling, priced side by side: the change lands on a new object, and the original never runs a line.',
    steps: [
      {
        label: 'The original, built in 8.1',
        formula: '500 \\times 12 + 2400 = 8{,}400',
        explanation: 'Twelve seats on Kalsubai at the trail fee 500, plus the guide fee 2,400 — the builder’s ledger, fixed at construction.',
      },
      {
        label: 'The fresh sibling — withSeats(14)',
        formula: '500 \\times 14 + 2400 = 9{,}400',
        explanation: 'Fourteen seats on the same trail with the same guide: a new object, its own total, computed on frozen fields at its own construction.',
      },
      {
        label: 'The original, re-read',
        formula: '8{,}400',
        explanation: 'No arithmetic runs at all — the object was never written to, so the total it was born with is the total it still reads.',
      },
    ],
    result: 'The with-pattern in one ledger: withSeats(14) returns a fresh 9,400 itinerary, and the original keeps reading 8,400 — the census’s cost row, spent exactly where the change happens.',
  },
  {
    kind: 'formula',
    name: 'The itinerary total (s seats, guide fee 2,400)',
    latex: 'T = 500 \\times s + 2{,}400',
    note: 'The trail fee 500 a seat, plus the guide fee 2,400: s = 12 gives the builder’s 8,400 ledger; s = 14 gives the 9,400 fresh sibling of the with-pattern.',
  },
  {
    kind: 'table',
    caption: 'The with-pattern ledger — the change is a fresh object, and the old total stands.',
    head: ['The itinerary', 'The arithmetic', 'The total reads'],
    rows: [
      ['the original — built in 8.1', 'trail fee 500 × 12 = 6,000, plus the guide fee 2,400', '8,400, forever'],
      ['the fresh sibling — withSeats(14)', 'trail fee 500 × 14 = 7,000, plus the guide fee 2,400', '9,400, a new object'],
      ['the original, re-read after the change', 'no arithmetic — the object never ran a line', 'still 8,400, untouched'],
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The OCA and OCP lens',
    text: 'Three recognitions from this lesson are standing exam material. The equals-law questions: given a broken equals, name the law it breaks — a one-way comparison to another class is symmetry; a subclass adding a component is transitivity; a hash that skips a compared field is the hash law. The exposure find-the-bug: a final field naming a mutable interior, handed out through the getter — the answer is the defensive copy, both doors, copy in and copy out. And the with-pattern trap: a method named with that "changes" one field — the correct reading is a returned fresh object with the original untouched, and the wrong options always include the in-place edit. The recipe, the census, the craft and the pattern — four question families, one lesson.',
  },
  {
    kind: 'para',
    text: 'The chapter’s arc now stands half-built. Lesson 8.1 took the census of the creation doors — the factory’s five wins, the telescoping problem the builder answered, the 8,400 ledger those idioms produced. This lesson promoted the 7.3 verdict into that craft: the recipe that makes objects one-state, the census that prices what that buys, the defensive copies that keep the promise honest when interiors are mutable, the equals and hashCode craft that gives values their sameness, and the record — the whole playbook folded into a line, spending its cost honestly through the with-pattern. What remains is the working professional’s field guide to failure: the pitfalls census, from the null return to the boxed comparison, and the ecosystem around it — the build tools and the test discipline that turn these crafts into shipped software. Lesson 8.3 prices every one of those traps, and the chapter review assembles the whole; chapter 9 receives the synthesis.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The club seals a mutable Trip with the four-rule playbook. Which rule closes the SUBCLASS door — the extension that could behave as if the object’s state had changed?',
        options: [
          'Rule 1 — no setters: with no mutator methods on the class, a subclass has nothing to call.',
          'Rule 2 — all fields final: a subclass cannot reassign a final field, so the door is closed.',
          'Rule 4 — defensive copies: once the interior is copied, any subclass is harmless.',
          'Make every field private — the access-level seal that stops subclassing.',
          'Rule 3 — the class final, or private constructors plus static factories: no subclass can exist.',
        ],
        answer: 4,
        explain: 'Rule 3 is the extension seal: a final class admits no extends clause anywhere in the program, and the alternative spelling — every constructor private, with static factories as the only public door — reaches the same end while leaving the class room to swap implementations behind the factory. The distractors fail on the door itself: Rule 1 removes the write door, but a subclass can still ADD its own mutators and fields; Rule 2 freezes this class’s fields, but a subclass can declare new mutable ones; Rule 4 guards a mutable interior, not the class hierarchy; and private fields hide state from other classes without preventing extension at all — access and inheritance are different doors.',
      },
      {
        q: 'Which row of the benefits census is the honest pair — what immutability buys on the read side, and the cost it prices?',
        options: [
          'Buys thread-safety — provided every reader synchronizes on the object first.',
          'Buys simplicity — until the first setter runs and the state space reopens.',
          'Buys free sharing — because every read returns a fresh defensive copy to the caller.',
          'Buys free sharing — no defensive copies needed on read; the cost: a new object per change.',
          'The cost is zero — the compiler optimizes the fresh object away entirely.',
        ],
        answer: 3,
        explain: 'The census: immutable objects are simple (one state, forever), thread-safe (the 7.3 verdict — no lock anywhere), and freely shared — because no read can change the object, no read needs a guard or a copy; the honest cost is that every change is a fresh object. Option 0 fails because the whole point of the 7.3 verdict is that NO synchronization is owed. Option 1 fails because an immutable class has no setter — the one state cannot reopen. Option 2 fails inside out: free sharing comes precisely from NOT copying on read; a fresh copy per read is the mutable world’s tax. Option 4 fails because the cost is real — the allocation happens, and honest designs price it rather than deny it.',
      },
      {
        q: 'The broken Trip is constructed carrying a mutable List of 3 trails, and a caller who received the List through the getter adds a 4th. What does the census read, and through which door did the change arrive?',
        options: [
          '3 — the add is refused, because the field holding the List is final.',
          '4 — through a legal door: the getter handed out the interior List itself.',
          '4 — through an illegal door: the caller had to use reflection to reach the interior.',
          'An exception — the getter refuses the add at the call site.',
          '4, but only in the caller’s own copy — the Trip still counts 3.',
        ],
        answer: 1,
        explain: 'The getter returned the interior List itself, so the caller’s add mutated the Trip’s own state in place — a perfectly legal call on a perfectly legal reference — and the census now reads 4 where the construction pinned 3. Option 0 fails on the oldest trap: final freezes the REFERENCE — the field will name that one List forever — but the List it names is still mutable, so the add succeeds. Option 2 fails because no break-in happened: the class opened the door itself, which is exactly what makes the exposure bug silent. Option 3 describes the FIXED trip — the frozen interior whose add throws — not the broken one. Option 4 fails because no copy was ever made: the caller held the interior itself, not a snapshot.',
      },
      {
        q: 'Trail overrides equals on the significant fields (name, altitude) — the same fields hashCode hashes. Two separately constructed trails, both Kalsubai at 1,646 metres. What does a.equals(b) return, and why?',
        options: [
          'true — the same significant fields, the same values: one logical value in two objects.',
          'false — equals compares references by default, and these are two heap objects.',
          'false — two separate objects can never agree on their hash codes, so equals must refuse.',
          'true only if both trails were produced by the same factory call.',
          'false — Objects.hash was used for the composite, so the fields cannot match.',
        ],
        answer: 0,
        explain: 'The craft is the rule: equals compares exactly the significant fields, and both trails carry the name Kalsubai and the altitude 1,646 — so a.equals(b) is true: one logical value in two separate objects. Option 1 confuses equals with == — reference comparison is the OPERATOR’s job, and the whole point of overriding equals is to answer logical equality instead. Option 2 inverts the hash law: equal objects MUST have equal hash codes — Objects.hash folds the same fields on both, so the codes agree by construction. Option 3 invents an instance-control condition the craft never states: the fields decide, not the origins — two constructions of the same value are equal. Option 4 fails on pure inversion: Objects.hash is the composite that KEEPS the pair consistent with equals, not a refusal mechanism.',
      },
      {
        q: 'The 8,400 itinerary — the trail fee 500 a seat, the guide fee 2,400 — receives the call withSeats(14). What comes back, and what does the original object read afterwards?',
        options: [
          'The same itinerary, edited in place to a 9,400 total.',
          'A fresh 9,400 itinerary — and the original now reads 9,400 as well.',
          'A fresh itinerary totalling 500 × 14 + 2,400 = 9,400 — the original still reads 8,400.',
          'The same itinerary with 14 seats, its total still 8,400 until a rebuild runs.',
          'A builder object — the itinerary must be built again before any total exists.',
        ],
        answer: 2,
        explain: 'The with-pattern is the immutable change: withSeats(14) returns a NEW itinerary — the arithmetic 500 × 14 = 7,000 plus the guide fee 2,400, a total of 9,400 — and the receiver is never touched, so the original still reads 8,400. Option 0 fails because an immutable object has no write door: no edit, no setter, no in-place anything. Option 1 fails on the second half: the original object keeps its constructed total, and every reader holding it keeps the 8,400 they were promised. Option 3 fails twice over — the seats change only on the fresh object, and that object’s total is 9,400 the moment it is built, with no rebuild debt. Option 4 confuses the doors: the builder was 8.1’s creation door; withSeats is the change door, and it returns a finished itinerary directly.',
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
            q: 'The four seals, recited. The club’s first Trip draft had: a setSeats method, reassignable fields, an open extends clause, and a mutable ArrayList of trails stored as-is at construction. State the four rules of the immutability playbook in the pinned order, and for each rule name the one thing it removes.',
            solution: [
              'Take the draft door by door, in the playbook’s pinned order: the write door, the reassignment door, the subclass door, and the leak.',
              'So, Rule 1 — no setters: it removes the write door. setSeats has no replacement in the sealed design; a change becomes a with-method that returns a fresh object, never an edit of this one.',
              'Now, Rule 2 — all fields final: it removes reassignment. Once the constructor ends, no field of the Trip can be assigned again; the refusal is the compiler’s, at compile time, not a runtime discipline.',
              'Check Rule 3 — the class final, or private constructors plus factories: it removes the subclass door. No extends Trip can exist, so no subclass can add state or override behaviour to pretend the object changed.',
              'Hence Rule 4 — defensive copies for any mutable interior: it removes the leak. The ArrayList is copied in at the constructor and never handed out raw; the caller holds a value, never the interior.',
            ],
            answer: 'Rule 1 removes the write door, Rule 2 removes reassignment, Rule 3 removes the subclass door, Rule 4 removes the leak — four doors closed, one state forever.',
          },
          {
            q: 'The exposure census. A Trip is constructed carrying the committee’s three-trail List — Kalsubai 1,646, Harishchandragad 1,422, Rajgad 1,318, the 4,386-metre season — and the broken getter hands out the interior List itself. A caller adds a fourth trail. What does the census read now, through which door did the change arrive, and what changes once the getter returns a frozen unmodifiable List instead?',
            figures: [
              {
                caption: 'The copy-in, copy-out bench: the caller’s mutable List meets a wall at the constructor, the interior is frozen unmodifiable, and the frozen value is all any reader ever receives.',
                svg: jav82CopySvg(),
              },
            ],
            solution: [
              'Take the construction first: the Trip is built with the three-trail List — 1,646 + 1,422 + 1,318 = 4,386 metres — and the construction pins 3 trails.',
              'So, the caller receives the interior List itself through the getter — no copy, no view, the actual object — and calls add with a fourth trail.',
              'Now, the census reads 4: the add mutated the Trip’s own interior, and the count disagrees with the construction. The change arrived through a legal door — the class’s own getter — which is what makes it a corruption rather than a break-in.',
              'Check the fix at the getter: it returns an unmodifiable List — the List.of family’s freeze, List.copyOf in the collection spelling. The caller’s add is refused with an exception, at the call site, in the caller’s own stack.',
              'Hence both doors guarded: the constructor also copies IN, so the caller’s original List and the Trip’s interior are separate objects. The census reads 3 forever — and the loud exception is the price of honesty, preferred over the silent 4 every time.',
            ],
            answer: 'The broken Trip counts 4 where the construction pinned 3, the change arriving through the legal getter; the frozen getter turns the silent corruption into a loud refusal, and copying in at the constructor makes the interior unreachable — both doors guarded.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The census priced on the ledger. The Kalsubai itinerary from 8.1 — the trail fee 500 a seat, the guide fee 2,400 — was built with 12 seats and totalled 8,400. Asha, Bala and Chetan each hold the same immutable itinerary object and read its total from three different threads. What does each reader see, what synchronization does the design owe them, and what does the census price when the seats change to 14?',
            solution: [
              'Take the arithmetic first: the trail fee 500 × 12 seats = 6,000, plus the guide fee 2,400 — the total 8,400, fixed at construction.',
              'So, all three readers see 8,400: the object has one state, the state it was born in, and no thread can change it — there is no setter, no mutable field, no door.',
              'Now, the synchronization owed: none at all. This is the 7.3 verdict cashed — an object that cannot change cannot be corrupted by concurrent access, and every publication door works without a lock.',
              'Check the cost row: changing to 14 seats cannot edit the object — the immutable change is a fresh sibling, built by withSeats(14): 500 × 14 = 7,000, plus 2,400, a total of 9,400 on a new object.',
              'Hence the census closes: SIMPLE — one state, forever, all three readers reading 8,400; THREAD-SAFE — no lock, the 7.3 proof; FREELY SHARED — each read hands out a value, no defensive copy; and the cost priced honestly — a new object per change.',
            ],
            answer: 'Each reader sees 8,400 with no synchronization owed; the 14-seat change is a fresh 9,400 sibling, the original untouched.',
          },
          {
            q: 'The equals walk. Trail carries (name, altitude) as its significant fields. Two trails are built separately — one by the constructor, one by Trail.of — both Kalsubai at 1,646 metres. Write the equals and hashCode pair by the recipe, then check the five laws and the hash law on the pair, and say what the HashSet census reports when both are added.',
            figures: [
              {
                caption: 'The equals-craft plate: two separately built Kalsubai 1,646 trails, one logical value — the same significant fields on both sides, Objects.hash for the composite, and the hash law that keeps the HashSet honest.',
                svg: jav82EqualsSvg(),
              },
            ],
            solution: [
              'Take the recipe in one breath: the SAME fields both sides, Objects.hash for the composite, getClass for the strict door.',
              'So, the pair: equals returns false unless the other object is non-null and of the same runtime class, then compares name with equals and altitude with ==; hashCode returns Objects.hash(name, altitude) — the same two fields, the 31-based composite.',
              'Now, the two Kalsubai 1,646 trails: reflexive — each equals itself; symmetric — a.equals(b) and b.equals(a) both true; transitive — any third Kalsubai 1,646 joins the chain; non-null — neither equals the absent trail; and the answer is consistent because the fields are final, so the answer cannot change.',
              'Check the hash law: the two trails are equal, so their hash codes are equal — Objects.hash folds the same fields on both, so the codes agree by construction.',
              'Hence the HashSet census: the second trail hashes to the same bucket, equals confirms it, and the set reports "already present" — one Kalsubai in the census, not two. The ride is the 3.2 proof: the hash law finds the bucket, equals confirms the value.',
            ],
            answer: 'a.equals(b) is true — one logical value in two objects; all five laws hold, the hash law holds, and the HashSet census holds one Kalsubai, not two.',
          },
          {
            q: 'The record verdict. Rewrite the itinerary ledger as a record — TripLedger, with components trail, fee, seats and guideFee, a derived total, and a withSeats method. Which rules of the playbook does the record give free, and which rule is still yours to enforce? Build TripLedger with Kalsubai, fee 500, 12 seats, guide fee 2,400 — and state the total.',
            solution: [
              'Take the record declaration: the components trail, fee, seats and guideFee are declared once, and the record does the rest mechanically.',
              'So, the free rules: the components are final fields — Rule 2 free; there are no setters — Rule 1 free; the record is final — Rule 3 free; and equals and hashCode are generated over all the components, the same fields both sides — the 3.2 craft free.',
              'Now, the rule that is still yours: Rule 4. A record whose component is a mutable List still leaks — the compiler freezes the reference, not the interior. The interior discipline stays with the author.',
              'Check the arithmetic: total is the derived read — fee × seats + guideFee = 500 × 12 + 2,400 = 8,400 on frozen fields.',
              'Hence the verdict: the record is the playbook in one line — Rules 1 through 3 and the equals craft automated, the total reading 8,400, and the fourth seal still the author’s own.',
            ],
            answer: 'Rules 1-3 and the equals/hashCode craft come free; Rule 4 — the interior discipline — remains the author’s; the total reads 8,400.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Find the bug — the exam walk. A colleague submits a final class TripPlan with a final field carrying a mutable List of the three pinned trails, a constructor that stores the argument List as-is, and a getter that returns the field directly. The construction pinned 3; a season later the census reads 4. Name both doors the corruption used, write the one-line fix for each, and say what the caller now meets instead of silence.',
            solution: [
              'Take the symptoms first: the class is final and the field is final — three seals look closed — yet the census reads 4 where the construction pinned 3. The bug must live in the one rule not visible in the class header.',
              'So, door one — the constructor: the argument List was stored as-is, so the caller kept a live reference to the interior and could add a fourth trail after construction, from outside the class, legally.',
              'Now, door two — the getter: it returns the field directly, so every caller receives the interior itself, and any add anywhere mutates the plan’s own state. Both doors are the exposure bug; the corruption arrived through legal doors, which is why it was silent.',
              'Check the fixes: at the constructor, copy IN — List.copyOf(source) — so the interior is a fresh frozen object the caller cannot reach; at the getter, hand out the frozen interior — or a copy out — never the raw field.',
              'Hence what the caller meets instead of silence: the add on the unmodifiable List is refused with an exception, at the call site — the loud refusal. The census reads 3 forever, and the bug family is named for the exam: a final field naming a mutable interior, exposed through both doors.',
            ],
            answer: 'The constructor stored the caller’s List and the getter returned the interior — both doors; the fixes are copy in (List.copyOf at the constructor) and the frozen interior at the getter, and the caller now meets a loud exception instead of a silent 4.',
          },
          {
            q: 'The with-chain. The original itinerary — the 8,400 ledger — receives two calls in sequence: first withSeats(14), and then, on the fresh result, withSeats(12). State the total of each object after both calls, what the original reads, and what a generated equals — over trail, seats and guide — would say about the original and the final object.',
            solution: [
              'Take the original: the trail fee 500 × 12 seats = 6,000, plus the guide fee 2,400 — the total 8,400, one state, forever.',
              'So, the first call: withSeats(14) returns a NEW itinerary — 500 × 14 = 7,000, plus 2,400, a total of 9,400. The original is not edited; it still reads 8,400.',
              'Now, the second call, on the fresh object: withSeats(12) returns another new itinerary — 500 × 12 = 6,000, plus 2,400, back to 8,400 — a sibling of the original in every component: the same trail, the same seats, the same guide.',
              'Check the census after both calls: three objects exist — the original at 8,400, the 14-seat sibling at 9,400, and the final 12-seat sibling at 8,400 — and no call changed any object that already existed.',
              'Hence the equals question: a generated equals over the components compares the original and the final sibling — the same trail Kalsubai, the same 12 seats, the same guide Asha — and returns true: one logical value in two objects, different heap addresses, one itinerary. That is the with-pattern’s whole honesty: change without mutation, history without corruption.',
            ],
            answer: 'After both calls the objects read 8,400, 9,400 and 8,400; the original never changed; and a generated equals says the original and the final sibling are one logical value — true.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 83 part part-jav83-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE PITFALLS TABLE: six traps on the left rail,     */
/* six fixes on the right — the bench this lesson returns to, every    */
/* row a door left open and the same door named and closed.            */
/* ------------------------------------------------------------------ */

function jav83PitfallsSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 472" role="img" aria-label="The pitfalls table, drawn as a bench — six traps on the left rail, six fixes on the right. Row 1: find hands back null, check it or crash; the fix is the Optional door, absence visible in the type. Row 2: the 0-row roster returned as null, the empty answer dressed as an error; the fix is the empty list, 0 rows, the for-each rides clean. Row 3: == on two boxes, references compared, not values; the fix is equals for boxes, == stays with the primitives. Row 4: String += in a loop, the growing buffer re-copied each append; the fix is the StringBuilder, one buffer, appends, linear. Row 5: double for the rupee ledger, 0.1 + 0.2 = 0.30000000000000004; the fix is the integer ledger, paise or whole rupees. Row 6: varargs on the hot path, a hidden array on every call; the fix is plain overloadings, the array only past the fixed arities. Bottom law: every trap is a door left open — every fix is the door named and closed.">`)
  parts.push(`<defs><marker id="jav83aArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the pitfalls bench — six traps, six fixes</text>`)
  parts.push(`<text x="199" y="54" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#dc2626">THE TRAP</text>`)
  parts.push(`<text x="601" y="54" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#059669">THE FIX</text>`)
  const rows = [
    { trap: 'the null return', tsub: 'find hands back null — check it or crash', fix: 'the Optional door', fsub: 'absence visible in the type' },
    { trap: 'null for the 0-row roster', tsub: 'the empty answer dressed as an error', fix: 'the empty list', fsub: '0 rows — the for-each rides clean' },
    { trap: '== on two boxes', tsub: 'references compared, not values', fix: 'equals for boxes', fsub: '== stays with the primitives' },
    { trap: 'String += in a loop', tsub: 'the growing buffer re-copied each append', fix: 'the StringBuilder', fsub: 'one buffer — appends, linear' },
    { trap: 'double for the rupee ledger', tsub: '0.1 + 0.2 = 0.30000000000000004', fix: 'the integer ledger', fsub: 'paise or whole rupees' },
    { trap: 'varargs on the hot path', tsub: 'a hidden array on every call', fix: 'plain overloadings', fsub: 'the array only past the fixed arities' },
  ]
  for (let i = 0; i < rows.length; i++) {
    const y = 66 + i * 54
    parts.push(`<rect x="24" y="${y}" width="350" height="48" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>`)
    parts.push(`<text x="199" y="${y + 21}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">${rows[i].trap}</text>`)
    parts.push(`<text x="199" y="${y + 38}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${rows[i].tsub}</text>`)
    parts.push(`<line x1="378" y1="${y + 24}" x2="420" y2="${y + 24}" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav83aArrow)"/>`)
    parts.push(`<rect x="426" y="${y}" width="350" height="48" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
    parts.push(`<text x="601" y="${y + 21}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">${rows[i].fix}</text>`)
    parts.push(`<text x="601" y="${y + 38}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${rows[i].fsub}</text>`)
  }
  parts.push(`<rect x="24" y="400" width="752" height="58" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="424" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">every trap is a door left open — every fix is the door named and closed</text>`)
  parts.push(`<text x="400" y="446" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">recognise the trap · name the fix · the census this lesson keeps</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks83a: Block[] = [
  {
    kind: 'heading',
    text: 'The traps that survive code review',
  },
  {
    kind: 'para',
    text: 'The club’s two previous lessons walked the creation craft and the immutability playbook; this one walks the graveyard. Lesson 8.1 priced the doors a professional opens — the static factory, the builder, the private constructor on the utility class — and lesson 8.2 sealed the objects that come out of them. But a program can be built through the finest doors and still betray its author, because the worst traps are not design failures at all: they are small, plausible lines that compile, pass the demo and survive code review, season after season. This lesson collects the six the craft has priced — the pitfalls census — and pins one fix to each, because a trap you can recognise in a single line is a trap you will never write.',
  },
  {
    kind: 'para',
    text: 'A pitfall, in this book’s sense, is a door left open where the compiler sees a wall. The null return compiles; the boxed comparison compiles; the concatenated loop compiles and even runs quickly on five rows, so the roster review passes it every year. What makes each a pitfall is that the failure is deferred — it fires in the missing case, in the thousandth row, in the caller who joined the club after the review was signed. The census discipline is therefore recognition first and repair second: name the trap, name the one-line fix, and keep both in the same breath. And because a working professional meets these traps inside a living toolchain rather than a blank editor, the lesson closes with the ecosystem tour — the two standard build doors and the one standard test frame the whole Java world shares.',
  },
  {
    kind: 'figure',
    caption: 'The pitfalls table drawn as a bench: six traps on the left rail, six fixes on the right, one row per trap. The null return answers the Optional door; the 0-row roster returned as null answers the empty list; == on two boxes answers equals; the String built by += inside a loop answers the StringBuilder; the double rupee ledger answers the integer ledger; the varargs hot path answers plain overloadings. The bottom strip carries the law: every trap is a door left open — every fix is the door named and closed.',
    svg: jav83PitfallsSvg(),
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why a census and not a lecture',
    text: 'Each of these six traps has already walked through this book in costume. The null return was chapter 3’s NullPointerException, waiting in a caller who forgot the check; the cache behind the boxed comparison was lesson 8.1’s Integer surprise; the float echo was chapter 2’s honest confession about binary fractions. Collecting them adds no new material — it shows the same material as traps, the way a doctor sees symptoms, and that shift of view is the skill. The exam registers test exactly this view: the boxed comparison and the null-versus-empty recognition are standing OCA and OCP questions, and every one of them is a row of this bench.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Pitfalls census',
        def: 'The six recurring traps this lesson prices — the null return, the null-for-empty collection, the boxed comparison, the quadratic concatenation, the float exactness, the hidden varargs array — each pinned to its one-line fix.',
      },
      {
        term: 'Null-return pitfall',
        def: 'A find-style method that returns null for the missing case, forcing every caller to remember a check the type system cannot see; the one forgotten check is the crash.',
      },
      {
        term: 'Empty collection (the fix)',
        def: 'The 0-row list a collection method returns when nothing matches — a real object the for-each walks zero times, never a null the caller must remember.',
      },
      {
        term: 'Boxed-comparison pitfall',
        def: 'Using == on boxed types, which compares references: two boxed 200s print false because both are fresh objects, and two boxed 100s print true only because the cache shares one object.',
      },
      {
        term: 'Quadratic concatenation',
        def: 'Building one String with += inside a loop, re-copying the growing buffer at every append — the cost grows with the square of the appends; the StringBuilder is the linear answer.',
      },
      {
        term: 'Float exactness',
        def: 'The binary-fraction honesty of chapter 2: float and double approximate, so 0.1 + 0.2 prints 0.30000000000000004, and money must be priced in integers.',
      },
      {
        term: 'Hidden varargs array',
        def: 'The array the compiler allocates and fills behind every varargs call — even the call with no arguments — which is why the performance-critical path avoids the varargs door.',
      },
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 1. Match each of the six traps to its fix — cold, before reading further',
    steps: [
      'Take the six traps in census order, worded as the lines that cause them: a find that hands back null for the missing case; a collection method that returns null when the answer is empty; the == between two boxed values; the += that builds one String inside a loop; the double that prices a rupee ledger; the varargs parameter parked on the performance-critical path.',
      'So, pair the first two — both are absence handled the wrong way. The single missing value answers through the Optional door of 6.3, the box that carries the absence in the type; the empty collection answers as the empty list, never null, because the caller’s for-each rides 0 rows cleanly and no special case exists.',
      'Now, pair the middle two — both are operator misuse. The == on boxes compares references, so the fix is equals for boxes with == reserved for primitives; the += in a loop re-copies the growing buffer at every append, so the fix is the StringBuilder, one buffer appended to linearly.',
      'Check the last two — both are the wrong tool for the number or the call. The double ledger answers 0.1 + 0.2 with 0.30000000000000004, so the fix is the integer ledger, paise or whole rupees; the varargs on the hot path hides an array allocation inside every call, so the fix is plain overloadings for the common arities.',
      'Hence the bench of the figure, left rail to right: six doors left open, six doors closed — and the rest of the lesson opens each door in turn to price the damage and the repair.',
    ],
    answer: 'The six pairings: null return → the Optional door; empty collection → the empty list, never null; == on boxes → equals; += in a loop → the StringBuilder; double for money → the integer ledger; varargs on the hot path → plain overloadings.',
  },
  {
    kind: 'heading',
    text: 'The null return and the empty census',
  },
  {
    kind: 'para',
    text: 'Begin with the trap that has crashed more programs in this book than any other. The club’s roster tool needs a find — the first member from a given city — and the obvious draft returns null when the city is missing from the roster. The draft is short, readable and wrong: it hands every caller a live grenade and calls the handoff a return value. The city that exists makes the demo shine, and the city that does not exist makes the program die.',
  },
  {
    kind: 'algorithm',
    title: 'The null-returning find — the obvious draft, and the crash it hands forward',
    lines: [
      { code: 'static Member findByCity(List<Member> roster, String city) {', note: 'the return type says Member — and hides the null' },
      { code: '  for (Member m : roster) {', note: 'the roster walk, in roster order' },
      { code: '    if (m.city().equals(city)) {', note: 'the city component against the ask' },
      { code: '      return m;', note: 'the found case — an honest member' },
      { code: '    }', note: 'no else — the missing case falls through' },
      { code: '  }', note: 'the walk ends with nothing found' },
      { code: '  return null;', note: 'THE TRAP — every caller must remember this line' },
      { code: '}', note: 'the method compiles; the danger does not show in it' },
      { code: '', note: 'a caller, six months later:' },
      { code: 'Member found = findByCity(roster, "Mumbai");', note: 'no member is from Mumbai — the null comes home' },
      { code: 'System.out.println(found.name());', note: 'the 3.3 NPE — the forgotten check, cashed' },
    ],
    note: 'The draft is honest about the found case and treacherous about the missing one. Nothing in the signature, the body or the compiler warns the caller: the type says Member, and null is not a Member — it is a reference to nothing wearing the type as a mask.',
  },
  {
    kind: 'para',
    text: 'Walk the anatomy of the trap, because the census prices it precisely. Every caller of the null-returning find must write the check — that the result is not nothing — before touching it, and the check is a convention, not a law: the compiler enforces nothing, the review forgets, and the demo never visits the missing case. The failure is deferred to the least prepared caller, months later, in production. That is chapter 3’s NullPointerException reborn as a design decision: the crash was not an accident of carelessness but a consequence of a return contract the type system could not see.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Null is not a value of the domain',
    text: 'The null return pretends that absence is a member-shaped value. It is not: it is a reference to nothing, and the type system will never remind the caller to treat it specially. The census verdict is blunt — a method that returns null for the missing case has not handled the case; it has delegated a crash to a stranger, one caller at a time. The fix is never “document the null carefully”; the fix is a return type that makes the absence impossible to ignore.',
  },
  {
    kind: 'para',
    text: 'That fix already exists, and lesson 6.3 built it. Return an Optional of Member — a box that either holds the found member or is empty — and the absence becomes visible in the type itself. The found case rides Optional.of, the missing case rides Optional.empty, and the caller must open the box before touching anything inside it. The opening is the 6.3 consumption census: orElse hands a fallback, orElseThrow names the exception door, ifPresent rides the presence. The caller cannot forget what the type forces them to handle — the emptiness is carried in the declaration, exactly where the compiler looks.',
  },
  {
    kind: 'algorithm',
    title: 'The same find through the Optional door — absence carried in the type',
    lines: [
      { code: 'static Optional<Member> findByCity(List<Member> roster, String city) {', note: 'the return type now says it: a box, maybe empty' },
      { code: '  for (Member m : roster) {', note: 'the same walk, in roster order' },
      { code: '    if (m.city().equals(city)) {', note: 'the same city component' },
      { code: '      return Optional.of(m);', note: 'the found case — the box holds the member' },
      { code: '    }', note: 'the missing case still falls through' },
      { code: '  }', note: 'and now it cannot hide' },
      { code: '  return Optional.empty();', note: 'THE FIX — the empty box, a real object, never null' },
      { code: '}', note: 'the signature and the behaviour agree at last' },
      { code: '', note: 'the same caller, honestly written:' },
      { code: 'Optional<Member> found = findByCity(roster, "Mumbai");', note: 'the box is typed — the emptiness is visible' },
      { code: 'System.out.println(found.orElseThrow().name());', note: 'the caller NAMES the door — 6.3’s exception exit' },
    ],
    note: 'Nothing about the search changed — the walk, the comparison, the roster order are identical. What changed is the contract: the caller who once forgot the check is now forced through the box, and the caller who genuinely wants the exception names it in the open. Absence has moved from a convention into the type.',
  },
  {
    kind: 'table',
    caption: 'The null return and the Optional door — the same search, two contracts, and what becomes of the forgotten check.',
    head: ['The door', 'The return when absent', 'The caller must', 'The forgotten check'],
    rows: [
      ['the null return', 'null — a reference to nothing wearing the type', 'remember the null check — every caller, every call, forever', 'the 3.3 NPE — the crash the type never warned about'],
      ['the Optional door', 'Optional.empty() — the empty box, a real object', 'open the box through the 6.3 census — orElse, orElseThrow, ifPresent', 'cannot happen — the emptiness is carried in the type'],
    ],
  },
  {
    kind: 'para',
    text: 'Now the sibling trap, which hides one door down. When a method’s answer is a collection — every member of a given tier, say — the same instinct produces the same bug: return null when nothing matches. The census verdict is even simpler here, because the fix costs nothing: return the empty collection, never null. The empty roster is a 0-row list — a real, honest object of exactly the type promised — and it is the correct answer to the question that was actually asked.',
  },
  {
    kind: 'algorithm',
    title: 'The collection census — the empty list is the honest empty answer',
    lines: [
      { code: 'static List<Member> guidesIn(List<Member> roster) {', note: 'the return type is a List of Member — plural by design' },
      { code: '  List<Member> guides = new ArrayList<>();', note: 'the collector starts empty — that is fine' },
      { code: '  for (Member m : roster) {', note: 'the roster walk' },
      { code: "    if (m.tier() == 'G') {", note: 'the guide tier — the letter from the roster table' },
      { code: '      guides.add(m);', note: 'each match lands in the collector' },
      { code: '    }', note: 'no matches — the collector simply stays empty' },
      { code: '  }', note: 'the walk ends' },
      { code: '  return guides;', note: 'THE FIX — a 0-row list out, never null' },
      { code: '}', note: 'the absent guides and the present guides take one path' },
      { code: '', note: 'and the caller:' },
      { code: 'for (Member g : guidesIn(roster)) {', note: 'rides the 0-row list in zero iterations' },
      { code: '  System.out.println(g.name());', note: 'never reached on the empty walk — and that is correct' },
      { code: '}', note: 'the same loop serves 0 rows and every row' },
    ],
    note: 'The collector that happens to end empty is the answer, not a failure: a roster with no guides reports no guides, as a 0-row list. If the measurement ever says the empty allocation costs, the library hands back a shared immutable 0-row list — Collections.emptyList() — an optimisation the ground prices as seldom needed; List.of() from 8.2 is the same door.',
  },
  {
    kind: 'para',
    text: 'Notice what the empty list does to the caller’s code: nothing, and that is the point. The for-each over 0 rows runs zero iterations — no crash, no special case, no check — and the loop written for a full roster serves an empty one unchanged. Contrast the null return, where every caller pays the check on every call, forever, to protect against the one season the answer comes back empty. The empty list is a value in the domain; null is a landmine dressed as one. That is the whole census: the empty answer is returned, never thrown away.',
  },
  {
    kind: 'para',
    text: 'The two absence doors now stand side by side, and the discipline is to choose by the shape of the answer. A single value that may be missing — the first member from a city — rides the Optional box, because one box names one absence. A collection that may hold nothing — the guides, the trekkers, the sign-ups — rides the empty collection, because the 0-row list already says everything the caller needs. The traps that remain need no missing case at all: a comparison, a loop and a ledger that all fail with perfectly good input, and the census turns to them next.',
  },
]

// ---------------------------------------------------------------------------
// seat 83 part part-jav83-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE BUILD DOORS: Maven's pom.xml beside Gradle's    */
/* build.gradle, and beneath them the dependency coordinates — the     */
/* group / artifact / version triple that names every library.        */
/* ------------------------------------------------------------------ */

function jav83BuildSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 440" role="img" aria-label="The build census — the two standard doors. Left door, Maven, born 2004: the pom.xml, one project file; convention over configuration — the fixed layout the convention assumes; the sources, the tests and the target all in the agreed places. Right door, Gradle, born 2012: the build.gradle, the build script; incremental builds — re-run only what changed; the Kotlin / Groovy DSL — the build described in code. Beneath the doors, the dependency coordinates: group, who made it; artifact, what it is; version, which release — the triple that names every library. Bottom law: Maven 2004, Gradle 2012 — the two standard doors, and the triple that names every dependency.">`)
  parts.push(`<defs><marker id="jav83bArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the build census — the two standard doors</text>`)
  // the Maven door
  parts.push(`<rect x="24" y="46" width="360" height="232" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="170" y="78" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#1e293b">Maven</text>`)
  parts.push(`<rect x="288" y="58" width="72" height="24" rx="12" fill="#2563eb"/>`)
  parts.push(`<text x="324" y="75" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">2004</text>`)
  parts.push(`<text x="204" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">the pom.xml — one project file</text>`)
  parts.push(`<text x="204" y="138" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">convention over configuration —</text>`)
  parts.push(`<text x="204" y="162" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the fixed layout the convention assumes:</text>`)
  parts.push(`<text x="204" y="186" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the sources, the tests, the target —</text>`)
  parts.push(`<text x="204" y="210" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">all in the agreed places</text>`)
  // the Gradle door
  parts.push(`<rect x="416" y="46" width="360" height="232" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="562" y="78" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#1e293b">Gradle</text>`)
  parts.push(`<rect x="680" y="58" width="72" height="24" rx="12" fill="#7c3aed"/>`)
  parts.push(`<text x="716" y="75" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">2012</text>`)
  parts.push(`<text x="596" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">the build.gradle — the build script</text>`)
  parts.push(`<text x="596" y="138" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">incremental builds —</text>`)
  parts.push(`<text x="596" y="162" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">re-run only what changed</text>`)
  parts.push(`<text x="596" y="186" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the Kotlin / Groovy DSL —</text>`)
  parts.push(`<text x="596" y="210" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the build described in code</text>`)
  // the dependency coordinates triple
  const plates = [
    { x: 115, t: 'group', s: 'who made it' },
    { x: 315, t: 'artifact', s: 'what it is' },
    { x: 515, t: 'version', s: 'which release' },
  ]
  for (const p of plates) {
    parts.push(`<rect x="${p.x}" y="298" width="170" height="46" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`)
    parts.push(`<text x="${p.x + 85}" y="318" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">${p.t}</text>`)
    parts.push(`<text x="${p.x + 85}" y="336" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${p.s}</text>`)
  }
  parts.push(`<line x1="285" y1="321" x2="313" y2="321" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav83bArrow)"/>`)
  parts.push(`<line x1="485" y1="321" x2="513" y2="321" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav83bArrow)"/>`)
  parts.push(`<text x="400" y="368" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the dependency coordinates — the group / artifact / version triple, one address for every library</text>`)
  parts.push(`<rect x="24" y="384" width="752" height="44" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="411" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">Maven 2004 · Gradle 2012 — the two standard doors, and the triple that names every dependency</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks83b: Block[] = [
  {
    kind: 'heading',
    text: 'Boxes, buffers and binary fractions',
  },
  {
    kind: 'para',
    text: 'The first three traps of the bench all wear the same disguise: they look like arithmetic. A comparison, an append and a sum — the most innocent operations in the language — and each one betrays. The census walks them in the order the club met them, starting with the trap that the 8.1 cache planted and the exam registers harvest every year. Each gets the same treatment: the line that looks right, the output that is wrong, and the one-word fix that makes it right.',
  },
  {
    kind: 'algorithm',
    title: 'The comparison rehearsal — references, not values',
    lines: [
      { code: 'Integer feeA = 200;', note: 'autoboxing — a fresh box around 200' },
      { code: 'Integer feeB = 200;', note: 'another box — 200 is outside the cache' },
      { code: 'System.out.println(feeA == feeB);', note: 'prints false — two references, two objects' },
      { code: 'System.out.println(feeA.equals(feeB));', note: 'prints true — equals compares the values' },
      { code: '', note: 'and the same walk one octave lower:' },
      { code: 'Integer seatsA = 100;', note: 'autoboxing — 100 is inside the cache' },
      { code: 'Integer seatsB = 100;', note: 'the SAME cached object comes back' },
      { code: 'System.out.println(seatsA == seatsB);', note: 'prints true — one object, two references' },
    ],
    note: 'The four comparisons are the exam classic: the same operator, the same shapes, opposite verdicts — and the whole difference is the cache from 8.1. Nothing about the values changed between the octaves; what changed is which values the cache shares.',
  },
  {
    kind: 'table',
    caption: 'The comparison rehearsal, output row by row — the cache decides before the operator does.',
    head: ['The comparison', 'Prints', 'Why'],
    rows: [
      ['two boxed 200s with ==', 'false', '200 sits outside the cache — two fresh objects, two references'],
      ['the same two with equals', 'true', 'equals compares values — 200 is 200, wherever the objects sit'],
      ['two boxed 100s with ==', 'true', '100 sits inside the cache (−128 to 127) — one object, two references'],
      ['the same two with equals', 'true', 'the values again — equals is honest whatever the cache does'],
    ],
  },
  {
    kind: 'para',
    text: 'Here is the mechanism, and it is 8.1’s pin walked forward. The == operator, applied to two objects, compares references — it asks whether the two variables name the same object, never what the objects hold. Autoboxing routes Integer creation through the factory that caches the small values, −128 to 127, serving the one shared object for each; so both 100 variables name that one cached box, and == says true. The 200s live outside the cache, so each assignment builds a fresh box, and == says false — two honest objects, honestly distinct. The comparison never looked at the values at all.',
  },
  {
    kind: 'para',
    text: 'The honest rules are two, and the census pins them as a pair. The == operator belongs to the primitives — the value world of chapter 2, where 200 is 200 and there is no identity to confuse. Boxes compare through equals, which reads the value inside; that is true for Integer, and the same law guards every boxed type the same way. One refinement keeps the trap honest: a box met with a primitive in == is unboxed to a value comparison, so the trap fires only between two boxes — which is exactly where the code looks most innocent.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The OCA/OCP register: predict the print',
    text: 'The standing exam item hands you the four-line rehearsal — two boxed 200s compared, two boxed 100s compared — and asks for the output. The answer turns entirely on the cache: false, then true, and the explanation must name the reference comparison and the −128 to 127 range to earn the mark. The companion recognition question gives you a broken sort or a broken filter built on a boxed == and asks for the fix; the answer is equals, always equals, for boxes. Both questions are rows of this bench, and both are decided by facts this chapter has already pinned.',
  },
  {
    kind: 'para',
    text: 'The second arithmetic-looking trap builds a report. The club’s season summary needs one String holding every sign-up row, and the obvious draft appends with += inside a loop — five hundred lines in the demo, five thousand by the season’s end. The draft looks harmless because a String is immutable, the 8.2 verdict, and the immutability is exactly the cost: an += cannot extend anything, so it builds a fresh String, copies everything collected so far into it, and writes the new row at the end. Every append re-houses the whole report.',
  },
  {
    kind: 'algorithm',
    title: 'Two report builders — the quadratic draft and the linear answer',
    lines: [
      { code: '// the draft — each += copies the whole buffer so far', note: 'looks right, costs wrong' },
      { code: 'String report = "";', note: 'the report starts as the empty String' },
      { code: 'for (int i = 0; i < 5000; i++) {', note: '5,000 rows by the season’s end' },
      { code: '  report += row(i);', note: '5,000 fresh Strings — the growing buffer re-copied each time' },
      { code: '}', note: 'the loop compiles; the budget does not' },
      { code: '', note: 'and the answer:' },
      { code: 'StringBuilder b = new StringBuilder();', note: 'ONE growable buffer, born once' },
      { code: 'for (int i = 0; i < 5000; i++) {', note: 'the same 5,000 rows' },
      { code: '  b.append(row(i));', note: 'the row lands at the end — nothing re-copied' },
      { code: '}', note: 'each row written once, in place' },
      { code: 'String report = b.toString();', note: 'one honest copy at the very end' },
    ],
    note: 'The two loops say the same thing to the reader and different things to the machine: the draft re-copies the growing buffer at every append, the builder writes each row exactly once. The census prices the difference below.',
  },
  {
    kind: 'derivation',
    title: 'The copy census of the 5,000-append report',
    statement: 'The draft builds the 5,000-row report with += inside a loop. Price the line-copies each version pays.',
    steps: [
      {
        label: 'Count the state after each append',
        formula: 'i',
        explanation: 'After i appends the report String holds i rows — the buffer grows by one row per append, from the empty String upward.',
      },
      {
        label: 'Price one += append',
        formula: '\\text{copies at step } i = i',
        explanation: 'A String is immutable — 8.2’s verdict — so the += cannot extend anything: it builds a fresh String, copying all i rows already collected and then writing the new one.',
      },
      {
        label: 'Sum over all 5,000 appends',
        formula: '0 + 1 + 2 + \\cdots + 4999',
        explanation: 'The first append copies 0 rows, the second copies 1, the last copies 4,999 — an arithmetic series with one term per append.',
      },
      {
        label: 'Close the series',
        formula: '\\frac{4999 \\times 5000}{2} = 12497500',
        explanation: 'The Gaussian pairing: 5,000 terms averaging 2,499.5 — 12,497,500 line-copies in total for the draft.',
      },
      {
        label: 'Price the builder',
        formula: '5000',
        explanation: 'The StringBuilder keeps one growable buffer; every append writes its row at the end and copies nothing — 5,000 line-writes, then one final copy out at toString.',
      },
    ],
    result: 'The += draft pays 12,497,500 line-copies where the builder pays 5,000 line-writes — about 2,500 times the work at 5,000 rows, and the gap grows with the square of the rows.',
  },
  {
    kind: 'equation',
    latex: '0 + 1 + 2 + \\cdots + 4999 = \\frac{4999 \\times 5000}{2} = 12497500',
    note: 'The quadratic verdict in one line: the concatenation loop’s cost is the series of buffer lengths — the square of the appends in the making — while the StringBuilder pays one write per row and finishes linear.',
  },
  {
    kind: 'para',
    text: 'Say the growth laws in words, because the names are the diagnosis. The draft’s cost is quadratic: the copies grow with the square of the rows, so doubling the report quadruples the work — 5,000 rows cost about 2,500 times the builder’s work, and 10,000 would cost about 5,000 times it. The builder’s cost is linear: each row is written once, and doubling the rows doubles the work. The verdict has an honesty clause, as always: the += operator is fine for a few strings — one line of output, a small fixed message — because the quadratic only bites at scale. The census rule is about the loop: concatenation outside a loop is convenience, concatenation inside a loop is a budget decision.',
  },
  {
    kind: 'para',
    text: 'The third arithmetic-looking trap prices money. Chapter 2 confessed the binary-fraction honesty — the double type cannot say one tenth exactly, so 0.1 + 0.2 prints 0.30000000000000004 — and the confession returns here as a census row, because money is where the approximation stops being trivia. A rupee ledger must total the same on every run, for every member, to the last paisa; a type that is sometimes one forty-quadrillionth off is a type that cannot keep books.',
  },
  {
    kind: 'algorithm',
    title: 'The ledger — binary fractions against whole rupees',
    lines: [
      { code: 'System.out.println(0.1 + 0.2);', note: '0.30000000000000004 — the ch.2 echo, unchanged' },
      { code: '', note: 'the wrong ledger:' },
      { code: 'double floatLedger = 0.0;', note: 'binary fractions — exact only by luck' },
      { code: 'floatLedger += 500 * 12;', note: 'the trail fee times the seats — 6,000.0 today' },
      { code: 'floatLedger += 2400;', note: 'the guide fee — and every step can drift' },
      { code: '', note: 'the honest ledger:' },
      { code: 'int rupeeLedger = 0;', note: 'whole rupees — the integer world' },
      { code: 'rupeeLedger += 500 * 12;', note: '6,000 exact — the 8.1 itinerary arithmetic' },
      { code: 'rupeeLedger += 2400;', note: '2,400 exact' },
      { code: 'System.out.println(rupeeLedger);', note: '8400 — the honest total, on every run' },
    ],
    note: 'The itinerary arithmetic from 8.1 — the trail fee 500 across 12 seats plus the guide fee 2,400 — is the ledger walked twice: in double it is a chain of approximations that happens to land, and in int it is 8,400 by construction. Luck is not a bookkeeping strategy; construction is.',
  },
  {
    kind: 'table',
    caption: 'The exactness echo, priced on the itinerary ledger — the same arithmetic in two worlds.',
    head: ['The ledger', 'The walk', 'The verdict'],
    rows: [
      ['double — binary fractions', '0.1 + 0.2', '0.30000000000000004 — never exactly 0.3, and money needs exact'],
      ['int — whole rupees', '500 × 12 + 2,400', '8,400 — exact, on every run, for every roster'],
    ],
  },
  {
    kind: 'para',
    text: 'The discipline is the one chapter 2 pinned, promoted into the census: never float or double when the answer must be exact. Price the ledger in whole rupees as int, and when the season genuinely needs paise, price it in paise — integers again, each rupee a hundred of them, so the 8,400-rupee itinerary rides as 840,000 paise with the same exactness. When the point must travel with the number — legally mandated rounding, decimal contracts — the ground names the honest door: the decimal class that carries its point exactly. The pinned rule stands: integers for the club’s ledger, doubles for the approximations they were built for.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The echo from chapter 2: never test doubles with ==',
    text: 'The float-exactness row of the bench carries chapter 2’s testing law with it. Because 0.1 + 0.2 is 0.30000000000000004 and not 0.3, a == comparison on doubles is a coin weighted by invisible drift — two totals that should match will not, and the mismatch has nothing to do with the arithmetic. The fix is upstream: keep the ledger in integers so the question never arises, and leave the double to the measurements it was designed for.',
  },
  {
    kind: 'para',
    text: 'Three arithmetic-looking traps priced: the comparison that compared the wrong thing, the append that re-copied everything, the sum that only seemed to land. What they share is the disguise — each one is a line a careful programmer would write on a tired afternoon. The census turns to two traps that hide not in operators but in declarations: the variable that names its implementation too proudly, and the parameter that allocates in secret.',
  },
  {
    kind: 'heading',
    text: 'Declarations and the hidden array',
  },
  {
    kind: 'para',
    text: 'Lesson 6.1 took the census of the collections — the List family, the Set family, the Map family, and the costs of each — and the effective craft cashes that census into a declaration discipline. Refer to objects by their interfaces: the roster variable is declared as a List of Member, whatever the implementation constructed behind it. The interface is the contract the callers actually need; the implementation is a private decision the declaration should not shout.',
  },
  {
    kind: 'algorithm',
    title: 'The declaration discipline — the variable wears the interface',
    lines: [
      { code: 'List<Member> roster = new ArrayList<>();', note: 'GOOD — the variable is a List; the constructor names the implementation' },
      { code: '', note: 'against the draft that wears it on the sleeve:' },
      { code: 'ArrayList<Member> roster = new ArrayList<>();', note: 'WEAK — every reader now believes in the array-backed details' },
      { code: '', note: 'and the day the census says the ends-friendly list rides better:' },
      { code: 'roster = new LinkedList<>();', note: 'one word changes — every caller is untouched' },
    ],
    note: 'The declaration is the only line the rest of the program reads; the construction is the only line the decision lives in. Keep them separate and the swap is a one-word edit; fuse them and the implementation becomes a promise the whole program holds you to.',
  },
  {
    kind: 'para',
    text: 'The verdict buys exactly one thing: the freedom to change the implementation in one word. The callers that received the List only ever believed in the List contract — add, get, the for-each — so replacing the construction leaves every one of them untouched and compiling. The discipline carries two honest caveats. The swap is safe only while the code depends on the contract alone and not on an implementation’s extra behaviour — iteration order, say, is a detail not every implementation promises. And the interface must exist: a value class like String has no interface to prefer, so the String variable is honestly declared as String. Where an appropriate interface exists, the discipline is absolute; where none exists, it has the sense to stop.',
  },
  {
    kind: 'para',
    text: 'The last trap of the bench hides in a parameter. The varargs parameter — the three dots that let a method accept zero or more arguments — is a genuine convenience, and the club’s summit census uses it honestly: one method that totals any number of trail heights. But the mechanism is an array in disguise. Every call to a varargs method allocates and fills an array, hands it over, and throws it away — including the call that passes nothing at all. The flexibility is real, and so is the allocation.',
  },
  {
    kind: 'algorithm',
    title: 'The varargs honesty — the hidden array, and the doors around it',
    lines: [
      { code: 'static int totalMeters(int... heights) {', note: 'varargs — zero or more heights' },
      { code: '  int total = 0;', note: 'the honest int accumulator' },
      { code: '  for (int h : heights) {', note: 'the walk over the hidden array' },
      { code: '    total += h;', note: 'each height lands once' },
      { code: '  }', note: 'the walk ends' },
      { code: '  return total;', note: 'an int — exact, like the ledger' },
      { code: '}', note: 'the method itself is unimpeachable' },
      { code: '', note: 'the pinned summit census:' },
      { code: 'int meters = totalMeters(1646, 1422, 1318);', note: '4,386 — an array was built for this' },
      { code: 'int none = totalMeters();', note: '0 — and an array was STILL built' },
      { code: '', note: 'the one-or-more pattern, the required door first:' },
      { code: 'static int minHeight(int first, int... rest) {', note: 'the first height is an ordinary parameter' },
      { code: '  int min = first;', note: 'the compiler enforces its presence' },
      { code: '  for (int h : rest) {', note: 'the rest ride the array' },
      { code: '    if (h < min) { min = h; }', note: 'the running minimum' },
      { code: '  }', note: 'the walk ends' },
      { code: '  return min;', note: '1,318 on the pinned walk — Rajgad, the lowest' },
      { code: '}', note: 'the required argument stands in the open' },
    ],
    note: 'The summit census rides the varargs cleanly — 1,646 + 1,422 + 1,318 = 4,386, the pinned meters — and the minimum walk shows the one-or-more pattern: the required parameter first, in the open, where the compiler enforces it; the varargs behind, for the genuinely optional rest.',
  },
  {
    kind: 'para',
    text: 'Price the honesty. On the ordinary path — a call once per user action, a handful of arguments — the hidden array is noise, and the flexibility is worth it; the platform’s own printing machinery was designed around the door. On the performance-critical path — a call inside the club’s hot loop, millions of times — the census verdict is blunt: no varargs. The fix the ground pins is the overloading ladder: plain methods for the common arities, zero through three ordinary parameters, and the varargs version kept only for the calls that genuinely exceed them. Then the array is paid only where the flexibility is truly taken.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The two honest questions before a varargs parameter',
    text: 'Ask first: is at least one argument required? Then lead with the ordinary parameter and let the compiler enforce it — the runtime check the draft wrote by hand becomes a compile-time impossibility. Ask second: is this the hot path? If the answer is yes, the overloadings replace the varargs and the array disappears from every common call. Flexibility for the ordinary path, plain methods for the critical one — that is the whole verdict.',
  },
  {
    kind: 'heading',
    text: 'The build census: two standard doors',
  },
  {
    kind: 'para',
    text: 'The six traps are language traps, and the fixes are language fixes. The lesson closes beyond the language, because a professional meets these pitfalls inside a toolchain — sources that depend on libraries, libraries that must arrive, code that must be verified — and the toolchain has standards the way the language has idioms. Two censuses organise the tour: the build census, which turns sources and libraries into a running artifact, and the test census, which turns intentions into verdicts.',
  },
  {
    kind: 'para',
    text: 'The build question is the club’s oldest chore: chapter 1 compiled one file with javac by hand, and the roster grew past that in a week. A build tool answers three needs at once — fetch the libraries the code depends on, compile the sources against them, and do it all reproducibly on every machine, every season. The census names two standard doors. Maven, born 2004, reads the pom.xml — one project file — and bets on convention over configuration: the tool assumes the agreed layout, the sources here, the tests there, the output yonder, and the author configures only the differences.',
  },
  {
    kind: 'para',
    text: 'Gradle, born 2012, reads the build.gradle — the build described as a script — and adds the properties the newer workloads wanted: incremental builds that re-run only what changed since the last build, and a DSL in Kotlin or Groovy, so the build file is code with loops and functions rather than a page of declarations. Neither door is “better” in the abstract; the census names them both as standard, and a professional reads either file without translation. What both doors share is the addressing system for libraries, and that is the one artefact this lesson pins in detail.',
  },
  {
    kind: 'figure',
    caption: 'The build census: Maven (2004) with the pom.xml and convention over configuration, beside Gradle (2012) with the build.gradle, incremental builds and the Kotlin / Groovy DSL — the two standard doors. Beneath them, the dependency coordinates: the group (who made it), the artifact (what it is) and the version (which release) — the triple that names every library.',
    svg: jav83BuildSvg(),
  },
  {
    kind: 'para',
    text: 'The dependency coordinates are the ecosystem’s postal system. A library is named by a triple: the group — who made it; the artifact — which thing it is; the version — which release. Declare the triple once in the project file and the build door fetches the library, and everything that library itself depends on, before compiling a line. The triple is also the honesty mechanism: the same group and artifact with a different version is a different library, which is why the club’s roster tool upgrades deliberately, one row of coordinates at a time, and never by accident.',
  },
  {
    kind: 'table',
    caption: 'The two standard build doors of the census — the year, the file, and the idea each brings.',
    head: ['The door', 'Born', 'The project file', 'The idea'],
    rows: [
      ['Maven', '2004', 'the pom.xml', 'convention over configuration — the tool assumes the agreed layout'],
      ['Gradle', '2012', 'the build.gradle', 'incremental builds — re-run only what changed; the Kotlin / Groovy DSL'],
    ],
  },
  {
    kind: 'para',
    text: 'The build door turns sources and coordinates into a compiled artifact; the test census turns intentions into verdicts, and it is the subject of the lesson’s final section. The two censuses close together deliberately: the same toolchain that fetches the libraries fetches the test frame, and the same project file that names the build names the tests. A club that can build reproducibly but cannot verify honestly has only half a toolchain — and the test census is where the honesty lives.',
  },
]

// ---------------------------------------------------------------------------
// seat 83 part part-jav83-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE TEST CYCLE: the red-green-refactor loop with     */
/* the arrange-act-assert phases of a single test inside — and the     */
/* two honesties of the census pinned in the bottom strip.             */
/* ------------------------------------------------------------------ */

function jav83TestSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 448" role="img" aria-label="The test census — the red-green-refactor cycle. Node 1, RED: write the failing test, watch it fail first. Node 2, GREEN: make it pass, the simplest honest code. Node 3, REFACTOR: clean the design, run the tests again. The return arrow runs from refactor back to red: run again — every new behaviour rides the cycle. Inside, the three phases of one test: arrange — build the world the test needs, the roster, the inputs, the expected answer; act — call the behaviour under test, the one line that does the work; assert — compare the verdict with assertEquals, assertTrue, assertThrows. Bottom strip: @Test marks the method as a test — the frame finds it and runs it; coverage measures what ran, not what was checked — the honest test fails when the code breaks.">`)
  parts.push(`<defs><marker id="jav83cArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the test census — the red-green-refactor cycle</text>`)
  const nodes = [
    { x: 24, cx: 134, t: '1 · RED', c: '#dc2626', s1: 'write the failing test', s2: 'watch it fail first' },
    { x: 290, cx: 400, t: '2 · GREEN', c: '#059669', s1: 'make it pass', s2: 'the simplest honest code' },
    { x: 556, cx: 666, t: '3 · REFACTOR', c: '#7c3aed', s1: 'clean the design', s2: 'run the tests again' },
  ]
  for (const n of nodes) {
    parts.push(`<rect x="${n.x}" y="56" width="220" height="80" rx="10" fill="#e2e8f0" stroke="${n.c}" stroke-width="2"/>`)
    parts.push(`<text x="${n.cx}" y="84" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="${n.c}">${n.t}</text>`)
    parts.push(`<text x="${n.cx}" y="106" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${n.s1}</text>`)
    parts.push(`<text x="${n.cx}" y="126" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${n.s2}</text>`)
  }
  parts.push(`<line x1="246" y1="96" x2="286" y2="96" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav83cArrow)"/>`)
  parts.push(`<line x1="512" y1="96" x2="552" y2="96" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav83cArrow)"/>`)
  parts.push(`<polyline points="666,136 666,166 134,166 134,142" fill="none" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav83cArrow)"/>`)
  parts.push(`<text x="400" y="186" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">run again — every new behaviour rides the cycle</text>`)
  // the three phases of one test
  parts.push(`<rect x="24" y="204" width="752" height="150" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="228" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">inside one test — the three phases</text>`)
  const phases = [
    { y: 242, c: '#2563eb', t: 'arrange', s: 'build the world the test needs — the roster, the inputs, the expected answer' },
    { y: 276, c: '#059669', t: 'act', s: 'call the behaviour under test — the one line that does the work' },
    { y: 310, c: '#d97706', t: 'assert', s: 'compare the verdict — assertEquals, assertTrue, assertThrows' },
  ]
  for (const p of phases) {
    parts.push(`<rect x="44" y="${p.y}" width="92" height="26" rx="13" fill="${p.c}"/>`)
    parts.push(`<text x="90" y="${p.y + 18}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">${p.t}</text>`)
    parts.push(`<text x="152" y="${p.y + 18}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${p.s}</text>`)
  }
  parts.push(`<rect x="24" y="370" width="752" height="58" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="392" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">@Test marks the method as a test — the frame finds it and runs it</text>`)
  parts.push(`<text x="400" y="414" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">coverage measures what ran, not what was checked — the honest test fails when the code breaks</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE CACHE PLATE: the boxed-comparison mechanism   */
/* drawn as two panels — the shared cached 100 (== true) and the two  */
/* fresh 200s (== false) — the fix riding in the bottom strip.         */
/* ------------------------------------------------------------------ */

function jav83BoxPlateSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 368" role="img" aria-label="The cache plate — why two boxed 100s print true and two boxed 200s print false. Left panel, two boxed 100s: two variables, seatsA and seatsB, both point to one shared box holding 100 — the cached object, because 100 lives inside the Integer cache from minus 128 to 127 — so == prints true, one object, two references. Right panel, two boxed 200s: two variables, feeA and feeB, point to two separate fresh boxes each holding 200 — 200 sits outside the cache, every box is fresh — so == prints false, two objects, two references. Bottom law: == on boxes compares references — equals compares values; the cache shares one object for minus 128 to 127, the shared 100 and the fresh 200s.">`)
  parts.push(`<defs><marker id="jav83dArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the cache plate — two boxed 100s true, two boxed 200s false</text>`)
  // left panel — the shared cached 100
  parts.push(`<rect x="24" y="44" width="372" height="240" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="210" y="68" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">two boxed 100s</text>`)
  parts.push(`<rect x="44" y="100" width="120" height="30" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="104" y="120" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">seatsA = 100</text>`)
  parts.push(`<rect x="44" y="170" width="120" height="30" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="104" y="190" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">seatsB = 100</text>`)
  parts.push(`<rect x="250" y="120" width="110" height="60" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="2"/>`)
  parts.push(`<text x="305" y="148" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#1e293b">100</text>`)
  parts.push(`<text x="305" y="168" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">the cached object</text>`)
  parts.push(`<line x1="166" y1="115" x2="246" y2="138" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav83dArrow)"/>`)
  parts.push(`<line x1="166" y1="185" x2="246" y2="162" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav83dArrow)"/>`)
  parts.push(`<rect x="90" y="214" width="240" height="30" rx="15" fill="#059669"/>`)
  parts.push(`<text x="210" y="234" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">== true — one object, two references</text>`)
  parts.push(`<text x="210" y="270" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">100 lives inside the cache −128 … 127</text>`)
  // right panel — the two fresh 200s
  parts.push(`<rect x="404" y="44" width="372" height="240" rx="10" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="590" y="68" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">two boxed 200s</text>`)
  parts.push(`<rect x="424" y="100" width="120" height="30" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="484" y="120" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">feeA = 200</text>`)
  parts.push(`<rect x="424" y="170" width="120" height="30" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="484" y="190" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">feeB = 200</text>`)
  parts.push(`<rect x="610" y="94" width="110" height="44" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="2"/>`)
  parts.push(`<text x="665" y="116" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#1e293b">200</text>`)
  parts.push(`<text x="665" y="132" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">fresh</text>`)
  parts.push(`<rect x="610" y="166" width="110" height="44" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="2"/>`)
  parts.push(`<text x="665" y="188" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#1e293b">200</text>`)
  parts.push(`<text x="665" y="204" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">fresh</text>`)
  parts.push(`<line x1="546" y1="115" x2="606" y2="116" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav83dArrow)"/>`)
  parts.push(`<line x1="546" y1="185" x2="606" y2="188" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav83dArrow)"/>`)
  parts.push(`<rect x="460" y="218" width="260" height="30" rx="15" fill="#dc2626"/>`)
  parts.push(`<text x="590" y="238" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">== false — two objects, two references</text>`)
  parts.push(`<text x="590" y="270" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">200 sits outside the cache — every box is fresh</text>`)
  parts.push(`<rect x="24" y="304" width="752" height="48" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="324" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">== on boxes compares references — equals compares values</text>`)
  parts.push(`<text x="400" y="344" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the cache shares one object for −128 … 127 — the shared 100, the fresh 200s</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE CONCATENATION LADDER: the cumulative cost of   */
/* the += draft (0, 1, 3, 6, 10, 15 line-copies — the square gathering) */
/* against the builder's straight line (1, 2, 3, 4, 5, 6 writes).        */
/* ------------------------------------------------------------------ */

function jav83ConcatLadderSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 408" role="img" aria-label="The concatenation ladder — the copies gather with the square. Left ladder, the += path, cumulative line-copies after each append: after 1 append 0 copies, after 2 appends 1, after 3 appends 3, after 4 appends 6, after 5 appends 10, after 6 appends 15 — the bars accelerate, the square gathering. Right ladder, the StringBuilder, cumulative line-writes after each append: 1, 2, 3, 4, 5, 6 — the straight line. Verdict: at 5,000 appends the += path pays 0 + 1 + … + 4,999 = 12,497,500 line-copies while the builder writes 5,000; the copies grow with the square of the appends, the builder climbs a straight line. Bottom law: quadratic — the growing buffer re-copied at every append; linear — each line written once.">`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the concatenation ladder — the copies gather with the square</text>`)
  parts.push(`<text x="206" y="56" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#dc2626">the += path — line-copies so far</text>`)
  parts.push(`<text x="596" y="56" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">the StringBuilder — line-writes so far</text>`)
  const leftVals = [0, 1, 3, 6, 10, 15]
  const rightVals = [1, 2, 3, 4, 5, 6]
  for (let i = 0; i < 6; i++) {
    const lx = 64 + i * 50
    const h = leftVals[i] * 11
    if (h > 0) {
      parts.push(`<rect x="${lx}" y="${260 - h}" width="34" height="${h}" fill="#dc2626"/>`)
    }
    parts.push(`<text x="${lx + 17}" y="${260 - h - 8}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${leftVals[i]}</text>`)
    parts.push(`<text x="${lx + 17}" y="278" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${i + 1}</text>`)
    const rx = 454 + i * 50
    const rh = rightVals[i] * 11
    parts.push(`<rect x="${rx}" y="${260 - rh}" width="34" height="${rh}" fill="#059669"/>`)
    parts.push(`<text x="${rx + 17}" y="${260 - rh - 8}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${rightVals[i]}</text>`)
    parts.push(`<text x="${rx + 17}" y="278" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${i + 1}</text>`)
  }
  parts.push(`<text x="206" y="300" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">appends so far — k</text>`)
  parts.push(`<text x="596" y="300" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">appends so far — k</text>`)
  parts.push(`<line x1="400" y1="56" x2="400" y2="300" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="400" y="326" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">at 5,000 appends: 0 + 1 + … + 4,999 = 12,497,500 line-copies — the builder writes 5,000</text>`)
  parts.push(`<text x="400" y="346" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the copies grow with the square of the appends — the builder climbs a straight line</text>`)
  parts.push(`<rect x="24" y="356" width="752" height="40" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="381" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">quadratic — the growing buffer re-copied at every append · linear — each line written once</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks83c: Block[] = [
  {
    kind: 'heading',
    text: 'The test census: JUnit and the honest door',
  },
  {
    kind: 'para',
    text: 'Lesson 5.3 named @Test as a doorstep — an ecosystem annotation the club would meet later — and this is where the door opens. JUnit is the standard test frame of the Java world: a library that finds the marked methods, runs them, and reports each one as a pass or a fail. The mark is the 5.3 annotation cashed: @Test on a method says “this method is a test”, and the frame does the finding and the running — no main method anywhere, no hand-rolled report. What the census adds is the discipline inside the marked method, and the honesty about what testing can and cannot prove.',
  },
  {
    kind: 'algorithm',
    title: 'Two JUnit tests — the frame finds the marked methods',
    lines: [
      { code: '@Test', note: '5.3’s annotation — the method is a test' },
      { code: 'void firstGuideIsAsha() {', note: 'a plain method name, behaviour-shaped' },
      { code: '  List<Member> roster = List.of(asha, bala, chetan, divya, esha);', note: 'ARRANGE — the 2026 roster, in roster order' },
      { code: '  Optional<Member> first = firstGuide(roster);', note: 'ACT — the 6.3 findFirst walk, one line of work' },
      { code: '  assertEquals("Asha", first.orElseThrow().name());', note: 'ASSERT — Asha is the first guide, or the test fails' },
      { code: '}', note: 'one behaviour, one test' },
      { code: '', note: 'and the empty census under test:' },
      { code: '@Test', note: 'the mark again — the frame collects it too' },
      { code: 'void guidesEmptyWhenNoneMatch() {', note: 'the behaviour named in the method name' },
      { code: '  List<Member> trekkers = List.of(bala, divya);', note: 'ARRANGE — Bala and Divya, no guides in the cast' },
      { code: '  List<Member> guides = guidesIn(trekkers);', note: 'ACT — the guidesIn call from this lesson' },
      { code: '  assertTrue(guides.isEmpty());', note: 'ASSERT — the 0-row census, never null' },
      { code: '}', note: 'the empty answer is asserted, not assumed' },
    ],
    note: 'The two tests are the lesson’s first two sections under the frame: the Optional find of 6.3 and the empty-return census of this morning’s review, each one behaviour, each verdict compared by the frame. The members are the club’s five — the roster order holds, so the first guide is Asha, exactly as 6.3 walked.',
  },
  {
    kind: 'para',
    text: 'The assertion census has three workhorses, and their names are their contracts. assertEquals takes the expected value and the actual one, and fails the test with a report that shows both when they differ. assertTrue takes a condition and fails when it is false. assertThrows takes an exception class and a block of code, and passes only when the block throws that exception — the loud-refusal verdict of 8.2, made into a test. Between the three, every behaviour the club owns can be asked one honest question.',
  },
  {
    kind: 'algorithm',
    title: 'The exception assertion — the 8.2 refusal under test',
    lines: [
      { code: '@Test', note: 'the mark — this is a test too' },
      { code: 'void fourthTrailRefused() {', note: 'the exposure bug’s fix, verified forever' },
      { code: '  TripLedger ledger =', note: 'ARRANGE — the sealed itinerary' },
      { code: '      new TripLedger(kalsubai, harishchandragad, rajgad);', note: 'the three pinned trails — the construction pins 3' },
      { code: '  assertThrows(UnsupportedOperationException.class,', note: 'ASSERT — the refusal is the contract' },
      { code: '      () -> ledger.trails().add(fourthTrail));', note: 'ACT — the 4th trail, attempted inline' },
      { code: '}', note: 'the silent corruption of 8.2, made impossible and proven' },
    ],
    note: 'This is 8.2’s defensive-copy verdict turned into a permanent witness: the ledger exposes an immutable list, the caller’s fourth trail is refused loudly, and the test will fail the day anyone changes the list back to a mutable one. The loud refusal is no longer a design claim — it is a checked behaviour.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Read a JUnit test and name its three phases',
    steps: [
      'Take the fourthTrailRefused test line by line, the way the discipline reads every test. The first statement constructs the TripLedger from the three pinned trails — Kalsubai, Harishchandragad, Rajgad — building exactly the world the behaviour needs: a sealed ledger whose trail census is fixed at three.',
      'So, name the phase: this is the ARRANGE step — the roster, the inputs and the expected situation, assembled before anything is touched. Nothing is verified here; the world is merely built, and if it cannot be built the test fails honestly at the construction itself.',
      'Now, find the ACT: the attempt to add the fourth trail, wrapped inside the assertThrows call — the one line that does the work under test. The lambda carries the action so the frame can watch it throw, which is the assertThrows door acting as the stage for the act.',
      'Check the ASSERT: assertThrows names the class — UnsupportedOperationException, the 8.2 loud refusal — and passes only if the attempted add throws exactly that exception. The test passes when the wrong behaviour is refused, and would fail if the add silently succeeded and corrupted the census to four.',
      'Hence the three phases named in one breath: arrange the sealed ledger, act by attempting the forbidden fourth trail, assert the refusal with its class — and the @Test mark above the method is the only wiring the frame needed to find and run it all.',
    ],
    answer: 'Arrange — build the TripLedger from the three pinned trails; act — attempt the fourth trail inside the lambda; assert — assertThrows demands the UnsupportedOperationException, the 8.2 refusal. The @Test mark is what makes the frame run the whole witness.',
  },
  {
    kind: 'para',
    text: 'The three phases have a name — arrange, act, assert — and the discipline is worth its own sentence. A test that mixes the phases reads as noise: the reader cannot tell the world-building from the work from the verdict, and when it fails, the report points nowhere. A test that separates them reads as a sentence, and a failing one points at its own broken clause — the arrangement could not be built, the action misbehaved, or the verdict disagreed. One behaviour per test completes the discipline: when the fourth-trail refusal fails, no other test needs to be read.',
  },
  {
    kind: 'para',
    text: 'The phases live inside a cycle, and the cycle is the professional’s daily weather. Red: write the failing test first, and watch it fail — a test that has never failed proves nothing, because it may be passing by accident, or not checking anything at all. Green: make it pass with the simplest honest code, no cleverness ahead of need. Refactor: clean the design — name a method, remove a duplication — with the tests green, because the green suite is the ground under the cleanup. Then around again: every new behaviour enters the loop as a red test before it exists as code.',
  },
  {
    kind: 'figure',
    caption: 'The test census: the red-green-refactor cycle — write the failing test, make it pass, clean the design, run again — with the three phases of a single test inside: arrange the world, act on the behaviour, assert the verdict. The bottom strip pins the two honesties: @Test marks the method as a test, and coverage measures what ran, not what was checked.',
    svg: jav83TestSvg(),
  },
  {
    kind: 'para',
    text: 'One boundary remains, and the census draws it firmly. Java has its own assert keyword — a checked belief that throws when the belief is false — and it is a debug door, not a test door: it is disabled by default, and runs only when the JVM is started with the -ea flag. Assertions written for production validation simply vanish in ordinary runs, which is the exact opposite of what validation needs. The honest doors are elsewhere: the exception doors of 5.1 for validation the user must meet, and the test frame for behaviour the club must verify. The frame’s assertions — assertEquals and its siblings — are always armed when the tests run, which is what makes them the honest door.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'assert is a debug door, not a validation door',
    text: 'The misuse writes a real check with the wrong keyword: assert the fee is positive, the reasoning goes, and the invalid fee will be caught. It will not — the check is compiled but gated behind the -ea flag, and in an ordinary run the invalid fee walks straight through. Validation belongs to the exception doors of 5.1, thrown always, caught honestly; the assert keyword keeps its honest job as the developer’s private invariant-check under the debug flag.',
  },
  {
    kind: 'para',
    text: 'The tour’s last honesty is about the number every toolchain dangles: coverage. Coverage measures what ran — which lines, which branches, which methods the test suite executed — and it is a useful map of the unvisited code. But coverage does not measure what was checked: a suite of tests that executes every line and asserts nothing at all reports perfect coverage and proves nothing. The vanity number is the one printed in the hallway; the working number is the count of tests that fail when the code breaks. The honest question to ask of any test — and of any suite — is not “did it run?” but “what breaks if the behaviour changes?”.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'What coverage counts — and what it cannot',
    text: 'Coverage counts execution: the lines the suite visited, the branches it took. It cannot count intention: whether the visiting test compared anything, whether the comparison was the right one, whether the expected value was derived from the behaviour or copied from the code under test. The discipline the census pins: use coverage to find the code no test visits, never as the certificate that the visited code is correct. The honest test is the one that fails when the code breaks.',
  },
  {
    kind: 'para',
    text: 'The chapter closes here, and the three lessons read as one arc. Lesson 8.1 priced the creation doors — the factory, the builder, the telescoping constructor refused — and 8.2 sealed what comes out of them; this lesson collected the six traps that survive even good design, then stepped outside the language to the toolchain a professional actually works in: the two build doors, the coordinates triple, the test frame and its honesties. The unit review recites the census; chapter 9 receives the synthesis — the whole platform on one page, the craft at exam level, and the doorsteps beyond, from the Spring ecosystem to the JVM’s modern language family. The traps are now a bench you can name in one breath, and the toolchain is a pair of doors you can open without translation: that is the professional’s floor.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The OCP lens',
    text: 'Two rows of this lesson’s bench are standing exam material. The boxed comparison: given the four-line rehearsal, predict the output — false, then true — and the explanation must name the reference comparison and the cache from −128 to 127. The null-versus-empty recognition: given a method returning a collection, choose the honest empty answer — the 0-row list, never null — and given the single-value find, choose the Optional door. The ecosystem tour is recognition as well: the pom.xml names Maven, the build.gradle names Gradle, and the triple names the dependency.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Maven',
        def: 'The 2004 standard build door: the pom.xml project file and convention over configuration — the tool assumes the agreed layout, and the author configures only the differences.',
      },
      {
        term: 'Gradle',
        def: 'The 2012 standard build door: the build.gradle script, incremental builds that re-run only what changed, and the Kotlin / Groovy DSL for describing the build in code.',
      },
      {
        term: 'Dependency coordinates',
        def: 'The group / artifact / version triple — who made it, which thing it is, which release — the one address every library arrives by.',
      },
      {
        term: 'JUnit',
        def: 'The standard test frame: @Test marks a method as a test, the frame discovers and runs the marked methods, and the report names each pass and fail.',
      },
      {
        term: 'Arrange-act-assert',
        def: 'The three phases of one honest test: build the world the behaviour needs, call the behaviour once, compare the verdict — in that order, one behaviour per test.',
      },
      {
        term: 'Red-green-refactor',
        def: 'The test cycle: write the failing test and watch it fail, make it pass with the simplest honest code, refactor with the suite green — then around again.',
      },
      {
        term: 'Coverage (the honesty)',
        def: 'The measure of what ran — never of what was checked; the honest test is the one that fails when the code breaks.',
      },
      {
        term: 'The assert debug door',
        def: 'The assert keyword: compiled but disabled by default, armed only with the -ea flag — the developer’s private invariant door, never the validation or test door.',
      },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The club’s guidesIn method returns every member of a given tier. What must it return when no member matches, and why?',
        options: [
          'An empty list — 0 rows — a real object the caller’s for-each walks zero times; the return type stays honest and no caller ever needs a null check.',
          'null — the cheapest possible answer, since allocating an empty list for the nothing case wastes memory.',
          'A one-element list holding null, so the caller can see the emptiness in the size.',
          'An exception, thrown for the no-match case, since finding nothing is an error.',
          'The full roster when nothing matches, so the caller always has some data to work with.',
        ],
        answer: 0,
        explain: 'Option 0 is the empty-return census: the 0-row list is a value — the for-each rides it in zero iterations, every caller writes the same loop for 0 rows and for a full roster, and the absence is handled once, at the return, instead of being delegated to every caller. Option 1 prices a saving the ground already refused: the empty allocation is trivial, and a shared immutable empty list exists if measurement ever demands it — null buys the 3.3 NPE for a saving nobody can measure. Option 2 turns one trap into two: the caller must now check the size and the element, and a null inside a list breaks every honest iteration. Option 3 misprices absence as error — a search that legitimately finds nothing is not a failure, and the exception door belongs to the broken contract, not the empty answer (the single missing value has its own door, the Optional of 6.3). Option 4 lies with data: returning the unfiltered rows silently corrupts every caller that trusted the filter.',
      },
      {
        q: 'The club boxes the trail fee 200 into two Integer variables and compares them with ==; it then boxes the seat count 100 into two Integer variables and compares those the same way. What prints, and why?',
        options: [
          'True then true — == on objects always compares the values inside them.',
          'False then false — == on objects is always a reference comparison, and two variables are always two objects.',
          'True then false — the cache serves fresh objects for the small values and shared ones for the large.',
          'False then true — 200 sits outside the cache, so two fresh objects and two references; 100 sits inside the cache (−128 to 127), so one shared object under both variables.',
          'A compile-time error — == cannot be applied to boxed types at all.',
        ],
        answer: 3,
        explain: 'Option 3 is the cache verdict walked forward from 8.1: == on two boxes compares references, and the autoboxing factory serves small values — −128 to 127 — from one shared cached object, so both 100 variables name the same box and == prints true, while 200 is outside the cache, each assignment builds a fresh box, and == prints false. Option 0 ignores identity entirely — == never looks inside objects, which is exactly the trap. Option 1 is half right and overreaches: the reference comparison is real, but the cache makes the two boxed 100s the same reference — the honest general rule is equals for boxes, which would print true both times. Option 2 inverts the cache — it shares the small values and allocates fresh for the large, not the other way round. Option 4 invents a rule — the comparison compiles and runs; it is the semantics, not the syntax, that trap.',
      },
      {
        q: 'A draft builds the club’s 5,000-row report by appending with += onto one String inside a loop. What is the cost verdict, and what is the fix?',
        options: [
          'Linear — each += writes exactly one row, so 5,000 appends cost 5,000 writes.',
          'Constant — the String is extended in place whenever the append fits.',
          'Logarithmic — the buffer doubles like a growing array-backed list, so the appends amortise.',
          'Five thousand copies — one fresh String per append and nothing more.',
          'Quadratic — each += re-copies the whole buffer so far: 0 + 1 + … + 4,999 = 12,497,500 line-copies, about 2,500 times the builder’s 5,000 writes; the StringBuilder is the fix.',
        ],
        answer: 4,
        explain: 'Option 4 is the concatenation verdict: a String is immutable — 8.2’s seal — so every += builds a fresh String and copies everything collected so far into it; the cost is the series of buffer lengths, the square of the appends in the making, while the StringBuilder keeps one growable buffer and writes each row once, linearly. Option 0 prices the builder, not the draft: the += cannot write one row, it must re-house the whole report each time. Option 1 contradicts the immutability verdict — nothing is extended in place, the fresh String is the mechanism, and the copy is the cost. Option 2 borrows the growth story of the array-backed list, where appending at the end amortises — the String has no such machinery, and the builder’s doubling is about capacity, not about dodging the copy law the += pays. Option 3 counts the objects but not the work: 5,000 fresh Strings is true, and each carries a re-copy of everything before it — 12,497,500 line-copies, not 5,000.',
      },
      {
        q: 'Which statement prices the two standard build doors of the ecosystem honestly?',
        options: [
          'Maven, born 2012, reads the build.gradle; Gradle, born 2004, reads the pom.xml — two tools, one convention, freely interchanged.',
          'Maven, born 2004, reads the pom.xml and bets on convention over configuration; Gradle, born 2012, reads the build.gradle and adds incremental builds with the Kotlin / Groovy DSL — and every dependency arrives by the group / artifact / version triple.',
          'Both doors read the same pom.xml, differ only in speed, and the dependency triple is optional — most builds hard-code library paths.',
          'Neither door manages dependencies: the classpath is always assembled by hand from the file system, exactly as chapter 1 did.',
          'Gradle replaced Maven long ago; a professional today meets only Gradle, and the pom.xml is a retired format.',
        ],
        answer: 1,
        explain: 'Option 1 is the build census as pinned: Maven 2004 with the pom.xml and the convention-over-configuration bet — the tool assumes the agreed layout; Gradle 2012 with the build.gradle, incremental builds that re-run only what changed, and the DSL choice — and the group / artifact / version triple as the one address every library arrives by. Option 0 swaps every fact — the years, the files and the doors all cross-pair — which is precisely the recognition the exam-style questions trade on. Option 2 erases the real difference between the doors — two project files, two philosophies — and the triple is not optional: it is the addressing system both doors run on. Option 3 returns to chapter 1’s hand-built classpath, the exact labour the build doors exist to retire — declaring the triple once is what replaces the manual hunt. Option 4 declares a retirement that never happened: the census names two living standard doors, and the professional reads both.',
      },
      {
        q: 'What does the assert keyword do in production code, and what is the honest door for the club’s behaviour checks?',
        options: [
          'It runs everywhere by default and throws in front of the user — the right tool for validating input.',
          'It is a debug door — disabled by default, armed only when the JVM is started with the -ea flag — and the honest door for behaviour checks is the test frame, whose assertions are always armed when the tests run.',
          'It is faster than the frame’s assertions, so performance-critical validation belongs to it.',
          'A 100% coverage number proves every behaviour was checked, so the assert statements are then unnecessary.',
          'The compiler strips the statements entirely, so they can never run at all in any build.',
        ],
        answer: 1,
        explain: 'Option 1 is the assert verdict: the checks are compiled but gated behind the flag — off in ordinary production runs, on only when the developer asks — which is why they can never be the validation door, and why the test frame, with assertEquals, assertTrue and assertThrows always armed, is the honest door for behaviour. Option 0 gets the default backwards: the whole danger is that the checks silently vanish in production, exactly when they would have mattered. Option 2 prices a speed difference nobody measured — and even a free check that does not run protects nothing. Option 3 is the coverage lie the census prices: coverage measures what ran, not what was checked — a suite of empty tests can light every line green and prove nothing; the honest test is the one that fails when the code breaks. Option 4 invents a removal that does not happen — the statements are compiled and wait behind the flag; unarmed by default is not nonexistent.',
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
            q: 'The club’s draft of findByCity returns null when the city matches no member, and the caller prints the found member’s name. (a) What happens the day the city is Mumbai — no member is from Mumbai? (b) Name the census trap. (c) Give the fix for the single-value case, and the fix for the collection case.',
            solution: [
              'Take the call literally: the caller holds the null the find handed back and dereferences it — the print asks a reference to nothing for a name.',
              'So, (a) the program dies with the NullPointerException — chapter 3’s crash, arriving months after the review, in the one case the demo never showed, because Pune always had an answer.',
              'Now, (b) the census trap: the null return — the method delegated the missing case to every caller’s memory, and one caller forgot.',
              'Check the single-value fix: return an Optional of Member — the value in a box when found, the empty box when not — so the absence is carried in the type and the caller must open the box through the 6.3 census, with orElse, orElseThrow or ifPresent.',
              'Hence the collection fix: the method that returns many values returns the empty list — 0 rows — never null, and the caller’s for-each rides the 0-row list cleanly with no check at all.',
            ],
            answer: '(a) The NPE — the dereference of the null. (b) The null-return pitfall. (c) Optional for the single value; the empty list, never null, for the collection.',
          },
          {
            q: 'The club rehearses the exam classic: two Integer variables each holding 200, compared with ==; two Integer variables each holding 100, compared the same way. (a) Predict both prints. (b) Explain both verdicts through the cache. (c) State the honest comparison rules, and the one refinement about a box met with a primitive.',
            solution: [
              'Take the two cases as the machine sees them: == on two boxes is a reference comparison — it asks whether the two variables name the same object, and never what the objects hold.',
              'So, (a) the two 200s print false and the two 100s print true — the exact reversal a value-comparison reading predicts wrongly.',
              'Now, (b) the cache from 8.1: the autoboxing factory serves every value from −128 to 127 from one shared object, so both 100 variables name the one cached box — true; 200 sits outside the cache, so each assignment builds a fresh box — two objects, two references, false.',
              'Check the honest rules: == belongs to the primitives — the chapter 2 value world — and equals is for boxes, comparing the values inside; the refinement is that a box met with a primitive in == is unboxed to a value comparison, so the trap fires only between two boxes.',
              'Hence the discipline: the club’s fee arithmetic runs on int primitives, and the day a fee must ride in a box, every comparison goes through equals.',
            ],
            answer: '(a) false, then true. (b) The cache −128 to 127 shares the one object for 100; 200 is fresh twice — two objects. (c) == for primitives, equals for boxes; a box against a primitive unboxes to a value comparison.',
            figures: [
              {
                caption: 'The cache plate: the two boxed 100s both name the one cached object — one object, two references, == prints true; the two boxed 200s each name a fresh box — two objects, two references, == prints false. The fix rides in the strip: == on boxes compares references, equals compares values.',
                svg: jav83BoxPlateSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The 5,000-row report, priced twice. (a) Price the += draft’s line-copies. (b) Price the StringBuilder’s line-writes. (c) Name the growth law of each, and what doubling the rows does to the draft.',
            solution: [
              'Take the draft’s mechanism: a String is immutable — 8.2’s seal — so every += builds a fresh String, copying all the rows collected so far and then writing the new one.',
              'So, (a) the copies form the series 0 + 1 + 2 + … + 4,999 — the first append copies nothing, the second copies one row, the last copies 4,999.',
              'Now, close the series: 0 + 1 + … + 4,999 = 4,999 × 5,000 / 2 = 12,497,500 line-copies for the 5,000 appends.',
              'Check (b) the builder: one growable buffer, each row written once at the end and nothing re-copied — 5,000 line-writes, plus one final copy out at toString.',
              'Hence (c) the growth laws: the draft’s cost is quadratic — it grows with the square of the rows, so doubling the rows quadruples the work, and at 5,000 rows the draft already pays about 2,500 times the builder’s work — while the builder’s cost is linear, doubling only when the rows double.',
            ],
            answer: '(a) 12,497,500 line-copies. (b) 5,000 line-writes. (c) Quadratic against linear — the StringBuilder is the fix; doubling the rows quadruples the draft’s work.',
            figures: [
              {
                caption: 'The concatenation ladder: after each append the += path’s cumulative line-copies accelerate — 0, 1, 3, 6, 10, 15 — the square gathering; the StringBuilder’s writes climb one at a time — 1, 2, 3, 4, 5, 6 — the straight line. At 5,000 appends: 12,497,500 copies against 5,000 writes.',
                svg: jav83ConcatLadderSvg(),
              },
            ],
          },
          {
            q: 'The itinerary ledger, priced in two worlds: the trail fee 500 across 12 seats plus the guide fee 2,400. (a) Total it in whole rupees as the int ledger. (b) Show the binary-fraction echo that bans the double ledger. (c) The season needs paise precision — name the honest doors.',
            solution: [
              'Take the arithmetic as 8.1 pinned it: the trail fee 500 × 12 seats = 6,000, plus the guide fee 2,400.',
              'So, (a) the int ledger totals 6,000 + 2,400 = 8,400 rupees — exact, on every run, because whole rupees are whole numbers and int arithmetic is exact for them.',
              'Now, (b) the chapter 2 echo: 0.1 + 0.2 prints 0.30000000000000004 — the binary fraction cannot say one tenth exactly — so a double ledger carries invisible drift into every sum, and a total that happens to land is luck, not law.',
              'Check (c) the honest doors: price in paise — integers again, the same 8,400 rupees as 840,000 paise — or reach for the exact decimal class the ground names, BigDecimal, when the point must travel with the number; the pinned rule stands, integers for the ledger.',
              'Hence the discipline holds on the with-pattern too: the 14-seat itinerary, 500 × 14 + 2,400 = 9,400, is exact in int on every run — and never tested with == in double.',
            ],
            answer: '(a) 8,400 rupees — 6,000 + 2,400, exact. (b) 0.1 + 0.2 = 0.30000000000000004 — never exactly 0.3. (c) Paise as integers, or the exact decimal class — never double.',
          },
          {
            q: 'Three declarations from the club’s drafts: (i) a roster variable declared as the array-backed list type; (ii) the same variable declared as a List of Member; (iii) a trail name variable declared as a String. (a) Which wears the interface honestly? (b) What does the discipline buy when the implementation changes? (c) Why does (iii) stand exactly as it is?',
            solution: [
              'Take the verdict of 6.1 as a declaration law: the variable wears the interface, and the constructor names the implementation — the collections census cashed into the declaration discipline.',
              'So, (a) (ii) is the honest form — the List of Member in front, the array-backed construction behind it; (i) wears the implementation on the sleeve, and every line that touches it now believes in the array-backed details.',
              'Now, (b) the buy: the day the measurement says the ends-friendly linked implementation rides the sign-up queue better, (ii) changes one word at the construction and every caller is untouched — they only ever believed in the List contract; (i) drags every dependent line into the change, and may not even compile.',
              'Check the honest caveat: the swap is safe only while the code depends on the contract alone — not on an implementation’s extra behaviour, such as an iteration-order promise not every implementation makes.',
              'Hence (c): String is a value class — no interface behind it to prefer — so the String declaration is the honest form, and the discipline has the sense to stop where the interface runs out.',
            ],
            answer: '(a) (ii). (b) One word changes at the construction; every caller, having believed only the List contract, is untouched. (c) String is a value class with no interface to prefer — the declaration stands.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The test census, read cold. A JUnit test builds a roster from Bala and Divya alone, calls the guidesIn method on it, and asserts that the result is empty. (a) Name the three phases, line by line. (b) What does the @Test annotation do? (c) Why is the production assert keyword the wrong door for this check?',
            solution: [
              'Take the test apart as the discipline reads it: the world built first, the behaviour called second, the verdict compared third.',
              'So, (a) the phases: arrange — the roster from Bala and Divya, two trekkers with no guides in the cast; act — the guidesIn call, the one line that does the work under test; assert — the empty verdict, claimed with assertTrue against the 0-row census.',
              'Now, (b) @Test is the 5.3 annotation cashed: it marks the method as a test, and the JUnit frame finds the marked methods, runs them and reports each verdict — no main method anywhere in the file.',
              'Check (c): the assert keyword is a debug door — disabled by default, armed only with the -ea flag — so a check written as an assert vanishes in ordinary production runs; validation belongs to the 5.1 exception doors, and behaviour checks belong to the frame, whose assertions are always armed when the tests run.',
              'Hence the two doors never stand in for each other: assert for the developer’s private invariants under the flag, the JUnit assertions for the club’s shared behaviour — always on, always reported.',
            ],
            answer: '(a) Arrange the two-trekker roster; act with the guidesIn call; assert the empty verdict. (b) It marks the method as a test for the frame to find and run. (c) assert is gated behind the -ea flag — off in production — the frame is the always-armed door.',
          },
          {
            q: 'The club’s totalMeters takes a varargs int parameter — zero or more trail heights. (a) What is allocated when it is called with the three pinned heights 1,646, 1,422 and 1,318, and what does it return? (b) What is allocated when it is called with no arguments at all? (c) The method lands on the performance-critical path — name the fix pattern, and the pattern for a method that requires at least one height.',
            solution: [
              'Take the mechanism first: a varargs parameter is an array in disguise — the call site fills one, and the method receives it as an ordinary array.',
              'So, (a) the three-height call allocates and fills a three-element array — 1,646, 1,422, 1,318 — and returns their total, 4,386, the pinned summit census in meters.',
              'Now, (b) the zero-argument call still allocates: an empty array of length 0, built and passed — the allocation is the calling convention, not a consequence of the data.',
              'Check (c) the hot-path fix: the overloading ladder — plain methods for the common arities, zero through three ordinary parameters, no array at all — and the varargs version kept only for the calls that genuinely exceed the fixed arities, so the hidden array is paid only where the flexibility is truly taken.',
              'Hence the one-or-more pattern for the required height: an ordinary first parameter — minHeight(int first, int... rest) — the required argument standing in the open where the compiler enforces it, the varargs behind it for the rest; on the pinned walk the answer is 1,318, Rajgad, the lowest of the three.',
            ],
            answer: '(a) A three-element array; the total 4,386. (b) An empty array — the allocation happens anyway. (c) The overloading ladder for the hot path; the required-parameter-first pattern for one-or-more.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 8R part part-jav8R-a.ts
// ---------------------------------------------------------------------------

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

// ---------------------------------------------------------------------------
// Lesson 8.1 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson81: Lesson = {
  id: 'jav-creation-idioms',
  number: '8.1',
  title: 'The Creation Idioms',
  concepts: [
    'the creation census: how objects come into being, priced door by door; THE STATIC FACTORY (EJ item 1, the 3.1 cash deepened): from / of / valueOf / getInstance the conventional names; THE FIVE WINS priced against the constructor — a NAME (unlike any constructor), no new-object obligation (caching possible), any return TYPE (an interface), instance CONTROL, the provider door; Trail.of building the 3-trail roster (the 4,386-meter census again)',
    'THE TELESCOPING PROBLEM (EJ item 2): the Trip constructor growing 2 → 4 → 6 parameters; the 4-arg call cannot say which number is the fee and which the seats — the ambiguity the compiler cannot catch (the 7.1 silent-wrong-number echo)',
    'THE BUILDER WALK (EJ item 3): every parameter NAMED at its call site, the object immutable at the end, the invalid states unrepresentable; THE ITINERARY ARITHMETIC: the trail fee 500 × 12 = 6,000 plus the guide fee 2,400 = 8,400 the honest total',
    'the craft close: the utility verdict (EJ item 4: a private constructor for the static-method class — RosterMath, the instantiation refusal at the door); the DI verdict (EJ item 5: pass the resource in, do not reach out); the unnecessary-object census (EJ item 6: the loop-cached box, the concatenation, the autoboxing tax); the obsolete-reference verdict (EJ item 7: a leak the GC cannot see); the cleaner verdict (EJ item 8: finalizers dangerous and slow — the 5.2 try-with-resources was always the answer)',
    'THE INTEGER CACHE PIN: valueOf caches −128 to 127 — two boxed 100s compare true (cached), two boxed 200s compare false (fresh); the honest == for primitives, equals for boxes',
  ],
  objectives: [
    'price the constructor against the factory for three club creations',
    'walk the telescoping ladder and say where the ambiguity first bites',
    'walk the builder chain and predict the itinerary total 8,400',
    'recite the five factory wins and price each honestly',
    'predict the two boxed comparisons (100 true / 200 false) and explain the cache',
  ],
  prerequisites: [],
  sources: [
    'cs-jav-ej3e',
    'cs-jav-tij4e',
  ],
  blocks: [...blocks81a, ...blocks81b, ...blocks81c],
}

// ---------------------------------------------------------------------------
// Lesson 8.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson82: Lesson = {
  id: 'jav-immutability-playbook',
  number: '8.2',
  title: 'The Immutability Playbook',
  concepts: [
    'THE RECIPE CASHED (EJ item 17 promoted from 7.3 into the creation craft): (1) no setters; (2) all fields final; (3) the class final OR private constructors + factories; (4) defensive copies for any mutable interior',
    'THE BENEFITS CENSUS: immutable objects are SIMPLE (one state, forever), THREAD-SAFE (the 7.3 verdict), FREELY SHARED (no defensive copies needed on read) — and the design cost priced honestly (a new object per change)',
    'THE EXPOSURE BUG: a Trip carrying a mutable List of 3 trails exposed through its getter; a caller adds a 4th — the census reads 4 where the construction pinned 3; the silent corruption priced; THE DEFENSIVE-COPY FIX (EJ item 50): the getter returns List.of(trails) — the caller’s add refused with an exception (the loud refusal preferred); the constructor-side copy too (copy in, copy out — both doors guarded)',
    'THE EQUALS/HASHCODE CRAFT DEEPENED (EJ items 10-11, the 3.2 proof cashed): the 5 laws + the hashCode law; the recipe — the SAME fields both sides, Objects.hash for the composite, getClass for the strict; equals on (name, altitude) for Trail — two Kalsubai 1,646 trails equal',
    'THE RECORD VERDICT (3.3 cashed): a record IS the playbook in one line (final components, no setters, equals/hashCode generated free); THE WITH-PATTERN: itinerary.withSeats(14) returns a NEW itinerary 500 × 14 + 2,400 = 9,400, the old 8,400 untouched',
  ],
  objectives: [
    'apply the four seals to a mutable Trip and say what each removes',
    'recite the benefits census and the cost honestly',
    'walk the exposure bug and close both doors (copy in, copy out)',
    'recite the 5 equals laws + the hash law and build a compliant equals',
    'price the with-pattern: the fresh 9,400 sibling beside the untouched 8,400',
  ],
  prerequisites: [
    'jav-creation-idioms',
  ],
  sources: [
    'cs-jav-ej3e',
    'cs-jav-tij4e',
  ],
  blocks: [...blocks82a, ...blocks82b, ...blocks82c],
}

// ---------------------------------------------------------------------------
// Lesson 8.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson83: Lesson = {
  id: 'jav-pitfalls-census-ecosystem',
  number: '8.3',
  title: 'The Pitfalls Census and the Ecosystem',
  concepts: [
    'THE NULL-RETURN PITFALL (EJ item 54, 6.3 cashed): find returning null forces the check on every caller — one forgotten check is the 3.3 NPE; the Optional door makes the absence visible in the type; THE EMPTY-RETURN CENSUS: return an empty collection, never null — the empty roster is a 0-row list; the caller’s for-each rides empty cleanly',
    'THE BOXED-COMPARISON PITFALL: == on boxed types compares REFERENCES — two Integer 200s are false (the 8.1 cache again), two 100s true; the honest == for primitives, equals for boxes; THE CONCATENATION VERDICT (EJ item 63): a loop building one String from thousands of appends re-copies the growing buffer — the quadratic cost; the StringBuilder the linear answer',
    'THE FLOAT-EXACTNESS ECHO (EJ item 60, ch.2 cashed): never float or double for exact answers — 0.1 + 0.2 = 0.30000000000000004; the rupee ledger priced in integers',
    'THE INTERFACE-REFERENCE VERDICT (EJ item 64): refer to objects by their interfaces — the List variable declared as List whatever the implementation; THE VARARGS HONESTY (EJ item 53): the hidden array creation behind every call — no varargs on the performance-critical path',
    'THE ECOSYSTEM TOUR: the build census — Maven (the pom.xml, convention over configuration, 2004) and Gradle (the build.gradle, incremental builds, the Kotlin/Groovy DSL, 2012) named as the two standard doors; the dependency coordinates (the group / artifact / version triple); the test census — JUnit the standard frame: @Test (the 5.3 annotation cashed), the assertion census, the arrange-act-assert discipline, the red-green-refactor cycle; the coverage honesty (what ran is not what was checked); the assert verdict (the −ea debug door versus the test frame)',
  ],
  objectives: [
    'match each of the six traps to its fix cold',
    'predict the boxed comparisons and explain the cache boundary',
    'price the quadratic concatenation against the linear builder',
    'read a JUnit test and name its three phases',
    'state the coverage honesty and the −ea distinction',
  ],
  prerequisites: [
    'jav-creation-idioms',
    'jav-immutability-playbook',
  ],
  sources: [
    'cs-jav-ej3e',
    'cs-jav-tij4e',
  ],
  blocks: [...blocks83a, ...blocks83b, ...blocks83c],
}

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
    'recite the unit census seat by seat with every pinned number (8,400; 9,400; −128 to 127; 2004 / 2012)',
    'walk the concept map and name each edge’s law',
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

// ---------------------------------------------------------------------------
// Chapter 5 export
// ---------------------------------------------------------------------------

export const chapter8: Chapter = {
  number: 8,
  slug: 'the-effective-craft',
  title: 'The Effective Craft',
  summary: 'The professional idioms: the creation census (the five static-factory wins, the telescoping problem priced, the builder walk with the named call sites, the utility and DI verdicts, the Integer cache), the immutability playbook (the recipe promoted from the concurrency chapter into the creation craft, the exposure bug with the defensive-copy fix, the equals/hashCode craft deepened, the with-pattern), and the pitfalls census with the ecosystem tour (the six traps and their fixes, Maven and Gradle, the JUnit test discipline, the coverage honesty).',
  status: 'complete',
  lessons: [
  lesson81,
  lesson82,
  lesson83,
  lesson8R
  ],
  plannedLessons: [],
}
