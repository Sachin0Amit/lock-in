import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE BLUEPRINT AND ITS INSTANCES: one class Member,  */
/* the blueprint with six instance fields, stamping the five roster   */
/* objects — one per member, each carrying its own six values.        */
/* ------------------------------------------------------------------ */

function jav31BlueprintSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 470" role="img" aria-label="The blueprint and its instances. One class Member, the blueprint, holds six instance fields: name String, age int, city String, tier char, fee int, km int. The new operator stamps five objects of that one class, one per roster member. Asha: 34, Pune, tier G, fee 2,400, km 412. Bala: 28, Nashik, tier T, fee 1,800, km 265. Chetan: 41, Pune, tier M, fee 2,000, km 388. Divya: 25, Delhi, tier T, fee 1,800, km 154. Esha: 31, Delhi, tier G, fee 2,400, km 301. A Member variable holds a reference to a heap object — new stamps a fresh one each time.">`)
  parts.push(`<defs><marker id="jav31aArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the blueprint and its five instances</text>`)
  // the blueprint plate
  parts.push(`<rect x="150" y="44" width="500" height="116" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">class Member — the blueprint (one)</text>`)
  parts.push(`<text x="400" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">name String · age int · city String</text>`)
  parts.push(`<text x="400" y="114" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">tier char · fee int · km int</text>`)
  parts.push(`<text x="400" y="140" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">six instance fields — the shape of every member</text>`)
  // stamping arrows
  const origins = [200, 300, 400, 500, 600]
  const targets = [95, 247, 399, 551, 703]
  for (let i = 0; i < 5; i++) {
    parts.push(`<line x1="${origins[i]}" y1="160" x2="${targets[i]}" y2="247" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav31aArrow)"/>`)
  }
  parts.push(`<text x="400" y="205" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="4">new stamps one object per construction — five times</text>`)
  // the five instance cards
  const roster = [
    { name: 'Asha', l1: '34 · Pune', l2: 'G · fee 2,400', l3: 'km 412' },
    { name: 'Bala', l1: '28 · Nashik', l2: 'T · fee 1,800', l3: 'km 265' },
    { name: 'Chetan', l1: '41 · Pune', l2: 'M · fee 2,000', l3: 'km 388' },
    { name: 'Divya', l1: '25 · Delhi', l2: 'T · fee 1,800', l3: 'km 154' },
    { name: 'Esha', l1: '31 · Delhi', l2: 'G · fee 2,400', l3: 'km 301' },
  ]
  for (let i = 0; i < roster.length; i++) {
    const x = 24 + i * 152
    const cx = x + 71
    parts.push(`<rect x="${x}" y="250" width="142" height="140" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
    parts.push(`<text x="${cx}" y="276" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">${roster[i].name}</text>`)
    parts.push(`<line x1="${x + 14}" y1="286" x2="${x + 128}" y2="286" stroke="#94a3b8" stroke-width="1.0"/>`)
    parts.push(`<text x="${cx}" y="310" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${roster[i].l1}</text>`)
    parts.push(`<text x="${cx}" y="332" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${roster[i].l2}</text>`)
    parts.push(`<text x="${cx}" y="354" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${roster[i].l3}</text>`)
    parts.push(`<text x="${cx}" y="378" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">one object</text>`)
  }
  // the law strip
  parts.push(`<rect x="24" y="408" width="752" height="52" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="430" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">one class — the blueprint · five objects — the instances</text>`)
  parts.push(`<text x="400" y="450" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">a Member variable holds a reference to a heap object — new stamps a fresh one</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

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
