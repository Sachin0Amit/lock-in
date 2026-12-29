import type { Block, Lesson } from '../../src/data/library/types'
export const blocks31a: Block[] = [
  {
    kind: 'heading',
    text: 'The roster becomes a type',
  },
  {
    kind: 'para',
    text: 'Chapter 2 priced every roster column with a type, walked the members through decisions, spelled their names as strings, and lined their rows into arrays. But all season long the club kept a member as five loose facts — an age here, a fee there — held together only by the good faith of whoever wrote the loop. This chapter merges the whole row into one thing a program can carry around, and lesson 3.1 owns the moment of birth: how a description of a shape becomes five living roster members. That moment has a name every Java programmer speaks daily — the constructor — and this lesson takes a full census of the doors the club’s Member class offers.',
  },
  {
    kind: 'para',
    text: 'A class is a blueprint: a named description of a shape — which fields exist and which methods work on them. An object, also called an instance, is one constructed thing built from that shape. The club’s own paperwork says it best: the class is the blank census form printed once, and the objects are the filled forms, one per member. The class Member describes six instance fields — one per roster column: name and city as String references, age, fee and km as int values, and tier as a single char letter. Declare the class once, construct from it freely: the 2026 roster is five objects of the one class Member, and every future joiner will be another object of the same shape.',
  },
  {
    kind: 'table',
    caption: 'The 2026 roster of the Sahyadri Trek Club — five members, six columns, and now one class to hold each row whole.',
    head: ['Member', 'Age', 'Home city', 'Tier', 'Annual fee (rupees)', 'km logged in 2026'],
    rows: [
      ['Asha', '34', 'Pune', 'G', '2,400', '412'],
      ['Bala', '28', 'Nashik', 'T', '1,800', '265'],
      ['Chetan', '41', 'Pune', 'M', '2,000', '388'],
      ['Divya', '25', 'Delhi', 'T', '1,800', '154'],
      ['Esha', '31', 'Delhi', 'G', '2,400', '301'],
    ],
  },
  {
    kind: 'para',
    text: 'Walk the six fields as ch. 2 priced them, because the type census survives the move into a class unchanged. The name and city fields are references — a Member object does not contain its name; it contains a reference that names a String object living elsewhere on the heap. The age, fee and km fields are int values — 34, 2,400 and 412 sit inside the object itself, in the value world. The tier field is a char — one letter, G for guide, T for trekker, M for maintenance, a single code unit from a three-letter alphabet. So ch. 2’s two worlds echo inside every object: reference fields hold addresses, primitive fields hold values, and an object is an honest container that mixes both kinds.',
  },
  {
    kind: 'para',
    text: 'The object itself is reached exactly the way ch. 2 reached every object: through a reference. The declaration Member m; creates no member — it creates a variable that can name one, and until something is constructed it names nothing at all. The expression new Member(...) does two things in one breath: it allocates a fresh object on the heap, and it runs the matching constructor to fill the object’s fields; the value of the whole expression is a reference to the newborn object. Assign that reference — Member asha = new Member(...) — and the variable names the object. Copy it — Member alias = asha — and two variables now name one object, because assignment copies the reference, never the object, precisely as the string world of ch. 2 promised.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Class',
        def: 'A named blueprint that bundles fields and the methods that operate on them. In Java every piece of code lives inside some class; the class describes the shape, never the individual facts.',
      },
      {
        term: 'Object (instance)',
        def: 'One constructed thing built from a class’s shape. The 2026 roster is five objects of the one class Member; each carries its own copy of the six instance fields.',
      },
      {
        term: 'Instance field',
        def: 'A field declared in the class but holding its value inside one object. Every object of the class carries its own six — Asha’s fee and Bala’s fee live in different objects and never touch.',
      },
      {
        term: 'State',
        def: 'The current values of an object’s instance fields — set at construction and changed afterwards only through the object’s methods, never spontaneously.',
      },
      {
        term: 'Constructor',
        def: 'The birth ritual of an object: a block declared with the class’s own name, no return type, invoked only in combination with new. Its job is to leave every instance field holding an honest starting value.',
      },
      {
        term: 'new operator',
        def: 'The stamp: allocates a fresh object on the heap and runs the matching constructor. The value of the whole expression is a reference to the newborn object — new never returns the object itself, only its address.',
      },
      {
        term: 'Constructor census',
        def: 'The count and classification of the constructors a class offers — which doors exist, which arguments each takes, and where every door’s work actually happens.',
      },
    ],
  },
  {
    kind: 'figure',
    caption: 'The blueprint and its instances. One class Member — the blueprint — carries the six instance fields as a shape; the new operator stamps five objects of that one class, one per roster member, each carrying its own six values. The bottom strip states the law the lesson keeps returning to: one class, many objects, and a Member variable holds a reference to a heap object.',
    svg: jav31BlueprintSvg(),
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Two shelves, one idea — the concepts live elsewhere, the Java lives here',
    text: 'The Object-Oriented Programming volume on this shelf owns the IDEAS — what a class is, what an object is, why encapsulation matters as a design principle. Cross-reference it for the concepts; this chapter owns the Java of them — the keywords, the braces, the constructor census, the exact rules the compiler enforces. And ch. 2’s two-worlds law is the ground everything here stands on: every reference field inside an object is a line to another heap object, every primitive field is a value in place. An object is not a departure from that law — it is the law’s biggest customer, with two reference fields and four value fields in every Member.',
  },
  {
    kind: 'algorithm',
    title: 'The Member class — the shape, before any member exists',
    lines: [
      { code: 'public class Member {', note: 'one class — the blueprint, in Member.java' },
      { code: '  private String name;', note: 'text — a reference naming a String object' },
      { code: '  private int age;', note: 'whole years — the value world' },
      { code: '  private String city;', note: 'text again — the reference world' },
      { code: '  private char tier;', note: 'one letter: G, T or M' },
      { code: '  private int fee;', note: 'whole rupees — 2,400 for a guide year' },
      { code: '  private int km;', note: 'whole kilometres logged in 2026' },
      { code: '}', note: 'fields declared — zero objects exist so far' },
    ],
    note: 'The private markers are the honest form from the start; the final section of this lesson prices exactly why they must be there. Ch. 1’s file census still governs: the public class lives in Member.java and compiles to Member.class — one blueprint per file, one file per public class.',
  },
  {
    kind: 'para',
    text: 'Six fields declared, zero members alive. The skeleton compiles, but no object exists anywhere in the program — a class declaration describes, and only construction produces. The blank form on the shelf is not a member; the club needs the moment the pen moves. That moment is the constructor’s entire job: set every instance field to an honest starting state, so the object is born finished — never half-enrolled, never half-paid. Java gives the club three ways to ask for that moment, and the constructor census begins.',
  },
  {
    kind: 'heading',
    text: 'The constructor census: three doors into one room',
  },
  {
    kind: 'para',
    text: 'A constructor is easy to recognise and easy to mis-declare. Its name is the class name — Member. It declares no return type — not void, nothing at all. It is invoked only in combination with the new operator, never on an existing object. Its parameter list is chosen from the facts at hand. The club’s full door takes all six facts: new Member("Asha", 34, "Pune", \'G\', 2400, 412) — the name Asha, the age 34, the city Pune, the tier letter G, the fee 2,400 and the 412 logged kilometres. Six assignments later, Asha’s object is born complete: one door, every fact, the renewal form of the census.',
  },
  {
    kind: 'algorithm',
    title: 'The full door — the 6-arg constructor',
    lines: [
      { code: '  public Member(String name, int age, String city,', note: 'the constructor’s name IS the class name' },
      { code: '                char tier, int fee, int km) {', note: 'six parameters — the full form' },
      { code: '    this.name = name;', note: 'this.name is the field; name is the parameter' },
      { code: '    this.age = age;', note: 'the same spelling on every field' },
      { code: '    this.city = city;', note: 'parameters shadow fields — this names the object' },
      { code: '    this.tier = tier;', note: 'one letter — G, T or M' },
      { code: '    this.fee = fee;', note: 'whole rupees' },
      { code: '    this.km = km;', note: 'the sixth assignment — every field set' },
      { code: '  }', note: 'no return statement — constructors return nothing' },
    ],
    note: 'The this keyword names the implicit parameter — the object being constructed — so this.name is the field while the bare name is the parameter. Writing name = name would assign the parameter to itself, a silent no-op the compiler cannot flag.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The four constructor facts every exam asks',
    text: 'AP CS A and the OCA/OCP registers both drill the recognition questions. First, the constructor’s name equals the class name — always, no exceptions. Second, it has no return type — writing public void Member(...) declares an ordinary METHOD that happens to share the class’s name, a classic trap. Third, it is always invoked with new. Fourth, a constructor cannot be applied to an existing object to reset it — asha.Member(...) is a compile-time error, because construction happens once, at birth. All four facts are standing multiple-choice material; the void trap is the one people miss under pressure.',
  },
  {
    kind: 'para',
    text: 'Why three doors rather than one? Because the club’s paperwork arrives in three shapes. The renewal form carries all six facts — the full door serves it. The newcomer form carries three: name, age and city — Farid has paid nothing yet and walked nothing yet, so his honest defaults are fee 0, km 0 and the trekker tier letter T, a trekker until the committee promotes him. The blank census form carries nothing at all: the placeholder name Newcomer, the club’s minimum joining age 18, the home city Pune — and then the same newcomer defaults. Three real situations, three constructors, one class: Java calls it overloading, and the constructor census is the club’s first act of design.',
  },
  {
    kind: 'algorithm',
    title: 'The other two doors — and the chain that joins all three',
    lines: [
      { code: '  public Member(String name, int age, String city) {', note: 'the newcomer door — three facts' },
      { code: "    this(name, age, city, 'T', 0, 0);", note: 'calls the 6-arg — trekker tier, fee 0, km 0' },
      { code: '  }', note: 'the defaults live in exactly one place' },
      { code: '  public Member() {', note: 'the blank census form' },
      { code: '    this("Newcomer", 18, "Pune");', note: 'chains through the newcomer door' },
      { code: '  }', note: 'no assignments here — none duplicated anywhere' },
    ],
    note: 'A this(...) call must be the FIRST statement of the constructor — the rule is absolute, and the reason is order: the chained constructor finishes the birth before the caller adds anything. The 6-arg body is the one room where all six fields are assigned; the 3-arg inserts the newcomer defaults and delegates; the no-arg delegates again.',
  },
  {
    kind: 'para',
    text: 'The novice writes three constructors as three unrelated rituals — and quietly writes the newcomer defaults twice, once in each of two bodies. The craft answer is the chain above: the 3-arg door’s single statement is this(...) with the newcomer facts plus the honest defaults inserted, so it CALLS the 6-arg door; the no-arg door chains through the 3-arg. One room — the 6-arg body — holds all six assignments, and no default is ever written twice. When the committee someday changes the newcomer tier, exactly one line changes. That is the pinned law of the census: one initialization path, never duplicated.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Construct the roster through all three doors and predict every field',
    steps: [
      'Take the paperwork door by door. The five renewals carry every fact, so each walks the full door: for Asha the call supplies six arguments — the name Asha, age 34, city Pune, tier letter G, fee 2,400 and km 412 — and the one room assigns all six fields in order.',
      'So, predict Asha before running anything: her object is born with name Asha, age 34, city Pune, tier G, fee 2,400 and km 412 — six assignments, one construction, no defaults consulted and no surprises possible.',
      'Now, Farid walks the newcomer door: new Member("Farid", 26, "Pune") supplies the three facts he actually has, and the chain inserts the honest defaults — the trekker tier letter with fee 0 and km 0. Nothing collected, nothing walked, and the program does not pretend otherwise.',
      'Check the blank form: the no-arg door chains through the newcomer door with the placeholder facts — Newcomer, 18, Pune — and inherits the same newcomer defaults, so every one of the six fields is still predictable before the program runs.',
      'Hence the census holds through the object world: the five renewals carry fees 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400 rupees — the ch. 2 fee pin riding the constructors unchanged — while Farid’s honest 0 and the blank form’s 0 add nothing to it.',
    ],
    answer: 'Asha is born 34, Pune, G, fee 2,400, km 412; Farid is born a Pune trekker with fee 0 and km 0; the blank form is Newcomer, 18, Pune with the same newcomer defaults. The five roster fees total 10,400 rupees — the pin held through the object world.',
  },
  {
    kind: 'equation',
    latex: '2400 + 1800 + 2000 + 1800 + 2400 = 10400',
    note: 'The fee census rides the constructors: the five renewal doors carry the same five fees ch. 2 totalled, and the sum is the same 10,400 — objects change how the facts are held, not what they add up to.',
  },
  {
    kind: 'table',
    caption: 'The three doors of the constructor census and the state each produces — every field predictable before the program runs.',
    head: ['Door', 'The call', 'The state produced'],
    rows: [
      ['the full form', 'new Member with six arguments — Asha, 34, Pune, G, 2,400, 412', 'Asha · 34 · Pune · G · fee 2,400 · km 412'],
      ['the newcomer form', 'new Member with three arguments — Farid, 26, Pune', 'Farid · 26 · Pune · T · fee 0 · km 0'],
      ['the blank form', 'new Member with no arguments', 'Newcomer · 18 · Pune · T · fee 0 · km 0'],
    ],
  },
  {
    kind: 'para',
    text: 'Every construction, whatever door it enters, ends in the same room — and the next questions belong to the compiler. Given three same-named constructors, how does the compiler choose among them when a call arrives? And what became of the free constructor the compiler used to hand out, the day the club declared its first door? The first question is overloading resolution and the signature; the second is the honest trap that has caught every Java programmer at least once. Both answers, and the whole ladder a construction climbs, wait just ahead.',
  },
]

