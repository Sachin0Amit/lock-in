import type { Block, Lesson } from '../../src/data/library/types'
export const blocks81a: Block[] = [
  {
    kind: 'heading',
    text: 'The creation census: how objects come into being',
  },
  {
    kind: 'para',
    text: 'Here is a puzzle. A student’s Java and a professional’s Java use the same keywords. They call the same libraries. They compile with the same compiler. So where is the gap? The gap is rarely **syntax** — the grammar of the language. The gap is the choices. A professional chooses better at the few doors where a choice, once made, is read at every call site forever. Object creation is the first of those doors. Chapter 3 opened it honestly with the constructor census. This chapter — the craft chapter — walks the whole creation corridor. Lesson 8.1 owns the **idioms** — the habits the professionals share — for the moment when a plain constructor stops being the right answer. Lesson 8.2 then takes the object the builder hands over. It guards that object’s state with the immutability playbook. Lesson 8.3 prices the professional pitfalls. The unit review recites the whole chapter as one craft census.',
  },
  {
    kind: 'para',
    text: 'Start the census the way the club starts a season: by counting. Every object the Sahyadri Trek Club will ever hold came into being through a door somebody chose. The five members — objects. The three trails — objects. The itineraries — objects too. Each one was born through a door. The plain **constructor** of lesson 3.1 — the birth method that sets a new object’s first facts — is one door. The **static factory** — a named class method that hands you an object instead of you typing new — is a second door. It carries five wins the constructor cannot offer. The **builder** — a helper object that collects the facts one at a time and then makes the real thing — is a third door. It is built for the moment a parameter list grows past reading. And the census has negative doors too. One is the private constructor that refuses instantiation outright — no objects may be born there. Another is the dependency that is passed in rather than reached for. And because Java is **garbage collected** — a quiet cleaner picks up objects nobody uses anymore — the census also has a far end. References can outlive their work. And there is an honest way to close a resource when the last user walks away.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Static factory method',
        def: 'A public static method that returns an instance of its class. Trail.of("Kalsubai", 1646) is the club’s example — first met in lesson 3.1, priced in full here. In plain words: a named class method that hands you a ready object. And it is not the Factory Method pattern of the design-pattern books. No subclassing. No parallel hierarchy. Just a named, static door to an object.',
      },
      {
        term: 'Conventional factory names',
        def: 'from · of · valueOf · getInstance — the names the platform itself uses, and the names readers expect. A factory hiding behind an invented private name is a door nobody finds. The conventions keep every door visible. Use the names people already know.',
      },
      {
        term: 'Telescoping constructor pattern',
        def: 'The ladder of constructors that grows one optional parameter at a time — the club’s Trip went 2 → 4 → 6. Each rung delegates to the next, until the call site is a row of unnamed positions the reader must count. Counting positions is exactly how the silent swap sneaks in.',
      },
      {
        term: 'Builder pattern',
        def: 'A staging object that takes the required facts at its own door. It names every optional parameter at its call site — .seats(12) says which number is the seats. And it hands back one immutable object through a single build() door. Nothing real exists until build() says so.',
      },
      {
        term: 'Instance control',
        def: 'The class’s power to decide which instances exist: cache one, share it, guarantee a singleton. A constructor cannot promise that. A factory can.',
      },
      {
        term: 'Dependency injection',
        def: 'Passing an underlying resource IN through a constructor parameter — the roster tool handed the ledger — instead of the class reaching out and building its own. The tool owns its work; somebody else owns the ledger.',
      },
      {
        term: 'Obsolete reference',
        def: 'A reference the program will never read again, still naming an object — so the collector cannot see that the object is garbage. The pop-from-the-stack idiom nulls it, wiping the cell at the moment it dies.',
      },
      {
        term: 'The Integer cache',
        def: 'Integer.valueOf keeps one box for each value from −128 to 127. Two boxed 100s compare true with == because they are the same box. Two boxed 200s compare false because each is fresh. Same numbers, different luck — that is the trap.',
      },
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Creation is a design decision, not a formality',
    text: 'Every door in this census is visible to the compiler — and that is the whole point. A positional constructor tells the compiler only the TYPES of the arguments. A named factory, and a named builder parameter, tell the reader what each value MEANS. The reviewer sees it too. So does the examiner. Lesson 7.1’s silent-wrong-number lesson was this: the most dangerous bug is the one that raises no exception. The creation idioms are the structural cure for that same disease, given at the moment of birth. So choose the door that makes the wrong call hard to write. That one sentence is the whole chapter.',
  },
  {
    kind: 'heading',
    text: 'The static factory: five wins over the constructor',
  },
  {
    kind: 'para',
    text: 'Lesson 3.1 took the club’s Member class through its constructor census. Three doors: the full six-fact form, the three-fact newcomer form, the blank census form. All named Member. All invoked with new. The constructor is honest machinery, and nothing in this lesson retires it. But a constructor carries two structural limits. No good naming can repair either one. First, its name is always the class name — so every door of the census reads identically at the call site. Second, every call must allocate a fresh object, because the constructor’s whole contract is new. A static factory method is the second door a class can offer — a public static method that returns an instance. The club has been quietly using one since chapter 3, in Trail.of("Kalsubai", 1646). It is time to price what that of is buying.',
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
    caption: 'The creation doors. One class, Trail, offers two doors side by side: the constructor door and the static-factory door. The constructor is safe but silent — its name is fixed to the class name, every call must allocate, the return type is exactly Trail. The factory carries the five wins (a name, no new-object obligation, any return type, instance control, the provider door) — and it produces the very same Trail objects.',
    svg: jav81DoorsSvg(),
  },
  {
    kind: 'para',
    text: 'Price the wins one at a time, against the constructor door. The first win is a NAME. A constructor’s name is the class name. Every door of the 3.1 census read new Member(...). So the call site cannot say which door it took, or what the creation means. A factory has a whole dictionary. of names an aggregation. from names a conversion. valueOf is the verbose alternative. getInstance hands over the instance a parameter set describes. Trail.of("Kalsubai", 1646) tells the reader that the two facts aggregate into the trail. The second win is the no-new-object obligation. A constructor must allocate. A factory may hand back something it already had. The platform’s Boolean.valueOf(true) never creates — it returns one of the two constants on every call. That is caching made law. And it quietly opens the door to the fourth win before we reach it.',
  },
  {
    kind: 'para',
    text: 'The third win is any return TYPE. A constructor must return exactly its own class. A factory may declare an interface and keep the implementing class private. The caller gets the behaviour without the implementation. And the library may swap implementations without telling anyone. The fourth win is instance CONTROL. Because the factory decides what to return, it can guarantee that one instance, or a dozen, or none exist. The singleton is the case the examinations love. And a factory-backed singleton can even change its mind later without breaking its callers. The fifth win is the provider door. The factory may return a class that did not exist — that had not even been written — when the factory itself was written. Provided implementers register themselves at start-up. Whole frameworks stand on that one freedom. The database-connectivity world is the classic. Five wins, priced. The constructor keeps one honest virtue, and it matters: it is the door every reader knows how to look for.',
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
    text: 'None of this is club invention. The platform itself works this way. Integer.valueOf and Boolean.valueOf are the platform’s caching factories. BigInteger.valueOf converts a long into a big number. EnumSet.of aggregates enum constants into a set whose implementing class the caller never learns. List.of and Map.of build the immutable collections. The professional reads these names as promises: of aggregates, from converts, valueOf boxes, getInstance hands over the described instance. Then the professional writes the same promises into the club’s classes. A strangely named factory is a door hidden behind the bookcase. The conventional names are how the club keeps every door findable.',
  },
  {
    kind: 'para',
    text: 'Take the census to the trails, where chapter 3 first cashed it. The club’s three-trail roster — Kalsubai at 1,646 metres, Harishchandragad at 1,422, Rajgad at 1,318 — builds through the factory door in three named calls. And the altitude census rides unchanged: 1,646 + 1,422 + 1,318 = 4,386 metres. The same pin lesson 3.1 totalled through constructors. The factory changed the READING of the roster, not its arithmetic. The objects come out identical. The call sites come out honest. That is the pattern of every win in this chapter. The doors never change what the program computes. They change what the program can be caught not saying.',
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
      'Take the first creation, the trail roster. Through the constructor door the entry reads new Trail("Kalsubai", 1646) — legal, safe, and anonymous. Through the factory door it reads Trail.of("Kalsubai", 1646), and the word of says the two facts aggregate into one trail. The roster’s three entries — Kalsubai 1,646, Harishchandragad 1,422, Rajgad 1,318 — now read as three sentences instead of three counted positions.',
      'So, price the first win: the name. A constructor can only ever be called Trail. The factory carries a verb, and the verb survives into every maintenance review. When the club adds a fourth trail next season, the new line reads like its sisters. Through the constructor door it reads like every other Trail call the club ever wrote — whatever it meant.',
      'Now, the second creation, the roster’s guide-paid flag. new Boolean(true) must mint a fresh object on every call. Boolean.valueOf(true) hands back the same constant, call after call, season after season. The no-new-object obligation is the second win. The flag never costs an allocation again.',
      'Check the third creation, the club’s one rate card. A RateCard.getInstance() factory can guarantee that the whole club shares one object — instance control, the fourth win. A public constructor would let any caller mint a second card, and the club’s fees would quietly fork.',
      'Hence three creations, three wins priced at real call sites — a name, no new-object obligation, instance control. The two structural wins (any return type, the provider door) wait in the type of the result. The constructor door would have built all three objects correctly. The factory door builds them readably. Correct and readable — that is the prize.',
    ],
    answer: 'The factory door wins on reading, not arithmetic: the roster’s 4,386 metres, the flag’s zero allocations, the rate card’s one shared object — three creations, the same objects, better doors.',
  },
  {
    kind: 'para',
    text: 'The honest census prices the losses too. Loss one: a class that offers only factory doors — no public or protected constructor — cannot be subclassed. A subclass constructor has no door to call through. That is sometimes a cost. And sometimes it is exactly the point, since composition and immutability (lesson 8.2’s whole business) both prefer a sealed class. Loss two is findability. Constructors have their own section in the documentation. A factory is just a method among methods, invisible to a reader who was never told its name. The conventions are the cure — from, of, valueOf, getInstance are the names a scanning reader recognises. But the deeper limit is structural, and it is the next section’s whole subject. Factories, like constructors, take positional parameter lists. And a parameter list that grows stops being readable, no matter which door it enters.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The door that hides',
    text: 'A factory named makeTrail or buildOne is a public method that behaves like a door and is documented like a method. The reader scanning for "how do I create one of these" walks straight past it. The professional’s rule: when the door is a factory, use the conventional name — and say so in the class’s first line of documentation. The club’s Trail opens with the sentence "create trails through Trail.of". Six words that make the hidden door visible. And when the parameters grow past a handful, no name saves the positional list. That is the telescoping problem, and it is priced next.',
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
    text: 'The club’s Trip class was born small, the way classes are. In the founding season it needed two facts. Which trail? How many seats? A two-parameter constructor was exactly the right door. Every call read honestly, because two positions are two positions, and nobody miscounts two. Trip("Kalsubai", 12) is ambiguous to no one. Then the club grew, and the class grew with it. Fees arrived, so the trail fee became a parameter. Guides were booked by name, so the guide became a parameter. The guide’s own rate and the meeting-point transport followed later. Nobody made a bad decision at any single step. Every addition was honest. And still the class arrived at the 2026 season with a constructor ladder nobody could read.',
  },
  {
    kind: 'para',
    text: 'The ladder has a name, and the name is a warning: the **telescoping constructor pattern**. Each rung adds one more optional parameter and delegates upward. The 2-arg door inserts a default and calls the 4-arg. The 4-arg inserts its own defaults and calls the 6-arg. At the top, one constructor assigns every field. The mechanism works. It compiles. It runs. The defaults live in exactly one place per rung — precisely the chaining discipline lesson 3.1 taught. What breaks is not the class. What breaks is the call site. And the call site is where programs are read, reviewed and audited.',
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
    text: 'Now stand at the call site. The committee books the December Kalsubai walk — the trail fee 500 a seat, 12 seats, the guide Asha. The program writes the 4-argument call Trip("Kalsubai", 500, 12, "Asha"). Thirty-three characters. Two of them ints. None of them names. The compiler reads it perfectly: a String, an int, an int, a String. The types line up. The call compiles. The object is born. And the reader gets nothing. Which number is the fee? Which is the seats? The source cannot say. The documentation must. And the maintenance programmer at two in the morning will not. This is the ambiguity the compiler cannot catch, because the compiler checks types, not meanings — and both orders of the two ints are perfectly typed.',
  },
  {
    kind: 'para',
    text: 'Price the failure mode, because it is worse than unreadable — it is silent. The swapped call Trip("Kalsubai", 12, 500, "Asha") compiles just as cleanly: a String, an int, an int, a String. But it books a 12-rupee fee and 500 seats. The manifest is absurd — five hundred trekkers on one Kalsubai dawn. Yet the money looks right, because multiplication commutes: 12 × 500 = 6,000 = 500 × 12. The itinerary total is 6,000 + 2,400 = 8,400 either way. So even the club’s honest ledger check cannot flag the swap. That is lesson 7.1’s silent wrong number, echoed at the construction door. The program is wrong. The arithmetic agrees with itself. And nothing anywhere raises an exception.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'A wrong number, not an error — the 7.1 echo',
    text: 'Chapter 7’s first lesson priced the arithmetic door’s cruellest property: the wrong number that computes. The telescoping constructor plants the same property at the moment of birth. Swap two same-typed parameters. Every tool the platform offers — the compiler, the tests, the totals — stays green. Why? The types check, and the arithmetic commutes. The defence is not vigilance, because vigilance is what failed. The defence is structural: make the wrong call hard to write. First, though, the census owes the classic escape an honest reading — because the obvious fix is a trap of its own.',
  },
  {
    kind: 'figure',
    caption: 'The telescoping ladder. The Trip constructor grows 2 → 4 → 6 parameters as the seasons add facts, each rung honest in itself; beside it, the 4-argument call Trip("Kalsubai", 500, 12, "Asha") — 33 characters — with the two ints circled: which is the fee, which the seats? The swapped call compiles too, and its total even reads the same, because 12 × 500 = 500 × 12.',
    svg: jav81TelescopeSvg(),
  },
  {
    kind: 'para',
    text: 'The obvious escape is to stop putting facts in the parameter list. Build the object empty. Then set each fact by name. That is the **JavaBeans pattern** — a no-arg constructor plus a setter per field. And it solves exactly what telescoping could not. The call site becomes setSeats(12) followed by setGuide("Asha"). Every number is named. But the purchase is a trade, and the trade is a bad one. Construction is now spread across many calls, so a half-built Trip is representable — a trail with no seat count, an itinerary with a guide but no fee. And the class can no longer check its invariants once, at the door. Worse: the setters make the class mutable by construction. Lesson 7.3’s whole verdict — the one lesson 8.2 turns into a playbook — is that state which can change after birth must be guarded forever. Telescoping had safety and no names. JavaBeans has names and no safety. We want both — and both are coming.',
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
    text: 'The examinations ask this as recognition. A class shows constructors of two, four, then six parameters, each delegating to the next. Name the pattern (the telescoping constructor). Name its danger (positional ambiguity between same-typed parameters). Name the recommended cure (a builder, once the parameter count reaches a handful — four or so — especially with optional or identically typed parameters). The swapped-arguments trap is the pinned exam shape: two int parameters, either order legal, the program misbehaving at run time with no exception raised. Learn the table above and the question answers itself.',
  },
  {
    kind: 'heading',
    text: 'The builder walk: every parameter named',
  },
  {
    kind: 'para',
    text: 'The third alternative keeps what each door bought and drops what each cost. A builder is a staging object. Watch the walk. First the client creates it, handing it the required facts at its own door. Then it names every optional parameter at its call site. Then it calls build() and receives the finished object. The naming comes from the JavaBeans world — each parameter gets its own method. The safety comes from the telescoping world — nothing real exists until build(), so no half-built Trip is ever representable. And the finished object can be immutable, because it is born once, complete, with every field final. The 7.3 recipe arrives as a consequence of the idiom, not as a discipline remembered separately. The club’s itinerary class is the pinned walk.',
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
    text: 'The walk earns its name as a reading exercise. The required fact — the trail — stands at the builder’s own door, where it cannot be forgotten. A builder cannot exist without it. Every optional fact arrives named: .seats(12) cannot be misread as a fee, and .guide("Asha") cannot be misread as a trekker list. The build() call is the single moment of birth. After it the object is immutable — every field final, no setters anywhere, exactly the 7.3 recipe arriving for free. Now compare the walk with the 33-character positional call. Same facts. Same object. But one program must be deciphered, and the other simply reads.',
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
    text: 'The immutability is not decoration. It is the reason the builder exists. An object born complete with final fields has one state forever. It can be shared freely. It needs no defensive copying on read. And it cannot be corrupted by a caller’s careless setter. The full benefits census is lesson 8.2’s opening business. There this same itinerary meets the exposure bug and the with-pattern. A 14-seat variant is not a mutated December walk but a fresh itinerary — 500 × 14 + 2,400 = 9,400 rupees — with the old object untouched. And the builder composes with everything this lesson prices. The club could hand the builder a ledger through its own constructor parameter — the dependency-injection verdict below. And the finished itinerary will sit safely in a List of TripItinerary that no list can change.',
  },
  {
    kind: 'para',
    text: 'The census closes the pattern with its honest costs. A builder is verbose — a whole staging class for what telescoping did in three overloaded rungs. And it allocates one extra object per construction, the builder itself, before the real one exists. The professional’s rule of thumb comes from the same ground the pattern does. The builder earns its keep when the parameter count reaches a handful — around four, especially when parameters are optional or identically typed. Or when the class is on a trajectory that ends there. Starting with a builder early is cheaper than migrating to one late. The obsolete telescoping rungs, left behind after a migration, stick out exactly like the defaults they once inserted.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Invalid states unrepresentable',
    text: 'The phrase is the builder’s one-line philosophy. A half-built itinerary cannot exist, because the half-built thing is a Builder — a staging object with no totals, no ledger and no meaning yet — and the finished TripItinerary cannot be half-built, because build() is its only door and every field is final behind it. In five-year-old words: while the walk is still going, the thing in your hands is only the packing tray, not the tiffin. The tiffin appears once, at build() — full, closed, final. You can never meet a half-filled tiffin, because there is no such thing. Checks belong where the facts arrive: each builder method may refuse its own bad value, and build() may refuse combinations that are individually legal but jointly absurd. The class does not document "do not build this". The class makes this unbuildable. That is the difference between a convention and a door.',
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
    text: 'The walk deserves one long look as a picture, before the census moves to its verdicts. The chain below is the December itinerary end to end. The required fact at the staging door. Two named call sites. The one birth. And the ledger strip the club actually bills — 500 × 12 = 6,000 for the trail, 2,400 for the guide, 8,400 the honest total. Every box in the chain is a method call the reader can quote. No box requires counting.',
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
    text: 'The creation census closes with a handful of verdicts. A verdict is a short, structural ruling a professional issues without pausing, because each was priced long ago on somebody else’s bugs. Five follow, and then the pinned trap. Each verdict names the wrong door, names the right one, and moves on. The lineup: the utility class, the injected dependency, the unnecessary object, the obsolete reference, the finalizer. And then the Integer cache — not a verdict at all, but a fact of the platform that every examination rides.',
  },
  {
    kind: 'para',
    text: 'The first verdict: a class that is only static methods gets a private constructor. The club’s RosterMath is the case. totalFees and totalKm are pure roster arithmetic. They hold no state. They need no object. An instance of RosterMath would name nothing. The danger: Java hands every class with no explicit constructor a free public no-arg one. So new RosterMath() compiles and produces a nonsense object. Documentation cannot refuse a constructor. And abstract cannot either — an abstract class invites subclassing, and a subclass instantiates happily. The refusal has to be structural: a private constructor at the top of the class, throwing if it is ever called. The door itself says no.',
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
    text: 'The second verdict: when a class depends on an underlying resource, the resource comes IN through the constructor. The class never reaches out and builds its own. The club’s roster tool is the case. A TripLedgerTool that totals itineraries against the club’s ledger could weld its ledger in place as a field initialiser — new Ledger() inside the class. The weld looks convenient until the first test. The test wants a small fake ledger. But the tool already chose, at write time, the one ledger it will ever see. The static-utility version of the weld (one hardwired static ledger) and the singleton version (one INSTANCE handed to everyone) fail identically. Both answer the question "which ledger?" with "the one I decided on". The verdict: pass it in.',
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
    text: 'Say it as a picture: the hardwired tool has a ledger welded inside it, and every question about "which ledger?" must be answered by editing the class. The injected tool has a door, and the answer is whoever walks in. Dependency injection is the pattern’s formal name, and the name is bigger than the idea — the idea is one constructor parameter. In five-year-old words: the hardwired tool is a toy with the battery glued shut inside. The injected tool is a toy with a battery door. When the batteries die, you do not remake the whole toy. You open the little door and put new ones in. A test can hand in a toy battery too. The frameworks that manage thousands of such doors at scale are chapter 9’s doorstep. The idiom itself stays this small — and it is the reason a professional’s test suites run without touching a real file.',
  },
  {
    kind: 'para',
    text: 'The third verdict is a census of waste: objects created that the program never needed. Honesty first. Object creation in Java is cheap, and the modern collector makes small-object churn nearly free. The verdict is not "avoid objects". But a loop multiplies anything. And three shapes of that multiplication recur. The first is the duplicated literal: new String("Kalsubai") mints a fresh copy of a string that already exists, because the literal itself is the shared object. The second is the rebuild-per-call. A value computed once — the club’s rate card, or the regular expression the ground book compiles into a matcher — gets rebuilt on every call. A single static final field would hold it forever. The third is the **autoboxing tax** — the quiet cost of wrapping a primitive in a box object — and it deserves the algorithm.',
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
    text: 'The census names a fourth shape and hands its full pricing to lesson 8.3: string concatenation inside a loop. Each + copies the whole growing buffer into another fresh object — quadratic work, with the StringBuilder as the linear answer. And the verdict needs its counterweight read aloud, because the point is never "avoid creating objects". Objects are cheap. Clarity is dear. And a defensive copy — lesson 8.2’s fix for the exposure bug — is the cheapest object the club will ever make. The asymmetry is the real teaching. Creating an unnecessary object costs style and a little speed. Reusing an object that should have been copied costs correctness. When the two verdicts collide, correctness wins. Every time.',
  },
  {
    kind: 'para',
    text: 'The fourth verdict: a reference kept past its use is a memory leak the collector cannot see. The club’s TripQueue is the case. Trips queue for the season’s vans inside an array, and the queue pops by decrementing its size. But the popped trip’s name is still sitting in its cell. The array still references it. The collector treats every cell as equally live. And the program will never read that cell again. That is an **obsolete reference** — a name nobody will ever use again. And an obsolete reference retains not just its own object but every object that object names. A queue that grows through a busy season and drains by December keeps every trip it ever held alive by accident.',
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
    text: 'The fifth verdict is the platform’s own lesson, learned the hard way. **Finalizers and cleaners** — the "code that runs when I die" machinery — are dangerous and slow. They were never the resource door. The catalogue of failure is long. There is no guarantee they run promptly, and none that they run at all before the program exits. An uncaught exception inside one vanishes without a trace, possibly leaving other objects corrupted. Every object that carries one pays a severe performance penalty. The ground book’s own measurement prices the finalizer route at roughly fifty times the cost of the honest door. And there is a security hole, the finalizer attack. A malformed subclass runs its finalizer on an object whose constructor threw, resurrecting a half-built thing that should never have existed. The answer was already standing in lesson 5.2: try-with-resources. The class implements AutoCloseable, the caller closes it at the door, and the resource never waits on the collector’s mood.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The cleaner verdict — 5.2 was always the answer',
    text: 'The rule the examinations quote: never depend on a finalizer or cleaner for anything time-critical or state-changing — closing a file, releasing a lock, updating a ledger. The try-with-resources door from lesson 5.2 does deterministically what the finalizer only promises speculatively. The resource closes at the end of the block, exception or no exception. If a safety net is genuinely wanted behind a close() that a caller might forget, the ground book prices even that honestly. The net costs performance and buys a chance, not a guarantee. The club’s rule is the short one. The door, not the net.',
  },
  {
    kind: 'para',
    text: 'And so to the pinned trap. It is not a verdict but a fact of the platform, standing in examinations since boxed types existed. Integer.valueOf — which the compiler quietly writes for every Integer a = 100 assignment — keeps a cache: one box per value, from −128 to 127. Inside the range, two boxes are one object. Outside it, every boxing mints a fresh one. And the comparison operator == compares references, not values — so the cache makes its behaviour depend on the VALUE. A program that compares boxed 100s with == works. The same program comparing boxed 200s quietly does not.',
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
    text: 'The OCA/OCP shape: predict the output of == and equals on two boxed values. The honest rule is one line — == for primitives, equals for boxes. And the boundary is where the examination lives. 127 == 127 is true (the cache’s last shelf, 127 inside). 128 == 128 is false (the first value outside). The trap’s cruelty: the buggy code works in testing, where the small numbers live, and fails in production, where the big ones do. Any question mixing ==, boxes and a value near the boundary is this pin in costume.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The OCA lens on the whole lesson',
    text: 'Three recognitions carry this lesson’s exam weight. The telescoping recognition: a ladder of delegating constructors, the danger of same-typed adjacent parameters, the swapped call that compiles cleanly. The builder choice: given a many-parameter construction with optional or identically typed parameters, the answer is the builder — named call sites, immutable result, invalid states unrepresentable. And the Integer-cache trap: the == on boxes, the −128 to 127 range, the equals rule. All three appear as standing multiple-choice material. And none requires a line of memorised syntax — only the verdicts, which is why they are verdicts.',
  },
  {
    kind: 'para',
    text: 'The corridor continues. The object the builder handed over — trail Kalsubai, seats 12, guide Asha, total 8,400 — is immutable by construction. But immutability is a whole playbook, not a single final. Lesson 8.2 takes this very itinerary through the exposure bug. A mutable list of three trails leaks through a getter, and a caller’s fourth trail silently corrupts the census. It walks the defensive-copy fix at both doors. It revisits the equals and hashCode craft lesson 3.2 proved. And it meets the with-pattern — the 14-seat December variant at 500 × 14 + 2,400 = 9,400, a fresh itinerary with the old one untouched. Lesson 3.3’s records will close that playbook in a single line. Lesson 8.3 then prices the professional pitfalls — the null return against the Optional door, the boxed comparison met again, the quadratic concatenation, the float exactness, the hidden varargs array. And the unit review recites the chapter as one craft census.',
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
        explain: 'Line 1 is backwards, and that is the trap. The second win is the opposite: a static factory carries no new-object obligation at all. It may return a cached instance (Boolean.valueOf hands back the same constant on every call). That freedom is what makes instance control possible, which is line 3’s win. Line 0 is the first win (a name). Line 2 is the third (any return type). Line 4 is the fifth (the provider door). Every other line is a real win. Only line 1 states a constructor’s limitation as if it were the factory’s privilege.',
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
        explain: 'Both numbers are int, so either order satisfies the type check — the compiler checks types, not meanings. The swapped call, Trip("Kalsubai", 12, 500, "Asha"), compiles just as cleanly. The horror is quiet: a 12-rupee fee and 500 seats. And because 12 × 500 = 6,000 = 500 × 12, even the itinerary total looks honest. A wrong number, not an error — the 7.1 lesson echoed at the construction door. Option 0 is backwards (the call compiles). Option 1 names an exception that never arrives. Option 2 invents a silent null that nothing produces. Option 3 is the float-exactness trap of lesson 8.3, irrelevant to int rupees.',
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
        explain: 'Option 2 is the builder walk. The required fact stands at the Builder’s door. Every optional parameter is named at its call site. And build() returns an object whose fields are final — the invalid states unrepresentable. Option 0 is the telescoping call the whole section priced: positional, ambiguous, the two ints swappable. Option 1 is the JavaBeans escape — named, yes, but the object is mutable, and a half-built itinerary is representable mid-construction. Option 3 is a constructor in disguise: positional again, with a longer name. Option 4 builds a Trail, not an itinerary — the right door for the roster, the wrong one for the trip.',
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
        explain: 'Integer.valueOf keeps one cached box for every value from −128 to 127. So the two 100s are the SAME box, and == compares that one reference to itself — true. Both 200s sit outside the cache, so each assignment mints a fresh box, and == compares two different references — false. Option 0 forgets that == on boxes compares references, never contents. Option 1 overcorrects (inside the cache the references coincide). Option 3 inverts the cache’s range. Option 4 invents unpredictability — the −128 to 127 range is specified behaviour, which is exactly why the examination loves it. The honest doors: == for primitives, equals for boxes.',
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
        explain: 'A class of only static methods wants ZERO instances. The private constructor delivers exactly that — the refusal is structural, at the door, not a plea in the documentation. Option 1 fails twice over: an abstract class can be subclassed, the subclass instantiated, and the abstract keyword misleads readers into thinking the class was designed for inheritance. Option 2 hands out nonsense instances — there is nothing in a RosterMath object to own. Option 3 is the cleaner verdict’s warning: finalizers are dangerous and slow, and no resource is even open here to close. Option 4 is the singleton — the answer for classes wanting exactly ONE instance, not zero. The static methods need no instance at all.',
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

/* __ELI5_JAV_LESSON_CONST_SPLIT__ */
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

