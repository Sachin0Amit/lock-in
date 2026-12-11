import type { Block } from '../../../src/data/library/types'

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