// ---------------------------------------------------------------------------
// seat 31 part part-jav31-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE INITIALIZATION LADDER: three rungs — static     */
/* once per class, instance field initializers every object, the       */
/* constructor body every object — walked on one live construction.   */
/* ------------------------------------------------------------------ */

function jav31LadderSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 434" role="img" aria-label="The initialization ladder, walked on one construction. Rung one, static: static field initializers and static blocks run once per class, when the class is first loaded — the Member witness sets count = 0. Rung two, instance fields: every object first takes the language defaults, then the field initializers run in declaration order — city = Pune before any body runs. Rung three, the constructor body: the one room assigns all six fields and increments the shared counter. On the witness construction of Divya the class loads once, city is initialized, the body sets name Divya, age 25, city Delhi, tier T, fee 1,800, km 154, and count moves 0 to 1; five constructions leave Member.count at 5. A construction that begins with this(...) runs the chained constructor first.">`)
  parts.push(`<defs><marker id="jav31bArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#94a3b8"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the initialization ladder — walked on one construction</text>`)
  // rung 1 — static
  parts.push(`<rect x="24" y="44" width="348" height="88" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="198" y="68" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">RUNG 1 · STATIC — once per class</text>`)
  parts.push(`<text x="198" y="90" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">static field initializers + static blocks</text>`)
  parts.push(`<text x="198" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">run when the class first loads · witness: count = 0</text>`)
  // rung 2 — instance field initializers
  parts.push(`<rect x="24" y="154" width="348" height="88" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="198" y="178" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">RUNG 2 · INSTANCE FIELDS — every object</text>`)
  parts.push(`<text x="198" y="200" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">defaults first, then field initializers, in order</text>`)
  parts.push(`<text x="198" y="222" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">witness: city = "Pune" before any body runs</text>`)
  // rung 3 — the constructor body
  parts.push(`<rect x="24" y="264" width="348" height="88" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="198" y="288" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">RUNG 3 · CONSTRUCTOR BODY — every object</text>`)
  parts.push(`<text x="198" y="310" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the one room: six assignments, then count++</text>`)
  parts.push(`<text x="198" y="332" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">every door pays this rung — none can dodge it</text>`)
  // ladder arrows
  parts.push(`<line x1="44" y1="132" x2="44" y2="152" stroke="#94a3b8" stroke-width="1.5" marker-end="url(#jav31bArrow)"/>`)
  parts.push(`<line x1="44" y1="242" x2="44" y2="262" stroke="#94a3b8" stroke-width="1.5" marker-end="url(#jav31bArrow)"/>`)
  // witness panel
  parts.push(`<rect x="396" y="44" width="380" height="308" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<text x="586" y="72" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">witness — one construction</text>`)
  parts.push(`<text x="586" y="92" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">new Member("Divya", 25, "Delhi", T, 1800, 154)</text>`)
  parts.push(`<text x="416" y="122" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">1 · the class loads — rung 1 once: count = 0</text>`)
  parts.push(`<text x="416" y="146" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">2 · rung 2: defaults, then city = "Pune"</text>`)
  parts.push(`<text x="416" y="170" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">3 · rung 3, the room: all six fields assigned</text>`)
  parts.push(`<text x="416" y="194" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">4 · count++ — the shared counter 0 → 1</text>`)
  parts.push(`<text x="416" y="218" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">5 · rung 1 never runs again — once means once</text>`)
  parts.push(`<line x1="416" y1="236" x2="756" y2="236" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="586" y="260" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">five constructions, one shared counter</text>`)
  parts.push(`<text x="586" y="282" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">leave Member.count == 5</text>`)
  parts.push(`<text x="586" y="304" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the pinned census</text>`)
  // law strip
  parts.push(`<rect x="24" y="366" width="752" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="390" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">static once per class · instance fields and body on every construction</text>`)
  parts.push(`<text x="400" y="412" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">a construction that begins with this(...) runs the chained constructor first</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks31b: Block[] = [
  {
    kind: 'para',
    text: 'The compiler’s side of the census comes first. Three doors share one name, so when a call arrives the compiler must choose among them — a process called overloading resolution. The mechanism is honest bookkeeping: match the argument list, value by value, against each constructor’s parameter list, and pick the door that fits. The matching is described by the signature — a method’s signature is its name plus its parameter types, in order, and nothing else. The call new Member("Farid", 26, "Pune") offers a String, an int and a String, so it matches the three-parameter signature and no other; six arguments would match the full door; none matches the no-arg door exactly.',
  },
  {
    kind: 'table',
    caption: 'The signature census of Member — three doors, three signatures, one name. The return type is not part of a signature, and constructors have none anyway.',
    head: ['Door', 'Signature', 'Serves'],
    rows: [
      ['the full form', 'Member(String, int, String, char, int, int)', 'the renewal — all six facts'],
      ['the newcomer form', 'Member(String, int, String)', 'name, age, city — honest defaults for the rest'],
      ['the blank form', 'Member()', 'the placeholder census form'],
    ],
  },
  {
    kind: 'para',
    text: 'Watch the resolution fail, because failure is instructive. The call new Member("Farid", 26) offers two arguments, and no door offers a two-parameter signature — the compile stops right there, and the compiler reports that no constructor matches the given types. Two equally good matches would stop the compile just as firmly: the compiler refuses to guess between doors. And a signature fact worth pinning: parameter NAMES are not part of the signature, so two constructors differing only in what they call their parameters do not differ at all. Only the types, in order, distinguish doors — (String, int, String) and (String, String, int) are different signatures even though they involve the same three types.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The signature traps the registers plant',
    text: 'OCA and OCP questions love the recognition drill: which constructor does THIS call invoke? Recite the signature law before answering — name plus parameter types, in order, and the return type is not part of it. The planted traps: two same-signature constructors differing only in parameter names, which the compiler rejects as duplicates; a call with a missing or extra argument, which matches nothing; and the void trap from the previous section — public void Member(...) is not a constructor at all, so it never enters the census. AP CS A asks the same drill in its class-and-object units: match the call to the header, types first, names never.',
  },
  {
    kind: 'para',
    text: 'Now the honest trap of the whole subject: the vanishing default constructor. A class that declares NO constructor at all receives one from the compiler, free of charge — a no-argument constructor that sets every field to the language defaults: numbers to 0, booleans to false, references to null. The gift is conditional in the strictest way: the moment you declare any constructor of your own — the full door, say — the free one vanishes. The club’s first draft declared only the 6-arg door, and the enrolment desk’s blank-form line, new Member(), stopped compiling that afternoon. The remedy is the census’s third door: the club declares its own no-arg constructor, and the blank form works again.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The free constructor vanishes — and the invisible defaults stay',
    text: 'Two cautions travel together. First, the free no-arg constructor exists ONLY while the class declares no constructor at all; one declaration of your own withdraws the gift entirely, and new ClassName() becomes a compile-time error. Second, even when defaults exist — the free ones or a forgotten assignment in your own body — relying on them is poor practice: a field initialized invisibly to 0, false or null makes every reader of the code do mental archaeology. The club’s rule is stricter and simpler: every field assigned on every path, which the one room guarantees. Fields always get defaults; local variables never do — a local must be explicitly initialized before use, a distinction the exams also ask.',
  },
  {
    kind: 'table',
    caption: 'The field-default census — what an unassigned field quietly holds. Local variables obey none of this: they must be initialized before use or the compile fails.',
    head: ['Field kind', 'Default if never assigned'],
    rows: [
      ['numeric (int, long, double …)', '0 — the honest zero'],
      ['boolean', 'false'],
      ['reference (String, any class)', 'null — names no object'],
      ['char', 'the character with code unit 0'],
    ],
  },
  {
    kind: 'heading',
    text: 'The initialization ladder: three rungs, one construction',
  },
  {
    kind: 'para',
    text: 'Where does initialization actually happen? Java offers three places, and the ladder pins their order. Rung one: static field initializers and static blocks — these run ONCE per class, when the class is first loaded, before any object exists. Rung two: instance field initializers — these run for EVERY object, in declaration order, after every field has taken its language default. Rung three: the constructor body — every object again. And one rule glues the census to the ladder: a construction that begins with this(...) runs the chained constructor FIRST, with the arguments supplied — so Farid’s 3-arg door hands its newcomer facts to the 6-arg room, which walks rungs two and three on the object’s behalf; only after the room finishes does the caller’s own body run, and the 3-arg body is empty.',
  },
  {
    kind: 'algorithm',
    title: 'The ladder-annotated Member — every rung visible in the source',
    lines: [
      { code: 'public class Member {', note: 'the census, ladder-annotated' },
      { code: '  private static int count = 0;', note: 'RUNG 1 — a static initializer: once, at class load' },
      { code: '  static { System.out.println("class loaded"); }', note: 'RUNG 1 — a static block: also once, in declaration order' },
      { code: '  private String city = "Pune";', note: 'RUNG 2 — an instance initializer: every object, before any body' },
      { code: '  private String name;', note: 'the remaining fields take the language defaults first' },
      { code: '  private int age;', note: '0 until the room assigns it' },
      { code: '  private char tier;', note: 'the code-unit-0 character until assigned' },
      { code: '  private int fee;', note: '0 until the room assigns it' },
      { code: '  private int km;', note: '0 until the room assigns it' },
      { code: '  public Member(String name, int age, String city,', note: 'the one room begins' },
      { code: '                char tier, int fee, int km) {', note: 'six parameters, six assignments' },
      { code: '    this.name = name;', note: 'RUNG 3 — the body, after rung 2' },
      { code: '    this.age = age;', note: 'the shape of the room is unchanged' },
      { code: '    this.city = city;', note: 'overwrites the initializer for Delhi members' },
      { code: '    this.tier = tier;', note: 'one letter — G, T or M' },
      { code: '    this.fee = fee;', note: 'whole rupees' },
      { code: '    this.km = km;', note: 'whole kilometres' },
      { code: '    count++;', note: 'the shared counter — every door pays this line' },
      { code: '    System.out.println("born: " + name);', note: 'the birth line the predict-the-output genre prints' },
      { code: '  }', note: 'the room ends — the object is born finished' },
    ],
    note: 'One increment line, placed in the one room, counts every construction from every door. Move it to the 3-arg body instead and the full door would dodge the count — which is exactly why the census keeps one room.',
  },
  {
    kind: 'para',
    text: 'The static counter deserves its own reading, because it is the chapter’s first class-level field. private static int count = 0 declares ONE copy — it belongs to the class, not to any object, and it is not present inside any of the five roster objects. It exists even when no object does, the way Math.PI and System.out exist before any program constructs anything. Because count++ lives in the one room, every door pays it: the 3-arg chains into the room, the no-arg chains through the 3-arg into the room, and no construction can dodge the line. So the pinned census falls out: constructing the five roster members leaves Member.count == 5 — five increments on one shared field, read through the class name, never through an object.',
  },
  {
    kind: 'figure',
    caption: 'The initialization ladder. Rung 1 — static field initializers and static blocks — runs once per class, at first load, setting the shared counter to 0. Rung 2 — the language defaults, then instance field initializers in declaration order — runs for every object: city = Pune before any body. Rung 3 — the one room — assigns all six fields and increments the counter. The witness panel walks one construction of Divya, and the census: five constructions leave Member.count at 5.',
    svg: jav31LadderSvg(),
  },
  {
    kind: 'para',
    text: 'Rung two’s witness is the single line private String city = "Pune"; — every object, before any body runs, gets its city field set to Pune; the room then overwrites it for Divya and Esha, whose Delhi arrives as a constructor argument. Why want a rung two at all? Because when every constructor needs the same initial value, the initializer states it once, at the declaration, where the field itself is described — the honest alternative to writing the same assignment into every door. The club keeps exactly one instance initializer; everything else the club needs to say about a newborn member is said in the room. The three rungs are not in competition — they are a division of labour, and knowing which rung a line belongs to is half of reading anyone else’s class.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Why the keyword is static — a holdover with three past lives',
    text: 'The word arrived in C meaning "stays put": a local variable that survives between calls to its block. C then reused it for a second, unrelated job — globals and functions invisible outside their file — and C++ reused it again for a third: members that belong to a class but to no object of it. Java kept the keyword with only that third meaning, which is why "static" feels meaningless here: what Java wants to say is simply CLASS-LEVEL, and some object-oriented languages indeed call these class fields. When you read static in Java, translate it on sight — one copy, at class level, shared.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk the ladder on one construction, with the counter',
    steps: [
      'Take the program’s first construction to be Divya’s renewal — new Member("Divya", 25, "Delhi", T, 1800, 154) — and note that the class has never been loaded before this moment.',
      'So, rung 1 fires exactly once, now: the class loads, the static initializer sets count = 0, and the static block prints its "class loaded" line — the only time that line will ever appear.',
      'Now, rungs 2 and 3 run for Divya’s object: every field first takes its language default, then the city initializer sets "Pune"; then the room assigns name Divya, age 25, city Delhi — overwriting the initializer — tier T, fee 1,800, km 154, and finally count++ lifts the shared counter from 0 to 1.',
      'Check the census against the roster: the other four members’ constructions each repeat rungs 2 and 3 — four more increments, 2, 3, 4, 5 — while rung 1 never runs again, because once means once.',
      'Hence the pinned verdict: after constructing the five roster members, Member.count == 5 — one class-level copy, five increments — and a sixth construction, Farid’s, would take it to 6, one step past the census.',
    ],
    answer: 'One construction costs: one class load (rung 1, once ever), one pass of defaults-plus-initializers (rung 2), one pass of the body (rung 3). Five constructions leave Member.count == 5; Farid’s would make it 6.',
  },
  {
    kind: 'table',
    caption: 'The ladder census — when each rung runs, what it runs, and the Member witness.',
    head: ['Rung', 'When it runs', 'What runs', 'The Member witness'],
    rows: [
      ['1 · static', 'once per class, at first load', 'static field initializers + static blocks, in order', 'count = 0 · the "class loaded" line'],
      ['2 · instance fields', 'every object', 'language defaults, then field initializers, in order', 'city = "Pune" before any body'],
      ['3 · constructor body', 'every object', 'the one room — all six assignments, then count++', 'Divya: 25, Delhi, T, 1,800, 154 · count 0 → 1'],
    ],
  },
  {
    kind: 'para',
    text: 'The predict-the-output genre turns the ladder into a standing exam format, so walk one program aloud before the exercises do it for you. The ladder-annotated class prints "class loaded" from its static block and "born: " plus the name from the room. A main method constructs Divya first, then Asha, then prints Member.count. The console answers in four lines: the class-load line arrives with the FIRST construction and never again, the two birth lines arrive with each body, and the counter reports 2 — two increments on the one shared copy. The trap is believing the static block re-runs per object; it does not, and the table below is the whole proof.',
  },
  {
    kind: 'table',
    caption: 'The console census of the two-construction program — each line and the rung that printed it.',
    head: ['Console line', 'Why it appears'],
    rows: [
      ['class loaded', 'rung 1 — the static block, once, when Divya’s construction first loads the class'],
      ['born: Divya', 'rung 3 — Divya’s constructor body, after her rung 2'],
      ['born: Asha', 'rung 3 — Asha’s body; rung 1 does NOT repeat'],
      ['count: 2', 'the shared static counter after two increments'],
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Static versus instance — the trivia that never leaves',
    text: 'The OCA register’s favourite drill pairs with the ladder. A static method has no this parameter — it does not operate on an object, so it may read and write static fields but never instance fields, which exist only inside objects. Calling a static method through an object reference is legal but misleading, which is why the house style writes Member.count and Math.pow, never asha.count. AP CS A asks the same census from the other side: static members belong to the class, one copy; instance members belong to each object, one copy apiece. Five roster members, five age fields, one count field — that arithmetic is the whole distinction.',
  },
  {
    kind: 'para',
    text: 'The census and the ladder together are the entire story of new: three doors resolved by signature, one room where the work happens, and a fixed order of initialization that no construction can reorder. The craft literature now asks an uncomfortable question — should the club be handing out objects through constructors at all? A constructor cannot even say what it builds; its name is frozen at the class name, and a second door with the same signature is illegal. The factory door answers that, and beyond it waits the builder for the day the parameter list grows long. Both wait in the next section — along with the wall the club builds around its fee field.',
  },
]

// ---------------------------------------------------------------------------
// seat 31 part part-jav31-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE CONSTRUCTOR CENSUS: three doors into one room — */
/* the 3-arg chains to the 6-arg with this(...), the no-arg chains     */
/* through the 3-arg; every door ends in the one room.                 */
/* ------------------------------------------------------------------ */

function jav31CensusSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 410" role="img" aria-label="The constructor census: three doors into one room. Door one, the full form: new Member with six arguments — Asha, 34, Pune, tier G, 2,400, 412 — and it enters the room directly. Door two, the newcomer form: new Member with three arguments — Farid, 26, Pune — and its single statement calls this with the trekker tier letter and zeros for fee and km, entering the same room. Door three, the blank form: new Member with no arguments — it calls this with Newcomer, 18, Pune, chaining through door two and onward into the same room. The one room is the 6-arg constructor body, the only place all six fields are assigned, where the shared counter is incremented. Every door ends in the one room — one initialization path, never duplicated.">`)
  parts.push(`<defs><marker id="jav31cBlue" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<defs><marker id="jav31cViolet" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#7c3aed"/></marker></defs>`)
  parts.push(`<defs><marker id="jav31cAmber" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#d97706"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the constructor census — three doors, one room</text>`)
  // door 1 — the full form
  parts.push(`<rect x="24" y="48" width="320" height="84" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="184" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">DOOR 1 · the full form</text>`)
  parts.push(`<text x="184" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">new Member("Asha", 34, "Pune",</text>`)
  parts.push(`<text x="184" y="114" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">'G', 2400, 412)</text>`)
  // door 2 — the newcomer form
  parts.push(`<rect x="24" y="150" width="320" height="84" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="184" y="172" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">DOOR 2 · the newcomer form</text>`)
  parts.push(`<text x="184" y="196" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">new Member("Farid", 26, "Pune")</text>`)
  parts.push(`<text x="184" y="216" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#7c3aed">chains: this(name, age, city, 'T', 0, 0)</text>`)
  // door 3 — the blank form
  parts.push(`<rect x="24" y="252" width="320" height="84" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`)
  parts.push(`<text x="184" y="274" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#d97706">DOOR 3 · the blank form</text>`)
  parts.push(`<text x="184" y="298" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">new Member()</text>`)
  parts.push(`<text x="184" y="318" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#d97706">chains: this("Newcomer", 18, "Pune")</text>`)
  // the chain arrow from door 3 up into door 2
  parts.push(`<line x1="184" y1="250" x2="184" y2="238" stroke="#d97706" stroke-width="2" marker-end="url(#jav31cAmber)"/>`)
  // the one room
  parts.push(`<rect x="500" y="100" width="276" height="190" rx="10" fill="#1e293b"/>`)
  parts.push(`<text x="638" y="130" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">THE ONE ROOM</text>`)
  parts.push(`<text x="638" y="158" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">the 6-arg constructor body</text>`)
  parts.push(`<text x="638" y="180" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">the only place all six fields</text>`)
  parts.push(`<text x="638" y="202" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">are assigned · count++ lives here</text>`)
  parts.push(`<text x="638" y="232" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">one path — never duplicated</text>`)
  // arrows into the room
  parts.push(`<line x1="344" y1="108" x2="498" y2="138" stroke="#2563eb" stroke-width="2" marker-end="url(#jav31cBlue)"/>`)
  parts.push(`<text x="426" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#2563eb">direct — six arguments</text>`)
  parts.push(`<line x1="344" y1="192" x2="498" y2="172" stroke="#7c3aed" stroke-width="2" marker-end="url(#jav31cViolet)"/>`)
  parts.push(`<text x="422" y="160" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#7c3aed">this(...) — chained</text>`)
  // law strip
  parts.push(`<rect x="24" y="352" width="752" height="40" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="378" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">every door ends in the one room — one initialization path, never duplicated</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE STATIC COUNTER WALK: the class-level count   */
/* takes one increment per construction: 0 → 5 across the roster.     */
/* ------------------------------------------------------------------ */

function jav31CounterSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 296" role="img" aria-label="The static counter walk. The class Member holds one static field count — a single copy at class level, not present in any object. Five constructions walk it: constructing Asha runs the increment and the counter reads 1; Bala takes it to 2; Chetan to 3; Divya to 4; Esha to 5. The progression runs 0 to 1 to 2 to 3 to 4 to 5 — one increment per construction, the census pinned at 5.">`)
  parts.push(`<defs><marker id="jav31eGray" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#94a3b8"/></marker></defs>`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the static counter — one copy, five constructions</text>`)
  // the class-level counter bar
  parts.push(`<rect x="24" y="44" width="752" height="60" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="48" y="70" text-anchor="start" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">class Member · static int count</text>`)
  parts.push(`<text x="752" y="70" text-anchor="end" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">ONE copy — class level</text>`)
  parts.push(`<text x="400" y="90" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">not present in any object — every construction writes the same one</text>`)
  // five construction chips, each writing the one counter
  const walk = [
    { name: 'Asha', reads: 1 },
    { name: 'Bala', reads: 2 },
    { name: 'Chetan', reads: 3 },
    { name: 'Divya', reads: 4 },
    { name: 'Esha', reads: 5 },
  ]
  for (let i = 0; i < walk.length; i++) {
    const x = 40 + i * 146
    const cx = x + 68
    parts.push(`<line x1="${cx}" y1="130" x2="${cx}" y2="106" stroke="#94a3b8" stroke-width="1.5" marker-end="url(#jav31eGray)"/>`)
    parts.push(`<rect x="${x}" y="132" width="136" height="84" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
    parts.push(`<text x="${cx}" y="158" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">${walk[i].name}</text>`)
    parts.push(`<text x="${cx}" y="180" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">count++</text>`)
    parts.push(`<text x="${cx}" y="202" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">counter reads ${walk[i].reads}</text>`)
  }
  // the progression
  parts.push(`<text x="400" y="250" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">0 → 1 → 2 → 3 → 4 → 5</text>`)
  parts.push(`<text x="400" y="280" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">one increment per construction — the census pins it at 5</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE ACCESS BOUNDARY: private fields behind a wall, */
/* getFee() the door reads pass through, the rogue write refused.      */
/* ------------------------------------------------------------------ */

function jav31WallSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 340" role="img" aria-label="The access boundary. The class Member keeps its fields private behind a wall: name, age, city, tier, fee 2,400, km 412. A caller’s read, ledger.getFee(), passes through the accessor door and 2,400 returns. A caller’s write, asha.fee = 0, is refused at the gate — private means no code outside the class may mention the field by name. Private fields plus public accessors plus constructors keep the fee census at 10,400.">`)
  parts.push(`<defs><marker id="jav31fGreen" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#059669"/></marker></defs>`)
  parts.push(`<defs><marker id="jav31fRed" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#dc2626"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the access boundary — reads at the door, writes refused at the gate</text>`)
  // the caller’s two attempts
  parts.push(`<rect x="24" y="64" width="272" height="84" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="160" y="88" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">THE READ</text>`)
  parts.push(`<text x="160" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">ledger.getFee()</text>`)
  parts.push(`<text x="160" y="136" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">→ returns 2,400 — allowed</text>`)
  parts.push(`<rect x="24" y="176" width="272" height="84" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="160" y="200" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">THE WRITE</text>`)
  parts.push(`<text x="160" y="224" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">asha.fee = 0</text>`)
  parts.push(`<text x="160" y="248" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">→ refused at the gate</text>`)
  // the wall
  parts.push(`<rect x="336" y="48" width="440" height="224" rx="10" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/>`)
  parts.push(`<text x="556" y="76" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">class Member — the fields behind the wall</text>`)
  const chips = [
    { x: 356, y: 92, label: 'name' },
    { x: 486, y: 92, label: 'age' },
    { x: 616, y: 92, label: 'city' },
    { x: 356, y: 134, label: 'tier' },
    { x: 486, y: 134, label: 'fee = 2,400' },
    { x: 616, y: 134, label: 'km = 412' },
  ]
  for (const c of chips) {
    const stroke = c.label === 'fee = 2,400' ? '#d97706' : 'none'
    const sw = c.label === 'fee = 2,400' ? 1.5 : 0
    parts.push(`<rect x="${c.x}" y="${c.y}" width="116" height="30" rx="6" fill="#334155" stroke="${stroke}" stroke-width="${sw}"/>`)
    parts.push(`<text x="${c.x + 58}" y="${c.y + 20}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">${c.label}</text>`)
  }
  parts.push(`<text x="556" y="190" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">the reader — getFee(): reads pass at the door</text>`)
  parts.push(`<text x="556" y="214" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#7c3aed">the writer — the constructor: the one room</text>`)
  parts.push(`<text x="556" y="248" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">no outside line may mention a field by name</text>`)
  // the door and the refusal
  parts.push(`<rect x="330" y="92" width="12" height="28" rx="2" fill="#059669"/>`)
  parts.push(`<line x1="296" y1="106" x2="326" y2="106" stroke="#059669" stroke-width="2" marker-end="url(#jav31fGreen)"/>`)
  parts.push(`<line x1="296" y1="218" x2="322" y2="218" stroke="#dc2626" stroke-width="2" marker-end="url(#jav31fRed)"/>`)
  parts.push(`<line x1="328" y1="212" x2="340" y2="224" stroke="#dc2626" stroke-width="2"/>`)
  parts.push(`<line x1="328" y1="224" x2="340" y2="212" stroke="#dc2626" stroke-width="2"/>`)
  // law strip
  parts.push(`<rect x="24" y="284" width="752" height="40" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="310" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">private fields + public accessors + constructors — the fee census stays 10,400</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks31c: Block[] = [
  {
    kind: 'para',
    text: 'Fix the whole constructor census in one plate before this section prices its alternative. Three doors stand side by side: the full form carrying six arguments, the newcomer form carrying three, the blank form carrying none. The full door enters the room directly; the newcomer door enters through a single this(...) call that inserts the honest defaults; the blank door chains through the newcomer door and onward into the same room. The room itself is the 6-arg body — the only place all six fields are assigned, and the home of the shared counter’s one increment. Every door ends there, and no door duplicates a single assignment.',
  },
  {
    kind: 'figure',
    caption: 'The constructor census. Door 1 — the full form — enters the one room directly with six arguments. Door 2 — the newcomer form — chains with this(...), inserting the trekker tier letter and zeros for fee and km. Door 3 — the blank form — chains through door 2 with the placeholder facts. The one room holds all six assignments and the counter’s increment: one initialization path, never duplicated.',
    svg: jav31CensusSvg(),
  },
  {
    kind: 'heading',
    text: 'Static factories: naming what gets built',
  },
  {
    kind: 'para',
    text: 'A constructor has one naming problem it can never solve: its name is frozen at the class name, so a call can say THAT a Trail is being built but never WHICH Trail, or from what. The club met the escape already — ch. 2’s date work used LocalDate.now() and LocalDate.of(1999, 12, 31) to obtain objects with no new in sight, and that shape is the static factory: a static method that returns an instance of the class. The craft counsel prices it seriously — consider static factory methods instead of, or alongside, public constructors — and the club’s trail registry is the natural place to try it: Trail.of("Kalsubai", 1646) names what it builds, where a second constructor never could.',
  },
  {
    kind: 'algorithm',
    title: 'The Trail class and its factory — of names what it builds',
    lines: [
      { code: 'public class Trail {', note: 'the trail census: three fields' },
      { code: '  private String name;', note: 'the trail’s name' },
      { code: '  private int altitude;', note: 'in metres — 1,646 for Kalsubai' },
      { code: '  private int fee;', note: 'the permit fee, in rupees' },
      { code: '  public Trail(String name, int altitude, int fee) {', note: 'the full constructor — still here' },
      { code: '    this.name = name;  this.altitude = altitude;  this.fee = fee;', note: 'one room, three assignments' },
      { code: '  }', note: 'construction unchanged' },
      { code: '  public static Trail of(String name, int altitude) {', note: 'the factory — a NAME, not a signature' },
      { code: '    int fee = 400;', note: 'Rajgad’s standard fee' },
      { code: '    if (name.equals("Kalsubai")) fee = 500;', note: 'the pinned schedule' },
      { code: '    else if (name.equals("Harishchandragad")) fee = 450;', note: 'all three trails priced' },
      { code: '    return new Trail(name, altitude, fee);', note: 'the factory may still use the constructor' },
      { code: '  }', note: 'Trail.of("Kalsubai", 1646) — reads as what it builds' },
    ],
    note: 'The factory is a static method — no this, no implicit parameter — that hands back an instance. Nothing about construction changed: the factory DELEGATES to the constructor. What changed is the calling side, where of now says what the call means.',
  },
  {
    kind: 'table',
    caption: 'The factory-name census — the conventional names and what each promises. The list runs longer in the craft literature; these three carry most clubs’ weight.',
    head: ['Name', 'Promises', 'The club’s witness'],
    rows: [
      ['from', 'a type-conversion — one parameter, converted into this type', 'from a saved ledger line, parsed into a Trail'],
      ['of', 'an aggregation — several parameters, combined into this type', 'of("Kalsubai", 1646) — the trail registry call'],
      ['valueOf', 'the verbose twin of from and of', 'valueOf — the same call, spelled out for tradition'],
    ],
  },
  {
    kind: 'para',
    text: 'The wins are priced one at a time, and the first is naming. A class can have only ONE constructor with a given signature; programmers who need two same-shaped doors resort to swapping parameter order, which no caller can ever remember — the craft counsel calls that out as a trap and the factory answers it: two factories with two names, no collision possible. The second win is instance control: a factory is not required to build a new object each call. Boolean.valueOf never creates anything — it hands back one of two pre-built objects — and the club could cache its three standard trails so that two calls of Trail.of("Kalsubai", 1646) name ONE object. A constructor can never make that guarantee: combined with new, it always allocates. The third win is return-type freedom: a factory may return an object of a SUBCLASS of its declared type — the formatting classes hand back a specific formatter through a general factory, hiding the implementing class entirely.',
  },
  {
    kind: 'para',
    text: 'The costs are honest too. A class without public or protected constructors cannot be subclassed — the factory-only class closes that door — and factories hide in documentation where constructors stand out, which is precisely why the naming conventions in the table above exist. The counsel lands in the middle: static factories and constructors both have their uses; understand the trade before reflexively writing public constructors. The club keeps both — the Trail constructor for full control, the factory for the registry call the ledger actually reads.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The builder, named now and built in ch. 8 — the day the parameters multiply',
    text: 'One more shape belongs in this census, named here and fully built in ch. 8: the builder. When a class grows past a handful of parameters — the craft rule of thumb says four or more — telescoping constructor chains stop scaling, and the honest cure is a static member class whose setter-like methods each return the builder, ending in a build method that produces the object. The club’s itinerary is the standing case: an Itinerary built through its builder — Builder("Kalsubai") first, then .date(...), .seats(...) and .fee(...) one call at a time, each returning the builder, and finally .build() — names every fact it supplies, in any order, with no comma-counting. The full pattern — including the immutable objects it protects — is ch. 8’s doorstep; for now, know its name and its reason.',
  },
  {
    kind: 'algorithm',
    title: 'The builder chain — named facts, no telescope',
    lines: [
      { code: 'Itinerary trip = new Itinerary.Builder("Kalsubai")', note: 'the required fact first' },
      { code: '    .date(...)', note: 'each setter-like method returns the builder' },
      { code: '    .seats(...)', note: 'optional facts, named, in any order' },
      { code: '    .fee(...)', note: 'no telescoping, no counting commas' },
      { code: '    .build();', note: 'build() produces the itinerary — ch. 8 owns the pattern' },
    ],
    note: 'The ellipses mark the arguments elided — the shape is the lesson here, not the values. Compare the telescoping alternative: a single constructor with every parameter positional, where two same-typed facts swapped silently produce a wrong-but-compiling call.',
  },
  {
    kind: 'para',
    text: 'Factories and constructors both decide who gets objects, and the club’s registry now has both. The next worry is different: what happens AFTER birth — who may write to an object once it exists. A public fee field would let any line in the program rewrite any member’s dues, and the ledger would never know which line lied. The cure is the access boundary, and it closes the lesson.',
  },
  {
    kind: 'heading',
    text: 'The access boundary: private fields and honest objects',
  },
  {
    kind: 'para',
    text: 'Encapsulation is the boundary, and its Java recipe is short: private instance fields, public accessor methods — getters — and the constructors that set the fields at birth. Private means the only code that may mention a field by its name is code inside the class itself; everything else must knock at a method. Price the alternative honestly: were fee public, one rogue line — asha.fee = 0 — would erase Asha’s 2,400 in a single assignment, and the fee census would read 8,000 instead of 10,400 with no gate, no check and no clue which of a thousand lines wrote it. With fee private and a getFee() accessor, reads pass at the door and return the honest 2,400, while the only legitimate writers are the one room and any mutator the club deliberately writes — and a mutator can check its argument before assigning, a bare public field never can.',
  },
  {
    kind: 'algorithm',
    title: 'The boundary in code — accessors, and the honest toString',
    lines: [
      { code: '  public int getFee() {', note: 'the accessor door — reads pass' },
      { code: '    return fee;', note: 'the value leaves; the field stays inside' },
      { code: '  }', note: 'every field gets one of these' },
      { code: '  public String getName() { return name; }', note: 'the same door for the name' },
      { code: '  public char getTier() { return tier; }', note: 'and for the tier letter' },
      { code: '  public String toString() {', note: 'the honest override' },
      { code: '    return name + " (" + tier + ", " + city + ", " + km + " km)";', note: 'Asha (G, Pune, 412 km)' },
      { code: '  }', note: 'what the ledger actually reads' },
    ],
    note: 'The getters are accessors — they read state without changing it. A mutator, if the club ever writes one, is a method that changes state — and it is where argument checking lives: a setFee that rejects negatives turns corruption into a refused call at the gate.',
  },
  {
    kind: 'para',
    text: 'The null reference is the boundary’s failure mode. A Member variable that has not been constructed yet holds null — it names no object — and calling any method on it throws NullPointerException at run time. The sequence is worth walking once: Member pending; declares a variable that names nothing; pending.getFee() then fails at the call itself, because there is no object to receive it. The failure is a run-time exception, not a compile error, because the compiler cannot in general know whether a variable names an object; since Java 17 the message helpfully names the variable or method that was null, which narrows the hunt. The disciplines are two: construct before use, and when a constructor accepts reference arguments, reject null at the gate — Objects.requireNonNull(name, "The name cannot be null") fails at the door with a message, instead of letting null seep into the object and fail later, far from the cause.',
  },
  {
    kind: 'para',
    text: 'Printing closes the census. Every class inherits from Object, whose toString prints the class name, an at-sign, and the object’s identity hash code in hexadecimal — for one Member that reads Member@1b6d3586. That trailing hex is the identity hash — a label unique to the object for its lifetime, though not its memory address — and it tells the ledger nothing worth knowing. The honest override in the code above returns "Asha (G, Pune, 412 km)" — name, tier, city, km — the form a human reads in one glance. The discipline generalises: every class the club prints gets a toString that says what the object IS, because the default inherited form only says that an object EXISTS.',
  },
  {
    kind: 'table',
    caption: 'The printing census — the same object, printed before and after the override.',
    head: ['The call', 'Prints', 'Why'],
    rows: [
      ['println(asha) — no override', 'Member@1b6d3586', 'Object’s default: class name, at-sign, identity hash in hex'],
      ['println(asha) — with the override', 'Asha (G, Pune, 412 km)', 'the honest form: name, tier, city, km — state, not existence'],
    ],
  },
  {
    kind: 'para',
    text: 'The chapter’s doorstep is now visible. Build two trails from the same facts — new Trail("Kalsubai", 1646, 500) twice — and two objects exist at two addresses; the test t1 == t2 compares references and reads false, however identical the contents. Are they EQUAL? The == operator cannot say; that question belongs to equals, and equals drags hashCode with it — the HashSet proof, the two-bucket bug, and the whole identity-versus-equality craft wait in lesson 3.2. The DBMS shelf walks the same divide in its key/identity work: a primary key NAMES a row, while equality of contents is a separate question entirely — two worlds, one distinction, and the objects chapter owns its Java half.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The collected OCA lens for this lesson',
    text: 'Three question families ride everything above. The constructor-order predict-the-output: walk the ladder aloud — static once, instance initializers, body — and remember that a this(...) construction runs the chained constructor first. The static-versus-instance trivia: one copy at class level against one copy per object, and a static method has no this, so it never touches instance fields. The default-constructor trap: the free no-arg exists only in a class with no declared constructors; one declaration withdraws it. AP CS A asks the same census in its class-and-object units — the shapes differ, the laws do not.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The club’s first draft of Member declares exactly one constructor — the full 6-arg door. What happens when the enrolment desk runs new Member()?',
        options: [
          'It compiles and runs: the compiler always supplies a no-argument constructor, whatever else the class declares.',
          'It compiles and runs, with every field at the language defaults — name null, age 0, fee 0, km 0.',
          'It compiles but throws NullPointerException at run time, because the object was built without a constructor.',
          'It does not compile: the free no-argument constructor exists only while a class declares no constructor at all, and declaring the 6-arg door made it vanish.',
          'It compiles and runs the 3-arg constructor instead, quietly passing null and 0 for the missing facts.',
        ],
        answer: 3,
        explain: 'Option 3 is the honest trap: the compiler writes the free no-arg constructor only for a class that declares NO constructor; one declaration of your own — any declaration — withdraws the gift, so new Member() finds no matching door and the compile fails. Option 0 states the law backwards — the gift is conditional, not permanent. Option 1 describes exactly what the FREE constructor would have done — numbers 0, references null — the behaviour is right, but the door no longer exists to produce it. Option 2 invents a run-time failure where the failure is at compile time: the compiler refuses the call before any object exists. Option 4 invents an argument-filling service Java never offers — overloading resolution never invents missing arguments; the signature must match a declared door.',
      },
      {
        q: 'The club adds a class-level counter — private static int count = 0 — incremented by one line in the 6-arg body. After a program constructs the five roster members through that door, what does Member.count read, and why?',
        options: [
          '5 — count is static, ONE copy shared at class level, and each of the five constructions ran the one room where the increment lives, so five increments from 0 land at 5.',
          '1 — the static field is created when the class loads, so only the first construction writes it; the other four write to their own copies.',
          '4 — the counter increments after the object is handed back, so the last construction’s increment never lands.',
          'The program does not compile — a constructor body may assign instance fields but never a static field.',
          '6 — the counter starts at 1 when the class loads, and five constructions carry it to 6.',
        ],
        answer: 0,
        explain: 'Option 0 is the pinned census: a static field is one class-level copy, not present in any object, and because the increment sits in the one room every construction pays it — five increments from 0 land at 5. Option 1 confuses static with per-object: there are no per-object copies of count, and every construction writes the same single field. Option 2 invents a lost increment — the body completes before the reference is returned, so nothing is dropped. Option 3 states a non-rule: a constructor may freely read and write static fields; the restriction runs the other way — a static METHOD cannot touch instance fields. Option 4 is the off-by-one the id-counter patterns plant: this counter is initialised to 0, and five increments give 5, never 6.',
      },
      {
        q: 'The club writes its 3-arg convenience constructor with a single this(...) statement that supplies the trekker tier letter and honest zeros for fee and km. What does the call new Member("Farid", 26, "Pune") actually do?',
        options: [
          'It builds the object directly, assigning the three argument fields and leaving fee and km to Java’s silent field defaults — the six assignments duplicated in the 3-arg body.',
          'It compiles the object half-formed, deferring the tier, fee and km assignments until the first accessor call.',
          'It calls the no-arg constructor first, then runs the 3-arg body over that object.',
          'It is illegal Java — one constructor may never call another.',
          'It calls the 6-arg constructor with the newcomer facts and the honest defaults inserted — so all six fields are assigned on ONE path, in the 6-arg body, with no assignment duplicated anywhere.',
        ],
        answer: 4,
        explain: 'Option 4 is the pinned chain: a constructor whose first statement is this(...) hands its work to the matching constructor of the same class; the 3-arg inserts the honest newcomer defaults and delegates, so the six assignments live in exactly one room. Option 0 describes the duplication the chain exists to prevent — and silent field defaults are no substitute for writing the assignment where a reader can see it. Option 1 invents lazy assignment — every field is settled when construction ends, not at first read. Option 2 invents a detour through the blank-form door; the chain matches the argument list supplied, which is the 6-arg signature. Option 3 states the law backwards — this(...) chaining is precisely the legal, idiomatic way to share one initialization path; languages in the C++ family lack it, Java does not.',
      },
      {
        q: 'The club writes Trail.of("Kalsubai", 1646) instead of a second constructor. What does the static factory buy that a constructor cannot?',
        options: [
          'It is the only way to construct an object without the new operator appearing somewhere in the program.',
          'It runs before the class is loaded, so the trail exists before any code does.',
          'It has a NAME — of says what is built — and it need not build a fresh object each call: it may hand back a cached instance, a control over instances no constructor has.',
          'It is required by the compiler whenever a class has three or more fields.',
          'It constructs the object on the stack instead of the heap, making the trail cheaper.',
        ],
        answer: 2,
        explain: 'Option 2 prices the two wins together: constructors are frozen at the class name — a second same-signature door is impossible without parameter-order tricks — while of names its product; and unlike a constructor, a factory may return a previously built instance, as Boolean.valueOf does, or the club’s cached Kalsubai — control over instances. Option 0 overstates: the new operator still does the allocating inside the factory; the caller avoids writing new, the program does not abandon it. Option 1 invents a load-order power — factories run when the class loads like any static code, never before. Option 3 invents a rule — factories are a design choice at any field count, and the club’s Member thrives on plain constructors. Option 4 invents a memory promise — all objects live on the heap; a factory changes who hands out objects, not where they live.',
      },
      {
        q: 'The club prints a Member object with System.out.println(asha) before overriding toString. What appears, and what is the trailing hex part?',
        options: [
          'Asha (G, Pune, 412 km) — the honest form, printed by every object automatically.',
          'A compile-time error — println does not accept objects.',
          'The six field values in declaration order, separated by commas.',
          'Member@1b6d3586 — the class name, an at-sign, and the object’s identity hash code rendered in hexadecimal.',
          'A blank line — an object with no toString prints nothing.',
        ],
        answer: 3,
        explain: 'Option 3 is the default inheritance: every class extends Object, whose toString prints the class name, an at-sign, and the identity hash code in hexadecimal — a stable label for the object’s lifetime, though not its memory address. Option 0 is what the club wrote once it OVERRODE toString — the honest Asha (G, Pune, 412 km) is a deliberate choice, not a default. Option 1 fails because println accepts any object; it quietly calls toString on it, which is exactly why the default form appears at all. Option 2 invents field-aware printing the language never promised — the default toString does not know the fields exist. Option 4 understates the default — Object’s toString always prints something; it simply says nothing honest about the state.',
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
            q: 'Construct the 2026 roster through the full door, then Farid through the newcomer door — new Member("Farid", 26, "Pune") — then one blank form through the no-arg door. Predict every field of each construction that is not a roster member, and state what the five roster fees total.',
            solution: [
              'Take the doors in turn and read what each supplies before running anything: the full door assigns every field from its six arguments; the newcomer door supplies the honest defaults — the trekker tier letter, fee 0 and km 0 — through this(...); the blank door supplies the placeholder facts and then inherits the same newcomer defaults.',
              'So, Farid: name "Farid", age 26, city "Pune", the trekker tier letter, fee 0 and km 0 — honest, because nothing has been collected and nothing walked.',
              'Now, the blank form: new Member() chains through the newcomer door with the placeholder facts — name "Newcomer", age 18, city "Pune" — and inherits the same defaults, so all six fields are predictable.',
              'Check the roster side: each of the five renewals walks the full door and is born with the filed facts — Asha 34, Pune, G, 2,400, 412 through Esha 31, Delhi, G, 2,400, 301 — six assignments each, all in the one room.',
              'Hence the fee census through the object world: 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400 rupees — the ch. 2 pin held exactly — while Farid’s honest 0 and the blank form’s 0 add nothing to it.',
            ],
            answer: 'Farid: "Farid", 26, "Pune", trekker tier, fee 0, km 0. Blank form: "Newcomer", 18, "Pune", trekker tier, fee 0, km 0. The five roster fees total 10,400 rupees — the pin rides the constructors unchanged.',
          },
          {
            q: 'A first draft of the club’s TripLog class declares only one constructor, TripLog(int days). (a) What happens when some desk runs new TripLog()? (b) What did the free constructor do back when the class declared no constructors at all? (c) Write the door that restores the blank form.',
            solution: [
              'Take the draft’s declaration census: exactly one constructor, the int door — which means the class is no longer constructor-free.',
              'So, (a) new TripLog() does not compile: the compiler’s free no-arg constructor exists only while a class declares no constructor at all, and one declaration of your own withdraws the gift.',
              'Now, (b) while the class had no declarations, the free constructor built objects with every field at the language defaults — numbers 0, booleans false, references null.',
              'Check the remedy the club chooses: declare the no-arg door by hand — TripLog() with an empty body — the blank form restored as a real door of the census.',
              'Hence the census holds two doors: the int door and the no-arg door, new TripLog() matches the second, and the compile is restored — the trap priced, the cure written.',
            ],
            answer: '(a) A compile-time failure — the free no-arg constructor vanished with the first declaration. (b) It set every field to the language defaults: numbers 0, booleans false, references null. (c) Declare TripLog() by hand — the blank-form door, restored.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The club adds private static int count = 0 and increments it in the 6-arg body. A program constructs Asha, Bala, Chetan, Divya and Esha through the full door, then Farid through the newcomer door, then one blank form through the no-arg door. (a) Which rung runs once, and when? (b) What does Member.count read at the end? (c) Why can no door dodge the increment?',
            solution: [
              'Take the ladder in order: rung 1 — static field initializers and static blocks — runs ONCE, when the class is first loaded; rungs 2 and 3 — the instance field initializers and the constructor body — run for every construction.',
              'So, rung 1 fires at the first construction, Asha’s, setting the shared count to 0; each of the five roster constructions then pays rungs 2 and 3, and each body’s increment lifts the one counter: 1, 2, 3, 4, 5.',
              'Now, Farid’s newcomer door: its single this(...) statement hands control straight to the 6-arg room, so the increment lands again — 6 — and the blank form follows the same road through the newcomer door: 7.',
              'Check the arithmetic: Member.count reads 7 — the pinned five-member census plus two more constructions, exactly one increment apiece, none lost and none doubled.',
              'Hence no door dodges: the increment lives in the one room every door chains into; a door that bypassed the room would have to duplicate all six assignments elsewhere — the very duplication the census forbids.',
            ],
            answer: '(a) Rung 1 — the static initializers — runs once, at class load, triggered by the first construction. (b) 7: five roster increments (the pinned 5) plus Farid and the blank form. (c) Every door chains into the 6-arg body, where the single increment lives.',
            figures: [
              {
                caption: 'The static counter walk: the class-level count — one copy, not present in any object — starts at 0 and takes one increment per construction; the five roster members lift it 0 → 5, and Farid plus the blank form carry it to 7.',
                svg: jav31CounterSvg(),
              },
            ],
          },
          {
            q: 'The fee field is private with a public getFee() accessor. (a) Why must fee be private — price the corruption if it were public. (b) What exactly does the boundary let through? (c) Where can the fee still legitimately change?',
            solution: [
              'Take the boundary as a wall: private means the only code that may mention asha.fee by name is code inside the Member class itself; everything else must knock at a method.',
              'So, (a) the corruption priced: were fee public, one rogue line — asha.fee = 0 — would drop the fee census from 10,400 to 8,000 in a single assignment, with no gate to refuse it and no clue which of a thousand lines wrote it.',
              'Now, (b) the boundary lets reads pass at the door: ledger.getFee() returns the honest 2,400 — the value leaves, the field stays behind the wall.',
              'Check (c): the legitimate writers are the one room — the constructor body — and any mutator the club deliberately writes, and a mutator can check its argument before assigning; the boundary forbids unvetted change, not change itself.',
              'Hence the encapsulation census holds — private fields, public accessors, constructors — and the fee census stays 10,400, because every write that could move it had to pass a door the club controls.',
            ],
            answer: '(a) A public fee admits unvetted writes — one assignment drops the census 10,400 → 8,000. (b) Reads, through getFee(). (c) The constructor body — the one room — and any validating mutator the club writes.',
            figures: [
              {
                caption: 'The access boundary: the private fields sit behind the wall; getFee() is the door reads pass through, returning 2,400; the rogue write asha.fee = 0 is refused at the gate — the fee census stays 10,400.',
                svg: jav31WallSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The club gives Trail a static factory — Trail.of("Kalsubai", 1646) builds the Kalsubai trail at its standard fee 500 (Harishchandragad 450, Rajgad 400). (a) Name the two wins the factory prices over a constructor. (b) The club then caches its standard trails, so two calls of Trail.of("Kalsubai", 1646) hand back one object — what would == say, and why? (c) Why could a constructor never make that guarantee?',
            solution: [
              'Take the two wins one at a time: naming — the factory’s name, of, says what it builds, where a constructor’s name is frozen at the class name — and instance control — a factory need not build a fresh object per call, but may consult a cache.',
              'So, (b) the two calls name ONE object — the cached Kalsubai — and == on references compares addresses, so the test reads true: same address, same object.',
              'Now, (c) a constructor combined with new ALWAYS allocates a fresh object — every construction is a new address — so two new Trail(...) expressions are two objects however identical their fields, and == must read false.',
              'Check the doorstep this opens: that false is lesson 3.2’s opening fact — two trails with identical content are still two objects — and the question a cache cannot answer for arbitrary trails is what EQUALS should mean, the very next lesson’s business.',
              'Hence the design lesson: factories and constructors differ in who controls instances — the factory may share, the constructor never can — and the club prices that control deliberately rather than by accident.',
            ],
            answer: '(a) Names — of names its product where a constructor cannot; instance control — a factory may return a cached instance. (b) true — both calls name the one cached object, and == compares references. (c) new always allocates: two constructions are two objects, so == reads false.',
          },
          {
            q: 'Predict the output, line by line. Member carries the ladder-annotated census: a static block printing "class loaded", a constructor body ending with count++ and printing "born: " plus the name, and the honest toString. main constructs Divya, then Asha, prints both objects, then prints "count: " + Member.count, and finally calls getFee() on a Member variable that was never constructed.',
            solution: [
              'Take the ladder order first: the static block is rung 1 — it runs ONCE, when the class loads, which the FIRST construction (Divya’s) triggers — so "class loaded" prints before any birth line.',
              'So, the two constructions each print their body line in order — "born: Divya", then "born: Asha" — and each body’s increment lifts the one shared counter: 1, then 2.',
              'Now, the two println calls invoke the honest toString on each object — "Divya (T, Delhi, 154 km)" and "Asha (G, Pune, 412 km)" — the pinned form, not identity-hash labels like Member@1b6d3586.',
              'Check the counter line: "count: 2" — one class-level copy, two increments, read through the class name because no object owns it.',
              'Hence the last line fails at run time: the never-constructed variable holds null — a reference to no object — and calling getFee() on it throws NullPointerException, at the call itself, not at the declaration.',
            ],
            answer: 'class loaded · born: Divya · born: Asha · Divya (T, Delhi, 154 km) · Asha (G, Pune, 412 km) · count: 2 · then NullPointerException at the getFee() call on the null reference.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 32 part part-jav32-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE TWO TRAILS: t1 and t2 as two heap objects with  */
/* identical fields, the == comparison between them crossed out, the  */
/* default-equals strip, and the law strip beneath.                   */
/* ------------------------------------------------------------------ */

function jav32TrailsSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 440" role="img" aria-label="The two trails. Two reference variables, t1 and t2, each hold an address; each address names its own heap object, and the two objects hold identical fields — name Kalsubai, altitude 1,646 metres, fee 500 rupees. Between the objects the comparison t1 == t2 is drawn as a red arrow crossed out, with the verdict false: two new expressions built two objects at two different addresses, and the identity comparison fails. A strip beneath adds that the default equals inherited from Object compares references exactly as the identity operator does, so t1.equals(t2) is false as well. The bottom law strip states: two new expressions always build two objects — identical fields, two addresses; identity asks whether this is the same object, content equality asks whether this is the same trail.">`)
  parts.push(`<defs>`)
  parts.push(`<marker id="jav32tB" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker>`)
  parts.push(`<marker id="jav32tV" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#7c3aed"/></marker>`)
  parts.push(`<marker id="jav32tR" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#dc2626"/></marker>`)
  parts.push(`</defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">two constructions — two heap objects — one comparison</text>`)
  // left column: t1 and its object
  parts.push(`<rect x="90" y="56" width="120" height="44" rx="6" fill="#334155"/>`)
  parts.push(`<text x="150" y="84" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#ffffff">t1</text>`)
  parts.push(`<line x1="150" y1="100" x2="150" y2="138" stroke="#2563eb" stroke-width="2" marker-end="url(#jav32tB)"/>`)
  parts.push(`<rect x="60" y="142" width="300" height="150" rx="10" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="210" y="166" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">Trail object #1</text>`)
  parts.push(`<text x="210" y="194" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">name · Kalsubai</text>`)
  parts.push(`<text x="210" y="218" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">altitude · 1,646 m</text>`)
  parts.push(`<text x="210" y="242" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">fee · 500</text>`)
  parts.push(`<text x="210" y="272" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">built by the first new</text>`)
  // right column: t2 and its object
  parts.push(`<rect x="530" y="56" width="120" height="44" rx="6" fill="#334155"/>`)
  parts.push(`<text x="590" y="84" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#ffffff">t2</text>`)
  parts.push(`<line x1="590" y1="100" x2="590" y2="138" stroke="#7c3aed" stroke-width="2" marker-end="url(#jav32tV)"/>`)
  parts.push(`<rect x="440" y="142" width="300" height="150" rx="10" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="590" y="166" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">Trail object #2</text>`)
  parts.push(`<text x="590" y="194" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">name · Kalsubai</text>`)
  parts.push(`<text x="590" y="218" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">altitude · 1,646 m</text>`)
  parts.push(`<text x="590" y="242" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">fee · 500</text>`)
  parts.push(`<text x="590" y="272" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">built by the second new</text>`)
  // middle: the crossed-out identity comparison
  parts.push(`<text x="400" y="178" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">t1 == t2</text>`)
  parts.push(`<line x1="368" y1="210" x2="428" y2="210" stroke="#dc2626" stroke-width="2" marker-end="url(#jav32tR)"/>`)
  parts.push(`<line x1="382" y1="196" x2="418" y2="224" stroke="#dc2626" stroke-width="2"/>`)
  parts.push(`<line x1="418" y1="196" x2="382" y2="224" stroke="#dc2626" stroke-width="2"/>`)
  parts.push(`<text x="400" y="248" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#dc2626">false</text>`)
  parts.push(`<text x="400" y="270" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">two addresses</text>`)
  // the default-equals strip
  parts.push(`<rect x="60" y="308" width="680" height="50" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="330" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">t1.equals(t2) → false as well — Object’s default equals compares references, exactly as == does</text>`)
  parts.push(`<text x="400" y="350" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the default equals IS identity — content equality must be written (or asked of a record)</text>`)
  // the law strip
  parts.push(`<rect x="24" y="376" width="752" height="48" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="398" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">two new expressions always build two objects — identical fields, two addresses</text>`)
  parts.push(`<text x="400" y="416" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">identity asks: the same object? — content equality asks: the same trail?</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* __ELI5_JAV_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 3.1 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson31: Lesson = {
  id: 'jav-constructor-census',
  number: '3.1',
  title: 'The Constructor Census',
  concepts: [
    'the roster becomes a type: class Member with 6 fields (name, age, city, tier, fee, km) — 5 roster objects from one blueprint; a Member variable holds a reference to a heap object (the ch.2 two-worlds echo)',
    'the THREE-constructor census: the full 6-arg, the 3-arg convenience (fee 0, km 0 honest defaults), the no-arg — this(...) chaining keeps ONE initialization path; the compiler’s free no-arg vanishes the moment you declare any constructor',
    'the initialization ladder: static field initializers + static blocks ONCE per class → instance field initializers every object → the constructor body; the static member counter: 5 constructions leave Member.count == 5',
    'static factories (EJ item 1): Trail.of("Kalsubai", 1646) names what it builds; from/of/valueOf the conventional names; the wins priced (names, caching, instance control); the EJ builder named with its full treatment at ch.8',
    'encapsulation: private fields + public accessors + constructors — the fee-corruption priced at the boundary; the null reference and NullPointerException; the toString discipline (the honest "Asha (G, Pune, 412 km)" against Member@1b6d3586)',
    'the fee census 10,400 held through the object world (the ch.2 pin riding the constructors)',
  ],
  objectives: [
    'declare the Member class and construct the roster through all three doors, predicting every field',
    'trace the initialization ladder on one construction and say what runs once versus every time',
    'price the static factory against the constructor for Trail.of',
    'explain why the fee field must be private and what the accessor door refuses',
    'predict the output of a construction that includes static and instance initializers',
  ],
  prerequisites: [],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-ej3e',
  ],
  blocks: [...blocks31a, ...blocks31b, ...blocks31c],
}

